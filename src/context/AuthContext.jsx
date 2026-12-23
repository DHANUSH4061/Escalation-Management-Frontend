import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe, loginUser, registerUser } from "../api/authApi";
import { setUnauthorizedHandler } from "../api/axiosClient";

const AuthContext = createContext(null);

const extractUser = (data) => {
  const candidate = data?.user ?? data?.data?.user ?? data?.data ?? null;
  return candidate && typeof candidate === "object" ? candidate : null;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // No stored token means guest: resolve immediately instead of waiting on
  // GET /api/auth/me, which can hang on a cold-starting backend and leave
  // first-time visitors staring at "Loading...".
  const [status, setStatus] = useState(() =>
    localStorage.getItem("token") ? "loading" : "guest"
  );
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    let cancelled = false;
    getMe({ skipAuthRedirect: true })
      .then((response) => {
        if (cancelled) return;
        setUser(extractUser(response.data));
        setStatus("authenticated");
      })
      .catch((error) => {
        if (cancelled) return;
        // Only an explicit 401 invalidates the session. A network error or
        // timeout (e.g. backend cold start) keeps the token for next load.
        if (error.response?.status === 401) localStorage.removeItem("token");
        setUser(null);
        setStatus("guest");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const forceLogout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
    setStatus("guest");
    navigate("/login", { replace: true });
  }, [navigate]);

  useEffect(() => setUnauthorizedHandler(forceLogout), [forceLogout]);

  const login = async (email, password) => {
    const response = await loginUser({ email, password });
    const token = response.data.token ?? response.data.data?.token;
    if (token) localStorage.setItem("token", token);
    let currentUser = extractUser(response.data);
    if (!currentUser) {
      // Cookie/token-only login response: fetch the profile explicitly.
      currentUser = extractUser((await getMe({ skipAuthRedirect: true })).data);
    }
    setUser(currentUser);
    setStatus("authenticated");
    return { ...response.data, user: currentUser };
  };

  const register = async (data) => {
    const response = await registerUser(data);
    const token = response.data.token ?? response.data.data?.token;
    if (token) localStorage.setItem("token", token);
    let currentUser = extractUser(response.data);
    if (!currentUser && token) {
      currentUser = extractUser((await getMe({ skipAuthRedirect: true })).data);
    }
    setUser(currentUser);
    setStatus(token ? "authenticated" : "guest");
    return { ...response.data, user: currentUser };
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setStatus("guest");
  };

  return (
    <AuthContext.Provider value={{ user, status, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
