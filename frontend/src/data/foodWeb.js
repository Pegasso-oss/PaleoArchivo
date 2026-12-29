// src/data/foodWeb.js
// «Red trófica interactiva» (v0.13): quién se comía a quién, solo con pruebas publicadas.
// Cada enlace de LINKS lleva su prueba (contenido estomacal, marcas de dientes…) y su fuente publicada. Puede
// unir fichas del archivo (por id) o animales que no tienen ficha (EXTERNAL, por clave). Las rivalidades del
// catálogo (`rival` de cada ficha) solo entran si aquí tienen su fuente: sin ella siguen en la ficha, no en la red.
// Formato y reglas en docs/datos.md (Red trófica).
import { allAnimals } from "./allData.js";

const N = (es, en, fr, it) => ({ es, en, fr, it });
const S = (titulo, doi) => ({ titulo, url: `https://doi.org/${doi}` });
const SU = (titulo, url) => ({ titulo, url }); // fuente sin DOI (capítulo de libro)

// Animales sin ficha en el archivo, con el período en que aparecen en la red.
export const EXTERNAL = {
  jeholBird: { era: "Cretácico", name: N("Un ave enantiornita", "An enantiornithine bird", "Un oiseau énantiornithe", "Un uccello enantiornite") },
  jeholFish: { era: "Cretácico", name: N("Un pez de agua dulce", "A freshwater fish", "Un poisson d'eau douce", "Un pesce d'acqua dolce") },
  jeholLizard: { era: "Cretácico", name: N("Un lagarto", "A lizard", "Un lézard", "Una lucertola") },
  schoenesmahl: { era: "Jurásico", name: N("El lagarto Schoenesmahl", "The lizard Schoenesmahl", "Le lézard Schoenesmahl", "La lucertola Schoenesmahl") },
  aspidorhynchus: { era: "Jurásico", name: N("El pez Aspidorhynchus", "The fish Aspidorhynchus", "Le poisson Aspidorhynchus", "Il pesce Aspidorhynchus") },
  crocodylomorph: { era: "Triásico", name: N("Un pequeño pariente de los cocodrilos", "A small crocodile relative", "Un petit parent des crocodiles", "Un piccolo parente dei coccodrilli") },
  dorudon: { era: "Eoceno", name: N("El cetáceo Dorudon", "The whale Dorudon", "Le cétacé Dorudon", "Il cetaceo Dorudon") },
  smallWhales: { era: "Mioceno", name: N("Pequeñas ballenas barbadas", "Small baleen whales", "Petites baleines à fanons", "Piccole balene con i fanoni") },
  youngMammoths: { era: "Pleistoceno", name: N("Crías de mamut colombino", "Young Columbian mammoths", "Jeunes mammouths de Colomb", "Giovani mammut colombiani") },
  bisonHorses: { era: "Pleistoceno", name: N("Bisontes y caballos", "Bison and horses", "Bisons et chevaux", "Bisonti e cavalli") },
  haastEagle: { era: "Holoceno", name: N("El águila de Haast", "Haast's eagle", "L'aigle de Haast", "L'aquila di Haast") },
  humans: { era: "Holoceno", name: N("El ser humano", "Humans", "L'être humain", "L'essere umano") },
};

// Pruebas posibles (las etiquetas están en translations → foodWeb.ev_*).
// samePrey solo para competidores: sus dientes y su tamaño muestran que cazaban las mismas presas.
export const EVIDENCE = ["stomach", "bite", "healed", "association", "den", "isotopes", "history", "samePrey"];

