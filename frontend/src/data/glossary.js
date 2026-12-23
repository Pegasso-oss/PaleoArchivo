// src/data/glossary.js
// Glosario (/glosario): términos técnicos de los artículos con su definición en los 4 idiomas.
// `forms` son las formas en que aparece cada término en el texto (singular, plural…); RichText
// subraya la primera aparición en cada sección y muestra la definición al pasar por encima.
// El validador (validate:catalog) comprueba que cada término tenga formas y definición en los 4 idiomas.

export const GLOSSARY = [
  { id: "clado",
    forms: { es: ["clado", "clados"], en: ["clade", "clades"], fr: ["clade", "clades"], it: ["clade", "cladi"] },
    def: { es: "Grupo formado por un antepasado y todos sus descendientes.", en: "A group made up of an ancestor and all of its descendants.", fr: "Groupe formé d'un ancêtre et de tous ses descendants.", it: "Gruppo formato da un antenato e da tutti i suoi discendenti." } },
  { id: "cladograma",
    forms: { es: ["cladograma", "cladogramas"], en: ["cladogram", "cladograms"], fr: ["cladogramme", "cladogrammes"], it: ["cladogramma", "cladogrammi"] },
    def: { es: "Diagrama en forma de árbol que muestra qué grupos están más emparentados entre sí.", en: "A tree-shaped diagram showing which groups are most closely related.", fr: "Diagramme en arbre qui montre quels groupes sont les plus proches parents.", it: "Diagramma ad albero che mostra quali gruppi sono più strettamente imparentati." } },
  { id: "filogenia",
    forms: { es: ["filogenia", "filogenético", "filogenética"], en: ["phylogeny", "phylogenetic"], fr: ["phylogénie", "phylogénétique"], it: ["filogenesi", "filogenetico", "filogenetica"] },
    def: { es: "Historia evolutiva de un grupo: cómo se ramificaron sus linajes a partir de antepasados comunes.", en: "The evolutionary history of a group: how its lineages branched from common ancestors.", fr: "Histoire évolutive d'un groupe : comment ses lignées se sont ramifiées à partir d'ancêtres communs.", it: "Storia evolutiva di un gruppo: come le sue linee si ramificarono da antenati comuni." } },
  { id: "taxon",
    forms: { es: ["taxón", "taxones"], en: ["taxon", "taxa"], fr: ["taxon", "taxons"], it: ["taxon", "taxa"] },
    def: { es: "Cualquier grupo con nombre en la clasificación de los seres vivos, como una especie, un género o una familia.", en: "Any named group in the classification of living things, such as a species, genus or family.", fr: "Tout groupe nommé de la classification du vivant, comme une espèce, un genre ou une famille.", it: "Qualsiasi gruppo con un nome nella classificazione dei viventi, come una specie, un genere o una famiglia." } },
  { id: "holotipo",
    forms: { es: ["holotipo", "holotipos"], en: ["holotype", "holotypes"], fr: ["holotype", "holotypes"], it: ["olotipo", "olotipi"] },
    def: { es: "El ejemplar concreto en el que se basa la descripción de una especie y que fija su nombre.", en: "The single specimen on which a species description is based and to which its name is tied.", fr: "Le spécimen sur lequel repose la description d'une espèce et auquel son nom est rattaché.", it: "L'esemplare su cui si basa la descrizione di una specie e a cui è legato il suo nome." } },
  { id: "especie-tipo",
    forms: { es: ["especie tipo"], en: ["type species"], fr: ["espèce type"], it: ["specie tipo"] },
    def: { es: "La especie que sirve de referencia para definir un género.", en: "The species that serves as the reference for defining a genus.", fr: "L'espèce qui sert de référence pour définir un genre.", it: "La specie che fa da riferimento per definire un genere." } },
  { id: "nomen-dubium",
    forms: { es: ["nomen dubium"], en: ["nomen dubium"], fr: ["nomen dubium"], it: ["nomen dubium"] },
    def: { es: "Nombre científico dudoso porque el material en que se basa no basta para distinguir la especie de otras.", en: "A doubtful scientific name, because the material it rests on is not enough to tell the species apart from others.", fr: "Nom scientifique douteux, car le matériel sur lequel il repose ne suffit pas à distinguer l'espèce des autres.", it: "Nome scientifico dubbio, perché il materiale su cui si basa non basta a distinguere la specie dalle altre." } },
  { id: "coprolito",
    forms: { es: ["coprolito", "coprolitos"], en: ["coprolite", "coprolites"], fr: ["coprolithe", "coprolithes"], it: ["coprolite", "coproliti"] },
    def: { es: "Excremento fosilizado; permite saber qué comía un animal.", en: "Fossilised dung; it reveals what an animal ate.", fr: "Excrément fossilisé ; il permet de savoir ce que mangeait un animal.", it: "Escremento fossilizzato; permette di sapere che cosa mangiava un animale." } },
  { id: "gastrolito",
    forms: { es: ["gastrolito", "gastrolitos"], en: ["gastrolith", "gastroliths"], fr: ["gastrolithe", "gastrolithes"], it: ["gastrolite", "gastroliti"] },
    def: { es: "Piedra tragada que queda en el estómago o la molleja y ayuda a triturar el alimento o a controlar la flotación.", en: "A swallowed stone kept in the stomach or gizzard that helps grind food or control buoyancy.", fr: "Pierre avalée qui reste dans l'estomac ou le gésier et aide à broyer la nourriture ou à contrôler la flottabilité.", it: "Pietra ingerita che resta nello stomaco o nel ventriglio e aiuta a triturare il cibo o a controllare il galleggiamento." } },
  { id: "icnofosil",
    forms: { es: ["icnofósil", "icnofósiles"], en: ["trace fossil", "trace fossils", "ichnofossil", "ichnofossils"], fr: ["ichnofossile", "ichnofossiles"], it: ["icnofossile", "icnofossili"] },
    def: { es: "Rastro de la actividad de un ser vivo, como huellas, madrigueras o marcas de mordisco, en lugar de su cuerpo.", en: "A record of an organism's activity, such as footprints, burrows or bite marks, rather than its body.", fr: "Trace de l'activité d'un être vivant, comme des empreintes, des terriers ou des traces de morsure, plutôt que son corps.", it: "Traccia dell'attività di un essere vivente, come impronte, tane o segni di morso, invece del suo corpo." } },
  { id: "permineralizacion",
    forms: { es: ["permineralización"], en: ["permineralisation", "permineralization"], fr: ["perminéralisation"], it: ["permineralizzazione"] },
    def: { es: "Fosilización en la que los minerales del agua rellenan los poros de huesos o madera y los endurecen.", en: "Fossilisation in which minerals from water fill the pores of bone or wood and harden them.", fr: "Fossilisation au cours de laquelle les minéraux de l'eau remplissent les pores des os ou du bois et les durcissent.", it: "Fossilizzazione in cui i minerali dell'acqua riempiono i pori di ossa o legno e li induriscono." } },
  { id: "tafonomia",
    forms: { es: ["tafonomía"], en: ["taphonomy"], fr: ["taphonomie"], it: ["tafonomia"] },
    def: { es: "Estudio de lo que le ocurre a un organismo desde que muere hasta que se convierte en fósil.", en: "The study of what happens to an organism from its death until it becomes a fossil.", fr: "Étude de ce qui arrive à un organisme depuis sa mort jusqu'à ce qu'il devienne un fossile.", it: "Studio di ciò che accade a un organismo dalla morte fino a quando diventa un fossile." } },
  { id: "lagerstatte",
    forms: { es: ["Lagerstätte", "Lagerstätten"], en: ["Lagerstätte", "Lagerstätten"], fr: ["Lagerstätte", "Lagerstätten"], it: ["Lagerstätte", "Lagerstätten"] },
    def: { es: "Yacimiento con una conservación excepcional, que a menudo guarda partes blandas como piel, plumas u órganos.", en: "A site with exceptional preservation, often keeping soft parts such as skin, feathers or organs.", fr: "Gisement à la conservation exceptionnelle, qui garde souvent des parties molles comme la peau, les plumes ou les organes.", it: "Giacimento con una conservazione eccezionale, che spesso preserva parti molli come pelle, piume od organi." } },
  { id: "estratigrafia",
    forms: { es: ["estratigrafía", "estrato", "estratos"], en: ["stratigraphy", "stratum", "strata"], fr: ["stratigraphie", "strate", "strates"], it: ["stratigrafia", "strato", "strati"] },
    def: { es: "Estudio de las capas de roca (estratos) y de su orden, que permite fechar los fósiles que contienen.", en: "The study of rock layers (strata) and their order, which allows the fossils in them to be dated.", fr: "Étude des couches de roche (strates) et de leur ordre, qui permet de dater les fossiles qu'elles contiennent.", it: "Studio degli strati di roccia e del loro ordine, che permette di datare i fossili che contengono." } },
  { id: "radiocarbono",
    forms: { es: ["radiocarbono"], en: ["radiocarbon"], fr: ["radiocarbone"], it: ["radiocarbonio"] },
    def: { es: "Método de datación basado en el carbono 14; sirve para restos de hasta unos 50 000 años.", en: "A dating method based on carbon-14; it works for remains up to about 50,000 years old.", fr: "Méthode de datation fondée sur le carbone 14 ; elle sert pour des restes jusqu'à environ 50 000 ans.", it: "Metodo di datazione basato sul carbonio 14; vale per resti fino a circa 50 000 anni." } },
  { id: "isotopos",
    forms: { es: ["isótopos", "isotópico", "isotópicos"], en: ["isotopes", "isotopic"], fr: ["isotopes", "isotopique", "isotopiques"], it: ["isotopi", "isotopico", "isotopici"] },
    def: { es: "Variantes de un mismo elemento químico; sus proporciones en huesos y dientes revelan la dieta, el clima o los desplazamientos de un animal.", en: "Variants of the same chemical element; their ratios in bones and teeth reveal an animal's diet, climate or movements.", fr: "Variantes d'un même élément chimique ; leurs proportions dans les os et les dents révèlent le régime, le climat ou les déplacements d'un animal.", it: "Varianti di uno stesso elemento chimico; le loro proporzioni in ossa e denti rivelano dieta, clima o spostamenti di un animale." } },
  { id: "convergencia",
    forms: { es: ["convergencia evolutiva", "evolución convergente"], en: ["convergent evolution"], fr: ["convergence évolutive", "évolution convergente"], it: ["evoluzione convergente", "convergenza evolutiva"] },
    def: { es: "Aparición de rasgos parecidos en linajes no emparentados porque se adaptaron a modos de vida similares.", en: "The appearance of similar features in unrelated lineages because they adapted to similar ways of life.", fr: "Apparition de traits semblables chez des lignées non apparentées parce qu'elles se sont adaptées à des modes de vie proches.", it: "Comparsa di tratti simili in linee non imparentate perché si sono adattate a modi di vita simili." } },
  { id: "dimorfismo",
    forms: { es: ["dimorfismo sexual"], en: ["sexual dimorphism"], fr: ["dimorphisme sexuel"], it: ["dimorfismo sessuale"] },
    def: { es: "Diferencias de tamaño o forma entre machos y hembras de una misma especie.", en: "Differences in size or shape between males and females of the same species.", fr: "Différences de taille ou de forme entre mâles et femelles d'une même espèce.", it: "Differenze di dimensioni o di forma tra maschi e femmine della stessa specie." } },
  { id: "enanismo-insular",
    forms: { es: ["enanismo insular"], en: ["insular dwarfism"], fr: ["nanisme insulaire"], it: ["nanismo insulare"] },
    def: { es: "Reducción del tamaño de una especie grande que queda aislada en una isla con pocos recursos.", en: "The shrinking of a large species that becomes isolated on an island with few resources.", fr: "Diminution de taille d'une grande espèce isolée sur une île aux ressources limitées.", it: "Riduzione delle dimensioni di una specie grande rimasta isolata su un'isola con poche risorse." } },
  { id: "osteodermo",
    forms: { es: ["osteodermo", "osteodermos"], en: ["osteoderm", "osteoderms"], fr: ["ostéoderme", "ostéodermes"], it: ["osteoderma", "osteodermi"] },
    def: { es: "Placa ósea que se forma en la piel, como las de los cocodrilos o los anquilosaurios.", en: "A bony plate that forms in the skin, like those of crocodiles or ankylosaurs.", fr: "Plaque osseuse qui se forme dans la peau, comme chez les crocodiles ou les ankylosaures.", it: "Placca ossea che si forma nella pelle, come quelle dei coccodrilli o degli anchilosauri." } },
  { id: "vestigial",
    forms: { es: ["vestigial", "vestigiales"], en: ["vestigial"], fr: ["vestigial", "vestigiale", "vestigiaux"], it: ["vestigiale", "vestigiali"] },
    def: { es: "Dicho de un órgano reducido que ha perdido la función que tenía en sus antepasados.", en: "Said of a reduced organ that has lost the function it had in its ancestors.", fr: "Se dit d'un organe réduit qui a perdu la fonction qu'il avait chez ses ancêtres.", it: "Detto di un organo ridotto che ha perso la funzione che aveva negli antenati." } },
  { id: "filtrador",
    forms: { es: ["filtrador", "filtradores"], en: ["filter feeder", "filter feeders", "filter-feeding"], fr: ["filtreur", "filtreurs"], it: ["filtratore", "filtratori"] },
    def: { es: "Animal que se alimenta colando del agua partículas o pequeños organismos.", en: "An animal that feeds by straining particles or small organisms from the water.", fr: "Animal qui se nourrit en filtrant les particules ou les petits organismes de l'eau.", it: "Animale che si nutre filtrando dall'acqua particelle o piccoli organismi." } },
  { id: "megafauna",
    forms: { es: ["megafauna"], en: ["megafauna"], fr: ["mégafaune"], it: ["megafauna"] },
    def: { es: "Conjunto de animales de gran tamaño de una región o época, como los mamuts o los perezosos gigantes.", en: "The large animals of a region or age, such as mammoths or giant sloths.", fr: "Ensemble des grands animaux d'une région ou d'une époque, comme les mammouths ou les paresseux géants.", it: "L'insieme degli animali di grandi dimensioni di una regione o di un'epoca, come mammut o bradipi giganti." } },
  { id: "extincion-masiva",
    forms: { es: ["extinción masiva", "extinciones masivas"], en: ["mass extinction", "mass extinctions"], fr: ["extinction de masse", "extinctions de masse"], it: ["estinzione di massa", "estinzioni di massa"] },
    def: { es: "Desaparición de una gran parte de las especies del planeta en un tiempo geológicamente corto.", en: "The loss of a large share of the planet's species in a geologically short time.", fr: "Disparition d'une grande partie des espèces de la planète en un temps géologiquement court.", it: "Scomparsa di una grande parte delle specie del pianeta in un tempo geologicamente breve." } },
  { id: "pangea",
    forms: { es: ["Pangea"], en: ["Pangaea", "Pangea"], fr: ["Pangée"], it: ["Pangea"] },
    def: { es: "Supercontinente que reunió casi toda la tierra firme del Pérmico al Jurásico y luego se fragmentó.", en: "The supercontinent that joined almost all dry land from the Permian to the Jurassic and then broke apart.", fr: "Supercontinent qui a réuni presque toutes les terres émergées du Permien au Jurassique avant de se fragmenter.", it: "Supercontinente che riunì quasi tutte le terre emerse dal Permiano al Giurassico e poi si frammentò." } },
  { id: "gondwana",
    forms: { es: ["Gondwana"], en: ["Gondwana"], fr: ["Gondwana"], it: ["Gondwana"] },
    def: { es: "Gran masa continental del sur que unía Sudamérica, África, la Antártida, Australia y la India.", en: "The great southern landmass that joined South America, Africa, Antarctica, Australia and India.", fr: "Grande masse continentale du sud qui réunissait l'Amérique du Sud, l'Afrique, l'Antarctique, l'Australie et l'Inde.", it: "Grande massa continentale meridionale che univa Sud America, Africa, Antartide, Australia e India." } },
];

// Apariciones de términos del glosario en un texto del idioma dado: [{ index, text, entry }].
// Las formas más largas se prueban primero ("especie tipo" antes que una forma más corta).
const MATCHERS = {};
function matcher(language) {
  if (!MATCHERS[language]) {
    const byForm = new Map(GLOSSARY.flatMap((e) => e.forms[language].map((f) => [f.toLowerCase(), e])));
    const forms = [...byForm.keys()].sort((a, b) => b.length - a.length)
      .map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    MATCHERS[language] = { re: new RegExp(`(?<!\\p{L})(?:${forms.join("|")})(?!\\p{L})`, "giu"), byForm };
  }
  return MATCHERS[language];
}

export function glossaryMatches(text, language) {
  const { re, byForm } = matcher(language);
  return [...text.matchAll(re)].map((m) => ({ index: m.index, text: m[0], entry: byForm.get(m[0].toLowerCase()) }));
}
