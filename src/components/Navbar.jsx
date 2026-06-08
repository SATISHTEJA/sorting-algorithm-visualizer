import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">SortViz</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/visualizer">Visualizer</Link>
        <Link to="/compare">Compare</Link>
      </div>
    </nav>
  );
}

export default Navbar;