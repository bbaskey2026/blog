import { clsx } from "clsx";

/**
 * Combines class names conditionally (shadcn-style helper without Tailwind).
 */
export function cn(...inputs) {
  return clsx(inputs);
}
