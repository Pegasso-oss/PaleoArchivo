// test/suggestions.test.js — npm test (en backend/)
// Sugerencias de especies: el texto del usuario llega escapado al correo, la foto solo se acepta como
// imagen en base64 y el Ediacárico es un período válido. Resend y Mongo se sustituyen en memoria.
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const limits = require('../middleware/rateLimit');
// Cada prueba empieza con los contadores de intentos a cero.
const resetLimits = () => Object.values(limits).forEach((l) => l.reset?.());
const path = require('path');
const express = require('express');
const jwt = require('jsonwebtoken');

process.env.JWT_SECRET = 'secreto-de-prueba';

// Resend simulado: guarda los correos en vez de enviarlos.
const sent = [];
const resendPath = require.resolve('resend');
require.cache[resendPath] = {
  id: resendPath, filename: resendPath, loaded: true,
  exports: { Resend: class { constructor() { this.emails = { send: async (mail) => { sent.push(mail); return { id: 'x' }; } }; } } },
};

const User = require('../models/User');
const suggestionsRoutes = require(path.join('..', 'routes', 'suggestions'));

let server;
let base;
let saved;
const token = jwt.sign({ user: { id: 'u1' } }, process.env.JWT_SECRET);
const post = (body) => fetch(base, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  body: JSON.stringify(body),
});

before(() => {
  User.findById = (id) => {
    const doc = {
      username: '<b>usuario</b>', email: 'u@example.com', suggestions: [], achievements: [],
      save: async () => { saved = doc; },
    };
    const result = Promise.resolve(id === 'u1' ? doc : null);
    result.select = async () => doc;
    return result;
  };
  const app = express();
  app.use(express.json({ limit: '10mb' }));
  app.use('/api/auth/suggestions', suggestionsRoutes);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api/auth/suggestions`;
});
after(() => server.close());
beforeEach(() => {
  resetLimits();
  sent.length = 0;
  saved = null;
});

test('el texto del usuario va escapado en el correo, también el asunto sin saltos de línea', async () => {
  const res = await post({ nombre: 'Rex <img src=x onerror=alert(1)>\nBcc: otro', periodo: 'Cretácico', fuente: '<a href="javascript:x">fuente</a>' });
  assert.equal(res.status, 200);
  const [mail] = sent;
  assert.doesNotMatch(mail.html, /<img src=x/);
  assert.match(mail.html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(mail.html, /&lt;a href=&quot;javascript:x&quot;&gt;/);
  assert.match(mail.html, /&lt;b&gt;usuario&lt;\/b&gt;/);
  assert.doesNotMatch(mail.subject, /[\r\n]/);
  assert.equal(saved.suggestions[0].periodo, 'Cretácico');
});

test('el Ediacárico es un período válido', async () => {
  assert.equal((await post({ nombre: 'Kimberella', periodo: 'Ediacárico' })).status, 200);
});

test('foto: solo imágenes en base64; cualquier otra cosa se rechaza sin enviar nada', async () => {
  const png = 'data:image/png;base64,iVBORw0KGgo=';
  assert.equal((await post({ nombre: 'A', periodo: 'Jurásico', foto: png })).status, 200);
  assert.match(sent[0].html, /<img src="data:image\/png;base64,iVBORw0KGgo="/);
  sent.length = 0;
  for (const foto of ['javascript:alert(1)', 'https://example.com/x.png', 'data:image/svg+xml;base64,PHN2Zz4=', 'data:image/png;base64,abc" onerror="x']) {
    const res = await post({ nombre: 'A', periodo: 'Jurásico', foto });
    assert.equal(res.status, 400, foto);
    assert.equal((await res.json()).code, 'INVALID_PHOTO');
  }
  assert.equal(sent.length, 0);
});

test('límites del formulario y campos obligatorios', async () => {
  assert.equal((await post({ nombre: 'x'.repeat(101), periodo: 'Jurásico' })).status, 400);
  assert.equal((await post({ nombre: 'A', periodo: 'Jurásico', fuente: 'x'.repeat(401) })).status, 400);
  assert.equal((await post({ nombre: '   ', periodo: 'Jurásico' })).status, 400);
  assert.equal((await post({ nombre: 'A', periodo: 'Precámbrico' })).status, 400);
  assert.equal((await post({ nombre: { $gt: '' }, periodo: 'Jurásico' })).status, 400);
});
