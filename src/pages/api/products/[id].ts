import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const {
        query: { id },
        method,
    } = req;

    if (method === 'GET') {
        const product = await prisma.product.findUnique({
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
        if (!product) return res.status(404).json({ error: 'Product not found' });
        return res.json(product);
    }

    if (method === 'PUT') {
        return res.status(403).json({ error: 'Protected endpoint' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
