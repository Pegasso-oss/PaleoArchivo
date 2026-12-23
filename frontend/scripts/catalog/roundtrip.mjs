// scripts/catalog/roundtrip.mjs — npm run catalog:roundtrip
// Prueba de la v0.11: exporta src/data a un catálogo (pasando por JSON, como se guardará en Mongo),
// lo vuelve a convertir en archivos y comprueba que salen idénticos byte a byte a los actuales.
// Sale con código 1 si algún archivo difiere (lo usa el workflow de CI).
import { readFile } from "node:fs/promises";
import { buildCatalog, DATA_DIR, renderFiles } from "./catalog.mjs";

const catalog = JSON.parse(JSON.stringify(await buildCatalog()));
const files = renderFiles(catalog);
const different = [];
for (const [path, text] of files) {
  // Git guarda los archivos con saltos LF; en Windows pueden salir con CRLF al hacer checkout.
  const current = (await readFile(new URL(path, DATA_DIR), "utf8").catch(() => null))?.replaceAll("\r\n", "\n") ?? null;
  if (current === text) continue;
  if (current === null) {
    different.push(`${path}: no existe`);
    continue;
  }
  const a = current.split("\n");
  const b = text.split("\n");
  const line = a.findIndex((l, i) => l !== b[i]);
  different.push(`${path}, línea ${line + 1}:\n    actual:   ${a[line]?.slice(0, 140)}\n    generado: ${b[line]?.slice(0, 140)}`);
}
console.log(`Ida y vuelta del catálogo: ${files.size - different.length}/${files.size} archivos idénticos (${catalog.fichas.length} fichas).`);
if (different.length) {
  console.log(`\nArchivos que no coinciden (${different.length}):`);
  different.forEach((d) => console.log(`- ${d}`));
  process.exitCode = 1;
}
