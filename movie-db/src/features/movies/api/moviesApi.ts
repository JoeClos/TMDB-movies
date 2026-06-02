import { apiClient } from "../../../shared/api/client";
import type {
  Genre,
  GenresResponse,
  MovieDetails,
  MoviesResponse,
} from "../types";

export async function getMovies(page: number): Promise<MoviesResponse> {
  const { data } = await apiClient.get<MoviesResponse>("/movies", {
    params: { page },
  });

  return data;
}

export async function getGenres(): Promise<Genre[]> {
  const { data } = await apiClient.get<GenresResponse>("/genres");

  return data.genres ?? [];
}

export async function getMovie(movieId: string): Promise<MovieDetails> {
  const { data } = await apiClient.get<MovieDetails>(`/movie/${movieId}`);

  return data;
}