// from = el que come, to = el comido; o, con kind "competes", dos competidores. `era` fija el período de la
// red si la prueba es de otro período que la ficha (el cubil de Homotherium es del Pleistoceno superior).
export const LINKS = [
  // Rivalidades del catálogo con su fuente
  { from: 10, to: 13, kind: "eats", evidence: "healed", source: SU("Carpenter, Sanders, McWhinney y Wood (2005), The Carnivorous Dinosaurs (Indiana University Press): Evidence for predator-prey relationships: examples for Allosaurus and Stegosaurus", "https://iupress.org/9780253345394/the-carnivorous-dinosaurs/") },
  { from: 195, to: 191, kind: "eats", evidence: "bite", source: S("Horton y Wright (1981), Archaeology in Oceania: Cuts on Lancefield bones: carnivorous Thylacoleo, not humans, the cause", "10.1002/j.1834-4453.1981.tb00009.x") },
  { from: 50, to: 102, kind: "competes", evidence: "samePrey", source: S("Lambert et al. (2010), Nature: The giant bite of a new raptorial sperm whale from the Miocene epoch of Peru", "10.1038/nature09067") },
  { from: 134, to: 147, kind: "eats", evidence: "healed", source: S("DePalma et al. (2013), PNAS: Physical evidence of predatory behavior in Tyrannosaurus rex", "10.1073/pnas.1216534110") },
  { from: 134, to: 135, kind: "eats", evidence: "bite", source: S("Erickson et al. (1996), Nature: Bite-force estimation for Tyrannosaurus rex from tooth-marked bones", "10.1038/382706a0") },
  { from: 136, to: 150, kind: "eats", evidence: "bite", source: S("Hone, Choiniere y Sullivan (2010), Palaeogeography, Palaeoclimatology, Palaeoecology: New evidence for a trophic relationship between the dinosaurs Velociraptor and Protoceratops", "10.1016/j.palaeo.2010.03.028") },
  // Enlaces nuevos
  { from: 153, to: "jeholBird", kind: "eats", evidence: "stomach", source: S("O'Connor, Zhou y Xu (2011), PNAS: Additional specimen of Microraptor provides unique evidence of dinosaurs preying on birds", "10.1073/pnas.1117727108") },
  { from: 153, to: "jeholFish", kind: "eats", evidence: "stomach", source: S("Xing et al. (2013), Evolution: Piscivory in the feathered dinosaur Microraptor", "10.1111/evo.12119") },
  { from: 153, to: "jeholLizard", kind: "eats", evidence: "stomach", source: S("O'Connor et al. (2019), Current Biology: Microraptor with ingested lizard suggests non-specialized digestive function", "10.1016/j.cub.2019.06.020") },
  { from: 19, to: "schoenesmahl", kind: "eats", evidence: "stomach", source: S("Conrad (2018), Zoological Journal of the Linnean Society: A new lizard (Squamata) was the last meal of Compsognathus", "10.1093/zoolinnean/zlx055") },
  { from: "aspidorhynchus", to: 132, kind: "eats", evidence: "association", source: S("Frey y Tischlinger (2012), PLoS ONE: The Late Jurassic pterosaur Rhamphorhynchus, a frequent victim of the ganoid fish Aspidorhynchus?", "10.1371/journal.pone.0031945") },
  { from: 84, to: "crocodylomorph", kind: "eats", evidence: "stomach", source: S("Nesbitt et al. (2006), Biology Letters: Prey choice and cannibalistic behaviour in the theropod Coelophysis", "10.1098/rsbl.2006.0524") },
  { from: 45, to: "dorudon", kind: "eats", evidence: "stomach", source: S("Voss et al. (2019), PLoS ONE: Stomach contents of the archaeocete Basilosaurus isis: apex predator in oceans of the late Eocene", "10.1371/journal.pone.0209021") },
  { from: 50, to: "smallWhales", kind: "eats", evidence: "bite", source: S("Collareta et al. (2017), Palaeogeography, Palaeoclimatology, Palaeoecology: Did the giant extinct shark Carcharocles megalodon target small prey? Bite marks on marine mammal remains from the late Miocene of Peru", "10.1016/j.palaeo.2017.01.001") },
  { from: 190, to: "youngMammoths", kind: "eats", evidence: "den", era: "Pleistoceno", source: S("Marean y Ehrhardt (1995), Journal of Human Evolution: Paleoanthropological and paleoecological implications of the taphonomy of a sabertooth's den", "10.1006/jhev.1995.1074") },
  { from: 55, to: "bisonHorses", kind: "eats", evidence: "isotopes", source: S("Coltrain et al. (2004), Palaeogeography, Palaeoclimatology, Palaeoecology: Rancho La Brea stable isotope biogeochemistry and its implications for the palaeoecology of late Pleistocene, coastal southern California", "10.1016/j.palaeo.2003.12.008") },
  { from: "haastEagle", to: 111, kind: "eats", evidence: "bite", source: S("Bunce et al. (2005), PLoS Biology: Ancient DNA provides new insights into the evolutionary history of New Zealand's extinct giant eagle", "10.1371/journal.pbio.0030009") },
  { from: "humans", to: 111, kind: "eats", evidence: "history", source: S("Perry et al. (2014), Quaternary Science Reviews: A high-precision chronology for the rapid extinction of New Zealand moa", "10.1016/j.quascirev.2014.09.025") },
  { from: "humans", to: 197, kind: "eats", evidence: "history", source: S("Turvey y Risley (2006), Biology Letters: Modelling the extinction of Steller's sea cow", "10.1098/rsbl.2005.0415") },
];

