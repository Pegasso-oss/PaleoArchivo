// src/data/groupThemes.js
// Clases de Tailwind por gran grupo taxonómico (taxonomy.js → `group`). Escritas enteras para que
// Tailwind las detecte. Única fuente de colores de grupo en filtros y archivo.
import { animalGroup, cladePath, getClade } from "./taxonomy.js";

export const GROUP_THEMES = {
  Fungi: { text: "text-stone-400", bg: "bg-stone-400/10", border: "border-stone-400/40", hoverBg: "hover:bg-stone-400/10", hoverText: "hover:text-stone-300", hoverBorder: "hover:border-stone-400/40" },
  Plantae: { text: "text-lime-400", bg: "bg-lime-400/10", border: "border-lime-400/40", hoverBg: "hover:bg-lime-400/10", hoverText: "hover:text-lime-300", hoverBorder: "hover:border-lime-400/40" },
  Protista: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/40", hoverBg: "hover:bg-cyan-400/10", hoverText: "hover:text-cyan-300", hoverBorder: "hover:border-cyan-400/40" },
  Ediacara: { text: "text-fuchsia-400", bg: "bg-fuchsia-400/10", border: "border-fuchsia-400/40", hoverBg: "hover:bg-fuchsia-400/10", hoverText: "hover:text-fuchsia-300", hoverBorder: "hover:border-fuchsia-400/40" },
  Arthropoda: { text: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/40", hoverBg: "hover:bg-orange-400/10", hoverText: "hover:text-orange-300", hoverBorder: "hover:border-orange-400/40" },
  Mollusca: { text: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/40", hoverBg: "hover:bg-pink-400/10", hoverText: "hover:text-pink-300", hoverBorder: "hover:border-pink-400/40" },
  Graptolithina: { text: "text-slate-400", bg: "bg-slate-400/10", border: "border-slate-400/40", hoverBg: "hover:bg-slate-400/10", hoverText: "hover:text-slate-300", hoverBorder: "hover:border-slate-400/40" },
  Agnatha: { text: "text-sky-400", bg: "bg-sky-400/10", border: "border-sky-400/40", hoverBg: "hover:bg-sky-400/10", hoverText: "hover:text-sky-300", hoverBorder: "hover:border-sky-400/40" },
  Placodermi: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/40", hoverBg: "hover:bg-cyan-400/10", hoverText: "hover:text-cyan-300", hoverBorder: "hover:border-cyan-400/40" },
  Chondrichthyes: { text: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/40", hoverBg: "hover:bg-blue-400/10", hoverText: "hover:text-blue-300", hoverBorder: "hover:border-blue-400/40" },
  Actinopterygii: { text: "text-indigo-400", bg: "bg-indigo-400/10", border: "border-indigo-400/40", hoverBg: "hover:bg-indigo-400/10", hoverText: "hover:text-indigo-300", hoverBorder: "hover:border-indigo-400/40" },
  Sarcopterygii: { text: "text-teal-400", bg: "bg-teal-400/10", border: "border-teal-400/40", hoverBg: "hover:bg-teal-400/10", hoverText: "hover:text-teal-300", hoverBorder: "hover:border-teal-400/40" },
  Tetrapoda: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/40", hoverBg: "hover:bg-emerald-400/10", hoverText: "hover:text-emerald-300", hoverBorder: "hover:border-emerald-400/40" },
  Synapsida: { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/40", hoverBg: "hover:bg-amber-400/10", hoverText: "hover:text-amber-300", hoverBorder: "hover:border-amber-400/40" },
  Mammalia: { text: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/40", hoverBg: "hover:bg-yellow-400/10", hoverText: "hover:text-yellow-300", hoverBorder: "hover:border-yellow-400/40" },
  Sauropsida: { text: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/40", hoverBg: "hover:bg-green-400/10", hoverText: "hover:text-green-300", hoverBorder: "hover:border-green-400/40" },
  Pterosauria: { text: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/40", hoverBg: "hover:bg-violet-400/10", hoverText: "hover:text-violet-300", hoverBorder: "hover:border-violet-400/40" },
  Dinosauria: { text: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/40", hoverBg: "hover:bg-red-400/10", hoverText: "hover:text-red-300", hoverBorder: "hover:border-red-400/40" },
  Avialae: { text: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400/40", hoverBg: "hover:bg-rose-400/10", hoverText: "hover:text-rose-300", hoverBorder: "hover:border-rose-400/40" },
};

const FALLBACK = { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/40", hoverBg: "hover:bg-amber-400/10", hoverText: "hover:text-amber-300", hoverBorder: "hover:border-amber-400/40" };

export const groupTheme = (groupId) => GROUP_THEMES[groupId] || FALLBACK;
export const animalGroupTheme = (animal) => groupTheme(animalGroup(animal)?.id);

// Tema del gran grupo más cercano por encima de un clado cualquiera (o el propio, si es gran grupo).
export const cladeTheme = (cladeId) => groupTheme([...cladePath(cladeId)].reverse().find((id) => getClade(id)?.group));
