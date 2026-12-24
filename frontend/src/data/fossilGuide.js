// src/data/fossilGuide.js
// Guía de campo de fósiles (/guia-fosiles, v0.14): cómo reconocer los fósiles más comunes, qué hacer
// al encontrar uno y qué dice la ley en España. Cada fósil lleva su fuente y, si las hay, fichas del
// archivo relacionadas (nombres de ficha; el validador comprueba que existan). Los artículos de ley
// están resumidos del texto consolidado de la Ley 16/1985 en el BOE.
const W = (page) => ({ titulo: `Wikipedia (en): ${page.replace(/_/g, " ")}`, url: `https://en.wikipedia.org/wiki/${page}` });
const BOE = "https://www.boe.es/buscar/act.php?id=BOE-A-1985-12534";

export const FOSSILS = [
  {
    id: "ammonites", emoji: "🐚", fichas: ["ORTHOCERAS", "CAMEROCERAS"], source: W("Ammonoidea"),
    name: { es: "Ammonites", en: "Ammonites", fr: "Ammonites", it: "Ammoniti" },
    age: { es: "Del Devónico al final del Cretácico", en: "Devonian to the end of the Cretaceous", fr: "Du Dévonien à la fin du Crétacé", it: "Dal Devoniano alla fine del Cretaceo" },
    look: {
      es: "Concha enrollada en una espiral plana, como una rueda, dividida por dentro en cámaras. Las paredes entre cámaras dejan en la superficie líneas onduladas o con forma de hoja, las suturas.",
      en: "A shell coiled in a flat spiral, like a wheel, divided inside into chambers. The walls between chambers leave wavy or leaf-shaped lines on the surface: the sutures.",
      fr: "Coquille enroulée en spirale plate, comme une roue, divisée à l'intérieur en loges. Les cloisons entre les loges laissent à la surface des lignes ondulées ou en forme de feuille : les sutures.",
      it: "Conchiglia avvolta in una spirale piatta, come una ruota, divisa all'interno in camere. Le pareti tra le camere lasciano in superficie linee ondulate o a forma di foglia: le suture.",
    },
    confuse: {
      es: "Un caracol fósil: su concha se enrolla en una espiral que sobresale, como un cono, y no tiene cámaras ni suturas.",
      en: "A fossil snail: its shell coils in a spiral that sticks out like a cone, with no chambers or sutures.",
      fr: "Un escargot fossile : sa coquille s'enroule en une spirale qui dépasse, comme un cône, sans loges ni sutures.",
      it: "Una chiocciola fossile: la sua conchiglia si avvolge in una spirale che sporge, come un cono, senza camere né suture.",
    },
  },
  {
    id: "trilobites", emoji: "🪲", fichas: ["TRILOBITE"], source: W("Trilobite"),
    name: { es: "Trilobites", en: "Trilobites", fr: "Trilobites", it: "Trilobiti" },
    age: { es: "Del Cámbrico al final del Pérmico", en: "Cambrian to the end of the Permian", fr: "Du Cambrien à la fin du Permien", it: "Dal Cambriano alla fine del Permiano" },
    look: {
      es: "Artrópodos marinos con el cuerpo dividido a lo largo en tres lóbulos, de ahí su nombre, y a lo ancho en cabeza, tórax de segmentos y cola. A menudo aparecen piezas sueltas, sobre todo la cabeza o la cola, porque mudaban el caparazón.",
      en: "Marine arthropods whose body is split lengthwise into three lobes, hence the name, and crosswise into head, segmented thorax and tail. Loose pieces are common, especially heads or tails, because they moulted their shell.",
      fr: "Arthropodes marins au corps divisé en longueur en trois lobes, d'où leur nom, et en largeur en tête, thorax segmenté et queue. On trouve souvent des pièces isolées, surtout la tête ou la queue, car ils muaient.",
      it: "Artropodi marini con il corpo diviso per il lungo in tre lobi, da cui il nome, e per il largo in capo, torace a segmenti e coda. Spesso si trovano pezzi sciolti, soprattutto il capo o la coda, perché facevano la muta.",
    },
    confuse: {
      es: "Un trozo de concha de bivalvo con costillas: no tiene los tres lóbulos a lo largo.",
      en: "A piece of ribbed clam shell: it lacks the three lengthwise lobes.",
      fr: "Un morceau de coquille de bivalve à côtes : il n'a pas les trois lobes en longueur.",
      it: "Un pezzo di conchiglia di bivalve con coste: non ha i tre lobi per il lungo.",
    },
  },
  {
    id: "belemnites", emoji: "🔩", fichas: [], source: W("Belemnitida"),
    name: { es: "Belemnites", en: "Belemnites", fr: "Bélemnites", it: "Belemniti" },
    age: { es: "Del Triásico superior al final del Cretácico", en: "Late Triassic to the end of the Cretaceous", fr: "Du Trias supérieur à la fin du Crétacé", it: "Dal Triassico superiore alla fine del Cretaceo" },
    look: {
      es: "Cefalópodos parecidos a calamares. Casi siempre se conserva solo el rostro, una pieza maciza de calcita con forma de bala, de color miel o pardo y algo translúcida; al romperse muestra fibras que salen del centro.",
      en: "Squid-like cephalopods. Almost always only the guard survives: a solid piece of calcite shaped like a bullet, honey or brown and somewhat translucent; when broken it shows fibres radiating from the centre.",
      fr: "Céphalopodes semblables aux calmars. Presque toujours seul le rostre est conservé : une pièce massive de calcite en forme de balle, couleur miel ou brune et un peu translucide ; cassée, elle montre des fibres qui partent du centre.",
      it: "Cefalopodi simili ai calamari. Quasi sempre si conserva solo il rostro, un pezzo massiccio di calcite a forma di proiettile, color miele o bruno e un po' traslucido; rotto mostra fibre che partono dal centro.",
    },
    confuse: {
      es: "Un canto rodado alargado o una concreción: no tienen por dentro la estructura de fibras radiales.",
      en: "An elongated pebble or a concretion: inside they lack the radial fibres.",
      fr: "Un galet allongé ou une concrétion : ils n'ont pas à l'intérieur la structure de fibres radiales.",
      it: "Un ciottolo allungato o una concrezione: all'interno non hanno la struttura a fibre radiali.",
    },
  },
  {
    id: "dientes-tiburon", emoji: "🦈", fichas: ["MEGALODON"], source: W("Shark_tooth"),
    name: { es: "Dientes de tiburón", en: "Shark teeth", fr: "Dents de requin", it: "Denti di squalo" },
    age: { es: "Desde el Devónico hasta hoy; muy comunes en rocas marinas del Cretácico y el Cenozoico", en: "From the Devonian to today; very common in Cretaceous and Cenozoic marine rocks", fr: "Du Dévonien à nos jours ; très courantes dans les roches marines du Crétacé et du Cénozoïque", it: "Dal Devoniano a oggi; molto comuni nelle rocce marine del Cretaceo e del Cenozoico" },
    look: {
      es: "El esqueleto de los tiburones es de cartílago y casi nunca fosiliza, pero cambian los dientes durante toda la vida, así que dejan miles. Son triangulares o en forma de aguja, con una corona brillante por el esmalte y una raíz más mate.",
      en: "A shark's skeleton is cartilage and rarely fossilises, but sharks replace their teeth throughout life, so each leaves thousands. They are triangular or needle-shaped, with a crown shiny from enamel and a duller root.",
      fr: "Le squelette des requins est cartilagineux et se fossilise rarement, mais ils renouvellent leurs dents toute leur vie et en laissent des milliers. Elles sont triangulaires ou en aiguille, avec une couronne brillante grâce à l'émail et une racine plus mate.",
      it: "Lo scheletro degli squali è di cartilagine e fossilizza di rado, ma cambiano i denti per tutta la vita e ne lasciano migliaia. Sono triangolari o ad ago, con una corona lucida per lo smalto e una radice più opaca.",
    },
    confuse: {
      es: "Una esquirla de sílex: puede tener filo, pero no tiene raíz ni el brillo liso del esmalte.",
      en: "A flint chip: it can be sharp, but it has no root and lacks the smooth shine of enamel.",
      fr: "Un éclat de silex : il peut être tranchant, mais n'a ni racine ni l'éclat lisse de l'émail.",
      it: "Una scheggia di selce: può essere tagliente, ma non ha radice né la lucentezza liscia dello smalto.",
    },
  },
  {
    id: "braquiopodos", emoji: "🦪", fichas: [], source: W("Brachiopod"),
    name: { es: "Braquiópodos", en: "Brachiopods", fr: "Brachiopodes", it: "Brachiopodi" },
    age: { es: "Desde el Cámbrico hasta hoy; abundantísimos en el Paleozoico", en: "From the Cambrian to today; extremely abundant in the Palaeozoic", fr: "Du Cambrien à nos jours ; très abondants au Paléozoïque", it: "Dal Cambriano a oggi; abbondantissimi nel Paleozoico" },
    look: {
      es: "Parecen almejas, pero no lo son. Sus dos valvas son de distinto tamaño, y cada una es simétrica respecto a una línea que la parte por la mitad desde el pico.",
      en: "They look like clams but are not. Their two valves differ in size, and each one is symmetrical about a line running down its middle from the beak.",
      fr: "Ils ressemblent à des palourdes, mais n'en sont pas. Leurs deux valves sont de tailles différentes, et chacune est symétrique par rapport à une ligne qui la coupe en deux depuis le crochet.",
      it: "Sembrano vongole, ma non lo sono. Le due valve sono di misura diversa e ognuna è simmetrica rispetto a una linea che la divide a metà partendo dal becco.",
    },
    confuse: {
      es: "Un bivalvo, como una almeja: sus dos valvas son iguales entre sí, pero cada una es asimétrica.",
      en: "A bivalve such as a clam: its two valves match each other, but each one is lopsided.",
      fr: "Un bivalve, comme une palourde : ses deux valves sont identiques, mais chacune est asymétrique.",
      it: "Un bivalve, come una vongola: le due valve sono uguali tra loro, ma ognuna è asimmetrica.",
    },
  },
  {
    id: "erizos", emoji: "⭐", fichas: [], source: W("Sea_urchin"),
    name: { es: "Erizos de mar", en: "Sea urchins", fr: "Oursins", it: "Ricci di mare" },
    age: { es: "Desde el Ordovícico hasta hoy; muy comunes en el Jurásico y el Cretácico", en: "From the Ordovician to today; very common in the Jurassic and Cretaceous", fr: "De l'Ordovicien à nos jours ; très courants au Jurassique et au Crétacé", it: "Dall'Ordoviciano a oggi; molto comuni nel Giurassico e nel Cretaceo" },
    look: {
      es: "Caparazón redondeado, con forma de cúpula, de pan o de corazón, y una simetría de cinco: cinco bandas de pequeños poros que van de arriba abajo. Las púas casi nunca se conservan unidas.",
      en: "A rounded test shaped like a dome, a bun or a heart, with fivefold symmetry: five bands of tiny pores running from top to bottom. The spines are rarely still attached.",
      fr: "Test arrondi en forme de dôme, de pain ou de cœur, avec une symétrie d'ordre cinq : cinq bandes de petits pores qui vont du haut vers le bas. Les piquants restent rarement attachés.",
      it: "Guscio arrotondato a forma di cupola, di pagnotta o di cuore, con simmetria a cinque: cinque fasce di piccoli pori che vanno dall'alto in basso. Gli aculei raramente restano attaccati.",
    },
    confuse: {
      es: "Un nódulo de sílex redondo: no tiene las cinco bandas de poros.",
      en: "A round flint nodule: it lacks the five bands of pores.",
      fr: "Un rognon de silex rond : il n'a pas les cinq bandes de pores.",
      it: "Un nodulo di selce rotondo: non ha le cinque fasce di pori.",
    },
  },
];

