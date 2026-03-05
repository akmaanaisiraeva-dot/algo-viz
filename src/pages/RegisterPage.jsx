// src/pages/RegisterPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      const result = register(form);
      if (result.success) {
        navigate("/visualizer");
      } else {
        setErrors(result.errors || {});
      }
      setLoading(false);
    }, 600);
  };

  const fields = [
    { key: "name", label: "АТЫ-ЖӨНҮ", type: "text", placeholder: "Айзат Бекова" },
    { key: "username", label: "КОЛДОНУУЧУ АТЫ", type: "text", placeholder: "aizat_b" },
    { key: "email", label: "EMAIL", type: "email", placeholder: "aizat@gmail.com" },
    { key: "password", label: "СЫРСӨЗ", type: "password", placeholder: "Мин. 6 символ" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(#f72585 1px, transparent 1px), linear-gradient(90deg, #f72585 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md fade-in-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pink-500/10 border border-pink-500/30 mb-4 text-3xl">
            ✦
          </div>
          <h1 className="font-display text-2xl font-black tracking-widest text-pink-400">КАТТАЛУУ</h1>
          <p className="text-xs font-mono text-gray-500 mt-1 tracking-wider">ЖАҢЫ АККАУНТ ТҮЗҮҮ</p>
        </div>

        <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-8 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-4">
            {fields.map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="block text-xs font-mono text-gray-400 mb-2 tracking-wider">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={set(key)}
                  placeholder={placeholder}
                  required
                  className={`w-full bg-gray-800 border rounded-lg px-4 py-3 text-sm font-mono text-gray-200 placeholder-gray-600 focus:outline-none transition-colors ${
                    errors[key]
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-gray-700 focus:border-pink-400/60"
                  }`}
                />
                {errors[key] && (
                  <p className="mt-1.5 text-xs font-mono text-red-400 flex items-center gap-1">
                    <span>⚠</span> {errors[key]}
                  </p>
                )}
              </div>
            ))}

            {/* Password strength */}
            {form.password && (
              <div>
                <div className="flex gap-1 h-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`flex-1 rounded-full transition-all ${
                      form.password.length >= i * 2
                        ? i <= 1 ? "bg-red-500" : i <= 2 ? "bg-yellow-500" : i <= 3 ? "bg-blue-500" : "bg-green-500"
                        : "bg-gray-700"
                    }`} />
                  ))}
                </div>
                <p className="text-xs font-mono text-gray-600 mt-1">
                  {form.password.length < 4 ? "Алсыз" : form.password.length < 6 ? "Орточо" : form.password.length < 8 ? "Жакшы" : "Күчтүү"}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/40 hover:border-pink-400 text-pink-400 font-mono text-sm tracking-widest rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border border-pink-400/30 border-t-pink-400 rounded-full animate-spin" />
                  КАТТАЛУУДА...
                </>
              ) : "✦ АККАУНТ ТҮЗҮҮ"}
            </button>
          </form>

          <p className="text-center text-xs font-mono text-gray-600 mt-6">
            Аккаунтуңуз барбы?{" "}
            <Link to="/login" className="text-pink-400 hover:text-pink-300 transition-colors">← Кирүү</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
