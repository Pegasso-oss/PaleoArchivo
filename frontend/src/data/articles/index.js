// src/data/articles/index.js
// Artículos de las fichas: un archivo por idioma y período (articles/<idioma>/<período>.js), que exporta
// por defecto un objeto { [id de la ficha]: artículo }. Se cargan bajo demanda, solo el del idioma y
// período de la ficha abierta. Formato y reglas en docs/datos.md.

export const ARTICLE_LANGUAGES = ["es", "en", "fr", "it"];

// Secciones en orden de lectura. El resumen abre la ficha; el resto forma el artículo.
export const ARTICLE_SECTIONS = ["resumen", "anatomia", "paleobiologia", "ecosistema", "descubrimiento", "debates"];

// Enlace a otra ficha dentro del texto: [[Nombre]] o [[Nombre|texto]].
export const ARTICLE_LINK = /\[\[([^\]]+)\]\]/g;

// El texto sin el marcado de enlaces, para vistas que no los enlazan (las tarjetas).
export const plainText = (text) => text.replace(ARTICLE_LINK, (_, link) => link.split("|").pop());

const MODULES = import.meta.glob("./*/*.js");

export async function loadArticle(animal, language) {
  const load = MODULES[`./${language}/${animal.periodoArchivo}.js`];
  if (!load) return null;
  const { default: articles } = await load();
  return articles[animal.id] ?? null;
}

// Todos los artículos, para el validador: { es: { [id]: artículo }, en: …, fr: …, it: … }.
export async function loadAllArticles() {
  const all = Object.fromEntries(ARTICLE_LANGUAGES.map((lang) => [lang, {}]));
  for (const [path, load] of Object.entries(MODULES)) {
    const lang = path.split("/")[1];
    if (!all[lang]) throw new Error(`Idioma desconocido en ${path}`);
    const { default: articles } = await load();
    Object.assign(all[lang], articles);
  }
  return all;
}
