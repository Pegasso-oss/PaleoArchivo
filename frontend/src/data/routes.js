// src/data/routes.js
// Rutas guiadas (/rutas): recorridos temáticos por fichas del archivo, en orden, con una nota que
// enlaza cada parada con la siguiente. Cada parada es [id de la ficha, nota en los 4 idiomas]; el
// validador (validate:catalog) comprueba que las fichas existan y que no falte ningún idioma.

export const ROUTES = [
  {
    id: "agua-tierra",
    icon: "🐟",
    title: { es: "Del agua a la tierra", en: "From water to land", fr: "De l'eau à la terre", it: "Dall'acqua alla terra" },
    intro: {
      es: "Cómo unos peces con aletas carnosas acabaron caminando: seis fichas del Silúrico al Carbonífero.",
      en: "How fish with fleshy fins ended up walking: six records from the Silurian to the Carboniferous.",
      fr: "Comment des poissons à nageoires charnues ont fini par marcher : six fiches du Silurien au Carbonifère.",
      it: "Come alcuni pesci dalle pinne carnose finirono per camminare: sei schede dal Siluriano al Carbonifero.",
    },
    stops: [
      [159, {
        es: "Uno de los peces óseos completos más antiguos, del Silúrico de China, con rasgos de los dos grandes linajes de peces óseos.",
        en: "One of the oldest complete bony fish, from the Silurian of China, with features of both great lineages of bony fish.",
        fr: "L'un des plus anciens poissons osseux complets, du Silurien de Chine, avec des traits des deux grandes lignées de poissons osseux.",
        it: "Uno dei pesci ossei completi più antichi, del Siluriano della Cina, con tratti di entrambe le grandi linee di pesci ossei.",
      }],
      [77, {
        es: "En sus aletas ya hay huesos que corresponden al húmero, el cúbito y el radio de nuestros brazos.",
        en: "Its fins already hold bones that match the humerus, ulna and radius of our arms.",
        fr: "Ses nageoires portent déjà des os qui correspondent à l'humérus, au cubitus et au radius de nos bras.",
        it: "Nelle sue pinne ci sono già ossa che corrispondono a omero, ulna e radio delle nostre braccia.",
      }],
      [31, {
        es: "Un mosaico entre pez y tetrápodo: cuello móvil, pulmones y aletas capaces de sostenerlo en aguas poco profundas.",
        en: "A mosaic of fish and tetrapod: a mobile neck, lungs and fins able to prop it up in shallow water.",
        fr: "Une mosaïque entre poisson et tétrapode : cou mobile, poumons et nageoires capables de le soutenir en eau peu profonde.",
        it: "Un mosaico tra pesce e tetrapode: collo mobile, polmoni e pinne capaci di sostenerlo in acque basse.",
      }],
      [161, {
        es: "Tenía patas con ocho dedos pero también branquias: las extremidades aparecieron en el agua, antes de salir a tierra.",
        en: "It had legs with eight digits but also gills: limbs appeared in the water, before the move onto land.",
        fr: "Il avait des pattes à huit doigts mais aussi des branchies : les membres sont apparus dans l'eau, avant la sortie sur la terre ferme.",
        it: "Aveva zampe con otto dita ma anche branchie: gli arti comparvero nell'acqua, prima dell'uscita sulla terraferma.",
      }],
      [32, {
        es: "Uno de los primeros tetrápodos capaces de moverse fuera del agua, aunque pasaba gran parte de su vida en ella.",
        en: "One of the first tetrapods able to move out of the water, though it spent much of its life in it.",
        fr: "L'un des premiers tétrapodes capables de se déplacer hors de l'eau, même s'il y passait une grande partie de sa vie.",
        it: "Uno dei primi tetrapodi capaci di muoversi fuori dall'acqua, anche se vi passava gran parte della vita.",
      }],
      [36, {
        es: "Uno de los primeros amniotas: sus huevos con membranas permitieron reproducirse lejos del agua.",
        en: "One of the first amniotes: its membrane-lined eggs made it possible to breed far from water.",
        fr: "L'un des premiers amniotes : ses œufs à membranes permettaient de se reproduire loin de l'eau.",
        it: "Uno dei primi amnioti: le sue uova con membrane permisero di riprodursi lontano dall'acqua.",
      }],
    ],
  },
  {
    id: "gigantes-mar",
    icon: "🌊",
    title: { es: "Gigantes del mar", en: "Giants of the sea", fr: "Géants des mers", it: "Giganti del mare" },
    intro: {
      es: "Los grandes depredadores marinos de cada época, del Devónico al Mioceno.",
      en: "The great marine predators of each age, from the Devonian to the Miocene.",
      fr: "Les grands prédateurs marins de chaque époque, du Dévonien au Miocène.",
      it: "I grandi predatori marini di ogni epoca, dal Devoniano al Miocene.",
    },
    stops: [
      [30, {
        es: "Un placodermo de unos 4 metros que cortaba a sus presas con placas óseas afiladas en lugar de dientes.",
        en: "A placoderm about 4 metres long that sliced its prey with sharp bony plates instead of teeth.",
        fr: "Un placoderme d'environ 4 mètres qui tranchait ses proies avec des plaques osseuses affûtées au lieu de dents.",
        it: "Un placoderma di circa 4 metri che tagliava le prede con placche ossee affilate al posto dei denti.",
      }],
      [124, {
        es: "Un ictiosaurio del Triásico de unos 15 metros, uno de los mayores reptiles marinos de su tiempo.",
        en: "A Triassic ichthyosaur about 15 metres long, one of the largest marine reptiles of its time.",
        fr: "Un ichtyosaure du Trias d'environ 15 mètres, l'un des plus grands reptiles marins de son temps.",
        it: "Un ittiosauro del Triassico di circa 15 metri, uno dei più grandi rettili marini del suo tempo.",
      }],
      [18, {
        es: "Un pliosaurio del Jurásico superior con un cráneo enorme y dientes robustos, superdepredador de su mar.",
        en: "A Late Jurassic pliosaur with a huge skull and stout teeth, the top predator of its sea.",
        fr: "Un pliosaure du Jurassique supérieur au crâne énorme et aux dents robustes, superprédateur de sa mer.",
        it: "Un pliosauro del Giurassico superiore con un cranio enorme e denti robusti, superpredatore del suo mare.",
      }],
      [92, {
        es: "Un lagarto marino del final del Cretácico, de unos 12 metros, del mismo grupo que los lagartos y las serpientes actuales.",
        en: "A marine lizard from the end of the Cretaceous, about 12 metres long, in the same group as today's lizards and snakes.",
        fr: "Un lézard marin de la fin du Crétacé, d'environ 12 mètres, du même groupe que les lézards et les serpents actuels.",
        it: "Una lucertola marina della fine del Cretaceo, di circa 12 metri, dello stesso gruppo di lucertole e serpenti attuali.",
      }],
      [50, {
        es: "El mayor tiburón conocido, de unos 14 a 24 metros según las estimaciones, que dejó sus mordiscos en huesos de ballena.",
        en: "The largest known shark, about 14 to 24 metres by estimate, which left its bite marks on whale bones.",
        fr: "Le plus grand requin connu, d'environ 14 à 24 mètres selon les estimations, qui a laissé ses morsures sur des os de baleine.",
        it: "Il più grande squalo conosciuto, di circa 14-24 metri secondo le stime, che lasciò i suoi morsi su ossa di balena.",
      }],
      [102, {
        es: "Un cachalote del Mioceno de Perú con dientes de más de 30 centímetros, que compartió los mares con el megalodón.",
        en: "A Miocene sperm whale from Peru with teeth over 30 centimetres long, which shared the seas with megalodon.",
        fr: "Un cachalot du Miocène du Pérou aux dents de plus de 30 centimètres, qui a partagé les mers avec le mégalodon.",
        it: "Un capodoglio del Miocene del Perù con denti di oltre 30 centimetri, che condivise i mari con il megalodonte.",
      }],
    ],
  },
  {
    id: "primeros-volar",
    icon: "🪽",
    title: { es: "Los primeros en volar", en: "The first to fly", fr: "Les premiers à voler", it: "I primi a volare" },
    intro: {
      es: "El vuelo apareció varias veces por separado: en los insectos, los pterosaurios, las aves y los murciélagos.",
      en: "Flight evolved several separate times: in insects, pterosaurs, birds and bats.",
      fr: "Le vol est apparu plusieurs fois séparément : chez les insectes, les ptérosaures, les oiseaux et les chauves-souris.",
      it: "Il volo comparve più volte in modo indipendente: negli insetti, negli pterosauri, negli uccelli e nei pipistrelli.",
    },
    stops: [
      [34, {
        es: "Un pariente de las libélulas del Carbonífero con unos 70 centímetros de envergadura: los insectos fueron los primeros animales voladores.",
        en: "A Carboniferous relative of dragonflies with a wingspan of about 70 centimetres: insects were the first flying animals.",
        fr: "Un parent des libellules du Carbonifère d'environ 70 centimètres d'envergure : les insectes furent les premiers animaux volants.",
        it: "Un parente delle libellule del Carbonifero con circa 70 centimetri di apertura alare: gli insetti furono i primi animali volanti.",
      }],
      [129, {
        es: "Uno de los pterosaurios más antiguos, del Triásico de Italia: los primeros vertebrados que volaron batiendo las alas.",
        en: "One of the oldest pterosaurs, from the Triassic of Italy: the first vertebrates to fly by flapping their wings.",
        fr: "L'un des plus anciens ptérosaures, du Trias d'Italie : les premiers vertébrés à voler en battant des ailes.",
        it: "Uno degli pterosauri più antichi, del Triassico d'Italia: i primi vertebrati a volare battendo le ali.",
      }],
      [132, {
        es: "Un pterosaurio del Jurásico con una cola larga acabada en paleta; en Solnhofen se conservan incluso sus membranas.",
        en: "A Jurassic pterosaur with a long tail ending in a vane; at Solnhofen even its membranes are preserved.",
        fr: "Un ptérosaure du Jurassique à longue queue terminée par une palette ; à Solnhofen, même ses membranes sont conservées.",
        it: "Uno pterosauro del Giurassico con una lunga coda terminata a paletta; a Solnhofen si conservano perfino le membrane.",
      }],
      [12, {
        es: "Con plumas, dientes y cola ósea, es uno de los primeros miembros del grupo de las aves.",
        en: "With feathers, teeth and a bony tail, it is one of the first members of the bird group.",
        fr: "Avec des plumes, des dents et une queue osseuse, c'est l'un des premiers membres du groupe des oiseaux.",
        it: "Con piume, denti e coda ossea, è uno dei primi membri del gruppo degli uccelli.",
      }],
      [153, {
        es: "Un pequeño dinosaurio con plumas de vuelo en brazos y piernas, que planeaba o volaba con cuatro alas.",
        en: "A small dinosaur with flight feathers on its arms and legs, which glided or flew on four wings.",
        fr: "Un petit dinosaure à plumes de vol sur les bras et les jambes, qui planait ou volait avec quatre ailes.",
        it: "Un piccolo dinosauro con penne remiganti su braccia e zampe, che planava o volava con quattro ali.",
      }],
      [144, {
        es: "Uno de los mayores animales voladores de la historia, con unos 10 a 11 metros de envergadura.",
        en: "One of the largest flying animals in history, with a wingspan of about 10 to 11 metres.",
        fr: "L'un des plus grands animaux volants de l'histoire, avec environ 10 à 11 mètres d'envergure.",
        it: "Uno dei più grandi animali volanti della storia, con circa 10-11 metri di apertura alare.",
      }],
      [180, {
        es: "Uno de los murciélagos más antiguos bien conservados, del Eoceno, que ya volaba como los actuales.",
        en: "One of the oldest well-preserved bats, from the Eocene, which already flew like living bats.",
        fr: "L'une des plus anciennes chauves-souris bien conservées, de l'Éocène, qui volait déjà comme les actuelles.",
        it: "Uno dei pipistrelli più antichi ben conservati, dell'Eocene, che volava già come quelli attuali.",
      }],
    ],
  },
  {
    id: "supervivientes",
    icon: "☄️",
    title: { es: "Supervivientes", en: "Survivors", fr: "Survivants", it: "Sopravvissuti" },
    intro: {
      es: "Linajes que atravesaron las grandes extinciones del Pérmico y del Cretácico, y lo que vino después.",
      en: "Lineages that came through the great Permian and Cretaceous extinctions, and what came after.",
      fr: "Des lignées qui ont traversé les grandes extinctions du Permien et du Crétacé, et ce qui est venu ensuite.",
      it: "Linee che attraversarono le grandi estinzioni del Permiano e del Cretaceo, e ciò che venne dopo.",
    },
    stops: [
      [41, {
        es: "Un dicinodonto que sobrevivió a la gran extinción del Pérmico y llegó a dominar la tierra al comienzo del Triásico.",
        en: "A dicynodont that survived the great Permian extinction and came to dominate the land at the start of the Triassic.",
        fr: "Un dicynodonte qui a survécu à la grande extinction du Permien et a dominé la terre ferme au début du Trias.",
        it: "Un dicinodonte che sopravvisse alla grande estinzione del Permiano e arrivò a dominare la terraferma all'inizio del Triassico.",
      }],
      [128, {
        es: "Un cinodonto del Triásico, del linaje que también salió del Pérmico y del que descienden los mamíferos.",
        en: "A Triassic cynodont, from the lineage that also came out of the Permian and from which mammals descend.",
        fr: "Un cynodonte du Trias, de la lignée qui a aussi franchi le Permien et dont descendent les mammifères.",
        it: "Un cinodonte del Triassico, della linea che superò anch'essa il Permiano e da cui discendono i mammiferi.",
      }],
      [93, {
        es: "Un coristodero que atravesó la extinción del final del Cretácico, la que acabó con los dinosaurios no avianos.",
        en: "A choristodere that came through the end-Cretaceous extinction, which wiped out the non-avian dinosaurs.",
        fr: "Un choristodère qui a traversé l'extinction de la fin du Crétacé, celle qui a fait disparaître les dinosaures non aviens.",
        it: "Un coristodero che attraversò l'estinzione della fine del Cretaceo, quella che spazzò via i dinosauri non aviani.",
      }],
      [174, {
        es: "Uno de los primeros parientes de los primates, que aparece justo después de la extinción del Cretácico.",
        en: "One of the earliest relatives of primates, which appears just after the Cretaceous extinction.",
        fr: "L'un des premiers parents des primates, qui apparaît juste après l'extinction du Crétacé.",
        it: "Uno dei primi parenti dei primati, che compare subito dopo l'estinzione del Cretaceo.",
      }],
      [23, {
        es: "Un ave gigante del Paleoceno y el Eoceno: las aves fueron los únicos dinosaurios que sobrevivieron.",
        en: "A giant bird of the Paleocene and Eocene: birds were the only dinosaurs that survived.",
        fr: "Un oiseau géant du Paléocène et de l'Éocène : les oiseaux furent les seuls dinosaures à survivre.",
        it: "Un uccello gigante del Paleocene e dell'Eocene: gli uccelli furono gli unici dinosauri a sopravvivere.",
      }],
      [15, {
        es: "El tiburón anguila, un linaje antiguo de tiburones que todavía vive en aguas profundas.",
        en: "The frilled shark, an ancient lineage of sharks that still lives in deep water.",
        fr: "Le requin-lézard, une lignée ancienne de requins qui vit encore en eaux profondes.",
        it: "Lo squalo dal collare, un'antica linea di squali che vive ancora in acque profonde.",
      }],
    ],
  },
  {
    id: "por-nosotros",
    icon: "🧭",
    title: { es: "Desaparecidos por nosotros", en: "Lost because of us", fr: "Disparus à cause de nous", it: "Scomparsi per causa nostra" },
    intro: {
      es: "Siete animales que se extinguieron en los últimos siglos por la caza, los animales introducidos o la pérdida de hábitat.",
      en: "Seven animals that died out in recent centuries through hunting, introduced animals or habitat loss.",
      fr: "Sept animaux disparus ces derniers siècles à cause de la chasse, des animaux introduits ou de la perte d'habitat.",
      it: "Sette animali estinti negli ultimi secoli per la caccia, gli animali introdotti o la perdita di habitat.",
    },
    stops: [
      [111, {
        es: "El ave más alta conocida; desapareció unos dos siglos después de la llegada de los maoríes a Nueva Zelanda.",
        en: "The tallest known bird; it vanished some two centuries after the Māori reached New Zealand.",
        fr: "L'oiseau le plus haut connu ; il a disparu environ deux siècles après l'arrivée des Maoris en Nouvelle-Zélande.",
        it: "L'uccello più alto conosciuto; scomparve circa due secoli dopo l'arrivo dei Maori in Nuova Zelanda.",
      }],
      [200, {
        es: "El antepasado salvaje de las vacas domésticas; la última hembra murió en un bosque de Polonia en 1627.",
        en: "The wild ancestor of domestic cattle; the last cow died in a Polish forest in 1627.",
        fr: "L'ancêtre sauvage des vaches domestiques ; la dernière femelle est morte dans une forêt de Pologne en 1627.",
        it: "L'antenato selvatico dei bovini domestici; l'ultima femmina morì in una foresta della Polonia nel 1627.",
      }],
      [63, {
        es: "Una paloma gigante de Mauricio: los cerdos, macacos y ratas que trajeron los barcos la condenaron en menos de un siglo.",
        en: "A giant pigeon from Mauritius: the pigs, macaques and rats brought by ships doomed it in less than a century.",
        fr: "Un pigeon géant de Maurice : les cochons, macaques et rats apportés par les navires l'ont condamné en moins d'un siècle.",
        it: "Un piccione gigante di Mauritius: maiali, macachi e ratti portati dalle navi lo condannarono in meno di un secolo.",
      }],
      [197, {
        es: "Descubierta por la ciencia en 1741 en el mar de Bering, los cazadores la exterminaron en solo 27 años.",
        en: "Discovered by science in 1741 in the Bering Sea, it was wiped out by hunters in just 27 years.",
        fr: "Découverte par la science en 1741 en mer de Béring, elle fut exterminée par les chasseurs en seulement 27 ans.",
        it: "Scoperta dalla scienza nel 1741 nel mare di Bering, fu sterminata dai cacciatori in appena 27 anni.",
      }],
      [62, {
        es: "El primer animal llamado pingüino; la última pareja conocida fue muerta en 1844 en un islote de Islandia.",
        en: "The first animal to be called a penguin; the last known pair was killed in 1844 on an islet off Iceland.",
        fr: "Le premier animal appelé pingouin ; le dernier couple connu fut tué en 1844 sur un îlot d'Islande.",
        it: "Il primo animale chiamato pinguino; l'ultima coppia conosciuta fu uccisa nel 1844 su un isolotto dell'Islanda.",
      }],
      [199, {
        es: "Quizá el ave más abundante del planeta, con miles de millones de ejemplares; la última, Martha, murió en 1914.",
        en: "Perhaps the most abundant bird on the planet, numbering in the billions; the last one, Martha, died in 1914.",
        fr: "Peut-être l'oiseau le plus abondant de la planète, avec des milliards d'individus ; la dernière, Martha, est morte en 1914.",
        it: "Forse l'uccello più abbondante del pianeta, con miliardi di esemplari; l'ultima, Martha, morì nel 1914.",
      }],
      [64, {
        es: "El mayor marsupial carnívoro moderno; el último ejemplar conocido murió en el zoo de Hobart en 1936.",
        en: "The largest modern carnivorous marsupial; the last known individual died at Hobart Zoo in 1936.",
        fr: "Le plus grand marsupial carnivore moderne ; le dernier individu connu est mort au zoo de Hobart en 1936.",
        it: "Il più grande marsupiale carnivoro moderno; l'ultimo esemplare conosciuto morì allo zoo di Hobart nel 1936.",
      }],
    ],
  },
];

export const getRoute = (id) => ROUTES.find((r) => r.id === id);
