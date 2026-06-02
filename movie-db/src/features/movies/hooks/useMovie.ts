import { useEffect, useState } from "react";
import { getMovie } from "../api/moviesApi";
import type { MovieDetails } from "../types";

export function useMovie(movieId?: string) {
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (!movieId) {
      setError("Movie id is missing.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    getMovie(movieId)
      .then((movieDetails) => {
        if (!cancelled) setMovie(movieDetails);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load movie.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  return { movie, loading, error };
}
