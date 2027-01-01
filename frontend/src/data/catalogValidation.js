// src/data/catalogValidation.js
// Reglas editoriales del catálogo. Única fuente de verdad: la usan
// scripts/validate-catalog.mjs (CI) y la pestaña Animales de /admin.

import { getClade } from "./taxonomy.js";
import { FOSSIL_METHODS } from "./fossilMethods.js";
import { IMAGE_HOSTS } from "./imageHosts.js";
import { MATERIALS } from "./materials.js";

const REQUIRED_STRING_FIELDS = [
  "nombre",
  "subName",
  "descripcion",
  "imagen",
  "dieta",
  "clado",
  "longitud",
  "estado",
  "era",
  "metodo",
  "material",
];
const VALID_STATES = new Set(["EXTINTO", "VIVO"]);

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function hasHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const mapKey = (name) => name.trim().toLocaleUpperCase("es");

/**
 * Valida el catálogo completo.
 * Devuelve { errors, warnings, mappedCount }. Cada incidencia es
 * { animalId, nombre, message }; animalId es null si no pertenece a una ficha concreta.
 */
export function validateCatalog({ animals, dietConfig, eras, coords, regions }) {
  const errors = [];
  const warnings = [];
  const issue = (list, animal, message) =>
    list.push({ animalId: Number.isInteger(animal?.id) ? animal.id : null, nombre: animal?.nombre ?? null, message });

  const knownPeriods = new Set(eras.flatMap((era) => era.periodos.map((period) => period.nombre)));
  const seenIds = new Map();
  const seenNames = new Map();

  animals.forEach((animal, index) => {
    if (!animal || typeof animal !== "object") {
      issue(errors, null, `Registro ${index + 1}: debe ser un objeto.`);
      return;
    }
    const label = animal.nombre || `registro ${index + 1}`;

    REQUIRED_STRING_FIELDS.forEach((field) => {
      if (!hasText(animal[field])) issue(errors, animal, `Falta el campo esencial "${field}".`);
    });

    if (!Number.isInteger(animal.id) || animal.id < 1) {
      issue(errors, animal, `"id" debe ser un entero positivo.`);
    } else if (seenIds.has(animal.id)) {
      issue(errors, animal, `ID duplicado ${animal.id} (también usado por ${seenIds.get(animal.id)}).`);
    } else {
      seenIds.set(animal.id, label);
    }

    if (hasText(animal.nombre)) {
      const key = mapKey(animal.nombre);
      if (seenNames.has(key)) {
        issue(errors, animal, `Nombre duplicado (también usado por la ficha #${seenNames.get(key).id}).`);
      } else {
        seenNames.set(key, animal);
      }
    }

    if (hasText(animal.dieta) && !Object.hasOwn(dietConfig, animal.dieta)) {
      issue(errors, animal, `Dieta desconocida "${animal.dieta}".`);
    }

    if (hasText(animal.clado) && !getClade(animal.clado)) {
      issue(errors, animal, `Clado desconocido "${animal.clado}" (no está en taxonomy.js).`);
    }

    if (animal.tipo !== undefined) {
      issue(errors, animal, `"tipo" ya no se usa: la clasificación va en "clado".`);
    }

    if (hasText(animal.era) && !knownPeriods.has(animal.era)) {
      issue(errors, animal, `Período desconocido "${animal.era}".`);
    }

    if (hasText(animal.estado) && !VALID_STATES.has(animal.estado)) {
      issue(errors, animal, `Estado no válido "${animal.estado}".`);
    }

    if (animal.metodo !== undefined && !FOSSIL_METHODS.includes(animal.metodo)) {
      issue(errors, animal, `Método de conservación desconocido "${animal.metodo}".`);
    }

    // Extinción: las especies vivas no la llevan; las extintas, { ma } (millones de años) o { year } (año; negativo = a. C.).
    if (animal.estado === "VIVO" && animal.extincion !== undefined) {
      issue(errors, animal, "Una especie viva no lleva fecha de extinción.");
    }
    if (animal.estado === "EXTINTO") {
      const { ma, year } = animal.extincion || {};
      const validMa = Number.isFinite(ma) && ma >= 0 && year === undefined;
      const validYear = Number.isInteger(year) && ma === undefined;
      if (!validMa && !validYear) issue(errors, animal, "La extinción debe ser { ma: número } o { year: entero }.");
    }

    const conservation = Number(animal.conservacion);
    if (hasText(animal.conservacion) && (!Number.isFinite(conservation) || conservation < 0 || conservation > 100)) {
      issue(errors, animal, "La conservación debe estar entre 0 y 100.");
    }

    if (hasText(animal.imagen) && !hasHttpUrl(animal.imagen)) {
      issue(errors, animal, "La imagen debe usar una URL http(s) válida.");
    }
    if (hasText(animal.material) && !MATERIALS[animal.material]) {
      issue(errors, animal, `El material "${animal.material}" no tiene traducción en data/materials.js.`);
    }
    if (hasHttpUrl(animal.imagen) && !IMAGE_HOSTS.includes(new URL(animal.imagen).hostname)) {
      issue(errors, animal, `El servidor de la imagen (${new URL(animal.imagen).hostname}) no está en data/imageHosts.js: el proxy de imágenes del PDF no la serviría.`);
    }

    if (animal.fuentes !== undefined) {
      const valid = Array.isArray(animal.fuentes)
        && animal.fuentes.every((source) => hasText(source?.titulo) && hasHttpUrl(source?.url));
      if (!valid) issue(errors, animal, "Las fuentes deben ser una lista de { titulo, url } con URL http(s).");
    }
    if (animal.imagenFuente !== undefined && !hasHttpUrl(animal.imagenFuente)) {
      issue(errors, animal, "La fuente de la imagen debe ser una URL http(s) válida.");
    }
  });

  const orderedIds = [...seenIds.keys()].sort((a, b) => a - b);
  for (let expected = 1; expected <= orderedIds.length; expected += 1) {
    if (orderedIds[expected - 1] !== expected) {
      issue(warnings, null, `La secuencia de IDs no es correlativa: se esperaba ${expected} y se encontró ${orderedIds[expected - 1] ?? "ningún ID"}.`);
      break;
    }
  }

  let mappedCount = 0;
  Object.entries(coords).forEach(([name, coordinates]) => {
    const animal = seenNames.get(mapKey(name));
    if (!animal) {
      issue(errors, null, `Coordenadas sin ficha correspondiente: "${name}".`);
      return;
    }
    mappedCount += 1;
    const { lon, lat, region, site } = coordinates || {};
    if (!Number.isFinite(lon) || lon < -180 || lon > 180 || !Number.isFinite(lat) || lat < -90 || lat > 90) {
      issue(errors, animal, "Coordenadas fuera de rango.");
    }
    if (!regions.includes(region)) {
      issue(errors, animal, `Región de hallazgo no válida "${region}".`);
    }
    if (typeof site !== "string" || !site.trim()) {
      issue(errors, animal, "Falta el yacimiento de referencia (site).");
    }
  });

  // Rivalidades: la otra ficha existe, es del mismo período y tiene la relación inversa.
  const INVERSE_ROLE = { presa: "depredador", depredador: "presa", competidor: "competidor" };
  animals.forEach((animal) => (animal.rival || []).forEach(({ id, rol }) => {
    const other = animals.find((a) => a.id === id);
    if (!INVERSE_ROLE[rol]) issue(errors, animal, `Rivalidad con #${id}: papel desconocido "${rol}".`);
    else if (!other || other.id === animal.id) issue(errors, animal, `Rivalidad con #${id}: ficha inexistente.`);
    else if (other.era !== animal.era) issue(errors, animal, `Rivalidad con ${other.nombre}: es del ${other.era}, no del ${animal.era}.`);
    else if (!(other.rival || []).some((r) => r.id === animal.id && r.rol === INVERSE_ROLE[rol])) {
      issue(errors, animal, `Rivalidad con ${other.nombre}: falta la relación inversa ("${INVERSE_ROLE[rol]}") en su ficha.`);
    }
  }));

  // Especies representativas de la cronología: fichas existentes y del mismo período.
  eras.forEach((era) => era.periodos.forEach((period) => period.animales.forEach((id) => {
    const animal = animals.find((a) => a.id === id);
    if (!animal) issue(errors, null, `Cronología (${period.nombre}): no existe la ficha #${id}.`);
    else if (animal.era !== period.nombre) issue(errors, animal, `Cronología: es del ${animal.era}, no del ${period.nombre}.`);
  })));

  return { errors, warnings, mappedCount };
}

