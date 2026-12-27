import express from "express";
import {
  addComment,
  addReply,
  createBlog,
  deleteBlog,
  getAllBlogs,
  getBlogBySlug,
  getUserBlogById,
  getUserBlogs,
  toggleBlogLike,
  toggleCommentLike,
  updateBlog,
} from "../controllers/index.js";
import { auth, upload, validate } from "../middlewares/index.js";
import {
  blogIdParamSchema,
  blogSlugParamSchema,
  commentLikeParamSchema,
  commentSchema,
  createBlogSchema,
  paginationQuerySchema,
  replySchema,
  updateBlogSchema,
} from "../schemas/index.js";

const router = express.Router();

router.get("/all", validate(paginationQuerySchema), getAllBlogs);
router.get("/user-blogs", auth, getUserBlogs);
router.get("/user-blogs/:id", auth, validate(blogIdParamSchema), getUserBlogById);
router.get("/:slug", validate(blogSlugParamSchema), getBlogBySlug);

router.post(
  "/create-new-blogs",
  auth,
  upload.array("files"),
  validate(createBlogSchema),
  createBlog
);
router.patch("/:id", auth, validate(updateBlogSchema), updateBlog);
router.delete("/:id", auth, validate(blogIdParamSchema), deleteBlog);

router.post("/:id/like", auth, validate(blogIdParamSchema), toggleBlogLike);
router.post("/:id/comments", auth, validate(commentSchema), addComment);
router.post(
  "/:id/comments/:commentId/like",
  auth,
  validate(commentLikeParamSchema),
  toggleCommentLike
);
router.post("/:id/comments/:commentId/replies", auth, validate(replySchema), addReply);

export default router;
