/**
 * Componente principal de la aplicación
 * Configura las rutas y el contexto de autenticación
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Páginas
import Login from './pages/Login';
import Registro from './pages/Registro';
import VerificarMarcacion from './pages/VerificarMarcacion';
import Marcaciones from './pages/trabajador/Marcaciones';

/**
 * Componente de ruta protegida
 * Requiere autenticación para acceder
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.rol)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

/**
 * Componente de redirección según rol
 */
const RoleBasedRedirect = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirigir según el rol del usuario
  switch (user.rol) {
    case 'trabajador':
      return <Navigate to="/trabajador/marcaciones" replace />;
    case 'empleador':
    case 'admin':
      return <Navigate to="/empleador/dashboard" replace />;
    case 'fiscalizador':
      return <Navigate to="/fiscalizador/consultas" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/verificar" element={<VerificarMarcacion />} />

          {/* Rutas protegidas - Trabajador */}
          <Route
            path="/trabajador/marcaciones"
            element={
              <ProtectedRoute allowedRoles={['trabajador']}>
                <Marcaciones />
              </ProtectedRoute>
            }
          />

          {/* Rutas protegidas - Empleador */}
          <Route
            path="/empleador/dashboard"
            element={
              <ProtectedRoute allowedRoles={['empleador', 'admin']}>
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                      Panel de Empleador
                    </h1>
                    <p className="text-gray-600">En desarrollo</p>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Rutas protegidas - Fiscalizador */}
          <Route
            path="/fiscalizador/consultas"
            element={
              <ProtectedRoute allowedRoles={['fiscalizador']}>
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                      Panel de Fiscalización DT
                    </h1>
                    <p className="text-gray-600">En desarrollo</p>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />

          {/* Ruta raíz - redirige según rol */}
          <Route path="/" element={<RoleBasedRedirect />} />

          {/* Ruta 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                  <p className="text-xl text-gray-600 mb-8">Página no encontrada</p>
                  <a
                    href="/"
                    className="text-primary-600 hover:text-primary-500 font-medium"
                  >
                    Volver al inicio
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