// Mitos y realidades (myths.js): la ficha enlazada existe y el texto está en los cuatro idiomas.
export function validateMyths({ animals, myths }) {
  const errors = [];
  const names = new Set(animals.map((a) => a.nombre));
  myths.forEach((m) => {
    if (m.ficha !== null && !names.has(m.ficha)) errors.push({ nombre: `Mito "${m.id}"`, message: `No existe la ficha ${m.ficha}.` });
    ["es", "en", "fr", "it"].forEach((lang) => {
      if (!hasText(m.myth[lang]) || !hasText(m.reality[lang])) errors.push({ nombre: `Mito "${m.id}"`, message: `Falta el texto en ${lang}.` });
    });
    if (!hasHttpUrl(m.source?.url)) errors.push({ nombre: `Mito "${m.id}"`, message: "Falta la fuente." });
  });
  return errors;
}

// Historia de la paleontología: cada hito con año, título y texto en los 4 idiomas, fuente, y fichas y
// dossier de extinción que existan. `extinctionIds` es la lista de ids de los dossiers.
export function validateHistory({ animals, history, extinctionIds = [] }) {
  const errors = [];
  const names = new Set(animals.map((a) => a.nombre));
  history.forEach((h, i) => {
    const label = `Hito ${h.year ?? i + 1}`;
    if (!/^\d{3,4}$/.test(h.year ?? "")) errors.push({ nombre: label, message: "El año debe tener 3 o 4 cifras." });
    ["es", "en", "fr", "it"].forEach((lang) => {
      if (!hasText(h.title?.[lang]) || !hasText(h.text?.[lang])) errors.push({ nombre: label, message: `Falta el título o el texto en ${lang}.` });
    });
    (h.fichas ?? []).forEach((name) => {
      if (!names.has(name)) errors.push({ nombre: label, message: `No existe la ficha ${name}.` });
    });
    if (h.extincion && !extinctionIds.includes(h.extincion)) errors.push({ nombre: label, message: `No existe el dossier de extinción ${h.extincion}.` });
    if (!hasHttpUrl(h.source?.url)) errors.push({ nombre: label, message: "Falta la fuente." });
  });
  return errors;
}

