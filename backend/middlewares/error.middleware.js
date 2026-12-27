import { logger } from "../utils/logger.js";

/**
 * Handles requests to undefined routes with a 404 response.
 */
export function notFound(req, res, next) {
  res.status(404).json({ message: "Route not found" });
}

/**
 * Global Express error-handling middleware.
 */
export function errorHandler(err, req, res, next) {
  const status = err.statusCode || err.status || 500;

  logger.error("Unhandled request error", {
    method: req.method,
    path: req.originalUrl,
    status,
    error: err,
  });

  res.status(status).json({ message: err.message || "Server error" });
}
