import { createClient } from "redis";
import dotenv from 'dotenv';
dotenv.config();

const redisUrl: string = process.env.REDIS_URL!

if (!redisUrl) {
throw new Error(
"REDIS_URL missing"
);
}

export const redisClient = createClient({
    url:redisUrl,
  });

redisClient.on("error",(err: any) => {
  console.error(err);
})

export const connectRedis = async() => {
  await redisClient.connect();
  console.log("Redis Connected")
}