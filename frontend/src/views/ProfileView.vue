<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto">
      <div class="mb-6">
        <h2 class="text-3xl font-bold text-gray-900">Meu Perfil</h2>
        <p class="text-gray-600 mt-2">
          Gerencie suas informações pessoais e configurações de segurança
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow p-6">
            <div class="flex flex-col items-center">
              <div
                class="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg"
              >
                {{ authStore.user?.name?.charAt(0).toUpperCase() }}
              </div>
              <h3 class="mt-4 text-xl font-semibold text-gray-900">
                {{ authStore.user?.name }}
              </h3>
              <p class="text-sm text-gray-500 mt-1">
                {{ authStore.user?.email }}
              </p>
              <div class="mt-4">
                <span
                  v-if="authStore.isAdmin"
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                >
                  <Shield class="w-4 h-4 mr-1" />
                  Administrador
                </span>
                <span
                  v-else
                  class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800"
                >
                  <User class="w-4 h-4 mr-1" />
                  Usuário
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow">
            <div class="border-b border-gray-200 px-6 py-4">
              <h3 class="text-lg font-semibold text-gray-900">
                Informações Pessoais
              </h3>
            </div>

            <form @submit.prevent="handleSubmit" class="p-6 space-y-6">
              <div class="grid grid-cols-1 gap-6">
                <div>
                  <label
                    for="name"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Nome Completo
                  </label>
                  <div class="relative">
                    <div
                      class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                    >
                      <User class="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      v-model="form.name"
                      type="text"
                      id="name"
                      required
                      class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Seu nome completo"
                    />
                  </div>
                </div>

                <div>
                  <label
                    for="email"
                    class="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email
                  </label>
                  <div class="relative">
                    <div
                      class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                    >
                      <Mail class="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      v-model="form.email"
                      type="email"
                      id="email"
                      required
                      class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
              </div>

              <div class="border-t border-gray-200 pt-6">
                <div class="flex items-center mb-4">
                  <Lock class="w-5 h-5 text-gray-400 mr-2" />
                  <h4 class="text-lg font-semibold text-gray-900">Segurança</h4>
                </div>
                <p class="text-sm text-gray-600 mb-6">
                  Altere sua senha para manter sua conta segura. Deixe os campos
                  em branco se não deseja alterar.
                </p>

                <div class="space-y-4">
                  <div>
                    <label
                      for="current_password"
                      class="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Senha Atual
                    </label>
                    <div class="relative">
                      <div
                        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                      >
                        <Key class="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        v-model="form.current_password"
                        type="password"
                        id="current_password"
                        class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Digite sua senha atual"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      for="password"
                      class="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Nova Senha
                    </label>
                    <div class="relative">
                      <div
                        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                      >
                        <Lock class="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        v-model="form.password"
                        type="password"
                        id="password"
                        class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Mínimo 6 caracteres"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      for="password_confirmation"
                      class="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Confirmar Nova Senha
                    </label>
                    <div class="relative">
                      <div
                        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
                      >
                        <Lock class="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        v-model="form.password_confirmation"
                        type="password"
                        id="password_confirmation"
                        class="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Repita a nova senha"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                class="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t border-gray-200"
              >
                <button
                  type="button"
                  @click="$router.back()"
                  class="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  :disabled="loading"
                  class="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <span v-if="!loading">Salvar Alterações</span>
                  <span v-else class="flex items-center">
                    <svg
                      class="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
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
                    Salvando...
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useToast } from "../composables/useToast";
import { getErrorMessage } from "../utils/errors";
import AppLayout from "../components/AppLayout.vue";
import { User, Mail, Lock, Key, Shield } from "lucide-vue-next";
import api from "../services/api";

const router = useRouter();
const authStore = useAuthStore();
const { success, error } = useToast();

const loading = ref(false);
const form = ref({
  name: "",
  email: "",
  current_password: "",
  password: "",
  password_confirmation: "",
});

onMounted(() => {
  form.value.name = authStore.user.name;
  form.value.email = authStore.user.email;
});

const handleSubmit = async () => {
  loading.value = true;

  try {
    const payload = {
      name: form.value.name,
      email: form.value.email,
    };

    if (form.value.password) {
      payload.current_password = form.value.current_password;
      payload.password = form.value.password;
      payload.password_confirmation = form.value.password_confirmation;
    }

    const response = await api.put("/profile", payload);

    authStore.updateUser(response.data.user);

    form.value.current_password = "";
    form.value.password = "";
    form.value.password_confirmation = "";

    success(response.data.message);
  } catch (err) {
    error(getErrorMessage(err));
  } finally {
    loading.value = false;
  }
};
</script>
