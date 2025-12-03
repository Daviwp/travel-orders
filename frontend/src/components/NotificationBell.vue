<template>
  <div class="relative">
    <!-- Botão de Notificações -->
    <button
      @click="toggleDropdown"
      class="relative p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
    >
      <Bell class="w-6 h-6" />
      <span
        v-if="unreadCount > 0"
        class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full"
      >
        {{ unreadCount }}
      </span>
    </button>

    <!-- Dropdown de Notificações -->
    <div
      v-if="showDropdown"
      class="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
    >
      <!-- Header -->
      <div class="flex items-center justify-between px-4 py-3 border-b">
        <h3 class="text-lg font-semibold text-gray-900">Notificações</h3>
        <div class="flex items-center gap-2">
          <button
            v-if="unreadCount > 0"
            @click.stop="markAllAsRead"
            class="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Marcar todas como lidas
          </button>
          <button
            v-if="notifications.length > 0"
            @click.stop="clearAll"
            class="text-sm text-red-600 hover:text-red-700 font-medium"
            title="Limpar todas as notificações"
          >
            Limpar tudo
          </button>
        </div>
      </div>

      <!-- Lista de Notificações -->
      <div class="max-h-96 overflow-y-auto">
        <div
          v-if="notifications.length === 0"
          class="p-8 text-center text-gray-500"
        >
          <Bell class="w-12 h-12 mx-auto mb-2 text-gray-300" />
          <p>Nenhuma notificação</p>
        </div>

        <div
          v-for="notification in notifications"
          :key="notification.id"
          class="px-4 py-3 border-b hover:bg-gray-50 transition-colors"
          :class="{ 'bg-blue-50': !notification.read_at }"
        >
          <div class="flex items-start gap-3">
            <div
              class="flex-shrink-0 w-2 h-2 mt-2 rounded-full"
              :class="notification.read_at ? 'bg-gray-300' : 'bg-blue-600'"
            ></div>
            <div
              class="flex-1 cursor-pointer"
              @click="markAsRead(notification.id)"
            >
              <p
                class="text-sm text-gray-900"
                :class="{ 'font-semibold': !notification.read_at }"
              >
                {{ notification.data.message }}
              </p>
              <div class="flex items-center gap-2 mt-1">
                <span
                  class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
                  :class="getStatusClass(notification.data.new_status)"
                >
                  {{ getStatusLabel(notification.data.new_status) }}
                </span>
                <span class="text-xs text-gray-500">
                  {{ formatDate(notification.created_at) }}
                </span>
              </div>
            </div>
            <button
              @click.stop="deleteNotification(notification.id)"
              class="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 transition-colors"
              title="Excluir notificação"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { Bell, X } from "lucide-vue-next";
import api from "../services/api";
import { useConfirm } from "../composables/useConfirm";

const { showConfirm } = useConfirm();
const showDropdown = ref(false);
const notifications = ref([]);
const unreadCount = ref(0);

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
  if (showDropdown.value) {
    fetchNotifications();
  }
};

const fetchNotifications = async () => {
  try {
    const response = await api.get("/notifications");
    notifications.value = response.data.notifications;
    unreadCount.value = response.data.unread_count;
  } catch (error) {
    console.error("Erro ao buscar notificações:", error);
  }
};

const markAsRead = async (notificationId) => {
  try {
    await api.patch(`/notifications/${notificationId}/read`);
    const notification = notifications.value.find(
      (n) => n.id === notificationId
    );
    if (notification && !notification.read_at) {
      notification.read_at = new Date().toISOString();
      unreadCount.value = Math.max(0, unreadCount.value - 1);
    }
  } catch (error) {
    console.error("Erro ao marcar notificação:", error);
  }
};

const markAllAsRead = async () => {
  try {
    await api.post("/notifications/read-all");
    notifications.value.forEach((n) => {
      n.read_at = new Date().toISOString();
    });
    unreadCount.value = 0;
  } catch (error) {
    console.error("Erro ao marcar todas:", error);
  }
};

const deleteNotification = async (notificationId) => {
  try {
    await api.delete(`/notifications/${notificationId}`);
    const index = notifications.value.findIndex((n) => n.id === notificationId);
    if (index > -1) {
      const wasUnread = !notifications.value[index].read_at;
      notifications.value.splice(index, 1);
      if (wasUnread) {
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
    }
  } catch (error) {
    console.error("Erro ao excluir notificação:", error);
  }
};

const clearAll = async () => {
  try {
    const confirmed = await showConfirm({
      type: "warning",
      title: "Limpar todas as notificações",
      message:
        "Tem certeza que deseja excluir todas as notificações? Esta ação não pode ser desfeita.",
      confirmText: "Limpar tudo",
      cancelText: "Cancelar",
    });

    if (confirmed) {
      await api.post("/notifications/clear-all");
      notifications.value = [];
      unreadCount.value = 0;
    }
  } catch (error) {
    if (error === false) return; // User cancelled
    console.error("Erro ao limpar notificações:", error);
  }
};

const getStatusClass = (status) => {
  const classes = {
    solicitado: "bg-yellow-100 text-yellow-800",
    aprovado: "bg-green-100 text-green-800",
    cancelado: "bg-red-100 text-red-800",
  };
  return classes[status] || "bg-gray-100 text-gray-800";
};

const getStatusLabel = (status) => {
  const labels = {
    solicitado: "Solicitado",
    aprovado: "Aprovado",
    cancelado: "Cancelado",
  };
  return labels[status] || status;
};

const formatDate = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diff = Math.floor((now - d) / 1000);

  if (diff < 60) return "Agora";
  if (diff < 3600) return `${Math.floor(diff / 60)}m atrás`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h atrás`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d atrás`;

  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
};

// Buscar notificações ao montar o componente
onMounted(() => {
  fetchNotifications();
});

// Fechar dropdown ao clicar fora
onMounted(() => {
  const handleClickOutside = (event) => {
    if (!event.target.closest(".relative")) {
      showDropdown.value = false;
    }
  };
  document.addEventListener("click", handleClickOutside);
});
</script>
