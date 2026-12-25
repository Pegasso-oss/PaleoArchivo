// catalog/service.js — publicar una revisión (v0.11, docs/v0.11-plataforma-editorial.md, apartado 3).
// 1. Lee el catálogo publicado de Mongo y le aplica la revisión.
// 2. Valida el catálogo entero con el cambio: una ficha puede romper reglas que miran a otras.
// 3. Comprueba que los archivos del repositorio coinciden con lo que genera Mongo antes del cambio; si
//    alguien los editó a mano, se detiene en vez de pisar ese trabajo.
// 4. Hace el commit con los archivos que cambian y, solo entonces, actualiza la ficha en Mongo.
const Animal = require('../models/Animal');
const { loadCatalogTools } = require('./tools');
const github = require('./github');

const DATA_PATH = 'frontend/src/data/';

class PublishError extends Error {
  constructor(message, status = 400, extra = {}) {
    super(message);
    this.status = status;
    Object.assign(this, extra);
  }
}

// Catálogo publicado en Mongo, con la forma de catalog.json, y la versión de cada ficha.
// Los documentos de la colección animals, con la forma de catalog.json.
function catalogFromDocs(tools, docs) {
  return {
    formato: tools.CATALOG_FORMAT,
    periodos: tools.PERIODS.map((id) => ({ id })),
    fichas: docs.map((doc) => ({
      _id: doc._id, periodo: doc.periodo, orden: doc.orden ?? 0,
      ficha: doc.ficha, coords: doc.coords ?? null, articulos: doc.articulos ?? {},
    })),
  };
}

async function loadPublishedCatalog(tools) {
  const docs = await Animal.find({}).lean();
  const versions = new Map(docs.map((doc) => [doc._id, doc.version ?? 1]));
  return { catalog: catalogFromDocs(tools, docs), versions };
}

// El catálogo con la ficha de la revisión en lugar de la publicada (o añadida, si es nueva).
function applyRevision(catalog, tools, { animalId, datos }) {
  if (!tools.PERIODS.includes(datos?.periodo)) throw new PublishError(`Período desconocido: ${datos?.periodo}`);
  const current = catalog.fichas.find((f) => f._id === animalId);
  const others = catalog.fichas.filter((f) => f._id !== animalId);
  const orden = current && current.periodo === datos.periodo
    ? current.orden
    : Math.max(-1, ...others.filter((f) => f.periodo === datos.periodo).map((f) => f.orden)) + 1;
  const entry = {
    _id: animalId, periodo: datos.periodo, orden,
    ficha: datos.ficha, coords: datos.coords ?? null, articulos: datos.articulos ?? {},
  };
  return { ...catalog, fichas: [...others, entry] };
}

/**
 * Valida una revisión sin publicarla. Devuelve { errors, next }: los errores del catálogo entero con el
 * cambio aplicado (vacío si se puede publicar) y el catálogo resultante.
 */
async function checkRevision(revision) {
  const tools = await loadCatalogTools();
  const { catalog, versions } = await loadPublishedCatalog(tools);
  const next = applyRevision(catalog, tools, revision);
  const { errors } = tools.validateCatalogObject(next);
  try {
    tools.renderFiles(next);
  } catch (err) {
    errors.push({ grupo: 'formato', animalId: revision.animalId, nombre: revision.datos?.ficha?.nombre ?? null, message: err.message });
  }
  return { errors, next, catalog, versions, tools };
}

/**
 * Publica una revisión ya aprobada. Devuelve { ok: false, errors } si el catálogo no pasa la
 * validación, o { ok: true, commit, version } si se publicó. Lanza PublishError en los conflictos.
 */
async function publishRevision(revision) {
  const { errors, next, catalog, versions, tools } = await checkRevision(revision);
  if (!catalog.fichas.length) {
    throw new PublishError('El catálogo de Mongo está vacío: falta importarlo (fase 6 de la v0.11).', 409);
  }
  const currentVersion = versions.get(revision.animalId) ?? 0;
  if (revision.baseVersion !== currentVersion) {
    throw new PublishError(
      `La ficha ha cambiado desde que se editó: la versión publicada es la ${currentVersion} y la revisión parte de la ${revision.baseVersion}.`,
      409,
    );
  }
  if (errors.length) return { ok: false, errors };

  const before = tools.renderFiles(catalog);
  const after = tools.renderFiles(next);
  const changes = new Map([...after].filter(([file, text]) => before.get(file) !== text));
  if (!changes.size) throw new PublishError('La revisión no cambia nada de lo publicado.');

  const head = await github.getHead();
  for (const file of changes.keys()) {
    const remote = await github.readFile(`${DATA_PATH}${file}`, head.sha);
    if (remote !== (before.get(file) ?? null)) {
      throw new PublishError(
        `El repositorio no coincide con el catálogo de Mongo en ${file}: se editó fuera del panel. Hay que resolverlo antes de publicar.`,
        409,
        { file },
      );
    }
  }

  const entry = next.fichas.find((f) => f._id === revision.animalId);
  const version = currentVersion + 1;
  const summary = revision.resumen ? `: ${revision.resumen}` : '';
  const message = `Catálogo: ${entry.ficha.nombre} (versión ${version})${summary}\n\n`
    + `Publicado desde el panel editorial. Revisión ${revision._id}.\n`
    + (revision.fuentes ?? []).map((f) => `Fuente: ${f.titulo} <${f.url}>`).join('\n');
  const commit = await github.commitFiles({
    head,
    files: new Map([...changes].map(([file, text]) => [`${DATA_PATH}${file}`, text])),
    message,
  });

  await Animal.replaceOne(
    { _id: entry._id },
    {
      _id: entry._id, periodo: entry.periodo, orden: entry.orden, ficha: entry.ficha,
      coords: entry.coords, articulos: entry.articulos, version, publicadoEn: new Date(),
    },
    { upsert: true },
  );
  return { ok: true, commit, version, files: [...changes.keys()] };
}

module.exports = { publishRevision, checkRevision, applyRevision, loadPublishedCatalog, catalogFromDocs, PublishError, DATA_PATH };
