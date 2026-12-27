import {
  PAGINATION_DEFAULTS,
  PUBLIC_BLOG_SORT_OPTIONS,
} from "../constants/app.constants.js";
import { blogRepository } from "../repositories/index.js";
import { getPagination } from "../utils/index.js";

export const publicBlogService = {
  async getPublicBlogs(query) {
    const {
      category = null,
      tag = null,
      search = null,
      sortBy = "trending",
    } = query;

    const { page, limit, skip } = getPagination(
      query,
      PAGINATION_DEFAULTS.LIMIT,
      PAGINATION_DEFAULTS.PUBLIC_MAX_LIMIT
    );

    const filter = {};
    if (category) filter.categories = category;
    if (tag) filter.tags = tag;
    if (search) filter.title = { $regex: search, $options: "i" };

    const sortOrder = PUBLIC_BLOG_SORT_OPTIONS[sortBy] || PUBLIC_BLOG_SORT_OPTIONS.recent;
    const [total, blogs] = await blogRepository.findPublic({
      filter,
      sortOrder,
      skip,
      limit,
    });

    return {
      success: true,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      data: blogs,
    };
  },
};
