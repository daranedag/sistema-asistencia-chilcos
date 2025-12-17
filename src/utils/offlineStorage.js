/**
 * Gestión de almacenamiento offline para marcaciones
 * Almacena marcaciones cuando no hay conexión y las sincroniza automáticamente
 */

const STORAGE_KEY = 'marcaciones_pendientes';

/**
 * Guarda una marcación pendiente de sincronización
 * @param {object} marcacion - Datos de la marcación
 * @returns {boolean} true si se guardó correctamente
 */
export const guardarMarcacionPendiente = (marcacion) => {
  try {
    const pendientes = obtenerMarcacionesPendientes();
    
    const marcacionConEstado = {
      ...marcacion,
      id_local: `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp_creacion: new Date().toISOString(),
      intentos_sincronizacion: 0
    };
    
    pendientes.push(marcacionConEstado);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pendientes));
    
    return true;
  } catch (error) {
    console.error('Error al guardar marcación pendiente:', error);
    return false;
  }
};

/**
 * Obtiene todas las marcaciones pendientes de sincronización
 * @returns {Array} Array de marcaciones pendientes
 */
export const obtenerMarcacionesPendientes = () => {
  try {
    const pendientes = localStorage.getItem(STORAGE_KEY);
    return pendientes ? JSON.parse(pendientes) : [];
  } catch (error) {
    console.error('Error al obtener marcaciones pendientes:', error);
    return [];
  }
};

/**
 * Elimina una marcación ya sincronizada
 * @param {string} idLocal - ID local de la marcación
 * @returns {boolean} true si se eliminó correctamente
 */
export const eliminarMarcacionPendiente = (idLocal) => {
  try {
    const pendientes = obtenerMarcacionesPendientes();
    const filtradas = pendientes.filter(m => m.id_local !== idLocal);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtradas));
    return true;
  } catch (error) {
    console.error('Error al eliminar marcación pendiente:', error);
    return false;
  }
};

/**
 * Incrementa el contador de intentos de sincronización
 * @param {string} idLocal - ID local de la marcación
 */
export const incrementarIntentosSincronizacion = (idLocal) => {
  try {
    const pendientes = obtenerMarcacionesPendientes();
    const actualizado = pendientes.map(m => {
      if (m.id_local === idLocal) {
        return {
          ...m,
          intentos_sincronizacion: (m.intentos_sincronizacion || 0) + 1,
          ultimo_intento: new Date().toISOString()
        };
      }
      return m;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(actualizado));
  } catch (error) {
    console.error('Error al incrementar intentos:', error);
  }
};

/**
 * Verifica si hay marcaciones pendientes
 * @returns {boolean} true si hay pendientes
 */
export const hayMarcacionesPendientes = () => {
  return obtenerMarcacionesPendientes().length > 0;
};

/**
 * Limpia todas las marcaciones pendientes (usar con precaución)
 */
export const limpiarMarcacionesPendientes = () => {
  localStorage.removeItem(STORAGE_KEY);
};
