import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import { connectDB } from './config/server.js';
import { connectRedis } from './config/redis.js';
import postRoutes from './routes/postRoutes.js';

const app = express();

await connectDB();
await connectRedis();

app.use(express.json());

app.use('/post',postRoutes);

app.listen(3000,()=>{
  console.info("Server running at 3000");
})