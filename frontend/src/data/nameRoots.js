// src/data/nameRoots.js
// Raíces griegas y latinas de los nombres científicos del archivo. `id` es la forma que toma dentro
// de los nombres (y la que se muestra); `match` es la expresión que la
// encuentra dentro del nombre de una ficha (en minúsculas); `word` es la palabra de origen,
// transliterada. Los nombres en español (DODO, URO…) no llevan raíces.

const R = (id, match, origin, word, es, en, fr, it) => ({ id, match: new RegExp(match), origin, word, meaning: { es, en, fr, it } });

export const NAME_ROOTS = [
  R("saurus", "saur", "griego", "sauros", "lagarto", "lizard", "lézard", "lucertola"),
  R("therium", "therium", "griego", "thērion", "bestia", "beast", "bête", "bestia"),
  R("odon", "odon|odus|odont", "griego", "odous, odontos", "diente", "tooth", "dent", "dente"),
  R("ceras", "cera|ceros", "griego", "keras", "cuerno", "horn", "corne", "corno"),
  R("pteryx", "pter(?!id)", "griego", "pteron, pteryx", "ala o aleta", "wing or fin", "aile ou nageoire", "ala o pinna"),
  R("ichthys", "ichthy", "griego", "ichthys", "pez", "fish", "poisson", "pesce"),
  R("cephalo", "cephal", "griego", "kephalē", "cabeza", "head", "tête", "testa"),
  R("aspis", "aspi", "griego", "aspis", "escudo", "shield", "bouclier", "scudo"),
  R("lepis", "lepis", "griego", "lepis", "escama", "scale", "écaille", "squama"),
  R("gnathus", "gnath", "griego", "gnathos", "mandíbula", "jaw", "mâchoire", "mascella"),
  R("cyon", "cyon|cyn", "griego", "kyōn", "perro", "dog", "chien", "cane"),
  R("hippus", "hipp", "griego", "hippos", "caballo", "horse", "cheval", "cavallo"),
  R("ops", "ops$", "griego", "ōps", "cara", "face", "visage", "volto"),
  R("proto", "prot(?!er)", "griego", "prōtos", "primero", "first", "premier", "primo"),
  R("archaeo", "archae", "griego", "archaios", "antiguo", "ancient", "ancien", "antico"),
  R("deino", "^dein|^dino", "griego", "deinos", "terrible", "terrible", "terrible", "terribile"),
  R("mega", "^mega", "griego", "megas, megalos", "grande", "great", "grand", "grande"),
  R("tyranno", "tyranno", "griego", "tyrannos", "tirano", "tyrant", "tyran", "tiranno"),
  R("tri", "^tri", "griego y latín", "treis, tri-", "tres", "three", "trois", "tre"),
  R("di", "^di(metro|plo|lopho|proto|cyno)", "griego", "dis", "dos veces, doble", "twice, double", "deux fois, double", "due volte, doppio"),
  R("stego", "stego", "griego", "stegos", "tejado", "roof", "toit", "tetto"),
  R("brachio", "brach", "griego", "brachiōn", "brazo", "arm", "bras", "braccio"),
  R("suchus", "such", "griego", "souchos", "cocodrilo", "crocodile", "crocodile", "coccodrillo"),
  R("pithecus", "pithec", "griego", "pithēkos", "simio", "ape", "singe", "scimmia"),
  R("onychus", "onych", "griego", "onyx, onychos", "garra", "claw", "griffe", "artiglio"),
  R("nycteris", "nycter", "griego", "nykteris", "murciélago", "bat", "chauve-souris", "pipistrello"),
  R("caris", "caris", "griego", "karis", "gamba", "shrimp", "crevette", "gamberetto"),
  R("chelon", "chelon|emys", "griego", "chelōnē, emys", "tortuga", "turtle", "tortue", "tartaruga"),
  R("neura", "neura", "griego", "neuron", "nervio (las venas del ala)", "nerve (the wing veins)", "nerf (les nervures de l'aile)", "nervo (le venature dell'ala)"),
  R("pleura", "pleura", "griego", "pleura", "costado", "side", "flanc", "fianco"),
  R("cetus", "cetus", "latín, del griego", "cetus, kētos", "ballena", "whale", "baleine", "balena"),
  R("lophus", "[io]loph", "griego", "lophos", "cresta", "crest", "crête", "cresta"),
  R("rhynchus", "rhynch", "griego", "rhynchos", "hocico o pico", "snout or beak", "museau ou bec", "muso o becco"),
  R("ophthalmo", "ophthalm", "griego", "ophthalmos", "ojo", "eye", "œil", "occhio"),
  R("pachy", "pachy", "griego", "pachys", "grueso", "thick", "épais", "spesso"),
  R("micro", "^micro", "griego", "mikros", "pequeño", "small", "petit", "piccolo"),
  R("therizino", "therizin", "griego", "therizō", "segar (como una guadaña)", "to reap (like a scythe)", "faucher", "falciare"),
  R("ankylo", "ankylo", "griego", "ankylos", "soldado, fusionado", "fused", "soudé", "saldato"),
  R("raptor", "raptor", "latín", "raptor", "ladrón", "robber", "voleur", "ladro"),
  R("veloci", "veloci", "latín", "velox", "veloz", "swift", "rapide", "veloce"),
  R("felis", "felis", "latín", "felis", "gato", "cat", "chat", "gatto"),
  R("leo", "leo$", "latín, del griego", "leo, leōn", "león", "lion", "lion", "leone"),
  R("eo", "^eo", "griego", "ēōs", "aurora", "dawn", "aurore", "aurora"),
  R("smilo", "^smilo", "griego", "smilē", "cuchillo de tallar", "carving knife", "couteau à sculpter", "coltello da intaglio"),
  R("glypto", "^glypto", "griego", "glyptos", "esculpido", "carved", "sculpté", "scolpito"),
];

// Raíces presentes en el nombre de una ficha, en el orden en que aparecen.
export function rootsOf(animal) {
  const name = animal.nombre.toLowerCase();
  return NAME_ROOTS.filter((r) => r.match.test(name))
    .sort((a, b) => name.search(a.match) - name.search(b.match));
}
