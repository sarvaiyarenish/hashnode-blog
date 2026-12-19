import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// Runs before every request: if a token is saved, attach it.
// This is why components never have to handle the Authorization header.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
