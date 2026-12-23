// src/data/articleValidation.js
// Reglas de los artículos de las fichas (data/articles). Las usa scripts/validate-catalog.mjs (CI).

import { ARTICLE_LANGUAGES, ARTICLE_SECTIONS } from "./articles/format.js";

const MIN_SECTION_LENGTH = 250;      // caracteres por sección, enlaces incluidos
const MIN_REPEATED_SENTENCE = 40;    // frases más cortas pueden repetirse ("Se desconoce.")
const MIN_SOURCES = 2;
const LINK = /\[\[([^\]]+)\]\]/g;

// En español el apodo es el `subName` de la ficha; los otros idiomas lo traen en su artículo.
const needsNickname = (lang) => lang !== "es";

const plain = (text) => text.replace(LINK, (_, link) => link.split("|").pop());
const sentences = (text) =>
  plain(text).split(/(?<=[.!?…])\s+/).map((s) => s.trim().toLowerCase()).filter((s) => s.length >= MIN_REPEATED_SENTENCE);

/**
 * Valida los artículos de todas las fichas.
 * `articles` es { es: { [id]: artículo }, en: …, fr: …, it: … }.
 * Devuelve { errors, complete }: incidencias { animalId, nombre, message } y el número de fichas
 * con artículo en los cuatro idiomas.
 */
export function validateArticles({ animals, articles }) {
  const errors = [];
  const byId = new Map(animals.map((animal) => [animal.id, animal]));
  const byName = new Map(animals.map((animal) => [animal.nombre.toLowerCase(), animal]));
  const issue = (id, message) => errors.push({ animalId: id, nombre: byId.get(id)?.nombre ?? `id ${id}`, message });

  const ids = new Set(ARTICLE_LANGUAGES.flatMap((lang) => Object.keys(articles[lang]).map(Number)));
  const seen = Object.fromEntries(ARTICLE_LANGUAGES.map((lang) => [lang, new Map()]));
  const remember = (lang, id, where, text) => {
    sentences(text).forEach((sentence) => {
      const first = seen[lang].get(sentence);
      if (first && first.id !== id) issue(id, `[${lang}] ${where} repite una frase de ${byId.get(first.id)?.nombre}: "${sentence.slice(0, 60)}…"`);
      else if (first) issue(id, `[${lang}] ${where} repite una frase de su propia sección ${first.where}: "${sentence.slice(0, 60)}…"`);
      else seen[lang].set(sentence, { id, where });
    });
  };

  [...ids].sort((a, b) => a - b).forEach((id) => {
    const animal = byId.get(id);
    if (!animal) {
      issue(id, "Hay un artículo para un ID que no existe en el catálogo.");
      return;
    }
    if (!Array.isArray(animal.fuentes) || animal.fuentes.length < MIN_SOURCES) {
      issue(id, `Una ficha con artículo necesita al menos ${MIN_SOURCES} fuentes.`);
    }
    remember("es", id, "la descripción corta", animal.descripcion);

    ARTICLE_LANGUAGES.forEach((lang) => {
      const article = articles[lang][id];
      if (!article) {
        issue(id, `Falta el artículo en ${lang}.`);
        return;
      }
      const allowed = new Set([...ARTICLE_SECTIONS, ...(needsNickname(lang) ? ["apodo"] : [])]);
      Object.keys(article).forEach((key) => {
        if (!allowed.has(key)) issue(id, `[${lang}] Campo desconocido "${key}".`);
      });
      if (needsNickname(lang) && !article.apodo?.trim()) issue(id, `[${lang}] Falta el apodo.`);

      ARTICLE_SECTIONS.forEach((section) => {
        const text = article[section];
        if (typeof text !== "string" || !text.trim()) {
          issue(id, `[${lang}] Falta la sección "${section}".`);
          return;
        }
        if (text.length < MIN_SECTION_LENGTH) {
          issue(id, `[${lang}] La sección "${section}" tiene ${text.length} caracteres (mínimo ${MIN_SECTION_LENGTH}).`);
        }
        [...text.matchAll(LINK)].forEach(([, link]) => {
          const name = link.split("|")[0];
          const target = byName.get(name.toLowerCase());
          if (!target) issue(id, `[${lang}] "${section}" enlaza a [[${name}]], que no es ninguna ficha.`);
          else if (target.id === id) issue(id, `[${lang}] "${section}" se enlaza a sí misma.`);
        });
        remember(lang, id, `"${section}"`, text);
      });
    });
  });

  const complete = [...ids].filter((id) => byId.has(id) && ARTICLE_LANGUAGES.every((lang) => articles[lang][id])).length;
  return { errors, complete };
}
