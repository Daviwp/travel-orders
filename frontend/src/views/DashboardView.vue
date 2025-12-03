<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <nav class="bg-white border-b border-gray-200 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center space-x-3">
            <!-- Ícone -->
            <div
              class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm"
            >
              <CheckCircle2 class="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900">Pedidos de Viagem</h1>
              <p class="text-xs text-gray-500">Sistema de Gestão</p>
            </div>
          </div>
          <div class="flex items-center space-x-3">
            <NotificationBell />
            <UserDropdown />
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
      <div class="px-4 sm:px-0">
        <!-- Header da seção com estatísticas -->
        <div class="mb-8">
          <div
            class="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6"
          >
            <div>
              <h2 class="text-3xl font-bold text-gray-900 mb-2">
                {{ authStore.isAdmin ? "Todos os Pedidos" : "Meus Pedidos" }}
              </h2>
              <p class="text-gray-600">
                Gerencie e acompanhe suas solicitações de viagem
              </p>
            </div>
            <button
              @click="showCreateModal = true"
              class="mt-4 sm:mt-0 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm transition-colors flex items-center space-x-2 font-medium"
            >
              <Plus class="w-5 h-5" />
              <span>Novo Pedido</span>
            </button>
          </div>

          <!-- Cards de Estatísticas -->
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
            <StatCard
              title="Total de Pedidos"
              :value="stats.totalOrders"
              :icon="FileText"
              variant="blue"
            />
            <StatCard
              title="Aprovados"
              :value="stats.approvedOrders"
              :icon="CheckCircle2"
              variant="green"
            />
            <StatCard
              title="Pendentes"
              :value="stats.pendingOrders"
              :icon="Clock"
              variant="yellow"
            />
          </div>
        </div>

        <!-- Filtros aprimorados -->
        <div
          class="bg-white border border-gray-200 rounded-xl mb-6 p-6 shadow-sm"
        >
          <div class="flex items-center mb-4">
            <Filter class="w-5 h-5 text-gray-400 mr-2" />
            <h3 class="text-lg font-semibold text-gray-900">Filtros</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                v-model="filters.status"
                @change="applyFilters"
                class="block w-full pl-3 pr-10 py-2.5 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-gray-50 hover:bg-white transition-colors"
              >
                <option value="">Todos os status</option>
                <option value="solicitado">Solicitado</option>
                <option value="aprovado">Aprovado</option>
                <option value="cancelado">Cancelado</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Destino
              </label>
              <input
                v-model="filters.destination"
                @input="applyFilters"
                type="text"
                class="block w-full pl-3 pr-10 py-2.5 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-gray-50 hover:bg-white transition-colors"
                placeholder="Buscar destino..."
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Data Início
              </label>
              <input
                v-model="filters.start_date"
                @change="applyFilters"
                type="date"
                class="block w-full pl-3 pr-10 py-2.5 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-gray-50 hover:bg-white transition-colors"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Data Fim
              </label>
              <input
                v-model="filters.end_date"
                @change="applyFilters"
                type="date"
                class="block w-full pl-3 pr-10 py-2.5 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent rounded-lg bg-gray-50 hover:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        <!-- Loading com animação melhorada -->
        <div
          v-if="travelOrderStore.loading"
          class="bg-white border border-gray-200 rounded-xl p-12 text-center shadow-sm"
        >
          <div class="flex flex-col items-center">
            <div class="relative">
              <div
                class="w-16 h-16 border-4 border-blue-200 rounded-full"
              ></div>
              <div
                class="absolute top-0 left-0 w-16 h-16 border-4 border-blue-600 rounded-full animate-spin border-t-transparent"
              ></div>
            </div>
            <p class="mt-4 text-gray-600 font-medium">Carregando pedidos...</p>
          </div>
        </div>

        <!-- Mensagem de erro melhorada -->
        <div
          v-else-if="travelOrderStore.error"
          class="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg shadow-sm"
        >
          <div class="flex items-center">
            <AlertCircle class="w-6 h-6 text-red-500 mr-3" />
            <div>
              <p class="text-sm font-medium text-red-800">
                Erro ao carregar dados
              </p>
              <p class="text-sm text-red-700 mt-1">
                {{ travelOrderStore.error }}
              </p>
            </div>
          </div>
        </div>

        <!-- Tabela com design moderno -->
        <div
          v-else
          class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
        >
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  ID
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Solicitante
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Destino
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Datas
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Status
                </th>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Ações
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="order in travelOrderStore.orders" :key="order.id">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  #{{ order.id }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ order.requester_name }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ order.destination }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ formatDate(order.departure_date) }} -
                  {{ formatDate(order.return_date) }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span
                    :class="getStatusClass(order.status)"
                    class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  >
                    {{ order.status }}
                  </span>
                </td>
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2"
                >
                  <button
                    v-if="authStore.isAdmin"
                    @click="openStatusModal(order)"
                    class="text-blue-600 hover:text-blue-900"
                  >
                    Atualizar Status
                  </button>
                  <button
                    v-if="order.status === 'solicitado'"
                    @click="deleteOrder(order)"
                    class="text-red-600 hover:text-red-900"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
              <tr v-if="travelOrderStore.orders.length === 0">
                <td
                  colspan="6"
                  class="px-6 py-4 text-center text-sm text-gray-500"
                >
                  Nenhum pedido de viagem encontrado
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>

    <CreateOrderModal
      v-if="showCreateModal"
      @close="showCreateModal = false"
      @created="handleOrderCreated"
    />

    <UpdateStatusModal
      v-if="showStatusModal"
      :order="selectedOrder"
      @close="showStatusModal = false"
      @updated="handleStatusUpdated"
    />

    <!-- Global Confirm Modal -->
    <GlobalConfirmModal />

    <!-- Toast Notifications -->
    <ToastNotification
      v-for="toast in toasts"
      :key="toast.id"
      :show="toast.show"
      :type="toast.type"
      :title="toast.title"
      :message="toast.message"
      :duration="toast.duration"
      @close="removeToast(toast.id)"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useTravelOrderStore } from "../stores/travelOrder";
