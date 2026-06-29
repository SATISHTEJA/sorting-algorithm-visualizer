import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Algorithms from "./pages/Algorithms";
import Visualizer from "./pages/Visualizer";
import Footer from "./components/Footer";
import Compare from "./pages/Compare";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/visualizer" element={<Visualizer />} />
        <Route
          path="/compare"
          element={<Compare />}
        />
        <Route path="/algorithms" element={<Algorithms />} />
      </Routes>
      <Toaster position="top-center" reverseOrder={false} />
      <Footer />
    </BrowserRouter>
  );
}

export default App;