const byId = new Map(allAnimals.map((a) => [Number(a.id), a]));

// Todos los enlaces: { from, to, kind, evidence, source, era? }.
export const allLinks = () => LINKS;

export const isRecord = (node) => typeof node === "number";
export const nodeEra = (node) => (isRecord(node) ? byId.get(node)?.era : EXTERNAL[node]?.era);
export const recordOf = (node) => (isRecord(node) ? byId.get(node) : null);

// Redes por período: grupos de animales conectados entre sí, cada uno con sus nodos y enlaces.
export function webByPeriod() {
  const links = allLinks();
  const periods = {};
  links.forEach((l) => {
    const era = l.era ?? nodeEra(l.from) ?? nodeEra(l.to);
    (periods[era] ??= []).push(l);
  });
  return Object.fromEntries(Object.entries(periods).map(([era, ls]) => {
    // Componentes conexos con unión-búsqueda.
    const parent = new Map();
    const find = (n) => { while (parent.get(n) !== n) n = parent.get(n); return n; };
    ls.forEach((l) => [l.from, l.to].forEach((n) => { if (!parent.has(n)) parent.set(n, n); }));
    ls.forEach((l) => parent.set(find(l.from), find(l.to)));
    const groups = new Map();
    ls.forEach((l) => {
      const root = find(l.from);
      if (!groups.has(root)) groups.set(root, { nodes: new Set(), links: [] });
      const g = groups.get(root);
      g.nodes.add(l.from); g.nodes.add(l.to); g.links.push(l);
    });
    return [era, [...groups.values()].map((g) => ({ nodes: [...g.nodes], links: g.links }))];
  }));
}

// Nivel trófico dentro de un grupo: 0 si no come a nadie del grupo; si no, 1 + el nivel más alto de sus presas.
export function trophicLevels(group) {
  const eats = new Map(group.nodes.map((n) => [n, []]));
  group.links.filter((l) => l.kind === "eats").forEach((l) => eats.get(l.from).push(l.to));
  const memo = new Map();
  const level = (n, seen = new Set()) => {
    if (memo.has(n)) return memo.get(n);
    if (seen.has(n)) return 0;
    seen.add(n);
    const preys = eats.get(n);
    const v = preys.length ? 1 + Math.max(...preys.map((p) => level(p, seen))) : 0;
    memo.set(n, v);
    return v;
  };
  group.nodes.forEach((n) => level(n));
  // Los competidores se igualan al nivel más alto de los dos.
  group.links.filter((l) => l.kind === "competes").forEach((l) => {
    const v = Math.max(memo.get(l.from), memo.get(l.to));
    memo.set(l.from, v); memo.set(l.to, v);
  });
  return memo;
}
