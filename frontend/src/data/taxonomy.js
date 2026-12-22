// src/data/taxonomy.js
// Clasificación jerárquica del catálogo. Cada ficha guarda en `clado` el clado más concreto
// que le corresponde; su ruta completa (Vida → … → clado) se obtiene subiendo por `parent`.
// Los grupos marcados con `group` son los "grandes grupos" que usan los filtros rápidos y los
// colores; un clado hereda el color del gran grupo más cercano por encima de él.
// Algunos nodos son grados (no clados estrictos) por convención divulgativa; se marcan con `grade`.

const C = (id, parent, es, en, fr, it, extra = {}) => ({ id, parent, label: { es, en, fr, it }, ...extra });

export const CLADES = [
  C("Vida", null, "Vida", "Life", "Vie", "Vita"),
  C("Fungi", "Vida", "Hongos", "Fungi", "Champignons", "Funghi", { group: true, color: "#a8a29e" }),
  C("Plantae", "Vida", "Plantas", "Plants", "Plantes", "Piante", { group: true, color: "#a3e635" }),
  C("Tracheophyta", "Plantae", "Plantas vasculares", "Vascular plants", "Plantes vasculaires", "Piante vascolari"),
  C("Protista", "Vida", "Protistas", "Protists", "Protistes", "Protisti", { group: true, color: "#22d3ee", grade: true }),
  C("Animalia", "Vida", "Animales", "Animals", "Animaux", "Animali"),
  C("Ediacara", "Animalia", "Biota de Ediacara", "Ediacaran biota", "Biote de l'Édiacarien", "Biota di Ediacara", { group: true, color: "#e879f9", grade: true }),
  C("Bilateria", "Animalia", "Bilaterales", "Bilaterians", "Bilatériens", "Bilateri"),
  C("Protostomia", "Bilateria", "Protóstomos", "Protostomes", "Protostomiens", "Protostomi"),
  C("Ecdysozoa", "Protostomia", "Ecdisozoos", "Ecdysozoans", "Ecdysozoaires", "Ecdisozoi"),
  C("Lobopodia", "Ecdysozoa", "Lobópodos", "Lobopodians", "Lobopodes", "Lobopodi", { grade: true }),
  C("Arthropoda", "Ecdysozoa", "Artrópodos", "Arthropods", "Arthropodes", "Artropodi", { group: true, color: "#fb923c" }),
  C("Dinocaridida", "Arthropoda", "Dinocarídidos", "Dinocaridids", "Dinocarides", "Dinocarididi"),
  C("Euarthropoda", "Arthropoda", "Euartrópodos", "Euarthropods", "Euarthropodes", "Euartropodi"),
  C("Trilobita", "Euarthropoda", "Trilobites", "Trilobites", "Trilobites", "Trilobiti"),
  C("Marrellomorpha", "Euarthropoda", "Marrelomorfos", "Marrellomorphs", "Marrellomorphes", "Marrellomorfi"),
  C("Megacheira", "Euarthropoda", "Megaqueiros", "Great-appendage arthropods", "Mégacheires", "Megacheiri"),
  C("Hymenocarina", "Euarthropoda", "Himenocarinos", "Hymenocarines", "Hyménocarines", "Imenocarini"),
  C("Chelicerata", "Euarthropoda", "Quelicerados", "Chelicerates", "Chélicérates", "Chelicerati"),
  C("Eurypterida", "Chelicerata", "Euriptéridos", "Sea scorpions", "Euryptérides", "Euripteridi"),
  C("Scorpiones", "Chelicerata", "Escorpiones", "Scorpions", "Scorpions", "Scorpioni"),
  C("Myriapoda", "Euarthropoda", "Miriápodos", "Myriapods", "Myriapodes", "Miriapodi"),
  C("Diplopoda", "Myriapoda", "Milpiés", "Millipedes", "Mille-pattes", "Millepiedi"),
  C("Insecta", "Euarthropoda", "Insectos", "Insects", "Insectes", "Insetti"),
  C("Meganisoptera", "Insecta", "Meganisópteros", "Griffinflies", "Méganisoptères", "Meganisotteri"),
  C("Mollusca", "Protostomia", "Moluscos", "Molluscs", "Mollusques", "Molluschi", { group: true, color: "#f472b6" }),
  C("Cephalopoda", "Mollusca", "Cefalópodos", "Cephalopods", "Céphalopodes", "Cefalopodi"),
  C("Deuterostomia", "Bilateria", "Deuteróstomos", "Deuterostomes", "Deutérostomiens", "Deuterostomi"),
  C("Graptolithina", "Deuterostomia", "Graptolitos", "Graptolites", "Graptolites", "Graptoliti", { group: true, color: "#94a3b8" }),
  C("Chordata", "Deuterostomia", "Cordados", "Chordates", "Chordés", "Cordati"),
  C("Vertebrata", "Chordata", "Vertebrados", "Vertebrates", "Vertébrés", "Vertebrati"),
  C("Agnatha", "Vertebrata", "Peces sin mandíbula", "Jawless fish", "Poissons sans mâchoires", "Pesci senza mascelle", { group: true, color: "#38bdf8", grade: true }),
  C("Conodonta", "Agnatha", "Conodontos", "Conodonts", "Conodontes", "Conodonti"),
  C("Pteraspidomorphi", "Agnatha", "Pteraspidomorfos", "Pteraspidomorphs", "Ptéraspidomorphes", "Pteraspidomorfi"),
  C("Anaspida", "Agnatha", "Anáspidos", "Anaspids", "Anaspides", "Anaspidi"),
  C("Osteostraci", "Agnatha", "Osteostráceos", "Osteostracans", "Ostéostracés", "Osteostraci"),
  C("Gnathostomata", "Vertebrata", "Vertebrados con mandíbula", "Jawed vertebrates", "Gnathostomes", "Gnatostomi"),
  C("Placodermi", "Gnathostomata", "Placodermos", "Placoderms", "Placodermes", "Placodermi", { group: true, color: "#22d3ee", grade: true }),
  C("Chondrichthyes", "Gnathostomata", "Peces cartilaginosos", "Cartilaginous fish", "Poissons cartilagineux", "Pesci cartilaginei", { group: true, color: "#60a5fa" }),
  C("Holocephali", "Chondrichthyes", "Holocéfalos", "Holocephalans", "Holocéphales", "Olocefali"),
  C("Elasmobranchii", "Chondrichthyes", "Tiburones y rayas", "Sharks and rays", "Requins et raies", "Squali e razze"),
  C("Osteichthyes", "Gnathostomata", "Peces óseos", "Bony fish", "Poissons osseux", "Pesci ossei"),
  C("Actinopterygii", "Osteichthyes", "Peces de aletas radiadas", "Ray-finned fish", "Actinoptérygiens", "Attinotterigi", { group: true, color: "#818cf8" }),
  C("Sarcopterygii", "Osteichthyes", "Peces de aletas lobuladas", "Lobe-finned fish", "Sarcoptérygiens", "Sarcotterigi", { group: true, color: "#2dd4bf" }),
  C("Tetrapodomorpha", "Sarcopterygii", "Tetrapodomorfos", "Tetrapodomorphs", "Tétrapodomorphes", "Tetrapodomorfi"),
  C("Tetrapoda", "Tetrapodomorpha", "Tetrápodos", "Tetrapods", "Tétrapodes", "Tetrapodi", { group: true, color: "#34d399" }),
  C("Temnospondyli", "Tetrapoda", "Temnospóndilos", "Temnospondyls", "Temnospondyles", "Temnospondili"),
  C("Lepospondyli", "Tetrapoda", "Lepospóndilos", "Lepospondyls", "Lépospondyles", "Lepospondili", { grade: true }),
  C("Amniota", "Tetrapoda", "Amniotas", "Amniotes", "Amniotes", "Amnioti"),
  C("Synapsida", "Amniota", "Sinápsidos", "Synapsids", "Synapsides", "Sinapsidi", { group: true, color: "#fbbf24" }),
  C("Therapsida", "Synapsida", "Terápsidos", "Therapsids", "Thérapsides", "Terapsidi"),
  C("Dinocephalia", "Therapsida", "Dinocéfalos", "Dinocephalians", "Dinocéphales", "Dinocefali"),
  C("Gorgonopsia", "Therapsida", "Gorgonópsidos", "Gorgonopsians", "Gorgonopsiens", "Gorgonopsidi"),
  C("Dicynodontia", "Therapsida", "Dicinodontos", "Dicynodonts", "Dicynodontes", "Dicinodonti"),
  C("Cynodontia", "Therapsida", "Cinodontos", "Cynodonts", "Cynodontes", "Cinodonti"),
  C("Mammalia", "Cynodontia", "Mamíferos", "Mammals", "Mammifères", "Mammiferi", { group: true, color: "#facc15" }),
  C("Marsupialia", "Mammalia", "Marsupiales", "Marsupials", "Marsupiaux", "Marsupiali"),
  C("Dasyuromorphia", "Marsupialia", "Dasiuromorfos", "Dasyuromorphs", "Dasyuromorphes", "Dasiuromorfi"),
  C("Diprotodontia", "Marsupialia", "Diprotodontos", "Diprotodonts", "Diprotodontes", "Diprotodonti"),
  C("Placentalia", "Mammalia", "Placentarios", "Placentals", "Placentaires", "Placentati"),
  C("Xenarthra", "Placentalia", "Xenartros", "Xenarthrans", "Xénarthres", "Xenartri"),
  C("Afrotheria", "Placentalia", "Afroterios", "Afrotherians", "Afrothériens", "Afroteri"),
  C("Proboscidea", "Afrotheria", "Proboscídeos", "Proboscideans", "Proboscidiens", "Proboscidati"),
  C("Sirenia", "Afrotheria", "Sirenios", "Sirenians", "Siréniens", "Sireni"),
  C("Embrithopoda", "Afrotheria", "Embritópodos", "Embrithopods", "Embrithopodes", "Embritopodi"),
  C("Meridiungulata", "Placentalia", "Ungulados sudamericanos", "South American ungulates", "Ongulés sud-américains", "Ungulati sudamericani", { grade: true }),
  C("Pantodonta", "Placentalia", "Pantodontos", "Pantodonts", "Pantodontes", "Pantodonti"),
  C("Dinocerata", "Placentalia", "Dinoceratos", "Dinoceratans", "Dinocérates", "Dinocerati"),
  C("Primates", "Placentalia", "Primates", "Primates", "Primates", "Primati"),
  C("Hominidae", "Primates", "Homínidos", "Great apes", "Hominidés", "Ominidi"),
  C("Hominini", "Hominidae", "Homininos", "Hominins", "Homininés", "Ominini"),
  C("Rodentia", "Placentalia", "Roedores", "Rodents", "Rongeurs", "Roditori"),
  C("Chiroptera", "Placentalia", "Murciélagos", "Bats", "Chauves-souris", "Pipistrelli"),
  C("Hyaenodonta", "Placentalia", "Hienodontos", "Hyaenodonts", "Hyaenodontes", "Ienodonti"),
  C("Carnivora", "Placentalia", "Carnívoros", "Carnivorans", "Carnivores", "Carnivori"),
  C("Felidae", "Carnivora", "Félidos", "Cats", "Félidés", "Felidi"),
  C("Nimravidae", "Carnivora", "Nimrávidos", "Nimravids", "Nimravidés", "Nimravidi"),
  C("Caniformia", "Carnivora", "Caniformes", "Caniforms", "Caniformes", "Caniformi"),
  C("Amphicyonidae", "Caniformia", "Anficiónidos", "Bear-dogs", "Amphicyonidés", "Anficionidi"),
  C("Canidae", "Caniformia", "Cánidos", "Canids", "Canidés", "Canidi"),
  C("Ursidae", "Caniformia", "Úrsidos", "Bears", "Ursidés", "Ursidi"),
  C("Perissodactyla", "Placentalia", "Perisodáctilos", "Odd-toed ungulates", "Périssodactyles", "Perissodattili"),
  C("Equidae", "Perissodactyla", "Équidos", "Horses", "Équidés", "Equidi"),
  C("Rhinocerotoidea", "Perissodactyla", "Rinocerontes y parientes", "Rhinos and kin", "Rhinocérotoïdes", "Rinocerontoidi"),
  C("Brontotheriidae", "Perissodactyla", "Brontotéridos", "Brontotheres", "Brontothères", "Brontoteri"),
  C("Chalicotheriidae", "Perissodactyla", "Calicotéridos", "Chalicotheres", "Chalicothères", "Calicoteri"),
  C("Artiodactyla", "Placentalia", "Artiodáctilos", "Even-toed ungulates", "Artiodactyles", "Artiodattili"),
  C("Entelodontidae", "Artiodactyla", "Entelodontes", "Entelodonts", "Entélodontes", "Entelodonti"),
  C("Ruminantia", "Artiodactyla", "Rumiantes", "Ruminants", "Ruminants", "Ruminanti"),
  C("Cetacea", "Artiodactyla", "Cetáceos", "Cetaceans", "Cétacés", "Cetacei"),
  C("Sauropsida", "Amniota", "Reptiles", "Reptiles", "Reptiles", "Rettili", { group: true, color: "#4ade80" }),
  C("Parareptilia", "Sauropsida", "Parareptiles", "Parareptiles", "Parareptiles", "Pararettili"),
  C("Diapsida", "Sauropsida", "Diápsidos", "Diapsids", "Diapsides", "Diapsidi"),
  C("Ichthyosauria", "Diapsida", "Ictiosaurios", "Ichthyosaurs", "Ichtyosaures", "Ittiosauri"),
  C("Sauropterygia", "Diapsida", "Sauropterigios", "Sauropterygians", "Sauroptérygiens", "Sauropterigi"),
  C("Plesiosauria", "Sauropterygia", "Plesiosaurios", "Plesiosaurs", "Plésiosaures", "Plesiosauri"),
  C("Testudines", "Diapsida", "Tortugas", "Turtles", "Tortues", "Tartarughe"),
  C("Choristodera", "Diapsida", "Coristoderos", "Choristoderes", "Choristodères", "Coristoderi"),
  C("Squamata", "Diapsida", "Lagartos y serpientes", "Lizards and snakes", "Squamates", "Squamati"),
  C("Archosauromorpha", "Diapsida", "Arcosauromorfos", "Archosauromorphs", "Archosauromorphes", "Arcosauromorfi"),
  C("Archosauria", "Archosauromorpha", "Arcosaurios", "Archosaurs", "Archosaures", "Arcosauri"),
  C("Pseudosuchia", "Archosauria", "Pseudosuquios", "Pseudosuchians", "Pseudosuchiens", "Pseudosuchi"),
  C("Aetosauria", "Pseudosuchia", "Aetosaurios", "Aetosaurs", "Aétosaures", "Aetosauri"),
  C("Crocodylomorpha", "Pseudosuchia", "Crocodilomorfos", "Crocodylomorphs", "Crocodylomorphes", "Crocodilomorfi"),
  C("Crocodylia", "Crocodylomorpha", "Cocodrilos", "Crocodilians", "Crocodiliens", "Coccodrilli"),
  C("Pterosauria", "Archosauria", "Pterosaurios", "Pterosaurs", "Ptérosaures", "Pterosauri", { group: true, color: "#a78bfa" }),
  C("Dinosauria", "Archosauria", "Dinosaurios", "Dinosaurs", "Dinosaures", "Dinosauri", { group: true, color: "#f87171" }),
  C("Saurischia", "Dinosauria", "Saurisquios", "Saurischians", "Saurischiens", "Saurischi"),
  C("Sauropodomorpha", "Saurischia", "Sauropodomorfos", "Sauropodomorphs", "Sauropodomorphes", "Sauropodomorfi"),
  C("Sauropoda", "Sauropodomorpha", "Saurópodos", "Sauropods", "Sauropodes", "Sauropodi"),
  C("Theropoda", "Saurischia", "Terópodos", "Theropods", "Théropodes", "Teropodi"),
  C("Ceratosauria", "Theropoda", "Ceratosaurios", "Ceratosaurs", "Cératosaures", "Ceratosauri"),
  C("Abelisauridae", "Ceratosauria", "Abelisáuridos", "Abelisaurids", "Abélisauridés", "Abelisauridi"),
  C("Tetanurae", "Theropoda", "Tetanuros", "Tetanurans", "Tétanoures", "Tetanuri"),
  C("Megalosauroidea", "Tetanurae", "Megalosauroideos", "Megalosauroids", "Mégalosauroïdes", "Megalosauroidi"),
  C("Allosauroidea", "Tetanurae", "Alosauroideos", "Allosauroids", "Allosauroïdes", "Allosauroidi"),
  C("Coelurosauria", "Tetanurae", "Celurosaurios", "Coelurosaurs", "Cœlurosaures", "Celurosauri"),
  C("Tyrannosauroidea", "Coelurosauria", "Tiranosauroideos", "Tyrannosauroids", "Tyrannosauroïdes", "Tirannosauroidi"),
  C("Maniraptora", "Coelurosauria", "Manirraptores", "Maniraptorans", "Maniraptoriens", "Maniraptori"),
  C("Dromaeosauridae", "Maniraptora", "Dromeosáuridos", "Dromaeosaurids", "Dromaéosauridés", "Dromeosauridi"),
  C("Avialae", "Maniraptora", "Aves y parientes", "Birds and kin", "Avialiens", "Avialae", { group: true, color: "#fb7185" }),
  C("Aves", "Avialae", "Aves", "Birds", "Oiseaux", "Uccelli"),
  C("Palaeognathae", "Aves", "Paleognatas", "Palaeognaths", "Paléognathes", "Paleognati"),
  C("Columbidae", "Aves", "Palomas", "Pigeons and doves", "Colombidés", "Columbidi"),
  C("Ornithischia", "Dinosauria", "Ornitisquios", "Ornithischians", "Ornithischiens", "Ornitischi"),
  C("Thyreophora", "Ornithischia", "Tireóforos", "Thyreophorans", "Thyréophores", "Tireofori"),
  C("Stegosauria", "Thyreophora", "Estegosaurios", "Stegosaurs", "Stégosaures", "Stegosauri"),
  C("Ankylosauria", "Thyreophora", "Anquilosaurios", "Ankylosaurs", "Ankylosaures", "Anchilosauri"),
  C("Ornithopoda", "Ornithischia", "Ornitópodos", "Ornithopods", "Ornithopodes", "Ornitopodi"),
  C("Marginocephalia", "Ornithischia", "Marginocéfalos", "Marginocephalians", "Marginocéphales", "Marginocefali"),
  C("Ceratopsia", "Marginocephalia", "Ceratopsios", "Ceratopsians", "Cératopsiens", "Ceratopsi"),
  C("Pachycephalosauria", "Marginocephalia", "Paquicefalosaurios", "Pachycephalosaurs", "Pachycéphalosaures", "Pachicefalosauri"),
];

