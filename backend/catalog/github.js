// catalog/github.js — escribe en el repositorio los archivos de datos generados (v0.11, opción A).
// Usa la API de GitHub con un token de permisos finos (GITHUB_TOKEN) limitado a este repositorio y con
// permiso de escritura de contenidos. El commit va encima de la punta de la rama y la actualización de
// la rama nunca es forzada: si alguien ha subido algo entretanto, falla en vez de pisarlo.
const API = 'https://api.github.com';

function config() {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || 'main';
  if (!token || !repo) {
    const error = new Error('Falta GITHUB_TOKEN o GITHUB_REPO en las variables de entorno del servidor.');
    error.code = 'GITHUB_NOT_CONFIGURED';
    throw error;
  }
  return { token, repo, branch };
}

const isConfigured = () => Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO);

async function request(method, url, { body, raw = false } = {}) {
  const { token } = config();
  const res = await fetch(`${API}${url}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'paleoarchivo-backend',
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 404 && raw) return null;
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    const error = new Error(`GitHub respondió ${res.status} a ${method} ${url}: ${detail.slice(0, 200)}`);
    error.code = 'GITHUB_ERROR';
    error.status = res.status;
    throw error;
  }
  return raw ? res.text() : res.json();
}

// Punta de la rama: { sha, tree }.
async function getHead() {
  const { repo, branch } = config();
  const ref = await request('GET', `/repos/${repo}/git/ref/heads/${encodeURIComponent(branch)}`);
  const commit = await request('GET', `/repos/${repo}/git/commits/${ref.object.sha}`);
  return { sha: ref.object.sha, tree: commit.tree.sha };
}

// Contenido de un archivo en un commit, con saltos LF; null si no existe.
async function readFile(filePath, ref) {
  const { repo } = config();
  const encoded = filePath.split('/').map(encodeURIComponent).join('/');
  const text = await request('GET', `/repos/${repo}/contents/${encoded}?ref=${ref}`, { raw: true });
  return text === null ? null : text.replaceAll('\r\n', '\n');
}

// Un commit con los archivos dados (Map ruta → contenido) encima de `head`. Devuelve su sha.
async function commitFiles({ head, files, message }) {
  const { repo, branch } = config();
  const tree = await request('POST', `/repos/${repo}/git/trees`, {
    body: {
      base_tree: head.tree,
      tree: [...files].map(([filePath, content]) => ({ path: filePath, mode: '100644', type: 'blob', content })),
    },
  });
  const commit = await request('POST', `/repos/${repo}/git/commits`, {
    body: { message, tree: tree.sha, parents: [head.sha] },
  });
  await request('PATCH', `/repos/${repo}/git/refs/heads/${encodeURIComponent(branch)}`, {
    body: { sha: commit.sha, force: false },
  });
  return commit.sha;
}

module.exports = { getHead, readFile, commitFiles, isConfigured };
