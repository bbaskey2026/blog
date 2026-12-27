/**
 * Formats an ISO date string into a readable short date (e.g., "Dec 27, 2026").
 */
export function formatDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/**
 * Estimates reading time in minutes from blog content blocks.
 */
export function calculateReadTime(content) {
  if (!Array.isArray(content)) return "1 min read";
  const wordCount = content.reduce((count, item) => {
    if (item?.type === "paragraph" && typeof item.value === "string") {
      return count + item.value.trim().split(/\s+/).filter(Boolean).length;
    }
    return count;
  }, 0);
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}
