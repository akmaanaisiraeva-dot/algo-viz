// src/utils/algorithms.js
// Сорттоо алгоритмдери — кадамдык иш логикасы

export const ALGORITHMS = {
  bubble: {
    name: "Bubble Sort",
    nameKg: "Кабырчык сорттоо",
    color: "#00f5d4",
    complexity: { time: "O(n²)", space: "O(1)" },
    description: "Жанаша элементтерди салыштырып, ордун алмаштырат. Эң жөнөкөй, бирок жай алгоритм.",
    generate(arr) {
      const steps = [];
      const a = [...arr];
      const n = a.length;
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          const sorted = Array.from({ length: i }, (_, k) => n - 1 - k);
          steps.push({ arr: [...a], comparing: [j, j + 1], sorted, swapped: [], pivot: -1 });
          if (a[j] > a[j + 1]) {
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            steps.push({ arr: [...a], comparing: [], swapped: [j, j + 1], sorted, pivot: -1 });
          }
        }
      }
      steps.push({ arr: [...a], comparing: [], swapped: [], sorted: a.map((_, i) => i), pivot: -1 });
      return steps;
    },
  },

  selection: {
    name: "Selection Sort",
    nameKg: "Тандоо сорттоо",
    color: "#f72585",
    complexity: { time: "O(n²)", space: "O(1)" },
    description: "Ар бир кезектеги минималдуу элементти таап, туура ордуна коёт.",
    generate(arr) {
      const steps = [];
      const a = [...arr];
      const n = a.length;
      for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        const sorted = Array.from({ length: i }, (_, k) => k);
        for (let j = i + 1; j < n; j++) {
          steps.push({ arr: [...a], comparing: [minIdx, j], sorted, swapped: [], pivot: minIdx });
          if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
          steps.push({ arr: [...a], comparing: [], swapped: [i, minIdx], sorted, pivot: -1 });
        }
      }
      steps.push({ arr: [...a], comparing: [], swapped: [], sorted: a.map((_, i) => i), pivot: -1 });
      return steps;
    },
  },

  insertion: {
    name: "Insertion Sort",
    nameKg: "Киргизүү сорттоо",
    color: "#7209b7",
    complexity: { time: "O(n²)", space: "O(1)" },
    description: "Ар бир жаңы элементти мурун сорттолгон бөлүккө туура жерине киргизет.",
    generate(arr) {
      const steps = [];
      const a = [...arr];
      const n = a.length;
      for (let i = 1; i < n; i++) {
        const sorted = Array.from({ length: i }, (_, k) => k);
        let j = i;
        steps.push({ arr: [...a], comparing: [j], sorted, swapped: [], pivot: j });
        while (j > 0 && a[j - 1] > a[j]) {
          steps.push({ arr: [...a], comparing: [j - 1, j], sorted, swapped: [], pivot: -1 });
          [a[j - 1], a[j]] = [a[j], a[j - 1]];
          j--;
          steps.push({ arr: [...a], comparing: [], swapped: [j, j + 1], sorted, pivot: -1 });
        }
      }
      steps.push({ arr: [...a], comparing: [], swapped: [], sorted: a.map((_, i) => i), pivot: -1 });
      return steps;
    },
  },

  quick: {
    name: "Quick Sort",
    nameKg: "Тез сорттоо",
    color: "#fb8500",
    complexity: { time: "O(n log n)", space: "O(log n)" },
    description: "Pivot элементти тандап, андан кичүүлөрдү солго, чоңдорду оңго бөлөт. Практикада эң тез.",
    generate(arr) {
      const steps = [];
      const a = [...arr];

      const quickSort = (lo, hi) => {
        if (lo >= hi) return;
        const pivotVal = a[hi];
        let i = lo;
        steps.push({ arr: [...a], comparing: [lo, hi], swapped: [], sorted: [], pivot: hi });
        for (let j = lo; j < hi; j++) {
          steps.push({ arr: [...a], comparing: [i, j], swapped: [], sorted: [], pivot: hi });
          if (a[j] <= pivotVal) {
            if (i !== j) {
              [a[i], a[j]] = [a[j], a[i]];
              steps.push({ arr: [...a], comparing: [], swapped: [i, j], sorted: [], pivot: hi });
            }
            i++;
          }
        }
        [a[i], a[hi]] = [a[hi], a[i]];
        steps.push({ arr: [...a], comparing: [], swapped: [i, hi], sorted: [i], pivot: -1 });
        quickSort(lo, i - 1);
        quickSort(i + 1, hi);
      };

      quickSort(0, a.length - 1);
      steps.push({ arr: [...a], comparing: [], swapped: [], sorted: a.map((_, i) => i), pivot: -1 });
      return steps;
    },
  },

  merge: {
    name: "Merge Sort",
    nameKg: "Биріктіру сорттоо",
    color: "#06b6d4",
    complexity: { time: "O(n log n)", space: "O(n)" },
    description: "Массивди экиге бөлүп рекурсивдүү сорттойт, андан соң бириктирет.",
    generate(arr) {
      const steps = [];
      const a = [...arr];

      const merge = (lo, mid, hi) => {
        const left = a.slice(lo, mid + 1);
        const right = a.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;
        while (i < left.length && j < right.length) {
          steps.push({ arr: [...a], comparing: [lo + i, mid + 1 + j], swapped: [], sorted: [], pivot: -1 });
          if (left[i] <= right[j]) { a[k++] = left[i++]; }
          else { a[k++] = right[j++]; }
          steps.push({ arr: [...a], comparing: [], swapped: [k - 1], sorted: [], pivot: -1 });
        }
        while (i < left.length) { a[k++] = left[i++]; steps.push({ arr: [...a], comparing: [], swapped: [k - 1], sorted: [], pivot: -1 }); }
        while (j < right.length) { a[k++] = right[j++]; steps.push({ arr: [...a], comparing: [], swapped: [k - 1], sorted: [], pivot: -1 }); }
      };

      const mergeSort = (lo, hi) => {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi) / 2);
        mergeSort(lo, mid);
        mergeSort(mid + 1, hi);
        merge(lo, mid, hi);
      };

      mergeSort(0, a.length - 1);
      steps.push({ arr: [...a], comparing: [], swapped: [], sorted: a.map((_, i) => i), pivot: -1 });
      return steps;
    },
  },
};

export const generateArray = (size) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 10);
