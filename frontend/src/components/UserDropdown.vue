<template>
  <div class="relative">
    <button
      @click="toggleDropdown"
      class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
    >
      {{ authStore.user?.name?.charAt(0).toUpperCase() }}
    </button>

    <div
      v-if="showDropdown"
      class="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
    >
      <div class="px-4 py-3 border-b border-gray-200">
        <div class="flex items-center space-x-3">
          <div
            class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-sm"
          >
            {{ authStore.user?.name?.charAt(0).toUpperCase() }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-900 truncate">
              {{ authStore.user?.name }}
            </p>
            <p class="text-xs text-gray-500 truncate">
              {{ authStore.user?.email }}
            </p>
          </div>
        </div>
        <div v-if="authStore.isAdmin" class="mt-2">
          <span
            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
          >
            <Shield class="w-3 h-3 mr-1" />
            Administrador
          </span>
        </div>
      </div>

      <div class="py-2">
        <button
          @click="goToProfile"
          class="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <User class="w-4 h-4 mr-3" />
          <span class="font-medium">Meu Perfil</span>
        </button>
        <button
          @click="handleLogout"
          class="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut class="w-4 h-4 mr-3" />
          <span class="font-medium">Sair do sistema</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { LogOut, Shield, User } from "lucide-vue-next";

const router = useRouter();
const authStore = useAuthStore();
const showDropdown = ref(false);

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
};

const goToProfile = () => {
  showDropdown.value = false;
  router.push("/profile");
};

const handleLogout = async () => {
  await authStore.logout();
  router.push("/login");
};

onMounted(() => {
  const handleClickOutside = (event) => {
    if (!event.target.closest(".relative")) {
      showDropdown.value = false;
    }
  };
  document.addEventListener("click", handleClickOutside);
});
</script>
