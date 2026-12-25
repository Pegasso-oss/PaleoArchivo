// test/catalog.test.js — npm test (en backend/)
// Publicación de revisiones (v0.11, fase 4) con el catálogo real de frontend/src/data. Mongo y GitHub
// se sustituyen por versiones en memoria: el repositorio simulado empieza con los archivos que genera
// el catálogo, como estará tras la importación de la fase 6.
const { test, before, beforeEach, after } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'secreto-de-prueba';
const Animal = require('../models/Animal');
const User = require('../models/User');
const Revision = require('../models/Revision');
const github = require('../catalog/github');
const { loadCatalogTools } = require('../catalog/tools');
const { publishRevision, checkRevision, DATA_PATH } = require('../catalog/service');
const catalogRoutes = require('../routes/catalog');

let tools;
let original;      // catálogo leído de frontend/src/data
let docs;          // colección animals simulada
let repo;          // archivos del repositorio simulado
let commits;

const clone = (value) => structuredClone(value);
const ficha = (id) => docs.find((d) => d._id === id);
const revisionFor = (id, change = (f) => f, extra = {}) => {
  const doc = clone(ficha(id));
  return {
    _id: 'rev1', animalId: id, baseVersion: doc.version, resumen: 'Cambio de prueba',
    fuentes: [{ titulo: 'Fuente', url: 'https://example.com' }],
    datos: change({ periodo: doc.periodo, ficha: doc.ficha, coords: doc.coords, articulos: doc.articulos }),
    ...extra,
  };
};

before(async () => {
  tools = await loadCatalogTools();
  original = await tools.buildCatalog();
  Animal.find = () => ({ lean: async () => clone(docs) });
  Animal.findById = (id) => ({ lean: async () => clone(docs.find((d) => d._id === id) ?? null) });
  Animal.countDocuments = async () => docs.length;
  Animal.replaceOne = async (filter, doc) => {
    docs = [...docs.filter((d) => d._id !== filter._id), clone(doc)];
  };
  github.getHead = async () => ({ sha: `sha${commits.length}`, tree: 'tree' });
  github.readFile = async (file) => repo.get(file) ?? null;
  github.commitFiles = async ({ files, message }) => {
    for (const [file, text] of files) repo.set(file, text);
    commits.push({ files: [...files.keys()], message });
    return `commit${commits.length}`;
  };
});

beforeEach(() => {
  docs = original.fichas.map((f) => ({ ...clone(f), version: 1 }));
  repo = new Map([...tools.renderFiles(original)].map(([file, text]) => [`${DATA_PATH}${file}`, text]));
  commits = [];
});

test('publicar un cambio válido: un commit con el archivo que cambia y la versión sube', async () => {
  const result = await publishRevision(revisionFor(201, (d) => ({ ...d, ficha: { ...d.ficha, longitud: '2 - 7 mm' } })));
  assert.equal(result.ok, true);
  assert.equal(result.version, 2);
  assert.deepEqual(result.files, ['ediacarico.js']);
  assert.equal(commits.length, 1);
  assert.match(commits[0].message, /^Catálogo: IKARIA \(versión 2\): Cambio de prueba/);
  assert.match(commits[0].message, /Fuente: Fuente <https:\/\/example.com>/);
  assert.match(repo.get(`${DATA_PATH}ediacarico.js`), /longitud: "2 - 7 mm"/);
  assert.equal(ficha(201).version, 2);
  assert.equal(ficha(201).ficha.longitud, '2 - 7 mm');
});

test('la ficha publicada y el repositorio siguen haciendo ida y vuelta tras publicar', async () => {
  await publishRevision(revisionFor(201, (d) => ({ ...d, ficha: { ...d.ficha, longitud: '2 - 7 mm' } })));
  const fromMongo = { formato: 1, periodos: original.periodos, fichas: docs };
  for (const [file, text] of tools.renderFiles(fromMongo)) assert.equal(repo.get(`${DATA_PATH}${file}`), text, file);
});

test('un cambio que rompe la validación no publica y devuelve los errores', async () => {
  const result = await publishRevision(revisionFor(201, (d) => ({ ...d, ficha: { ...d.ficha, dieta: 'Inventada' } })));
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => /Dieta desconocida/.test(e.message)));
  assert.equal(commits.length, 0);
  assert.equal(ficha(201).version, 1);
});

test('renombrar una ficha detecta los enlaces rotos en otras fichas', async () => {
  const { errors } = await checkRevision(revisionFor(114, (d) => ({ ...d, ficha: { ...d.ficha, nombre: 'DICKINSONIA2' } })));
  assert.ok(errors.some((e) => e.nombre === 'CHARNIA' && /\[\[Dickinsonia\]\]/.test(e.message)));
});

test('un nombre de campo con código se rechaza antes de escribir nada', async () => {
  const result = await publishRevision(revisionFor(201, (d) => ({ ...d, ficha: { ...d.ficha, ['x: 1}; alert(1); ({y']: 1 } })));
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.grupo === 'formato'));
  assert.equal(commits.length, 0);
});

test('conflictos: versión desfasada y repositorio editado fuera del panel', async () => {
  await assert.rejects(publishRevision(revisionFor(201, (d) => d, { baseVersion: 0 })), (err) => err.status === 409);
  repo.set(`${DATA_PATH}ediacarico.js`, `${repo.get(`${DATA_PATH}ediacarico.js`)}// editado a mano\n`);
  await assert.rejects(
    publishRevision(revisionFor(201, (d) => ({ ...d, ficha: { ...d.ficha, longitud: '2 - 7 mm' } }))),
    (err) => err.status === 409 && err.file === 'ediacarico.js',
  );
  assert.equal(commits.length, 0);
});

