import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Proxy /api to the local backend so relative API calls also work under
// `vite preview` (build + preview), not just the dev server.
const apiProxy = {
  "/api": { target: "http://localhost:5050", changeOrigin: true },
};

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: apiProxy,
  },
  preview: {
    port: 4173,
    proxy: apiProxy,
  },
});
