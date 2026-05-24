import { Router } from "express";
import { addPost, getPosts } from "../controller/postController.js";

const postRoutes = Router();

postRoutes.post('/',addPost);

postRoutes.get('/',getPosts);

export default postRoutes;