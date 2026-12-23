const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { effectiveRole, hasRole } = require('../utils/roles');

// Protege las rutas del panel. El token del panel lleva el id de la cuenta; el rol se consulta en cada
// petición, de modo que quitar el rol a alguien le cierra el panel al momento, sin esperar a que
// caduque su token. Los tokens antiguos de la credencial compartida no llevan id y se rechazan.
const requireRole = (minimum) => async (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No autorizado' });

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({ msg: 'Token inválido' });
  }
  const id = decoded?.user?.id;
  if (!id || !decoded.panel) return res.status(401).json({ msg: 'Token inválido' });

  try {
    const user = await User.findById(id, 'email rol isAdmin');
    if (!user) return res.status(401).json({ msg: 'Token inválido' });
    const rol = effectiveRole(user);
    if (!hasRole(rol, minimum)) return res.status(403).json({ msg: 'Acceso denegado' });
    req.user = { id: String(user._id ?? id), rol };
    next();
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
};

// Por defecto, las rutas del panel son solo para administradores.
module.exports = requireRole('admin');
module.exports.requireRole = requireRole;
