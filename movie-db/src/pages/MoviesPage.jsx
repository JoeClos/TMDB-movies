import React, { useState, useEffect } from "react";
import axios from "axios";
import { api } from "../service/api";
import FilterBar from "../components/FilterBar";
import MovieCard from "../components/MovieCard";

const MoviesPage = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sortBy, setSortBy] = useState("popularity");
  const [minRating, setMinRating] = useState("all");
  const [genreFilter, setGenreFilter] = useState("all");

  const [sortByDraft, setSortByDraft] = useState("popularity");
  const [minRatingDraft, setMinRatingDraft] = useState("all");
  const [genreFilterDraft, setGenreFilterDraft] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesRes, genresRes] = await Promise.all([
          axios.get(`${api}/movies?page=${currentPage}`),
          axios.get(api + "/genres"),
        ]);
        setMovies(moviesRes.data.results);
        setTotalPages(moviesRes.data.total_pages || 1);
        setGenres(genresRes.data.genres || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [currentPage]);

  const applyFilters = () => {
    setSortBy(sortByDraft);
    setMinRating(minRatingDraft);
    setGenreFilter(genreFilterDraft);
  };

  const resetFilters = () => {
    setSortBy("popularity");
    setMinRating("all");
    setGenreFilter("all");
    setSortByDraft("popularity");
    setMinRatingDraft("all");
    setGenreFilterDraft("all");
  };

  const getVisibleMovies = () => {
    const list = Array.isArray(movies) ? movies : Object.values(movies);

    const filtered = list.filter((movie) => {
      const passesRating =
        minRating === "all"
          ? true
          : (movie.vote_average || 0) >= Number(minRating);

      if (genreFilter !== "all") {
        const genreId = Number(genreFilter);
        const hasGenre =
          Array.isArray(movie.genre_ids) && movie.genre_ids.includes(genreId);
        return passesRating && hasGenre;
      }

      return passesRating;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "rating") {
        return (b.vote_average || 0) - (a.vote_average || 0);
      }
      if (sortBy === "release_date") {
        return new Date(b.release_date || 0) - new Date(a.release_date || 0);
      }
      if (sortBy === "title") {
        return (a.title || "").localeCompare(b.title || "", undefined, {
          sensitivity: "base",
        });
      }
      if (sortBy === "title_desc") {
        return (b.title || "").localeCompare(a.title || "", undefined, {
          sensitivity: "base",
        });
      }
      return (b.popularity || 0) - (a.popularity || 0);
    });

    return sorted;
  };

  const visibleMovies = getVisibleMovies();
  const genreOptions = genres.map((g) => ({ id: g.id, name: g.name }));
  const genreMap = genres.reduce((acc, g) => {
    acc[g.id] = g.name;
    return acc;
  }, {});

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
          <FilterBar
            sortByDraft={sortByDraft}
            minRatingDraft={minRatingDraft}
            genreFilterDraft={genreFilterDraft}
            onChangeSort={setSortByDraft}
            onChangeRating={setMinRatingDraft}
            onChangeGenre={setGenreFilterDraft}
            onApply={applyFilters}
            onReset={resetFilters}
            genreOptions={genreOptions}
          />
        </aside>
        <section className="parent movies-grid">
          {visibleMovies.map((movie, index) => (
            <MovieCard key={movie.id ?? index} movie={movie} genreMap={genreMap} />
          ))}
          <div className="pagination-bar">
            <button
              type="button"
              className="btn btn-reset"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <span className="pagination-info">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-apply"
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((p) => (p < totalPages ? p + 1 : p))
              }
            >
              Next
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default MoviesPage;

