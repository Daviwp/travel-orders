import axios from "axios";

// Em produção usa /api (proxy nginx), em dev usa localhost:8000
const baseURL =
  import.meta.env.MODE === "production" ? "/api" : "http://localhost:8000/api";

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Só redireciona para login se:
    // 1. Receber 401
    // 2. Tiver token (usuário estava autenticado)
    // 3. Não estiver na rota de login ou register
    const isAuthRoute =
      window.location.pathname === "/login" ||
      window.location.pathname === "/register";

    if (error.response?.status === 401 && !isAuthRoute) {
      const token = localStorage.getItem("token");
      if (token) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
