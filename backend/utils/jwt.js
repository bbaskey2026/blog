import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

/**
 * Signs a JWT token for the given user ID.
 * @param {string} userId
 * @returns {string}
 */
export function signToken(userId) {
  return jwt.sign({ id: userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

/**
 * Verifies a JWT token and returns its decoded payload.
 * @param {string} token
 * @returns {jwt.JwtPayload | string}
 */
export function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret);
}
