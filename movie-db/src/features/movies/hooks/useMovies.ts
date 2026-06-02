import { useEffect, useState } from "react";
import { getMovies } from "../api/moviesApi";
import type { MovieSummary } from "../types";

export function useMovies(page: number) {
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    getMovies(page)
      .then((moviesResponse) => {
        if (cancelled) return;

        setMovies(moviesResponse.results);
        setTotalPages(moviesResponse.total_pages || 1);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load movies.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page]);

  return { movies, totalPages, loading, error };
}
