import type { Genre, MovieSummary } from "../types";

export type SortOption =
  | "popularity"
  | "rating"
  | "release_date"
  | "title"
  | "title_desc";

export interface MovieFilters {
  sortBy: SortOption;
  minRating: string;
  genreId: string;
}

export const defaultMovieFilters: MovieFilters = {
  sortBy: "popularity",
  minRating: "all",
  genreId: "all",
};

export function filterMovies(
  movies: MovieSummary[],
  filters: MovieFilters,
): MovieSummary[] {
  const filteredMovies = movies.filter((movie) => {
    const passesRating =
      filters.minRating === "all" ||
      (movie.vote_average ?? 0) >= Number(filters.minRating);

    if (filters.genreId === "all") {
      return passesRating;
    }

    return (
      passesRating &&
      movie.genre_ids?.includes(Number(filters.genreId)) === true
    );
  });

  return [...filteredMovies].sort((firstMovie, secondMovie) => {
    if (filters.sortBy === "rating") {
      return (
        (secondMovie.vote_average ?? 0) - (firstMovie.vote_average ?? 0)
      );
    }

    if (filters.sortBy === "release_date") {
      return (
        new Date(secondMovie.release_date ?? 0).getTime() -
        new Date(firstMovie.release_date ?? 0).getTime()
      );
    }

    if (filters.sortBy === "title") {
      return firstMovie.title.localeCompare(secondMovie.title, undefined, {
        sensitivity: "base",
      });
    }

    if (filters.sortBy === "title_desc") {
      return secondMovie.title.localeCompare(firstMovie.title, undefined, {
        sensitivity: "base",
      });
    }

    return (secondMovie.popularity ?? 0) - (firstMovie.popularity ?? 0);
  });
}

export function createGenreMap(genres: Genre[]): Record<number, string> {
  return genres.reduce<Record<number, string>>((genreMap, genre) => {
    genreMap[genre.id] = genre.name;
    return genreMap;
  }, {});
}
