// catalog/history.js — las correcciones de la v0.10 como historial público (v0.11, tras la fase 6).
// Funciones puras: backend/scripts/import-history.js las usa con la base de datos y las pruebas, en memoria.
//
// Cada ficha corregida en la v0.10 recibe una revisión publicada con origen "v0.10":
// - `cambios`: los campos que cambiaron, de backend/catalog/v010-corrections.json (reconstruido con Git
//   por scripts/build-v010-history.mjs), que la ficha muestra traducidos;
// - `resumen`: el mismo cambio en una línea, para el panel;
// - `fuentes`: las de la ficha, que son con las que se corrigió;
// - `datos`: la ficha tal como se importó (versión 1), así que volver a publicarla deja la versión 1;
// - `commit` y fecha: el commit de la v0.10 que hizo el cambio.
const ORIGIN = 'v0.10';

const LABELS = {
  nombre: 'Nombre', era: 'Período', clado: 'Grupo', dieta: 'Dieta', longitud: 'Longitud', altura: 'Altura',
  extincion: 'Extinción', conservacion: 'Conservación', rival: 'Rivales', metodo: 'Método', material: 'Material',
};

function show(campo, value) {
  if (value === null || value === undefined) return null;
  if (campo === 'extincion') {
    if (value.ma !== undefined) return `hace ${value.ma} Ma`;
    return value.year < 0 ? `${-value.year} a. C.` : String(value.year);
  }
  if (campo === 'conservacion') return `${value} %`;
  if (campo === 'nombre') return String(value).toLocaleLowerCase('es').replace(/(^|[\s-])\p{L}/gu, (c) => c.toLocaleUpperCase('es'));
  return String(value);
}

/** Una línea en español con los cambios: "Longitud: 5 cm → 1.5 - 6 cm; rivales revisados". */
function summarize(cambios) {
  const parts = cambios.map(({ campo, antes, despues }) => {
    if (campo === 'rival') return 'rivales revisados';
    const before = show(campo, antes);
    const after = show(campo, despues);
    if (!before) return `${LABELS[campo].toLocaleLowerCase('es')} añadido: ${after}`;
    if (!after) return `${LABELS[campo].toLocaleLowerCase('es')} retirado`;
    return `${LABELS[campo]}: ${before} → ${after}`;
  });
  const text = `Revisión de la v0.10. ${parts.join('; ')}`;
  return text.length > 300 ? `${text.slice(0, 299)}…` : text;
}

const validSource = (f) => f && typeof f.titulo === 'string' && f.titulo.trim() && /^https?:\/\//.test(f.url ?? '');

/**
 * Las revisiones históricas para un catálogo. Devuelve { revisions, skipped }: las fichas que ya no están
 * en el catálogo o no tienen fuentes válidas se saltan, con el motivo.
 */
function buildHistoryRevisions({ corrections, catalog, autorId }) {
  const byId = new Map(catalog.fichas.map((f) => [f._id, f]));
  const revisions = [];
  const skipped = [];
  for (const { animalId, commit, fecha, cambios } of corrections) {
    const entry = byId.get(animalId);
    if (!entry) {
      skipped.push({ animalId, motivo: 'ya no está en el catálogo' });
      continue;
    }
    const fuentes = (entry.ficha.fuentes ?? []).filter(validSource).map(({ titulo, url }) => ({ titulo, url }));
    if (!fuentes.length) {
      skipped.push({ animalId, motivo: 'la ficha no tiene fuentes' });
      continue;
    }
    const date = new Date(fecha);
    revisions.push({
      animalId,
      baseVersion: 0,
      estado: 'publicada',
      datos: { periodo: entry.periodo, ficha: entry.ficha, coords: entry.coords ?? null, articulos: entry.articulos ?? {} },
      resumen: summarize(cambios),
      fuentes,
      autor: autorId,
      revisor: autorId,
      autoaprobada: true,
      informe: [],
      creadaEn: date,
      publicadaEn: date,
      commit,
      origen: ORIGIN,
      cambios,
    });
  }
  return { revisions, skipped };
}

module.exports = { ORIGIN, summarize, buildHistoryRevisions };
