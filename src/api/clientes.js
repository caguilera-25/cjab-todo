import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 5000,
});

api.interceptors.request.use((config) => {
  config.headers.Authorization = "Bearer token-de-prueba-123";
  return config;
});