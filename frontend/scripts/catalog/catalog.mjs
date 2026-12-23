// scripts/catalog/catalog.mjs
// Catálogo editorial de la v0.11 (docs/v0.11-plataforma-editorial.md): pasa los archivos de datos de
// src/data a un único catalog.json y de vuelta. buildCatalog() lee los módulos actuales; renderFiles()
// escribe, a partir del catálogo, el texto exacto de cada archivo generado. La ida y vuelta debe dar
// los mismos bytes (scripts/catalog/roundtrip.mjs).
import { readdir, readFile } from "node:fs/promises";

export const CATALOG_FORMAT = 1;

const DATA_DIR = new URL("../../src/data/", import.meta.url);

// Orden de los archivos de período, el mismo que en src/data/allData.js.
export const PERIODS = [
  "ediacarico", "cambrico", "ordovicico", "silurico", "devonico", "carbonifero", "permico", "triasico", "jurasico",
  "cretacico", "paleoceno", "eoceno", "oligoceno", "mioceno", "plioceno", "pleistoceno", "holoceno",
];

const LANGUAGE_NAMES = { es: "español", en: "inglés", fr: "francés", it: "italiano" };

// Archivo de coordenadas generado; paleomapCoords.js lo importa y añade las funciones.
export const COORDS_FILE = "animalCoords.js";

const importData = async (path) => import(new URL(path, DATA_DIR).href);

// Comentarios de cabecera de un archivo de período (todo lo anterior a `export const dinosaurios`).
async function readHeader(period) {
  const text = await readFile(new URL(`${period}.js`, DATA_DIR), "utf8");
  return text.slice(0, text.indexOf("export const dinosaurios")).replaceAll("\r\n", "\n");
}

/** Lee los módulos de src/data y devuelve el catálogo: { formato, periodos, fichas }. */
export async function buildCatalog() {
  const { ARTICLE_LANGUAGES } = await importData("articles/format.js");
  const { ANIMAL_COORDS } = await importData("paleomapCoords.js");
  const coordsByName = new Map(Object.entries(ANIMAL_COORDS));

  const articles = Object.fromEntries(ARTICLE_LANGUAGES.map((lang) => [lang, {}]));
  for (const lang of ARTICLE_LANGUAGES) {
    const files = await readdir(new URL(`articles/${lang}/`, DATA_DIR));
    for (const period of PERIODS) {
      if (!files.includes(`${period}.js`)) continue;
      articles[lang][period] = (await importData(`articles/${lang}/${period}.js`)).default;
    }
  }

  const periodos = [];
  const fichas = [];
  for (const period of PERIODS) {
    const { dinosaurios } = await importData(`${period}.js`);
    periodos.push({ id: period, cabecera: await readHeader(period) });
    for (const animal of dinosaurios) {
      const { id, ...ficha } = animal;
      const key = animal.nombre.toLocaleUpperCase("es");
      const coords = coordsByName.get(key) ?? null;
      coordsByName.delete(key);
      const articulos = {};
      for (const lang of ARTICLE_LANGUAGES) {
        const article = articles[lang][period]?.[id];
        if (article) articulos[lang] = article;
      }
      fichas.push({ _id: id, periodo: period, ficha, coords, articulos });
    }
  }
  if (coordsByName.size) {
    throw new Error(`Coordenadas sin ficha: ${[...coordsByName.keys()].join(", ")}`);
  }
  return { formato: CATALOG_FORMAT, periodos, fichas };
}

// ── Escritura ───────────────────────────────────────────────────────────────────

const str = (value) => JSON.stringify(value);

// Valor en una sola línea: { lon: 1, lat: 2 } o [{ id: 3, rol: "presa" }].
function inline(value) {
  if (Array.isArray(value)) return `[${value.map(inline).join(", ")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value).map(([key, item]) => `${key}: ${inline(item)}`);
    return entries.length ? `{ ${entries.join(", ")} }` : "{}";
  }
  if (typeof value === "string") return str(value);
  if (typeof value === "number" || typeof value === "boolean" || value === null) return String(value);
  throw new Error(`Valor no admitido en el catálogo: ${typeof value}`);
}

// Campo de una ficha. Las listas de más de un elemento van una por línea; el resto, en línea.
function field(key, value, indent) {
  if (Array.isArray(value) && (value.length > 1 || key === "fuentes")) {
    const items = value.map((item) => `${indent}  ${inline(item)},`).join("\n");
    return `${indent}${key}: [\n${items}\n${indent}],`;
  }
  return `${indent}${key}: ${inline(value)},`;
}

function renderPeriod(periodo, fichas) {
  const body = fichas.map(({ _id, ficha }) => {
    const lines = [field("id", _id, "    "), ...Object.entries(ficha).map(([key, value]) => field(key, value, "    "))];
    return `  {\n${lines.join("\n")}\n  },`;
  });
  return `${periodo.cabecera}export const dinosaurios = [\n${body.join("\n")}\n];\n`;
}

function renderArticles(lang, period, eraName, fichas) {
  const body = fichas
    .filter(({ articulos }) => articulos[lang])
    .map(({ _id, articulos }) => {
      const lines = Object.entries(articulos[lang]).map(([key, value]) => `    ${key}: ${str(value)},`);
      return `  ${_id}: {\n${lines.join("\n")}\n  },`;
    });
  if (!body.length) return null;
  return `// src/data/articles/${lang}/${period}.js\n`
    + `// Artículos de las fichas del ${eraName} en ${LANGUAGE_NAMES[lang]}. Formato en docs/datos.md.\n\n`
    + `export default {\n${body.join("\n")}\n};\n`;
}

function renderCoords(catalog) {
  const sections = catalog.periodos.map(({ id }) => {
    const fichas = catalog.fichas.filter((f) => f.periodo === id && f.coords);
    if (!fichas.length) return null;
    const lines = fichas.map(({ ficha, coords }) => `  ${str(ficha.nombre.toLocaleUpperCase("es"))}: ${inline(coords)},`);
    return `  // ${fichas[0].ficha.era}\n${lines.join("\n")}`;
  }).filter(Boolean);
  return "// src/data/animalCoords.js\n"
    + "// Generado desde el catálogo (scripts/catalog): no lo edites a mano.\n"
    + "// Coordenadas modernas del yacimiento de referencia de cada ficha, por nombre. Fuentes y criterio:\n"
    + "// docs/datos.md#mapa-de-hallazgos. Las funciones que las usan están en paleomapCoords.js.\n\n"
    + `export const ANIMAL_COORDS = {\n${sections.join("\n")}\n};\n`;
}

/** Texto de cada archivo generado a partir del catálogo: Map de ruta (relativa a src/data) → contenido. */
export function renderFiles(catalog, languages = ["es", "en", "fr", "it"]) {
  const files = new Map();
  for (const periodo of catalog.periodos) {
    const fichas = catalog.fichas.filter((f) => f.periodo === periodo.id);
    files.set(`${periodo.id}.js`, renderPeriod(periodo, fichas));
    const eraName = fichas[0]?.ficha.era ?? periodo.id;
    for (const lang of languages) {
      const text = renderArticles(lang, periodo.id, eraName, fichas);
      if (text) files.set(`articles/${lang}/${periodo.id}.js`, text);
    }
  }
  files.set(COORDS_FILE, renderCoords(catalog));
  return files;
}

export { DATA_DIR };
