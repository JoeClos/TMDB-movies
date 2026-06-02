import { useState } from "react";
import {
  defaultMovieFilters,
  type MovieFilters,
} from "../utils/filterMovies";

export function useMovieFilters() {
  const [filters, setFilters] = useState<MovieFilters>(defaultMovieFilters);
  const [draftFilters, setDraftFilters] =
    useState<MovieFilters>(defaultMovieFilters);

  const updateDraftFilters = (nextFilters: Partial<MovieFilters>) => {
    setDraftFilters((currentFilters) => ({
      ...currentFilters,
      ...nextFilters,
    }));
  };

  const applyFilters = () => {
    setFilters(draftFilters);
  };

  const resetFilters = () => {
    setFilters(defaultMovieFilters);
    setDraftFilters(defaultMovieFilters);
  };

  return {
    filters,
    draftFilters,
    updateDraftFilters,
    applyFilters,
    resetFilters,
  };
}
