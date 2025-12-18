import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const platformService = {
    async getMerchantStats(merchantId: string) {
        // Real implementation of stats aggregation
        const activeConversations = await prisma.conversation.count({
            where: { merchantId, status: 'OPEN' }
        });

        // Placeholder for revenue (requires Order model)
        const totalRevenue = 0;

        // Placeholder for recovered (requires Cart model updates)
        const recoveredCarts = await prisma.cart.count({
            where: {
                conversation: { merchantId },
                isRecovered: true
            }
        });

        return {
            activeConversations,
            totalRevenue,
            recoveredCarts
        };
    },

    async createMerchant(userId: string, name: string) {
        return await prisma.merchant.create({
            data: {
                name: `${name}'s Store`,
                platform: 'CUSTOM',
                users: { connect: { id: userId } }
            }
        });
    }
};
