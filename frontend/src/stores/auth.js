import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "../services/api";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null);
  const token = ref(localStorage.getItem("token"));

  const isAuthenticated = computed(() => !!token.value);
  const isAdmin = computed(() => user.value?.is_admin || false);

  const setAuth = (userData, authToken) => {
    user.value = userData;
    token.value = authToken;
    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const clearAuth = () => {
    user.value = null;
    token.value = null;
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const login = async (credentials) => {
    const response = await api.post("/login", credentials);
    setAuth(response.data.user, response.data.token);
    return response.data;
  };

  const register = async (userData) => {
    const response = await api.post("/register", userData);
    setAuth(response.data.user, response.data.token);
    return response.data;
  };

  const logout = async () => {
    try {
      await api.post("/logout");
    } finally {
      clearAuth();
    }
  };

  const fetchUser = async () => {
    try {
      const response = await api.get("/me");
      user.value = response.data;
      localStorage.setItem("user", JSON.stringify(response.data));
      return response.data;
    } catch (error) {
      clearAuth();
      throw error;
    }
  };

  const updateUser = (userData) => {
    user.value = userData;
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const init = () => {
    const savedUser = localStorage.getItem("user");
    if (savedUser && token.value) {
      user.value = JSON.parse(savedUser);
    }
  };

  init();

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout,
    fetchUser,
    updateUser,
  };
});
