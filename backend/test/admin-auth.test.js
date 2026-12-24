// test/admin-auth.test.js — npm test (en backend/)
// Inicio de sesión del panel por cuenta y roles (v0.11, fase 3). No usa base de datos: las consultas
// del modelo User se sustituyen por cuentas de prueba en memoria.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const limits = require('../middleware/rateLimit');
// Cada prueba empieza con los contadores de intentos a cero.
const resetLimits = () => Object.values(limits).forEach((l) => l.reset?.());
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

process.env.JWT_SECRET = 'secreto-de-prueba';
const User = require('../models/User');
const Revision = require('../models/Revision');
const { effectiveRole } = require('../utils/roles');
const adminRoutes = require('../routes/admin');

const PASSWORD = 'clave-de-prueba';
let accounts;
let server;
let base;

const account = (id, email, extra = {}) => ({
  _id: id, id, email, username: email.split('@')[0], password: bcrypt.hashSync(PASSWORD, 4),
  save: async () => {}, // el login guarda el rol de admin en la cuenta
  ...extra,
});

before(async () => {
  User.findOne = async ({ email }) => accounts.find((a) => a.email === email) ?? null;
  User.findById = async (id) => accounts.find((a) => a.id === id) ?? null;
  User.findByIdAndUpdate = (id, update) => ({
    select: async () => {
      const found = accounts.find((a) => a.id === id);
      if (found) Object.assign(found, update);
      return found ?? null;
    },
  });
  const app = express();
  app.use(express.json());
  app.use('/api/admin', adminRoutes);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/admin`;
});

after(() => server.close());

beforeEach(() => {
  resetLimits();
  delete process.env.ADMIN_EMAIL;
  accounts = [
    account('u1', 'normal@example.com'),
    account('u2', 'editor@example.com', { rol: 'editor' }),
    account('u3', 'admin@example.com', { rol: 'admin' }),
    account('u4', 'antiguo@example.com', { isAdmin: true }),
    account('u5', 'duena@example.com'),
  ];
});

const post = (path, body, token) => fetch(`${base}${path}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', ...(token && { 'x-auth-token': token }) },
  body: JSON.stringify(body),
});
const put = (path, body, token) => fetch(`${base}${path}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
  body: JSON.stringify(body),
});
const login = async (email, password = PASSWORD) => post('/login', { email, password });
const tokenOf = async (email) => (await (await login(email)).json()).token;

test('rol efectivo: campo rol, isAdmin heredado y ADMIN_EMAIL', () => {
  assert.equal(effectiveRole({ email: 'a@x.com' }), 'usuario');
  assert.equal(effectiveRole({ email: 'a@x.com', rol: 'editor' }), 'editor');
  assert.equal(effectiveRole({ email: 'a@x.com', isAdmin: true }), 'admin');
  process.env.ADMIN_EMAIL = ' A@X.com ';
  assert.equal(effectiveRole({ email: 'a@x.com' }), 'admin');
  assert.equal(effectiveRole({ email: 'b@x.com', rol: 'inventado' }), 'usuario');
});

test('login: contraseña o correo erróneos dan el mismo 401', async () => {
  const wrongPassword = await login('admin@example.com', 'otra');
  const unknown = await login('nadie@example.com');
  assert.equal(wrongPassword.status, 401);
  assert.equal(unknown.status, 401);
  assert.deepEqual(await wrongPassword.json(), await unknown.json());
  assert.equal((await post('/login', {})).status, 401);
});

test('login: una cuenta normal recibe 403; editor y admin, un token con su id', async () => {
  assert.equal((await login('normal@example.com')).status, 403);
  for (const [email, rol] of [['editor@example.com', 'editor'], ['admin@example.com', 'admin'], ['antiguo@example.com', 'admin']]) {
    const res = await login(email.toUpperCase());
    assert.equal(res.status, 200, email);
    const body = await res.json();
    assert.equal(body.rol, rol);
    const decoded = jwt.verify(body.token, process.env.JWT_SECRET);
    assert.equal(decoded.user.id, accounts.find((a) => a.email === email).id);
    assert.equal(decoded.panel, true);
  }
});

test('ADMIN_EMAIL convierte en admin la cuenta con ese correo', async () => {
  assert.equal((await login('duena@example.com')).status, 403);
  process.env.ADMIN_EMAIL = 'duena@example.com';
  const res = await login('duena@example.com');
  assert.equal(res.status, 200);
  assert.equal((await res.json()).rol, 'admin');
});

test('rutas del panel: solo admin; el editor recibe 403', async () => {
  const adminToken = await tokenOf('admin@example.com');
  const editorToken = await tokenOf('editor@example.com');
  const target = '/users/u1/rol';
  assert.equal((await put(target, { rol: 'editor' }, editorToken)).status, 403);
  const res = await put(target, { rol: 'editor' }, adminToken);
  assert.equal(res.status, 200);
  assert.equal(accounts[0].rol, 'editor');
  assert.equal(accounts[0].isAdmin, false);
});

test('tokens rechazados: sin token, credencial compartida antigua, token de la web y firma falsa', async () => {
  const legacy = jwt.sign({ isAdmin: true }, process.env.JWT_SECRET);
  const webToken = jwt.sign({ user: { id: 'u3' } }, process.env.JWT_SECRET);
  const forged = jwt.sign({ user: { id: 'u3' }, panel: true }, 'otro-secreto');
  assert.equal((await put('/users/u1/rol', { rol: 'editor' })).status, 401);
  for (const token of [legacy, webToken, forged]) {
    assert.equal((await put('/users/u1/rol', { rol: 'editor' }, token)).status, 401);
  }
});

test('quitar el rol cierra el panel al momento, aunque el token siga vigente', async () => {
  const token = await tokenOf('editor@example.com');
  accounts[1].rol = 'admin';
  assert.equal((await put('/users/u1/rol', { rol: 'editor' }, token)).status, 200);
  accounts[1].rol = 'usuario';
  assert.equal((await put('/users/u1/rol', { rol: 'admin' }, token)).status, 403);
});

test('cambio de rol: valor no válido y el propio rol se rechazan', async () => {
  const token = await tokenOf('admin@example.com');
  assert.equal((await put('/users/u1/rol', { rol: 'superadmin' }, token)).status, 400);
  assert.equal((await put('/users/u3/rol', { rol: 'usuario' }, token)).status, 400);
  assert.equal(accounts[2].rol, 'admin');
  assert.equal((await put('/users/nadie/rol', { rol: 'editor' }, token)).status, 404);
});

test('revisión: no se publica sin fuente, resumen y revisor', async () => {
  const autor = new mongoose.Types.ObjectId();
  const base = { animalId: 201, datos: { periodo: 'ediacarico', ficha: { nombre: 'IKARIA' } }, autor };
  // validate() es lo que ejecuta save(); validateSync() no corre el hook pre('validate').
  await new Revision(base).validate();
  await assert.rejects(new Revision({ ...base, estado: 'publicada' }).validate(), /fuente/);
  await assert.rejects(new Revision({
    ...base, estado: 'publicada', revisor: autor,
    fuentes: [{ titulo: 'Evans et al. (2020)', url: 'https://doi.org/10.1073/pnas.2001045117' }],
  }).validate(), /resumen/);
  const ok = new Revision({
    ...base, estado: 'publicada', resumen: 'Longitud corregida', revisor: autor, autoaprobada: true,
    fuentes: [{ titulo: 'Evans et al. (2020)', url: 'https://doi.org/10.1073/pnas.2001045117' }],
  });
  await ok.validate();
  await assert.rejects(new Revision({ ...base, fuentes: [{ titulo: 'x', url: 'ftp://x' }] }).validate());
});
