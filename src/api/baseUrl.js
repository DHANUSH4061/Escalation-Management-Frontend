// API base URL resolution, in priority order:
// 1. VITE_API_URL, when set at build time (local dev, tester builds, Vercel env).
// 2. On a deployed (non-localhost) host with no env var, the live Render backend,
//    so the production site still works if the Vercel env var is missing.
// 3. Local development / tester default: the backend on localhost:5050.
const PRODUCTION_API_URL = "https://final-project-zldf.onrender.com";
const LOCAL_API_URL = "http://localhost:5050";

function resolveApiBaseUrl() {
  const configured = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
  if (configured) return configured;

  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const isLocalHost = ["localhost", "127.0.0.1", "::1", ""].includes(hostname);
  return isLocalHost ? LOCAL_API_URL : PRODUCTION_API_URL;
}

export const API_BASE_URL = resolveApiBaseUrl();
