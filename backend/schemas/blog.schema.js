import { z } from "zod";
import { BLOG_STATUS } from "../constants/app.constants.js";

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID format");
const statusValues = [BLOG_STATUS.DRAFT, BLOG_STATUS.PUBLISHED, BLOG_STATUS.ARCHIVED];

export const blogIdParamSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
});

export const blogSlugParamSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(1, "Slug is required"),
  }),
});

export const paginationQuerySchema = z.object({
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});

export const createBlogSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, "Title is required"),
    content: z.string().optional(),
    categories: z.string().optional(),
    tags: z.string().optional(),
    seo: z.string().optional(),
    status: z.enum(statusValues).optional(),
  }),
});

export const updateBlogSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
  body: z.object({
    title: z.string().trim().min(1, "Title cannot be empty").optional(),
    content: z.array(z.any()).optional(),
    categories: z.array(z.string()).optional(),
    code: z.any().optional(),
    tags: z.array(z.string()).optional(),
    featuredImage: z.string().optional(),
    status: z.enum(statusValues).optional(),
    seo: z.record(z.string(), z.any()).optional(),
  }),
});

export const commentSchema = z.object({
  params: z.object({
    id: objectIdSchema,
  }),
  body: z.object({
    content: z.string().trim().min(1, "Comment content is required"),
  }),
});

export const commentLikeParamSchema = z.object({
  params: z.object({
    id: objectIdSchema,
    commentId: objectIdSchema,
  }),
});

export const replySchema = z.object({
  params: z.object({
    id: objectIdSchema,
    commentId: objectIdSchema,
  }),
  body: z.object({
    content: z.string().trim().min(1, "Reply content is required"),
  }),
});

export const publicBlogQuerySchema = z.object({
  query: z.object({
    category: z.string().optional(),
    tag: z.string().optional(),
    search: z.string().optional(),
    sortBy: z.enum(["trending", "latest", "recent", "mostLiked"]).optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});
