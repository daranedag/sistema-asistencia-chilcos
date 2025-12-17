/**
 * Página principal de marcaciones del trabajador
 * Interface móvil-first para registro de entrada/salida/descanso
 */

import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import apiService from '../../services/api';
import { TIPOS_MARCACION, TIPOS_MARCACION_LABELS } from '../../constants/marcaciones';
import { formatearFechaHoraDT } from '../../utils/dateFormatter';
import { 
  guardarMarcacionPendiente, 
  obtenerMarcacionesPendientes,
  eliminarMarcacionPendiente 
} from '../../utils/offlineStorage';
import ComprobanteMarcacion from '../../components/ComprobanteMarcacion';

const Marcaciones = () => {
  const { user, logout } = useAuth();
  const [ultimaMarcacion, setUltimaMarcacion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mostrarComprobante, setMostrarComprobante] = useState(false);
  const [marcacionActual, setMarcacionActual] = useState(null);
  const [error, setError] = useState('');
  const [pendientesSincronizar, setPendientesSincronizar] = useState(0);

  useEffect(() => {
    cargarUltimaMarcacion();
    verificarPendientes();
  }, []);

  const cargarUltimaMarcacion = async () => {
    try {
      const data = await apiService.obtenerUltimaMarcacion();
      setUltimaMarcacion(data);
    } catch (error) {
      console.error('Error al cargar última marcación:', error);
    }
  };

  const verificarPendientes = () => {
    const pendientes = obtenerMarcacionesPendientes();
    setPendientesSincronizar(pendientes.length);
  };

  const sincronizarPendientes = async () => {
    const pendientes = obtenerMarcacionesPendientes();
    
    for (const marcacion of pendientes) {
      try {
        await apiService.registrarMarcacion(marcacion);
        eliminarMarcacionPendiente(marcacion.id_local);
      } catch (error) {
        console.error('Error al sincronizar marcación:', error);
      }
    }
    
    verificarPendientes();
    cargarUltimaMarcacion();
  };

  const determinarSiguienteTipo = () => {
    if (!ultimaMarcacion) return TIPOS_MARCACION.ENTRADA;
    
    const tipo = ultimaMarcacion.tipo_marcacion;
    
    if (tipo === TIPOS_MARCACION.ENTRADA) {
      return TIPOS_MARCACION.INICIO_DESCANSO;
    } else if (tipo === TIPOS_MARCACION.INICIO_DESCANSO) {
      return TIPOS_MARCACION.FIN_DESCANSO;
    } else if (tipo === TIPOS_MARCACION.FIN_DESCANSO) {
      return TIPOS_MARCACION.SALIDA;
    } else {
      return TIPOS_MARCACION.ENTRADA;
    }
  };

  const registrarMarcacion = async (tipo) => {
    setError('');
    setLoading(true);

    try {
      const marcacion = {
        tipo_marcacion: tipo,
        timestamp: new Date().toISOString(),
      };

      const resultado = await apiService.registrarMarcacion(marcacion);
      
      setMarcacionActual(resultado);
      setUltimaMarcacion(resultado);
      setMostrarComprobante(true);
      
      // Sincronizar pendientes si hay conexión
      if (pendientesSincronizar > 0) {
        await sincronizarPendientes();
      }
      
    } catch (error) {
      console.error('Error al registrar marcación:', error);
      
      // Si no hay conexión, guardar localmente
      if (!navigator.onLine || error.message.includes('Network Error')) {
        const marcacionLocal = {
          tipo_marcacion: tipo,
          timestamp: new Date().toISOString(),
        };
        
        guardarMarcacionPendiente(marcacionLocal);
        verificarPendientes();
        
        setError('Sin conexión. La marcación se guardó localmente y se sincronizará automáticamente.');
      } else {
        setError(error.response?.data?.message || 'Error al registrar marcación');
      }
    } finally {
      setLoading(false);
    }
  };

  const siguienteTipo = determinarSiguienteTipo();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Sistema de Asistencia</h1>
              <p className="text-sm text-primary-100">
                {user?.nombres} {user?.apellido_paterno}
              </p>
            </div>
            <button
              onClick={logout}
              className="text-sm bg-primary-700 hover:bg-primary-800 px-4 py-2 rounded-md"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alertas */}
        {error && (
          <div className={`mb-6 rounded-md p-4 ${
            error.includes('Sin conexión') ? 'bg-yellow-50' : 'bg-red-50'
          }`}>
            <div className={`text-sm ${
              error.includes('Sin conexión') ? 'text-yellow-800' : 'text-red-800'
            }`}>
              {error}
            </div>
          </div>
        )}

        {pendientesSincronizar > 0 && (
          <div className="mb-6 rounded-md bg-blue-50 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-blue-800">
                {pendientesSincronizar} marcación(es) pendiente(s) de sincronizar
              </div>
              <button
                onClick={sincronizarPendientes}
                disabled={!navigator.onLine}
                className="text-sm font-medium text-blue-600 hover:text-blue-500 disabled:opacity-50"
              >
                Sincronizar ahora
              </button>
            </div>
          </div>
        )}

        {/* Última marcación */}
        {ultimaMarcacion && (
          <div className="mb-6 bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Última Marcación
            </h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Tipo:</span>
                <span className="text-sm font-medium text-gray-900">
                  {TIPOS_MARCACION_LABELS[ultimaMarcacion.tipo_marcacion]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Fecha:</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatearFechaHoraDT(ultimaMarcacion.timestamp).fecha}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Hora:</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatearFechaHoraDT(ultimaMarcacion.timestamp).hora}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Botones de marcación */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Registrar Marcación
          </h2>

          <div className="space-y-4">
            {/* Botón principal (siguiente en secuencia) */}
            <button
              onClick={() => registrarMarcacion(siguienteTipo)}
              disabled={loading}
              className="w-full flex justify-center items-center py-6 px-4 border border-transparent text-xl font-bold rounded-lg text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? (
                'Registrando...'
              ) : (
                <>
                  <span className="text-3xl mr-3">📍</span>
                  {TIPOS_MARCACION_LABELS[siguienteTipo]}
                </>
              )}
            </button>

            {/* Botones secundarios */}
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(TIPOS_MARCACION).map(([key, tipo]) => {
                if (tipo === siguienteTipo) return null;
                
                return (
                  <button
                    key={tipo}
                    onClick={() => registrarMarcacion(tipo)}
                    disabled={loading}
                    className="flex flex-col justify-center items-center py-4 px-4 border-2 border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {TIPOS_MARCACION_LABELS[tipo]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Información */}
          <div className="mt-6 border-t border-gray-200 pt-4">
            <p className="text-xs text-gray-500 text-center">
              Tu marcación se registrará con fecha, hora y generará un comprobante con código hash verificable. El comprobante se enviará automáticamente a tu email.
            </p>
          </div>
        </div>

        {/* Acceso rápido */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            onClick={() => window.location.href = '/trabajador/historial'}
            className="flex flex-col items-center justify-center py-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <span className="text-2xl mb-2">📋</span>
            <span className="text-sm font-medium text-gray-900">Mi Historial</span>
          </button>
          
          <button
            onClick={() => window.location.href = '/verificar'}
            className="flex flex-col items-center justify-center py-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <span className="text-2xl mb-2">✓</span>
            <span className="text-sm font-medium text-gray-900">Verificar Hash</span>
          </button>
        </div>
      </div>

      {/* Modal de comprobante */}
      {mostrarComprobante && marcacionActual && (
        <ComprobanteMarcacion
          marcacion={marcacionActual}
          onClose={() => setMostrarComprobante(false)}
        />
      )}
    </div>
  );
};

export default Marcaciones;
