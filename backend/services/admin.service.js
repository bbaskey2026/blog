import { userRepository } from "../repositories/index.js";

export const adminService = {
  /**
   * Lists all users with non-sensitive profile fields.
   */
  async listUsers() {
    return userRepository.findAll("name email lastLogin role createdAt");
  },
};
