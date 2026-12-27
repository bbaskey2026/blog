import express from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import { env } from "./config/env.js";
import { initializeDatabase } from "./config/database.js";
import { apiLimiter, errorHandler, notFound } from "./middlewares/index.js";
import { adminRoutes, authRoutes, blogRoutes } from "./routes/index.js";
import { logger } from "./utils/index.js";

const app = express();

// Security and payload middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(compression());

// HTTP request logging
const morganFormat = env.nodeEnv === "production" ? "combined" : "dev";
app.use(morgan(morganFormat, { stream: logger.httpStream }));

app.use(async (req, res, next) => {
  await initializeDatabase();
  next();
});

app.get("/", (req, res) => {
  res.status(200).json({ message: "Blog API is running" });
});

app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Rate limiting
app.use("/api", apiLimiter);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/admin", adminRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
