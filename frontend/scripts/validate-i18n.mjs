// Comprueba que los cuatro idiomas de translations.js tienen exactamente las mismas claves.
// Sale con código 1 si falta o sobra alguna (lo usa el workflow de CI).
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
if (problems) {
  console.log(`\nTraducciones incompletas: ${problems} claves.`);
  process.exit(1);
}
console.log(`Traducciones completas: ${all.size} claves en ${LANGS.join(", ")}.`);
