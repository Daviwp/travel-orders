/**
 * Formata data no formato brasileiro (dd/mm/yyyy)
 * @param {string|Date} date - Data a ser formatada
 * @returns {string} Data formatada
 */
export function formatDate(date) {
  if (!date) return "";

  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Formata data e hora no formato brasileiro
 * @param {string|Date} date - Data a ser formatada
 * @returns {string} Data e hora formatada
 */
export function formatDateTime(date) {
  if (!date) return "";

  const d = new Date(date);
  const formattedDate = formatDate(date);
  const hours = String(d.getHours()).padStart(2, "0");
  const minutes = String(d.getMinutes()).padStart(2, "0");

  return `${formattedDate} às ${hours}:${minutes}`;
}

/**
 * Formata data relativa (ex: "2h atrás")
 * @param {string|Date} date - Data a ser formatada
 * @returns {string} Data relativa
 */
export function formatRelativeTime(date) {
  if (!date) return "";

  const d = new Date(date);
  const now = new Date();
  const diffInSeconds = Math.floor((now - d) / 1000);

  if (diffInSeconds < 60) return "Agora";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m atrás`;
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)}h atrás`;
  if (diffInSeconds < 604800)
    return `${Math.floor(diffInSeconds / 86400)}d atrás`;

  return formatDate(date);
}

/**
 * Obtém a data de hoje no formato YYYY-MM-DD
 * @returns {string} Data de hoje
 */
export function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
