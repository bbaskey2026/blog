import User from "../models/user.model.js";

/**
 * Data access methods for the User collection.
 */
export const userRepository = {
  findByEmail: (email) => User.findOne({ email }),

  findById: (id, selectFields) => {
    const query = User.findById(id);
    return selectFields ? query.select(selectFields) : query;
  },

  create: (data) => User.create(data),

  updateById: (id, updates) =>
    User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }),

  findAll: (projection = "name email lastLogin role createdAt") =>
    User.find({}, projection),
};
