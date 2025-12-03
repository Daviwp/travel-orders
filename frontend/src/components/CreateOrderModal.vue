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
          <!-- Header do Modal -->
          <div class="bg-blue-600 px-6 py-5">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-3">
                <div
                  class="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center"
                >
                  <Plane class="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 class="text-xl font-bold text-white">
                    Novo Pedido de Viagem
                  </h3>
                  <p class="text-blue-100 text-sm">Preencha os dados abaixo</p>
                </div>
              </div>
              <button
                @click="$emit('close')"
                class="text-white hover:bg-blue-700 rounded-lg p-2 transition-colors"
              >
                <X class="w-6 h-6" />
              </button>
            </div>
          </div>

          <!-- Conteúdo do Modal -->
          <div class="bg-white px-6 py-6">
            <!-- Mensagem de erro -->
            <div
              v-if="error"
              class="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg"
            >
              <div class="flex items-center">
                <AlertCircle class="w-5 h-5 text-red-500 mr-2" />
                <p class="text-sm font-medium text-red-800">{{ error }}</p>
              </div>
            </div>

            <!-- Formulário -->
            <div class="space-y-5">
              <!-- Campo Nome -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <span class="flex items-center">
                    <User class="w-4 h-4 mr-2 text-blue-500" />
                    Nome do Solicitante
                  </span>
                </label>
                <input
                  v-model="form.requester_name"
                  type="text"
                  required
                  placeholder="Digite o nome completo"
                  class="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <!-- Campo Destino -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">
                  <span class="flex items-center">
                    <MapPin class="w-4 h-4 mr-2 text-blue-500" />
                    Destino
                  </span>
                </label>
                <input
                  v-model="form.destination"
                  type="text"
                  required
                  placeholder="Ex: São Paulo, SP"
                  class="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <!-- Datas em grid -->
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">
                    <span class="flex items-center">
                      <Calendar class="w-4 h-4 mr-2 text-blue-500" />
                      Partida
                    </span>
                  </label>
                  <input
                    v-model="form.departure_date"
                    type="date"
                    :min="today"
                    required
                    class="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label class="block text-sm font-semibold text-gray-700 mb-2">
                    <span class="flex items-center">
                      <Calendar class="w-4 h-4 mr-2 text-blue-500" />
                      Retorno
                    </span>
                  </label>
                  <input
                    v-model="form.return_date"
                    type="date"
                    :min="form.departure_date || today"
                    required
                    class="block w-full border border-gray-300 rounded-lg shadow-sm py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Footer com botões -->
          <div
            class="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col-reverse sm:flex-row sm:justify-end space-y-2 space-y-reverse sm:space-y-0 sm:space-x-3"
          >
            <button
              type="button"
              @click="$emit('close')"
              class="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-gray-300 rounded-lg text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              <X class="w-5 h-5 mr-2" />
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <CheckCircle2 v-if="!loading" class="w-5 h-5 mr-2" />
              <Loader2 v-else class="animate-spin w-5 h-5 mr-2" />
              {{ loading ? "Criando..." : "Criar Pedido" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useTravelOrderStore } from "../stores/travelOrder";
import {
  X,
  Send,
  Plane,
  User,
  MapPin,
  Calendar,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-vue-next";

const emit = defineEmits(["close", "created"]);
const travelOrderStore = useTravelOrderStore();

const form = ref({
  requester_name: "",
  destination: "",
  departure_date: "",
  return_date: "",
});

const loading = ref(false);
const error = ref(null);

const today = computed(() => {
  return new Date().toISOString().split("T")[0];
});

// Traduções de mensagens de erro
const errorMessages = {
  "The destination field is required.": "O campo destino é obrigatório.",
  "The departure date field is required.":
    "O campo data de partida é obrigatório.",
  "The return date field is required.":
    "O campo data de retorno é obrigatório.",
  "The return date must be after departure date.":
    "A data de retorno deve ser posterior à data de partida.",
  "Network Error": "Erro de conexão. Verifique sua internet.",
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;

  try {
    await travelOrderStore.createOrder(form.value);
    emit("created");
  } catch (err) {
    const errorMsg =
      err.response?.data?.message || err.response?.data?.error || err.message;
    error.value =
      errorMessages[errorMsg] ||
      errorMsg ||
      "Erro ao criar pedido de viagem. Tente novamente.";
  } finally {
    loading.value = false;
  }
};
</script>
