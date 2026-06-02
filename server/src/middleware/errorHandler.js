function errorHandler(error, request, response, next) {
  console.error(error);
  response.status(500).send("Couldn't fetch movie data.");
}

module.exports = errorHandler;
