import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setError("");
    setBusy(true);
    try {
      await login(form.username, form.password);
      navigate("/admin/news");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-slate-100 text-2xl font-semibold tracking-tight mb-1">
          Admin
        </h1>
        <p className="text-slate-500 text-sm mb-8">Nishkam Trading Academy</p>

        <div className="space-y-3">
          <input
            className="w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <input
            type="password"
            className="w-full bg-slate-900 border border-slate-800 rounded-md px-3 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-slate-600"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            onClick={submit}
            disabled={busy}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-md py-2.5 font-medium transition"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}
