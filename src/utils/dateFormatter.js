/**
 * Utilidades para formateo de fechas y horas
 * Formato DT: dd/mm/aa para fecha, hh:mm:ss para hora
 */

/**
 * Formatea fecha en formato dd/mm/aa
 * @param {Date|string} fecha - Fecha a formatear
 * @returns {string} Fecha formateada
 */
export const formatearFecha = (fecha) => {
  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
  
  const dia = String(date.getDate()).padStart(2, '0');
  const mes = String(date.getMonth() + 1).padStart(2, '0');
  const anio = String(date.getFullYear()).slice(-2);
  
  return `${dia}/${mes}/${anio}`;
};

/**
 * Formatea fecha completa (dd/mm/aaaa)
 * @param {Date|string} fecha - Fecha a formatear
 * @returns {string} Fecha formateada completa
 */
export const formatearFechaCompleta = (fecha) => {
  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
  
  const dia = String(date.getDate()).padStart(2, '0');
  const mes = String(date.getMonth() + 1).padStart(2, '0');
  const anio = date.getFullYear();
  
  return `${dia}/${mes}/${anio}`;
};

/**
 * Formatea hora en formato hh:mm:ss
 * @param {Date|string} fecha - Fecha/hora a formatear
 * @returns {string} Hora formateada
 */
export const formatearHora = (fecha) => {
  const date = typeof fecha === 'string' ? new Date(fecha) : fecha;
  
  const horas = String(date.getHours()).padStart(2, '0');
  const minutos = String(date.getMinutes()).padStart(2, '0');
  const segundos = String(date.getSeconds()).padStart(2, '0');
  
  return `${horas}:${minutos}:${segundos}`;
};

/**
 * Formatea fecha y hora completa para comprobantes
 * @param {Date|string} fecha - Fecha/hora a formatear
 * @returns {object} Objeto con fecha y hora separadas
 */
export const formatearFechaHoraDT = (fecha) => {
  return {
    fecha: formatearFecha(fecha),
    hora: formatearHora(fecha)
  };
};

/**
 * Obtiene timestamp actual para marcaciones
 * @returns {string} ISO timestamp
 */
export const obtenerTimestamp = () => {
  return new Date().toISOString();
};
