import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import http from 'http';
import {Server} from 'socket.io';
import cors from 'cors';

import { connectDB } from './config/server.js';
import { connectRedis } from './config/redis.js';
import postRoutes from './routes/postRoutes.js';

const app = express();

app.use(cors());

app.use(express.json());

const server = http.createServer(app);

export const io = new Server(
  server,
  {
    cors: {
      origin: "*"
    },
  }
);

io.on("connection", (socket) => {
  console.log("User Connected", socket.id);

  socket.on(
    "disconnect",
    () => {
      console.log(
        "User disconnected"
      );
    });

})

const startServer = async () => {
  await connectDB();
  await connectRedis();

  app.use('/post', postRoutes);

  server.listen(3000, () => {
    console.info("Server running at 3000");
  })
}

startServer();