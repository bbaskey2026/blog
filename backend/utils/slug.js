/**
 * Generates a URL-safe slug from a title string.
 * @param {string} title
 * @returns {string}
 */
export function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

/**
 * Generates a unique slug for a Mongoose model, appending a timestamp if a collision exists.
 * @param {import("mongoose").Model<any>} Model
 * @param {string} title
 * @param {string} [excludeId] - Document ID to exclude when checking for collisions.
 * @returns {Promise<string>}
 */
export async function generateUniqueSlug(Model, title, excludeId) {
  let slug = generateSlug(title);
  const filter = excludeId ? { slug, _id: { $ne: excludeId } } : { slug };
  const exists = await Model.findOne(filter).select("_id").lean();

  if (exists) {
    slug = `${slug}-${Date.now()}`;
  }

  return slug;
}
