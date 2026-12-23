import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);
    try {
      const data = await login(form.email.trim(), form.password);
      const homeByRole = { REPORTER: "/reporter", HANDLER: "/handler", ESCALATION_MANAGER: "/escalation" };
      navigate(homeByRole[data.user?.role] || "/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (err.response ? err.message : "Cannot reach the server. It may be waking up — please try again in a moment.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout activePage="login">
      <section className="auth-card">
        <h1>Welcome back</h1>
        <p className="muted">Sign in to Escalation Desk, the conditional escalation workspace.</p>
        {error && <div className="alert">{error}</div>}
        <form onSubmit={submit}>
          <label>Email<input name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
          <button className="button" type="submit" disabled={submitting}>{submitting ? "Signing in…" : "Sign in"}</button>
        </form>
        <p className="muted">No account? <Link to="/register">Register</Link></p>
      </section>
    </AuthLayout>
  );
}
