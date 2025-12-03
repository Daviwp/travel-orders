import { defineStore } from "pinia";
import { ref } from "vue";
import api from "../services/api";

export const useTravelOrderStore = defineStore("travelOrder", () => {
  const orders = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchOrders = async (filters = {}) => {
    loading.value = true;
    error.value = null;
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append("status", filters.status);
      if (filters.destination)
        params.append("destination", filters.destination);
      if (filters.start_date) params.append("start_date", filters.start_date);
      if (filters.end_date) params.append("end_date", filters.end_date);

      const response = await api.get(`/travel-orders?${params}`);
      orders.value = response.data;
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || "Erro ao buscar pedidos";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createOrder = async (orderData) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.post("/travel-orders", orderData);
      orders.value.unshift(response.data.data);
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || "Erro ao criar pedido";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateOrder = async (id, orderData) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.put(`/travel-orders/${id}`, orderData);
      const index = orders.value.findIndex((o) => o.id === id);
      if (index !== -1) {
        orders.value[index] = response.data.data;
      }
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || "Erro ao atualizar pedido";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateOrderStatus = async (id, status) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.patch(`/travel-orders/${id}/status`, {
        status,
      });
      const index = orders.value.findIndex((o) => o.id === id);
      if (index !== -1) {
        orders.value[index] = response.data.data;
      }
      return response.data;
    } catch (err) {
      error.value = err.response?.data?.message || "Erro ao atualizar status";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteOrder = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      await api.delete(`/travel-orders/${id}`);
      orders.value = orders.value.filter((o) => o.id !== id);
    } catch (err) {
      error.value = err.response?.data?.message || "Erro ao excluir pedido";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
    updateOrder,
    updateOrderStatus,
    deleteOrder,
  };
});
