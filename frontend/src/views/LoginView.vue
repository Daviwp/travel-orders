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
          <CheckCircle2 class="w-10 h-10 text-white" />
        </div>
        <h2 class="text-3xl font-extrabold text-gray-900">Pedidos de Viagem</h2>
        <p class="mt-2 text-gray-600 font-medium">
          Entre na sua conta para continuar
        </p>
      </div>

      <!-- Card de Login -->
      <div
        class="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div class="px-8 py-10">
          <form class="space-y-6" @submit.prevent="handleLogin">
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

            <!-- Campo E-mail -->
            <div>
              <label
                for="email"
                class="block text-sm font-semibold text-gray-700 mb-2"
              >
                <span class="flex items-center">
                  <Mail class="w-4 h-4 mr-2 text-blue-500" />
                  Endereço de e-mail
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
                autocomplete="current-password"
                class="block w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-400"
                placeholder="••••••••"
              />
            </div>

            <!-- Botão Submit -->
            <div>
              <button
                type="submit"
                :disabled="loading"
                class="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-sm text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <LogIn v-if="!loading" class="w-5 h-5 mr-2" />
                <Loader2 v-else class="animate-spin w-5 h-5 mr-2" />
                {{ loading ? "Entrando..." : "Entrar na Conta" }}
              </button>
            </div>
          </form>
        </div>

        <!-- Link para registro -->
        <div class="px-8 py-4 bg-gray-50 border-t border-gray-100">
          <p class="text-center text-sm text-gray-600">
            Não tem uma conta?
            <router-link
              to="/register"
              class="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Criar conta grátis →
            </router-link>
          </p>
        </div>
      </div>

      <!-- Info adicional -->
      <p class="mt-6 text-center text-xs text-gray-500">
        Sistema seguro de gestão de viagens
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
  Mail,
  Lock,
  LogIn,
  Loader2,
} from "lucide-vue-next";

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  email: "",
  password: "",
});

const loading = ref(false);
const error = ref(null);

// Traduções de mensagens de erro
const errorMessages = {
  "Invalid credentials": "Credenciais inválidas. Verifique seu e-mail e senha.",
  Unauthorized: "Não autorizado",
  "User not found": "Usuário não encontrado",
  "Network Error": "Erro de conexão. Verifique sua internet.",
};

const handleLogin = async () => {
  loading.value = true;
  error.value = null;

  try {
    await authStore.login(form.value);
    router.push("/");
  } catch (err) {
    const errorMsg =
      err.response?.data?.error || err.response?.data?.message || err.message;
    error.value =
      errorMessages[errorMsg] || errorMsg || "Falha no login. Tente novamente.";
  } finally {
    loading.value = false;
  }
};
</script>