// Guía de fósiles: cada fósil con nombre, edad, rasgos y confusión en los 4 idiomas, fichas existentes y
// fuente; los pasos, los falsos fósiles y los artículos de ley, también en los 4 idiomas.
export function validateFossilGuide({ animals, fossils, steps, pseudofossils, law }) {
  const errors = [];
  const langs = ["es", "en", "fr", "it"];
  const names = new Set(animals.map((a) => a.nombre));
  const ids = new Set();
  fossils.forEach((f, i) => {
    const label = `Fósil "${f.id ?? i + 1}"`;
    if (ids.has(f.id)) errors.push({ nombre: label, message: "Id repetido." });
    ids.add(f.id);
    langs.forEach((lang) => {
      ["name", "age", "look", "confuse"].forEach((field) => {
        if (!hasText(f[field]?.[lang])) errors.push({ nombre: label, message: `Falta ${field} en ${lang}.` });
      });
    });
    (f.fichas ?? []).forEach((name) => {
      if (!names.has(name)) errors.push({ nombre: label, message: `No existe la ficha ${name}.` });
    });
    if (!hasHttpUrl(f.source?.url)) errors.push({ nombre: label, message: "Falta la fuente." });
  });
  const texts = [
    ...steps.map((s, i) => [`Paso ${i + 1}`, s]),
    ["Falsos fósiles", pseudofossils.text],
    ...law.articles.map((a) => [`Ley ${a.ref}`, a]),
    ["Ley: comunidades", law.regions],
  ];
  texts.forEach(([label, t]) => langs.forEach((lang) => {
    if (!hasText(t?.[lang])) errors.push({ nombre: label, message: `Falta el texto en ${lang}.` });
  }));
  if (!hasHttpUrl(pseudofossils.source?.url)) errors.push({ nombre: "Falsos fósiles", message: "Falta la fuente." });
  law.articles.forEach((a) => {
    if (!hasHttpUrl(a.url)) errors.push({ nombre: `Ley ${a.ref}`, message: "Falta el enlace al BOE." });
  });
  return errors;
}

