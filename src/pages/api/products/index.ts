import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';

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

        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where: filters,
                include: { images: true, brand: true, category: true },
                orderBy,
                skip,
                take,
            }),
            prisma.product.count({ where: filters }),
        ]);

        return res.json({ data: products, total, page: pageNumber, limit: take });
    }

    if (method === 'POST') {
        return res.status(201).json({ error: 'Create product from admin endpoint' });
    }

    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
}
