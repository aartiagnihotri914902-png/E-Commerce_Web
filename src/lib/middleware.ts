import { NextApiRequest, NextApiResponse } from 'next';
import { getUserFromToken } from './auth';

export interface AuthenticatedRequest extends NextApiRequest {
    user?: { id: string; role: string; email: string };
}

export async function requireAuth(req: NextApiRequest, res: NextApiResponse, next: () => void) {
    const token = req.headers.authorization?.split(' ')[1] ?? req.cookies?.token;
    const user = await getUserFromToken(token ?? '');
    if (!user) {
        return res.status(401).json({ error: 'Authentication required' });
    }
    (req as AuthenticatedRequest).user = { id: user.id, role: user.role, email: user.email };
    next();
}

export function requireAdmin(req: NextApiRequest, res: NextApiResponse, next: () => void) {
    const authReq = req as AuthenticatedRequest;
    if (!authReq.user || authReq.user.role !== 'ADMIN') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
}
