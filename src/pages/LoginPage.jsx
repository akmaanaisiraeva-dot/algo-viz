// src/pages/LoginPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const result = login(form.identifier, form.password);
      if (result.success) {
        navigate("/visualizer");
      } else {
        setError(result.error);
      }
      setLoading(false);
    }, 600);
  };

  const demoLogin = (email, password) => {
    setForm({ identifier: email, password });
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(#00f5d4 1px, transparent 1px), linear-gradient(90deg, #00f5d4 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md fade-in-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 mb-4 text-3xl">
            ⬡
          </div>
          <h1 className="font-display text-2xl font-black tracking-widest text-cyan-400">ALGO.VIZ</h1>
          <p className="text-xs font-mono text-gray-500 mt-1 tracking-wider">КИРҮҮ ПАНЕЛИ</p>
        </div>

        {/* Card */}
        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-8 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-3 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <span className="text-red-400 text-lg">⚠</span>
                <p className="text-xs font-mono text-red-400">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-2 tracking-wider">
                EMAIL ЖЕ КОЛДОНУУЧУ АТЫ
              </label>
              <input
                type="text"
                value={form.identifier}
                onChange={(e) => setForm({ ...form, identifier: e.target.value })}
                placeholder="admin@algoviz.kg"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm font-mono text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-400/60 focus:bg-gray-800 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-2 tracking-wider">
                СЫРСӨЗ
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 pr-12 text-sm font-mono text-gray-200 placeholder-gray-600 focus:outline-none focus:border-cyan-400/60 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 text-sm"
                >
                  {showPass ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-cyan-400/10 hover:bg-cyan-400/20 border border-cyan-400/40 hover:border-cyan-400 text-cyan-400 font-mono text-sm tracking-widest rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                  ТЕКШЕРИЛҮҮДӨ...
                </>
              ) : "→ КИРҮҮ"}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="text-xs font-mono text-gray-600 mb-3 tracking-wider">ДЕМО АККАУНТТАР:</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Admin", email: "admin@algoviz.kg", pw: "Admin123!" },
                { label: "Demo", email: "demo@demo.com", pw: "demo1234" },
              ].map(({ label, email, pw }) => (
                <button
                  key={label}
                  onClick={() => demoLogin(email, pw)}
                  className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-lg text-xs font-mono text-gray-400 hover:text-gray-200 transition-all text-left"
                >
                  <div className="text-cyan-400/80 font-bold">{label}</div>
                  <div className="text-gray-600 text-xs truncate">{email}</div>
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-xs font-mono text-gray-600 mt-6">
            Аккаунт жокпу?{" "}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              Катталуу →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
