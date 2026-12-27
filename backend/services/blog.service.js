import Blog from "../models/blog.model.js";
import { BLOG_STATUS, UPDATABLE_BLOG_FIELDS } from "../constants/app.constants.js";
import { blogRepository } from "../repositories/index.js";
import {
  ApiError,
  generateUniqueSlug,
  getPagination,
  logger,
  mapUploadedFiles,
} from "../utils/index.js";

/**
 * Toggles a user ID inside a Mongoose ObjectId array and returns the new liked state.
 */
function toggleLike(likes, userId) {
  const alreadyLiked = likes.some((id) => id.toString() === userId);
  const updatedLikes = alreadyLiked
    ? likes.filter((id) => id.toString() !== userId)
    : [...likes, userId];

  return { likes: updatedLikes, liked: !alreadyLiked };
}

/**
 * Parses a JSON array string for blog content blocks.
 */
function parseBlogContent(rawContent) {
  if (!rawContent) return [];

  let parsed;
  try {
    parsed = JSON.parse(rawContent);
  } catch {
    throw new ApiError(400, "Content must be valid JSON array");
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new ApiError(400, "Content must be a non-empty array");
  }

  return parsed;
}

export const blogService = {
  async getAllBlogs(query) {
    const { page, limit, skip } = getPagination(query);
    const [items, total] = await blogRepository.findPaginated({ skip, limit });

    const blogs = items.map((blog) => {
      const likesCount = blog.likes ? blog.likes.length : 0;
      const commentsCount = blog.comments ? blog.comments.length : 0;
      const viewsCount = blog.views || 0;

      return {
        ...blog,
        totalLikes: likesCount,
        totalComments: commentsCount,
        likesCount,
        commentsCount,
        viewsCount,
      };
    });

    return {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      items: blogs,
    };
  },

  async getUserBlogs(userId) {
    return blogRepository.findByAuthor(userId);
  },

  async createBlog(body, files, userId) {
    const { title } = body;
    if (!title) {
      throw new ApiError(400, "Title is required");
    }

    const content = parseBlogContent(body.content);

    const data = {
      title,
      content,
      categories: body.categories ? JSON.parse(body.categories) : [],
      tags: body.tags ? JSON.parse(body.tags) : [],
      seo: body.seo ? JSON.parse(body.seo) : {},
      status: body.status || BLOG_STATUS.DRAFT,
      author: userId,
    };

    if (files && files.length > 0) {
      data.content = [...data.content, ...mapUploadedFiles(files)];
    }

    data.slug = await generateUniqueSlug(Blog, data.title);

    const blog = await blogRepository.create(data);
    logger.info("Blog created", { blogId: blog._id.toString(), authorId: userId });
    return blog;
  },

  async getUserBlogById(blogId, userId) {
    const blog = await blogRepository.findByIdAndAuthor(blogId, userId);
    if (!blog) {
      throw new ApiError(404, "Blog not found or access denied");
    }
    return blog;
  },

  async getBlogBySlug(slug) {
    const blog = await blogRepository.findPublishedBySlug(slug);
    if (!blog) {
      throw new ApiError(404, "Blog not found");
    }

    blog.views = (blog.views || 0) + 1;
    await blogRepository.save(blog);
    return blog;
  },

  async updateBlog(blogId, updates, userId) {
    const blog = await blogRepository.findById(blogId);
    if (!blog) {
      throw new ApiError(404, "Blog not found");
    }
    if (blog.author.toString() !== userId) {
      throw new ApiError(403, "Forbidden");
    }

    const previousTitle = blog.title;
    for (const field of UPDATABLE_BLOG_FIELDS) {
      if (updates[field] !== undefined) {
        blog[field] = updates[field];
      }
    }

    if (updates.title && updates.title !== previousTitle) {
      blog.slug = await generateUniqueSlug(Blog, updates.title, blog._id);
    }

    await blogRepository.save(blog);
    logger.info("Blog updated", { blogId: blog._id.toString(), authorId: userId });
    return blog;
  },

  async deleteBlog(blogId, userId) {
    const blog = await blogRepository.findById(blogId);
    if (!blog) {
      throw new ApiError(404, "Blog not found");
    }
    if (blog.author.toString() !== userId) {
      throw new ApiError(403, "Forbidden");
    }

    await blogRepository.deleteById(blogId);
    logger.info("Blog deleted", { blogId, userId });
    return { message: "Blog deleted successfully" };
  },

  async toggleBlogLike(blogId, userId) {
    const blog = await blogRepository.findById(blogId);
    if (!blog) {
      throw new ApiError(404, "Not found");
    }

    const { likes, liked } = toggleLike(blog.likes, userId);
    blog.likes = likes;
    await blogRepository.save(blog);

    return { likesCount: blog.likes.length, liked };
  },

  async addComment(blogId, userId, content) {
    const blog = await blogRepository.findById(blogId);
    if (!blog) {
      throw new ApiError(404, "Not found");
    }

    blog.comments.push({ user: userId, content });
    await blogRepository.save(blog);
    return blog.comments.at(-1);
  },

  async toggleCommentLike(blogId, commentId, userId) {
    const blog = await blogRepository.findById(blogId);
    if (!blog) {
      throw new ApiError(404, "Not found");
    }

    const comment = blog.comments.id(commentId);
    if (!comment) {
      throw new ApiError(404, "Comment not found");
    }

    const { likes, liked } = toggleLike(comment.likes, userId);
    comment.likes = likes;
    await blogRepository.save(blog);

    return { likesCount: comment.likes.length, liked };
  },

  async addReply(blogId, commentId, userId, content) {
    const blog = await blogRepository.findById(blogId);
    if (!blog) {
      throw new ApiError(404, "Not found");
    }

    const comment = blog.comments.id(commentId);
    if (!comment) {
      throw new ApiError(404, "Comment not found");
    }

    comment.replies.push({ user: userId, content });
    await blogRepository.save(blog);
    return comment.replies.at(-1);
  },
};
