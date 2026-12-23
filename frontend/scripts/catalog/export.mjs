// scripts/catalog/export.mjs — node scripts/catalog/export.mjs [salida.json]
// Exporta los archivos de datos de src/data a un único catalog.json (por defecto, ./catalog.json).
import { writeFile } from "node:fs/promises";
import { buildCatalog } from "./catalog.mjs";

const out = process.argv[2] ?? "catalog.json";
const catalog = await buildCatalog();
await writeFile(out, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`Catálogo exportado a ${out}: ${catalog.fichas.length} fichas en ${catalog.periodos.length} períodos.`);