import { useToast } from "../composables/useToast";
import { useConfirm } from "../composables/useConfirm";
import { useOrderStats } from "../composables/useOrderStats";
import { formatDate } from "../utils/dates";
import { getStatusClass } from "../utils/status";
import { getErrorMessage } from "../utils/errors";
import { SUCCESS_MESSAGES } from "../constants";
import CreateOrderModal from "../components/CreateOrderModal.vue";
import UpdateStatusModal from "../components/UpdateStatusModal.vue";
import NotificationBell from "../components/NotificationBell.vue";
import UserDropdown from "../components/UserDropdown.vue";
import GlobalConfirmModal from "../components/GlobalConfirmModal.vue";
import ToastNotification from "../components/ToastNotification.vue";
import StatCard from "../components/StatCard.vue";
import {
  CheckCircle2,
  Plus,
  FileText,
  Clock,
  Filter,
  AlertCircle,
} from "lucide-vue-next";

const router = useRouter();
const authStore = useAuthStore();
const travelOrderStore = useTravelOrderStore();
const { toasts, removeToast, success, error } = useToast();
const { showConfirm } = useConfirm();

// Estatísticas computadas
const stats = useOrderStats(computed(() => travelOrderStore.orders));

const showCreateModal = ref(false);
const showStatusModal = ref(false);
const selectedOrder = ref(null);

const filters = ref({
  status: "",
  destination: "",
  start_date: "",
  end_date: "",
});

onMounted(() => {
  travelOrderStore.fetchOrders();
});

const applyFilters = () => {
  travelOrderStore.fetchOrders(filters.value);
};

const deleteOrder = async (order) => {
  try {
    const confirmed = await showConfirm({
      type: "danger",
      title: "Confirmar Exclusão",
      message: `Tem certeza que deseja excluir o pedido de viagem para ${order.destination}?`,
      confirmText: "Excluir",
      cancelText: "Cancelar",
    });

    if (confirmed) {
      await travelOrderStore.deleteOrder(order.id);
      success("Pedido excluído", SUCCESS_MESSAGES.ORDER_DELETED);
    }
  } catch (err) {
    if (err === false) return; // User cancelled
    error("Erro ao excluir", getErrorMessage(err));
  }
};

const openStatusModal = (order) => {
  selectedOrder.value = order;
  showStatusModal.value = true;
};

const handleOrderCreated = () => {
  showCreateModal.value = false;
  success("Pedido criado", SUCCESS_MESSAGES.ORDER_CREATED);
  travelOrderStore.fetchOrders(filters.value);
};

const handleStatusUpdated = () => {
  showStatusModal.value = false;
  success("Status atualizado", SUCCESS_MESSAGES.STATUS_UPDATED);
  travelOrderStore.fetchOrders(filters.value);
};
</script>
