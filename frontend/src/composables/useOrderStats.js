import { computed } from "vue";
import { ORDER_STATUS } from "../constants";

/**
 * Composable para calcular estatísticas de pedidos
 * @param {Ref} orders - Array reativo de pedidos
 * @returns {Object} Estatísticas computadas
 */
export function useOrderStats(orders) {
  const totalOrders = computed(() => orders.value?.length || 0);

  const approvedOrders = computed(
    () =>
      orders.value?.filter((order) => order.status === ORDER_STATUS.APPROVED)
        .length || 0
  );

  const pendingOrders = computed(
    () =>
      orders.value?.filter((order) => order.status === ORDER_STATUS.REQUESTED)
        .length || 0
  );

  const cancelledOrders = computed(
    () =>
      orders.value?.filter((order) => order.status === ORDER_STATUS.CANCELLED)
        .length || 0
  );

  const approvalRate = computed(() => {
    if (totalOrders.value === 0) return 0;
    return Math.round((approvedOrders.value / totalOrders.value) * 100);
  });

  return {
    totalOrders,
    approvedOrders,
    pendingOrders,
    cancelledOrders,
    approvalRate,
  };
}
