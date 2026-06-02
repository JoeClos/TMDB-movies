export interface Genre {
  id: number;
  name: string;
}

export interface MovieSummary {
  id: number;
  title: string;
  release_date?: string;
  vote_average?: number;
  genre_ids?: number[];
  poster_path?: string | null;
  popularity?: number;
  original_language?: string;
  vote_count?: number;
}

export interface ProductionCountry {
  iso_3166_1?: string;
  name: string;
}

export interface SpokenLanguage {
  iso_639_1?: string;
  english_name: string;
}

export interface MovieDetails {
  id: number;
  title: string;
  genres?: Genre[];
  backdrop_path?: string | null;
  overview?: string;
  release_date?: string;
  production_countries?: ProductionCountry[];
  spoken_languages?: SpokenLanguage[];
}

export interface MoviesResponse {
  results: MovieSummary[];
  total_pages?: number;
}

export interface GenresResponse {
  genres?: Genre[];
}
