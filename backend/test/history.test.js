// test/history.test.js — npm test (en backend/)
// Correcciones de la v0.10 como historial público, con el catálogo real y sin base de datos.
const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const Revision = require('../models/Revision');
const { loadCatalogTools } = require('../catalog/tools');
const { buildHistoryRevisions, summarize, ORIGIN } = require('../catalog/history');
const { correcciones } = require('../catalog/v010-corrections.json');

let catalog;
const autorId = new mongoose.Types.ObjectId();

before(async () => {
  const tools = await loadCatalogTools();
  catalog = JSON.parse(JSON.stringify(await tools.buildCatalog()));
});

test('el archivo de correcciones tiene la forma esperada', () => {
  assert.ok(correcciones.length > 100);
  for (const c of correcciones) {
    assert.ok(Number.isInteger(c.animalId));
    assert.match(c.commit, /^[0-9a-f]{40}$/);
    assert.ok(!Number.isNaN(Date.parse(c.fecha)));
    assert.ok(c.cambios.length > 0 && c.cambios.every((x) => typeof x.campo === 'string' && 'antes' in x && 'despues' in x));
  }
});

test('cada corrección es una revisión publicada válida para el modelo', async () => {
  const { revisions, skipped } = buildHistoryRevisions({ corrections: correcciones, catalog, autorId });
  assert.deepEqual(skipped, []);
  assert.equal(revisions.length, correcciones.length);
  for (const rev of revisions) {
    assert.equal(rev.estado, 'publicada');
    assert.equal(rev.origen, ORIGIN);
    assert.equal(rev.baseVersion, 0);
    await new Revision(rev).validate();
  }
});

test('los datos de la revisión son la ficha importada, con sus fuentes', () => {
  const { revisions } = buildHistoryRevisions({ corrections: correcciones, catalog, autorId });
  const rev = revisions.find((r) => r.animalId === 73);
  const entry = catalog.fichas.find((f) => f._id === 73);
  assert.deepEqual(rev.datos.ficha, entry.ficha);
  assert.deepEqual(rev.fuentes, entry.ficha.fuentes.map(({ titulo, url }) => ({ titulo, url })));
});

test('el resumen en una línea describe los cambios', () => {
  assert.equal(
    summarize([
      { campo: 'longitud', antes: '5 cm', despues: '1.5 - 6 cm' },
      { campo: 'extincion', antes: { ma: 36 }, despues: { ma: 43 } },
      { campo: 'metodo', antes: null, despues: 'compresion' },
      { campo: 'rival', antes: [], despues: null },
      { campo: 'nombre', antes: 'CAVE LION', despues: 'PANTHERA SPELAEA' },
      { campo: 'extincion', antes: { year: -10000 }, despues: { year: 1627 } },
    ]),
    'Revisión de la v0.10. Longitud: 5 cm → 1.5 - 6 cm; Extinción: hace 36 Ma → hace 43 Ma; método añadido: compresion; rivales revisados; Nombre: Cave Lion → Panthera Spelaea; Extinción: 10000 a. C. → 1627',
  );
  const long = summarize(Array.from({ length: 40 }, () => ({ campo: 'longitud', antes: '1 m', despues: '2 m' })));
  assert.ok(long.length <= 300 && long.endsWith('…'));
});

test('se salta una ficha que ya no está o no tiene fuentes', () => {
  const sinFuentes = structuredClone(catalog);
  sinFuentes.fichas.find((f) => f._id === 1).ficha.fuentes = [];
  const { revisions, skipped } = buildHistoryRevisions({
    corrections: [...correcciones.filter((c) => c.animalId === 1), { animalId: 99999, commit: 'x', fecha: '2026-01-01', cambios: [] }],
    catalog: sinFuentes,
    autorId,
  });
  assert.equal(revisions.length, 0);
  assert.deepEqual(skipped.map((s) => s.animalId).sort((a, b) => a - b), [1, 99999]);
});
