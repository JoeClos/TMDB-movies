import { BrowserRouter, Route, Routes } from "react-router-dom";
import MovieDetailsPage from "../features/movies/pages/MovieDetailsPage";
import MoviesPage from "../features/movies/pages/MoviesPage";
import "../styles/app.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MoviesPage />} />
          <Route path="/movie/:movieId" element={<MovieDetailsPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
