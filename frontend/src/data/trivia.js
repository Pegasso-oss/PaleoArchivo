// src/data/trivia.js
// Preguntas de trivia generadas a partir del catálogo validado: cada respuesta sale de los datos de
// una ficha, y los distractores se eligen para que solo haya una respuesta correcta.
import { ERAS } from "./timelineData.js";
import { parseSizeMeters } from "./sizeUtils.js";

export const TRIVIA_LENGTH = 10;

const PERIODS = ERAS.flatMap((era) => era.periodos);

// Millones de años desde la extinción (las fechas en años pasan a Ma).
const extinctionMa = ({ extincion }) =>
  extincion.ma !== undefined ? extincion.ma : (2026 - extincion.year) / 1e6;

// Dietas que no pueden ser también la correcta: un piscívoro es carnívoro, un omnívoro come de todo…
const DIET_DISTRACTORS = {
  Carnívoro:     ["Herbívoro", "Filtrador", "Fotosintético", "Detritívoro", "Absortivo"],
  Piscívoro:     ["Herbívoro", "Filtrador", "Fotosintético", "Insectívoro", "Absortivo"],
  Insectívoro:   ["Herbívoro", "Filtrador", "Fotosintético", "Piscívoro", "Absortivo"],
  Carroñero:     ["Herbívoro", "Filtrador", "Fotosintético", "Absortivo"],
  Herbívoro:     ["Carnívoro", "Piscívoro", "Insectívoro", "Filtrador", "Carroñero"],
  Omnívoro:      ["Filtrador", "Fotosintético", "Absortivo"],
  Filtrador:     ["Herbívoro", "Insectívoro", "Fotosintético"],
  Detritívoro:   ["Carnívoro", "Piscívoro", "Insectívoro"],
  Fotosintético: ["Carnívoro", "Herbívoro", "Piscívoro"],
  Absortivo:     ["Carnívoro", "Herbívoro", "Piscívoro"],
};

const pick = (list, n, rng) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, n);
};

// Períodos en los que seguro no vivió: ni el de la ficha, ni el anterior, ni ninguno hasta su extinción.
function periodQuestion(animal, rng) {
  const index = PERIODS.findIndex((p) => p.nombre === animal.era);
  if (index < 0) throw new Error(`Período desconocido en la trivia: ${animal.era}`);
  const oldest = PERIODS[Math.max(index - 1, 0)].inicio;
  const youngest = extinctionMa(animal);
  const wrong = PERIODS.filter((p) => p.fin >= oldest || p.inicio <= youngest).map((p) => p.nombre);
  return { type: "period", animal, answer: animal.era, options: pick([animal.era, ...pick(wrong, 3, rng)], 4, rng) };
}

function dietQuestion(animal, rng) {
  const wrong = DIET_DISTRACTORS[animal.dieta];
  if (!wrong) throw new Error(`Dieta sin distractores en la trivia: ${animal.dieta}`);
  return { type: "diet", animal, answer: animal.dieta, options: pick([animal.dieta, ...pick(wrong, 3, rng)], 4, rng) };
}

// Cuatro animales; el ganador debe superar al segundo con holgura (×1,5 en tamaño, ×1,3 en antigüedad)
// para que la respuesta no dependa de la medida o la fecha que se tome.
function rankingQuestion(type, animals, value, margin, rng) {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    const group = pick(animals, 4, rng);
    const sorted = [...group].sort((a, b) => value(b) - value(a));
    if (value(sorted[0]) >= value(sorted[1]) * margin) {
      return { type, answer: sorted[0].nombre, animals: group, options: group.map((a) => a.nombre) };
    }
  }
  return null;
}

const GENERATORS = [
  (animals, rng) => periodQuestion(pick(animals.filter((a) => a.estado === "EXTINTO"), 1, rng)[0], rng),
  (animals, rng) => dietQuestion(pick(animals, 1, rng)[0], rng),
  (animals, rng) => rankingQuestion("longest", animals, (a) => parseSizeMeters(a.longitud), 1.5, rng),
  (animals, rng) => rankingQuestion("earliest", animals.filter((a) => a.estado === "EXTINTO"), extinctionMa, 1.3, rng),
];

// Una ronda: TRIVIA_LENGTH preguntas, alternando tipos y sin repetir protagonista.
export function buildRound(animals, rng = Math.random) {
  const round = [];
  const used = new Set();
  while (round.length < TRIVIA_LENGTH) {
    const question = GENERATORS[round.length % GENERATORS.length](animals.filter((a) => !used.has(a.nombre)), rng);
    if (!question) continue;
    (question.animals ?? [question.animal]).forEach((a) => used.add(a.nombre));
    round.push(question);
  }
  return pick(round, round.length, rng);
}
