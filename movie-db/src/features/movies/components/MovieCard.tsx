import { Link } from "react-router-dom";
import type { MovieSummary } from "../types";

interface MovieCardProps {
  movie: MovieSummary;
  genreMap: Record<number, string>;
}

const MovieCard = ({ movie, genreMap }: MovieCardProps) => {
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "\u2014";

  const rating =
    typeof movie.vote_average === "number"
      ? movie.vote_average.toFixed(1)
      : "N/A";

  const tags = movie.genre_ids?.slice(0, 3) ?? [];

  return (
    <div className="item">
      <Link to={`/movie/${movie.id}`} className="movie-card link-to-movie">
        <div className="movie-poster-wrapper">
          <img
            className="avatar"
            src={`https://image.tmdb.org/t/p/w300${movie.poster_path ?? ""}`}
            alt={movie.title}
          />
          <div className="movie-rating-badge">
            <span className="star-icon">{"\u2605"}</span>
            <span>{rating}</span>
          </div>
        </div>
        <div className="movie-info">
          <div className="movie-tags">
            {tags.map((id) => {
              const name = genreMap[id];
              if (!name) return null;

              return (
                <span key={id} className="movie-tag">
                  #{name}
                </span>
              );
            })}
          </div>
          <div className="movie-meta">
            <span className="movie-year">{year}</span>
            <span className="movie-language">
              {(movie.original_language ?? "").toUpperCase()}
            </span>
            <span className="movie-votes">
              {movie.vote_count ? `${movie.vote_count} votes` : ""}
            </span>
          </div>
          <div className="movie-read-more">
            <span>Read more</span>
            <span className="read-more-icon">{"\u2197"}</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
