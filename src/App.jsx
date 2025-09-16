import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Navbar } from "./components/Navbar";
import { MovieDetails } from "./pages/MovieDetails";
import { useSelector } from "react-redux";
import { FavoritPage } from "./pages/FavoritPage";

function App() {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div
      style={{
        width: "100vw",
        backgroundColor: theme === "light" ? "white" : "#030A1B",
      }}
    >
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorit" element={<FavoritPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
