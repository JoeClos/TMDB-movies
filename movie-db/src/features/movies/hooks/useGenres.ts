import { useEffect, useState } from "react";
import { getGenres } from "../api/moviesApi";
import type { Genre } from "../types";

export function useGenres() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getGenres()
      .then((movieGenres) => {
        if (!cancelled) setGenres(movieGenres);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load genres.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { genres, error };
}
