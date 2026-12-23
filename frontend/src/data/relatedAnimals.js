// src/data/relatedAnimals.js
// Especies relacionadas: puntuación por período, dieta, parentesco (taxonomy.js) y cercanía del yacimiento.
import { ERAS } from "./timelineData.js";
import { getAnimalCoords } from "./paleomapCoords.js";
import { animalPath, sharedDepth } from "./taxonomy.js";

const PERIOD_INDEX = new Map(ERAS.flatMap((era) => era.periodos.map((p) => p.nombre)).map((name, i) => [name, i]));

const EARTH_RADIUS_KM = 6371;
const toRad = (deg) => (deg * Math.PI) / 180;

export function distanceKm(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

// Desempate estable para que dos fichas con la misma puntuación no salgan siempre en el mismo orden.
function stableHash(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return hash >>> 0;
}

/**
 * Devuelve hasta `limit` especies relacionadas con `animal`, cada una con
 * { animal, score, reasons }, donde reasons son claves: samePeriod, nearPeriod,
 * sameDiet, sameClade (con `clade`, el ancestro común), sameSite y nearby (con `km`).
 */
export function getRelatedAnimals(animal, animals, { exclude = [], limit = 4 } = {}) {
  const origin = getAnimalCoords(animal);
  const periodIdx = PERIOD_INDEX.get(animal.era);
  const excluded = new Set([animal.id, ...exclude]);
  const ownPath = animalPath(animal);

  return animals
    .filter((other) => !excluded.has(other.id))
    .map((other) => {
      const reasons = [];
      let score = 0;
      const otherIdx = PERIOD_INDEX.get(other.era);
      if (other.era === animal.era) { score += 3; reasons.push({ key: "samePeriod" }); }
      else if (periodIdx !== undefined && Math.abs(otherIdx - periodIdx) === 1) { score += 1; reasons.push({ key: "nearPeriod" }); }
      if (other.dieta === animal.dieta) { score += 2; reasons.push({ key: "sameDiet" }); }
      // Parentesco: cuánto de la ruta taxonómica comparten (ancestro común más cercano).
      const shared = sharedDepth(animal, other);
      const closeness = shared / ownPath.length;
      if (closeness >= 0.6) {
        score += closeness >= 0.9 ? 3 : closeness >= 0.75 ? 2 : 1;
        reasons.push({ key: "sameClade", clade: ownPath[shared - 1] });
      }
      const coords = getAnimalCoords(other);
      if (origin && coords) {
        const km = distanceKm(origin, coords);
        if (km < 50) { score += 2; reasons.push({ key: "sameSite" }); }
        else if (km < 300) { score += 2; reasons.push({ key: "nearby", km }); }
        else if (km < 1500) { score += 1; reasons.push({ key: "nearby", km }); }
      }
      return { animal: other, score, reasons, tie: stableHash(`${animal.id}-${other.id}`) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.tie - b.tie)
    .slice(0, limit);
}
