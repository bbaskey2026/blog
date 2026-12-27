import { env } from "../config/env.js";
import { userRepository } from "../repositories/index.js";
import { logger, verifyToken } from "../utils/index.js";

/**
 * Extracts a Bearer token from the Authorization header.
 * @param {import("express").Request} req
 * @returns {string | null}
 */
export function extractBearerToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : null;
}

/**
 * Authenticates requests via JWT and attaches the user document to `req.user`.
 */
export async function auth(req, res, next) {
  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = verifyToken(token);
    const user = await userRepository.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (err) {
    logger.warn("Authentication failed", { reason: err.message, path: req.originalUrl });
    return res.status(401).json({ message: "Invalid token" });
  }
}

/**
 * Restricts access to users whose email is listed in `ADMIN_EMAILS`.
 */
export async function verifyAdminByEmail(req, res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = verifyToken(token);
    const user = await userRepository.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    if (!env.adminEmails.includes(user.email)) {
      logger.warn("Admin access denied", { email: user.email, path: req.originalUrl });
      return res.status(403).json({ message: "Forbidden: Admins only" });
    }

    req.user = user;
    next();
  } catch (err) {
    logger.warn("Admin authentication failed", { reason: err.message, path: req.originalUrl });
    return res.status(401).json({ message: "Invalid token" });
  }
}
