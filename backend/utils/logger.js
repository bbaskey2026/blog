import { env } from "../config/env.js";

const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const currentLevel = LOG_LEVELS[env.logLevel] ?? LOG_LEVELS.info;
const isProduction = env.nodeEnv === "production";

/**
 * Serializes an Error or arbitrary metadata object safely for logging.
 * @param {unknown} meta
 * @returns {Record<string, unknown>|undefined}
 */
function serializeMeta(meta) {
  if (meta === undefined || meta === null) return undefined;
  if (meta instanceof Error) {
    return {
      name: meta.name,
      message: meta.message,
      ...(isProduction ? {} : { stack: meta.stack }),
    };
  }
  if (typeof meta === "object") return meta;
  return { detail: String(meta) };
}

/**
 * Writes a structured log entry if the level meets the configured threshold.
 * @param {"error"|"warn"|"info"|"debug"} level
 * @param {string} message
 * @param {unknown} [meta]
 */
function writeLog(level, message, meta) {
  if (LOG_LEVELS[level] > currentLevel) return;

  const timestamp = new Date().toISOString();
  const payload = serializeMeta(meta);

  if (isProduction) {
    const entry = JSON.stringify({
      timestamp,
      level,
      message,
      ...(payload ? { meta: payload } : {}),
    });
    const out = level === "error" ? process.stderr : process.stdout;
    out.write(`${entry}\n`);
    return;
  }

  const prefix = `[${timestamp}] [${level.toUpperCase()}]`;
  const logFn = level === "error" ? console.error : level === "warn" ? console.warn : console.log;
  if (payload) {
    logFn(`${prefix} ${message}`, payload);
  } else {
    logFn(`${prefix} ${message}`);
  }
}

/**
 * Production-grade structured logger.
 */
export const logger = {
  error: (message, meta) => writeLog("error", message, meta),
  warn: (message, meta) => writeLog("warn", message, meta),
  info: (message, meta) => writeLog("info", message, meta),
  debug: (message, meta) => writeLog("debug", message, meta),
  /** Stream adapter for Morgan HTTP request logging. */
  httpStream: {
    write: (message) => writeLog("info", message.trim()),
  },
};
