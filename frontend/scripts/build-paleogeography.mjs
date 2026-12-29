// scripts/build-paleogeography.mjs — `npm run paleogeography` (a mano, no en cada build).
// «Pangea en movimiento» (v0.13): descarga del GPlates Web Service las costas de cada momento
// (modelo de placas de Merdith et al. 2021, de 1000 millones de años a hoy), las simplifica para que
// pesen poco en el móvil y reconstruye dónde estaba el yacimiento de cada ficha en su período.
//
// Escribe:
//   public/pangea/<ma>.json         las costas de ese momento: { t, rings: [[[lon, lat], …], …] }
//   src/data/paleogeography.js      los momentos, la fuente y la posición de cada ficha en cada uno
//
// Hay que volver a ejecutarlo si cambian las coordenadas o el período de alguna ficha: la página
// solo dibuja una ficha si sus coordenadas actuales coinciden con las que se reconstruyeron.
import { mkdir, writeFile } from "node:fs/promises";
import { geoArea } from "d3-geo";
import { allAnimals } from "../src/data/allData.js";
import { ANIMAL_COORDS } from "../src/data/animalCoords.js";
import { ERAS } from "../src/data/timelineData.js";

const PERIOD_RANGES = Object.fromEntries(ERAS.flatMap((e) => e.periodos.map((p) => [p.nombre, [p.inicio, p.fin]])));

const GWS = "https://gws.gplates.org";
const MODEL = "MERDITH2021";
const STEPS = [0, 1, 3, ...Array.from({ length: 64 }, (_, i) => (i + 1) * 10)]; // 0 … 640 Ma
const OUT_DIR = new URL("../public/pangea/", import.meta.url);
const DATA_FILE = new URL("../src/data/paleogeography.js", import.meta.url);
const TOLERANCE = 0.5; // grados, para Douglas-Peucker
const MIN_AREA = 3; // grados², los islotes más pequeños se descartan

async function getJson(url) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "PaleoArchivo/1.0 (https://paleoarchivo.vercel.app)" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt >= 4) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

// Douglas-Peucker sobre lon/lat, suficiente a esta escala. Un anillo cerrado (primer punto = último)
// se parte por su punto más lejano al primero, porque un tramo de longitud cero no mide distancias.
function simplify(points, tol) {
  const [x0, y0] = points[0] ?? [];
  const last = points[points.length - 1];
  if (points.length > 3 && last[0] === x0 && last[1] === y0) {
    let far = 1;
    points.forEach(([x, y], i) => { if (Math.hypot(x - x0, y - y0) > Math.hypot(points[far][0] - x0, points[far][1] - y0)) far = i; });
    return [...simplifyOpen(points.slice(0, far + 1), tol).slice(0, -1), ...simplifyOpen(points.slice(far), tol)];
  }
  return simplifyOpen(points, tol);
}

function simplifyOpen(points, tol) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length);
  keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = points[a];
    const [bx, by] = points[b];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1e-12;
    let max = 0;
    let idx = -1;
    for (let i = a + 1; i < b; i += 1) {
      const d = Math.abs(dy * points[i][0] - dx * points[i][1] + bx * ay - by * ax) / len;
      if (d > max) { max = d; idx = i; }
    }
    if (max > tol && idx > 0) { keep[idx] = 1; stack.push([a, idx], [idx, b]); }
  }
  return points.filter((_, i) => keep[i]);
}

const planarArea = (ring) => Math.abs(ring.reduce((s, [x, y], i) => {
  const [nx, ny] = ring[(i + 1) % ring.length];
  return s + x * ny - nx * y;
}, 0)) / 2;