test('una revisión que no cambia nada no hace commit', async () => {
  await assert.rejects(publishRevision(revisionFor(201)), /no cambia nada/);
});

test('mover una ficha de período cambia los dos períodos, sus artículos y las coordenadas', async () => {
  const result = await publishRevision(revisionFor(201, (d) => ({ ...d, periodo: 'cambrico', ficha: { ...d.ficha, era: 'Cámbrico' } })));
  assert.equal(result.ok, true, JSON.stringify(result.errors?.slice(0, 3)));
  for (const file of ['ediacarico.js', 'cambrico.js', 'articles/es/ediacarico.js', 'articles/es/cambrico.js', 'animalCoords.js']) {
    assert.ok(result.files.includes(file), file);
  }
  const moved = ficha(201);
  assert.equal(moved.periodo, 'cambrico');
  assert.equal(moved.orden, Math.max(...docs.filter((d) => d.periodo === 'cambrico' && d._id !== 201).map((d) => d.orden)) + 1);
});

test('catálogo vacío en Mongo: no se publica', async () => {
  const revision = revisionFor(201, (d) => ({ ...d, ficha: { ...d.ficha, longitud: '2 - 7 mm' } }));
  docs = [];
  await assert.rejects(publishRevision(revision), /vacío/);
});

// ── Rutas ───────────────────────────────────────────────────────────────────
let server;
let base;
const users = {
  e1: { _id: 'e1', email: 'editor@example.com', rol: 'editor' },
  a1: { _id: 'a1', email: 'admin@example.com', rol: 'admin' },
};
const tokenFor = (id) => jwt.sign({ user: { id }, panel: true }, process.env.JWT_SECRET);
const call = (method, path, token, body) => fetch(`${base}${path}`, {
  method,
  headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
  body: body ? JSON.stringify(body) : undefined,
});

before(() => {
  User.findById = async (id) => users[id] ?? null;
  const app = express();
  app.use(express.json());
  app.use('/api/admin/catalog', catalogRoutes);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/admin/catalog`;
});
after(() => server.close());

test('estado: el editor ve que las herramientas del catálogo cargan', async () => {
  const res = await call('GET', '/status', tokenFor('e1'));
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.herramientas.ok, true);
  assert.equal(body.herramientas.periodos, 17);
  assert.equal(body.fichasEnMongo, docs.length);
});

test('rutas: cuerpo mal formado da 400 y un editor no puede aprobar', async () => {
  const bad = await call('POST', '/revisions', tokenFor('e1'), { animalId: 'x', periodo: 'ediacarico', ficha: {} });
  assert.equal(bad.status, 400);
  const created = [];
  Revision.create = async (data) => { created.push(data); return { _id: 'r1', ...data }; };
  const ok = await call('POST', '/revisions', tokenFor('e1'), {
    animalId: 201, periodo: 'ediacarico', ficha: { nombre: 'IKARIA' }, resumen: ' Cambio ', fuentes: [{ titulo: 't', url: 'https://x.org', extra: 1 }],
  });
  assert.equal(ok.status, 201);
  assert.equal(created[0].autor, 'e1');
  assert.equal(created[0].baseVersion, 1);
  assert.equal(created[0].resumen, 'Cambio');
  assert.deepEqual(created[0].fuentes, [{ titulo: 't', url: 'https://x.org' }]);
  assert.equal((await call('POST', '/revisions/000000000000000000000000/aprobar', tokenFor('e1'))).status, 403);
});

// ── Historial público ───────────────────────────────────────────────────────
test('historial público: solo publicadas, sin autor ni revisor, con la versión que se publicó', async () => {
  const publicRoutes = require('../routes/publicCatalog');
  let query;
  Revision.find = (filter, projection) => {
    query = { filter, projection };
    const rows = [{ baseVersion: 1, resumen: 'Longitud corregida', fuentes: [{ titulo: 'T', url: 'https://x.org', _id: 'interno' }], publicadaEn: '2026-12-24T10:00:00Z', commit: 'abc' },
      { baseVersion: 0, resumen: 'Revisión de la v0.10', fuentes: [], publicadaEn: '2026-12-22T10:00:00Z', commit: 'def', origen: 'v0.10', cambios: [{ campo: 'dieta', antes: 'Carnívoro', despues: 'Omnívoro' }] }];
    const q = { sort: () => q, limit: () => q, lean: async () => rows };
    return q;
  };
  const app = express();
  app.use('/api/catalog', publicRoutes);
  const srv = app.listen(0);
  const url = `http://127.0.0.1:${srv.address().port}/api/catalog/history`;
  try {
    assert.equal((await fetch(`${url}/abc`)).status, 400);
    const res = await fetch(`${url}/201`);
    assert.equal(res.status, 200);
    assert.deepEqual(query.filter, { animalId: 201, estado: 'publicada' });
    assert.equal('autor' in query.projection || 'revisor' in query.projection, false);
    assert.deepEqual(await res.json(), [{ version: 2, resumen: 'Longitud corregida', fuentes: [{ titulo: 'T', url: 'https://x.org' }], fecha: '2026-12-24T10:00:00Z', commit: 'abc' },
      { version: 1, resumen: 'Revisión de la v0.10', fuentes: [], fecha: '2026-12-22T10:00:00Z', commit: 'def', origen: 'v0.10', cambios: [{ campo: 'dieta', antes: 'Carnívoro', despues: 'Omnívoro' }] }]);
  } finally {
    srv.close();
  }
});
