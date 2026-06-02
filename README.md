# TMDB Movies

The app uses TMDB to display movies that are currently in theatres.

## Requirements

- Node.js 26.3.0
- npm 11 or newer

## Client

```powershell
cd movie-db
npm install
npm run dev
```

## Server

Create `server/.env` from `server/.env.example`, set `AUTH` to a TMDB bearer
token, then run:

```powershell
cd server
npm install
npm run dev
```

## Architecture

The client is organized by feature:

```text
movie-db/src/
  app/                  routing and app composition
  features/movies/      movie API, components, hooks, pages, types, and utilities
  shared/api/           shared HTTP client
  styles/               global and app styles
```

The server separates application startup from TMDB access:

```text
server/src/
  config.js             environment configuration
  services/             TMDB communication
  routes/               HTTP endpoints
  middleware/           Express middleware
  app.js                Express app composition
  server.js             process startup
```

