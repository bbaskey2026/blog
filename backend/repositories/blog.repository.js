import Blog from "../models/blog.model.js";

/**
 * Data access methods for the Blog collection.
 */
export const blogRepository = {
  async findPaginated({ skip, limit }) {
    return Promise.all([
      Blog.find({})
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("author", "name email profilePic")
        .populate({
          path: "comments",
          select: "content author createdAt",
          populate: { path: "author", select: "name profilePic" },
        })
        .select("-__v")
        .lean()
        .exec(),
      Blog.countDocuments({}),
    ]);
  },

  findByAuthor: (authorId) =>
    Blog.find({ author: authorId })
      .sort({ createdAt: -1 })
      .populate("author", "name email"),

  create: (data) => Blog.create(data),

  findByIdAndAuthor: (id, authorId) =>
    Blog.findOne({ _id: id, author: authorId })
      .populate("author", "name email profilePic")
      .populate({
        path: "comments",
        select: "content author createdAt likes replies",
        populate: { path: "author", select: "name profilePic" },
      }),

  findPublishedBySlug: (slug) =>
    Blog.findOne({ slug, status: "published" })
      .populate("author", "name email")
      .populate("comments.user", "name email"),

  findById: (id) => Blog.findById(id),

  deleteById: (id) => Blog.findByIdAndDelete(id),

  async findPublic({ filter, sortOrder, skip, limit }) {
    return Promise.all([
      Blog.countDocuments(filter),
      Blog.find(filter)
        .populate("author", "name email")
        .sort(sortOrder)
        .skip(skip)
        .limit(limit),
    ]);
  },

  save: (blog) => blog.save(),
};
