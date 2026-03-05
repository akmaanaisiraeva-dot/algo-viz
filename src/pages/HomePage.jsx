// src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ALGORITHMS } from "../utils/algorithms";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden">
      {/* Grid bg */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{ backgroundImage: "linear-gradient(#00f5d4 1px,transparent 1px),linear-gradient(90deg,#00f5d4 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      {/* Hero */}
      <section className="relative pt-24 pb-20 px-4 text-center">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-400/10 border border-cyan-400/20 rounded-full text-xs font-mono text-cyan-400 mb-8 tracking-widest">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          V1.0 — КЫРГЫЗЧА ИНТЕРФЕЙС
        </div>

        <h1 className="font-display text-5xl sm:text-7xl font-black tracking-widest text-white mb-4 leading-none">
          ALGO<span className="text-cyan-400">.</span>VIZ
        </h1>
        <p className="text-gray-400 text-sm sm:text-base font-mono max-w-xl mx-auto mb-10 leading-relaxed">
          Сорттоо алгоритмдерин <span className="text-cyan-400">кадамдап</span> визуалдаштырыңыз.<br />
          Ар бир кадамды байкаңыз, салыштырыңыз, изилдеңиз.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            to={user ? "/visualizer" : "/login"}
            className="px-8 py-3.5 bg-cyan-400/10 border border-cyan-400/40 hover:border-cyan-400 hover:bg-cyan-400/20 text-cyan-400 font-mono text-sm tracking-widest rounded-xl transition-all"
          >
            ▶ БАШТОО
          </Link>
          <Link
            to="/algorithms"
            className="px-8 py-3.5 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 text-gray-300 font-mono text-sm tracking-widest rounded-xl transition-all"
          >
            🧮 АЛГОРИТМДЕР
          </Link>
        </div>
      </section>

      {/* Algorithms preview */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-xl font-black tracking-widest text-gray-300 mb-2">ЖЕТКИЛИКТҮҮ АЛГОРИТМДЕР</h2>
          <div className="w-16 h-px bg-cyan-400/40 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(ALGORITHMS).map(([key, algo]) => (
            <Link
              key={key}
              to="/visualizer"
              className="group p-6 bg-gray-900/60 border border-gray-800 hover:border-opacity-60 rounded-xl transition-all hover:bg-gray-900 cursor-pointer"
              style={{ "--color": algo.color }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                  style={{ background: `${algo.color}18`, border: `1px solid ${algo.color}44` }}>
                  📊
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 rounded-full transition-all"
                      style={{
                        height: `${12 + Math.random() * 24}px`,
                        background: i < 3 ? algo.color : "#1e293b",
                        opacity: i < 3 ? 0.7 : 1
                      }} />
                  ))}
                </div>
              </div>
              <h3 className="font-mono text-sm font-bold text-gray-200 group-hover:text-white transition-colors" style={{ color: algo.color }}>
                {algo.nameKg}
              </h3>
              <p className="text-xs font-mono text-gray-600 mt-0.5 mb-3">{algo.name}</p>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{algo.description}</p>
              <div className="flex gap-3 mt-4">
                <span className="px-2 py-0.5 text-xs font-mono rounded-md border"
                  style={{ borderColor: `${algo.color}33`, color: algo.color, background: `${algo.color}11` }}>
                  T: {algo.complexity.time}
                </span>
                <span className="px-2 py-0.5 text-xs font-mono rounded-md border border-gray-700 text-gray-500">
                  S: {algo.complexity.space}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Stats row */}
      <section className="border-t border-gray-800 bg-gray-900/40">
        <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-3 gap-8 text-center">
          {[
            { label: "Алгоритм", value: "5+" },
            { label: "Кадамдар", value: "∞" },
            { label: "Ылдамдык", value: "10x" },
          ].map(({ label, value }) => (
            <div key={label}>
              <div className="font-display text-3xl font-black text-cyan-400 mb-1">{value}</div>
              <div className="text-xs font-mono text-gray-600 tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
