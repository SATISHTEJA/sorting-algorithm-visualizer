import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import "../styles/Compare.css";

import { bubbleSort } from "../algorithms/bubbleSort";
import { selectionSort } from "../algorithms/selectionSort";
import { insertionSort } from "../algorithms/insertionSort";
import { mergeSort } from "../algorithms/mergeSort";
import { quickSort } from "../algorithms/quickSort";
import { heapSort } from "../algorithms/heapSort";

function Compare() {
  const location = useLocation();
  const navigate = useNavigate();

  const array = location.state?.array || [];

  const [results, setResults] = useState([]);

  useEffect(() => {
    if (array.length > 0) {
      compareAlgorithms();
    }
  }, []);

  const compareAlgorithms = () => {
    const algorithms = [
      { name: "Bubble Sort", fn: bubbleSort },
      { name: "Selection Sort", fn: selectionSort },
      { name: "Insertion Sort", fn: insertionSort },
      { name: "Merge Sort", fn: mergeSort },
      { name: "Quick Sort", fn: quickSort },
      { name: "Heap Sort", fn: heapSort },
    ];

    const data = algorithms.map((algo) => {
      const start = performance.now();

      const animations = algo.fn([...array]);

      const end = performance.now();

      const comparisons = animations.filter(
        (step) => step.type === "compare"
      ).length;

      const swaps = animations.filter(
        (step) =>
          step.type === "swap" ||
          step.type === "overwrite"
      ).length;

      return {
        algorithm: algo.name,
        time: Number((end - start).toFixed(4)),
        comparisons,
        swaps,
      };
    });

    data.sort((a, b) => a.time - b.time);

    setResults(data);
  };

  const fastestWinner =
    results.length > 0
      ? [...results].sort((a, b) => a.time - b.time)[0]
      : null;

  const comparisonWinner =
    results.length > 0
      ? [...results].sort(
        (a, b) => a.comparisons - b.comparisons
      )[0]
      : null;

  const swapWinner =
    results.length > 0
      ? [...results].sort(
        (a, b) => a.swaps - b.swaps
      )[0]
      : null;

  return (
    <div className="compare-page">

      <div className="compare-header">
        <div>
          <h1>Algorithm Comparison</h1>
          <p>Compare performance across sorting algorithms</p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Home
        </button>
      </div>

      <div className="winner-grid">

        {fastestWinner && (
          <div className="winner-card">
            <h2>⚡ Fastest Runtime</h2>
            <h1>{fastestWinner.algorithm}</h1>
            <p>{fastestWinner.time} ms</p>
          </div>
        )}

        {comparisonWinner && (
          <div className="winner-card">
            <h2>🔍 Least Comparisons</h2>
            <h1>{comparisonWinner.algorithm}</h1>
            <p>{comparisonWinner.comparisons} comparisons</p>
          </div>
        )}

        {swapWinner && (
          <div className="winner-card">
            <h2>🔄 Least Swaps</h2>
            <h1>{swapWinner.algorithm}</h1>
            <p>{swapWinner.swaps} swaps</p>
          </div>
        )}
      </div>
      <div className="winner-note">
          <p>
            ⚠️ Results may vary depending on the input array size,
            element distribution and current execution environment.
            The winning algorithm can change for different datasets.
          </p>
        </div>

      <div className="results-grid">

        {results.map((result, index) => (
          <div
            key={result.algorithm}
            className={`result-card ${index === 0
              ? "first-place"
              : ""
              }`}
          >
            <h3>
              #{index + 1} {result.algorithm}
            </h3>

            <p>
              ⏱ Time: {result.time} ms
            </p>

            <p>
              🔍 Comparisons:
              {result.comparisons}
            </p>

            <p>
              🔄 Swaps:
              {result.swaps}
            </p>
          </div>
        ))}

      </div>

      <div className="chart-box">

        <h2>Runtime Comparison</h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={results}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="algorithm" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="time" />
          </BarChart>
        </ResponsiveContainer>

      </div>

      <div className="chart-box">

        <h2>Comparison Count</h2>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={results}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="algorithm" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="comparisons" />
          </BarChart>
        </ResponsiveContainer>

      </div>

      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Complexity Reference
      </h2>

      <div className="complexity-grid">

        <div className="complexity-card">
          <h3>Bubble Sort</h3>
          <p>Best: O(n)</p>
          <p>Average: O(n²)</p>
          <p>Worst: O(n²)</p>
        </div>

        <div className="complexity-card">
          <h3>Selection Sort</h3>
          <p>Best: O(n²)</p>
          <p>Average: O(n²)</p>
          <p>Worst: O(n²)</p>
        </div>

        <div className="complexity-card">
          <h3>Insertion Sort</h3>
          <p>Best: O(n)</p>
          <p>Average: O(n²)</p>
          <p>Worst: O(n²)</p>
        </div>

        <div className="complexity-card">
          <h3>Merge Sort</h3>
          <p>Best: O(n log n)</p>
          <p>Average: O(n log n)</p>
          <p>Worst: O(n log n)</p>
        </div>

        <div className="complexity-card">
          <h3>Quick Sort</h3>
          <p>Best: O(n log n)</p>
          <p>Average: O(n log n)</p>
          <p>Worst: O(n²)</p>
        </div>

        <div className="complexity-card">
          <h3>Heap Sort</h3>
          <p>Best: O(n log n)</p>
          <p>Average: O(n log n)</p>
          <p>Worst: O(n log n)</p>
        </div>

      </div>

    </div>
  );
}

export default Compare;