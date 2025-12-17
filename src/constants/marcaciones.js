/**
 * Tipos de marcación según requisitos DT
 * Cada marcación debe registrar tipo, fecha, hora y generar hash
 */

export const TIPOS_MARCACION = {
  ENTRADA: 'entrada',
  SALIDA: 'salida',
  INICIO_DESCANSO: 'inicio_descanso',
  FIN_DESCANSO: 'fin_descanso'
};

export const TIPOS_MARCACION_LABELS = {
  [TIPOS_MARCACION.ENTRADA]: 'Entrada',
  [TIPOS_MARCACION.SALIDA]: 'Salida',
  [TIPOS_MARCACION.INICIO_DESCANSO]: 'Inicio Descanso',
  [TIPOS_MARCACION.FIN_DESCANSO]: 'Fin Descanso'
};

// Estados de sincronización para marcaciones offline
export const ESTADO_SINCRONIZACION = {
  SINCRONIZADO: 'sincronizado',
  PENDIENTE: 'pendiente',
  ERROR: 'error'
};
