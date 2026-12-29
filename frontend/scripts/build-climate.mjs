// scripts/build-climate.mjs — `npm run climate` (a mano, no en cada build).
// «Clima de cada período» (v0.13): descarga la reconstrucción PhanDA de Judd et al. (2024, Science,
// doi:10.1126/science.adk3705) —temperatura media global en superficie y CO₂ atmosférico por etapa, de hace
// 487 millones de años a hoy— del repositorio de sus autores (github.com/EJJudd/PhanDA, CC BY 4.0) y la
// guarda en src/data/climate.js.
//
// De cada etapa se guardan la mediana y el intervalo del 16 al 84 % (una desviación típica) de las dos
// series; la temperatura con un decimal y el CO₂ en ppm enteras.
import { writeFile } from "node:fs/promises";

const CSV_URL = "https://raw.githubusercontent.com/EJJudd/PhanDA/main/5_Outputs/PhanDA_GMSTandCO2_percentiles.csv";
const DATA_FILE = new URL("../src/data/climate.js", import.meta.url);

async function getText(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "PaleoArchivo/1.0 (https://paleoarchivo.vercel.app)" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      if (attempt >= 4) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
}

const [header, ...lines] = (await getText(CSV_URL)).trim().split(/\r?\n/);
const cols = header.split(",");
const col = (name) => {
  const i = cols.indexOf(name);
  if (i < 0) throw new Error(`Falta la columna ${name} en el CSV.`);
  return i;
};
const C = Object.fromEntries(["Stage", "UpperAge", "LowerAge", "GMST_16", "GMST_50", "GMST_84", "CO2_16", "CO2_50", "CO2_84"].map((n) => [n, col(n)]));
const r1 = (v) => Math.round(Number(v) * 10) / 10;
const r0 = (v) => Math.round(Number(v));

const stages = lines
  .map((line) => line.split(","))
  .map((f) => [f[C.Stage], Number(f[C.LowerAge]), Number(f[C.UpperAge]),
    r1(f[C.GMST_16]), r1(f[C.GMST_50]), r1(f[C.GMST_84]), r0(f[C.CO2_16]), r0(f[C.CO2_50]), r0(f[C.CO2_84])])
  .sort((a, b) => b[1] - a[1]);
if (stages.length < 70 || stages.some((s) => s.slice(1).some((v) => !Number.isFinite(v)))) {
  throw new Error("El CSV no tiene la forma esperada.");
}

const today = new Date().toISOString().slice(0, 10);
const file = `// src/data/climate.js — generado por \`npm run climate\` (scripts/build-climate.mjs); no editar a mano.
// PhanDA (Judd et al. 2024, Science): temperatura media global en superficie (°C) y CO₂ atmosférico (ppm)
// por etapa. Cada etapa: [nombre, comienzo en Ma, final en Ma, temp. 16 %, temp. mediana, temp. 84 %,
// CO₂ 16 %, CO₂ mediana, CO₂ 84 %].

export const CLIMATE_SOURCE = {
  title: "Judd et al. (2024), A 485-million-year history of Earth's surface temperature, Science 385, eadk3705",
  doi: "https://doi.org/10.1126/science.adk3705",
  data: "https://github.com/EJJudd/PhanDA",
  license: "CC BY 4.0",
  downloaded: "${today}",
};

export const CLIMATE = [
${stages.map((s) => `  ${JSON.stringify(s)},`).join("\n")}
];
`;
await writeFile(DATA_FILE, file);
console.log(`Clima: ${stages.length} etapas, de ${stages[0][1]} Ma a ${stages.at(-1)[2]} Ma.`);
