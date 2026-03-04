require("dotenv").config();
const axios = require("axios");
const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;
const token = process.env.AUTH;

app.use(cors());

app.get("/", (req, res) => {
  res.send("Welcome to CORS server 😁");
});

// Get movies that are currently in theatres
app.get("/movies", (request, response) => {
  response.header({ "Access-Control-Allow-Origin": "*" });
  const page = Math.max(1, Number(request.query.page) || 1);
  const options = {
    method: "GET",
    url: `https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=${page}`,
    headers: {
      accept: "application/json",
      Authorization: token,
    },
  };
  axios
    .request(options)
    .then((res) => {
      response.send(res.data);
      console.log(res.data);
    })
    .catch((error) => {
      console.error(error);
    });
});

// Get movies by ID
app.get("/movie/:id", (request, response) => {
  response.header({ "Access-Control-Allow-Origin": "*" });
  const options = {
    method: "GET",
    url: `https://api.themoviedb.org/3/movie/${Number(request.params.id)}`,
    headers: {
      accept: "application/json",
      Authorization: token,
    },
  };
  axios
    .request(options)
    .then((res) => {
      response.send(res.data);
      // console.log(res.data);
    })
    .catch((error) => {
      response.status(400);
      response.send(err.config.data || "Couldn't fetch data!");
      console.error(error);
    });
});

// Get movie genres
app.get("/genres", (request, response) => {
  response.header({ "Access-Control-Allow-Origin": "*" });
  const options = {
    method: "GET",
    url: "https://api.themoviedb.org/3/genre/movie/list?language=en",
    headers: {
      accept: "application/json",
      Authorization: token,
    },
  };
  axios
    .request(options)
    .then((res) => {
      response.send(res.data);
      console.log(res.data);
    })
    .catch((error) => {
      console.error(error);
      response.status(500).send("Couldn't fetch genres");
    });
});

app.listen(port, () => {
  console.log(`Now listening on port ${port}`);
});
