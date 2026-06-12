import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Visualizer.css";


import { heapSort } from "../algorithms/heapSort";
import { quickSort } from "../algorithms/quickSort";
import { mergeSort } from "../algorithms/mergeSort";
import { bubbleSort } from "../algorithms/bubbleSort";
import { selectionSort } from "../algorithms/selectionSort";
import { insertionSort } from "../algorithms/insertionSort";

function Visualizer() {
  const location = useLocation();
  const navigate = useNavigate();

  const array = location.state?.array || [];
  const algorithm = location.state?.algorithm || "";

  const [bars, setBars] = useState(array);
  const [originalArray] = useState([...array]);

  const [sorting, setSorting] = useState(false);

  const [comparing, setComparing] = useState([]);
  const [swapping, setSwapping] = useState([]);
  const [overwriting, setOverwriting] = useState([]);

  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);

  const [speed, setSpeed] = useState(100);

  const resetArray = () => {
    setBars([...originalArray]);

    setComparisons(0);
    setSwaps(0);
    setTimeTaken(0);

    setComparing([]);
    setSwapping([]);
  };

  const startSorting = async () => {
    setComparisons(0);
    setSwaps(0);

    const startTime = performance.now();

    setSorting(true);

    let animations = [];

    switch (algorithm) {
      case "Merge Sort":
        animations = mergeSort(bars);
        break;

      case "Quick Sort":
        animations = quickSort(bars);
        break;

      case "Heap Sort":
        animations = heapSort(bars);
        break;

      case "Selection Sort":
        animations = selectionSort(bars);
        break;

      case "Insertion Sort":
        animations = insertionSort(bars);
        break;

      default:
        animations = bubbleSort(bars);
    }

    let currentArray = [...bars];

    for (let step of animations) {
      if (step.type === "compare") {
        setComparisons((prev) => prev + 1);

        setComparing(step.indices);

        await new Promise((resolve) =>
          setTimeout(resolve, speed)
        );

        setComparing([]);
      }

      if (step.type === "overwrite") {

        setOverwriting([step.index]);

        currentArray[step.index] = step.value;

        setBars([...currentArray]);

        await new Promise((resolve) =>
          setTimeout(resolve, speed)
        );

        setOverwriting([]);
      }

      if (step.type === "swap") {
        setSwaps((prev) => prev + 1);

        const [i, j] = step.indices;

        setSwapping([i, j]);

        [currentArray[i], currentArray[j]] = [
          currentArray[j],
          currentArray[i],
        ];

        setBars([...currentArray]);

        await new Promise((resolve) =>
          setTimeout(resolve, speed)
        );

        setSwapping([]);
      }
    }

    const endTime = performance.now();

    setTimeTaken((endTime - startTime).toFixed(2));

    setSorting(false);
  };

  return (
    <div className="visualizer">

      <div className="top-banner">
        <div>
          <h1>{algorithm}</h1>
          <p>Interactive Sorting Visualization Dashboard</p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Home
        </button>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <span>Algorithm</span>
          <h2>{algorithm}</h2>
        </div>

        <div className="stat-card">
          <span>Comparisons</span>
          <h2>{comparisons}</h2>
        </div>

        <div className="stat-card">
          <span>Swaps</span>
          <h2>{swaps}</h2>
        </div>

        <div className="stat-card">
          <span>Runtime</span>
          <h2>{timeTaken} ms</h2>
        </div>

      </div>

      <div className="control-panel">

        <div className="speed-box">

          <label>
            Animation Speed
          </label>

          <div className="speed-slider">

            <span>⚡ Fast</span>

            <input
              type="range"
              min="10"
              max="500"
              value={speed}
              onChange={(e) =>
                setSpeed(Number(e.target.value))
              }
            />

            <span>🐢 Slow</span>

          </div>

        </div>

        <button
          className="start-btn"
          onClick={startSorting}
          disabled={sorting}
        >
          {sorting
            ? "Sorting..."
            : "Start Sorting"}
        </button>

        <button
          className="reset-btn"
          onClick={resetArray}
          disabled={sorting}
        >
          Reset
        </button>

      </div>
      {algorithm === "Merge Sort" && (
        <div className="merge-note">
          <h4>📘 Merge Sort Insight</h4>
          <p>
            Merge Sort does not perform many direct swaps. Instead, it
            repeatedly divides the array and rewrites values during the
            merge process. Therefore, swap counts may appear "Zero" or lower than
            other algorithms.
          </p>
        </div>
      )}

      <div className="bars-wrapper">

        <div className="bars-container">

          {bars.map((value, index) => (

            <div
              key={index}
              className="bar"
              style={{
                height: `${(value / Math.max(...bars, 1)) * 500}px`,
                background:
                  swapping.includes(index) ||
                    overwriting.includes(index)
                    ? "#22c55e"
                    : comparing.includes(index)
                      ? "#ef4444"
                      : "linear-gradient(to top,#2563eb,#60a5fa)",
              }}
            >
              <span className="bar-value">
                {value}
              </span>
            </div>

          ))}

        </div>

      </div>


      <div className="legend">

        <div className="legend-item">
          <div
            className="legend-color"
            style={{
              background: "#2563eb",
            }}
          />
          Normal
        </div>

        <div className="legend-item">
          <div
            className="legend-color"
            style={{
              background: "#ef4444",
            }}
          />
          Comparing
        </div>

        <div className="legend-item">
          <div
            className="legend-color"
            style={{
              background: "#22c55e",
            }}
          />
          Swapping
        </div>

      </div>


    </div>
  );
}

export default Visualizer;