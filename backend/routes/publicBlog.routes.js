import express from "express";
import { getPublicBlogs } from "../controllers/index.js";
import { validate } from "../middlewares/index.js";
import { publicBlogQuerySchema } from "../schemas/index.js";

const router = express.Router();

router.get("/", validate(publicBlogQuerySchema), getPublicBlogs);

export default router;
