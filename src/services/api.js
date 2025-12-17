/**
 * Servicio API para comunicación con el backend
 * Centraliza todas las llamadas HTTP al servidor Node.js en Render
 */

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Crear instancia de axios con configuración base
const apiClient = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token de autenticación
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de respuesta
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expirado o inválido
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

const apiService = {
  // ========== AUTENTICACIÓN ==========
  
  /**
   * Inicia sesión de usuario
   * @param {string} rut - RUT del usuario
   * @param {string} password - Contraseña
   * @returns {Promise} Datos del usuario y token
   */
  login: async (rut, password) => {
    const response = await apiClient.post('/auth/login', { rut, password });
    return response.data;
  },

  /**
   * Registra un nuevo trabajador (enrolamiento)
   * @param {object} datos - Datos del trabajador
   * @returns {Promise} Datos del trabajador creado
   */
  registrarTrabajador: async (datos) => {
    const response = await apiClient.post('/auth/register', datos);
    return response.data;
  },

  /**
   * Cierra sesión
   */
  logout: async () => {
    const response = await apiClient.post('/auth/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return response.data;
  },

  /**
   * Cambia la contraseña del usuario
   * @param {string} passwordActual - Contraseña actual
   * @param {string} passwordNueva - Nueva contraseña
   * @returns {Promise}
   */
  cambiarPassword: async (passwordActual, passwordNueva) => {
    const response = await apiClient.put('/auth/change-password', {
      password_actual: passwordActual,
      password_nueva: passwordNueva,
    });
    return response.data;
  },

  // ========== MARCACIONES ==========

  /**
   * Registra una nueva marcación
   * @param {object} marcacion - Datos de la marcación
   * @returns {Promise} Marcación creada con hash
   */
  registrarMarcacion: async (marcacion) => {
    const response = await apiClient.post('/marcaciones', marcacion);
    return response.data;
  },

  /**
   * Obtiene marcaciones del trabajador actual
   * @param {object} filtros - Filtros opcionales (fecha_inicio, fecha_fin)
   * @returns {Promise} Array de marcaciones
   */
  obtenerMisMarcaciones: async (filtros = {}) => {
    const response = await apiClient.get('/marcaciones/mis-marcaciones', {
      params: filtros,
    });
    return response.data;
  },

  /**
   * Verifica la integridad de una marcación usando su hash
   * @param {string} hash - Hash de la marcación
   * @returns {Promise} Resultado de la verificación
   */
  verificarMarcacion: async (hash) => {
    const response = await apiClient.post('/marcaciones/verificar', { hash });
    return response.data;
  },

  /**
   * Obtiene la última marcación del trabajador
   * @returns {Promise} Última marcación o null
   */
  obtenerUltimaMarcacion: async () => {
    const response = await apiClient.get('/marcaciones/ultima');
    return response.data;
  },

  // ========== EMPLEADOR ==========

  /**
   * Obtiene todas las marcaciones de los trabajadores (empleador)
   * @param {object} filtros - Filtros opcionales
   * @returns {Promise} Array de marcaciones
   */
  obtenerMarcacionesEmpleador: async (filtros = {}) => {
    const response = await apiClient.get('/empleador/marcaciones', {
      params: filtros,
    });
    return response.data;
  },

  /**
   * Obtiene lista de trabajadores del empleador
   * @returns {Promise} Array de trabajadores
   */
  obtenerTrabajadores: async () => {
    const response = await apiClient.get('/empleador/trabajadores');
    return response.data;
  },

  /**
   * Crea un nuevo trabajador
   * @param {object} trabajador - Datos del trabajador
   * @returns {Promise} Trabajador creado
   */
  crearTrabajador: async (trabajador) => {
    const response = await apiClient.post('/empleador/trabajadores', trabajador);
    return response.data;
  },

  /**
   * Actualiza datos de un trabajador
   * @param {number} id - ID del trabajador
   * @param {object} datos - Datos a actualizar
   * @returns {Promise}
   */
  actualizarTrabajador: async (id, datos) => {
    const response = await apiClient.put(`/empleador/trabajadores/${id}`, datos);
    return response.data;
  },

  /**
   * Desactiva un trabajador
   * @param {number} id - ID del trabajador
   * @returns {Promise}
   */
  desactivarTrabajador: async (id) => {
    const response = await apiClient.delete(`/empleador/trabajadores/${id}`);
    return response.data;
  },

  /**
   * Obtiene estadísticas del empleador
   * @returns {Promise} Estadísticas
   */
  obtenerEstadisticas: async () => {
    const response = await apiClient.get('/empleador/estadisticas');
    return response.data;
  },

  // ========== ESTABLECIMIENTOS ==========

  /**
   * Obtiene lista de establecimientos
   * @returns {Promise} Array de establecimientos
   */
  obtenerEstablecimientos: async () => {
    const response = await apiClient.get('/establecimientos');
    return response.data;
  },

  /**
   * Crea un nuevo establecimiento
   * @param {object} establecimiento - Datos del establecimiento
   * @returns {Promise} Establecimiento creado
   */
  crearEstablecimiento: async (establecimiento) => {
    const response = await apiClient.post('/establecimientos', establecimiento);
    return response.data;
  },

  // ========== FISCALIZADOR DT ==========

  /**
   * Obtiene marcaciones para fiscalización
   * @param {object} filtros - Filtros requeridos
   * @returns {Promise} Array de marcaciones
   */
  obtenerMarcacionesFiscalizacion: async (filtros) => {
    const response = await apiClient.get('/fiscalizacion/marcaciones', {
      params: filtros,
    });
    return response.data;
  },

  /**
   * Obtiene historial completo de un trabajador
   * @param {string} rut - RUT del trabajador
   * @returns {Promise} Historial completo
   */
  obtenerHistorialTrabajador: async (rut) => {
    const response = await apiClient.get(`/fiscalizacion/trabajador/${rut}`);
    return response.data;
  },
};

export default apiService;
