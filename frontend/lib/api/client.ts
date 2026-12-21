import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.API_BASE_URL ?? "http://localhost:5000/api",
  // Bounded so an unreachable backend fails fast (and falls back to the demo
  // catalog) instead of hanging page renders.
  timeout: 8000,
});

export default apiClient;
