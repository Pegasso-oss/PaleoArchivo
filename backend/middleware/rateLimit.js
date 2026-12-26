// middleware/rateLimit.js — límite de peticiones por dirección IP, en memoria.
// Frena los intentos de adivinar contraseñas y la creación masiva de cuentas o sugerencias. Va en
// memoria porque el backend corre en una sola instancia de Render; si algún día hubiera varias, cada
// una llevaría su propia cuenta (el límite sería algo más laxo, no se rompería nada).
// La IP sale de req.ip: server.js pone `trust proxy` a 1 para leer la del proxy de Render.
function rateLimit({ windowMs, max, name }) {
  const hits = new Map(); // ip → { count, reset }

  // Limpieza periódica de las ventanas caducadas, para que el mapa no crezca sin fin.
  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of hits) if (entry.reset <= now) hits.delete(ip);
  }, windowMs);
  sweep.unref?.();

  const middleware = (req, res, next) => {
    const now = Date.now();
    const ip = req.ip || req.socket?.remoteAddress || 'desconocida';
    let entry = hits.get(ip);
    if (!entry || entry.reset <= now) {
      entry = { count: 0, reset: now + windowMs };
      hits.set(ip, entry);
    }
    entry.count += 1;
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.reset - now) / 1000)));
      return res.status(429).json({ code: 'TOO_MANY_REQUESTS', msg: 'Demasiados intentos. Espera un poco y vuelve a probar.', limite: name });
    }
    next();
  };
  middleware.reset = () => hits.clear(); // para las pruebas
  return middleware;
}

const MINUTE = 60 * 1000;

module.exports = {
  rateLimit,
  loginLimit: rateLimit({ windowMs: 15 * MINUTE, max: 10, name: 'login' }),
  registerLimit: rateLimit({ windowMs: 60 * MINUTE, max: 5, name: 'register' }),
  adminLoginLimit: rateLimit({ windowMs: 15 * MINUTE, max: 10, name: 'admin-login' }),
  suggestionLimit: rateLimit({ windowMs: 60 * MINUTE, max: 10, name: 'suggestions' }),
  // Apuntarse a la beta no pide cuenta: pocas veces por hora para no llenar la lista de correos falsos.
  betaLimit: rateLimit({ windowMs: 60 * MINUTE, max: 5, name: 'beta' }),
  // Cambiar la contraseña o borrar la cuenta piden la actual: mismo freno que el inicio de sesión.
  passwordCheckLimit: rateLimit({ windowMs: 15 * MINUTE, max: 10, name: 'password-check' }),
};
