// Status de pedidos
export const ORDER_STATUS = {
  REQUESTED: "solicitado",
  APPROVED: "aprovado",
  CANCELLED: "cancelado",
};

// Labels de status
export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.REQUESTED]: "Solicitado",
  [ORDER_STATUS.APPROVED]: "Aprovado",
  [ORDER_STATUS.CANCELLED]: "Cancelado",
};

// Classes de estilo por status
export const STATUS_CLASSES = {
  [ORDER_STATUS.REQUESTED]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [ORDER_STATUS.APPROVED]: "bg-green-100 text-green-800 border-green-200",
  [ORDER_STATUS.CANCELLED]: "bg-red-100 text-red-800 border-red-200",
};
