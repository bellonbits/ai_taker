import { PrismaClient } from '@prisma/client';
import { Redis } from 'ioredis';
import { authService } from '../services/auth.service';
import { groqService } from '../services/groq';

const prisma = new PrismaClient();
const redis = new Redis({
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT) || 6379,
});

export const resolvers = {
    Query: {
        me: async (_: any, __: any, context: any) => {
            if (!context.userId) return null;
            return await prisma.user.findUnique({ where: { id: context.userId }, include: { merchant: true } });
        },
        conversations: async (_: any, __: any, context: any) => {
            if (!context.userId) throw new Error('Not authenticated');

            // Try Cache
            const cached = await redis.get(`conversations:${context.userId}`);
            if (cached) return JSON.parse(cached);

            const user = await prisma.user.findUnique({ where: { id: context.userId } });
            if (!user?.merchantId) return [];

            const convos = await prisma.conversation.findMany({
                where: { merchantId: user.merchantId },
                include: {
                    messages: { take: 1, orderBy: { createdAt: 'desc' } },
                    cart: true
                }
            });

            // Set Cache (60s)
            await redis.setex(`conversations:${context.userId}`, 60, JSON.stringify(convos));

            return convos;
        },
        dashboardStats: async (_: any, __: any, context: any) => {
            if (!context.userId) throw new Error('Not authenticated');

            const user = await prisma.user.findUnique({ where: { id: context.userId } });
            if (!user?.merchantId) return { totalRevenue: 0, activeConversations: 0, recoveredCarts: 0 };

            const activeConversations = await prisma.conversation.count({
                where: {
                    merchantId: user.merchantId,
                    status: 'OPEN'
                }
            });

            // For now, revenue and carts are 0 as we don't have a Cart/Order model yet
            return {
                totalRevenue: 0,
                activeConversations,
                recoveredCarts: 0
            };
        }
    },
    Mutation: {
        register: async (_: any, { email, password, name }: any, { res }: any) => {
            const existingUser = await prisma.user.findUnique({ where: { email } });
            if (existingUser) {
                throw new Error('User already exists with this email');
            }

            const hashedPassword = await authService.hashPassword(password);
            // Create default merchant for new user for now
            const merchant = await prisma.merchant.create({
                data: { name: `${name}'s Store`, platform: 'CUSTOM' }
            });

            const user = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    name,
                    merchantId: merchant.id,
                    role: 'ADMIN' // Default first user to ADMIN
                }
            });

            const token = authService.signToken(user.id);

            // Set HttpOnly Cookie
            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            return { token, user };
        },
        login: async (_: any, { email, password }: any, { res }: any) => {
            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) throw new Error('Invalid credentials');

            const valid = await authService.comparePassword(password, user.password);
            if (!valid) throw new Error('Invalid credentials');

            const token = authService.signToken(user.id);

            // Set HttpOnly Cookie
            res.cookie('token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
            });

            return { token, user };
        },
        logout: async (_: any, __: any, { res }: any) => {
            res.clearCookie('token');
            return true;
        },
        sendMessage: async (_: any, { conversationId, content }: any, context: any) => {
            if (!context.userId) throw new Error('Not authenticated');

            const message = await prisma.message.create({
                data: {
                    conversationId,
                    content,
                    senderType: 'AGENT',
                }
            });

            // Invalidate cache
            await redis.del(`conversations:${context.userId}`);

            return message;
        },
        generateAIResponse: async (_: any, { conversationId }: any) => {
            // Fetch context
            const messages = await prisma.message.findMany({
                where: { conversationId },
                orderBy: { createdAt: 'desc' },
                take: 10
            });

            const history = messages.reverse().map(m => `${m.senderType}: ${m.content}`).join('\n');
            const prompt = `Act as a helpful sales assistant. Here is the conversation history:\n${history}\n\nSuggest a helpful, sales-oriented response for the AGENT:`;

            return await groqService.generateCompletion(prompt);
        }
    }
};