// Rutas guiadas: cada parada es una ficha existente, sin repetir, y todos los textos en los 4 idiomas.
export function validateRoutes({ animals, routes }) {
  const errors = [];
  const ids = new Set(animals.map((a) => a.id));
  const langs = ["es", "en", "fr", "it"];
  routes.forEach((r) => {
    const label = `Ruta "${r.id}"`;
    langs.forEach((lang) => {
      if (!hasText(r.title[lang]) || !hasText(r.intro[lang])) errors.push({ nombre: label, message: `Falta el título o la introducción en ${lang}.` });
    });
    const seen = new Set();
    r.stops.forEach(([id, note]) => {
      if (!ids.has(id)) errors.push({ nombre: label, message: `No existe la ficha #${id}.` });
      if (seen.has(id)) errors.push({ nombre: label, message: `La ficha #${id} aparece dos veces.` });
      seen.add(id);
      langs.forEach((lang) => { if (!hasText(note[lang])) errors.push({ nombre: label, message: `Parada #${id}: falta el texto en ${lang}.` }); });
    });
  });
  return errors;
}

// Yacimientos (sites.js): id único, textos en los 4 idiomas, fichas existentes y sin repetir, la ficha de
// las coordenadas entre las suyas y con coordenadas, períodos existentes, una edad y una fuente.
export function validateSites({ animals, sites, coords, periodIds }) {
  const errors = [];
  const byId = new Map(animals.map((a) => [a.id, a]));
  const langs = ["es", "en", "fr", "it"];
  const seenIds = new Set();
  sites.forEach((site, i) => {
    const label = `Yacimiento "${site.id ?? i + 1}"`;
    if (seenIds.has(site.id)) errors.push({ nombre: label, message: "Id repetido." });
    seenIds.add(site.id);
    ["name", "place", "environment", "text", "discovery"].forEach((field) => langs.forEach((lang) => {
      if (!hasText(site[field]?.[lang])) errors.push({ nombre: label, message: `Falta ${field} en ${lang}.` });
    }));
    const seen = new Set();
    (site.fichas ?? []).forEach((id) => {
      if (!byId.has(id)) errors.push({ nombre: label, message: `No existe la ficha #${id}.` });
      if (seen.has(id)) errors.push({ nombre: label, message: `La ficha #${id} aparece dos veces.` });
      seen.add(id);
    });
    if (!site.fichas?.length) errors.push({ nombre: label, message: "No tiene fichas." });
    const from = byId.get(site.coordsFrom);
    if (!seen.has(site.coordsFrom)) errors.push({ nombre: label, message: "La ficha de las coordenadas no está entre sus fichas." });
    else if (!coords[from?.nombre?.toUpperCase()]) errors.push({ nombre: label, message: `La ficha #${site.coordsFrom} no tiene coordenadas.` });
    if (!site.periods?.length || !site.periods.every((id) => periodIds.includes(id))) errors.push({ nombre: label, message: "Período desconocido." });
    const age = site.ma ?? site.years;
    if (!Array.isArray(age) || age.length !== 2 || !(age[0] >= age[1]) || !(age[1] > 0)) errors.push({ nombre: label, message: "Edad no válida: [desde, hasta]." });
    if (!hasHttpUrl(site.source?.url) || !hasText(site.source?.title)) errors.push({ nombre: label, message: "Falta la fuente." });
  });
  return errors;
}

