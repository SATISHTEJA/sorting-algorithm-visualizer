import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/Home.css";
import toast from "react-hot-toast";

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  const [selected, setSelected] = useState(
  location.state?.selectedAlgorithm || "Bubble Sort"
);
const [algorithm, setAlgorithm] = useState("Bubble Sort");
  const [manualInput, setManualInput] = useState("");
  const [arraySize, setArraySize] = useState(20);
  const [array, setArray] = useState([]);

  const generateArray = () => {
    const newArray = Array.from(
      { length: arraySize },
      () => Math.floor(Math.random() * 100) + 5
    );
    toast.success("Generated Successfully!");

    setArray(newArray);
  };

  const handleManualArray = () => {
    if (!manualInput.trim()) {
      setArray([]);
      setManualInput("");
      toast.error("Please enter numbers.");
      return;
    }

    const newArray = manualInput
      .split(",")
      .map((num) => Number(num.trim()));

    if (newArray.some(isNaN)) {
      setArray([]);
      setManualInput("");
      toast.error("Invalid input! Example: 10,20,30");
      return;
    }

    setArray(newArray);
  };

  return (
    <div className="home">

      <section className="hero">
        <h1>Sorting Algorithm Visualizer</h1>

        <p>
          Visualize • Compare • Learn Sorting Algorithms
        </p>
      </section>

      <section className="algorithms-section">

        <h2>Supported Algorithms</h2>

        <div className="algo-grid">
          {[
            "Bubble Sort",
            "Selection Sort",
            "Insertion Sort",
            "Merge Sort",
            "Quick Sort",
            "Heap Sort",
          ].map((algo) => (
            <div
              key={algo}
              className="algo-card"
              onClick={() =>
                navigate("/algorithms", {
                  state: { selectedAlgorithm: algo },
                })
              }
            >
              {algo}
            </div>
          ))}
        </div>

      </section>

      <section className="cards">

        <div className="card">

          <h2>Auto Generate Array</h2>

          <label>
            Array Size : {arraySize}
          </label>

          <input
            type="range"
            min="5"
            max="150"
            value={arraySize}
            onChange={(e) =>
              setArraySize(Number(e.target.value))
            }
          />

          <select
            value={algorithm}
            onChange={(e) =>
              setAlgorithm(e.target.value)
            }
          >
            <option>Bubble Sort</option>
            <option>Selection Sort</option>
            <option>Insertion Sort</option>
            <option>Merge Sort</option>
            <option>Quick Sort</option>
            <option>Heap Sort</option>
          </select>

          <div className="btn-group">

            <button
              className="primary-btn"
              onClick={generateArray}
            >
              Generate
            </button>

            <button
              className="primary-btn"
              disabled={array.length === 0}
              onClick={() =>
                navigate("/visualizer", {
                  state: {
                    array,
                    algorithm,
                  },
                })
              }
            >
              Visualize
            </button>

            <button
              className="compare-btn"
              disabled={array.length === 0}
              onClick={() =>
                navigate("/compare", {
                  state: { array }
                })
              }
            >
              Compare All Algorithms
            </button>
            <button
              className="primary-btn"
              onClick={() => {
                setArray([]);
                setManualInput("");
              }}
            >
              Reset
            </button>


          </div>
          {array.length === 0 && (
            <p className="hint">
              Generate or load an array to enable visualization or Comparing All Algorithms.
            </p>
          )}

          {array.length > 0 && (
            <div className="preview">
              <h4>Generated Array</h4>
              <p>{array.join(", ")}</p>
            </div>
          )}

        </div>

        <div className="card">

          <h2>Manual Input</h2>

          <input
            type="text"
            placeholder="10,20,30,40,50"
            value={manualInput}
            onChange={(e) =>
              setManualInput(e.target.value)
            }
          />

          <select
            value={algorithm}
            onChange={(e) =>
              setAlgorithm(e.target.value)
            }
          >
            <option>Bubble Sort</option>
            <option>Selection Sort</option>
            <option>Insertion Sort</option>
            <option>Merge Sort</option>
            <option>Quick Sort</option>
            <option>Heap Sort</option>
          </select>

          <button
            className="primary-btn full-btn"
            onClick={handleManualArray}
          >
            Load Array
          </button>
          {array.length === 0 && (
            <p className="hint">
              Enter an array to enable visualization or comparing all algorithms.
            </p>
          )}

          {array.length > 0 && (
            <>
              <div className="preview">
                <h4>Current Array</h4>
                <p>{array.join(", ")}</p>
              </div>

              <div className="btn-group">

                <button
                  className="primary-btn"
                  onClick={() =>
                    navigate("/visualizer", {
                      state: {
                        array,
                        algorithm,
                      },
                    })
                  }
                >
                  Visualize
                </button>

                <button
                  className="compare-btn"
                  onClick={() =>
                    navigate("/compare", {
                      state: { array }
                    })
                  }
                >
                  Compare All Algorithms
                </button>
                <button
                  className="primary-btn"
                  onClick={() => {
                    setArray([]);
                    setManualInput("");
                  }}
                >
                  Reset
                </button>

              </div>
            </>
          )}

        </div>

      </section>

      <section className="features">

        <h2>Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            ⚡ Real-Time Visualization
          </div>

          <div className="feature-card">
            📊 Performance Comparison
          </div>

          <div className="feature-card">
            🎯 Manual Input Support
          </div>

          <div className="feature-card">
            🚀 Multiple Sorting Algorithms
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;