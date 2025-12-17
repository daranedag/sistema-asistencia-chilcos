/**
 * Componente de comprobante de marcación
 * Muestra el comprobante digital con todos los datos requeridos por DT
 */

import { formatearFechaHoraDT } from '../utils/dateFormatter';
import { formatearRut } from '../utils/rutValidator';
import { TIPOS_MARCACION_LABELS } from '../constants/marcaciones';

const ComprobanteMarcacion = ({ marcacion, onClose }) => {
  const { fecha, hora } = formatearFechaHoraDT(marcacion.timestamp);

  const imprimirComprobante = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
        {/* Encabezado */}
        <div className="text-center border-b pb-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Comprobante de Marcación
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Sistema Certificado por la Dirección del Trabajo de Chile
          </p>
        </div>

        {/* Contenido del comprobante */}
        <div className="space-y-6">
          {/* Datos de la marcación */}
          <div className="bg-primary-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-primary-900 mb-3">
              Tipo de Marcación
            </h3>
            <div className="text-3xl font-bold text-primary-600 text-center py-2">
              {TIPOS_MARCACION_LABELS[marcacion.tipo_marcacion]}
            </div>
          </div>

          {/* Fecha y Hora */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">Fecha</div>
              <div className="text-xl font-semibold text-gray-900">{fecha}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-500 mb-1">Hora</div>
              <div className="text-xl font-semibold text-gray-900">{hora}</div>
            </div>
          </div>

          {/* Datos del Trabajador */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Datos del Trabajador
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Nombre:</span>
                <span className="text-sm font-medium text-gray-900">
                  {marcacion.trabajador_nombre || `${marcacion.nombres} ${marcacion.apellido_paterno} ${marcacion.apellido_materno}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">RUT:</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatearRut(marcacion.trabajador_rut || marcacion.rut)}
                </span>
              </div>
              {marcacion.regimen_especial && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Régimen Especial:</span>
                  <span className="text-sm font-medium text-primary-600">Sí</span>
                </div>
              )}
            </div>
          </div>

          {/* Datos del Empleador */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Datos del Empleador
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Razón Social:</span>
                <span className="text-sm font-medium text-gray-900">
                  {marcacion.empleador_nombre || 'Empleador'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">RUT:</span>
                <span className="text-sm font-medium text-gray-900">
                  {marcacion.empleador_rut ? formatearRut(marcacion.empleador_rut) : '-'}
                </span>
              </div>
            </div>
          </div>

          {/* Ubicación */}
          {marcacion.ubicacion && (
            <div className="border-t pt-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Ubicación de Marcación
              </h3>
              <div className="text-sm text-gray-900">
                {marcacion.ubicacion}
              </div>
            </div>
          )}

          {/* Hash de Verificación */}
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Código de Verificación (Hash)
            </h3>
            <div className="bg-gray-100 rounded-lg p-3 break-all">
              <code className="text-xs font-mono text-gray-800">
                {marcacion.hash || 'Generando...'}
              </code>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Este código garantiza la integridad de la marcación y puede ser verificado en el sistema
            </p>
          </div>

          {/* Información adicional */}
          <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-400">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  Este comprobante ha sido enviado automáticamente a tu correo electrónico. 
                  Guarda este comprobante para tu registro personal.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="mt-6 flex justify-end space-x-3 print:hidden">
          <button
            onClick={imprimirComprobante}
            className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Imprimir
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-primary-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            Cerrar
          </button>
        </div>

        {/* Pie de página */}
        <div className="mt-6 pt-4 border-t text-center text-xs text-gray-500">
          Sistema de Asistencia Laboral - Conforme a normativa DT Chile
          <br />
          Generado el {fecha} a las {hora}
        </div>
      </div>
    </div>
  );
};

export default ComprobanteMarcacion;
