// Valida el catálogo estático con las reglas de src/data/catalogValidation.js y los artículos de las
// fichas con las de src/data/articleValidation.js.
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
  const [{ allAnimals }, { DIET_CONFIG }, { ERAS }, { ANIMAL_COORDS, REGIONS }, { validateCatalog, validateMyths, validateRoutes, validateGlossary, validateAlbums, validateReconstructions }, { loadAllArticles }, { validateArticles }, { MYTHS }, { ROUTES }, { GLOSSARY }, { ALBUMS }, { RECONSTRUCTIONS }] = await Promise.all([
    vite.ssrLoadModule("/src/data/allData.js"),
    vite.ssrLoadModule("/src/data/dietConfig.js"),
    vite.ssrLoadModule("/src/data/timelineData.js"),
    vite.ssrLoadModule("/src/data/paleomapCoords.js"),
    vite.ssrLoadModule("/src/data/catalogValidation.js"),
    vite.ssrLoadModule("/src/data/articles/index.js"),
    vite.ssrLoadModule("/src/data/articleValidation.js"),
    vite.ssrLoadModule("/src/data/myths.js"),
    vite.ssrLoadModule("/src/data/routes.js"),
    vite.ssrLoadModule("/src/data/glossary.js"),
    vite.ssrLoadModule("/src/data/albums.js"),
    vite.ssrLoadModule("/src/data/reconstructions.js"),
  ]);

  const { errors, warnings, mappedCount } = validateCatalog({
    animals: allAnimals,
    dietConfig: DIET_CONFIG,
    eras: ERAS,
    coords: ANIMAL_COORDS,
    regions: REGIONS,
  });

  const articles = validateArticles({ animals: allAnimals, articles: await loadAllArticles() });
  const mythErrors = validateMyths({ animals: allAnimals, myths: MYTHS });
  const routeErrors = validateRoutes({ animals: allAnimals, routes: ROUTES });
  const glossaryErrors = validateGlossary({ glossary: GLOSSARY });
  const albumErrors = validateAlbums({ animals: allAnimals, albums: ALBUMS });
  const reconstructionErrors = validateReconstructions({ animals: allAnimals, reconstructions: RECONSTRUCTIONS });

  const uniqueIds = new Set(allAnimals.map((animal) => animal?.id)).size;
  console.log(`Catálogo validado: ${allAnimals.length} fichas, ${uniqueIds} IDs y ${mappedCount} puntos cartográficos.`);
  console.log(`Artículos completos en 4 idiomas: ${articles.complete}/${allAnimals.length}.`);
  console.log(`Álbumes de fotos: ${Object.keys(ALBUMS).length} fichas, ${Object.values(ALBUMS).flat().length} fotos extra.`);
  printIssues("Advertencias", warnings);
  printIssues("Errores", errors);
  printIssues("Errores en artículos", articles.errors);
  printIssues("Errores en mitos", mythErrors);
  printIssues("Errores en rutas", routeErrors);
  printIssues("Errores en el glosario", glossaryErrors);
  printIssues("Errores en los álbumes", albumErrors);
  printIssues("Errores en las reconstrucciones", reconstructionErrors);

  if (errors.length || articles.errors.length || mythErrors.length || routeErrors.length || glossaryErrors.length || albumErrors.length || reconstructionErrors.length) process.exitCode = 1;
} finally {
  await vite.close();
}
