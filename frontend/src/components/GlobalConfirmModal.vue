<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <div
      class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0"
    >
      <!-- Overlay -->
      <div
        class="fixed inset-0 bg-black bg-opacity-60 transition-opacity"
        @click="handleCancel"
      ></div>

      <!-- Centralizador -->
      <span
        class="hidden sm:inline-block sm:align-middle sm:h-screen"
        aria-hidden="true"
        >&#8203;</span
      >

      <!-- Modal -->
      <div
        class="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6"
      >
        <div class="sm:flex sm:items-start">
          <!-- Ícone -->
          <div
            :class="[
              'mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full sm:mx-0 sm:h-10 sm:w-10',
              typeClasses.background,
            ]"
          >
            <component
              :is="iconComponent"
              :class="['h-6 w-6', typeClasses.icon]"
            />
          </div>

          <!-- Conteúdo -->
          <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left flex-1">
            <h3
              class="text-lg leading-6 font-semibold text-gray-900"
              id="modal-title"
            >
              {{ config.title }}
            </h3>
            <div class="mt-2">
              <p class="text-sm text-gray-500">
                {{ config.message }}
              </p>
            </div>
          </div>
        </div>

        <!-- Botões -->
        <div class="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
          <button
            type="button"
            @click="handleConfirm"
            :disabled="config.loading"
            :class="[
              'w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm transition-colors',
              typeClasses.button,
              config.loading ? 'opacity-50 cursor-not-allowed' : '',
            ]"
          >
            <span v-if="!config.loading">{{ config.confirmText }}</span>
            <span v-else class="flex items-center">
              <svg
                class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
              Processando...
            </span>
          </button>
          <button
            type="button"
            @click="handleCancel"
            :disabled="config.loading"
            class="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:w-auto sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ config.cancelText }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { AlertCircle, Trash2, AlertTriangle, Info } from "lucide-vue-next";
import { useConfirm } from "../composables/useConfirm";

const { isOpen, config, confirm, cancel } = useConfirm();

const typeClasses = computed(() => {
  const classes = {
    danger: {
      background: "bg-red-100",
      icon: "text-red-600",
      button: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
    },
    warning: {
      background: "bg-yellow-100",
      icon: "text-yellow-600",
      button: "bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500",
    },
    info: {
      background: "bg-blue-100",
      icon: "text-blue-600",
      button: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
    },
  };
  return classes[config.value.type];
});

const iconComponent = computed(() => {
  const icons = {
    danger: Trash2,
    warning: AlertTriangle,
    info: Info,
  };
  return icons[config.value.type];
});

const handleConfirm = () => {
  if (!config.value.loading) {
    confirm();
  }
};

const handleCancel = () => {
  if (!config.value.loading) {
    cancel();
  }
};
</script>
