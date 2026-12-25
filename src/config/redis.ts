import { Redis } from "ioredis";
import env from "./env.js";

export const redis = new Redis(env.REDIS_URL, {
    lazyConnect: true,
    maxRetriesPerRequest: 3,
});


redis.on("error", (error) => {
    console.error("Redis error:", error.message);
});