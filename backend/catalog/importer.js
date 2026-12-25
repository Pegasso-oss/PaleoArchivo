// catalog/importer.js — importación del catálogo en Mongo (v0.11, fase 6; docs/v0.11-plataforma-editorial.md,
// apartado 7). Funciones puras: el script backend/scripts/import-catalog.js las usa con la base de datos
// real y las pruebas, con datos en memoria.
//
// Reglas:
// - El catálogo que se importa sale de frontend/src/data, tiene que pasar el validador y regenerar los
//   archivos idénticos byte a byte. Si no, no se importa nada.
// - Con la colección `animals` vacía, se insertan todas las fichas con versión 1.
// - Si ya hay documentos, solo se sustituyen con `reemplazar`, y nunca si alguno se publicó desde el
//   panel (versión > 1) o si hay revisiones publicadas: eso borraría historial editorial.
// - Tras escribir, se comprueba que lo que hay en Mongo genera exactamente los archivos del repositorio.
const { catalogFromDocs } = require('./service');

/** Cómo es lo que ya hay en la colección `animals`. */
function describeExisting(docs) {
  const current = docs.filter((d) => Number.isInteger(d._id) && d.periodo && d.ficha);
  return {
    total: docs.length,
    actuales: current.length,                 // con la forma de la v0.11
    antiguos: docs.length - current.length,   // del modelo Animal antiguo, sin uso
    editados: current.filter((d) => (d.version ?? 1) > 1).length,
  };
}

/** Documentos de `animals` para un catálogo: cada ficha publicada con versión 1. */
function docsFromCatalog(catalog, now = new Date()) {
  return catalog.fichas.map((f) => ({
    _id: f._id, periodo: f.periodo, orden: f.orden ?? 0, ficha: f.ficha,
    coords: f.coords ?? null, articulos: f.articulos ?? {}, version: 1, publicadoEn: now,
  }));
}

/** Archivos que difieren entre dos mapas ruta → texto (con saltos de línea LF). */
function differentFiles(expected, actual) {
  const paths = new Set([...expected.keys(), ...actual.keys()]);
  return [...paths].filter((p) => expected.get(p) !== actual.get(p)).sort();
}

/**
 * Decide si se puede importar. `repoFiles` son los archivos actuales de frontend/src/data (ruta relativa
 * → texto), `existing` los documentos de `animals` y `publishedRevisions` cuántas revisiones publicadas hay.
 * Devuelve { ok, problemas, resumen, docs, borrar }.
 */
function planImport({ tools, catalog, repoFiles, existing, publishedRevisions = 0, reemplazar = false, now }) {
  const problemas = [];
  const { errors } = tools.validateCatalogObject(catalog);
  errors.slice(0, 20).forEach((e) => problemas.push(`Validador: ${e.nombre ?? e.animalId ?? ''} ${e.message}`.trim()));
  if (errors.length > 20) problemas.push(`… y ${errors.length - 20} errores más del validador.`);

  const distintos = differentFiles(tools.renderFiles(catalog), repoFiles);
  if (distintos.length) {
    problemas.push(`El catálogo no regenera los archivos idénticos (${distintos.length}): ${distintos.slice(0, 5).join(', ')}. Ejecuta npm run catalog:roundtrip en frontend/.`);
  }

  const resumen = describeExisting(existing);
  if (resumen.total && !reemplazar) {
    problemas.push(`La colección animals ya tiene ${resumen.total} documentos. Revisa la copia de seguridad y, si se pueden sustituir, repite con --reemplazar.`);
  }
  if (resumen.editados) {
    problemas.push(`${resumen.editados} fichas de Mongo se han publicado desde el panel (versión mayor que 1): importar las pisaría. No se puede reemplazar.`);
  }
  if (publishedRevisions) {
    problemas.push(`Hay ${publishedRevisions} revisiones publicadas: el catálogo ya se importó y se ha editado. No se puede reemplazar.`);
  }

  return {
    ok: problemas.length === 0,
    problemas,
    resumen,
    borrar: resumen.total,
    docs: docsFromCatalog(catalog, now),
  };
}

/** Comprueba que los documentos de Mongo generan los archivos del repositorio. Devuelve los que difieren. */
function verifyImported({ tools, docs, repoFiles }) {
  return differentFiles(tools.renderFiles(catalogFromDocs(tools, docs)), repoFiles);
}

module.exports = { describeExisting, docsFromCatalog, differentFiles, planImport, verifyImported };
