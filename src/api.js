import { API_BASE_URL } from "./api/baseUrl";

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      // Generous timeout: the free-tier backend can take a while to cold-start.
      signal: options.signal || AbortSignal.timeout(60000),
    });
  } catch {
    throw new Error("Cannot reach the server. It may be waking up — please try again in a moment.");
  }
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      // Session is no longer valid; send the user back to login.
      localStorage.removeItem("token");
      if (window.location.pathname !== "/login") window.location.assign("/login");
    }
    const list = Array.isArray(data.errors)
      ? data.errors.map((item) => (typeof item === "string" ? item : item.message || item.msg)).filter(Boolean).join(" ")
      : "";
    throw new Error(data.message || list || "Request failed");
  }

  return data;
}
