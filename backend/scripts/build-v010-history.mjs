// backend/scripts/build-v010-history.mjs — node backend/scripts/build-v010-history.mjs
// Reconstruye con Git las correcciones de datos de la v0.10 (del commit anterior a la v0.10 al último
// de la v0.10) y las escribe en backend/catalog/v010-corrections.json. Ese archivo, revisable en el
// repositorio, es lo que import-history.js carga como historial público de cada ficha.
//
// Solo cuenta los campos de datos: nombre, período, grupo, dieta, medidas, extinción, conservación,
// rivales, método y material. No cuenta la descripción, el subnombre (en la v0.10 pasó a ser un apodo),
// la foto ni las fuentes, que cambiaron en todas las fichas por la redacción de los artículos.
import { execFileSync } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { formatMeasure } from "../../frontend/src/data/sizeUtils.js";

const REPO = fileURLToPath(new URL("../../", import.meta.url));
const OUT = fileURLToPath(new URL("../catalog/v010-corrections.json", import.meta.url));
// El estado anterior a la v0.10 y sus commits, en orden.
const BEFORE = "fe21f80";
const COMMITS = ["70e8be5", "4faf8bf", "3e9cac4", "7d51d99", "2f81fc8", "c6073a4"];
export const FIELDS = ["nombre", "era", "clado", "dieta", "longitud", "altura", "extincion", "conservacion", "rival", "metodo", "material"];

const git = (...args) => execFileSync("git", args, { cwd: REPO, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

async function recordsAt(commit, dir) {
  const files = git("ls-tree", "--name-only", `${commit}:frontend/src/data/`).split("\n");
  const records = new Map();
  for (const file of files) {
    const text = git("show", `${commit}:frontend/src/data/${file}`);
    if (!/^export const dinosaurios = \[/m.test(text) || /^import /m.test(text)) continue;
    const path = join(dir, `${commit}-${file.replace(/\.js$/, ".mjs")}`);
    await writeFile(path, text);
    const { dinosaurios } = await import(pathToFileURL(path).href);
    for (const record of dinosaurios) records.set(record.id, record);
  }
  return records;
}

const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
// "0.05 metros" y "5 cm" son la misma medida escrita de otra forma: no es una corrección.
const sameMeasure = (a, b) => typeof a === "string" && typeof b === "string" && formatMeasure(a, "es") === formatMeasure(b, "es");
const changedFields = (a, b) => FIELDS.filter((field) => !same(a?.[field], b?.[field])
  && !(["longitud", "altura"].includes(field) && sameMeasure(a?.[field], b?.[field])));

const dir = await mkdtemp(join(tmpdir(), "paleo-v010-"));
try {
  const states = [await recordsAt(BEFORE, dir)];
  for (const commit of COMMITS) states.push(await recordsAt(commit, dir));
  const first = states[0];
  const last = states.at(-1);
  const corrections = [];
  for (const [id, after] of [...last].sort(([a], [b]) => a - b)) {
    const before = first.get(id);
    if (!before) continue;   // ficha nueva en la v0.10: no es una corrección
    const fields = changedFields(before, after);
    if (!fields.length) continue;
    // El último commit de la v0.10 que tocó alguno de esos campos.
    let step = COMMITS.length;
    while (step > 0 && !changedFields(states[step - 1].get(id), states[step].get(id)).some((field) => fields.includes(field))) step -= 1;
    const commit = git("rev-parse", COMMITS[step - 1]).trim();
    const fecha = git("show", "-s", "--format=%cI", commit).trim();
    corrections.push({
      animalId: id,
      commit,
      fecha,
      cambios: fields.map((campo) => ({ campo, antes: before[campo] ?? null, despues: after[campo] ?? null })),
    });
  }
  await writeFile(OUT, `${JSON.stringify({ origen: "v0.10", desde: BEFORE, hasta: COMMITS.at(-1), correcciones: corrections }, null, 1)}\n`);
  console.log(`Correcciones de la v0.10: ${corrections.length} fichas, escritas en ${OUT}.`);
} finally {
  await rm(dir, { recursive: true, force: true });
}