// Falsos fósiles: formas de la roca que parecen restos de vida.
export const PSEUDOFOSSILS = {
  source: W("Pseudofossil"),
  text: {
    es: "No todo lo que parece un fósil lo es. Las dendritas de manganeso dibujan en la piedra ramitas como de helecho, pero son cristales de óxidos que se extendieron por una grieta. Las concreciones y los nódulos pueden parecer huevos, huesos o cabezas, y son bolas de mineral que crecieron en el sedimento.",
    en: "Not everything that looks like a fossil is one. Manganese dendrites draw fern-like sprigs on stone, but they are oxide crystals that spread along a crack. Concretions and nodules can look like eggs, bones or heads, yet they are mineral balls that grew in the sediment.",
    fr: "Tout ce qui ressemble à un fossile n'en est pas un. Les dendrites de manganèse dessinent sur la pierre des rameaux comme des fougères, mais ce sont des cristaux d'oxydes qui se sont étendus dans une fissure. Les concrétions et les nodules peuvent ressembler à des œufs, des os ou des têtes : ce sont des boules de minéral qui ont grandi dans le sédiment.",
    it: "Non tutto ciò che sembra un fossile lo è. Le dendriti di manganese disegnano sulla pietra rametti simili a felci, ma sono cristalli di ossidi che si sono estesi in una fessura. Concrezioni e noduli possono sembrare uova, ossa o teste, e sono palle di minerale cresciute nel sedimento.",
  },
};

