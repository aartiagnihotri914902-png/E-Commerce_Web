import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { getUserFromToken } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const token = req.headers.authorization?.split(' ')[1] ?? req.cookies?.token;
    const user = await getUserFromToken(token ?? '');
    if (!user) return res.status(401).json({ error: 'Authentication required' });

    if (req.method === 'GET') {
        const cart = await prisma.cart.upsert({
            where: { userId: user.id },
            create: { userId: user.id },
            update: {},
            include: { items: { include: { product: true, variant: true } } },
        });
        return res.json(cart);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
