import {
  ORDER_STATUS,
  ORDER_STATUS_LABELS,
  STATUS_CLASSES,
} from "../constants";

/**
 * Obtém a classe CSS para o status
 * @param {string} status - Status do pedido
 * @returns {string} Classe CSS
 */
export function getStatusClass(status) {
  return STATUS_CLASSES[status] || "bg-gray-100 text-gray-800 border-gray-200";
}

/**
 * Obtém o label traduzido do status
 * @param {string} status - Status do pedido
 * @returns {string} Label do status
 */
export function getStatusLabel(status) {
  return ORDER_STATUS_LABELS[status] || status;
}

/**
 * Verifica se o pedido pode ser cancelado
 * @param {string} status - Status do pedido
 * @returns {boolean} True se pode ser cancelado
 */
export function canBeCancelled(status) {
  return status === ORDER_STATUS.REQUESTED;
}

/**
 * Verifica se o pedido pode ser editado
 * @param {string} status - Status do pedido
 * @returns {boolean} True se pode ser editado
 */
export function canBeEdited(status) {
  return status === ORDER_STATUS.REQUESTED;
}

/**
 * Obtém as opções de status disponíveis
 * @returns {Array} Array de opções de status
 */
export function getStatusOptions() {
  return [
    { value: "", label: "Todos os status" },
    {
      value: ORDER_STATUS.REQUESTED,
      label: ORDER_STATUS_LABELS[ORDER_STATUS.REQUESTED],
    },
    {
      value: ORDER_STATUS.APPROVED,
      label: ORDER_STATUS_LABELS[ORDER_STATUS.APPROVED],
    },
    {
      value: ORDER_STATUS.CANCELLED,
      label: ORDER_STATUS_LABELS[ORDER_STATUS.CANCELLED],
    },
  ];
}
