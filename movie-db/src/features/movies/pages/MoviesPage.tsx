import { useMemo, useState } from "react";
import MovieCard from "../components/MovieCard";
import MovieFilterBar from "../components/MovieFilterBar";
import Pagination from "../components/Pagination";
import { useGenres } from "../hooks/useGenres";
import { useMovieFilters } from "../hooks/useMovieFilters";
import { useMovies } from "../hooks/useMovies";
import { createGenreMap, filterMovies } from "../utils/filterMovies";

const MoviesPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const { movies, totalPages, loading, error: moviesError } = useMovies(currentPage);
  const { genres, error: genresError } = useGenres();
  const {
    filters,
    draftFilters,
    updateDraftFilters,
    applyFilters,
    resetFilters,
  } = useMovieFilters();

  const visibleMovies = useMemo(
    () => filterMovies(movies, filters),
    [filters, movies],
  );
  const genreMap = useMemo(() => createGenreMap(genres), [genres]);
  const error = moviesError ?? genresError;

  return (
    <main className="landing">
      <div className="landing-header">
        <div className="landing-brand">
          <div className="logo-mark">
            <span>TM</span>
          </div>
          <div>
            <h1 className="landing-title">TMDB Movies</h1>
            <p className="landing-subtitle">
              Browse popular titles and discover what to watch next.
            </p>
          </div>
        </div>
      </div>
      <div className="landing-layout">
        <aside className="filters-panel">
          <MovieFilterBar
            filters={draftFilters}
            genreOptions={genres}
            onChange={updateDraftFilters}
            onApply={applyFilters}
            onReset={resetFilters}
          />
        </aside>
        <section className="parent movies-grid">
          {loading ? <p className="status-message">Loading movies...</p> : null}
          {error ? <p className="status-message">{error}</p> : null}
          {!loading && !error && visibleMovies.length === 0 ? (
            <p className="status-message">No movies match these filters.</p>
          ) : null}
          {visibleMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} genreMap={genreMap} />
          ))}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onChange={setCurrentPage}
          />
        </section>
      </div>
    </main>
  );
};

export default MoviesPage;
