<template>
  <div class="fixed z-50 inset-0 overflow-y-auto animate-fadeIn">
    <div
      class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0"
    >
      <!-- Backdrop -->
      <div
        class="fixed inset-0 bg-black bg-opacity-60 transition-opacity"
        @click="$emit('close')"
      ></div>

      <!-- Modal -->
      <div
        class="inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-200"
      >
        <form @submit.prevent="handleSubmit">
          <!-- Header -->
          <div class="bg-blue-600 px-6 py-5">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center"
                >
                  <RefreshCw class="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-bold text-white">Atualizar Status</h3>
                  <p class="text-blue-100 text-sm">
                    Gerenciar pedido de viagem
                  </p>
                </div>
              </div>
              <button
                type="button"
                @click="$emit('close')"
                class="text-white hover:bg-indigo-700 rounded-lg p-2 transition-colors"
              >
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <!-- Conteúdo -->
          <div class="bg-white px-6 py-6">
            <!-- Erro -->
            <div
              v-if="error"
              class="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg"
            >
              <div class="flex items-center">
                <svg
                  class="w-5 h-5 text-red-500 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <p class="text-sm font-medium text-red-800">{{ error }}</p>
              </div>
            </div>

            <!-- Info do Pedido -->
            <div class="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-6">
              <div class="flex items-start space-x-4">
                <div
                  class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm"
                >
                  <svg
                    class="w-7 h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    ></path>
                  </svg>
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-2">
                    <h4 class="text-lg font-bold text-gray-900">
                      Pedido #{{ order.id }}
                    </h4>
                    <span
                      :class="getStatusBadgeClass(order.status)"
                      class="px-3 py-1 text-xs font-semibold rounded-full"
                    >
                      {{ getStatusText(order.status) }}
                    </span>
                  </div>
                  <div class="space-y-1">
                    <div class="flex items-center text-sm text-gray-600">
                      <svg
                        class="w-4 h-4 mr-2 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        ></path>
                      </svg>
                      <span class="font-medium">{{ order.destination }}</span>
                    </div>
                    <div class="flex items-center text-sm text-gray-600">
                      <svg
                        class="w-4 h-4 mr-2 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        ></path>
                      </svg>
                      <span>{{ order.requester_name }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Seleção de Status -->
            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                <span class="flex items-center">
                  <svg
                    class="w-4 h-4 mr-2 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  Novo Status
                </span>
              </label>
              <select
                v-model="newStatus"
                required
                class="block w-full border-2 border-gray-300 rounded-lg shadow-sm py-3 px-4 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Selecione o novo status</option>
                <option value="aprovado">Aprovado</option>
                <option
                  value="cancelado"
                  :disabled="order.status === 'aprovado'"
                >
                  Cancelado
                </option>
              </select>
              <p
                v-if="order.status === 'aprovado'"
                class="mt-2 flex items-center text-xs text-red-600 bg-red-50 p-2 rounded-lg"
              >
                <svg
                  class="w-4 h-4 mr-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  ></path>
                </svg>
                Não é possível cancelar um pedido já aprovado
              </p>
            </div>
          </div>

          <!-- Footer -->
          <div
            class="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col-reverse sm:flex-row sm:justify-end space-y-2 space-y-reverse sm:space-y-0 sm:space-x-3"
          >
            <button
              type="button"
              @click="$emit('close')"
              class="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-gray-300 rounded-lg text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <svg
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="loading || !newStatus"
              class="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg
                v-if="!loading"
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
              <svg
                v-else
                class="animate-spin w-5 h-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {{ loading ? "Atualizando..." : "Atualizar Status" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useTravelOrderStore } from "../stores/travelOrder";
import {
  X,
  Send,
  RefreshCw,
  FileText,
  AlertCircle,
  Loader2,
} from "lucide-vue-next";

const props = defineProps({
  order: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["close", "updated"]);
const travelOrderStore = useTravelOrderStore();

const newStatus = ref("");
const loading = ref(false);
const error = ref(null);

// Traduções de mensagens de erro
const errorMessages = {
  Unauthorized: "Você não tem permissão para atualizar este status.",
  "Travel order not found": "Pedido de viagem não encontrado.",
  "Invalid status": "Status inválido.",
  "Network Error": "Erro de conexão. Verifique sua internet.",
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;

  try {
    await travelOrderStore.updateOrderStatus(props.order.id, newStatus.value);
    emit("updated");
  } catch (err) {
    const errorMsg =
      err.response?.data?.error || err.response?.data?.message || err.message;
    error.value =
      errorMessages[errorMsg] ||
      errorMsg ||
      "Erro ao atualizar status. Tente novamente.";
  } finally {
    loading.value = false;
  }
};

const getStatusBadgeClass = (status) => {
  const classes = {
    solicitado: "bg-yellow-100 text-yellow-800 border border-yellow-200",
    aprovado: "bg-green-100 text-green-800 border border-green-200",
    cancelado: "bg-red-100 text-red-800 border border-red-200",
  };
  return classes[status] || "bg-gray-100 text-gray-800 border border-gray-200";
};

const getStatusText = (status) => {
  const texts = {
    solicitado: "Solicitado",
    aprovado: "Aprovado",
    cancelado: "Cancelado",
  };
  return texts[status] || status;
};
</script>
