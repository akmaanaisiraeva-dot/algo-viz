// src/pages/VisualizerPage.jsx
import { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { ALGORITHMS, generateArray } from "../utils/algorithms";

const LS_HISTORY_KEY = "algoviz_history";

function saveHistory(entry) {
  try {
    const prev = JSON.parse(localStorage.getItem(LS_HISTORY_KEY) || "[]");
    prev.unshift(entry);
    localStorage.setItem(LS_HISTORY_KEY, JSON.stringify(prev.slice(0, 50)));
  } catch (_) {}
}

export default function VisualizerPage() {
  const { user, updateStats } = useAuth();
  const [arraySize, setArraySize] = useState(24);
  const [array, setArray] = useState(() => generateArray(24));
  const [algo, setAlgo] = useState("bubble");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(120);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [done, setDone] = useState(false);
  const intervalRef = useRef(null);

  const current = steps[stepIdx] ?? { arr: array, comparing: [], swapped: [], sorted: [], pivot: -1 };
  const algoData = ALGORITHMS[algo];

  const reset = useCallback(() => {
    clearInterval(intervalRef.current);
    setIsPlaying(false);
    setSteps([]);
    setStepIdx(-1);
    setComparisons(0);
    setSwaps(0);
    setDone(false);
  }, []);

  const newArray = useCallback(() => {
    reset();
    setArray(generateArray(arraySize));
  }, [arraySize, reset]);

  useEffect(() => { newArray(); }, [arraySize]);

  useEffect(() => {
    reset();
    setArray(generateArray(arraySize));
  }, [algo]);

  const startVisualize = () => {
    reset();
    const generated = ALGORITHMS[algo].generate(array);
    setSteps(generated);
    setStepIdx(0);
    setIsPlaying(true);
    setComparisons(0);
    setSwaps(0);
    setDone(false);
  };

  useEffect(() => {
    if (isPlaying && steps.length > 0) {
      intervalRef.current = setInterval(() => {
        setStepIdx((prev) => {
          const next = prev + 1;
          if (next >= steps.length) {
            setIsPlaying(false);
            setDone(true);
            const totalComps = steps.filter(s => s.comparing?.length).length;
            const totalSwaps = steps.filter(s => s.swapped?.length).length;
            saveHistory({
              id: Date.now(),
              algo,
              algoName: algoData.nameKg,
              size: array.length,
              comparisons: totalComps,
              swaps: totalSwaps,
              speed,
              time: new Date().toISOString(),
              user: user?.name || "Аноним",
            });
            updateStats?.({ sessions: 1, solved: 1 });
            clearInterval(intervalRef.current);
            return prev;
          }
          const step = steps[next];
          if (step?.comparing?.length) setComparisons(c => c + 1);
          if (step?.swapped?.length) setSwaps(s => s + 1);
          return next;
        });
      }, speed);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, steps, speed]);

  const maxVal = Math.max(...current.arr, 1);

  const getColor = (i) => {
    if (current.sorted?.includes(i)) return "#22c55e";
    if (current.swapped?.includes(i)) return "#ef4444";
    if (current.comparing?.includes(i)) return algoData.color;
    if (current.pivot === i) return "#fbbf24";
    return "#1e293b";
  };

  const getGlow = (i) => {
    const c = getColor(i);
    if (c === "#1e293b") return "none";
    return `0 0 8px ${c}66`;
  };

  const progress = steps.length > 0 ? Math.round((stepIdx / (steps.length - 1)) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      {/* Top info bar */}
      <div className="border-b border-gray-800 bg-gray-900/50 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: algoData.color }} />
            <span className="font-display text-sm font-bold" style={{ color: algoData.color }}>
              {algoData.nameKg}
            </span>
            <span className="text-gray-600 text-xs font-mono">/ {algoData.name}</span>
          </div>
          <div className="flex gap-4 text-xs font-mono ml-auto">
            <span className="text-gray-500">Салыштыруу: <span style={{ color: algoData.color }} className="font-bold">{comparisons}</span></span>
            <span className="text-gray-500">Алмаштыруу: <span className="text-red-400 font-bold">{swaps}</span></span>
            <span className="text-gray-500">
              Кадам: <span className="text-gray-300 font-bold">{stepIdx === -1 ? "—" : `${stepIdx + 1}/${steps.length}`}</span>
            </span>
            {isPlaying && <span className="text-cyan-400 animate-pulse">● ИШТЕП ЖАТАТ</span>}
            {done && <span className="text-green-400">✓ АЯКТАДЫ</span>}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Controls */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 flex flex-wrap gap-4 items-end">
          {/* Algorithm picker */}
          <div className="flex-1 min-w-[260px]">
            <label className="block text-xs font-mono text-gray-500 mb-2 tracking-wider">АЛГОРИТМ</label>
            <div className="flex flex-wrap gap-2">
              {Object.entries(ALGORITHMS).map(([key, val]) => (
                <button
                  key={key}
                  onClick={() => { setAlgo(key); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                    algo === key
                      ? "font-bold"
                      : "border-gray-700 text-gray-500 hover:text-gray-300 hover:border-gray-500"
                  }`}
                  style={algo === key ? {
                    color: val.color,
                    borderColor: val.color + "66",
                    background: val.color + "18",
                  } : {}}
                >
                  {val.nameKg}
                </button>
              ))}
            </div>
          </div>

          {/* Size slider */}
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-xs font-mono text-gray-500 tracking-wider">ӨЛЧӨМ: {arraySize}</label>
            <input type="range" min={8} max={60} value={arraySize}
              onChange={e => setArraySize(+e.target.value)}
              className="h-1 rounded-full bg-gray-700 accent-cyan-400 cursor-pointer" />
          </div>

          {/* Speed slider */}
          <div className="flex flex-col gap-1 min-w-[140px]">
            <label className="text-xs font-mono text-gray-500 tracking-wider">
              ЫЛДАМДЫК: {speed <= 50 ? "🔥 Тез" : speed <= 150 ? "⚡ Орто" : "🐢 Жай"}
            </label>
            <input type="range" min={30} max={500} value={500 - speed + 30}
              onChange={e => setSpeed(500 - (+e.target.value) + 30)}
              className="h-1 rounded-full bg-gray-700 accent-orange-400 cursor-pointer" />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 ml-auto">
            <button onClick={newArray}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-xs font-mono rounded-lg transition-all">
              ↺ Жаңы
            </button>
            {steps.length > 0 && (
              <>
                <button
                  disabled={stepIdx <= 0}
                  onClick={() => { setIsPlaying(false); setStepIdx(s => Math.max(0, s - 1)); }}
                  className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-xs font-mono rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                  ←
                </button>
                <button
                  disabled={stepIdx >= steps.length - 1}
                  onClick={() => { setIsPlaying(false); setStepIdx(s => Math.min(steps.length - 1, s + 1)); }}
                  className="px-3 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-300 text-xs font-mono rounded-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                  →
                </button>
              </>
            )}
            {isPlaying ? (
              <button onClick={() => setIsPlaying(false)}
                className="px-5 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/40 text-red-400 text-xs font-mono rounded-lg transition-all">
                ⏸ Токто
              </button>
            ) : steps.length > 0 && stepIdx < steps.length - 1 ? (
              <button onClick={() => setIsPlaying(true)}
                className="px-5 py-2 text-xs font-mono rounded-lg transition-all border"
                style={{ background: algoData.color + "18", borderColor: algoData.color + "60", color: algoData.color }}>
                ▶ Улантуу
              </button>
            ) : (
              <button onClick={startVisualize}
                className="px-5 py-2 text-xs font-mono rounded-lg transition-all border"
                style={{ background: algoData.color + "18", borderColor: algoData.color + "60", color: algoData.color }}>
                ▶ Баштоо
              </button>
            )}
          </div>
        </div>

        {/* Progress bar */}
        {steps.length > 0 && (
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: algoData.color }} />
          </div>
        )}

        {/* Visualization */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 relative overflow-hidden" style={{ minHeight: 340 }}>
          {/* Grid lines */}
          {[25, 50, 75].map(pct => (
            <div key={pct} className="absolute left-4 right-4 border-t border-dashed border-gray-800/80 flex items-center"
              style={{ bottom: `${pct}%` }}>
              <span className="absolute right-0 -top-3 text-xs font-mono text-gray-700 pr-1">
                {Math.round(maxVal * pct / 100)}
              </span>
            </div>
          ))}

          {/* Bars */}
          <div className="flex items-end gap-px h-72" style={{ gap: Math.max(1, 3 - Math.floor(arraySize / 20)) }}>
            {current.arr.map((val, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm bar-transition"
                style={{
                  height: `${(val / maxVal) * 100}%`,
                  background: getColor(i),
                  boxShadow: getGlow(i),
                  minWidth: 2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Array values (small size only) */}
        {arraySize <= 30 && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
            <p className="text-xs font-mono text-gray-600 mb-3 tracking-wider">МАССИВ МААНИЛЕРИ</p>
            <div className="flex flex-wrap gap-1.5">
              {current.arr.map((val, i) => (
                <span key={i}
                  className="px-2 py-1 rounded-md text-xs font-mono font-bold border transition-all"
                  style={{
                    color: getColor(i) === "#1e293b" ? "#475569" : getColor(i),
                    borderColor: getColor(i) === "#1e293b" ? "transparent" : getColor(i) + "44",
                    background: getColor(i) === "#1e293b" ? "#1e293b" : getColor(i) + "18",
                  }}>
                  {val}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Legend + algo info */}
        <div className="grid sm:grid-cols-2 gap-4">
          {/* Legend */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
            <p className="text-xs font-mono text-gray-500 mb-3 tracking-wider">ТУСТТЕР МААНИСИ</p>
            <div className="space-y-2">
              {[
                { color: algoData.color, label: "Салыштырылуп жатат" },
                { color: "#ef4444", label: "Алмаштырылуп жатат" },
                { color: "#22c55e", label: "Иреттелген" },
                { color: "#fbbf24", label: "Pivot (Тез сорттоо)" },
                { color: "#1e293b", label: "Демейки абал" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-sm flex-shrink-0" style={{ background: color, border: `1px solid ${color}88` }} />
                  <span className="text-xs font-mono text-gray-400">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Algo info */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4">
            <p className="text-xs font-mono text-gray-500 mb-3 tracking-wider">АЛГОРИТМ МААЛЫМАТ</p>
            <h3 className="font-mono font-bold text-sm mb-1" style={{ color: algoData.color }}>
              {algoData.nameKg}
            </h3>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">{algoData.description}</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 bg-gray-800/60 rounded-lg border border-gray-700">
                <div className="text-xs font-mono text-gray-500 mb-1">Убакыт</div>
                <div className="font-mono font-bold text-sm" style={{ color: algoData.color }}>
                  {algoData.complexity.time}
                </div>
              </div>
              <div className="p-3 bg-gray-800/60 rounded-lg border border-gray-700">
                <div className="text-xs font-mono text-gray-500 mb-1">Эс тутум</div>
                <div className="font-mono font-bold text-sm text-gray-300">
                  {algoData.complexity.space}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
