// backend/routes/beta.js
// Beta cerrada de la app de Android. Cualquiera puede apuntarse con su correo de Google, sin cuenta;
// solo los administradores ven la lista, para copiarla en Play Console (Prueba cerrada → Testers).
const express = require('express');
const router = express.Router();
const BetaTester = require('../models/BetaTester');
const User = require('../models/User');
const adminAuth = require('../middleware/adminAuth');
const { betaLimit } = require('../middleware/rateLimit');

const EMAIL = /^[^\s@<>()[\]\,;:"]+@[^\s@<>()[\]\,;:"]+\.[a-z]{2,}$/i;
const IDIOMAS = ['es', 'en', 'fr', 'it'];

// Siempre la misma respuesta, esté o no ya apuntado: así no se puede averiguar quién se ha apuntado.
router.post('/testers', betaLimit, async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const idioma = IDIOMAS.includes(req.body?.idioma) ? req.body.idioma : 'es';
  // Campo trampa: la gente no lo ve ni lo rellena; los robots que rellenan todo, sí.
  if (req.body?.web) return res.status(201).json({ ok: true });
  if (!email || email.length > 254 || !EMAIL.test(email))
    return res.status(400).json({ code: 'INVALID_EMAIL' });
  try {
    await BetaTester.updateOne({ email }, { $setOnInsert: { email, idioma } }, { upsert: true });
    res.status(201).json({ ok: true });
  } catch (err) {
    if (err?.code === 11000) return res.status(201).json({ ok: true });
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

router.get('/testers', adminAuth, async (req, res) => {
  try {
    const testers = await BetaTester.find({}, 'email idioma anadido createdAt').sort({ createdAt: 1 }).lean();
    res.json(testers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// El admin añade correos a mano (gente que los mandó por otra vía). Acepta varios separados por comas,
// espacios o saltos de línea; los que ya estaban no se duplican. Devuelve cuántos son nuevos y cuáles
// no parecen correos.
router.post('/testers/manual', adminAuth, async (req, res) => {
  const raw = typeof req.body?.emails === 'string' ? req.body.emails : '';
  const idioma = IDIOMAS.includes(req.body?.idioma) ? req.body.idioma : 'es';
  const items = [...new Set(raw.split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean))];
  if (items.length > 200) return res.status(400).json({ code: 'TOO_LONG' });
  const validos = items.filter((e) => e.length <= 254 && EMAIL.test(e));
  const invalidos = items.filter((e) => !validos.includes(e));
  try {
    let nuevos = 0;
    for (const email of validos) {
      const r = await BetaTester.updateOne({ email }, { $setOnInsert: { email, idioma } }, { upsert: true });
      nuevos += r?.upsertedCount ?? 0;
    }
    res.json({ ok: true, nuevos, repetidos: validos.length - nuevos, invalidos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

// Marca los correos como ya añadidos en Play Console (todos los que se pasen en `ids`).
router.post('/testers/anadidos', adminAuth, async (req, res) => {
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.filter((id) => /^[a-f0-9]{24}$/i.test(String(id))) : [];
  try {
    await BetaTester.updateMany({ _id: { $in: ids } }, { $set: { anadido: true } });
    // Las cuentas de PaleoArchivo con el mismo correo reciben el logro «Tester de la beta» al momento.
    const emails = (await BetaTester.find({ _id: { $in: ids } }, 'email').lean()).map((t) => t.email);
    const logros = emails.length ? await User.updateMany(
      { email: { $in: emails }, 'achievements.id': { $ne: 'beta_tester' } },
      { $push: { achievements: { id: 'beta_tester', unlockedAt: new Date() } } },
    ) : { modifiedCount: 0 };
    res.json({ ok: true, marcados: ids.length, logros: logros.modifiedCount ?? 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

router.delete('/testers/:id', adminAuth, async (req, res) => {
  if (!/^[a-f0-9]{24}$/i.test(req.params.id)) return res.status(400).json({ msg: 'Id no válido' });
  try {
    await BetaTester.deleteOne({ _id: req.params.id });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

module.exports = router;
