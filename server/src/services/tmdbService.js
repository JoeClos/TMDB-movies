const axios = require("axios");
const { tmdbBaseUrl, tmdbToken } = require("../config");

const tmdbClient = axios.create({
  baseURL: tmdbBaseUrl,
  headers: {
    accept: "application/json",
    Authorization: tmdbToken,
  },
});

async function getNowPlayingMovies(page) {
  const response = await tmdbClient.get("/movie/now_playing", {
    params: {
      language: "en-US",
      page,
    },
  });

  return response.data;
}

async function getMovie(movieId) {
  const response = await tmdbClient.get(`/movie/${movieId}`);

  return response.data;
}

async function getGenres() {
  const response = await tmdbClient.get("/genre/movie/list", {
    params: {
      language: "en",
    },
  });

  return response.data;
}

module.exports = {
  getGenres,
  getMovie,
  getNowPlayingMovies,
};
