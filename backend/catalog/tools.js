// catalog/tools.js — carga desde frontend/ el generador del catálogo y los validadores (v0.11).
// Son módulos ESM y el backend es CommonJS: se importan con import(). Viven en frontend/ para que la
// web, la CI y la API usen exactamente las mismas reglas. Si el servidor no ve esa carpeta (Render con
// otra carpeta raíz), la carga falla y /api/admin/catalog/status lo dice.
const path = require('path');
const { pathToFileURL } = require('url');

const FRONTEND_DIR = process.env.FRONTEND_DIR || path.join(__dirname, '..', '..', 'frontend');

let loading = null;

async function loadCatalogTools() {
  if (!loading) {
    const url = (file) => pathToFileURL(path.join(FRONTEND_DIR, file)).href;
    loading = Promise.all([
      import(url('scripts/catalog/catalog.mjs')),
      import(url('scripts/catalog/validate.mjs')),
    ]).then(([catalog, validate]) => ({ ...catalog, ...validate }))
      .catch((err) => {
        loading = null;
        const error = new Error(`No se pueden cargar las herramientas del catálogo desde ${FRONTEND_DIR}: ${err.message}`);
        error.code = 'CATALOG_TOOLS_UNAVAILABLE';
        throw error;
      });
  }
  return loading;
}

module.exports = { loadCatalogTools, FRONTEND_DIR };
