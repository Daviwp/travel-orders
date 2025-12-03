<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-md w-full">
      <!-- Logo/Header -->
      <div class="text-center mb-8">
        <div
          class="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-md mb-4"
        >
          <UserPlus class="w-10 h-10 text-white" />
        </div>
        <h2 class="text-3xl font-extrabold text-gray-900">Criar Nova Conta</h2>
        <p class="mt-2 text-gray-600 font-medium">
          Comece a gerenciar suas viagens agora
        </p>
      </div>

      <!-- Card de Registro -->
      <div
        class="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div class="px-8 py-10">
          <form class="space-y-5" @submit.prevent="handleRegister">
            <!-- Mensagem de erro -->
            <div
              v-if="error"
              class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-shake"
            >
              <div class="flex items-center">
                <AlertCircle class="w-5 h-5 text-red-500 mr-3" />
                <p class="text-sm font-medium text-red-800">{{ error }}</p>
              </div>
            </div>

            <!-- Campo Nome -->
            <div>
              <label
                for="name"
                class="block text-sm font-semibold text-gray-700 mb-2"
              >
                <span class="flex items-center">
                  <User class="w-4 h-4 mr-2 text-blue-500" />
                  Nome Completo
                </span>
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                autocomplete="name"
                class="block w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                placeholder="Digite seu nome completo"
              />
            </div>

            <!-- Campo E-mail -->
            <div>
              <label
                for="email"
                class="block text-sm font-semibold text-gray-700 mb-2"
              >
                <span class="flex items-center">
                  <Mail class="w-4 h-4 mr-2 text-blue-500" />
                  Endereço de E-mail
                </span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                autocomplete="email"
                class="block w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                placeholder="seu@email.com"
              />
            </div>

            <!-- Campo Senha -->
            <div>
              <label
                for="password"
                class="block text-sm font-semibold text-gray-700 mb-2"
              >
                <span class="flex items-center">
                  <Lock class="w-4 h-4 mr-2 text-blue-500" />
                  Senha
                </span>
              </label>
              <input
                id="password"
                v-model="form.password"
                type="password"
                required
                minlength="6"
                autocomplete="new-password"
                class="block w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                placeholder="Mínimo 6 caracteres"
              />
              <p class="mt-1.5 text-xs text-gray-500 flex items-center">
                <svg
                  class="w-3 h-3 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                A senha deve ter no mínimo 6 caracteres
              </p>
            </div>

            <!-- Botão Submit -->
            <div class="pt-2">
              <button
                type="submit"
                :disabled="loading"
                class="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <CheckCircle2 v-if="!loading" class="w-5 h-5 mr-2" />
                <Loader2 v-else class="animate-spin w-5 h-5 mr-2" />
                {{ loading ? "Criando conta..." : "Criar Conta Grátis" }}
              </button>
            </div>
          </form>
        </div>

        <!-- Link para login -->
        <div class="px-8 py-4 bg-gray-50 border-t border-gray-100">
          <p class="text-center text-sm text-gray-600">
            Já tem uma conta?
            <router-link
              to="/login"
              class="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Fazer login →
            </router-link>
          </p>
        </div>
      </div>

      <!-- Info adicional -->
      <p class="mt-6 text-center text-xs text-gray-500">
        Ao criar uma conta, você concorda com nossos termos de uso
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import {
  CheckCircle2,
  AlertCircle,
  User,
  Mail,
  Lock,
  UserPlus,
  Loader2,
} from "lucide-vue-next";

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  name: "",
  email: "",
  password: "",
});

const loading = ref(false);
const error = ref(null);

// Traduções de mensagens de erro
const errorMessages = {
  "The email has already been taken.": "Este e-mail já está cadastrado.",
  "The email field is required.": "O campo e-mail é obrigatório.",
  "The password field is required.": "O campo senha é obrigatório.",
  "The name field is required.": "O campo nome é obrigatório.",
  "The email must be a valid email address.": "Digite um e-mail válido.",
  "The password must be at least 6 characters.":
    "A senha deve ter no mínimo 6 caracteres.",
  "Network Error": "Erro de conexão. Verifique sua internet.",
};

const handleRegister = async () => {
  loading.value = true;
  error.value = null;

  try {
    await authStore.register(form.value);
    router.push("/");
  } catch (err) {
    const errorMsg =
      err.response?.data?.message || err.response?.data?.error || err.message;
    error.value =
      errorMessages[errorMsg] ||
      errorMsg ||
      "Falha no registro. Tente novamente.";
  } finally {
    loading.value = false;
  }
};
</script>
