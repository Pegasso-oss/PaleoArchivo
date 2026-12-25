// scripts/catalog/catalog.mjs
// Catálogo editorial de la v0.11 (docs/v0.11-plataforma-editorial.md): pasa los archivos de datos de
// src/data a un único catalog.json y de vuelta. buildCatalog() lee los módulos actuales; renderFiles()
// escribe, a partir del catálogo, el texto exacto de cada archivo generado. La ida y vuelta debe dar
// los mismos bytes (scripts/catalog/roundtrip.mjs). El backend usa este mismo módulo para publicar.
import { readdir } from "node:fs/promises";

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

// Aviso en la cabecera de los archivos generados.
const GENERATED_NOTE = "// Generado desde el catálogo editorial (scripts/catalog). No lo edites a mano: las fichas se\n"
  + "// cambian desde el panel (/admin → Animales). Si este archivo no coincide con el catálogo de Mongo,\n"
  + "// la siguiente publicación que lo toque se detiene con un conflicto (docs/v0.11-plataforma-editorial.md).\n";

const importData = async (path) => import(new URL(path, DATA_DIR).href);

/**
 * Lee los módulos de src/data y devuelve el catálogo: { formato, periodos, fichas }. Cada ficha es
 * { _id, periodo, orden, ficha, coords, articulos }; `orden` es su posición en el archivo de período,
 * que es el orden en que la web las muestra.
 */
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
    periodos.push({ id: period });
    for (const [orden, animal] of dinosaurios.entries()) {
      const { id, ...ficha } = animal;
      const key = animal.nombre.toLocaleUpperCase("es");
      const coords = coordsByName.get(key) ?? null;
      coordsByName.delete(key);
      const articulos = {};
      for (const lang of ARTICLE_LANGUAGES) {
        const article = articles[lang][period]?.[id];
        if (article) articulos[lang] = article;
      }
      fichas.push({ _id: id, periodo: period, orden, ficha, coords, articulos });
    }
  }
  if (coordsByName.size) {
    throw new Error(`Coordenadas sin ficha: ${[...coordsByName.keys()].join(", ")}`);
  }
  return { formato: CATALOG_FORMAT, periodos, fichas };
}

// ── Escritura ───────────────────────────────────────────────────────────────────

const str = (value) => JSON.stringify(value);

// Los nombres de campo se escriben sin comillas: solo se admiten identificadores, para que un catálogo
// que llega de la API no pueda colar código en los archivos de la web.
const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;
function key(name) {
  if (!IDENTIFIER.test(name)) throw new Error(`Nombre de campo no admitido en el catálogo: ${JSON.stringify(name)}`);
  return name;
}

function id(value) {
  if (!Number.isInteger(value) || value < 1) throw new Error(`Id de ficha no válido: ${JSON.stringify(value)}`);
  return value;
}

// Valor en una sola línea: { lon: 1, lat: 2 } o [{ id: 3, rol: "presa" }].
function inline(value) {
  if (Array.isArray(value)) return `[${value.map(inline).join(", ")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value).map(([name, item]) => `${key(name)}: ${inline(item)}`);
    return entries.length ? `{ ${entries.join(", ")} }` : "{}";
  }
  if (typeof value === "string") return str(value);
  if ((typeof value === "number" && Number.isFinite(value)) || typeof value === "boolean" || value === null) return String(value);
  throw new Error(`Valor no admitido en el catálogo: ${typeof value}`);
}

// Campo de una ficha. Las listas de más de un elemento van una por línea; el resto, en línea.
function field(name, value, indent) {
  if (Array.isArray(value) && (value.length > 1 || name === "fuentes")) {
    const items = value.map((item) => `${indent}  ${inline(item)},`).join("\n");
    return `${indent}${key(name)}: [\n${items}\n${indent}],`;
  }
  return `${indent}${key(name)}: ${inline(value)},`;
}

// Fichas de un período en el orden de la web.
const fichasOf = (catalog, period) =>
  catalog.fichas.filter((f) => f.periodo === period).sort((a, b) => a.orden - b.orden || a._id - b._id);

function renderPeriod(period, fichas) {
  const body = fichas.map(({ _id, ficha }) => {
    const lines = [field("id", id(_id), "    "), ...Object.entries(ficha).map(([name, value]) => field(name, value, "    "))];
    return `  {\n${lines.join("\n")}\n  },`;
  });
  return `// src/data/${period}.js\n${GENERATED_NOTE}\nexport const dinosaurios = [\n${body.join("\n")}\n];\n`;
}