// Qué hacer al encontrar un fósil, en orden.
export const STEPS = [
  {
    es: "Déjalo donde está. No lo arranques ni caves alrededor: se puede romper, y la capa de roca en la que está es la que dice su edad.",
    en: "Leave it where it is. Do not pull it out or dig around it: it may break, and the rock layer it sits in is what tells its age.",
    fr: "Laissez-le où il est. Ne l'arrachez pas et ne creusez pas autour : il peut se casser, et la couche de roche où il se trouve est celle qui donne son âge.",
    it: "Lascialo dov'è. Non strapparlo né scavare intorno: può rompersi, e lo strato di roccia in cui si trova è quello che ne indica l'età.",
  },
  {
    es: "Haz fotos con algo al lado que dé la escala, como una moneda o una regla, y desde varios ángulos.",
    en: "Take photos from several angles with something beside it for scale, such as a coin or a ruler.",
    fr: "Prenez des photos sous plusieurs angles avec un objet à côté pour l'échelle, comme une pièce ou une règle.",
    it: "Scatta foto da più angolazioni con accanto qualcosa che dia la scala, come una moneta o un righello.",
  },
  {
    es: "Apunta el lugar exacto: las coordenadas del móvil y una descripción de cómo llegar.",
    en: "Note the exact spot: your phone's coordinates and a description of how to get there.",
    fr: "Notez l'endroit exact : les coordonnées du téléphone et une description de l'accès.",
    it: "Annota il punto esatto: le coordinate del telefono e una descrizione di come arrivarci.",
  },
  {
    es: "Avisa. En España, a la consejería de cultura (patrimonio) de tu comunidad autónoma; también puedes escribir a un museo o a una universidad cercanos, que sabrán decirte si es importante.",
    en: "Report it. In Spain, to the culture (heritage) department of your autonomous community; you can also write to a nearby museum or university, who can tell you whether it matters.",
    fr: "Signalez-le. En Espagne, au service de la culture (patrimoine) de votre communauté autonome ; vous pouvez aussi écrire à un musée ou une université proches, qui sauront vous dire s'il est important.",
    it: "Segnalalo. In Spagna, all'assessorato alla cultura (patrimonio) della tua comunità autonoma; puoi anche scrivere a un museo o a un'università vicini, che sapranno dirti se è importante.",
  },
  {
    es: "En espacios naturales protegidos y en yacimientos declarados, no recojas nada, ni siquiera piezas sueltas.",
    en: "In protected natural areas and listed fossil sites, collect nothing, not even loose pieces.",
    fr: "Dans les espaces naturels protégés et les gisements classés, ne ramassez rien, pas même les pièces isolées.",
    it: "Nelle aree naturali protette e nei giacimenti tutelati non raccogliere nulla, nemmeno i pezzi sciolti.",
  },
];

