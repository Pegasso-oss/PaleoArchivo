// Comprueba que los cuatro idiomas de translations.js tienen exactamente las mismas claves
// y que cada `x.clave` usado en el código, con `const x = tSection("sección")`, existe.
// Sale con código 1 si hay problemas (lo usa el workflow de CI). El panel de administración queda fuera.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const LANGS = ["es", "en", "fr", "it"];
const frontendRoot = fileURLToPath(new URL("..", import.meta.url));
const vite = await createServer({
  root: frontendRoot,
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const { translations } = await vite.ssrLoadModule("/src/data/translations.js");
await vite.close();

const flatKeys = (obj, prefix = "") => Object.entries(obj).flatMap(([key, value]) =>
  value && typeof value === "object" && !Array.isArray(value) ? flatKeys(value, `${prefix}${key}.`) : [`${prefix}${key}`]);

const keys = Object.fromEntries(LANGS.map((lang) => [lang, new Set(flatKeys(translations[lang]))]));
const all = new Set(LANGS.flatMap((lang) => [...keys[lang]]));
let problems = 0;
for (const lang of LANGS) {
  const missing = [...all].filter((key) => !keys[lang].has(key));
  if (missing.length) {
    problems += missing.length;
    console.log(`\nFaltan en ${lang} (${missing.length}):`);
    missing.forEach((key) => console.log(`- ${key}`));
  }
}
// Uso en el código: const x = tSection("sec") … x.clave / x?.clave
const ADMIN = /AdminPage\.jsx$/;
const sourceFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.jsx?$/.test(name) && !ADMIN.test(path)) sourceFiles.push(path);
  }
})(join(frontendRoot, "src"));

const DYNAMIC = new Set(["dietLabels"]);
for (const file of sourceFiles) {
  const src = readFileSync(file, "utf8");
  for (const [, variable, section] of src.matchAll(/const (\w+) = (?:useTranslation\(\)\.)?tSection\(["'](\w+)["']\)/g)) {
    if (DYNAMIC.has(section)) continue;
    const used = new Set([...src.matchAll(new RegExp(`\\b${variable}\\??\\.(\\w+)`, "g"))].map((m) => m[1]));
    for (const key of used) {
      if (translations.es[section]?.[key] === undefined) {
        problems += 1;
        console.log(`- ${file.slice(frontendRoot.length)}: ${variable}.${key} no existe en "${section}"`);
      }
    }
  }
}

// Códigos de error del backend ({ code: "X" }): cada uno necesita su texto en serverErrors.
const backendRoot = join(frontendRoot, "..", "backend");
for (const dir of ["routes", "middleware"]) {
  for (const name of readdirSync(join(backendRoot, dir))) {
    if (name === "admin.js" || name === "adminAuth.js") continue;
    const src = readFileSync(join(backendRoot, dir, name), "utf8");
    for (const [, code] of src.matchAll(/code: ['"]([A-Z_]+)['"]/g)) {
      if (translations.es.serverErrors[code] === undefined) {
        problems += 1;
        console.log(`- backend/${dir}/${name}: el código ${code} no tiene texto en "serverErrors"`);
      }
    }
  }
}

if (problems) {
  console.log(`\nTraducciones incompletas: ${problems} claves.`);
  process.exit(1);
}
console.log(`Traducciones completas: ${all.size} claves en ${LANGS.join(", ")}.`);
