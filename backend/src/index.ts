import { ApolloServer } from 'apollo-server-express';
import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';
import { authService } from './services/auth.service';

dotenv.config();

async function startServer() {
    const app = express();

    // Middleware
    const corsOptions = {
        origin: [
            'http://localhost:5173',
            'http://127.0.0.1:5173',
            'http://172.22.111.169:5173',
            'http://localhost:3001',
            'http://127.0.0.1:3001',
            'http://172.22.111.169:3001'
        ],
        credentials: true
    };

    app.use(cors(corsOptions));
    app.use(cookieParser());
    // Note: Apollo Server ApplyMiddleware handles CORS, but sometimes we need explicit setup for cookies
    // defined in server config below.

    const server = new ApolloServer({
        typeDefs,
        resolvers,
        context: ({ req, res }) => {
            const token = req.cookies.token || req.headers.authorization?.replace('Bearer ', '') || '';
            const user = authService.verifyToken(token);
            return {
                userId: user?.userId,
                res,
                req
            };
        }
    });

    await server.start();

    server.applyMiddleware({
        app,
        cors: false // Disable Apollo's default CORS to prevent conflicts
    });

    const httpServer = http.createServer(app);
    const PORT = process.env.PORT || 4000;

    httpServer.listen(PORT, () => {
        console.log(`🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`);
        console.log(`Running with Groq Model: ${process.env.GROQ_MODEL} (Cookie Auth Enabled)`);
    });
}

startServer();
