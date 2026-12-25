import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    DATABASE_URL: z.string().min(1),
    REDIS_URL: z.string().min(1),
    JWT_SECRET: z.string().min(32),
    PAYMENT_WEBHOOK_SECRET: z.string().min(1),
    ENABLE_EVAL_ENDPOINTS: z.enum(["true", "false"]).default("false").transform((value) => value === "true"),
    DISPATCH_RADIUS_KM: z.coerce.number().positive().default(5),
    OFFER_EXPIRY_SECONDS: z.coerce.number().positive().default(30),
    RIDER_OFFLINE_SECONDS: z.coerce.number().positive().default(60),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
    console.error('Invalid environment variables:', parsedEnv.error.flatten().fieldErrors);
    throw new Error('Invalid environment variables');
}

export default parsedEnv.data;
