import app from "./app.js";
import { env } from "./config/env.js";
import { initializeDatabase } from "./config/database.js";
import { logger } from "./utils/index.js";

/**
 * Bootstraps the database connection, ensures indexes, and starts the HTTP server.
 */
async function startServer() {
  try {
    await initializeDatabase();

    app.listen(env.port, () => {
      logger.info(`Server running on http://localhost:${env.port}`, {
        env: env.nodeEnv,
        port: env.port,
      });
    });
  } catch (err) {
    logger.error("Failed to start server", err);
    process.exit(1);
  }
}

startServer();
