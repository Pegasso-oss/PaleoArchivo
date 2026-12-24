// src/data/navSections.js
// Secciones de la web, en el orden en que se muestran. Es la única lista: la usan el panel lateral de
// la página de inicio (LandingPage) y el menú lateral del botón de tres rayas (Header), para que los
// dos enseñen siempre lo mismo. `label` es [sección, clave] de translations.js.
export const NAV_SECTIONS = [
  { to: "/archivo",          emoji: "🗂️", label: ["header", "fullArchive"] },
  { to: "/buscar",           emoji: "🔎", label: ["search", "advanced"] },
  { to: "/arbol",            emoji: "🌳", label: ["header", "treeOfLife"] },
  { to: "/extinciones",      emoji: "☄️", label: ["extinction", "indexTitle"] },
  { to: "/mapa",             emoji: "🌍", label: ["header", "paleogeography"] },
  { to: "/top-favoritos",    emoji: "🏆", label: ["header", "topFavorites"] },
  { to: "/comparador",       emoji: "⚖️", label: ["header", "comparator"] },
  { to: "/desfile",          emoji: "📏", label: ["header", "parade"] },
  { to: "/cerca",            emoji: "📍", label: ["header", "nearby"] },
  { to: "/estadisticas",     emoji: "📊", label: ["header", "stats"] },
  { to: "/raices",           emoji: "🔤", label: ["header", "roots"] },
  { to: "/mitos",            emoji: "❓", label: ["header", "myths"] },
  { to: "/rutas",            emoji: "🧭", label: ["header", "routes"] },
  { to: "/trivia",           emoji: "🧠", label: ["trivia", "title"] },
  { to: "/glosario",         emoji: "📖", label: ["header", "glossary"] },
  { to: "/reconstrucciones", emoji: "🖼️", label: ["header", "reconstructions"] },
  { to: "/datos-abiertos",   emoji: "🗄️", label: ["header", "openData"] },
  { to: "/sugerir",          emoji: "💡", label: ["header", "suggestSpecies"] },
];
