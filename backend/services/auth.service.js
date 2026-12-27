import { userRepository } from "../repositories/index.js";
import { ApiError, logger, signToken } from "../utils/index.js";

/**
 * Formats the public user payload returned by auth endpoints.
 * @param {import("mongoose").Document & Record<string, any>} user
 */
function buildAuthResponse(user) {
  return {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      interestedTopics: user.interestedTopics,
    },
    token: signToken(user._id),
  };
}

export const authService = {
  /**
   * Registers a new user and returns user info with a signed JWT.
   */
  async register({ name, email, password, interestedTopics }) {
    const exists = await userRepository.findByEmail(email);
    if (exists) {
      throw new ApiError(409, "Email already registered");
    }

    const user = await userRepository.create({
      name,
      email,
      password,
      interestedTopics: Array.isArray(interestedTopics) ? interestedTopics : [],
    });

    logger.info("User registered", { userId: user._id.toString() });
    return buildAuthResponse(user);
  },

  /**
   * Authenticates a user by email and password and returns user info with a signed JWT.
   */
  async login({ email, password }) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new ApiError(401, "Invalid credentials");
    }

    const isValid = await user.comparePassword(password);
    if (!isValid) {
      throw new ApiError(401, "Invalid credentials");
    }

    logger.info("User logged in", { userId: user._id.toString() });
    return buildAuthResponse(user);
  },
};
