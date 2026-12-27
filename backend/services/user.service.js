import { userRepository } from "../repositories/index.js";
import { ApiError } from "../utils/index.js";

export const userService = {
  /**
   * Fetches the authenticated user's profile fields.
   */
  async getCurrentUser(userId) {
    const user = await userRepository.findById(userId, "name email bio");
    if (!user) {
      throw new ApiError(404, "User not found");
    }
    return user;
  },

  /**
   * Updates the authenticated user's name and bio.
   */
  async updateProfile(userId, { name, bio }) {
    if (!name) {
      throw new ApiError(400, "Name is required");
    }

    const updatedUser = await userRepository.updateById(userId, { name, bio });
    return {
      message: "Profile updated successfully",
      name: updatedUser.name,
      bio: updatedUser.bio,
    };
  },
};
