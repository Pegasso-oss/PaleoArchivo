// test/import.test.js — npm test (en backend/)
// Importación del catálogo en Mongo (v0.11, fase 6) con el catálogo real de frontend/src/data, sin base de
// datos: qué se permite importar y que lo importado regenera los archivos idénticos.
const { test, before } = require('node:test');
const assert = require('node:assert/strict');
const { loadCatalogTools } = require('../catalog/tools');
const { planImport, verifyImported, describeExisting } = require('../catalog/importer');

let tools;
let catalog;
let repoFiles;

before(async () => {
  tools = await loadCatalogTools();
  catalog = JSON.parse(JSON.stringify(await tools.buildCatalog()));
  repoFiles = tools.renderFiles(catalog);
});

const plan = (extra = {}) => planImport({ tools, catalog, repoFiles, existing: [], ...extra });

test('con la colección vacía se importan todas las fichas con versión 1', () => {
  const result = plan();
  assert.equal(result.ok, true, result.problemas.join('\n'));
  assert.equal(result.borrar, 0);
  assert.equal(result.docs.length, catalog.fichas.length);
  assert.ok(result.docs.every((d) => d.version === 1 && Number.isInteger(d._id) && d.ficha && d.periodo));
});

test('lo importado, leído de Mongo en cualquier orden, regenera los archivos idénticos', () => {
  const docs = JSON.parse(JSON.stringify(plan().docs)).reverse();
  assert.deepEqual(verifyImported({ tools, docs, repoFiles }), []);
});

test('la comprobación detecta una ficha perdida o cambiada', () => {
  const docs = JSON.parse(JSON.stringify(plan().docs));
  const lost = docs.slice(1);
  assert.ok(verifyImported({ tools, docs: lost, repoFiles }).length > 0);
  docs[0].ficha.longitud = '999 m';
  assert.ok(verifyImported({ tools, docs, repoFiles }).length > 0);
});

test('con documentos antiguos solo se importa con reemplazar', () => {
  const existing = [{ _id: 'abc', name: 'T. rex' }, { _id: 'def', name: 'Stego' }];
  assert.deepEqual(describeExisting(existing), { total: 2, actuales: 0, antiguos: 2, editados: 0 });
  const refused = plan({ existing });
  assert.equal(refused.ok, false);
  assert.match(refused.problemas.join('\n'), /--reemplazar/);
  const allowed = plan({ existing, reemplazar: true });
  assert.equal(allowed.ok, true);
  assert.equal(allowed.borrar, 2);
});

test('una importación anterior sin ediciones se puede repetir con reemplazar', () => {
  const existing = plan().docs;
  assert.equal(plan({ existing, reemplazar: true }).ok, true);
});

test('nunca se reemplaza si hay fichas o revisiones publicadas desde el panel', () => {
  const existing = plan().docs.map((d, i) => (i === 0 ? { ...d, version: 2 } : d));
  const edited = plan({ existing, reemplazar: true });
  assert.equal(edited.ok, false);
  assert.match(edited.problemas.join('\n'), /publicado desde el panel/);
  const withHistory = plan({ existing: plan().docs, reemplazar: true, publishedRevisions: 3 });
  assert.equal(withHistory.ok, false);
  assert.match(withHistory.problemas.join('\n'), /revisiones publicadas/);
});

test('no se importa si los archivos del repositorio no coinciden con el catálogo', () => {
  const changed = new Map(repoFiles);
  const [file, text] = [...changed][0];
  changed.set(file, `${text}// editado a mano\n`);
  const result = plan({ repoFiles: changed });
  assert.equal(result.ok, false);
  assert.match(result.problemas.join('\n'), new RegExp(file.replace('.', '\\.')));
});

test('no se importa un catálogo que no pasa el validador', () => {
  const broken = JSON.parse(JSON.stringify(catalog));
  broken.fichas[0].ficha.dieta = 'Dieta inventada';
  const result = planImport({ tools, catalog: broken, repoFiles: tools.renderFiles(broken), existing: [] });
  assert.equal(result.ok, false);
  assert.match(result.problemas.join('\n'), /Validador/);
});
