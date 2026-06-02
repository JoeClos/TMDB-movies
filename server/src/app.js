const cors = require("cors");
const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const moviesRouter = require("./routes/movies");

function createApp() {
  const app = express();

  app.use(cors());

  app.get("/", (request, response) => {
    response.send("Welcome to the TMDB movies server.");
  });

  app.use(moviesRouter);
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
