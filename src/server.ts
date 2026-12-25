import app from './app.js';
import env from './config/env.js';
import { prisma } from './config/database.js';
import { redis } from './config/redis.js';

async function startServer() {
    try {
        await prisma.$connect();
        console.log('Connected to the database');

        await redis.connect();
        await redis.ping();
        console.log('Connected to Redis');

        app.listen(env.PORT, () => {
            console.log(`Server is running on port ${env.PORT}`);
        })
    }
    catch (error) {
        console.error('Error starting the server:', error);

        await prisma.$disconnect();
        redis.disconnect();

        process.exit(1);
    }
}

startServer();