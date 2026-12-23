import axios from "axios";
import { API_BASE_URL } from "./baseUrl";

const api = axios.create({
  baseURL: API_BASE_URL,
  // Generous timeout: the free-tier backend can take a while to cold-start.
  timeout: 60000,
  headers: { "Content-Type": "application/json" },
});

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.skipAuthRedirect && unauthorizedHandler) {
      unauthorizedHandler();
    }
    return Promise.reject(error);
  }
);

export default api;