// Parientes vivos (livingRelatives.js): cada regla con fichas existentes o un clado conocido, un tipo válido,
// un pariente existente (opcional en «alive» y «debated»), textos en los 4 idiomas y una fuente; ninguna ficha nombrada dos veces.
export function validateRelatives({ animals, relatives, relations, cladeIds }) {
  const errors = [];
  const ids = new Set(animals.map((a) => Number(a.id)));
  const kinds = ["alive", "species", "descendants", "closest", "ended", "debated"];
  const langs = ["es", "en", "fr", "it"];
  const named = new Set();
  Object.entries(relatives).forEach(([key, r]) => {
    const label = `Pariente "${key}"`;
    if (!hasText(r.sci)) errors.push({ nombre: label, message: "Falta el nombre científico." });
    langs.forEach((lang) => { if (!hasText(r.name?.[lang])) errors.push({ nombre: label, message: `Falta el nombre en ${lang}.` }); });
  });
  relations.forEach((rule, i) => {
    const label = `Regla de parientes ${i + 1} (${rule.clade ?? rule.ids?.join(", ")})`;
    if (!rule.clade && !rule.ids?.length) errors.push({ nombre: label, message: "Necesita ids o clade." });
    (rule.ids ?? []).forEach((id) => {
      if (!ids.has(id)) errors.push({ nombre: label, message: `No existe la ficha #${id}.` });
      if (named.has(id)) errors.push({ nombre: label, message: `La ficha #${id} está en dos reglas.` });
      named.add(id);
    });
    [rule.clade, rule.except].filter(Boolean).forEach((c) => { if (!cladeIds.includes(c)) errors.push({ nombre: label, message: `Clado desconocido: ${c}.` }); });
    if (!kinds.includes(rule.kind)) errors.push({ nombre: label, message: `Tipo desconocido: ${rule.kind}.` });
    if (rule.rel ? !relatives[rule.rel] : !["alive", "debated"].includes(rule.kind)) errors.push({ nombre: label, message: `Pariente desconocido: ${rule.rel}.` });
    langs.forEach((lang) => { if (!hasText(rule.text?.[lang])) errors.push({ nombre: label, message: `Falta el texto en ${lang}.` }); });
    if (!hasHttpUrl(rule.source?.url) || !hasText(rule.source?.titulo)) errors.push({ nombre: label, message: "Falta la fuente." });
  });
  return errors;
}

// Convivencia (lifespans.js): cada ficha con su aparición, de un tipo conocido, no posterior a su extinción
// ni a su período; si solo se sabe el período («p»), la aparición es el comienzo del período.
export function validateLifespans({ animals, appearances, bases, lifespan, periodStart }) {
  const errors = [];
  const ids = new Set(animals.map((a) => Number(a.id)));
  Object.keys(appearances).forEach((id) => { if (!ids.has(Number(id))) errors.push({ nombre: `Aparición #${id}`, message: "No existe la ficha." }); });
  animals.forEach((a) => {
    const label = a.nombre;
    const entry = appearances[Number(a.id)];
    if (!entry) { errors.push({ nombre: label, message: "Falta su aparición en lifespans.js." }); return; }
    const [from, basis] = entry;
    if (!bases.includes(basis)) errors.push({ nombre: label, message: `Origen de la fecha desconocido: ${basis}.` });
    const span = lifespan(a);
    if (!span) errors.push({ nombre: label, message: "No tiene extinción con la que cerrar la barra." });
    else if (from < span.to) errors.push({ nombre: label, message: `Aparece (${from} Ma) después de extinguirse (${span.to} Ma).` });
    if (basis === "p" && from !== periodStart[a.era]) errors.push({ nombre: label, message: "Con «p», la aparición es el comienzo de su período." });
  });
  return errors;
}

