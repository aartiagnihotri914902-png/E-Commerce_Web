import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { catalogProducts } from '@/data/catalog';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;

    if (method === 'GET') {
        const { page = '1', limit = '12', category, brand, search, sort } = req.query;
        const pageNumber = Math.max(1, Number(page) || 1);
        const take = Math.min(48, Math.max(1, Number(limit) || 12));
        const skip = (pageNumber - 1) * take;
        const filters: {
            category?: { slug: string };
            brand?: { slug: string };
            OR?: Array<Record<string, { contains: string; mode: 'insensitive' }>>;
        } = {};

        if (category) filters.category = { slug: String(category) };
        if (brand) filters.brand = { slug: String(brand) };
        if (search) {
            filters.OR = [
                { name: { contains: String(search), mode: 'insensitive' } },
                { description: { contains: String(search), mode: 'insensitive' } },
                { shortDescription: { contains: String(search), mode: 'insensitive' } },
            ];
        }

        const orderBy: { createdAt?: 'desc'; price?: 'asc' | 'desc'; rating?: 'desc' } = { createdAt: 'desc' };
        if (sort === 'price_asc') orderBy.price = 'asc';
        if (sort === 'price_desc') orderBy.price = 'desc';
        if (sort === 'rating') orderBy.rating = 'desc';

        let products: typeof catalogProducts = [];
        let total = 0;

        try {
            const [databaseProducts, databaseTotal] = await Promise.all([
                prisma.product.findMany({
                    where: filters,
                    include: { images: true, brand: true, category: true },
                    orderBy,
                    skip,
                    take,
                }),
                prisma.product.count({ where: filters }),
            ]);
            products = databaseProducts as typeof catalogProducts;
            total = databaseTotal;
        } catch {
            const searchTerm = search ? String(search).toLowerCase() : '';
            const categoryFilter = category ? String(category).toLowerCase() : '';
            const brandFilter = brand ? String(brand).toLowerCase() : '';
            let demoProducts = catalogProducts.filter((product) =>
                (!searchTerm || `${product.name} ${product.description}`.toLowerCase().includes(searchTerm)) &&
                (!categoryFilter || product.category.slug === categoryFilter) &&
                (!brandFilter || product.brand?.slug === brandFilter),
            );

            if (sort === 'price_asc') demoProducts = [...demoProducts].sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
            if (sort === 'price_desc') demoProducts = [...demoProducts].sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
            if (sort === 'rating') demoProducts = [...demoProducts].sort((a, b) => b.rating - a.rating);

            total = demoProducts.length;
            products = demoProducts.slice(skip, skip + take);
        }

        return res.json({ data: products, total, page: pageNumber, limit: take });
    }

    if (method === 'POST') {
        return res.status(201).json({ error: 'Create product from admin endpoint' });
    }

    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
}
