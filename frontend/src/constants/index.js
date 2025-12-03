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

// Mensagens de erro
export const ERROR_MESSAGES = {
  UNAUTHORIZED: "Você não tem permissão para realizar esta ação.",
  NOT_FOUND: "Recurso não encontrado.",
  VALIDATION_ERROR: "Por favor, verifique os dados informados.",
  NETWORK_ERROR: "Erro de conexão. Verifique sua internet.",
  GENERIC_ERROR: "Ocorreu um erro. Tente novamente.",
};

// Mensagens de sucesso
export const SUCCESS_MESSAGES = {
  ORDER_CREATED: "Seu pedido de viagem foi solicitado com sucesso!",
  ORDER_UPDATED: "Pedido atualizado com sucesso.",
  ORDER_DELETED: "O pedido de viagem foi excluído com sucesso.",
  STATUS_UPDATED: "O status do pedido foi atualizado com sucesso.",
};
