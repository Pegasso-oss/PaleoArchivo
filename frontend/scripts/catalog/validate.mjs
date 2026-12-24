// scripts/catalog/validate.mjs
// Valida un catálogo entero en memoria con las mismas reglas que scripts/validate-catalog.mjs: fichas,
// coordenadas, artículos y todo lo que apunta a las fichas (mitos, rutas, álbumes, reconstrucciones).
// Lo usa la API antes de publicar un cambio (v0.11): una ficha puede romper reglas que miran a otras.
import { catalogToModules } from "./catalog.mjs";
import { DIET_CONFIG } from "../../src/data/dietConfig.js";
import { ERAS } from "../../src/data/timelineData.js";
import { REGIONS } from "../../src/data/paleomapCoords.js";
import {
  validateCatalog, validateMyths, validateRoutes, validateAlbums, validateReconstructions, validateHistory, validateFossilGuide,
} from "../../src/data/catalogValidation.js";
import { HISTORY } from "../../src/data/history.js";
import { FOSSILS, STEPS, PSEUDOFOSSILS, LAW } from "../../src/data/fossilGuide.js";
import { EXTINCTIONS } from "../../src/data/extinctionData.js";
import { validateArticles } from "../../src/data/articleValidation.js";
import { MYTHS } from "../../src/data/myths.js";
import { ROUTES } from "../../src/data/routes.js";
import { ALBUMS } from "../../src/data/albums.js";
import { RECONSTRUCTIONS } from "../../src/data/reconstructions.js";

/**
 * Devuelve { errors, warnings, complete }. Cada error es { grupo, animalId, nombre, message }; el
 * catálogo se puede publicar si `errors` está vacío.
 */
export function validateCatalogObject(catalog) {
  const { allAnimals, coords, articles } = catalogToModules(catalog);
  const tag = (grupo) => (issue) => ({ grupo, animalId: issue.animalId ?? null, nombre: issue.nombre ?? null, message: issue.message });

  const catalogResult = validateCatalog({ animals: allAnimals, dietConfig: DIET_CONFIG, eras: ERAS, coords, regions: REGIONS });
  const articleResult = validateArticles({ animals: allAnimals, articles });
  const errors = [
    ...catalogResult.errors.map(tag("fichas")),
    ...articleResult.errors.map(tag("artículos")),
    ...validateMyths({ animals: allAnimals, myths: MYTHS }).map(tag("mitos")),
    ...validateRoutes({ animals: allAnimals, routes: ROUTES }).map(tag("rutas")),
    ...validateAlbums({ animals: allAnimals, albums: ALBUMS }).map(tag("álbumes")),
    ...validateReconstructions({ animals: allAnimals, reconstructions: RECONSTRUCTIONS }).map(tag("reconstrucciones")),
    ...validateHistory({ animals: allAnimals, history: HISTORY, extinctionIds: EXTINCTIONS.map((e) => e.id) }).map(tag("historia")),
    ...validateFossilGuide({ animals: allAnimals, fossils: FOSSILS, steps: STEPS, pseudofossils: PSEUDOFOSSILS, law: LAW }).map(tag("guía de fósiles")),
  ];
  return { errors, warnings: catalogResult.warnings.map(tag("fichas")), complete: articleResult.complete };
}
