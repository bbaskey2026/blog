import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/**
 * Hook for accessing authentication state (`user`, `token`, `login`, `logout`, `loading`).
 */
export function useAuth() {
  return useContext(AuthContext);
}
