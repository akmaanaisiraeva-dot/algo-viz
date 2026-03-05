// src/pages/ProfilePage.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { ALGORITHMS } from "../utils/algorithms";

const LS_HISTORY_KEY = "algoviz_history";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_HISTORY_KEY) || "[]");
      setHistory(raw.filter(h => h.user === user?.name));
    } catch { setHistory([]); }
  }, [user]);

  const algoFreq = Object.entries(
    history.reduce((acc, h) => { acc[h.algo] = (acc[h.algo] || 0) + 1; return acc; }, {})
  ).sort((a, b) => b[1] - a[1]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-gray-600 mb-8 tracking-wider">
          <span>🏠</span><span>/</span><span className="text-cyan-400">профиль</span>
        </div>

        {/* Profile card */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-6">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="w-20 h-20 rounded-2xl bg-cyan-400/10 border-2 border-cyan-400/30 flex items-center justify-center text-3xl font-display font-black text-cyan-400">
              {user?.avatar}
            </div>
            <div>
              <h1 className="font-display text-2xl font-black tracking-wider text-white">{user?.name}</h1>
              <p className="text-sm font-mono text-gray-500 mt-0.5">@{user?.username}</p>
              <p className="text-xs font-mono text-gray-600 mt-1">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2 py-0.5 rounded text-xs font-mono border ${user?.role === "admin" ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" : "text-cyan-400 border-cyan-400/30 bg-cyan-400/10"}`}>
                  {user?.role === "admin" ? "👑 Администратор" : "👤 Колдонуучу"}
                </span>
                <span className="text-xs font-mono text-gray-600">с {user?.createdAt}</span>
              </div>
            </div>
            <button
              onClick={logout}
              className="ml-auto px-5 py-2.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-mono rounded-xl transition-all"
            >
              🚪 Чыгуу
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Сессиялар", value: history.length, icon: "📊", color: "#00f5d4" },
            { label: "Салыштыруулар", value: history.reduce((s, h) => s + (h.comparisons || 0), 0).toLocaleString(), icon: "⚡", color: "#7209b7" },
            { label: "Алмаштыруулар", value: history.reduce((s, h) => s + (h.swaps || 0), 0).toLocaleString(), icon: "🔄", color: "#ef4444" },
            { label: "Алгоритмдер", value: new Set(history.map(h => h.algo)).size, icon: "🧮", color: "#fb8500" },
          ].map(({ label, value, icon, color }) => (
            <div key={label} className="bg-gray-900/60 border border-gray-800 rounded-xl p-5 text-center">
              <div className="text-2xl mb-2">{icon}</div>
              <div className="font-display font-black text-xl mb-1" style={{ color }}>{value}</div>
              <div className="text-xs font-mono text-gray-600">{label}</div>
            </div>
          ))}
        </div>

        {/* Algorithm usage chart */}
        {algoFreq.length > 0 && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-6 mb-6">
            <h2 className="font-mono font-bold text-sm text-gray-300 mb-5 tracking-wider">📊 АЛГОРИТМ КОЛДОНУУСУ</h2>
            <div className="space-y-3">
              {algoFreq.map(([key, count]) => {
                const algo = ALGORITHMS[key];
                const pct = Math.round((count / history.length) * 100);
                return (
                  <div key={key}>
                    <div className="flex justify-between text-xs font-mono mb-1.5">
                      <span style={{ color: algo?.color }}>{algo?.nameKg || key}</span>
                      <span className="text-gray-500">{count} сессия ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: algo?.color || "#00f5d4" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Local storage info */}
        <div className="bg-gray-800/40 border border-gray-800 rounded-xl p-5">
          <h2 className="font-mono font-bold text-xs text-gray-500 mb-3 tracking-widest">💾 LOCALSTORAGE МААЛЫМАТ</h2>
          <div className="grid sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="bg-gray-800/60 rounded-lg p-3">
              <div className="text-gray-500 mb-1">Сакталган сессиялар</div>
              <div className="text-cyan-400 font-bold">{history.length} / 50</div>
            </div>
            <div className="bg-gray-800/60 rounded-lg p-3">
              <div className="text-gray-500 mb-1">Сессия маалыматы</div>
              <div className="text-green-400 font-bold">algoviz_history</div>
            </div>
            <div className="bg-gray-800/60 rounded-lg p-3">
              <div className="text-gray-500 mb-1">Аутентификация</div>
              <div className="text-yellow-400 font-bold">algoviz_auth</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
