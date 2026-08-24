import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { getUserFromToken } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const token = req.headers.authorization?.split(' ')[1] ?? req.cookies?.token;
    const user = await getUserFromToken(token ?? '');
    if (!user) return res.status(401).json({ error: 'Authentication required' });

    const {
        query: { id },
        method,
    } = req;

    if (method === 'PUT') {
        const quantity = Number(req.body.quantity ?? 1);
        if (quantity < 1) return res.status(400).json({ error: 'Quantity must be at least 1' });

        const item = await prisma.cartItem.findUnique({ where: { id: String(id) }, include: { cart: true, product: true, variant: true } });
        if (!item || item.cart.userId !== user.id) return res.status(404).json({ error: 'Cart item not found' });

        const availableStock = item.variant ? item.variant.stock : item.product.stock;
        if (quantity > availableStock) return res.status(400).json({ error: 'Insufficient stock' });

        const updated = await prisma.cartItem.update({ where: { id: String(id) }, data: { quantity } });
        return res.json(updated);
    }

    if (method === 'DELETE') {
        const item = await prisma.cartItem.findUnique({ where: { id: String(id) }, include: { cart: true } });
        if (!item || item.cart.userId !== user.id) return res.status(404).json({ error: 'Cart item not found' });
        await prisma.cartItem.delete({ where: { id: String(id) } });
        return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
