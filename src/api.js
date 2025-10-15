/**
 * Global Axios configuration for API calls.
 * Automatically switches between environment variables
 * and localhost fallback for development.
 */

import axios from "axios";

// Determine API base URL (prefers environment variable)
const API_BASE_URL =
  import.meta.env.VITE_API_URL?.trim() || "http://localhost:5050/api";

// Create Axios instance with safe defaults
const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // no cookies used; purely anonymous
});

// --- Optional: simple logging for development ---
if (import.meta.env.DEV) {
  console.log("🌐 API configured:", API_BASE_URL);

  API.interceptors.request.use((config) => {
    console.log(`➡️ [${config.method?.toUpperCase()}]`, config.url, config.data || "");
    return config;
  });

  API.interceptors.response.use(
    (res) => {
      console.log(`✅ Response from ${res.config.url}:`, res.status);
      return res;
    },
    (err) => {
      console.error("❌ API Error:", err.message);
      return Promise.reject(err);
    }
  );
}

export default API;
