import { ref } from "vue";

const toasts = ref([]);
let toastId = 0;

export function useToast() {
  const showToast = ({
    type = "success",
    title,
    message = "",
    duration = 4000,
  }) => {
    const id = toastId++;
    const toast = {
      id,
      type,
      title,
      message,
      duration,
      show: true,
    };

    toasts.value.push(toast);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }

    return id;
  };

  const removeToast = (id) => {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index > -1) {
      toasts.value[index].show = false;
      setTimeout(() => {
        toasts.value.splice(index, 1);
      }, 300);
    }
  };

  const success = (message) => {
    if (!message) return;
    return showToast({ type: "success", title: "", message });
  };

  const error = (message) => {
    if (!message) return;
    return showToast({ type: "error", title: "", message });
  };

  const warning = (title, message = "") => {
    return showToast({ type: "warning", title, message });
  };

  const info = (title, message = "") => {
    return showToast({ type: "info", title, message });
  };

  return {
    toasts,
    showToast,
    removeToast,
    success,
    error,
    warning,
    info,
  };
}
