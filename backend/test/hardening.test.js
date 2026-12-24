// test/hardening.test.js — npm test (en backend/)
// Registro e inicio de sesión con datos que no son texto, búsqueda de usuarios del panel con texto
// literal y rol de admin guardado en la cuenta al entrar por ADMIN_EMAIL. Sin base de datos.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const limits = require('../middleware/rateLimit');
// Cada prueba empieza con los contadores de intentos a cero.
const resetLimits = () => Object.values(limits).forEach((l) => l.reset?.());
const express = require('express');
const bcrypt = require('bcryptjs');

process.env.JWT_SECRET = 'secreto-de-prueba';
const User = require('../models/User');
const authRoutes = require('../routes/auth');
const adminRoutes = require('../routes/admin');
const notesRoutes = require('../routes/notes');

let server;
let base;
let lookups;
let accounts;

before(() => {
  const app = express();
  app.use(express.json({ limit: '10mb' })); // como server.js
  app.use('/api/auth/notes', notesRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/admin', adminRoutes);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(() => server.close());

beforeEach(() => {
  resetLimits();
  lookups = [];
  accounts = [{
    _id: 'a1', id: 'a1', email: 'duena@example.com', username: 'duena', rol: 'usuario', isAdmin: false,
    password: bcrypt.hashSync('clave-larga', 4),
    save: async function save() { this.saved = true; },
  }];
  User.findOne = async (filter) => {
    lookups.push(filter);
    const email = filter.email ?? filter.$or?.[0]?.email;
    return accounts.find((a) => a.email === email) ?? null;
  };
  User.findById = async (id) => accounts.find((a) => a.id === id) ?? null;
  delete process.env.ADMIN_EMAIL;
});

const post = (path, body) => fetch(`${base}${path}`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});

test('registro: objetos en vez de texto, campos vacíos o contraseña corta dan 400 sin tocar la base', async () => {
  const cases = [
    [{ username: 'x', email: { $ne: null }, password: 'clave-larga' }, 'MISSING_FIELDS'],
    [{ username: { $gt: '' }, email: 'a@b.com', password: 'clave-larga' }, 'MISSING_FIELDS'],
    [{ username: 'x', email: 'a@b.com' }, 'MISSING_FIELDS'],
    [{ username: 'x', email: 'a@b.com', password: '123' }, 'PASSWORD_TOO_SHORT'],
  ];
  for (const [body, code] of cases) {
    const res = await post('/auth/register', body);
    assert.equal(res.status, 400, JSON.stringify(body));
    assert.equal((await res.json()).code, code);
  }
  assert.equal(lookups.length, 0);
});

test('registro: el correo se compara en minúsculas', async () => {
  const res = await post('/auth/register', { username: 'otra', email: 'DUENA@example.com', password: 'clave-larga' });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).code, 'EMAIL_TAKEN');
  assert.equal(lookups[0].email, 'duena@example.com');
});

test('inicio de sesión: un objeto como identificador da 400, no un error del servidor', async () => {
  const res = await post('/auth/login', { identifier: { $ne: null }, password: 'x' });
  assert.equal(res.status, 400);
  assert.equal(lookups.length, 0);
});

test('panel: la cuenta de ADMIN_EMAIL guarda el rol de admin al entrar', async () => {
  process.env.ADMIN_EMAIL = 'duena@example.com';
  const res = await post('/admin/login', { email: 'duena@example.com', password: 'clave-larga' });
  assert.equal(res.status, 200);
  assert.equal(accounts[0].rol, 'admin');
  assert.equal(accounts[0].isAdmin, true);
  assert.equal(accounts[0].saved, true);
  // Sin ADMIN_EMAIL, la cuenta sigue siendo admin por su rol guardado.
  delete process.env.ADMIN_EMAIL;
  const again = await post('/admin/login', { email: 'duena@example.com', password: 'clave-larga' });
  assert.equal((await again.json()).rol, 'admin');
});

test('panel: la búsqueda de usuarios trata el texto como literal', async () => {
  process.env.ADMIN_EMAIL = 'duena@example.com';
  const { token } = await (await post('/admin/login', { email: 'duena@example.com', password: 'clave-larga' })).json();
  let filter;
  User.find = (f) => {
    filter = f;
    const q = { select: () => q, sort: () => q, skip: () => q, limit: async () => [] };
    return q;
  };
  User.countDocuments = async () => 0;
  const res = await fetch(`${base}/admin/users?q=${encodeURIComponent('(a+)+$.*')}`, { headers: { 'x-auth-token': token } });
  assert.equal(res.status, 200);
  const re = filter.$or[0].username;
  assert.equal(re.test('(a+)+$.*'), true);
  assert.equal(re.test('aaaa'), false);
});

test('ranking semanal: personas distintas por ficha en los últimos días, con límites a los parámetros', async () => {
  let pipeline;
  User.aggregate = async (p) => { pipeline = p; return [{ id: '201', count: 3 }]; };
  const res = await fetch(`${base}/auth/top-visited?days=999&limit=5000`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), [{ id: '201', count: 3 }]);
  const since = pipeline.find((stage) => stage.$match)?.$match['history.visitedAt'].$gte;
  const days = (Date.now() - since.getTime()) / 86400000;
  assert.ok(days > 30.9 && days < 31.1, `días: ${days}`);
  assert.equal(pipeline.find((stage) => stage.$limit).$limit, 100);
  // Primero agrupa por persona y ficha: quien abre la misma ficha varias veces cuenta una.
  const groups = pipeline.filter((stage) => stage.$group);
  assert.deepEqual(groups[0].$group._id, { user: '$_id', animal: '$history.animalId' });
  await fetch(`${base}/auth/top-visited`);
  const defaultDays = (Date.now() - pipeline.find((stage) => stage.$match).$match['history.visitedAt'].$gte.getTime()) / 86400000;
  assert.ok(defaultDays > 6.9 && defaultDays < 7.1);
});