// Ley 16/1985, del Patrimonio Histórico Español: lo que dice sobre los fósiles, resumido.
export const LAW = {
  source: { titulo: "BOE: Ley 16/1985, de 25 de junio, del Patrimonio Histórico Español (texto consolidado)", url: BOE },
  articles: [
    {
      ref: "art. 40.1", url: `${BOE}#acuarenta`,
      es: "Forman parte del Patrimonio Histórico Español los elementos geológicos y paleontológicos relacionados con la historia del hombre y sus orígenes y antecedentes.",
      en: "Geological and palaeontological elements related to the history of humankind and its origins and antecedents are part of Spain's Historical Heritage.",
      fr: "Les éléments géologiques et paléontologiques liés à l'histoire de l'homme, à ses origines et à ses antécédents font partie du Patrimoine historique espagnol.",
      it: "Fanno parte del Patrimonio storico spagnolo gli elementi geologici e paleontologici legati alla storia dell'uomo, alle sue origini e ai suoi antecedenti.",
    },
    {
      ref: "art. 41.3", url: `${BOE}#acuarentayuno`,
      es: "Un hallazgo casual es el que se produce por azar, o al remover tierra, demoler o hacer obras de cualquier tipo.",
      en: "A chance find is one made by accident, or while moving earth, demolishing or carrying out works of any kind.",
      fr: "Une découverte fortuite est celle qui se produit par hasard, ou lors de terrassements, de démolitions ou de travaux de toute sorte.",
      it: "Un ritrovamento casuale è quello che avviene per caso, o durante movimenti di terra, demolizioni o lavori di qualsiasi tipo.",
    },
    {
      ref: "art. 42.3", url: `${BOE}#acuarentaydos`,
      es: "Excavar o prospectar sin autorización es ilícito y se sanciona, igual que seguir con obras en el lugar de un hallazgo casual que no se haya comunicado de inmediato.",
      en: "Excavating or surveying without authorisation is unlawful and punishable, as is continuing works at the site of a chance find that was not reported at once.",
      fr: "Fouiller ou prospecter sans autorisation est illicite et sanctionné, tout comme poursuivre des travaux sur le lieu d'une découverte fortuite non signalée immédiatement.",
      it: "Scavare o fare prospezioni senza autorizzazione è illecito e sanzionato, così come proseguire i lavori nel luogo di un ritrovamento casuale non comunicato subito.",
    },
    {
      ref: "art. 44.1", url: `${BOE}#acuarentaycuatro`,
      es: "Lo que se descubre con esos valores es de dominio público, no de quien lo encuentra. Hay que comunicarlo a la Administración competente en treinta días como máximo, y de inmediato si es un hallazgo casual.",
      en: "Anything found that has that value is public property, not the finder's. It must be reported to the competent authority within thirty days at most, and at once if it is a chance find.",
      fr: "Ce qui est découvert avec cette valeur appartient au domaine public, pas à celui qui le trouve. Il faut le signaler à l'administration compétente dans un délai de trente jours au plus, et immédiatement s'il s'agit d'une découverte fortuite.",
      it: "Ciò che si scopre con quel valore è demanio pubblico, non di chi lo trova. Va comunicato all'amministrazione competente entro trenta giorni al massimo, e subito se è un ritrovamento casuale.",
    },
    {
      ref: "art. 44.3", url: `${BOE}#acuarentaycuatro`,
      es: "Quien lo descubre y el dueño del terreno reciben como premio la mitad de su valor de tasación, a partes iguales.",
      en: "The finder and the landowner receive as a reward half of its appraised value, split equally.",
      fr: "Celui qui le découvre et le propriétaire du terrain reçoivent en récompense la moitié de sa valeur d'estimation, à parts égales.",
      it: "Chi lo scopre e il proprietario del terreno ricevono come premio la metà del suo valore di stima, in parti uguali.",
    },
    {
      ref: "art. 44.4", url: `${BOE}#acuarentaycuatro`,
      es: "Si no se comunica o no se entrega, se pierde el premio, sin perjuicio de las sanciones que correspondan.",
      en: "If it is not reported or handed over, the reward is lost, without prejudice to any penalties that apply.",
      fr: "S'il n'est pas signalé ou remis, la récompense est perdue, sans préjudice des sanctions applicables.",
      it: "Se non viene comunicato o consegnato, si perde il premio, ferme restando le sanzioni previste.",
    },
  ],
  regions: {
    es: "Las comunidades autónomas tienen sus propias leyes de patrimonio, y la protección de los fósiles cambia bastante de una a otra: consulta la de tu comunidad.",
    en: "Spain's autonomous communities have their own heritage laws, and how fossils are protected varies quite a lot between them: check the one for your region.",
    fr: "Les communautés autonomes espagnoles ont leurs propres lois sur le patrimoine, et la protection des fossiles varie beaucoup de l'une à l'autre : consultez celle de votre région.",
    it: "Le comunità autonome spagnole hanno proprie leggi sul patrimonio, e la tutela dei fossili cambia parecchio dall'una all'altra: consulta quella della tua regione.",
  },
};
