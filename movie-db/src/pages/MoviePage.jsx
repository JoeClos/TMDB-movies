import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { api } from "../service/api";

const MoviePage = () => {
  const { movieId } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchMovie = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await axios.get(`${api}/movie/${movieId}`);
        if (!cancelled) setMovie(data);
      } catch (err) {
        if (!cancelled) setError(err?.message || "Failed to load movie.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchMovie();

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  if (loading) {
    return (
      <div className="container" style={{ color: "white" }}>
        Loading…
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ color: "white" }}>
        {error} <br />
        <Link to="/">Back to list</Link>
      </div>
    );
  }

  // ✅ final guard (in case API returns nothing)
  if (!movie) {
    return (
      <div className="container" style={{ color: "white" }}>
        Movie not found. <br />
        <Link to="/">Back to list</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ color: "white" }}>
      <div style={{ textAlign: "center" }}>
        <h1>{movie.title}</h1>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
          <h5>TAGS:</h5>
          {(movie.genres || []).map((g) => (
            <h5 key={g.id}>#{g.name}</h5>
          ))}
        </div>

        {movie.backdrop_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path}`}
            alt={movie.title}
            style={{ maxWidth: "100%", borderRadius: "12px" }}
          />
        ) : null}

        <br />
        <Link to="/">Back to list</Link>
      </div>

      <h5>{movie.overview || "—"}</h5>

      <div>
        <p>Release: {movie.release_date || "—"}</p>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <p>Production:</p>
          {(movie.production_countries || []).map((c, idx) => (
            <p key={c.iso_3166_1 || idx}>{c.name}</p>
          ))}
        </div>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <p>Subtitle:</p>
          {(movie.spoken_languages || []).map((l, idx) => (
            <p key={l.iso_639_1 || idx}>{l.english_name}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoviePage;
