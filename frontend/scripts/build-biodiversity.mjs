// scripts/build-biodiversity.mjs — `npm run biodiversity` (a mano, no en cada build).
// «Curva de la biodiversidad» (v0.13): descarga de la Paleobiology Database (paleobiodb.org, CC BY 4.0)
// cuántos géneros de animales (Metazoa) hay en cada etapa geológica, del Cámbrico a hoy, y lo guarda en
// src/data/biodiversity.js.
//
// La cifra de cada etapa es la diversidad «range-through»: los géneros hallados en la etapa más los que
// se conocen antes y después de ella aunque no se hayan hallado allí (xft + xbl + xfl + xbt de la API).
// Son conteos brutos, sin corregir el muestreo: las épocas con más rocas y más paleontólogos suman más.
// Las tres etapas del Holoceno se descartan, porque casi ningún hallazgo de la base se data por etapa
// dentro del Holoceno y la curva caería a cero.
import { writeFile } from "node:fs/promises";

const URL_API = "https://paleobiodb.org/data1.2/occs/diversity.json?base_name=Metazoa&count=genera&time_reso=stage&interval=Ediacaran,Holocene";
const DATA_FILE = new URL("../src/data/biodiversity.js", import.meta.url);
const HOLOCENE_START = 0.0117;

async function getJson(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "PaleoArchivo/1.0 (https://paleoarchivo.vercel.app)" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt >= 4) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 5000 * attempt));
    }
  }
}

const { records } = await getJson(URL_API);
const stages = records
  .filter((r) => r.lag >= HOLOCENE_START)
  .map((r) => [r.nam, Number(r.eag), Number(r.lag), r.xft + r.xbl + r.xfl + r.xbt])
  .sort((a, b) => b[1] - a[1]);
if (stages.length < 80) throw new Error(`Solo ${stages.length} etapas: la respuesta de la API no es la esperada.`);

const today = new Date().toISOString().slice(0, 10);
const file = `// src/data/biodiversity.js — generado por \`npm run biodiversity\` (scripts/build-biodiversity.mjs); no editar a mano.
// Géneros de animales (Metazoa) en cada etapa geológica según la Paleobiology Database, diversidad
// «range-through» sin corregir el muestreo. Cada etapa: [nombre ICS, comienzo en Ma, final en Ma, géneros].

export const BIODIVERSITY_SOURCE = {
  title: "Paleobiology Database, diversidad de géneros de Metazoa por etapa",
  url: ${JSON.stringify(URL_API)},
  license: "CC BY 4.0",
  downloaded: "${today}",
};

export const STAGES = [
${stages.map((s) => `  ${JSON.stringify(s)},`).join("\n")}
];
`;
await writeFile(DATA_FILE, file);
console.log(`Biodiversidad: ${stages.length} etapas, de ${stages[0][1]} Ma a ${stages.at(-1)[2]} Ma.`);
