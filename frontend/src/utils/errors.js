/**
 * Extrai mensagem de erro de resposta da API
 * @param {Error} error - Erro da requisição
 * @returns {string} Mensagem de erro da API
 */
export function getErrorMessage(error) {
  if (!error) return "Ocorreu um erro inesperado";

  // Erro de rede (sem resposta do servidor)
  if (!error.response) {
    return "Erro de conexão com o servidor";
  }

  const { data } = error.response;

  // Erro 422 - Validação (prioridade: pega primeiro erro)
  if (data.errors) {
    const firstError = Object.values(data.errors)[0];
    return Array.isArray(firstError) ? firstError[0] : firstError;
  }

  // Mensagem direta da API
  if (data.message) return data.message;
  if (data.error) return data.error;

  // Fallback genérico
  return "Erro ao processar solicitação";
}
