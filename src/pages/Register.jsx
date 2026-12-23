import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "REPORTER" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setError("");
    setSubmitting(true);
    try {
      const data = await register({ ...form, name: form.name.trim(), email: form.email.trim() });
      const homeByRole = { REPORTER: "/reporter", HANDLER: "/handler", ESCALATION_MANAGER: "/escalation" };
      navigate(homeByRole[data.user?.role || form.role] || "/login");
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
    <AuthLayout activePage="register">
      <section className="auth-card">
        <h1>Create account</h1>
        <p className="muted">Join Escalation Desk for conditional escalation case management.</p>
        {error && <div className="alert">{error}</div>}
        <form onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>Password<input name="password" type="password" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
          <label>Role
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="REPORTER">Reporter</option>
              <option value="HANDLER">Handler</option>
              <option value="ESCALATION_MANAGER">Escalation Manager</option>
            </select>
          </label>
          <button className="button" type="submit" disabled={submitting}>{submitting ? "Registering…" : "Register"}</button>
        </form>
        <p className="muted">Already registered? <Link to="/login">Sign in</Link></p>
      </section>
    </AuthLayout>
  );
}
