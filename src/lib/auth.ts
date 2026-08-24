import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET ?? 'change-me';
const TOKEN_EXPIRES_IN = '7d';

export async function hashPassword(password: string) {
    return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
    return bcrypt.compare(password, hash);
}

export function signToken(payload: object) {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
}

export function verifyToken(token: string) {
    try {
        return jwt.verify(token, JWT_SECRET) as { userId: string; role: string };
    } catch {
        return null;
    }
}

export async function getUserFromToken(token: string) {
    if (!token) return null;
    const payload = verifyToken(token.replace('Bearer ', ''));
    if (!payload) return null;
    return prisma.user.findUnique({ where: { id: payload.userId } });
}
