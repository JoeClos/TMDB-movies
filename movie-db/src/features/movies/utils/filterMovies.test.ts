import { describe, expect, test } from "vitest";
import type { MovieSummary } from "../types";
import { filterMovies } from "./filterMovies";

const movies: MovieSummary[] = [
  {
    id: 1,
    title: "Gamma",
    genre_ids: [28],
    popularity: 10,
    vote_average: 8.2,
  },
  {
    id: 2,
    title: "Alpha",
    genre_ids: [35],
    popularity: 20,
    vote_average: 6.5,
  },
  {
    id: 3,
    title: "Beta",
    genre_ids: [28],
    popularity: 30,
    vote_average: 7.4,
  },
];

describe("filterMovies", () => {
  test("filters by genre and minimum rating", () => {
    const visibleMovies = filterMovies(movies, {
      sortBy: "popularity",
      minRating: "8",
      genreId: "28",
    });

    expect(visibleMovies.map((movie) => movie.id)).toEqual([1]);
  });

  test("sorts titles alphabetically", () => {
    const visibleMovies = filterMovies(movies, {
      sortBy: "title",
      minRating: "all",
      genreId: "all",
    });

    expect(visibleMovies.map((movie) => movie.title)).toEqual([
      "Alpha",
      "Beta",
      "Gamma",
    ]);
  });
});
