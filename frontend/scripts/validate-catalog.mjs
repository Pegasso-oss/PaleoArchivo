// Valida el catálogo estático con las reglas de src/data/catalogValidation.js y los artículos de las
// fichas con las de src/data/articleValidation.js.
// Sale con código 1 si hay errores (lo usa el workflow de CI).
// Corre con Node, sin Vite: es la prueba de que la API puede usar los mismos validadores (v0.11).
import { readdir } from "node:fs/promises";
import { allAnimals } from "../src/data/allData.js";
import { DIET_CONFIG } from "../src/data/dietConfig.js";
import { ERAS } from "../src/data/timelineData.js";
import { ANIMAL_COORDS, REGIONS } from "../src/data/paleomapCoords.js";
import { validateCatalog, validateMyths, validateRoutes, validateGlossary, validateAlbums, validateReconstructions, validateHistory, validateFossilGuide, validateSites, validateRelatives, validateLifespans, validateFoodWeb, validateLandscapes, validatePeriodStories } from "../src/data/catalogValidation.js";
import { HISTORY } from "../src/data/history.js";
import { FOSSILS, STEPS, PSEUDOFOSSILS, LAW } from "../src/data/fossilGuide.js";
import { EXTINCTIONS } from "../src/data/extinctionData.js";
import { ARTICLE_LANGUAGES } from "../src/data/articles/format.js";
import { validateArticles } from "../src/data/articleValidation.js";
import { MYTHS } from "../src/data/myths.js";
import { ROUTES } from "../src/data/routes.js";
import { GLOSSARY } from "../src/data/glossary.js";
import { ALBUMS } from "../src/data/albums.js";
import { RECONSTRUCTIONS } from "../src/data/reconstructions.js";
import { SITES } from "../src/data/sites.js";
import { RELATIVES, RELATIONS, relationFor } from "../src/data/livingRelatives.js";
import { CLADES } from "../src/data/taxonomy.js";
import { APPEARANCES, BASES, lifespan, PERIOD_START } from "../src/data/lifespans.js";
import { EXTANT } from "../src/data/cladeTimes.js";
import { LINKS, EXTERNAL, EVIDENCE } from "../src/data/foodWeb.js";
import { LANDSCAPES } from "../src/data/landscapes.js";
import { PERIOD_STORIES } from "../src/data/periodStories.js";

const ARTICLES_DIR = new URL("../src/data/articles/", import.meta.url);

// Todos los artículos: { es: { [id]: artículo }, en: …, fr: …, it: … }. En la web los carga
// articles/index.js con import.meta.glob; aquí se leen las carpetas de cada idioma.
async function loadAllArticles() {
  const all = {};
  for (const lang of ARTICLE_LANGUAGES) {
    all[lang] = {};
    const dir = new URL(`${lang}/`, ARTICLES_DIR);
    for (const file of (await readdir(dir)).filter((name) => name.endsWith(".js")).sort()) {
      const { default: articles } = await import(new URL(file, dir).href);
      Object.assign(all[lang], articles);
    }
  }
  return all;
}

function printIssues(label, issues) {
  if (!issues.length) return;
  console.log(`\n${label} (${issues.length})`);
  issues.forEach(({ nombre, message }) => console.log(`- ${nombre ? `${nombre}: ` : ""}${message}`));
}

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
const historyErrors = validateHistory({ animals: allAnimals, history: HISTORY, extinctionIds: EXTINCTIONS.map((e) => e.id) });
const fossilGuideErrors = validateFossilGuide({ animals: allAnimals, fossils: FOSSILS, steps: STEPS, pseudofossils: PSEUDOFOSSILS, law: LAW });

const siteErrors = validateSites({ animals: allAnimals, sites: SITES, coords: ANIMAL_COORDS, periodIds: ERAS.flatMap((e) => e.periodos.map((p) => p.id)) });

const relativeErrors = validateRelatives({ animals: allAnimals, relatives: RELATIVES, relations: RELATIONS, cladeIds: CLADES.map((c) => c.id) });

const lifespanErrors = validateLifespans({ animals: allAnimals, appearances: APPEARANCES, bases: BASES, lifespan, periodStart: PERIOD_START });

// Árbol en el tiempo: los clados vivos de cladeTimes.js tienen que existir en taxonomy.js.
const extantErrors = [...EXTANT].filter((id) => !CLADES.some((c) => c.id === id)).map((id) => ({ nombre: `Clado vivo "${id}"`, message: "No existe en taxonomy.js." }));

const foodWebErrors = validateFoodWeb({ animals: allAnimals, links: LINKS, external: EXTERNAL, evidence: EVIDENCE, periodNames: ERAS.flatMap((e) => e.periodos.map((p) => p.nombre)) });

const landscapeErrors = validateLandscapes({ landscapes: LANDSCAPES, periodNames: ERAS.flatMap((e) => e.periodos.map((p) => p.nombre)) });

const storyErrors = validatePeriodStories({ stories: PERIOD_STORIES, periodNames: ERAS.flatMap((e) => e.periodos.map((p) => p.nombre)), animals: allAnimals });

const uniqueIds = new Set(allAnimals.map((animal) => animal?.id)).size;
console.log(`Catálogo validado: ${allAnimals.length} fichas, ${uniqueIds} IDs y ${mappedCount} puntos cartográficos.`);
console.log(`Artículos completos en 4 idiomas: ${articles.complete}/${allAnimals.length}.`);
console.log(`Yacimientos: ${SITES.length}, con ${SITES.reduce((n, s) => n + s.fichas.length, 0)} fichas.`);
console.log(`Parientes vivos: ${allAnimals.filter((a) => relationFor(a)).length} fichas, con ${RELATIONS.length} reglas.`);
console.log(`Apariciones: ${allAnimals.filter((a) => APPEARANCES[a.id]?.[1] && APPEARANCES[a.id][1] !== "p").length} fichas con fecha propia y ${allAnimals.filter((a) => APPEARANCES[a.id]?.[1] === "p").length} solo con su período.`);
console.log(`Álbumes de fotos: ${Object.keys(ALBUMS).length} fichas, ${Object.values(ALBUMS).flat().length} fotos extra.`);
printIssues("Advertencias", warnings);
printIssues("Errores", errors);
printIssues("Errores en artículos", articles.errors);
printIssues("Errores en mitos", mythErrors);
printIssues("Errores en rutas", routeErrors);
printIssues("Errores en el glosario", glossaryErrors);
printIssues("Errores en los álbumes", albumErrors);
printIssues("Errores en las reconstrucciones", reconstructionErrors);
printIssues("Errores en la historia de la paleontología", historyErrors);
printIssues("Errores en la guía de fósiles", fossilGuideErrors);
printIssues("Errores en los yacimientos", siteErrors);
printIssues("Errores en los parientes vivos", relativeErrors);
printIssues("Errores en las apariciones", lifespanErrors);
printIssues("Errores en los clados vivos", extantErrors);
printIssues("Errores en la red trófica", foodWebErrors);
printIssues("Errores en los paisajes", landscapeErrors);
printIssues("Errores en los relatos", storyErrors);

if (errors.length || articles.errors.length || mythErrors.length || routeErrors.length || glossaryErrors.length || albumErrors.length || reconstructionErrors.length || historyErrors.length || fossilGuideErrors.length || siteErrors.length || relativeErrors.length || lifespanErrors.length || extantErrors.length || foodWebErrors.length || landscapeErrors.length || storyErrors.length) process.exitCode = 1;
