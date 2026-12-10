// Valida el catálogo estático con las reglas de src/data/catalogValidation.js.
// Sale con código 1 si hay errores (lo usa el workflow de CI).
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const frontendRoot = fileURLToPath(new URL("..", import.meta.url));

function printIssues(label, issues) {
  if (!issues.length) return;
  console.log(`\n${label} (${issues.length})`);
  issues.forEach(({ nombre, message }) => console.log(`- ${nombre ? `${nombre}: ` : ""}${message}`));
}

const vite = await createServer({
  root: frontendRoot,
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const [{ allAnimals }, { DIET_CONFIG }, { ERAS }, { ANIMAL_COORDS, REGIONS }, { validateCatalog }] = await Promise.all([
    vite.ssrLoadModule("/src/data/allData.js"),
    vite.ssrLoadModule("/src/data/dietConfig.js"),
    vite.ssrLoadModule("/src/data/timelineData.js"),
    vite.ssrLoadModule("/src/data/paleomapCoords.js"),
    vite.ssrLoadModule("/src/data/catalogValidation.js"),
  ]);

  const { errors, warnings, mappedCount } = validateCatalog({
    animals: allAnimals,
    dietConfig: DIET_CONFIG,
    eras: ERAS,
    coords: ANIMAL_COORDS,
    regions: REGIONS,
  });

  const uniqueIds = new Set(allAnimals.map((animal) => animal?.id)).size;
  console.log(`Catálogo validado: ${allAnimals.length} fichas, ${uniqueIds} IDs y ${mappedCount} puntos cartográficos.`);
  printIssues("Advertencias", warnings);
  printIssues("Errores", errors);

  if (errors.length) process.exitCode = 1;
} finally {
  await vite.close();
}
