import dns from "node:dns";
import mongoose from "mongoose";
import { logger } from "../utils/logger.js";

// Use public DNS resolvers so mongodb+srv SRV lookups succeed when local DNS refuses them.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

/**
 * Connects to MongoDB using the provided connection URI.
 * @param {string} uri - MongoDB connection string.
 */
export async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { autoIndex: true });
  logger.info("MongoDB connected");
}
