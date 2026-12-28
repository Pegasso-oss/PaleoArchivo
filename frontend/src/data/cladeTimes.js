// src/data/cladeTimes.js
// «Árbol de la vida en el tiempo» (v0.13): cuándo aparece y cuándo desaparece cada clado, según las fichas
// del archivo. El comienzo es la aparición más antigua de sus fichas y el final, su extinción más reciente
// (data/lifespans.js); no es el origen real del grupo, que suele ser anterior. Los clados de EXTANT tienen
// especies vivas, aunque no estén en el archivo, y su rama llega hasta hoy.
import { allAnimals } from "./allData.js";
import { CLADES, cladePath, usedClades } from "./taxonomy.js";
import { lifespan } from "./lifespans.js";

// Clados con representantes vivos hoy. Los grados («Agnatha», «Protista») cuentan si alguno de sus miembros
// sigue vivo: las lampreas y los mixines son agnatos, y Rhabdopleura es un graptolito.
export const EXTANT = new Set([
  "Vida", "Fungi", "Plantae", "Tracheophyta", "Protista", "Animalia", "Bilateria", "Protostomia", "Ecdysozoa",
  "Arthropoda", "Euarthropoda", "Chelicerata", "Scorpiones", "Myriapoda", "Diplopoda", "Insecta",
  "Mollusca", "Cephalopoda", "Deuterostomia", "Graptolithina", "Chordata", "Vertebrata", "Agnatha",
  "Gnathostomata", "Chondrichthyes", "Holocephali", "Elasmobranchii", "Osteichthyes", "Actinopterygii",
  "Sarcopterygii", "Tetrapodomorpha", "Tetrapoda", "Amniota", "Synapsida", "Therapsida", "Cynodontia",
  "Mammalia", "Marsupialia", "Dasyuromorphia", "Diprotodontia", "Placentalia", "Xenarthra", "Afrotheria",
  "Proboscidea", "Sirenia", "Primates", "Hominidae", "Hominini", "Rodentia", "Chiroptera", "Carnivora",
  "Felidae", "Caniformia", "Canidae", "Ursidae", "Perissodactyla", "Equidae", "Rhinocerotoidea", "Artiodactyla",
  "Ruminantia", "Cetacea", "Sauropsida", "Diapsida", "Testudines", "Squamata", "Archosauromorpha",
  "Archosauria", "Pseudosuchia", "Crocodylomorpha", "Crocodylia", "Dinosauria", "Saurischia", "Theropoda",
  "Tetanurae", "Coelurosauria", "Maniraptora", "Avialae", "Aves", "Palaeognathae", "Columbidae",
]);

// Las cinco grandes extinciones. Las que tienen dossier en extinctionData.js llevan su id.
export const BIG_FIVE = [
  { key: "ordovician", ma: 445, dossier: "ordovicico-silurico" },
  { key: "devonian", ma: 372 },
  { key: "permian", ma: 252, dossier: "permico-triasico" },
  { key: "triassic", ma: 201 },
  { key: "kpg", ma: 66, dossier: "k-pg" },
];

let cache = null;
// { [cladeId]: { from, to, extant, records, lastRecord } } en millones de años, para los clados con fichas.
export function cladeSpans() {
  if (cache) return cache;
  const spans = {};
  allAnimals.forEach((animal) => {
    const span = lifespan(animal);
    if (!span) return;
    cladePath(animal.clado).forEach((id) => {
      const s = spans[id] ?? (spans[id] = { from: -Infinity, lastRecord: Infinity, records: 0 });
      s.from = Math.max(s.from, span.from);
      s.lastRecord = Math.min(s.lastRecord, span.to);
      s.records += 1;
    });
  });
  Object.entries(spans).forEach(([id, s]) => {
    s.extant = EXTANT.has(id);
    s.to = s.extant ? 0 : s.lastRecord;
  });
  cache = spans;
  return spans;
}

// Clados con fichas por debajo de uno dado, en el orden del árbol.
export function childClades(parentId) {
  const used = new Set(usedClades(allAnimals).map((c) => c.id));
  return CLADES.filter((c) => c.parent === parentId && used.has(c.id)).map((c) => c.id);
}

// Qué ramas cruzan una extinción y cuáles terminan en ella (su última ficha a menos de 3 Ma).
export function acrossExtinction(ids, ma) {
  const spans = cladeSpans();
  const crossed = ids.filter((id) => spans[id] && spans[id].from > ma && spans[id].to < ma);
  const ended = ids.filter((id) => spans[id] && !spans[id].extant && spans[id].from > ma && Math.abs(spans[id].to - ma) <= 3);
  return { crossed: crossed.filter((id) => !ended.includes(id)), ended };
}
