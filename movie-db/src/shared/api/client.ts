import axios from "axios";

const apiBaseUrl =
  import.meta.env.VITE_API_URL ?? "https://tmdb-server-cjr6.onrender.com";

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
});
