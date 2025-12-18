import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export const authService = {
    signToken(userId: string) {
        return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
    },

    verifyToken(token: string) {
        try {
            return jwt.verify(token, JWT_SECRET) as { userId: string };
        } catch (err) {
            return null;
        }
    },

    async hashPassword(password: string) {
        return await bcrypt.hash(password, 10);
    },

    async comparePassword(password: string, hash: string) {
        return await bcrypt.compare(password, hash);
    }
};