function rings(geojson) {
  const out = [];
  for (const feature of geojson.features ?? []) {
    const g = feature.geometry;
    if (!g) continue;
    const polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
    for (const poly of polys) {
      const outer = poly[0];
      if (!outer || planarArea(outer) < MIN_AREA) continue;
      // Sin vértices justo en el polo ni en ±180° (los trozos de la Antártida cortados por GPlates): d3 los
      // recorta mal y pinta de tierra el resto del mapa. La página aplica el mismo ajuste (safeRing).
      let ring = simplify(outer, TOLERANCE).map(([x, y]) => [
        Math.max(-179.95, Math.min(179.95, Math.round(x * 10) / 10)),
        Math.max(-89.5, Math.min(89.5, Math.round(y * 10) / 10)),
      ]);
      if (ring.length < 4) continue;
      // d3 entiende el anillo exterior en sentido horario; si encierra más de medio globo, va al revés.
      if (geoArea({ type: "Polygon", coordinates: [ring] }) > 2 * Math.PI) ring = ring.reverse();
      out.push(ring);
    }
  }
  return out;
}

// Momentos en los que aparece cada ficha: los de su período, o el más cercano a su mitad si no cae ninguno.
function stepsFor(animal) {
  const range = PERIOD_RANGES[animal.era];
  if (!range) return [];
  const [from, to] = range;
  const inside = STEPS.filter((t) => t <= from && t >= to);
  if (inside.length) return inside;
  const mid = (from + to) / 2;
  return [STEPS.reduce((best, t) => (Math.abs(t - mid) < Math.abs(best - mid) ? t : best), STEPS[0])];
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const placed = allAnimals
    .map((a) => ({ id: Number(a.id), coords: ANIMAL_COORDS[a.nombre?.toUpperCase()], steps: stepsFor(a) }))
    .filter((a) => a.coords && Number.isFinite(a.coords.lon) && Number.isFinite(a.coords.lat) && a.steps.length);
  const points = {};
  let bytes = 0;
  for (const t of STEPS) {
    const coast = await getJson(`${GWS}/reconstruct/coastlines_low/?time=${t}&model=${MODEL}`);
    const json = JSON.stringify({ t, rings: rings(coast) });
    bytes += json.length;
    await writeFile(new URL(`${t}.json`, OUT_DIR), json);
    const alive = placed.filter((a) => a.steps.includes(t));
    if (alive.length) {
      const query = alive.map((a) => `${a.coords.lon},${a.coords.lat}`).join(",");
      const res = await getJson(`${GWS}/reconstruct/reconstruct_points/?points=${query}&time=${t}&model=${MODEL}`);
      const coords = res.coordinates ?? [];
      points[t] = alive.map((a, i) => coords[i] && [a.id, Math.round(coords[i][0] * 100) / 100, Math.round(coords[i][1] * 100) / 100]).filter(Boolean);
    }
    console.log(`${t} Ma: ${(json.length / 1024).toFixed(0)} KB, ${points[t]?.length ?? 0} fichas`);
  }
  const from = Object.fromEntries(placed.map((a) => [a.id, [a.coords.lon, a.coords.lat]]));
  const file = `// src/data/paleogeography.js
// Generado por scripts/build-paleogeography.mjs (npm run paleogeography). No lo edites a mano.
// Costas en public/pangea/<ma>.json. Modelo de placas: Merdith et al. (2021), a través del GPlates Web Service.

export const PALEO_MODEL = {
  name: "Merdith et al. (2021)",
  title: "Extending full-plate tectonic models into deep time: linking the Neoproterozoic and the Phanerozoic",
  url: "https://doi.org/10.1016/j.earscirev.2020.103477",
  service: "https://gws.gplates.org",
};

export const PALEO_STEPS = ${JSON.stringify(STEPS)};

// Coordenadas actuales con las que se reconstruyó cada ficha: [lon, lat].
export const PALEO_FROM = ${JSON.stringify(from)};

// Por momento (Ma): [id, lon, lat] de cada ficha en su posición de entonces.
export const PALEO_POINTS = ${JSON.stringify(points)};
`;
  await writeFile(DATA_FILE, file);
  console.log(`Costas: ${STEPS.length} momentos, ${(bytes / 1024 / 1024).toFixed(2)} MB en total.`);
}

main().catch((err) => { console.error(err.message); process.exitCode = 1; });
