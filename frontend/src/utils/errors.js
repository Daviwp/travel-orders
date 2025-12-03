import { ERROR_MESSAGES } from "../constants";

/**
 * Extrai mensagem de erro de resposta da API
 * @param {Error} error - Erro da requisição
 * @returns {string} Mensagem de erro tratada
 */
export function getErrorMessage(error) {
  if (!error) return ERROR_MESSAGES.GENERIC_ERROR;

  // Erro de rede
  if (!error.response) {
    return ERROR_MESSAGES.NETWORK_ERROR;
  }

  const { status, data } = error.response;

  // Erro 401/403
  if (status === 401 || status === 403) {
    return ERROR_MESSAGES.UNAUTHORIZED;
  }

  // Erro 404
  if (status === 404) {
    return ERROR_MESSAGES.NOT_FOUND;
  }

  // Erro 422 (validação)
  if (status === 422) {
    if (data.errors) {
      // Laravel validation errors
      const firstError = Object.values(data.errors)[0];
      return Array.isArray(firstError) ? firstError[0] : firstError;
    }
    return data.message || ERROR_MESSAGES.VALIDATION_ERROR;
  }

  // Mensagem do servidor
  if (data.message) return data.message;
  if (data.error) return data.error;

  // Fallback
  return ERROR_MESSAGES.GENERIC_ERROR;
}

/**
 * Traduz mensagens de erro do backend
 * @param {string} errorKey - Chave do erro
 * @returns {string} Mensagem traduzida
 */
export function translateError(errorKey) {
  const translations = {
    Unauthorized: "Você não tem permissão para realizar esta ação.",
    Unauthenticated: "Sessão expirada. Faça login novamente.",
    "Not Found": "Recurso não encontrado.",
    "Validation Error": "Por favor, verifique os dados informados.",
    "Cannot cancel an approved order":
      "Não é possível cancelar um pedido já aprovado.",
    "Only administrators can update order status":
      "Apenas administradores podem atualizar o status.",
  };

  return translations[errorKey] || errorKey;
}
