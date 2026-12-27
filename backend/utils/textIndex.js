import Blog from "../models/blog.model.js";
import { logger } from "./logger.js";

const TEXT_INDEX_NAME = "blog_text_index";
const LANGUAGE_OVERRIDE_FIELD = "textIndexLanguage";

/**
 * Ensures the MongoDB text index exists on the Blog collection.
 * Uses a custom `language_override` so `content.language` (e.g. "javascript" for code blocks)
 * is not interpreted by MongoDB as a natural-language stemmer override.
 */
export async function ensureTextIndex() {
  try {
    const indexes = await Blog.collection.indexes();
    const existing = indexes.find((idx) => idx.name === TEXT_INDEX_NAME);

    const needsRecreate =
      existing &&
      (existing.key?.tags ||
        existing.key?.categories ||
        existing.language_override !== LANGUAGE_OVERRIDE_FIELD);

    if (needsRecreate) {
      await Blog.collection.dropIndex(TEXT_INDEX_NAME);
      logger.info("Dropped incompatible blog_text_index");
    }

    await Blog.collection.createIndex(
      { title: "text", "content.value": "text" },
      { name: TEXT_INDEX_NAME, language_override: LANGUAGE_OVERRIDE_FIELD }
    );
    logger.info("Blog text index ensured");
  } catch (err) {
    logger.warn("Text index creation skipped", { reason: err?.message });
  }
}
