import { publicBlogService } from "../services/index.js";
import { asyncHandler } from "../utils/index.js";

export const getPublicBlogs = asyncHandler(async (req, res) => {
  const result = await publicBlogService.getPublicBlogs(req.query);
  res.json(result);
});