// Red trófica (foodWeb.js): cada enlace une fichas que existen o animales de EXTERNAL, con un tipo, una prueba
// y una fuente válidos; dos fichas enlazadas tienen que ser del mismo período, salvo que el enlace fije `era`.
export function validateFoodWeb({ animals, links, external, evidence, periodNames }) {
  const errors = [];
  const byId = new Map(animals.map((a) => [Number(a.id), a]));
  links.forEach((l, i) => {
    const label = `Enlace trófico ${i + 1} (${l.from} > ${l.to})`;
    [l.from, l.to].forEach((n) => {
      if (typeof n === "number" ? !byId.has(n) : !external[n]) errors.push({ nombre: label, message: `No existe: ${n}.` });
    });
    if (!["eats", "competes"].includes(l.kind)) errors.push({ nombre: label, message: `Tipo desconocido: ${l.kind}.` });
    if (!evidence.includes(l.evidence)) errors.push({ nombre: label, message: `Prueba desconocida: ${l.evidence}.` });
    if (!hasHttpUrl(l.source?.url) || !hasText(l.source?.titulo)) errors.push({ nombre: label, message: "Falta la fuente." });
    if (l.era && !periodNames.includes(l.era)) errors.push({ nombre: label, message: `Período desconocido: ${l.era}.` });
    const a = byId.get(l.from);
    const b = byId.get(l.to);
    if (a && b && !l.era && a.era !== b.era) errors.push({ nombre: label, message: "Las dos fichas son de períodos distintos." });
  });
  Object.entries(external).forEach(([key, e]) => {
    if (!periodNames.includes(e.era)) errors.push({ nombre: `Animal externo "${key}"`, message: "Período desconocido." });
    ["es", "en", "fr", "it"].forEach((lang) => { if (!hasText(e.name?.[lang])) errors.push({ nombre: `Animal externo "${key}"`, message: `Falta el nombre en ${lang}.` }); });
  });
  return errors;
}

// Paisajes (v0.13): un apartado por cada período, con título y texto en los 4 idiomas y al menos una fuente
// con DOI o URL.
export function validateLandscapes({ landscapes, periodNames }) {
  const errors = [];
  periodNames.forEach((p) => { if (!landscapes[p]) errors.push({ nombre: `Paisaje del ${p}`, message: "Falta." }); });
  Object.entries(landscapes).forEach(([p, l]) => {
    const label = `Paisaje del ${p}`;
    if (!periodNames.includes(p)) errors.push({ nombre: label, message: "Período desconocido." });
    ["es", "en", "fr", "it"].forEach((lang) => {
      if (!hasText(l.title?.[lang])) errors.push({ nombre: label, message: `Falta el título en ${lang}.` });
      if (!hasText(l.text?.[lang])) errors.push({ nombre: label, message: `Falta el texto en ${lang}.` });
    });
    if (!l.sources?.length || l.sources.some((s) => !hasText(s.label) || !hasHttpUrl(s.url))) errors.push({ nombre: label, message: "Falta una fuente con título y enlace." });
    if (l.photo) {
      if (!hasText(l.photo.file) || !hasText(l.photo.author) || !hasText(l.photo.license)) errors.push({ nombre: label, message: "La foto necesita archivo, autor y licencia." });
      ["es", "en", "fr", "it"].forEach((lang) => { if (!hasText(l.photo.caption?.[lang])) errors.push({ nombre: label, message: `Falta el pie de foto en ${lang}.` }); });
    }
  });
  return errors;
}

