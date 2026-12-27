import { blogService } from "../services/index.js";
import { asyncHandler } from "../utils/index.js";

export const getAllBlogs = asyncHandler(async (req, res) => {
  const result = await blogService.getAllBlogs(req.query);
  res.json(result);
});

export const getUserBlogs = asyncHandler(async (req, res) => {
  const blogs = await blogService.getUserBlogs(req.user.id);
  res.json(blogs);
});

export const createBlog = asyncHandler(async (req, res) => {
  const blog = await blogService.createBlog(req.body, req.files, req.user.id);
  res.status(201).json(blog);
});

export const getUserBlogById = asyncHandler(async (req, res) => {
  const blog = await blogService.getUserBlogById(req.params.id, req.user.id);
  res.json(blog);
});

export const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await blogService.getBlogBySlug(req.params.slug);
  res.json(blog);
});

export const updateBlog = asyncHandler(async (req, res) => {
  const blog = await blogService.updateBlog(req.params.id, req.body, req.user.id);
  res.json(blog);
});

export const deleteBlog = asyncHandler(async (req, res) => {
  const result = await blogService.deleteBlog(req.params.id, req.user.id);
  res.json(result);
});

export const toggleBlogLike = asyncHandler(async (req, res) => {
  const result = await blogService.toggleBlogLike(req.params.id, req.user.id);
  res.json(result);
});

export const addComment = asyncHandler(async (req, res) => {
  const comment = await blogService.addComment(req.params.id, req.user.id, req.body.content);
  res.status(201).json(comment);
});

export const toggleCommentLike = asyncHandler(async (req, res) => {
  const result = await blogService.toggleCommentLike(
    req.params.id,
    req.params.commentId,
    req.user.id
  );
  res.json(result);
});

export const addReply = asyncHandler(async (req, res) => {
  const reply = await blogService.addReply(
    req.params.id,
    req.params.commentId,
    req.user.id,
    req.body.content
  );
  res.status(201).json(reply);
});
