/**
 * Roles de usuario en el sistema de asistencia
 * Conforme a requisitos de la DT para acceso tripartito
 */

export const ROLES = {
  TRABAJADOR: 'trabajador',
  EMPLEADOR: 'empleador',
  FISCALIZADOR: 'fiscalizador',
  ADMIN: 'admin'
};

export const ROLE_LABELS = {
  [ROLES.TRABAJADOR]: 'Trabajador',
  [ROLES.EMPLEADOR]: 'Empleador',
  [ROLES.FISCALIZADOR]: 'Fiscalizador DT',
  [ROLES.ADMIN]: 'Administrador'
};
