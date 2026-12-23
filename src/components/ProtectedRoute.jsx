import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { status } = useAuth();
  if (status === "loading") return <div className="loading">Checking your session…</div>;
  if (status !== "authenticated") return <Navigate to="/login" replace />;
  return children;
}
