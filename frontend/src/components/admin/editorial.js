// src/components/admin/editorial.js
// Datos del editor de fichas (v0.11, fase 5). La versión publicada de una ficha sale de Mongo
// (/api/admin/catalog/animals/:id); mientras el catálogo no se haya importado (fase 6), de los
// archivos de datos de la web, que son el mismo contenido.
import { allAnimals } from "../../data/allData";
import { getAnimalCoords } from "../../data/paleomapCoords";
import { ARTICLE_LANGUAGES, loadArticle } from "../../data/articles";
import { catalogApi } from "../../api/adminApi";

// La ficha con la forma del catálogo editorial: { periodo, ficha, coords, articulos, version, origen }.
export async function loadPublished(animalId) {
  try {
    const doc = await catalogApi.animal(animalId);
    return { periodo: doc.periodo, ficha: doc.ficha, coords: doc.coords ?? null, articulos: doc.articulos ?? {}, version: doc.version ?? 1, origen: "mongo" };
  } catch (err) {
    if (err?.response?.status !== 404) throw err;
  }
  const animal = allAnimals.find((a) => a.id === animalId);
  if (!animal) return null;
  const { id, periodoArchivo, ...ficha } = animal;
  const articulos = {};
  for (const lang of ARTICLE_LANGUAGES) {
    const article = await loadArticle(animal, lang);
    if (article) articulos[lang] = article;
  }
  const coords = getAnimalCoords(animal);
  return { periodo: periodoArchivo, ficha, coords: coords ? { ...coords } : null, articulos, version: 0, origen: "web", id };
}

// Diferencias entre dos versiones: lista de { ruta, antes, despues } con rutas como "ficha.longitud" o
// "articulos.es.resumen". Las listas y objetos que no son de primer nivel se comparan enteros.
export function diffRecords(before, after) {
  const changes = [];
  const walk = (a, b, path, depth) => {
    const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
    if (depth < 3 && isObj(a) && isObj(b)) {
      for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[key], b[key], path ? `${path}.${key}` : key, depth + 1);
      return;
    }
    if (JSON.stringify(a) !== JSON.stringify(b)) changes.push({ ruta: path, antes: a, despues: b });
  };
  walk(before ?? {}, after ?? {}, "", 0);
  return changes;
}

export const ESTADO_LABELS = {
  borrador: "Borrador",
  en_revision: "En revisión",
  publicada: "Publicada",
  rechazada: "Rechazada",
};

export const ESTADO_COLORS = {
  borrador: "bg-stone-500/15 text-stone-400",
  en_revision: "bg-amber-500/15 text-amber-500",
  publicada: "bg-emerald-500/15 text-emerald-500",
  rechazada: "bg-red-500/15 text-red-400",
};

export const preview = (value) => {
  if (value === undefined) return "—";
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return text.length > 160 ? `${text.slice(0, 160)}…` : text;
};

// Archivos de período del catálogo, en orden cronológico, para elegir dónde va una ficha nueva.
export const PERIOD_FILES = [...new Set(allAnimals.map((a) => a.periodoArchivo))];

// Una ficha nueva vacía, con los campos en el orden que usa el generador. `animalId` es el
// siguiente libre: por encima de las fichas publicadas y de las revisiones que ya reservan uno.
export function newRecord(periodo = PERIOD_FILES[0]) {
  return {
    periodo,
    ficha: {
      nombre: "", subName: "", clado: "", dieta: "", longitud: "", altura: "", estado: "EXTINTO", era: "",
      metodo: "", material: "", extincion: { ma: 0 }, imagen: "", imagenFuente: "", descripcion: "", fuentes: [],
    },
    coords: null,
    articulos: {},
    version: 0,
    origen: "nueva",
  };
}

export async function nextAnimalId() {
  const revisions = await catalogApi.revisions().catch(() => []);
  return Math.max(0, ...allAnimals.map((a) => a.id), ...revisions.map((r) => r.animalId ?? 0)) + 1;
}
