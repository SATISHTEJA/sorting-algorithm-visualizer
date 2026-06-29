import { useState } from "react";
import toast from "react-hot-toast";
import { FaCopy, FaDownload, FaSearch } from "react-icons/fa";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useNavigate } from "react-router-dom";

import "../styles/Algorithms.css";
import { algorithms } from "../data/algorithmData";

function Algorithms() {
    const navigate = useNavigate();

    import { useLocation } from "react-router-dom";

    const location = useLocation();

    const [selected, setSelected] = useState(
        location.state?.selectedAlgorithm || "Bubble Sort"
    );
    const [language, setLanguage] = useState("Java");
    const [search, setSearch] = useState("");

    const algorithm = algorithms.find(
        (algo) => algo.name === selected

    );
    if (!algorithm) {
        return (
            <div className="algorithm-page">
                <h2>No Algorithm Found</h2>
            </div>
        );
    }

    const filteredAlgorithms = algorithms.filter((algo) =>
        algo.name.toLowerCase().includes(search.toLowerCase())
    );

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(
                algorithm.code[language]
            );
            toast.success("Code Copied Successfully!");
        } catch (err) {
            toast.error("Failed to copy code.");
        }
    };
    const languageMap = {
        Java: "java",
        C: "c",
        "C++": "cpp",
        Python: "python",
    };

    const downloadCode = () => {
        const extension = {
            Java: "java",
            C: "c",
            "C++": "cpp",
            Python: "py",
        };

        const blob = new Blob(
            [algorithm.code[language]],
            {
                type: "text/plain",
            }
        );

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;

        a.download = `${algorithm.name.replace(/\s+/g, "-")}.${extension[language]}`;

        a.click();

        URL.revokeObjectURL(url);
    };

    return (
        <div className="algorithm-page">

            {/* Sidebar */}

            <aside className="sidebar">

                <h2>Algorithms</h2>

                <div className="search-box">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                <div className="algo-list">

                    {filteredAlgorithms.map((algo) => (

                        <div
                            key={algo.name}
                            className={
                                selected === algo.name
                                    ? "algo-item active"
                                    : "algo-item"
                            }
                            onClick={() =>
                                setSelected(algo.name)
                            }
                        >
                            {algo.name}
                        </div>

                    ))}

                </div>

            </aside>

            {/* Content */}

            <main className="content">

                <div className="top-bar">

                    <div>

                        <button
                            className="back-btn"
                            onClick={() => navigate("/")}
                        >
                            ← Home
                        </button>

                        <h1>{algorithm.name}</h1>

                        <p>{algorithm.tagline}</p>

                    </div>

                    <div className="actions">

                        <select
                            value={language}
                            onChange={(e) =>
                                setLanguage(e.target.value)
                            }
                        >
                            <option>Java</option>
                            <option>C</option>
                            <option>C++</option>
                            <option>Python</option>
                        </select>

                        <button onClick={copyCode}>
                            <FaCopy />
                            Copy
                        </button>

                        <button onClick={downloadCode}>
                            <FaDownload />
                            Download
                        </button>

                    </div>

                </div>

                {/* Complexity */}

                <div className="complexity-grid">

                    <div className="complexity-card">
                        <h3>Best</h3>
                        <h2>{algorithm.best}</h2>
                    </div>

                    <div className="complexity-card">
                        <h3>Average</h3>
                        <h2>{algorithm.average}</h2>
                    </div>

                    <div className="complexity-card">
                        <h3>Worst</h3>
                        <h2>{algorithm.worst}</h2>
                    </div>

                    <div className="complexity-card">
                        <h3>Space</h3>
                        <h2>{algorithm.space}</h2>
                    </div>

                </div>


                {/* Main Grid */}

                <div className="main-grid">

                    {/* Left */}

                    <div className="left-content">

                        <div className="code-card">

                            <SyntaxHighlighter
                                language={languageMap[language]}
                                style={atomDark}
                                showLineNumbers
                                wrapLongLines
                            >
                                {algorithm.code[language]}
                            </SyntaxHighlighter>

                        </div>

                    </div>

                    {/* Right */}

                    <div className="right-content">

                        <div className="info-card">

                            <h2>Description</h2>

                            <p>{algorithm.description}</p>

                        </div>

                        <div className="info-card">

                            <h2>Advantages</h2>

                            <ul>

                                {algorithm.advantages.map(
                                    (item, index) => (
                                        <li key={index}>
                                            ✅ {item}
                                        </li>
                                    )
                                )}

                            </ul>

                        </div>

                        <div className="info-card">

                            <h2>Disadvantages</h2>

                            <ul>

                                {algorithm.disadvantages.map(
                                    (item, index) => (
                                        <li key={index}>
                                            ❌ {item}
                                        </li>
                                    )
                                )}

                            </ul>


                        </div>
                        <div className="info-card">

                            <h2>Properties</h2>
                            <p><strong>Stable :</strong> {algorithm.stable}</p>
                            <p><strong>In Place :</strong> {algorithm.inplace}</p>

                        </div>

                    </div>


                </div>

            </main>

        </div>
    );
}

export default Algorithms;