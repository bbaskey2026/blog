import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  throw new Error("VITE_API_URL must be set for production builds.");
}

const apiBaseUrl = (configuredApiUrl || "http://localhost:5000").replace(/\/+$/, "");

const api = axios.create({ baseURL: apiBaseUrl });

export const apiUrl = (path) => `${apiBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;

export default api;