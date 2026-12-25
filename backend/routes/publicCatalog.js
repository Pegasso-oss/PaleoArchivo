// routes/publicCatalog.js — /api/catalog, de lectura y sin sesión (v0.11).
// Historial público de una ficha: las revisiones publicadas, con lo que cambió, sus fuentes y la fecha.
// No expone quién hizo o aprobó el cambio, ni los borradores, ni las revisiones rechazadas.
const express = require('express');
const Revision = require('../models/Revision');

const router = express.Router();

router.get('/history/:animalId', async (req, res) => {
  const animalId = Number(req.params.animalId);
  if (!Number.isInteger(animalId) || animalId < 1) return res.status(400).json({ msg: 'Id de ficha no válido' });
  try {
    const docs = await Revision.find(
      { animalId, estado: 'publicada' },
      { baseVersion: 1, resumen: 1, fuentes: 1, publicadaEn: 1, commit: 1, origen: 1, cambios: 1 },
    ).sort({ publicadaEn: -1 }).limit(50).lean();
    res.set('Cache-Control', 'public, max-age=300');
    res.json(docs.map((d) => ({
      version: (d.baseVersion ?? 0) + 1,
      resumen: d.resumen,
      fuentes: (d.fuentes ?? []).map(({ titulo, url }) => ({ titulo, url })),
      fecha: d.publicadaEn,
      commit: d.commit,
      ...(d.origen && { origen: d.origen, cambios: d.cambios ?? [] }),
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Error de servidor' });
  }
});

module.exports = router;
