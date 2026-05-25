import type { Request, Response, NextFunction } from "express";
import { addUserPost, getUserPosts } from "../service/postService.js";
import { io } from "../main.js";

export const addPost = async (req: Request, res: Response, next: NextFunction) => {
  const data = req.body;
  const { content, author } = req.body;

  if (!content) {
    return res.status(400).json({
      message: "Content is required",
    });
  }

  if (!author) {
    return res.status(400).json({
      message: "Author is required",
    });
  }

  if (content.length > 300) {
    return res.status(400).json({
      message: "Content too long",
    });
  }

  const result = await addUserPost(data);
  if (!result) {
    return res.status(400).json({ message: "Something Went Wrong" })
  } 
  io.emit("new-post",result)
  return res.status(200).json({ message: "Post Added Successfully", data: result })
}

export const getPosts = async (req: Request, res: Response, next: NextFunction) => {
  const { userId } = req.body;

  if (!userId) {
    return res.status(400).json({
      message: "UserId is required",
    });
  }

  const result = await getUserPosts(userId);
  if (result.length == 0) {
    return res.status(404).json({ message: "No Post Found" })
  } else {
    res.status(200).json({ message: "Post Fetched Successfully", data: result })
  }
}