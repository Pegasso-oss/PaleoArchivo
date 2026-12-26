// test/beta.test.js — npm test (en backend/)
// Beta cerrada de Android: cualquiera se apunta con su correo, la respuesta no revela si ya estaba y
// solo un administrador del panel ve la lista. Mongo se sustituye en memoria.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const jwt = require('jsonwebtoken');
const limits = require('../middleware/rateLimit');

process.env.JWT_SECRET = 'secreto-de-prueba';
const User = require('../models/User');
const BetaTester = require('../models/BetaTester');
const betaRoutes = require('../routes/beta');

let rows;
let granted;
let server;
let base;
const accounts = { a1: { _id: 'a1', email: 'admin@example.com', rol: 'admin' }, e1: { _id: 'e1', email: 'ed@example.com', rol: 'editor' } };
const panelToken = (id) => jwt.sign({ user: { id }, panel: true }, process.env.JWT_SECRET);
const signUp = (body) => fetch(`${base}/testers`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

before(() => {
  User.findById = async (id) => accounts[id] ?? null;
  BetaTester.updateOne = async ({ email }, { $setOnInsert }) => {
    if (rows.some((r) => r.email === email)) return { upsertedCount: 0 };
    rows.push({ _id: 'b'.repeat(23) + rows.length, ...$setOnInsert, anadido: false });
    return { upsertedCount: 1 };
  };
  BetaTester.find = (query = {}) => {
    const ids = query._id?.$in;
    const found = ids ? rows.filter((r) => ids.includes(r._id)) : rows;
    return { sort: () => ({ lean: async () => found }), lean: async () => found };
  };
  BetaTester.updateMany = async ({ _id: { $in: ids } }, { $set }) => {
    rows.filter((r) => ids.includes(r._id)).forEach((r) => Object.assign(r, $set));
  };
  User.updateMany = async (query, update) => {
    granted.push({ query, update });
    return { modifiedCount: query.email.$in.length };
  };
  const app = express();
  app.use(express.json());
  app.use('/api/beta', betaRoutes);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/beta`;
});
after(() => server.close());
beforeEach(() => {
  rows = [];
  granted = [];
  Object.values(limits).forEach((l) => l.reset?.());
});

test('se apunta un correo válido, en minúsculas y con su idioma', async () => {
  const res = await signUp({ email: '  Ana.Paleo@Gmail.com ', idioma: 'fr' });
  assert.equal(res.status, 201);
  assert.deepEqual(rows.map(({ email, idioma }) => ({ email, idioma })), [{ email: 'ana.paleo@gmail.com', idioma: 'fr' }]);
});

test('apuntarse dos veces da la misma respuesta y no duplica', async () => {
  const first = await signUp({ email: 'ana@gmail.com' });
  const second = await signUp({ email: 'ANA@gmail.com' });
  assert.equal(first.status, 201);
  assert.equal(second.status, 201);
  assert.deepEqual(await first.json(), await second.json());
  assert.equal(rows.length, 1);
  assert.equal(rows[0].idioma, 'es');
});

test('rechaza correos no válidos y no guarda lo que llega por el campo trampa', async () => {
  for (const email of ['', 'sin-arroba', 'a@b', 'a b@gmail.com', '<x>@gmail.com', `${'a'.repeat(250)}@gmail.com`, 42]) {
    limits.betaLimit.reset();
    const res = await signUp({ email });
    assert.equal(res.status, 400, String(email));
  }
  const bot = await signUp({ email: 'bot@gmail.com', web: 'http://spam' });
  assert.equal(bot.status, 201);
  assert.equal(rows.length, 0);
});

test('limita cuántas veces se puede apuntar una misma IP', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await signUp({ email: `t${i}@gmail.com` })).status, 201);
  assert.equal((await signUp({ email: 't6@gmail.com' })).status, 429);
});

test('la lista solo la ve un administrador del panel', async () => {
  await signUp({ email: 'ana@gmail.com' });
  assert.equal((await fetch(`${base}/testers`)).status, 401);
  const editor = await fetch(`${base}/testers`, { headers: { 'x-auth-token': panelToken('e1') } });
  assert.equal(editor.status, 403);
  const admin = await fetch(`${base}/testers`, { headers: { 'x-auth-token': panelToken('a1') } });
  assert.equal(admin.status, 200);
  assert.deepEqual((await admin.json()).map((r) => r.email), ['ana@gmail.com']);
});

test('marcar como añadidos da el logro de tester a las cuentas con ese correo', async () => {
  await signUp({ email: 'ana@gmail.com' });
  await signUp({ email: 'luis@gmail.com' });
  const res = await fetch(`${base}/testers/anadidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-auth-token': panelToken('a1') },
    body: JSON.stringify({ ids: [rows[0]._id, 'no-es-un-id'] }),
  });
  assert.equal(res.status, 200);
  assert.equal((await res.json()).logros, 1);
  assert.deepEqual(rows.map((r) => r.anadido), [true, false]);
  assert.deepEqual(granted[0].query.email, { $in: ['ana@gmail.com'] });
  assert.equal(granted[0].query['achievements.id'].$ne, 'beta_tester');
  assert.equal(granted[0].update.$push.achievements.id, 'beta_tester');
});

test('el admin añade varios correos a mano; los repetidos y los no válidos se cuentan aparte', async () => {
  await signUp({ email: 'ana@gmail.com' });
  const add = (token, body) => fetch(`${base}/testers/manual`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
    body: JSON.stringify(body),
  });
  assert.equal((await add(panelToken('e1'), { emails: 'x@gmail.com' })).status, 403);
  const res = await add(panelToken('a1'), { emails: 'Ana@gmail.com, luis@gmail.com\nmal-correo; luis@gmail.com  eva@gmail.com', idioma: 'it' });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, nuevos: 2, repetidos: 1, invalidos: ['mal-correo'] });
  assert.deepEqual(rows.map((r) => `${r.email}:${r.idioma}`), ['ana@gmail.com:es', 'luis@gmail.com:it', 'eva@gmail.com:it']);
});
