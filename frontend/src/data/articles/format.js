// src/data/articles/format.js
// Formato de los artículos de las fichas, sin dependencias de Vite: lo usan la web, el validador
// (articleValidation.js) y, desde Node, el script de validación y la API.

export const ARTICLE_LANGUAGES = ["es", "en", "fr", "it"];

// Secciones en orden de lectura. El resumen abre la ficha; el resto forma el artículo.
export const ARTICLE_SECTIONS = ["resumen", "anatomia", "paleobiologia", "ecosistema", "descubrimiento", "debates"];

// Enlace a otra ficha dentro del texto: [[Nombre]] o [[Nombre|texto]].
export const ARTICLE_LINK = /\[\[([^\]]+)\]\]/g;

// El texto sin el marcado de enlaces, para vistas que no los enlazan (las tarjetas).
export const plainText = (text) => text.replace(ARTICLE_LINK, (_, link) => link.split("|").pop());
