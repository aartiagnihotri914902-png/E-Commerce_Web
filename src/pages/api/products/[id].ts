import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { catalogProducts } from '@/data/catalog';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const {
        query: { id },
        method,
    } = req;

    if (method === 'GET') {
        let product = null;
        try {
            product = await prisma.product.findUnique({
                where: { id: String(id) },
                include: {
                    images: { orderBy: { position: 'asc' } },
                    brand: true,
                    category: true,
                    variants: true,
                    attributes: true,
                    reviews: { orderBy: { createdAt: 'desc' } },
                },
            });
        } catch {
            product = catalogProducts.find((item) => item.id === String(id) || item.slug === String(id)) ?? null;
        }
        if (!product) {
            product = catalogProducts.find((item) => item.id === String(id) || item.slug === String(id)) ?? null;
        }
        if (!product) return res.status(404).json({ error: 'Product not found' });
        return res.json(product);
    }

    if (method === 'PUT') {
        return res.status(403).json({ error: 'Protected endpoint' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
