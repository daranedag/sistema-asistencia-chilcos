/**
 * Componente de Registro/Enrolamiento
 * Permite inscribir nuevos trabajadores en el sistema
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { validarRut, formatearRutInput } from '../utils/rutValidator';

const Registro = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [formData, setFormData] = useState({
    rut: '',
    nombres: '',
    apellido_paterno: '',
    apellido_materno: '',
    email: '',
    password: '',
    password_confirmacion: '',
    telefono: '',
    acepta_terminos: false,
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validarFormulario = () => {
    const newErrors = {};

    // RUT
    if (!formData.rut.trim()) {
      newErrors.rut = 'El RUT es requerido';
    } else if (!validarRut(formData.rut)) {
      newErrors.rut = 'RUT inválido';
    }

    // Nombres
    if (!formData.nombres.trim()) {
      newErrors.nombres = 'Los nombres son requeridos';
    }

    // Apellidos
    if (!formData.apellido_paterno.trim()) {
      newErrors.apellido_paterno = 'El apellido paterno es requerido';
    }

    if (!formData.apellido_materno.trim()) {
      newErrors.apellido_materno = 'El apellido materno es requerido';
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!validarEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    // Contraseña
    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    // Confirmación de contraseña
    if (formData.password !== formData.password_confirmacion) {
      newErrors.password_confirmacion = 'Las contraseñas no coinciden';
    }

    // Términos
    if (!formData.acepta_terminos) {
      newErrors.acepta_terminos = 'Debes aceptar los términos y condiciones';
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
      const datosRegistro = {
        rut: formData.rut,
        nombres: formData.nombres,
        apellido_paterno: formData.apellido_paterno,
        apellido_materno: formData.apellido_materno,
        email: formData.email,
        password: formData.password,
        telefono: formData.telefono || null,
      };

      const result = await register(datosRegistro);
      
      if (result.success) {
        navigate('/trabajador/marcaciones');
      } else {
        setErrorGeneral(result.error);
      }
    } catch (error) {
      setErrorGeneral('Error al registrar. Intente nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Enrolamiento de Trabajador
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Registra tus datos para usar el sistema de asistencia
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {errorGeneral && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-800">{errorGeneral}</div>
            </div>
          )}

          <div className="space-y-4">
            {/* RUT */}
            <div>
              <label htmlFor="rut" className="block text-sm font-medium text-gray-700">
                RUT *
              </label>
              <input
                id="rut"
                name="rut"
                type="text"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.rut ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="12.345.678-9"
                value={formData.rut}
                onChange={handleRutChange}
                maxLength={12}
              />
              {errors.rut && (
                <p className="mt-1 text-sm text-red-600">{errors.rut}</p>
              )}
            </div>

            {/* Nombres */}
            <div>
              <label htmlFor="nombres" className="block text-sm font-medium text-gray-700">
                Nombres *
              </label>
              <input
                id="nombres"
                name="nombres"
                type="text"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.nombres ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="Juan Carlos"
                value={formData.nombres}
                onChange={handleChange}
              />
              {errors.nombres && (
                <p className="mt-1 text-sm text-red-600">{errors.nombres}</p>
              )}
            </div>

            {/* Apellido Paterno */}
            <div>
              <label htmlFor="apellido_paterno" className="block text-sm font-medium text-gray-700">
                Apellido Paterno *
              </label>
              <input
                id="apellido_paterno"
                name="apellido_paterno"
                type="text"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.apellido_paterno ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="González"
                value={formData.apellido_paterno}
                onChange={handleChange}
              />
              {errors.apellido_paterno && (
                <p className="mt-1 text-sm text-red-600">{errors.apellido_paterno}</p>
              )}
            </div>

            {/* Apellido Materno */}
            <div>
              <label htmlFor="apellido_materno" className="block text-sm font-medium text-gray-700">
                Apellido Materno *
              </label>
              <input
                id="apellido_materno"
                name="apellido_materno"
                type="text"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.apellido_materno ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="López"
                value={formData.apellido_materno}
                onChange={handleChange}
              />
              {errors.apellido_materno && (
                <p className="mt-1 text-sm text-red-600">{errors.apellido_materno}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="correo@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
              <p className="mt-1 text-xs text-gray-500">
                Se enviarán los comprobantes de marcación a este email
              </p>
            </div>

            {/* Teléfono */}
            <div>
              <label htmlFor="telefono" className="block text-sm font-medium text-gray-700">
                Teléfono (opcional)
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                placeholder="+56912345678"
                value={formData.telefono}
                onChange={handleChange}
              />
            </div>

            {/* Contraseña */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Contraseña *
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.password ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="Mínimo 6 caracteres"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
            </div>

            {/* Confirmación de Contraseña */}
            <div>
              <label htmlFor="password_confirmacion" className="block text-sm font-medium text-gray-700">
                Confirmar Contraseña *
              </label>
              <input
                id="password_confirmacion"
                name="password_confirmacion"
                type="password"
                autoComplete="new-password"
                className={`mt-1 appearance-none block w-full px-3 py-2 border ${
                  errors.password_confirmacion ? 'border-red-300' : 'border-gray-300'
                } rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm`}
                placeholder="Repite tu contraseña"
                value={formData.password_confirmacion}
                onChange={handleChange}
              />
              {errors.password_confirmacion && (
                <p className="mt-1 text-sm text-red-600">{errors.password_confirmacion}</p>
              )}
            </div>

            {/* Términos y condiciones */}
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="acepta_terminos"
                  name="acepta_terminos"
                  type="checkbox"
                  className="focus:ring-primary-500 h-4 w-4 text-primary-600 border-gray-300 rounded"
                  checked={formData.acepta_terminos}
                  onChange={handleChange}
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="acepta_terminos" className="font-medium text-gray-700">
                  Acepto términos y condiciones *
                </label>
                <p className="text-gray-500">
                  Autorizo el uso de mis datos según la normativa DT
                </p>
              </div>
            </div>
            {errors.acepta_terminos && (
              <p className="mt-1 text-sm text-red-600">{errors.acepta_terminos}</p>
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Registrando...' : 'Completar Enrolamiento'}
            </button>
          </div>

          <div className="text-center">
            <Link
              to="/login"
              className="font-medium text-sm text-primary-600 hover:text-primary-500"
            >
              ¿Ya tienes cuenta? Inicia sesión
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Registro;