test('límite de intentos: el 11.º inicio de sesión en 15 minutos desde la misma IP recibe 429', async () => {
  for (let i = 0; i < 10; i++) {
    const res = await post('/auth/login', { identifier: 'duena@example.com', password: 'otra-clave' });
    assert.notEqual(res.status, 429, `intento ${i + 1}`);
  }
  const blocked = await post('/auth/login', { identifier: 'duena@example.com', password: 'clave-larga' });
  assert.equal(blocked.status, 429);
  assert.equal((await blocked.json()).code, 'TOO_MANY_REQUESTS');
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
  // El límite del panel es aparte.
  assert.notEqual((await post('/admin/login', { email: 'duena@example.com', password: 'clave-larga' })).status, 429);
});

test('perfil: avatar solo imagen o https, el que no cambia se acepta, y biografía de hasta 300', async () => {
  const jwt = require('jsonwebtoken');
  const token = jwt.sign({ user: { id: 'a1' } }, process.env.JWT_SECRET);
  const big = `data:image/png;base64,${'A'.repeat(600 * 1024)}`;
  accounts[0].avatar = big; // avatar grande de antes del límite
  accounts[0].bio = '';
  accounts[0].toObject = function toObject() { return { ...this }; };
  const put = (body) => fetch(`${base}/auth/user/a1`, {
    method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body),
  });
  assert.equal((await put({ bio: 'Hola', avatar: big })).status, 200, 'avatar sin cambios');
  for (const avatar of ['javascript:alert(1)', 'http://x.org/a.png', 'data:image/svg+xml;base64,PHN2Zz4=', big.replace('AAAA', 'AA"A')]) {
    const res = await put({ avatar });
    assert.equal(res.status, 400, avatar.slice(0, 40));
    assert.equal((await res.json()).code, 'INVALID_AVATAR');
  }
  assert.equal((await put({ avatar: 'data:image/webp;base64,UklGRg==' })).status, 200);
  assert.equal((await put({ avatar: 'https://i.ytimg.com/vi/x/maxresdefault.jpg' })).status, 200);
  assert.equal((await put({ avatar: '' })).status, 200);
  const long = await put({ bio: 'x'.repeat(301) });
  assert.equal(long.status, 400);
  assert.equal((await long.json()).code, 'BIO_TOO_LONG');
});

test('notas, favoritos e historial: identificador de ficha válido, textos recortados y tope por cuenta', async () => {
  const jwt = require('jsonwebtoken');
  const token = jwt.sign({ user: { id: 'a1' } }, process.env.JWT_SECRET);
  const send = (method, path, body) => fetch(`${base}${path}`, {
    method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body),
  });
  const code = async (res) => [res.status, (await res.json()).code];

  // Identificadores inventados o que no son texto
  assert.deepEqual(await code(await send('POST', '/auth/favorites/add', { userId: 'a1', dinoId: { $gt: '' }, nombre: 'x' })), [400, 'INVALID_ID']);
  assert.deepEqual(await code(await send('POST', '/auth/history/add', { userId: 'a1', animalId: 'a'.repeat(41) })), [400, 'INVALID_ID']);
  assert.deepEqual(await code(await send('PUT', `/auth/notes/${'x%20y'}`, { text: 'hola' })), [400, 'INVALID_ID']);
  // Nota que no es texto: antes daba 500
  assert.deepEqual(await code(await send('PUT', '/auth/notes/114', { text: 42 })), [400, 'NOTE_TEXT_REQUIRED']);

  // Nota válida con un nombre larguísimo: se guarda recortado
  accounts[0].notes = [];
  assert.equal((await send('PUT', '/auth/notes/114', { text: 'hola', animalNombre: 'n'.repeat(5000) })).status, 200);
  assert.equal(accounts[0].notes[0].animalNombre.length, 100);

  // Tope de notas por cuenta
  accounts[0].notes = Array.from({ length: 1000 }, (_, i) => ({ animalId: `f${i}`, text: 't' }));
  assert.deepEqual(await code(await send('PUT', '/auth/notes/nueva', { text: 'hola' })), [400, 'LIMIT_REACHED']);
  // Editar una que ya existe sigue funcionando
  assert.equal((await send('PUT', '/auth/notes/f3', { text: 'otra' })).status, 200);
});

test('perfil y contraseña: datos que no son texto dan 400, y la contraseña actual tiene límite de intentos', async () => {
  const jwt = require('jsonwebtoken');
  const token = jwt.sign({ user: { id: 'a1' } }, process.env.JWT_SECRET);
  accounts[0].toObject = function toObject() { return { ...this }; };
  const send = (method, path, body) => fetch(`${base}${path}`, {
    method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body),
  });
  lookups = [];
  assert.equal((await send('PUT', '/auth/user/a1', { username: { $ne: null }, email: { $gt: '' } })).status, 200);
  assert.equal(lookups.length, 0, 'un objeto no llega a la búsqueda');
  assert.equal(accounts[0].username, 'duena');

  assert.equal((await send('PUT', '/auth/user/a1/password', { currentPassword: { $ne: 1 }, newPassword: 'nueva-clave' })).status, 400);
  assert.equal((await send('DELETE', '/auth/user/a1', { password: ['x'] })).status, 400);
  for (let i = 0; i < 8; i++) {
    assert.notEqual((await send('PUT', '/auth/user/a1/password', { currentPassword: 'mala', newPassword: 'nueva-clave' })).status, 429);
  }
  assert.equal((await send('PUT', '/auth/user/a1/password', { currentPassword: 'mala', newPassword: 'nueva-clave' })).status, 429);
});
