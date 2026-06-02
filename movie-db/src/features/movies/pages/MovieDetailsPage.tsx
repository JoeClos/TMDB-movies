import { Link, useParams } from "react-router-dom";
import { useMovie } from "../hooks/useMovie";

const MovieDetailsPage = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const { movie, loading, error } = useMovie(movieId);

  if (loading) {
    return <p className="movie-details status-message">Loading movie...</p>;
  }

  if (error) {
    return (
      <p className="movie-details status-message">
        {error} <br />
        <Link to="/">Back to list</Link>
      </p>
    );
  }

  if (!movie) {
    return (
      <p className="movie-details status-message">
        Movie not found. <br />
        <Link to="/">Back to list</Link>
      </p>
    );
  }

  return (
    <main className="container movie-details">
      <div className="movie-details-header">
        <h1>{movie.title}</h1>

        <div className="movie-details-list">
          <h5>TAGS:</h5>
          {(movie.genres ?? []).map((genre) => (
            <h5 key={genre.id}>#{genre.name}</h5>
          ))}
        </div>

        {movie.backdrop_path ? (
          <img
            className="movie-details-backdrop"
            src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
            alt={movie.title}
          />
        ) : null}

        <br />
        <Link to="/">Back to list</Link>
      </div>

      <h5>{movie.overview || "\u2014"}</h5>

      <p>Release: {movie.release_date || "\u2014"}</p>

      <div className="movie-details-list">
        <p>Production:</p>
        {(movie.production_countries ?? []).map((country, index) => (
          <p key={country.iso_3166_1 || index}>{country.name}</p>
        ))}
      </div>

      <div className="movie-details-list">
        <p>Subtitle:</p>
        {(movie.spoken_languages ?? []).map((language, index) => (
          <p key={language.iso_639_1 || index}>{language.english_name}</p>
        ))}
      </div>
    </main>
  );
};

export default MovieDetailsPage;
