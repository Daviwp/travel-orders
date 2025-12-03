<template>
  <Transition name="toast">
    <div
      v-if="show"
      :class="[
        'fixed top-4 right-4 z-[60] max-w-md w-full shadow-lg rounded-lg pointer-events-auto overflow-hidden',
        typeClasses.background,
        typeClasses.border,
      ]"
    >
      <div class="p-4">
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <component
              :is="iconComponent"
              :class="['h-6 w-6', typeClasses.icon]"
            />
          </div>
          <div class="ml-3 w-0 flex-1 pt-0.5">
            <p :class="['text-sm font-semibold', typeClasses.title]">
              {{ title }}
            </p>
            <p v-if="message" :class="['mt-1 text-sm', typeClasses.text]">
              {{ message }}
            </p>
          </div>
          <div class="ml-4 flex-shrink-0 flex">
            <button
              @click="close"
              :class="[
                'rounded-md inline-flex focus:outline-none focus:ring-2 focus:ring-offset-2',
                typeClasses.closeButton,
              ]"
            >
              <span class="sr-only">Fechar</span>
              <X class="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import {
  CheckCircle2,
  AlertCircle,
  Info,
  AlertTriangle,
  X,
} from "lucide-vue-next";

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "success", // success, error, warning, info
    validator: (value) =>
      ["success", "error", "warning", "info"].includes(value),
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    default: "",
  },
  duration: {
    type: Number,
    default: 4000,
  },
});

const emit = defineEmits(["close"]);

let timeout = null;

watch(
  () => props.show,
  (newValue) => {
    if (newValue && props.duration > 0) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        close();
      }, props.duration);
    }
  }
);

const close = () => {
  clearTimeout(timeout);
  emit("close");
};

const typeClasses = computed(() => {
  const classes = {
    success: {
      background: "bg-green-50",
      border: "border border-green-200",
      icon: "text-green-500",
      title: "text-green-900",
      text: "text-green-700",
      closeButton: "text-green-500 hover:text-green-600 focus:ring-green-500",
    },
    error: {
      background: "bg-red-50",
      border: "border border-red-200",
      icon: "text-red-500",
      title: "text-red-900",
      text: "text-red-700",
      closeButton: "text-red-500 hover:text-red-600 focus:ring-red-500",
    },
    warning: {
      background: "bg-yellow-50",
      border: "border border-yellow-200",
      icon: "text-yellow-500",
      title: "text-yellow-900",
      text: "text-yellow-700",
      closeButton:
        "text-yellow-500 hover:text-yellow-600 focus:ring-yellow-500",
    },
    info: {
      background: "bg-blue-50",
      border: "border border-blue-200",
      icon: "text-blue-500",
      title: "text-blue-900",
      text: "text-blue-700",
      closeButton: "text-blue-500 hover:text-blue-600 focus:ring-blue-500",
    },
  };
  return classes[props.type];
});

const iconComponent = computed(() => {
  const icons = {
    success: CheckCircle2,
    error: AlertCircle,
    warning: AlertTriangle,
    info: Info,
  };
  return icons[props.type];
});
</script>

<style scoped>
.toast-enter-active {
  transition: all 0.3s ease-out;
}

.toast-leave-active {
  transition: all 0.2s ease-in;
}

.toast-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.toast-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
