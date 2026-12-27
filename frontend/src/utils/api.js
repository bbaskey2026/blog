import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const defaultApiUrl = import.meta.env.DEV
  ? "http://localhost:5000"
  : "https://blog-3xza.vercel.app";
const apiBaseUrl = (configuredApiUrl || defaultApiUrl).replace(/\/+$/, "");

const api = axios.create({ baseURL: apiBaseUrl });

export const apiUrl = (path) => `${apiBaseUrl}${path.startsWith("/") ? path : `/${path}`}`;

export default api;