const BY_ID = new Map(CLADES.map((c) => [c.id, c]));
const DEFAULT_COLOR = "#d97706";

export const getClade = (id) => BY_ID.get(id);
export const cladeLabel = (id, language) => BY_ID.get(id)?.label[language] || BY_ID.get(id)?.label.es || id;

// Ruta desde la raíz hasta el clado (incluido): ["Vida", "Animalia", …, id].
export function cladePath(id) {
  const path = [];
  for (let node = BY_ID.get(id); node; node = BY_ID.get(node.parent)) path.unshift(node.id);
  return path;
}

export const animalPath = (animal) => cladePath(animal?.clado);
export const isInClade = (animal, cladeId) => animalPath(animal).includes(cladeId);

// Gran grupo (el más concreto marcado con `group`) y su color.
export function animalGroup(animal) {
  const path = animalPath(animal);
  for (let i = path.length - 1; i >= 0; i -= 1) if (BY_ID.get(path[i]).group) return BY_ID.get(path[i]);
  return null;
}
export const animalColor = (animal) => animalGroup(animal)?.color || DEFAULT_COLOR;

// Profundidad del ancestro común más cercano: cuanto mayor, más emparentados.
export function sharedDepth(a, b) {
  const pa = animalPath(a); const pb = animalPath(b);
  let i = 0;
  while (i < pa.length && i < pb.length && pa[i] === pb[i]) i += 1;
  return i;
}

// Clados que contienen al menos una ficha, en orden de árbol, con su profundidad (para listas sangradas).
export function usedClades(animals) {
  const used = new Set(animals.flatMap(animalPath));
  const out = [];
  const walk = (parent, depth) => {
    CLADES.filter((c) => c.parent === parent && used.has(c.id)).forEach((c) => { out.push({ ...c, depth }); walk(c.id, depth + 1); });
  };
  walk(null, 0);
  return out;
}

export const MAJOR_GROUPS = CLADES.filter((c) => c.group);
