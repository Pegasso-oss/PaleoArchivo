// routes/catalog.js — API del catálogo editorial: /api/admin/catalog (v0.11, fase 4).
// Flujo de una revisión: borrador → en_revision → publicada | rechazada. Un editor crea y envía las
// suyas; un admin las aprueba (se publican con commit en GitHub) o las rechaza. Si el admin aprueba
// una revisión propia, queda marcada como autoaprobada.
const express = require('express');
const mongoose = require('mongoose');
const { requireRole } = require('../middleware/adminAuth');
const Animal = require('../models/Animal');
const Revision = require('../models/Revision');
const { loadCatalogTools, FRONTEND_DIR } = require('../catalog/tools');
const github = require('../catalog/github');
const { publishRevision, checkRevision, PublishError } = require('../catalog/service');

const router = express.Router();
router.use(requireRole('editor'));

const isAdmin = (req) => req.user.rol === 'admin';
const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// Las publicaciones van de una en una: el commit y la actualización de Mongo no deben cruzarse.
let publishing = Promise.resolve();
const serially = (task) => {
  const run = publishing.then(task, task);
  publishing = run.catch(() => {});
  return run;
};

function fail(res, err) {
  if (err instanceof PublishError) return res.status(err.status).json({ msg: err.message, ...(err.file && { file: err.file }) });
  if (err.code === 'CATALOG_TOOLS_UNAVAILABLE' || err.code === 'GITHUB_NOT_CONFIGURED') return res.status(503).json({ msg: err.message });
  if (err.code === 'GITHUB_ERROR') return res.status(502).json({ msg: err.message });
  if (err.name === 'ValidationError') return res.status(400).json({ msg: err.message });
  console.error(err);
  return res.status(500).json({ msg: 'Error de servidor' });
}

// Datos de una revisión a partir del cuerpo de la petición; lanza PublishError si no tienen forma válida.
function readRevisionBody(body) {
  const { animalId, periodo, ficha, coords = null, articulos = {}, resumen = '', fuentes = [] } = body ?? {};
  if (!Number.isInteger(animalId) || animalId < 1) throw new PublishError('animalId debe ser un entero positivo.');
  if (typeof periodo !== 'string' || !periodo) throw new PublishError('Falta el período.');
  if (!isPlainObject(ficha)) throw new PublishError('La ficha debe ser un objeto.');
  if (coords !== null && !isPlainObject(coords)) throw new PublishError('Las coordenadas deben ser un objeto o null.');
  if (!isPlainObject(articulos)) throw new PublishError('Los artículos deben ser un objeto por idioma.');
  if (typeof resumen !== 'string') throw new PublishError('El resumen debe ser texto.');
  if (!Array.isArray(fuentes) || !fuentes.every((f) => isPlainObject(f) && typeof f.titulo === 'string' && typeof f.url === 'string')) {
    throw new PublishError('Las fuentes deben ser una lista de { titulo, url }.');
  }
  return {
    animalId,
    datos: { periodo, ficha, coords, articulos },
    resumen: resumen.trim(),
    fuentes: fuentes.map(({ titulo, url }) => ({ titulo, url })),
  };
}

// Revisión por id que el usuario puede ver: las suyas, o todas si es admin.
async function findVisible(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404).json({ msg: 'Revisión no encontrada' });
    return null;
  }
  const revision = await Revision.findById(req.params.id);
  if (!revision || (!isAdmin(req) && String(revision.autor) !== req.user.id)) {
    res.status(404).json({ msg: 'Revisión no encontrada' });
    return null;
  }
  return revision;
}

const isAuthor = (req, revision) => String(revision.autor) === req.user.id;

// ── Estado del sistema editorial ─────────────────────────────────────────
router.get('/status', async (req, res) => {
  const status = { herramientas: null, github: github.isConfigured(), fichasEnMongo: null, carpetaFrontend: FRONTEND_DIR };
  try {
    const tools = await loadCatalogTools();
    status.herramientas = { ok: true, periodos: tools.PERIODS.length };
  } catch (err) {
    status.herramientas = { ok: false, error: err.message };
  }
  try {
    status.fichasEnMongo = await Animal.countDocuments();
  } catch (err) {
    status.fichasEnMongo = { error: err.message };
  }
  res.json(status);
});

// ── Fichas publicadas ────────────────────────────────────────────────────
router.get('/animals', async (req, res) => {
  try {
    const docs = await Animal.find({}, { periodo: 1, orden: 1, version: 1, publicadoEn: 1, 'ficha.nombre': 1 }).lean();
    res.json(docs.map((d) => ({ id: d._id, nombre: d.ficha?.nombre, periodo: d.periodo, orden: d.orden, version: d.version, publicadoEn: d.publicadoEn })));
  } catch (err) {
    fail(res, err);
  }
});

router.get('/animals/:id', async (req, res) => {
  try {
    const doc = await Animal.findById(Number(req.params.id)).lean();
    if (!doc) return res.status(404).json({ msg: 'Ficha no encontrada' });
    res.json(doc);
  } catch (err) {
    fail(res, err);
  }
});

