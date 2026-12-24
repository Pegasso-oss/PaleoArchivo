// src/data/i18n.js
// Carga de los textos de la interfaz por idioma: cada uno es un trozo aparte que se descarga solo
// cuando hace falta, en vez de los cuatro en la primera visita. main.jsx carga el idioma inicial antes
// de pintar la web, y UserContext carga el nuevo antes de cambiar de idioma, así que useTranslation
// siempre encuentra el suyo ya cargado.
const LOADERS = {
  es: () => import("./translations/es.js"),
  en: () => import("./translations/en.js"),
  fr: () => import("./translations/fr.js"),
  it: () => import("./translations/it.js"),
};

// Se conserva entre recargas en caliente del servidor de desarrollo; en producción es un objeto normal.
const loaded = import.meta.hot?.data.loaded ?? {};
if (import.meta.hot) import.meta.hot.data.loaded = loaded;

export async function loadLanguage(lang) {
  const key = LOADERS[lang] ? lang : "es";
  if (!loaded[key]) loaded[key] = (await LOADERS[key]()).default;
  return loaded[key];
}

export const loadedLanguage = (lang) => loaded[lang];
