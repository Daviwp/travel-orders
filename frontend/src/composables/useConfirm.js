import { ref } from "vue";

const isOpen = ref(false);
const config = ref({
  type: "danger",
  title: "Confirmar ação",
  message: "Tem certeza que deseja realizar esta ação?",
  confirmText: "Confirmar",
  cancelText: "Cancelar",
  loading: false,
});

let resolvePromise = null;
let rejectPromise = null;

export function useConfirm() {
  const showConfirm = ({
    type = "danger",
    title = "Confirmar ação",
    message = "Tem certeza que deseja realizar esta ação?",
    confirmText = "Confirmar",
    cancelText = "Cancelar",
  }) => {
    config.value = {
      type,
      title,
      message,
      confirmText,
      cancelText,
      loading: false,
    };
    isOpen.value = true;

    return new Promise((resolve, reject) => {
      resolvePromise = resolve;
      rejectPromise = reject;
    });
  };

  const confirm = () => {
    isOpen.value = false;
    if (resolvePromise) {
      resolvePromise(true);
      resolvePromise = null;
      rejectPromise = null;
    }
  };

  const cancel = () => {
    isOpen.value = false;
    if (rejectPromise) {
      rejectPromise(false);
      resolvePromise = null;
      rejectPromise = null;
    }
  };

  const setLoading = (value) => {
    config.value.loading = value;
  };

  return {
    isOpen,
    config,
    showConfirm,
    confirm,
    cancel,
    setLoading,
  };
}
