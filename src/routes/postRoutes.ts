import { Router } from "express";
import { addPost, getPosts } from "../controller/postController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const postRoutes = Router();

postRoutes.post('/',asyncHandler(addPost));

postRoutes.get('/',asyncHandler(getPosts));

export default postRoutes;