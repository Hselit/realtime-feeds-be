import { redisClient } from "../config/redis.js";
import { Post } from "../models/postModel.js"

export const getUserPosts = async (userId: string) => {

  const cacheKey = `post:${userId}`;
  const cachedPost = await redisClient.get(cacheKey);

  if (cachedPost) {
    console.log("Cache Hit");
    return JSON.parse(cachedPost);
  }

  const posts = await Post.find({
    author: userId
  }).sort({
    createdAt: -1,
  }).limit(10);

  await redisClient.set(
    cacheKey,
    JSON.stringify(posts), {
    EX: 60
  }
  )

  return posts
}

export const addUserPost = async (
  data: {
    author: string;
    content: string;
    imageUrl?: string;
  }
) => {
  const post = await Post.create(data);

  return post;
};