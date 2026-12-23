// scripts/catalog/regenerate.mjs — node scripts/catalog/regenerate.mjs [catalog.json]
// Escribe en src/data los archivos de datos generados a partir de un catalog.json.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { DATA_DIR, renderFiles } from "./catalog.mjs";

const source = process.argv[2] ?? "catalog.json";
const catalog = JSON.parse(await readFile(source, "utf8"));
const files = renderFiles(catalog);
for (const [path, text] of files) {
  const url = new URL(path, DATA_DIR);
  await mkdir(new URL(".", url), { recursive: true });
  await writeFile(url, text);
}
console.log(`${files.size} archivos regenerados en src/data desde ${source}.`);
