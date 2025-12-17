/**
 * Página de verificación pública de marcaciones
 * Permite verificar la integridad de una marcación usando su hash
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import apiService from '../services/api';
import { formatearFechaHoraDT } from '../utils/dateFormatter';
import { formatearRut } from '../utils/rutValidator';
import { TIPOS_MARCACION_LABELS } from '../constants/marcaciones';

const VerificarMarcacion = () => {
  const [hash, setHash] = useState('');
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerificar = async (e) => {
    e.preventDefault();
    setError('');
    setResultado(null);

    if (!hash.trim()) {
      setError('Debes ingresar un código hash');
      return;
    }

    setLoading(true);

    try {
      const data = await apiService.verificarMarcacion(hash.trim());
      setResultado(data);
    } catch (err) {
      console.error('Error al verificar:', err);
      setError(
        err.response?.data?.message || 
        'No se encontró ninguna marcación con ese código hash'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Verificación de Marcaciones
            </h1>
            <Link
              to="/login"
              className="text-sm text-primary-600 hover:text-primary-500 font-medium"
            >
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Información */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Verificación de Integridad
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>
                  Ingresa el código hash de tu comprobante de marcación para verificar 
                  su autenticidad e integridad. Este servicio es público y gratuito.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulario de verificación */}
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Verificar Código Hash
          </h2>

          <form onSubmit={handleVerificar}>
            <div className="mb-4">
              <label htmlFor="hash" className="block text-sm font-medium text-gray-700 mb-2">
                Código Hash de Verificación
              </label>
              <textarea
                id="hash"
                name="hash"
                rows="3"
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm font-mono"
                placeholder="Ingresa el código hash completo de tu comprobante"
                value={hash}
                onChange={(e) => setHash(e.target.value)}
              />
              <p className="mt-1 text-xs text-gray-500">
                El código hash se encuentra en tu comprobante de marcación
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-md bg-red-50 p-4">
                <div className="text-sm text-red-800">{error}</div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Verificando...' : 'Verificar Marcación'}
            </button>
          </form>
        </div>

        {/* Resultado de la verificación */}
        {resultado && (
          <div className="bg-white shadow rounded-lg p-6">
            {resultado.valido ? (
              <>
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0">
                    <svg className="h-12 w-12 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-lg font-semibold text-green-800">
                      Marcación Verificada Correctamente
                    </h3>
                    <p className="text-sm text-green-600">
                      La marcación es auténtica y no ha sido alterada
                    </p>
                  </div>
                </div>

                {/* Detalles de la marcación */}
                <div className="border-t pt-4 space-y-4">
                  {/* Tipo y fecha/hora */}
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Tipo</div>
                        <div className="text-sm font-semibold text-gray-900">
                          {TIPOS_MARCACION_LABELS[resultado.marcacion.tipo_marcacion]}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Fecha</div>
                        <div className="text-sm font-semibold text-gray-900">
                          {formatearFechaHoraDT(resultado.marcacion.timestamp).fecha}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Hora</div>
                        <div className="text-sm font-semibold text-gray-900">
                          {formatearFechaHoraDT(resultado.marcacion.timestamp).hora}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Datos del trabajador */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Datos del Trabajador
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Nombre:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {resultado.marcacion.trabajador_nombre}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">RUT:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {formatearRut(resultado.marcacion.trabajador_rut)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Datos del empleador */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      Datos del Empleador
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Razón Social:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {resultado.marcacion.empleador_nombre}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">RUT:</span>
                        <span className="text-sm font-medium text-gray-900">
                          {formatearRut(resultado.marcacion.empleador_rut)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Ubicación */}
                  {resultado.marcacion.ubicacion && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Ubicación de Marcación
                      </h4>
                      <div className="text-sm text-gray-900">
                        {resultado.marcacion.ubicacion}
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-12 w-12 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-lg font-semibold text-red-800">
                    Marcación No Válida
                  </h3>
                  <p className="text-sm text-red-600">
                    El código hash no corresponde a ninguna marcación registrada o ha sido alterado
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Información adicional */}
        <div className="mt-6 bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            ¿Qué es el código hash?
          </h3>
          <div className="prose prose-sm text-gray-600">
            <p className="mb-3">
              El código hash es una firma digital única que garantiza la integridad y 
              autenticidad de cada marcación registrada en el sistema.
            </p>
            <p className="mb-3">
              Conforme a los requisitos de la Dirección del Trabajo de Chile, cada 
              marcación genera automáticamente un hash utilizando algoritmos criptográficos 
              estándares (SHA-256).
            </p>
            <p>
              Este mecanismo asegura que ninguna marcación pueda ser alterada sin que 
              la verificación lo detecte, protegiendo tanto a trabajadores como empleadores.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificarMarcacion;
