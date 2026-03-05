// src/pages/HistoryPage.jsx
import { useState, useEffect } from "react";
import { ALGORITHMS } from "../utils/algorithms";

const LS_HISTORY_KEY = "algoviz_history";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_HISTORY_KEY) || "[]");
      setHistory(raw);
    } catch (_) { setHistory([]); }
  }, []);

  const clearHistory = () => {
    localStorage.removeItem(LS_HISTORY_KEY);
    setHistory([]);
  };

  const filtered = filter === "all" ? history : history.filter(h => h.algo === filter);

  const formatDate = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString("ky-KG", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch { return iso; }
  };

  // Stats
  const totalSessions = history.length;
  const totalComps = history.reduce((s, h) => s + (h.comparisons || 0), 0);
  const totalSwaps = history.reduce((s, h) => s + (h.swaps || 0), 0);
  const mostUsed = Object.entries(
    history.reduce((acc, h) => { acc[h.algo] = (acc[h.algo] || 0) + 1; return acc; }, {})
  ).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-600 mb-2 tracking-wider">
              <span>🏠</span><span>/</span><span className="text-cyan-400">тарых</span>
            </div>
            <h1 className="font-display text-3xl font-black tracking-widest text-white">ТАРЫХ</h1>
            <p className="text-gray-500 text-xs font-mono mt-1">LocalStorage'ка сакталган сессиялар</p>
          </div>
          {history.length > 0 && (
            <button onClick={clearHistory}
              className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-mono rounded-lg transition-all">
              🗑 Тазалоо
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Сессиялар", value: totalSessions, color: "#00f5d4" },
            { label: "Салыштыруулар", value: totalComps.toLocaleString(), color: "#7209b7" },
            { label: "Алмаштыруулар", value: totalSwaps.toLocaleString(), color: "#ef4444" },
            { label: "Эң популярдуу", value: mostUsed ? ALGORITHMS[mostUsed[0]]?.nameKg || "—" : "—", color: "#fb8500" },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
              <div className="text-xs font-mono text-gray-500 mb-1 tracking-wider">{label}</div>
              <div className="font-display font-black text-lg" style={{ color }}>{value}</div>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all border ${filter === "all" ? "bg-cyan-400/10 border-cyan-400/40 text-cyan-400" : "border-gray-700 text-gray-500 hover:border-gray-500"}`}>
            Баары ({history.length})
          </button>
          {Object.entries(ALGORITHMS).map(([key, val]) => {
            const count = history.filter(h => h.algo === key).length;
            if (!count) return null;
            return (
              <button key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all border ${filter === key ? "font-bold" : "border-gray-700 text-gray-500 hover:border-gray-500"}`}
                style={filter === key ? { color: val.color, borderColor: val.color + "60", background: val.color + "18" } : {}}>
                {val.nameKg} ({count})
              </button>
            );
          })}
        </div>

        {/* History list */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📋</div>
            <p className="font-mono text-gray-600 text-sm">Тарых жок. Визуалдаштырууну баштаңыз!</p>
            <a href="/visualizer" className="inline-block mt-4 px-6 py-2 bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono rounded-lg hover:bg-cyan-400/20 transition-all">
              ▶ Баштоо
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((entry) => {
              const algo = ALGORITHMS[entry.algo];
              return (
                <div key={entry.id}
                  className="flex items-center gap-4 bg-gray-900/60 border border-gray-800 hover:border-gray-700 rounded-xl p-4 transition-all flex-wrap">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: algo?.color + "18" || "#00f5d418", border: `1px solid ${algo?.color + "44" || "#00f5d444"}` }}>
                    📊
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-sm" style={{ color: algo?.color || "#00f5d4" }}>
                        {entry.algoName}
                      </span>
                      <span className="text-xs text-gray-600 font-mono">·</span>
                      <span className="text-xs text-gray-500 font-mono">{entry.size} элемент</span>
                      <span className="text-xs text-gray-600 font-mono">·</span>
                      <span className="text-xs text-gray-600 font-mono">{entry.user}</span>
                    </div>
                    <div className="flex gap-4 mt-1 text-xs font-mono text-gray-600">
                      <span>Салыштыруу: <b className="text-gray-400">{entry.comparisons}</b></span>
                      <span>Алмаштыруу: <b className="text-red-400">{entry.swaps}</b></span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-xs font-mono text-gray-600">{formatDate(entry.time)}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
