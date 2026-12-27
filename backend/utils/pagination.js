/**
 * Computes sanitized pagination parameters from a request query object.
 * @param {Record<string, unknown>} query
 * @param {number} [defaultLimit=10]
 * @param {number} [maxLimit=100]
 * @returns {{ page: number, limit: number, skip: number }}
 */
export function getPagination(query, defaultLimit = 10, maxLimit = 100) {
  const page = Math.max(parseInt(query.page || "1", 10) || 1, 1);
  const parsedLimit = parseInt(query.limit || String(defaultLimit), 10) || defaultLimit;
  const limit = Math.min(Math.max(parsedLimit, 1), maxLimit);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}
