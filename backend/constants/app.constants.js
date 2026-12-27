/**
 * Application-wide constants shared across layers.
 */
export const BLOG_STATUS = Object.freeze({
  DRAFT: "draft",
  PUBLISHED: "published",
  ARCHIVED: "archived",
});

export const USER_ROLES = Object.freeze({
  USER: "user",
  ADMIN: "admin",
});

export const CONTENT_BLOCK_TYPES = Object.freeze([
  "paragraph",
  "image",
  "video",
  "code",
  "quote",
]);

export const UPDATABLE_BLOG_FIELDS = Object.freeze([
  "title",
  "content",
  "categories",
  "code",
  "tags",
  "featuredImage",
  "status",
  "seo",
]);

export const PAGINATION_DEFAULTS = Object.freeze({
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100,
  PUBLIC_MAX_LIMIT: 50,
});

export const PUBLIC_BLOG_SORT_OPTIONS = Object.freeze({
  trending: { views: -1 },
  latest: { updatedAt: -1 },
  recent: { createdAt: -1 },
  mostLiked: { likeCount: -1 },
});
