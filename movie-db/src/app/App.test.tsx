import { render, screen, waitFor } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { getGenres, getMovies } from "../features/movies/api/moviesApi";
import App from "./App";

vi.mock("../features/movies/api/moviesApi");

const mockedGetGenres = vi.mocked(getGenres);
const mockedGetMovies = vi.mocked(getMovies);

test("renders the movie browser", async () => {
  mockedGetGenres.mockResolvedValue([]);
  mockedGetMovies.mockResolvedValue({ results: [], total_pages: 1 });

  render(<App />);

  expect(screen.getByText("TMDB Movies")).toBeInTheDocument();

  await waitFor(() => {
    expect(mockedGetGenres).toHaveBeenCalledOnce();
    expect(mockedGetMovies).toHaveBeenCalledWith(1);
  });
});
