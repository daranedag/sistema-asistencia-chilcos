/**
 * Validador y formateador de RUT chileno
 * Implementa algoritmo módulo 11 según normativa chilena
 */

/**
 * Limpia el RUT de puntos y guiones
 * @param {string} rut - RUT a limpiar
 * @returns {string} RUT limpio
 */
export const limpiarRut = (rut) => {
  return rut.replace(/[.-]/g, '').toUpperCase();
};

/**
 * Calcula el dígito verificador de un RUT
 * @param {string} rutSinDv - RUT sin dígito verificador
 * @returns {string} Dígito verificador (0-9 o K)
 */
export const calcularDv = (rutSinDv) => {
  let suma = 0;
  let multiplicador = 2;

  // Recorre el RUT de derecha a izquierda
  for (let i = rutSinDv.length - 1; i >= 0; i--) {
    suma += parseInt(rutSinDv[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = suma % 11;
  const dv = 11 - resto;

  if (dv === 11) return '0';
  if (dv === 10) return 'K';
  return dv.toString();
};

/**
 * Valida si un RUT es válido
 * @param {string} rut - RUT completo con o sin formato
 * @returns {boolean} true si el RUT es válido
 */
export const validarRut = (rut) => {
  if (!rut || typeof rut !== 'string') return false;

  const rutLimpio = limpiarRut(rut);
  
  // Debe tener al menos 2 caracteres (1 número + dv)
  if (rutLimpio.length < 2) return false;

  // Separa el número del dígito verificador
  const rutNumero = rutLimpio.slice(0, -1);
  const dvIngresado = rutLimpio.slice(-1);

  // Valida que la parte numérica sea un número válido
  if (!/^\d+$/.test(rutNumero)) return false;

  // Calcula y compara el dígito verificador
  const dvCalculado = calcularDv(rutNumero);
  
  return dvIngresado === dvCalculado;
};

/**
 * Formatea un RUT con puntos y guión
 * @param {string} rut - RUT sin formato
 * @returns {string} RUT formateado (ej: 12.345.678-9)
 */
export const formatearRut = (rut) => {
  if (!rut) return '';

  const rutLimpio = limpiarRut(rut);
  
  if (rutLimpio.length < 2) return rutLimpio;

  const rutNumero = rutLimpio.slice(0, -1);
  const dv = rutLimpio.slice(-1);

  // Formatea con puntos de miles
  const rutFormateado = rutNumero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return `${rutFormateado}-${dv}`;
};

/**
 * Formatea RUT mientras el usuario escribe
 * @param {string} valor - Valor actual del input
 * @returns {string} RUT parcialmente formateado
 */
export const formatearRutInput = (valor) => {
  // Elimina todo excepto números y K
  let limpio = valor.replace(/[^0-9kK]/g, '');
  
  if (limpio.length === 0) return '';
  
  // Limita a 9 caracteres (8 números + 1 dv)
  if (limpio.length > 9) {
    limpio = limpio.slice(0, 9);
  }

  // Si tiene más de 1 carácter, separa el dv
  if (limpio.length > 1) {
    const numero = limpio.slice(0, -1);
    const dv = limpio.slice(-1);
    
    // Formatea con puntos
    const numeroFormateado = numero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    return `${numeroFormateado}-${dv}`;
  }

  return limpio;
};
