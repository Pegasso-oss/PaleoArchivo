// scripts/build-climate.mjs — `npm run climate` (a mano, no en cada build).
// «Clima de cada período» (v0.13): descarga la reconstrucción PhanDA de Judd et al. (2024, Science,
// doi:10.1126/science.adk3705) —temperatura media global en superficie y CO₂ atmosférico por etapa, de hace
// 487 millones de años a hoy— del repositorio de sus autores (github.com/EJJudd/PhanDA, CC BY 4.0) y la
// guarda en src/data/climate.js.
//
// De cada etapa se guardan la mediana y el intervalo del 16 al 84 % (una desviación típica) de las dos
// series; la temperatura con un decimal y el CO₂ en ppm enteras.
//
// El nivel del mar sale de van der Meer et al. (2022, Gondwana Research, doi:10.1016/j.gr.2022.07.014,
// CC BY 4.0): su curva «TGE» (tectono-glacio-eustática) en pasos de 1 millón de años, con su mínimo y su
// máximo, en metros sobre el nivel actual, de la tabla suplementaria (un .xlsx que se lee aquí sin
// dependencias: un .zip con XML dentro).
import { writeFile } from "node:fs/promises";
import { inflateRawSync } from "node:zlib";

const CSV_URL = "https://raw.githubusercontent.com/EJJudd/PhanDA/main/5_Outputs/PhanDA_GMSTandCO2_percentiles.csv";
const SEA_URL = "https://ars.els-cdn.com/content/image/1-s2.0-S1342937X22002192-mmc1.xlsx";
const SEA_MAX_MA = 490;
const DATA_FILE = new URL("../src/data/climate.js", import.meta.url);

// Lo mínimo de un .zip para leer un .xlsx: el directorio central y los ficheros comprimidos con deflate.
function unzip(buf) {
  const files = {};
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd -= 1;
  if (eocd < 0) throw new Error("No es un .zip");
  let p = buf.readUInt32LE(eocd + 16);
  const count = buf.readUInt16LE(eocd + 10);
  for (let i = 0; i < count; i += 1) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const raw = buf.subarray(start, start + size);
    files[name] = (method === 8 ? inflateRawSync(raw) : raw).toString("utf8");
    p += 46 + nameLen + extraLen + commentLen;
  }
  return files;
}

// Filas de la primera hoja como { A: valor, B: valor, … }.
function firstSheet(files) {
  const shared = [...(files["xl/sharedStrings.xml"] ?? "").matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map(([, si]) => [...si.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map((m) => m[1]).join(""));
  const xml = files["xl/worksheets/sheet1.xml"];
  return [...xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map(([, row]) => {
    const out = {};
    for (const [, attrs, inner] of row.matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const col = attrs.match(/r="([A-Z]+)/)[1];
      const v = inner?.match(/<v>([^<]*)<\/v>/)?.[1];
      if (v === undefined) continue;
      out[col] = /t="s"/.test(attrs) ? shared[Number(v)] : v;
    }
    return out;
  });
}

async function getBuffer(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "PaleoArchivo/1.0 (https://paleoarchivo.vercel.app)" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (attempt >= 4) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
}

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

// Nivel del mar: columnas Ma (A) y TGE_SL_isocorr_m media, mínimo y máximo (AI, AJ, AK).
const rows = firstSheet(unzip(await getBuffer(SEA_URL)));
const headerRow = rows.findIndex((r) => r.A === "Ma");
if (headerRow < 0 || rows[headerRow].AI !== "TGE_SL_isocorr_m") throw new Error("La tabla del nivel del mar no tiene la forma esperada.");
const sea = rows.slice(headerRow + 2)
  .filter((r) => r.A !== undefined && r.AI !== undefined && Number(r.A) <= SEA_MAX_MA)
  .map((r) => {
    const [avg, a, b] = [Number(r.AI), Number(r.AJ), Number(r.AK)];
    return [Number(r.A), Math.round(avg), Math.round(Math.min(a, b, avg)), Math.round(Math.max(a, b, avg))];
  })
  .sort((x, y) => y[0] - x[0]);
if (sea.length < SEA_MAX_MA || sea.some((s) => s.some((v) => !Number.isFinite(v)))) throw new Error("Serie del nivel del mar incompleta.");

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

// van der Meer et al. (2022): nivel medio del mar en metros sobre el actual, cada millón de años.
// Cada punto: [Ma, media, mínimo, máximo].
export const SEA_LEVEL_SOURCE = {
  title: "van der Meer et al. (2022), Long-term Phanerozoic global mean sea level, Gondwana Research 111, 103–121",
  doi: "https://doi.org/10.1016/j.gr.2022.07.014",
  data: ${JSON.stringify(SEA_URL)},
  license: "CC BY 4.0",
  downloaded: "${today}",
};

export const SEA_LEVEL = ${JSON.stringify(sea)};
`;
await writeFile(DATA_FILE, file);
console.log(`Clima: ${stages.length} etapas, de ${stages[0][1]} Ma a ${stages.at(-1)[2]} Ma; nivel del mar: ${sea.length} puntos.`);