function renderArticles(lang, period, eraName, fichas) {
  const body = fichas
    .filter(({ articulos }) => articulos?.[lang])
    .map(({ _id, articulos }) => {
      const lines = Object.entries(articulos[lang]).map(([name, value]) => `    ${key(name)}: ${str(String(value))},`);
      return `  ${id(_id)}: {\n${lines.join("\n")}\n  },`;
    });
  if (!body.length) return null;
  return `// src/data/articles/${lang}/${period}.js\n`
    + `// Artículos de las fichas del ${eraName} en ${LANGUAGE_NAMES[lang]}. Formato en docs/datos.md.\n`
    + `${GENERATED_NOTE}\n`
    + `export default {\n${body.join("\n")}\n};\n`;
}

function renderCoords(catalog) {
  const sections = catalog.periodos.map(({ id }) => {
    const fichas = fichasOf(catalog, id).filter((f) => f.coords);
    if (!fichas.length) return null;
    const lines = fichas.map(({ ficha, coords }) => `  ${str(ficha.nombre.toLocaleUpperCase("es"))}: ${inline(coords)},`);
    return `  // ${fichas[0].ficha.era}\n${lines.join("\n")}`;
  }).filter(Boolean);
  return `// src/data/${COORDS_FILE}\n${GENERATED_NOTE}`
    + "// Coordenadas modernas del yacimiento de referencia de cada ficha, por nombre. Fuentes y criterio:\n"
    + "// docs/datos.md#mapa-de-hallazgos. Las funciones que las usan están en paleomapCoords.js.\n\n"
    + `export const ANIMAL_COORDS = {\n${sections.join("\n")}\n};\n`;
}

/** Texto de cada archivo generado a partir del catálogo: Map de ruta (relativa a src/data) → contenido. */
export function renderFiles(catalog, languages = ["es", "en", "fr", "it"]) {
  const files = new Map();
  for (const { id } of catalog.periodos) {
    const fichas = fichasOf(catalog, id);
    files.set(`${id}.js`, renderPeriod(id, fichas));
    const eraName = fichas[0]?.ficha.era ?? id;
    for (const lang of languages) {
      const text = renderArticles(lang, id, eraName, fichas);
      if (text) files.set(`articles/${lang}/${id}.js`, text);
    }
  }
  files.set(COORDS_FILE, renderCoords(catalog));
  return files;
}

/**
 * El catálogo con la forma de los módulos de la web, para los validadores: las fichas como allData.js
 * (con `periodoArchivo`), las coordenadas como ANIMAL_COORDS y los artículos por idioma e id.
 */
export function catalogToModules(catalog, languages = ["es", "en", "fr", "it"]) {
  const ordered = catalog.periodos.flatMap(({ id }) => fichasOf(catalog, id));
  const allAnimals = ordered.map(({ _id, periodo, ficha }) => ({ id: _id, ...ficha, periodoArchivo: periodo }));
  const coords = Object.fromEntries(
    ordered.filter((f) => f.coords).map(({ ficha, coords: point }) => [ficha.nombre.toLocaleUpperCase("es"), point]),
  );
  const articles = Object.fromEntries(languages.map((lang) => [lang, Object.fromEntries(
    ordered.filter((f) => f.articulos?.[lang]).map((f) => [f._id, f.articulos[lang]]),
  )]));
  return { allAnimals, coords, articles };
}

export { DATA_DIR };
