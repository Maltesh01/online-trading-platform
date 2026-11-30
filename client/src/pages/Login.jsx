import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await api(`/auth/${mode}`, { method: "POST", body: form });
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card auth" onSubmit={submit}>
      <h2>{mode === "login" ? "Welcome back" : "Create account"}</h2>
      {mode === "register" && (
        <input placeholder="Full name" value={form.name} onChange={set("name")} required />
      )}
      <input type="email" placeholder="Email" value={form.email} onChange={set("email")} required />
      <input type="password" placeholder="Password (min 6 chars)" value={form.password} onChange={set("password")} required />
      {error && <p className="error">{error}</p>}
      <button className="btn" type="submit">{mode === "login" ? "Login" : "Register"}</button>
      <p className="muted link" onClick={() => setMode(mode === "login" ? "register" : "login")}>
        {mode === "login" ? "New here? Create an account" : "Already registered? Login"}
      </p>
      {mode === "register" && <p className="muted small">You start with ₹1,00,000 virtual cash.</p>}
    </form>
  );
}