// Relatos en audio (periodStories.js): uno por período, con texto en los 4 idiomas, de 500 a 1400
// caracteres (alrededor de un minuto leído), y con enlaces [[Nombre]] solo a fichas que existen.
export function validatePeriodStories({ stories, periodNames, animals }) {
  const errors = [];
  const names = new Set(animals.map((a) => a.nombre.toLowerCase()));
  periodNames.forEach((p) => { if (!stories[p]) errors.push({ nombre: `Relato del ${p}`, message: "Falta." }); });
  Object.entries(stories).forEach(([p, story]) => {
    const label = `Relato del ${p}`;
    if (!periodNames.includes(p)) errors.push({ nombre: label, message: "Período desconocido." });
    ["es", "en", "fr", "it"].forEach((lang) => {
      const text = story?.[lang];
      if (!hasText(text)) { errors.push({ nombre: label, message: `Falta el texto en ${lang}.` }); return; }
      const plain = text.replace(/\[\[([^\]]+)\]\]/g, (_, link) => link.split("|").pop());
      if (plain.length < 500 || plain.length > 1400) errors.push({ nombre: label, message: `El texto en ${lang} tiene ${plain.length} caracteres (de 500 a 1400).` });
      for (const m of text.matchAll(/\[\[([^\]]+)\]\]/g)) {
        const name = m[1].split("|")[0].toLowerCase();
        if (!names.has(name)) errors.push({ nombre: label, message: `Enlace a una ficha que no existe (${lang}): ${m[1]}.` });
      }
    });
  });
  return errors;
}

// Glosario: cada término con formas y definición en los 4 idiomas, sin identificadores repetidos.
export function validateGlossary({ glossary }) {
  const errors = [];
  const seen = new Set();
  glossary.forEach((e) => {
    const label = `Término "${e.id}"`;
    if (seen.has(e.id)) errors.push({ nombre: label, message: "Identificador repetido." });
    seen.add(e.id);
    ["es", "en", "fr", "it"].forEach((lang) => {
      if (!e.forms[lang]?.length || !e.forms[lang].every(hasText)) errors.push({ nombre: label, message: `Faltan las formas en ${lang}.` });
      if (!hasText(e.def[lang])) errors.push({ nombre: label, message: `Falta la definición en ${lang}.` });
    });
  });
  return errors;
}

// Álbumes de fotos: cada clave es una ficha, sin archivos repetidos ni la imagen principal otra vez.
export function validateAlbums({ animals, albums }) {
  const errors = [];
  const byId = new Map(animals.map((a) => [a.id, a]));
  Object.entries(albums).forEach(([id, files]) => {
    const animal = byId.get(Number(id));
    if (!animal) {
      errors.push({ nombre: `Álbum ${id}`, message: "No hay ninguna ficha con ese id." });
      return;
    }
    if (!Array.isArray(files) || !files.length || !files.every(hasText)) {
      errors.push({ nombre: animal.nombre, message: "El álbum debe ser una lista de nombres de archivo de Commons." });
      return;
    }
    if (new Set(files).size !== files.length) errors.push({ nombre: animal.nombre, message: "El álbum repite una foto." });
    const cover = decodeURIComponent(animal.imagen.split("?")[0].split("/").pop());
    if (files.includes(cover)) errors.push({ nombre: animal.nombre, message: "El álbum repite la imagen principal." });
  });
  return errors;
}

// Reconstrucciones históricas: fichas existentes, al menos dos pasos, la última es la de hoy (label null)
// y todas las anteriores tienen fecha; textos en los 4 idiomas.
export function validateReconstructions({ animals, reconstructions }) {
  const errors = [];
  const ids = new Set(animals.map((a) => a.id));
  const seen = new Set();
  reconstructions.forEach(({ id, steps }) => {
    const label = `Reconstrucciones de la ficha ${id}`;
    if (!ids.has(id)) errors.push({ nombre: label, message: "No hay ninguna ficha con ese id." });
    if (seen.has(id)) errors.push({ nombre: label, message: "Ficha repetida." });
    seen.add(id);
    if (steps.length < 2) errors.push({ nombre: label, message: "Necesita al menos dos reconstrucciones." });
    steps.forEach((step, i) => {
      const last = i === steps.length - 1;
      if (last !== (step.label === null)) errors.push({ nombre: label, message: `Paso ${i + 1}: solo la última reconstrucción (la de hoy) va sin fecha.` });
      if (!hasText(step.file)) errors.push({ nombre: label, message: `Paso ${i + 1}: falta el archivo de Commons.` });
      ["es", "en", "fr", "it"].forEach((lang) => {
        if (!hasText(step.text[lang])) errors.push({ nombre: label, message: `Paso ${i + 1}: falta el texto en ${lang}.` });
      });
    });
  });
  return errors;
}
