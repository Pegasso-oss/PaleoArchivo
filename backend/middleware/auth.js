const jwt = require('jsonwebtoken');

// Verifica que el token JWT sea válido y añade req.user con el id del usuario autenticado
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Formato: "Bearer <token>"

  if (!token) {
    return res.status(401).json({ code: 'NO_TOKEN' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user; // { id: "..." }
    next();
  } catch (err) {
    return res.status(401).json({ code: 'INVALID_TOKEN' });
  }
};

module.exports = authMiddleware;
