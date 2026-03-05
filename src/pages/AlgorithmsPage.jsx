// src/pages/AlgorithmsPage.jsx
import { Link } from "react-router-dom";
import { ALGORITHMS } from "../utils/algorithms";

const PSEUDOCODE = {
  bubble: `PROCEDURE bubbleSort(A):
  n ← length(A)
  FOR i ← 0 TO n-1 DO
    FOR j ← 0 TO n-i-2 DO
      IF A[j] > A[j+1] THEN
        SWAP(A[j], A[j+1])
      END IF
    END FOR
  END FOR
END PROCEDURE`,
  selection: `PROCEDURE selectionSort(A):
  n ← length(A)
  FOR i ← 0 TO n-1 DO
    minIdx ← i
    FOR j ← i+1 TO n-1 DO
      IF A[j] < A[minIdx] THEN
        minIdx ← j
      END IF
    END FOR
    SWAP(A[i], A[minIdx])
  END FOR
END PROCEDURE`,
  insertion: `PROCEDURE insertionSort(A):
  FOR i ← 1 TO n-1 DO
    key ← A[i]
    j ← i - 1
    WHILE j ≥ 0 AND A[j] > key DO
      A[j+1] ← A[j]
      j ← j - 1
    END WHILE
    A[j+1] ← key
  END FOR
END PROCEDURE`,
  quick: `PROCEDURE quickSort(A, lo, hi):
  IF lo < hi THEN
    pivot ← A[hi]
    i ← lo
    FOR j ← lo TO hi-1 DO
      IF A[j] ≤ pivot THEN
        SWAP(A[i], A[j])
        i ← i + 1
      END IF
    END FOR
    SWAP(A[i], A[hi])
    quickSort(A, lo, i-1)
    quickSort(A, i+1, hi)
  END IF
END PROCEDURE`,
  merge: `PROCEDURE mergeSort(A, lo, hi):
  IF lo < hi THEN
    mid ← (lo + hi) / 2
    mergeSort(A, lo, mid)
    mergeSort(A, mid+1, hi)
    merge(A, lo, mid, hi)
  END IF
END PROCEDURE`,
};

export default function AlgorithmsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-600 mb-3 tracking-wider">
            <span>🏠</span><span>/</span><span className="text-cyan-400">алгоритмдер</span>
          </div>
          <h1 className="font-display text-3xl font-black tracking-widest text-white mb-2">АЛГОРИТМДЕР</h1>
          <p className="text-gray-500 text-sm font-mono">Сорттоо алгоритмдерин толук кароо — псевдокод, татаалдык, сыпаттама</p>
        </div>

        {/* Comparison table */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden mb-10">
          <div className="px-6 py-4 border-b border-gray-800">
            <h2 className="font-mono font-bold text-sm text-gray-300 tracking-wider">ТАТААЛДЫК САЛЫШТЫРУУ</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left px-6 py-3 text-gray-500">Алгоритм</th>
                  <th className="text-left px-4 py-3 text-gray-500">Мыкты</th>
                  <th className="text-left px-4 py-3 text-gray-500">Орточо</th>
                  <th className="text-left px-4 py-3 text-gray-500">Эң жаман</th>
                  <th className="text-left px-4 py-3 text-gray-500">Эс тутум</th>
                  <th className="text-left px-4 py-3 text-gray-500">Туруктуу</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { algo: "bubble", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true },
                  { algo: "selection", best: "O(n²)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: false },
                  { algo: "insertion", best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true },
                  { algo: "quick", best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)", stable: false },
                  { algo: "merge", best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: true },
                ].map(({ algo, best, avg, worst, space, stable }) => {
                  const a = ALGORITHMS[algo];
                  return (
                    <tr key={algo} className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: a.color }} />
                          <span style={{ color: a.color }}>{a.nameKg}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-green-400">{best}</td>
                      <td className="px-4 py-3 text-yellow-400">{avg}</td>
                      <td className="px-4 py-3 text-red-400">{worst}</td>
                      <td className="px-4 py-3 text-blue-400">{space}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded text-xs ${stable ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                          {stable ? "✓ Ооба" : "✗ Жок"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Individual algorithm cards */}
        <div className="space-y-6">
          {Object.entries(ALGORITHMS).map(([key, algo]) => (
            <div key={key} className="bg-gray-900/60 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-800" style={{ borderLeftWidth: 4, borderLeftColor: algo.color }}>
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h3 className="font-display font-black text-lg tracking-wider" style={{ color: algo.color }}>
                      {algo.nameKg.toUpperCase()}
                    </h3>
                    <p className="text-xs font-mono text-gray-500">{algo.name}</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-lg text-xs font-mono border" style={{ color: algo.color, borderColor: algo.color + "44", background: algo.color + "11" }}>
                      T: {algo.complexity.time}
                    </span>
                    <span className="px-3 py-1 rounded-lg text-xs font-mono text-gray-400 border border-gray-700">
                      S: {algo.complexity.space}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed">{algo.description}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-0">
                <div className="px-6 py-4 border-r border-gray-800">
                  <p className="text-xs font-mono text-gray-600 mb-3 tracking-wider">ПСЕВДОКОД</p>
                  <pre className="text-xs font-mono text-gray-300 whitespace-pre-wrap leading-relaxed bg-gray-800/50 p-4 rounded-lg border border-gray-700 overflow-x-auto">
                    {PSEUDOCODE[key]}
                  </pre>
                </div>
                <div className="px-6 py-4">
                  <p className="text-xs font-mono text-gray-600 mb-3 tracking-wider">АРТЫКЧЫЛЫКТАР / КЕМЧИЛИКТЕР</p>
                  <div className="space-y-2">
                    {[
                      { type: "pro", items: key === "bubble" ? ["Жөнөкөй код", "Туруктуу сорттоо"] : key === "selection" ? ["Аз алмаштыруу", "Жөнөкөй"] : key === "insertion" ? ["Дээрлик иреттелген массивге идеал", "Туруктуу"] : key === "quick" ? ["Практикада эң тез", "Cache-friendly"] : ["Гарантиялуу O(n log n)", "Туруктуу"] },
                      { type: "con", items: key === "bubble" ? ["Эң жай", "O(n²) убакыт"] : key === "selection" ? ["Туруктуу эмес", "O(n²) дайым"] : key === "insertion" ? ["Чоң массивге жай", "O(n²) убакыт"] : key === "quick" ? ["Эң жаман O(n²)", "Туруктуу эмес"] : ["O(n) кошумча эс тутум", "Рекурсия"] }
                    ].map(({ type, items }) => (
                      <div key={type}>
                        {items.map(item => (
                          <div key={item} className={`flex items-center gap-2 py-1 text-xs font-mono ${type === "pro" ? "text-green-400" : "text-red-400"}`}>
                            <span>{type === "pro" ? "+" : "−"}</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/visualizer"
                    className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-lg text-xs font-mono transition-all border"
                    style={{ color: algo.color, borderColor: algo.color + "40", background: algo.color + "10" }}
                  >
                    ▶ Визуалдаштыруу →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
