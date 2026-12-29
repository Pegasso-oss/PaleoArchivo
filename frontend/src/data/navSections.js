// src/data/navSections.js
// Secciones de la web, en el orden en que se muestran. Es la única lista: la usan el panel lateral de
// la página de inicio (LandingPage) y el menú lateral del botón de tres rayas (Header), para que los
// dos enseñen siempre lo mismo. `label` es [sección, clave] de translations.js. `hideInKiosk`: no sale
// en el modo quiosco (data/kiosk.js), porque necesita cuenta o es para quien lo administra. `beta`: solo
// mientras dure la beta cerrada de la app de Android y fuera de la app (data/beta.js).
import { showBeta } from "./beta";

export const NAV_SECTIONS = [
  { to: "/archivo",          emoji: "🗂️", label: ["header", "fullArchive"] },
  { to: "/buscar",           emoji: "🔎", label: ["search", "advanced"] },
  { to: "/arbol",            emoji: "🌳", label: ["header", "treeOfLife"] },
  { to: "/arbol-tiempo",     emoji: "🕰️", label: ["timeTree", "nav"] },
  { to: "/biodiversidad",    emoji: "📈", label: ["biodiversity", "nav"] },
  { to: "/clima",            emoji: "🌡️", label: ["climate", "nav"] },
  { to: "/extinciones",      emoji: "☄️", label: ["extinction", "indexTitle"] },
  { to: "/mapa",             emoji: "🌍", label: ["header", "paleogeography"] },
  { to: "/yacimientos",      emoji: "⛏️", label: ["sites", "nav"] },
  { to: "/pangea",           emoji: "🌍", label: ["pangea", "nav"] },
  { to: "/convivencia",      emoji: "⏳", label: ["coexist", "nav"] },
  { to: "/red-trofica",      emoji: "🕸️", label: ["foodWeb", "nav"] },
  { to: "/top-favoritos",    emoji: "🏆", label: ["header", "topFavorites"] },
  { to: "/comparador",       emoji: "⚖️", label: ["header", "comparator"] },
  { to: "/desfile",          emoji: "📏", label: ["header", "parade"] },
  { to: "/cerca",            emoji: "📍", label: ["header", "nearby"] },
  { to: "/estadisticas",     emoji: "📊", label: ["header", "stats"] },
  { to: "/raices",           emoji: "🔤", label: ["header", "roots"] },
  { to: "/mitos",            emoji: "❓", label: ["header", "myths"] },
  { to: "/historia",         emoji: "📜", label: ["history", "title"] },
  { to: "/guia-fosiles",     emoji: "🔍", label: ["fossilGuide", "title"] },
  { to: "/rutas",            emoji: "🧭", label: ["header", "routes"] },
  { to: "/trivia",           emoji: "🧠", label: ["trivia", "title"] },
  { to: "/glosario",         emoji: "📖", label: ["header", "glossary"] },
  { to: "/reconstrucciones", emoji: "🖼️", label: ["header", "reconstructions"] },
  { to: "/datos-abiertos",   emoji: "🗄️", label: ["header", "openData"] },
  { to: "/beta",            emoji: "🧪", label: ["beta", "nav"], hideInKiosk: true, beta: true },
  { to: "/museo",            emoji: "🏛️", label: ["header", "museum"], hideInKiosk: true },
  { to: "/sugerir",          emoji: "💡", label: ["header", "suggestSpecies"], hideInKiosk: true },
];

export const navSectionsFor = (kiosk) => NAV_SECTIONS.filter((section) =>
  !(kiosk && section.hideInKiosk) && !(section.beta && !showBeta));
