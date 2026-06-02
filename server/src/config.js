require("dotenv").config({ quiet: true });

module.exports = {
  port: Number(process.env.PORT) || 8000,
  tmdbBaseUrl: "https://api.themoviedb.org/3",
  tmdbToken: process.env.AUTH,
};
