// src/data/landscapes.js
// «Paisajes y plantas» (v0.13): cómo era la vegetación de cada período, del Ediacárico al Holoceno, en los
// 4 idiomas y con al menos una fuente publicada (DOI comprobado en Crossref). Lo muestran la página
// /paisajes y el apartado «Paisaje» de cada período (components/LandscapeSection.jsx). La clave es el nombre
// del período en timelineData.js. El texto solo afirma lo que dice su fuente o lo que es conocimiento común
// de manual (p. ej., que el carbón viene de aquellas selvas). Validado en scripts/validate-catalog.mjs.
// `photo` (opcional): un archivo de Wikimedia Commons con licencia libre, su autor y su licencia tal como
// los da Commons, y un pie que dice qué es (fósil, reconstrucción o un ejemplo actual parecido).

const S = (label, doi) => ({ label, url: `https://doi.org/${doi}` });

export const LANDSCAPES = {
  Ediacárico: {
    emoji: "🦠",
    title: { es: "Tapetes de microbios", en: "Microbial mats", fr: "Tapis microbiens", it: "Tappeti microbici" },
    text: {
      es: "Todavía no hay plantas en tierra firme. En los fondos marinos poco profundos, tapetes de bacterias y algas cubren la arena como una piel, y sobre ellos viven los organismos de Ediacara; al morir, esos tapetes los envolvían y ayudaban a que quedara su huella.",
      en: "There are still no plants on land. On shallow sea floors, mats of bacteria and algae cover the sand like a skin, and the Ediacaran organisms live on them; when they died, those mats wrapped around them and helped their imprint survive.",
      fr: "Il n'y a encore aucune plante sur la terre ferme. Sur les fonds marins peu profonds, des tapis de bactéries et d'algues recouvrent le sable comme une peau, et les organismes d'Ediacara vivent dessus ; à leur mort, ces tapis les enveloppaient et aidaient leur empreinte à se conserver.",
      it: "Sulla terraferma non ci sono ancora piante. Sui fondali marini poco profondi, tappeti di batteri e alghe coprono la sabbia come una pelle, e sopra vivono gli organismi di Ediacara; quando morivano, quei tappeti li avvolgevano e aiutavano a conservarne l'impronta.",
    },
    photo: {
      file: "Living stromatolites, Shark Bay, Western Australia.png",
      author: "Ed Landing & Markes E. Johnson",
      license: "CC BY 4.0",
      caption: {
        es: "Estromatolitos vivos en Shark Bay (Australia): comunidades de microbios parecidas a las que cubrían los fondos del Ediacárico.",
        en: "Living stromatolites in Shark Bay (Australia): microbial communities similar to those that covered Ediacaran sea floors.",
        fr: "Stromatolithes vivants à Shark Bay (Australie) : des communautés microbiennes semblables à celles qui couvraient les fonds de l'Édiacarien.",
        it: "Stromatoliti viventi a Shark Bay (Australia): comunità microbiche simili a quelle che coprivano i fondali dell'Ediacarano.",
      },
    },
    sources: [S("Gehling (1999), PALAIOS 14: Microbial mats in terminal Proterozoic siliciclastics; Ediacaran death masks", "10.2307/3515360")],
  },
  Cámbrico: {
    emoji: "🪨",
    title: { es: "Continentes desnudos", en: "Bare continents", fr: "Des continents nus", it: "Continenti spogli" },
    text: {
      es: "La tierra firme es roca y arena sin plantas, y toda la vida compleja está en el mar. Fuera del agua salada solo hay vida microscópica: en lagos y charcas ya vivían algas y otros microbios desde hacía cientos de millones de años.",
      en: "Dry land is bare rock and sand without plants, and all complex life is in the sea. Away from salt water there is only microscopic life: algae and other microbes had already been living in lakes and ponds for hundreds of millions of years.",
      fr: "La terre ferme n'est que roche et sable sans plantes, et toute la vie complexe se trouve dans la mer. Hors de l'eau salée, il n'y a que de la vie microscopique : des algues et d'autres microbes vivaient déjà dans les lacs et les mares depuis des centaines de millions d'années.",
      it: "La terraferma è roccia e sabbia senza piante, e tutta la vita complessa è nel mare. Fuori dall'acqua salata c'è solo vita microscopica: alghe e altri microbi vivevano già in laghi e pozze da centinaia di milioni di anni.",
    },
    sources: [S("Strother et al. (2011), Nature 473: Earth's earliest non-marine eukaryotes", "10.1038/nature09943")],
  },
  Ordovícico: {
    emoji: "🌱",
    title: { es: "Las primeras plantas terrestres", en: "The first land plants", fr: "Les premières plantes terrestres", it: "Le prime piante terrestri" },
    text: {
      es: "Llegan a tierra las primeras plantas: pequeñas, sin tubos para el agua y emparentadas con las hepáticas actuales. Solo se conocen por sus esporas, como las de Argentina, de hace unos 470 millones de años.",
      en: "The first plants reach land: small, without tubes to carry water and related to today's liverworts. They are known only from their spores, such as those from Argentina, about 470 million years old.",
      fr: "Les premières plantes arrivent sur la terre ferme : petites, sans vaisseaux pour l'eau et apparentées aux hépatiques actuelles. On ne les connaît que par leurs spores, comme celles d'Argentine, vieilles d'environ 470 millions d'années.",
      it: "Arrivano sulla terraferma le prime piante: piccole, senza vasi per l'acqua e imparentate con le epatiche attuali. Si conoscono solo dalle loro spore, come quelle dell'Argentina, di circa 470 milioni di anni fa.",
    },
    photo: {
      file: "Tetrade.jpg",
      author: "PhilSteem",
      license: "CC BY-SA 4.0",
      caption: {
        es: "Criptospora en tétrada (Tetrahedraletes medinensis): por esporas como esta se conocen las primeras plantas terrestres.",
        en: "A cryptospore tetrad (Tetrahedraletes medinensis): the first land plants are known from spores like this one.",
        fr: "Une cryptospore en tétrade (Tetrahedraletes medinensis) : c'est par des spores comme celle-ci qu'on connaît les premières plantes terrestres.",
        it: "Una criptospora in tetrade (Tetrahedraletes medinensis): le prime piante terrestri si conoscono da spore come questa.",
      },
    },
    sources: [S("Rubinstein et al. (2010), New Phytologist 188: Early Middle Ordovician evidence for land plants in Argentina", "10.1111/j.1469-8137.2010.03433.x")],
  },
  Silúrico: {
    emoji: "🌿",
    title: { es: "Tallos de pocos centímetros", en: "Stems a few centimetres tall", fr: "Des tiges de quelques centimètres", it: "Fusti di pochi centimetri" },
    text: {
      es: "Las plantas vasculares, con tubos para llevar el agua, se extienden por las orillas húmedas. Una de las más antiguas es Cooksonia: un tallo ramificado de pocos centímetros, sin hojas ni raíces, con las esporas en las puntas.",
      en: "Vascular plants, with tubes to carry water, spread along damp shores. One of the oldest is Cooksonia: a branching stem a few centimetres tall, with no leaves or roots, bearing its spores at the tips.",
      fr: "Les plantes vasculaires, munies de vaisseaux pour transporter l'eau, s'étendent sur les rives humides. L'une des plus anciennes est Cooksonia : une tige ramifiée de quelques centimètres, sans feuilles ni racines, portant ses spores à l'extrémité.",
      it: "Le piante vascolari, con vasi per trasportare l'acqua, si diffondono lungo le rive umide. Una delle più antiche è Cooksonia: un fusto ramificato di pochi centimetri, senza foglie né radici, con le spore sulle punte.",
    },
    photo: {
      file: "Erdgeschichte, Silur Landschaft, Aquarell.png",
      author: "Bassocantaro",
      license: "CC BY-SA 4.0",
      caption: {
        es: "Acuarela de un paisaje del Silúrico con sus plantas típicas.",
        en: "Watercolour of a Silurian landscape with its typical plants.",
        fr: "Aquarelle d'un paysage du Silurien avec ses plantes typiques.",
        it: "Acquerello di un paesaggio del Siluriano con le sue piante tipiche.",
      },
    },
    sources: [S("Edwards y Feehan (1980), Nature 287: Records of Cooksonia-type sporangia from late Wenlock strata in Ireland", "10.1038/287041a0")],
  },
  Devónico: {
    emoji: "🌳",
    title: { es: "Los primeros bosques", en: "The first forests", fr: "Les premières forêts", it: "Le prime foreste" },
    text: {
      es: "Las plantas crecen hacia arriba y nacen los primeros bosques. En Gilboa (Nueva York), hace unos 385 millones de años, había árboles de unos 8 metros parecidos a helechos arborescentes, y en la cercana Cairo, Archaeopteris ya tenía raíces profundas y ramificadas como las de los árboles actuales.",
      en: "Plants grow upwards and the first forests appear. At Gilboa (New York), about 385 million years ago, there were trees some 8 metres tall that looked like tree ferns, and at nearby Cairo, Archaeopteris already had deep, branching roots like those of modern trees.",
      fr: "Les plantes poussent vers le haut et les premières forêts apparaissent. À Gilboa (New York), il y a environ 385 millions d'années, il y avait des arbres d'environ 8 mètres ressemblant à des fougères arborescentes, et tout près, à Cairo, Archaeopteris avait déjà des racines profondes et ramifiées comme celles des arbres actuels.",
      it: "Le piante crescono verso l'alto e nascono le prime foreste. A Gilboa (New York), circa 385 milioni di anni fa, c'erano alberi di circa 8 metri simili a felci arboree, e nella vicina Cairo Archaeopteris aveva già radici profonde e ramificate come quelle degli alberi attuali.",
    },
    photo: {
      file: "Wattieza trunk.jpg",
      author: "Skye McDavid",
      license: "CC BY 4.0",
      caption: {
        es: "Tronco fósil de Wattieza (Eospermatopteris) del bosque de Gilboa, en el Museo del Estado de Nueva York.",
        en: "Fossil trunk of Wattieza (Eospermatopteris) from the Gilboa forest, at the New York State Museum.",
        fr: "Tronc fossile de Wattieza (Eospermatopteris) de la forêt de Gilboa, au New York State Museum.",
        it: "Tronco fossile di Wattieza (Eospermatopteris) della foresta di Gilboa, al New York State Museum.",
      },
    },
    sources: [
      S("Stein et al. (2007), Nature 446: Giant cladoxylopsid trees resolve the enigma of the Earth's earliest forest stumps at Gilboa", "10.1038/nature05705"),
      S("Stein et al. (2020), Current Biology 30: Mid-Devonian Archaeopteris roots signal revolutionary change in earliest fossil forests", "10.1016/j.cub.2019.11.067"),
    ],
  },
  Carbonífero: {
    emoji: "🪵",
    title: { es: "Las selvas del carbón", en: "The coal forests", fr: "Les forêts du charbon", it: "Le foreste del carbone" },
    text: {
      es: "Grandes pantanos tropicales cubiertos de licopodios gigantes como Lepidodendron, colas de caballo arborescentes, helechos y helechos con semilla. Sus restos enterrados son hoy buena parte del carbón. Hace unos 305 millones de años, un clima más seco las fragmentó en islas de selva.",
      en: "Vast tropical swamps covered in giant clubmosses such as Lepidodendron, tree-sized horsetails, ferns and seed ferns. Their buried remains make up much of today's coal. About 305 million years ago, a drier climate broke them up into islands of forest.",
      fr: "De vastes marécages tropicaux couverts de lycophytes géants comme Lepidodendron, de prêles arborescentes, de fougères et de fougères à graines. Leurs restes enfouis forment aujourd'hui une bonne partie du charbon. Il y a environ 305 millions d'années, un climat plus sec les a morcelées en îlots de forêt.",
      it: "Grandi paludi tropicali coperte di licopodi giganti come Lepidodendron, equiseti arborei, felci e felci con semi. I loro resti sepolti formano oggi buona parte del carbone. Circa 305 milioni di anni fa un clima più secco le frammentò in isole di foresta.",
    },
    photo: {
      file: "Diorama of a Pennsylanian forest floor - Lepidodendron tree trunk 2 (45556187732).jpg",
      author: "James St. John",
      license: "CC BY 2.0",
      caption: {
        es: "Diorama del suelo de una selva del Carbonífero, con un tronco de Lepidodendron.",
        en: "Diorama of a Carboniferous forest floor, with a Lepidodendron trunk.",
        fr: "Diorama du sol d'une forêt du Carbonifère, avec un tronc de Lepidodendron.",
        it: "Diorama del suolo di una foresta del Carbonifero, con un tronco di Lepidodendron.",
      },
    },
    sources: [S("Sahney, Benton y Falcon-Lang (2010), Geology 38: Rainforest collapse triggered Carboniferous tetrapod diversification in Euramerica", "10.1130/G31182.1")],
  },
  Pérmico: {
    emoji: "🌲",
    title: { es: "Bosques más secos", en: "Drier forests", fr: "Des forêts plus sèches", it: "Foreste più secche" },
    text: {
      es: "Pangea se vuelve más seca y, donde antes había pantanos, ganan terreno las coníferas y otras plantas con semilla, que soportan mejor la sequía. En el sur, en Gondwana, dominan los bosques de Glossopteris, árboles de hojas alargadas en forma de lengua.",
      en: "Pangaea grows drier and, where there had been swamps, conifers and other seed plants that cope better with drought gain ground. In the south, in Gondwana, forests of Glossopteris dominate: trees with long, tongue-shaped leaves.",
      fr: "La Pangée devient plus sèche et, là où il y avait des marécages, les conifères et d'autres plantes à graines, qui supportent mieux la sécheresse, gagnent du terrain. Au sud, au Gondwana, dominent les forêts de Glossopteris, des arbres aux longues feuilles en forme de langue.",
      it: "La Pangea diventa più secca e, dove prima c'erano paludi, guadagnano terreno le conifere e altre piante con semi, che sopportano meglio la siccità. A sud, nel Gondwana, dominano le foreste di Glossopteris, alberi dalle foglie allungate a forma di lingua.",
    },
    photo: {
      file: "Glossopteris fossil seed fern leaves in claystone (Illawarra Coal Measures, Upper Permian; Dunedoo area, New South Wales, Australia) (15448560516).jpg",
      author: "James St. John",
      license: "CC BY 2.0",
      caption: {
        es: "Hojas fósiles de Glossopteris del Pérmico de Australia (la imagen abarca 12,4 cm).",
        en: "Fossil Glossopteris leaves from the Permian of Australia (the image is 12.4 cm across).",
        fr: "Feuilles fossiles de Glossopteris du Permien d'Australie (l'image couvre 12,4 cm).",
        it: "Foglie fossili di Glossopteris del Permiano dell'Australia (l'immagine copre 12,4 cm).",
      },
    },
    sources: [
      S("DiMichele (2014), International Journal of Plant Sciences 175: Wetland-dryland vegetational dynamics in the Pennsylvanian ice age tropics", "10.1086/675235"),
      S("McLoughlin et al. (2021), The Palaeobotanist 70: Arthropod interactions with the Permian Glossopteris flora", "10.54991/jop.2021.11"),
    ],
  },
  Triásico: {
    emoji: "🍂",
    title: { es: "Bosques que tardan en volver", en: "Forests slow to return", fr: "Des forêts lentes à revenir", it: "Foreste lente a tornare" },
    text: {
      es: "Tras la gran extinción del final del Pérmico, los bosques tardan millones de años en recuperarse, y mientras tanto el paisaje es de plantas pequeñas, con licopodios como protagonistas. Después vuelven a extenderse las coníferas, junto a cícadas, ginkgos y helechos.",
      en: "After the great extinction at the end of the Permian, forests take millions of years to recover, and in the meantime the landscape is one of small plants, with clubmosses in the lead. Afterwards, conifers spread again, along with cycads, ginkgos and ferns.",
      fr: "Après la grande extinction de la fin du Permien, les forêts mettent des millions d'années à se rétablir ; entre-temps, le paysage est fait de petites plantes, avec les lycophytes en vedette. Ensuite, les conifères s'étendent à nouveau, avec les cycas, les ginkgos et les fougères.",
      it: "Dopo la grande estinzione della fine del Permiano, le foreste impiegano milioni di anni a riprendersi, e nel frattempo il paesaggio è fatto di piante piccole, con i licopodi come protagonisti. Poi tornano a diffondersi le conifere, insieme a cicadi, ginkgo e felci.",
    },
    photo: {
      file: "Pleuromeia restoration.png",
      author: "Cindy V. Looy, Johanna H. A. van Konijnenburg-van Cittert et al.",
      license: "CC BY 4.0",
      caption: {
        es: "Reconstrucción de Pleuromeia sternbergii, un licopodio del Triásico de Alemania.",
        en: "Reconstruction of Pleuromeia sternbergii, a clubmoss from the Triassic of Germany.",
        fr: "Reconstitution de Pleuromeia sternbergii, un lycophyte du Trias d'Allemagne.",
        it: "Ricostruzione di Pleuromeia sternbergii, un licopodio del Triassico della Germania.",
      },
    },
    sources: [S("Looy et al. (1999), PNAS 96: The delayed resurgence of equatorial forests after the Permian–Triassic ecologic crisis", "10.1073/pnas.96.24.13857")],
  },
  Jurásico: {
    emoji: "🌴",
    title: { es: "El mundo de las coníferas", en: "The world of conifers", fr: "Le monde des conifères", it: "Il mondo delle conifere" },
    text: {
      es: "Todavía no hay flores ni hierba. Dominan las coníferas, las cícadas, los ginkgos y los helechos, y la vegetación cambia sobre todo con la latitud y la humedad: más exuberante en las zonas húmedas y escasa en los interiores secos de los continentes.",
      en: "There are still no flowers or grass. Conifers, cycads, ginkgos and ferns dominate, and vegetation changes mainly with latitude and moisture: lusher in humid zones and sparse in the dry interiors of the continents.",
      fr: "Il n'y a encore ni fleurs ni herbe. Dominent les conifères, les cycas, les ginkgos et les fougères, et la végétation change surtout avec la latitude et l'humidité : plus luxuriante dans les zones humides et clairsemée dans les intérieurs secs des continents.",
      it: "Non ci sono ancora fiori né erba. Dominano conifere, cicadi, ginkgo e felci, e la vegetazione cambia soprattutto con la latitudine e l'umidità: più rigogliosa nelle zone umide e scarsa negli interni secchi dei continenti.",
    },
    photo: {
      file: "Araucaria mirabilis - La Matilde Formation - Houston Museum of Natural Science - DSC01874.jpg",
      author: "Daderot",
      license: "CC0",
      caption: {
        es: "Piña fósil de Araucaria mirabilis, una conífera de la formación La Matilde (Patagonia, Argentina).",
        en: "Fossil cone of Araucaria mirabilis, a conifer from the La Matilde Formation (Patagonia, Argentina).",
        fr: "Cône fossile d'Araucaria mirabilis, un conifère de la formation La Matilde (Patagonie, Argentine).",
        it: "Pigna fossile di Araucaria mirabilis, una conifera della formazione La Matilde (Patagonia, Argentina).",
      },
    },
    sources: [S("Rees, Ziegler y Valdes (1999), en Warm Climates in Earth History: Jurassic phytogeography and climates: new data and model comparisons", "10.1017/CBO9780511564512.011")],
  },
  Cretácico: {
    emoji: "🌸",
    title: { es: "Llegan las flores", en: "Flowers arrive", fr: "L'arrivée des fleurs", it: "Arrivano i fiori" },
    text: {
      es: "Aparecen las plantas con flor. Una de las más antiguas que se conocen es Archaefructus, de hace unos 125 millones de años en China: una planta acuática con semillas dentro de frutos, pero sin pétalos. Al final del período, las plantas con flor ya forman parte de muchos paisajes.",
      en: "Flowering plants appear. One of the oldest known is Archaefructus, from about 125 million years ago in China: an aquatic plant with seeds enclosed in fruits, but no petals. By the end of the period, flowering plants are part of many landscapes.",
      fr: "Les plantes à fleurs apparaissent. L'une des plus anciennes connues est Archaefructus, d'il y a environ 125 millions d'années en Chine : une plante aquatique aux graines enfermées dans des fruits, mais sans pétales. À la fin de la période, les plantes à fleurs font déjà partie de nombreux paysages.",
      it: "Compaiono le piante con fiori. Una delle più antiche conosciute è Archaefructus, di circa 125 milioni di anni fa in Cina: una pianta acquatica con i semi chiusi nei frutti, ma senza petali. Alla fine del periodo le piante con fiori fanno già parte di molti paesaggi.",
    },
    photo: {
      file: "Archaefructus BMNHC.jpg",
      author: "Jonathan Chen",
      license: "CC BY 4.0",
      caption: {
        es: "Fósil de Archaefructus en el Museo Nacional de Historia Natural de China.",
        en: "Archaefructus fossil at the National Natural History Museum of China.",
        fr: "Fossile d'Archaefructus au Muséum national d'histoire naturelle de Chine.",
        it: "Fossile di Archaefructus al Museo nazionale di storia naturale della Cina.",
      },
    },
    sources: [S("Sun et al. (2002), Science 296: Archaefructaceae, a new basal angiosperm family", "10.1126/science.1069439")],
  },
  Paleoceno: {
    emoji: "🌿",
    title: { es: "El pico de los helechos", en: "The fern spike", fr: "Le pic des fougères", it: "Il picco delle felci" },
    text: {
      es: "El impacto que acabó con los dinosaurios arrasó también la vegetación. Justo después, en Nueva Zelanda, casi todo el polen y las esporas que se conservan son de helechos: fueron los primeros en recolonizar el suelo. Durante el período vuelven los bosques de plantas con flor.",
      en: "The impact that wiped out the dinosaurs devastated vegetation too. Right afterwards, in New Zealand, almost all the preserved pollen and spores come from ferns: they were the first to recolonise the ground. During the period, forests of flowering plants return.",
      fr: "L'impact qui a mis fin aux dinosaures a aussi ravagé la végétation. Juste après, en Nouvelle-Zélande, presque tout le pollen et toutes les spores conservés viennent de fougères : elles ont été les premières à recoloniser le sol. Au cours de la période, les forêts de plantes à fleurs reviennent.",
      it: "L'impatto che pose fine ai dinosauri devastò anche la vegetazione. Subito dopo, in Nuova Zelanda, quasi tutto il polline e le spore conservati sono di felci: furono le prime a ricolonizzare il suolo. Durante il periodo tornano le foreste di piante con fiori.",
    },
    sources: [S("Vajda, Raine y Hollis (2001), Science 294: Indication of global deforestation at the Cretaceous-Tertiary boundary by New Zealand fern spike", "10.1126/science.1064706")],
  },
  Eoceno: {
    emoji: "☘️",
    title: { es: "Un Ártico verde", en: "A green Arctic", fr: "Un Arctique vert", it: "Un Artico verde" },
    text: {
      es: "Es la época más cálida en muchos millones de años y los bosques llegan muy cerca de los polos. Durante unos 800 000 años, hace unos 49 millones, el océano Ártico se cubrió de Azolla, un pequeño helecho de agua dulce que flotaba en su superficie.",
      en: "It is the warmest time in many millions of years, and forests reach very close to the poles. For some 800,000 years, about 49 million years ago, the Arctic Ocean was covered in Azolla, a small freshwater fern floating on its surface.",
      fr: "C'est l'époque la plus chaude depuis de nombreux millions d'années, et les forêts s'approchent des pôles. Pendant quelque 800 000 ans, il y a environ 49 millions d'années, l'océan Arctique s'est couvert d'Azolla, une petite fougère d'eau douce qui flottait à sa surface.",
      it: "È l'epoca più calda da molti milioni di anni e le foreste arrivano vicinissime ai poli. Per circa 800.000 anni, intorno a 49 milioni di anni fa, l'oceano Artico si coprì di Azolla, una piccola felce d'acqua dolce che galleggiava in superficie.",
    },
    photo: {
      file: "Azolla filiculoides - Flickr - Kevin Thiele.jpg",
      author: "Kevin Thiele",
      license: "CC BY 2.0",
      caption: {
        es: "Azolla actual: un pequeño helecho que flota en el agua dulce, pariente del que cubrió el Ártico.",
        en: "Living Azolla: a small fern floating on fresh water, a relative of the one that covered the Arctic.",
        fr: "Azolla actuelle : une petite fougère qui flotte sur l'eau douce, parente de celle qui a couvert l'Arctique.",
        it: "Azolla attuale: una piccola felce che galleggia sull'acqua dolce, parente di quella che coprì l'Artico.",
      },
    },
    sources: [S("Brinkhuis et al. (2006), Nature 441: Episodic fresh surface waters in the Eocene Arctic Ocean", "10.1038/nature04692")],
  },
  Oligoceno: {
    emoji: "🌾",
    title: { es: "Se abre el paisaje", en: "The landscape opens up", fr: "Le paysage s'ouvre", it: "Il paesaggio si apre" },
    text: {
      es: "El planeta se enfría y se vuelve más seco, y se forma el gran casquete de hielo de la Antártida. Los bosques se aclaran y, en algunas regiones, empiezan a extenderse paisajes abiertos con gramíneas, aunque las grandes praderas llegarán después.",
      en: "The planet cools and dries, and the great Antarctic ice sheet forms. Forests thin out and, in some regions, open landscapes with grasses begin to spread, although the great grasslands will come later.",
      fr: "La planète se refroidit et s'assèche, et la grande calotte glaciaire de l'Antarctique se forme. Les forêts s'éclaircissent et, dans certaines régions, des paysages ouverts avec des graminées commencent à s'étendre, même si les grandes prairies viendront plus tard.",
      it: "Il pianeta si raffredda e diventa più secco, e si forma la grande calotta di ghiaccio dell'Antartide. Le foreste si diradano e, in alcune regioni, iniziano a diffondersi paesaggi aperti con graminacee, anche se le grandi praterie arriveranno dopo.",
    },
    sources: [S("Strömberg (2011), Annual Review of Earth and Planetary Sciences 39: Evolution of grasses and grassland ecosystems", "10.1146/annurev-earth-040809-152402")],
  },
  Mioceno: {
    emoji: "🌾",
    title: { es: "La conquista de la hierba", en: "Grass takes over", fr: "La conquête de l'herbe", it: "La conquista dell'erba" },
    text: {
      es: "Las praderas se extienden por los continentes. Hace entre 8 y 6 millones de años, en las regiones cálidas pasan a dominar gramíneas de un tipo nuevo, las C4, que aprovechan mejor el agua con calor; el cambio se nota en los dientes de los herbívoros que las comían.",
      en: "Grasslands spread across the continents. Between 8 and 6 million years ago, in warm regions, a new kind of grass takes over, the C4 grasses, which make better use of water in the heat; the change shows up in the teeth of the herbivores that ate them.",
      fr: "Les prairies s'étendent sur les continents. Il y a entre 8 et 6 millions d'années, dans les régions chaudes, un nouveau type de graminées prend le dessus, les C4, qui utilisent mieux l'eau par la chaleur ; le changement se voit dans les dents des herbivores qui les mangeaient.",
      it: "Le praterie si diffondono sui continenti. Tra 8 e 6 milioni di anni fa, nelle regioni calde, prendono il sopravvento graminacee di un tipo nuovo, le C4, che sfruttano meglio l'acqua con il caldo; il cambiamento si vede nei denti degli erbivori che le mangiavano.",
    },
    sources: [S("Cerling et al. (1997), Nature 389: Global vegetation change through the Miocene/Pliocene boundary", "10.1038/38229")],
  },
  Plioceno: {
    emoji: "🌳",
    title: { es: "Bosques más al norte", en: "Forests further north", fr: "Des forêts plus au nord", it: "Foreste più a nord" },
    text: {
      es: "Un poco más cálido que hoy: los bosques llegaban más al norte que ahora, la tundra ocupaba mucho menos y había menos desiertos, con sabanas y bosques donde hoy está el Sahara.",
      en: "A little warmer than today: forests reached further north than now, tundra covered far less ground and there were fewer deserts, with savannas and woodland where the Sahara is today.",
      fr: "Un peu plus chaud qu'aujourd'hui : les forêts montaient plus au nord qu'à présent, la toundra occupait bien moins de place et il y avait moins de déserts, avec des savanes et des forêts là où se trouve aujourd'hui le Sahara.",
      it: "Un po' più caldo di oggi: le foreste arrivavano più a nord di adesso, la tundra occupava molto meno spazio e c'erano meno deserti, con savane e boschi dove oggi c'è il Sahara.",
    },
    photo: {
      file: "European Pliocene landscape.jpg",
      author: "Márton Zsoldos",
      license: "CC BY 4.0",
      caption: {
        es: "Reconstrucción de un paisaje del Plioceno en Europa central.",
        en: "Reconstruction of a Pliocene landscape in central Europe.",
        fr: "Reconstitution d'un paysage du Pliocène en Europe centrale.",
        it: "Ricostruzione di un paesaggio del Pliocene nell'Europa centrale.",
      },
    },
    sources: [S("Salzmann et al. (2008), Global Ecology and Biogeography 17: A new global biome reconstruction and data-model comparison for the Middle Pliocene", "10.1111/j.1466-8238.2008.00381.x")],
  },
  Pleistoceno: {
    emoji: "❄️",
    title: { es: "La estepa del mamut", en: "The mammoth steppe", fr: "La steppe à mammouths", it: "La steppa dei mammut" },
    text: {
      es: "En las glaciaciones, gran parte del norte de Eurasia y de América es una estepa fría y seca de hierbas y flores, la «estepa del mamut», el paisaje más extenso de la Tierra en aquella época, que alimentaba a mamuts, bisontes y caballos.",
      en: "During the ice ages, much of northern Eurasia and America is a cold, dry steppe of grasses and flowers, the \"mammoth steppe\", the most extensive landscape on Earth at the time, which fed mammoths, bison and horses.",
      fr: "Pendant les glaciations, une grande partie du nord de l'Eurasie et de l'Amérique est une steppe froide et sèche d'herbes et de fleurs, la « steppe à mammouths », le paysage le plus étendu de la Terre à cette époque, qui nourrissait mammouths, bisons et chevaux.",
      it: "Durante le glaciazioni, gran parte del nord dell'Eurasia e dell'America è una steppa fredda e secca di erbe e fiori, la «steppa dei mammut», il paesaggio più esteso della Terra in quell'epoca, che nutriva mammut, bisonti e cavalli.",
    },
    photo: {
      file: "Ice age fauna of northern Spain - Mauricio Antón.jpg",
      author: "Mauricio Antón",
      license: "CC BY 2.5",
      caption: {
        es: "Paisaje del final del Pleistoceno en el norte de España, con mamuts lanudos, caballos y leones de las cavernas.",
        en: "Late Pleistocene landscape in northern Spain, with woolly mammoths, horses and cave lions.",
        fr: "Paysage de la fin du Pléistocène dans le nord de l'Espagne, avec des mammouths laineux, des chevaux et des lions des cavernes.",
        it: "Paesaggio della fine del Pleistocene nel nord della Spagna, con mammut lanosi, cavalli e leoni delle caverne.",
      },
    },
    sources: [S("Zimov et al. (2012), Quaternary Science Reviews 57: Mammoth steppe: a high-productivity phenomenon", "10.1016/j.quascirev.2012.10.005")],
  },
  Holoceno: {
    emoji: "🌾",
    title: { es: "Bosques, campos y ciudades", en: "Forests, fields and cities", fr: "Forêts, champs et villes", it: "Foreste, campi e città" },
    text: {
      es: "Al terminar la última glaciación, los bosques vuelven al norte y la estepa del mamut desaparece. El ser humano empieza pronto a cambiar la vegetación: hace ya 12 000 años, casi tres cuartas partes de la tierra firme estaban habitadas y transformadas por personas.",
      en: "When the last ice age ends, forests return to the north and the mammoth steppe disappears. Humans soon begin to change vegetation: as early as 12,000 years ago, nearly three quarters of the land was inhabited and shaped by people.",
      fr: "À la fin de la dernière glaciation, les forêts reviennent au nord et la steppe à mammouths disparaît. L'être humain commence vite à modifier la végétation : il y a déjà 12 000 ans, près des trois quarts des terres émergées étaient habités et transformés par des humains.",
      it: "Alla fine dell'ultima glaciazione le foreste tornano a nord e la steppa dei mammut scompare. L'essere umano comincia presto a cambiare la vegetazione: già 12.000 anni fa quasi tre quarti delle terre emerse erano abitati e trasformati dalle persone.",
    },
    sources: [S("Ellis et al. (2021), PNAS 118: People have shaped most of terrestrial nature for at least 12,000 years", "10.1073/pnas.2023483118")],
  },
};
