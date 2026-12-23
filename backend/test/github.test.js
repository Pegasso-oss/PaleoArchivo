// test/github.test.js — npm test (en backend/)
// Cliente de GitHub del catálogo editorial, con fetch simulado: qué peticiones hace y que nunca fuerza la rama.
const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const github = require('../catalog/github');

let calls;
let responses;
const realFetch = global.fetch;

beforeEach(() => {
  process.env.GITHUB_TOKEN = 'token-de-prueba';
  process.env.GITHUB_REPO = 'dueno/repo';
  process.env.GITHUB_BRANCH = 'main';
  calls = [];
  responses = [];
  global.fetch = async (url, options) => {
    calls.push({ url, method: options.method, headers: options.headers, body: options.body && JSON.parse(options.body) });
    const { status = 200, json = {}, text = '' } = responses.shift() ?? {};
    return { status, ok: status < 300, json: async () => json, text: async () => text };
  };
});

afterEach(() => {
  global.fetch = realFetch;
  delete process.env.GITHUB_TOKEN;
  delete process.env.GITHUB_REPO;
  delete process.env.GITHUB_BRANCH;
});

test('sin token o sin repositorio no hace ninguna petición', async () => {
  delete process.env.GITHUB_TOKEN;
  assert.equal(github.isConfigured(), false);
  await assert.rejects(github.getHead(), (err) => err.code === 'GITHUB_NOT_CONFIGURED');
  assert.equal(calls.length, 0);
});

test('lee la punta de la rama y un archivo, con LF y null si no existe', async () => {
  responses.push({ json: { object: { sha: 'abc' } } }, { json: { tree: { sha: 'tree1' } } });
  assert.deepEqual(await github.getHead(), { sha: 'abc', tree: 'tree1' });
  assert.equal(calls[0].url, 'https://api.github.com/repos/dueno/repo/git/ref/heads/main');
  assert.equal(calls[0].headers.Authorization, 'Bearer token-de-prueba');

  responses.push({ text: 'a\r\nb\n' }, { status: 404 });
  assert.equal(await github.readFile('frontend/src/data/x.js', 'abc'), 'a\nb\n');
  assert.equal(calls[2].url, 'https://api.github.com/repos/dueno/repo/contents/frontend/src/data/x.js?ref=abc');
  assert.equal(await github.readFile('frontend/src/data/no.js', 'abc'), null);
});

test('commit: árbol sobre la base, commit con un padre y rama actualizada sin forzar', async () => {
  responses.push({ json: { sha: 'tree2' } }, { json: { sha: 'commit2' } }, { json: {} });
  const sha = await github.commitFiles({
    head: { sha: 'abc', tree: 'tree1' },
    files: new Map([['frontend/src/data/x.js', 'contenido']]),
    message: 'Mensaje',
  });
  assert.equal(sha, 'commit2');
  assert.deepEqual(calls[0].body, {
    base_tree: 'tree1',
    tree: [{ path: 'frontend/src/data/x.js', mode: '100644', type: 'blob', content: 'contenido' }],
  });
  assert.deepEqual(calls[1].body, { message: 'Mensaje', tree: 'tree2', parents: ['abc'] });
  assert.equal(calls[2].method, 'PATCH');
  assert.deepEqual(calls[2].body, { sha: 'commit2', force: false });
});

test('un error de GitHub se informa con su código', async () => {
  responses.push({ status: 422, text: 'Update is not a fast forward' });
  await assert.rejects(github.getHead(), (err) => err.code === 'GITHUB_ERROR' && err.status === 422 && /fast forward/.test(err.message));
});