// ── Revisiones ───────────────────────────────────────────────────────────
router.get('/revisions', async (req, res) => {
  try {
    const filter = isAdmin(req) ? {} : { autor: req.user.id };
    if (typeof req.query.estado === 'string' && Revision.ESTADOS.includes(req.query.estado)) filter.estado = req.query.estado;
    if (req.query.animalId) filter.animalId = Number(req.query.animalId);
    const docs = await Revision.find(filter, { 'datos.articulos': 0, 'datos.coords': 0 }).sort({ creadaEn: -1 }).limit(200).lean();
    res.json(docs);
  } catch (err) {
    fail(res, err);
  }
});

router.get('/revisions/:id', async (req, res) => {
  try {
    const revision = await findVisible(req, res);
    if (revision) res.json(revision);
  } catch (err) {
    fail(res, err);
  }
});

router.post('/revisions', async (req, res) => {
  try {
    const data = readRevisionBody(req.body);
    const published = await Animal.findById(data.animalId, { version: 1 }).lean();
    const revision = await Revision.create({ ...data, baseVersion: published?.version ?? 0, autor: req.user.id });
    res.status(201).json(revision);
  } catch (err) {
    fail(res, err);
  }
});

router.put('/revisions/:id', async (req, res) => {
  try {
    const revision = await findVisible(req, res);
    if (!revision) return;
    if (!isAuthor(req, revision)) return res.status(403).json({ msg: 'Solo su autor puede editar una revisión' });
    if (!['borrador', 'rechazada'].includes(revision.estado)) return res.status(409).json({ msg: `No se puede editar una revisión ${revision.estado}` });
    const data = readRevisionBody({ ...req.body, animalId: revision.animalId });
    Object.assign(revision, { datos: data.datos, resumen: data.resumen, fuentes: data.fuentes, estado: 'borrador', informe: [] });
    await revision.save();
    res.json(revision);
  } catch (err) {
    fail(res, err);
  }
});

router.delete('/revisions/:id', async (req, res) => {
  try {
    const revision = await findVisible(req, res);
    if (!revision) return;
    if (!isAuthor(req, revision) || !['borrador', 'rechazada'].includes(revision.estado)) {
      return res.status(409).json({ msg: 'Solo se borran los borradores o rechazadas propios' });
    }
    await revision.deleteOne();
    res.json({ msg: 'Revisión borrada' });
  } catch (err) {
    fail(res, err);
  }
});

// Valida sin cambiar el estado: lo que pasaría al aprobarla.
router.post('/revisions/:id/validar', async (req, res) => {
  try {
    const revision = await findVisible(req, res);
    if (!revision) return;
    const { errors } = await checkRevision(revision);
    res.json({ ok: errors.length === 0, errors });
  } catch (err) {
    fail(res, err);
  }
});

router.post('/revisions/:id/enviar', async (req, res) => {
  try {
    const revision = await findVisible(req, res);
    if (!revision) return;
    if (!isAuthor(req, revision)) return res.status(403).json({ msg: 'Solo su autor puede enviar una revisión' });
    if (revision.estado !== 'borrador') return res.status(409).json({ msg: `La revisión está ${revision.estado}` });
    if (!revision.fuentes.length || !revision.resumen) {
      return res.status(400).json({ msg: 'Antes de enviarla, añade un resumen del cambio y al menos una fuente.' });
    }
    revision.estado = 'en_revision';
    await revision.save();
    res.json(revision);
  } catch (err) {
    fail(res, err);
  }
});

router.post('/revisions/:id/aprobar', requireRole('admin'), async (req, res) => {
  try {
    const result = await serially(async () => {
      const revision = await Revision.findById(mongoose.isValidObjectId(req.params.id) ? req.params.id : null);
      if (!revision) return { status: 404, body: { msg: 'Revisión no encontrada' } };
      if (revision.estado !== 'en_revision') return { status: 409, body: { msg: `La revisión está ${revision.estado}` } };

      const published = await publishRevision(revision);
      if (!published.ok) {
        Object.assign(revision, { estado: 'rechazada', revisor: req.user.id, informe: published.errors });
        await revision.save();
        return { status: 422, body: { msg: 'El catálogo no pasa la validación con este cambio', errors: published.errors } };
      }
      Object.assign(revision, {
        estado: 'publicada', revisor: req.user.id, autoaprobada: isAuthor(req, revision),
        publicadaEn: new Date(), commit: published.commit, informe: [],
      });
      await revision.save();
      return { status: 200, body: { revision, commit: published.commit, version: published.version, archivos: published.files } };
    });
    res.status(result.status).json(result.body);
  } catch (err) {
    fail(res, err);
  }
});

router.post('/revisions/:id/rechazar', requireRole('admin'), async (req, res) => {
  try {
    const revision = await findVisible(req, res);
    if (!revision) return;
    if (revision.estado !== 'en_revision') return res.status(409).json({ msg: `La revisión está ${revision.estado}` });
    const motivo = typeof req.body?.motivo === 'string' ? req.body.motivo.trim() : '';
    if (!motivo) return res.status(400).json({ msg: 'Indica el motivo del rechazo' });
    Object.assign(revision, { estado: 'rechazada', revisor: req.user.id, informe: [{ grupo: 'revisión', message: motivo }] });
    await revision.save();
    res.json(revision);
  } catch (err) {
    fail(res, err);
  }
});

module.exports = router;
