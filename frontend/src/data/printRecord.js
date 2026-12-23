// src/data/printRecord.js
// Contenido de la ficha en papel: lo usan la hoja de impresión (PrintSheet) y el PDF descargable
// (utils/recordPdf), para que las dos salidas digan exactamente lo mismo. Las fuentes van siempre;
// las preguntas de comprensión ("trivia") se añaden solo si se piden.
import { ARTICLE_SECTIONS, ARTICLE_LINK, plainText } from "./articles/index.js";
import { getDietLabel } from "./dietConfig.js";
import { formatMeasure } from "./sizeUtils.js";
import { cladeLabel } from "./taxonomy.js";
import { getAnimalCoords } from "./paleomapCoords.js";
import { SITE, displayName } from "./site.js";
import { materialLabel } from "./materials.js";

// Animales enlazados en la sección "ecosistema" del artículo, con el texto con que aparecen.
const neighbours = (article) =>
  [...new Set([...article.ecosistema.matchAll(ARTICLE_LINK)].map((m) => m[1].split("|").pop()))].slice(0, 3);

// Preguntas de comprensión: las cerradas salen de los datos de la ficha (y llevan solución);
// las abiertas remiten al artículo.
function buildQuestions({ dino, article, language, extinctionText, tSection }) {
  const q = tSection("comprehension");
  const name = displayName(dino.nombre);
  const alive = dino.estado === "VIVO";
  const near = neighbours(article);
  const closed = [
    [alive ? q.periodAlive : q.period, tSection("periodNames")[dino.era]],
    [q.diet, getDietLabel(dino.dieta, language)],
    [q.length, formatMeasure(dino.longitud, language)],
    alive ? [q.alive, q.aliveAnswer] : [q.extinct, extinctionText],
    near.length >= 2 && [q.neighbours, near.join(", ")],
  ].filter(Boolean);
  const open = [q.discovery, q.anatomy];
  const answers = [
    ...closed.map(([, answer], i) => `${i + 1}. ${answer}`),
    q.openNote.replace("{from}", closed.length + 1).replace("{to}", closed.length + open.length),
  ].join(" · ");

  return {
    title: q.title.replace("{name}", name),
    intro: q.intro,
    items: [...closed.map(([question]) => question), ...open].map((text) => text.replace("{name}", name)),
    answersTitle: q.answers,
    answers,
  };
}

// photo: la foto que el carrusel de la ficha está mostrando ({ url, fuente }).
export function buildPrintRecord({ dino, photo, article, subName, extinctionText, language, tSection }) {
  const dd = tSection("dinoDetail");
  const at = tSection("article");
  const regions = tSection("regions");
  const path = `/animal/${encodeURIComponent(dino.nombre.toLowerCase())}`;
  const url = `${SITE}${path}`;

  return {
    fileName: `${displayName(dino.nombre)} - PaleoArchivo`,
    kicker: `PaleoArchivo · #${String(dino.id).padStart(3, "0")}`,
    url,
    name: dino.nombre,
    subName,
    image: photo.url,
    imageCredit: photo.fuente && dd.printImage.replace("{url}", photo.fuente),
    rows: [
      [dd.era, tSection("periodNames")[dino.era]],
      [dd.type, cladeLabel(dino.clado, language)],
      [dd.diet, getDietLabel(dino.dieta, language)],
      [dd.length, formatMeasure(dino.longitud, language)],
      [dd.height, formatMeasure(dino.altura, language)],
      [dd.status, dino.estado === "VIVO" ? dd.alive : dd.extinct],
      [dd.extinction, extinctionText],
      [regions.label, regions[getAnimalCoords(dino)?.region]],
      [dd.fossilConservation, dino.conservacion && `${dino.conservacion} %`],
      [dd.method, dino.metodo && tSection("fossilMethods")[dino.metodo]],
      [dd.material, dino.material && materialLabel(dino.material, language)],
    ].filter(([, value]) => value),
    summary: plainText(article.resumen),
    sections: ARTICLE_SECTIONS.filter((s) => s !== "resumen").map((s) => ({ title: at[s], text: plainText(article[s]) })),
    sourcesTitle: at.fuentes,
    sources: dino.fuentes,
    footer: dd.printFooter.replace("{url}", url).replace("{date}", new Date().toLocaleDateString(language)),
    questions: buildQuestions({ dino, article, language, extinctionText, tSection }),
  };
}
