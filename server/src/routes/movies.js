const express = require("express");
const {
  getGenres,
  getMovie,
  getNowPlayingMovies,
} = require("../services/tmdbService");

const router = express.Router();

router.get("/movies", async (request, response, next) => {
  try {
    const page = Math.max(1, Number(request.query.page) || 1);
    response.send(await getNowPlayingMovies(page));
  } catch (error) {
    next(error);
  }
});

router.get("/movie/:id", async (request, response, next) => {
  const movieId = Number(request.params.id);

  if (!Number.isInteger(movieId) || movieId <= 0) {
    response.status(400).send("Invalid movie id.");
    return;
  }

  try {
    response.send(await getMovie(movieId));
  } catch (error) {
    next(error);
  }
});

router.get("/genres", async (request, response, next) => {
  try {
    response.send(await getGenres());
  } catch (error) {
    next(error);
  }
});

module.exports = router;
