// utils/roles.js — roles de las cuentas (v0.11, docs/v0.11-plataforma-editorial.md, apartado 6).
// usuario: la cuenta normal. editor: además, propone cambios en las fichas. admin: además, los aprueba
// y gestiona el panel.
const ROLES = ['usuario', 'editor', 'admin'];
const RANK = { usuario: 0, editor: 1, admin: 2 };

// Rol efectivo de una cuenta. Además del campo `rol`, cuentan como admin las cuentas antiguas con
// `isAdmin` y la cuenta cuyo correo coincide con ADMIN_EMAIL (variable de entorno del servidor): así
// el administrador entra con su propia cuenta en cuanto se despliega, sin tocar la base de datos.
function effectiveRole(user) {
  if (!user) return 'usuario';
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (user.rol === 'admin' || user.isAdmin === true || (adminEmail && user.email === adminEmail)) return 'admin';
  return ROLES.includes(user.rol) ? user.rol : 'usuario';
}

const hasRole = (role, minimum) => (RANK[role] ?? -1) >= RANK[minimum];

module.exports = { ROLES, effectiveRole, hasRole };
