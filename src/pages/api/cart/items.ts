import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '@/lib/prisma';
import { getUserFromToken } from '@/lib/auth';
import { cartItemSchema } from '@/lib/validators';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const token = req.headers.authorization?.split(' ')[1] ?? req.cookies?.token;
    const user = await getUserFromToken(token ?? '');
    if (!user) return res.status(401).json({ error: 'Authentication required' });

    if (req.method === 'POST') {
        const parse = cartItemSchema.safeParse(req.body);
        if (!parse.success) return res.status(400).json({ error: parse.error.format() });
        const { productId, variantId, quantity } = parse.data;

        const cart = await prisma.cart.upsert({
            where: { userId: user.id },
            create: { userId: user.id },
            update: {},
        });

        const product = await prisma.product.findUnique({ where: { id: productId } });
        if (!product) return res.status(404).json({ error: 'Product not found' });

        const variant = variantId ? await prisma.productVariant.findUnique({ where: { id: variantId } }) : null;
        if (variantId && (!variant || variant.productId !== productId)) {
            return res.status(404).json({ error: 'Product variant not found' });
        }
        const availableStock = variant ? variant.stock : product.stock;
        const existingItem = await prisma.cartItem.findFirst({
            where: { cartId: cart.id, productId, variantId },
        });
        const requestedQuantity = (existingItem?.quantity ?? 0) + quantity;
        if (requestedQuantity > availableStock) return res.status(400).json({ error: 'Insufficient stock' });

        const item = existingItem
            ? await prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: existingItem.quantity + quantity },
            })
            : await prisma.cartItem.create({
                data: { cartId: cart.id, productId, variantId, quantity },
            });

        return res.status(201).json(item);
    }

    return res.status(405).json({ error: 'Method not allowed' });
}
