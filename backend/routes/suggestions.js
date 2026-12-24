// backend/routes/suggestions.js
const express = require('express');
const router  = express.Router();
const { Resend } = require('resend');
const authMiddleware = require('../middleware/auth');
const User = require('../models/User');
const { checkAchievements } = require('./achievements');
const { suggestionLimit } = require('../middleware/rateLimit');

const TO_EMAIL = process.env.SUGGESTION_EMAIL || 'paleoarchivo@gmail.com';

const PERIODOS_VALIDOS = [
  'Ediacárico',
  'Cámbrico','Ordovícico','Silúrico','Devónico','Carbonífero','Pérmico',
  'Triásico','Jurásico','Cretácico',
  'Paleoceno','Eoceno','Oligoceno','Mioceno','Plioceno','Pleistoceno','Holoceno',
];

// Límites como los del formulario (SugerirPage): nombre 100, fuente 400, foto de hasta 3 MB en base64.
const MAX_NOMBRE = 100;
const MAX_FUENTE = 400;
const MAX_FOTO = 4.2 * 1024 * 1024;
const FOTO_DATA_URL = /^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/;

// Lo que escribe el usuario va al correo como texto, nunca como HTML.
const escapeHtml = (text) => String(text)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

router.post('/', authMiddleware, suggestionLimit, async (req, res) => {
  const { periodo } = req.body ?? {};
  const nombre = typeof req.body?.nombre === 'string' ? req.body.nombre.trim() : '';
  const fuente = typeof req.body?.fuente === 'string' ? req.body.fuente.trim() : '';
  const foto = typeof req.body?.foto === 'string' ? req.body.foto : '';

  if (!nombre)
    return res.status(400).json({ code: 'NAME_REQUIRED' });
  if (!periodo || !PERIODOS_VALIDOS.includes(periodo))
    return res.status(400).json({ code: 'INVALID_PERIOD' });
  if (nombre.length > MAX_NOMBRE || fuente.length > MAX_FUENTE)
    return res.status(400).json({ code: 'TOO_LONG' });
  if (foto && (foto.length > MAX_FOTO || !FOTO_DATA_URL.test(foto)))
    return res.status(400).json({ code: 'INVALID_PHOTO' });

  let usuario = 'Desconocido';
  try {
    const user = await User.findById(req.user.id).select('username email');
    if (user) usuario = user.username || user.email || 'Desconocido';
  } catch (_) {}

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: TO_EMAIL,
      subject: `[PaleoArchivo] Nueva sugerencia: ${nombre.replace(/[\r\n]+/g, ' ')}`,
      html: `
        <div style="font-family: monospace; max-width: 600px; margin: 0 auto; padding: 24px; background: #0f0e0c; color: #f5e6c8; border-radius: 12px;">
          <h2 style="color: #d97706; text-transform: uppercase; letter-spacing: 0.1em; margin-top: 0;">
            🦕 Nueva sugerencia de especie
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #6b5e4e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; width: 130px;">Nombre</td>
              <td style="padding: 8px 0; font-weight: bold; color: #f5e6c8;">${escapeHtml(nombre)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b5e4e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;">Periodo</td>
              <td style="padding: 8px 0; color: #d97706; font-weight: bold;">${escapeHtml(periodo)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b5e4e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;">Fuente</td>
              <td style="padding: 8px 0; color: #f5e6c8;">${fuente ? escapeHtml(fuente) : 'No especificada'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b5e4e; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em;">Usuario</td>
              <td style="padding: 8px 0; color: #f5e6c8;">${escapeHtml(usuario)}</td>
            </tr>
          </table>
          ${foto ? `<div style="margin-top:16px;"><p style="color:#6b5e4e;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 8px;">Foto adjunta</p><img src="${escapeHtml(foto)}" style="max-width:400px;border-radius:8px;" /></div>` : ''}
        </div>
      `,
    });

    let newAchievements = [];
    // Guardar sugerencia y verificar logro
    try {
      const userDoc = await User.findById(req.user.id);
      if (userDoc) {
        if (!Array.isArray(userDoc.suggestions)) userDoc.suggestions = [];
        userDoc.suggestions.push({ nombre, periodo, fuente, foto });
        await userDoc.save();
        newAchievements = await checkAchievements(userDoc, { suggestions: userDoc.suggestions.length });
      }
    } catch (_) {}

    res.json({ newAchievements });
  } catch (err) {
    console.error('Error Resend:', err);
    res.status(500).json({ code: 'SUGGESTION_FAILED' });
  }
});

module.exports = router;