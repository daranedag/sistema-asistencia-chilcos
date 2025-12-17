/**
 * Componente de Login
 * Permite autenticación con RUT y contraseña
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { validarRut, formatearRutInput } from '../utils/rutValidator';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    rut: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState('');

  const handleRutChange = (e) => {
    const formateado = formatearRutInput(e.target.value);
    setFormData({ ...formData, rut: formateado });
    if (errors.rut) {
      setErrors({ ...errors, rut: '' });
    }
  };

  const handlePasswordChange = (e) => {
    setFormData({ ...formData, password: e.target.value });
    if (errors.password) {
      setErrors({ ...errors, password: '' });
    }
  };

  const validarFormulario = () => {
    const newErrors = {};

    if (!formData.rut.trim()) {
      newErrors.rut = 'El RUT es requerido';
    } else if (!validarRut(formData.rut)) {
      newErrors.rut = 'RUT inválido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral('');

    if (!validarFormulario()) return;

    setLoading(true);

    try {
      const result = await login(formData.rut, formData.password);
      
      if (result.success) {
        // Redirigir según el rol del usuario
        const rol = result.user.rol;
        if (rol === 'trabajador') {
          navigate('/trabajador/marcaciones');
        } else if (rol === 'empleador' || rol === 'admin') {
          navigate('/empleador/dashboard');
        } else if (rol === 'fiscalizador') {
          navigate('/fiscalizador/consultas');
        } else {
          navigate('/');
        }
      } else {
        setErrorGeneral(result.error);
      }
    } catch (error) {
      setErrorGeneral('Error al iniciar sesión. Intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sistema de Asistencia
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Certificado por la Dirección del Trabajo
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {errorGeneral && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-800">{errorGeneral}</div>
            </div>
          )}

          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="rut" className="sr-only">
                RUT
              </label>
              <input
                id="rut"
                name="rut"
                type="text"
                autoComplete="username"
                className={`appearance-none rounded-none relative block w-full px-3 py-2 border ${
                  errors.rut ? 'border-red-300' : 'border-gray-300'
                } placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm`}
                placeholder="RUT (ej: 12.345.678-9)"
                value={formData.rut}
                onChange={handleRutChange}
                maxLength={12}
              />
              {errors.rut && (
                <p className="mt-1 text-sm text-red-600">{errors.rut}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="sr-only">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className={`appearance-none rounded-none relative block w-full px-3 py-2 border ${
                  errors.password ? 'border-red-300' : 'border-gray-300'
                } placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm`}
                placeholder="Contraseña"
                value={formData.password}
                onChange={handlePasswordChange}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <Link
                to="/registro"
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                ¿No tienes cuenta? Regístrate
              </Link>
            </div>
            <div className="text-sm">
              <Link
                to="/verificar"
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                Verificar marcación
              </Link>
            </div>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-50 text-gray-500">
                Cumple requisitos DT Chile
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
