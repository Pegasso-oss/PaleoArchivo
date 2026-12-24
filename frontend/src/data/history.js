// src/data/history.js
// Historia de la paleontología (/historia, v0.14): hitos en orden, con su fuente y las fichas que
// describieron. `fichas` son nombres de ficha (el validador comprueba que existan); `extincion`, el id
// de un dossier de extinciones. Las fechas y los nombres coinciden con la sección «descubrimiento» de
// esas fichas.
const W = (page) => ({ titulo: `Wikipedia (en): ${page.replace(/_/g, " ")}`, url: `https://en.wikipedia.org/wiki/${page}` });

export const HISTORY = [
  {
    year: "1764", fichas: ["MOSASAURUS"], source: W("Mosasaurus"),
    title: { es: "El gran animal de Maastricht", en: "The great animal of Maastricht", fr: "Le grand animal de Maastricht", it: "Il grande animale di Maastricht" },
    text: {
      es: "En una cantera de creta junto a Maastricht aparece el primer cráneo de mosasaurio. Décadas después, Georges Cuvier lo identifica como un reptil marino extinto: uno de los primeros animales que la ciencia reconoce como desaparecido.",
      en: "In a chalk quarry near Maastricht the first mosasaur skull turns up. Decades later Georges Cuvier identifies it as an extinct marine reptile: one of the first animals science recognises as gone.",
      fr: "Dans une carrière de craie près de Maastricht apparaît le premier crâne de mosasaure. Des décennies plus tard, Georges Cuvier l'identifie comme un reptile marin éteint : l'un des premiers animaux que la science reconnaît comme disparu.",
      it: "In una cava di gesso vicino a Maastricht compare il primo cranio di mosasauro. Decenni dopo Georges Cuvier lo identifica come un rettile marino estinto: uno dei primi animali che la scienza riconosce come scomparso.",
    },
  },
  {
    year: "1796", fichas: ["MAMMUTHUS", "MEGATHERIUM"], source: W("Georges_Cuvier"),
    title: { es: "Cuvier demuestra que las especies se extinguen", en: "Cuvier shows that species go extinct", fr: "Cuvier montre que les espèces s'éteignent", it: "Cuvier dimostra che le specie si estinguono" },
    text: {
      es: "Georges Cuvier compara los mamuts con los elefantes vivos y demuestra que son especies distintas que ya no existen. Ese mismo año nombra el Megatherium, el perezoso gigante cuyo esqueleto se había montado en Madrid.",
      en: "Georges Cuvier compares mammoths with living elephants and shows they are distinct species that no longer exist. That same year he names Megatherium, the giant sloth whose skeleton had been mounted in Madrid.",
      fr: "Georges Cuvier compare les mammouths aux éléphants actuels et montre que ce sont des espèces distinctes qui n'existent plus. La même année, il nomme le Megatherium, le paresseux géant dont le squelette avait été monté à Madrid.",
      it: "Georges Cuvier confronta i mammut con gli elefanti viventi e dimostra che sono specie distinte che non esistono più. Lo stesso anno nomina il Megatherium, il bradipo gigante il cui scheletro era stato montato a Madrid.",
    },
  },
  {
    year: "1811", fichas: [], source: W("Mary_Anning"),
    title: { es: "Mary Anning y los reptiles marinos de Lyme Regis", en: "Mary Anning and the sea reptiles of Lyme Regis", fr: "Mary Anning et les reptiles marins de Lyme Regis", it: "Mary Anning e i rettili marini di Lyme Regis" },
    text: {
      es: "Con unos doce años, Mary Anning y su hermano Joseph sacan de los acantilados de Lyme Regis el primer esqueleto de ictiosaurio bien identificado, y en 1823 ella encuentra el primer plesiosaurio completo. Como mujer no pudo entrar en la Sociedad Geológica, y otros se llevaron el mérito de muchos de sus hallazgos.",
      en: "At about twelve, Mary Anning and her brother Joseph dig the first correctly identified ichthyosaur skeleton out of the cliffs of Lyme Regis, and in 1823 she finds the first complete plesiosaur. As a woman she could not join the Geological Society, and others took credit for many of her finds.",
      fr: "Vers douze ans, Mary Anning et son frère Joseph tirent des falaises de Lyme Regis le premier squelette d'ichtyosaure correctement identifié, et en 1823 elle trouve le premier plésiosaure complet. En tant que femme, elle ne put entrer à la Société géologique, et d'autres s'attribuèrent beaucoup de ses découvertes.",
      it: "A circa dodici anni Mary Anning e suo fratello Joseph estraggono dalle scogliere di Lyme Regis il primo scheletro di ittiosauro identificato correttamente, e nel 1823 lei trova il primo plesiosauro completo. Da donna non poté entrare nella Società geologica, e altri si presero il merito di molte sue scoperte.",
    },
  },
  {
    year: "1824", fichas: ["MEGALOSAURUS", "IGUANODON"], source: W("Megalosaurus"),
    title: { es: "Los primeros dinosaurios con nombre", en: "The first named dinosaurs", fr: "Les premiers dinosaures nommés", it: "I primi dinosauri con un nome" },
    text: {
      es: "William Buckland nombra Megalosaurus en 1824 y Gideon Mantell, Iguanodon en 1825, a partir de dientes y huesos sueltos. Todavía no existía la palabra dinosaurio: los imaginaban como lagartos gigantes.",
      en: "William Buckland names Megalosaurus in 1824 and Gideon Mantell names Iguanodon in 1825, from teeth and loose bones. The word dinosaur did not exist yet: they were pictured as giant lizards.",
      fr: "William Buckland nomme Megalosaurus en 1824 et Gideon Mantell, Iguanodon en 1825, à partir de dents et d'os isolés. Le mot dinosaure n'existait pas encore : on les imaginait comme des lézards géants.",
      it: "William Buckland nomina Megalosaurus nel 1824 e Gideon Mantell Iguanodon nel 1825, a partire da denti e ossa sparse. La parola dinosauro non esisteva ancora: li immaginavano come lucertole giganti.",
    },
  },
  {
    year: "1842", fichas: ["MEGALOSAURUS", "IGUANODON"], source: W("Richard_Owen"),
    title: { es: "Owen inventa la palabra dinosaurio", en: "Owen coins the word dinosaur", fr: "Owen invente le mot dinosaure", it: "Owen inventa la parola dinosauro" },
    text: {
      es: "Richard Owen agrupa Megalosaurus, Iguanodon y Hylaeosaurus en un grupo nuevo, Dinosauria: lagartos terribles. Diez años después, las esculturas del Crystal Palace los mostrarían al público como enormes cuadrúpedos.",
      en: "Richard Owen groups Megalosaurus, Iguanodon and Hylaeosaurus into a new group, Dinosauria: terrible lizards. Ten years later the Crystal Palace sculptures would show them to the public as huge quadrupeds.",
      fr: "Richard Owen réunit Megalosaurus, Iguanodon et Hylaeosaurus dans un nouveau groupe, Dinosauria : les lézards terribles. Dix ans plus tard, les sculptures du Crystal Palace les montreraient au public comme d'énormes quadrupèdes.",
      it: "Richard Owen riunisce Megalosaurus, Iguanodon e Hylaeosaurus in un nuovo gruppo, Dinosauria: lucertole terribili. Dieci anni dopo le sculture del Crystal Palace li mostreranno al pubblico come enormi quadrupedi.",
    },
  },
  {
    year: "1856", fichas: ["HOMO NEANDERTHALENSIS"], source: W("Neanderthal_1"),
    title: { es: "El hombre del valle del Neander", en: "The man from the Neander valley", fr: "L'homme de la vallée de Neander", it: "L'uomo della valle di Neander" },
    text: {
      es: "En una cueva del valle del Neander, en Alemania, aparecen los huesos de Neandertal 1. Es el primer fósil humano reconocido como de una especie distinta a la nuestra, aunque otros más antiguos habían pasado desapercibidos.",
      en: "In a cave in the Neander valley, in Germany, the bones of Neanderthal 1 come to light. It is the first human fossil recognised as belonging to a species different from ours, although older ones had gone unnoticed.",
      fr: "Dans une grotte de la vallée de Neander, en Allemagne, apparaissent les os de Néandertal 1. C'est le premier fossile humain reconnu comme appartenant à une espèce différente de la nôtre, même si d'autres plus anciens étaient passés inaperçus.",
      it: "In una grotta della valle di Neander, in Germania, compaiono le ossa di Neanderthal 1. È il primo fossile umano riconosciuto come appartenente a una specie diversa dalla nostra, anche se altri più antichi erano passati inosservati.",
    },
  },
  {
    year: "1861", fichas: ["ARCHAEOPTERYX"], source: W("Archaeopteryx"),
    title: { es: "Archaeopteryx, dos años después de Darwin", en: "Archaeopteryx, two years after Darwin", fr: "Archaeopteryx, deux ans après Darwin", it: "Archaeopteryx, due anni dopo Darwin" },
    text: {
      es: "En las calizas de Solnhofen aparece un animal con plumas, alas y dientes, a medio camino entre reptil y ave. Llega solo dos años después de El origen de las especies y se convierte en una de sus mejores pruebas.",
      en: "In the Solnhofen limestones an animal with feathers, wings and teeth turns up, halfway between reptile and bird. It arrives just two years after On the Origin of Species and becomes one of its best pieces of evidence.",
      fr: "Dans les calcaires de Solnhofen apparaît un animal à plumes, ailes et dents, à mi-chemin entre reptile et oiseau. Il arrive deux ans seulement après L'Origine des espèces et en devient l'une des meilleures preuves.",
      it: "Nei calcari di Solnhofen compare un animale con piume, ali e denti, a metà strada tra rettile e uccello. Arriva solo due anni dopo L'origine delle specie e ne diventa una delle prove migliori.",
    },
  },
  {
    year: "1877", fichas: ["ESTEGOSAURUS", "ALLOSAURUS", "DIPLODOCUS", "BRONTOSAURUS", "TRICERATOPS"], source: W("Bone_Wars"),
    title: { es: "La guerra de los huesos", en: "The Bone Wars", fr: "La guerre des os", it: "La guerra delle ossa" },
    text: {
      es: "Othniel Marsh y Edward Drinker Cope compiten durante quince años, entre espionaje y sobornos, por los yacimientos del oeste de Estados Unidos. Su rivalidad saca a la luz decenas de dinosaurios; solo Marsh nombra Stegosaurus, Allosaurus, Diplodocus, Brontosaurus y Triceratops.",
      en: "Othniel Marsh and Edward Drinker Cope compete for fifteen years, through spying and bribery, over the fossil sites of the American West. Their rivalry brings dozens of dinosaurs to light; Marsh alone names Stegosaurus, Allosaurus, Diplodocus, Brontosaurus and Triceratops.",
      fr: "Othniel Marsh et Edward Drinker Cope s'affrontent pendant quinze ans, entre espionnage et pots-de-vin, pour les gisements de l'Ouest américain. Leur rivalité met au jour des dizaines de dinosaures ; Marsh nomme à lui seul Stegosaurus, Allosaurus, Diplodocus, Brontosaurus et Triceratops.",
      it: "Othniel Marsh ed Edward Drinker Cope si contendono per quindici anni, tra spionaggio e tangenti, i giacimenti dell'Ovest americano. La loro rivalità porta alla luce decine di dinosauri; il solo Marsh nomina Stegosaurus, Allosaurus, Diplodocus, Brontosaurus e Triceratops.",
    },
  },
  {
    year: "1905", fichas: ["TYRANNOSAURUS"], source: W("Tyrannosaurus"),
    title: { es: "Nace el rey lagarto tirano", en: "The tyrant lizard king is born", fr: "Naissance du roi lézard tyran", it: "Nasce il re lucertola tiranno" },
    text: {
      es: "Henry Fairfield Osborn nombra Tyrannosaurus rex a partir de los esqueletos que Barnum Brown había encontrado en Hell Creek. Se convertiría en el dinosaurio más famoso del mundo.",
      en: "Henry Fairfield Osborn names Tyrannosaurus rex from the skeletons Barnum Brown had found at Hell Creek. It would become the most famous dinosaur in the world.",
      fr: "Henry Fairfield Osborn nomme Tyrannosaurus rex à partir des squelettes que Barnum Brown avait trouvés à Hell Creek. Il deviendrait le dinosaure le plus célèbre du monde.",
      it: "Henry Fairfield Osborn nomina Tyrannosaurus rex a partire dagli scheletri che Barnum Brown aveva trovato a Hell Creek. Diventerà il dinosauro più famoso del mondo.",
    },
  },
  {
    year: "1909", fichas: ["MARRELLA", "OPABINIA", "ANOMALOCARIS", "HALLUCIGENIA"], source: W("Burgess_Shale"),
    title: { es: "Walcott encuentra Burgess", en: "Walcott finds the Burgess Shale", fr: "Walcott découvre Burgess", it: "Walcott trova Burgess" },
    text: {
      es: "En las Rocosas canadienses, Charles Walcott descubre la lutita de Burgess, con animales del Cámbrico de cuerpo blando conservados con detalle. Décadas después, Harry Whittington y Simon Conway Morris revisarían sus fósiles y revelarían criaturas sin parientes claros.",
      en: "In the Canadian Rockies, Charles Walcott discovers the Burgess Shale, with soft-bodied Cambrian animals preserved in detail. Decades later, Harry Whittington and Simon Conway Morris would revisit his fossils and reveal creatures with no clear relatives.",
      fr: "Dans les Rocheuses canadiennes, Charles Walcott découvre les schistes de Burgess, avec des animaux cambriens à corps mou conservés en détail. Des décennies plus tard, Harry Whittington et Simon Conway Morris réexamineraient ses fossiles et révéleraient des créatures sans parents évidents.",
      it: "Nelle Montagne Rocciose canadesi Charles Walcott scopre le argilliti di Burgess, con animali cambriani dal corpo molle conservati nei dettagli. Decenni dopo Harry Whittington e Simon Conway Morris riesamineranno i suoi fossili e riveleranno creature senza parenti evidenti.",
    },
  },
  {
    year: "1944", fichas: ["SPINOSAURUS"], source: W("Spinosaurus"),
    title: { es: "Un bombardeo destruye Spinosaurus", en: "A bombing raid destroys Spinosaurus", fr: "Un bombardement détruit Spinosaurus", it: "Un bombardamento distrugge Spinosaurus" },
    text: {
      es: "Los fósiles con los que Ernst Stromer había nombrado Spinosaurus en 1915 desaparecen en un bombardeo sobre Múnich. Durante setenta años solo quedaron sus dibujos, hasta que nuevos restos de Marruecos permitieron volver a estudiarlo.",
      en: "The fossils from which Ernst Stromer had named Spinosaurus in 1915 are lost in a bombing raid on Munich. For seventy years only his drawings remained, until new remains from Morocco made it possible to study it again.",
      fr: "Les fossiles à partir desquels Ernst Stromer avait nommé Spinosaurus en 1915 disparaissent lors d'un bombardement sur Munich. Pendant soixante-dix ans, il ne resta que ses dessins, jusqu'à ce que de nouveaux restes du Maroc permettent de l'étudier à nouveau.",
      it: "I fossili con cui Ernst Stromer aveva nominato Spinosaurus nel 1915 vanno perduti in un bombardamento su Monaco. Per settant'anni restarono solo i suoi disegni, finché nuovi resti dal Marocco permisero di studiarlo di nuovo.",
    },
  },
  {
    year: "1946", fichas: ["DICKINSONIA", "SPRIGGINA", "CHARNIA"], source: W("Ediacaran_biota"),
    title: { es: "La vida antes del Cámbrico", en: "Life before the Cambrian", fr: "La vie avant le Cambrien", it: "La vita prima del Cambriano" },
    text: {
      es: "Reg Sprigg encuentra fósiles de cuerpo blando en las colinas de Ediacara, en Australia, y en 1957 un escolar, Roger Mason, halla Charnia en Inglaterra en rocas claramente más antiguas que el Cámbrico. Así se acepta que hubo animales complejos antes de la explosión cámbrica.",
      en: "Reg Sprigg finds soft-bodied fossils in the Ediacara Hills, in Australia, and in 1957 a schoolboy, Roger Mason, finds Charnia in England in rocks clearly older than the Cambrian. So it becomes accepted that complex animals existed before the Cambrian explosion.",
      fr: "Reg Sprigg trouve des fossiles à corps mou dans les collines d'Ediacara, en Australie, et en 1957 un écolier, Roger Mason, découvre Charnia en Angleterre dans des roches nettement plus anciennes que le Cambrien. On admet alors que des animaux complexes existaient avant l'explosion cambrienne.",
      it: "Reg Sprigg trova fossili dal corpo molle sulle colline di Ediacara, in Australia, e nel 1957 uno scolaro, Roger Mason, scopre Charnia in Inghilterra in rocce chiaramente più antiche del Cambriano. Così si accetta che esistessero animali complessi prima dell'esplosione cambriana.",
    },
  },
  {
    year: "1969", fichas: ["DEINONYCHUS", "VELOCIRAPTOR"], source: W("Dinosaur_renaissance"),
    title: { es: "El renacimiento de los dinosaurios", en: "The dinosaur renaissance", fr: "La renaissance des dinosaures", it: "Il rinascimento dei dinosauri" },
    text: {
      es: "John Ostrom describe Deinonychus, un depredador ágil con una garra en forma de hoz, muy lejos del dinosaurio lento y torpe de la época. Su trabajo devuelve la idea de que las aves descienden de los dinosaurios.",
      en: "John Ostrom describes Deinonychus, an agile predator with a sickle-shaped claw, far from the slow, clumsy dinosaur of the time. His work revives the idea that birds descend from dinosaurs.",
      fr: "John Ostrom décrit Deinonychus, un prédateur agile à la griffe en forme de faucille, très loin du dinosaure lent et maladroit de l'époque. Ses travaux relancent l'idée que les oiseaux descendent des dinosaures.",
      it: "John Ostrom descrive Deinonychus, un predatore agile con un artiglio a falce, molto lontano dal dinosauro lento e goffo dell'epoca. Il suo lavoro rilancia l'idea che gli uccelli discendano dai dinosauri.",
    },
  },
  {
    year: "1980", fichas: [], extincion: "k-pg", source: W("Alvarez_hypothesis"),
    title: { es: "Un asteroide acabó con los dinosaurios", en: "An asteroid ended the dinosaurs", fr: "Un astéroïde a mis fin aux dinosaures", it: "Un asteroide pose fine ai dinosauri" },
    text: {
      es: "Luis y Walter Álvarez encuentran demasiado iridio en la capa que marca el final del Cretácico y proponen el impacto de un asteroide. En 1991 se identifica el cráter: Chicxulub, en la península de Yucatán.",
      en: "Luis and Walter Alvarez find too much iridium in the layer that marks the end of the Cretaceous and propose an asteroid impact. In 1991 the crater is identified: Chicxulub, on the Yucatán peninsula.",
      fr: "Luis et Walter Alvarez trouvent trop d'iridium dans la couche qui marque la fin du Crétacé et proposent l'impact d'un astéroïde. En 1991, le cratère est identifié : Chicxulub, dans la péninsule du Yucatán.",
      it: "Luis e Walter Alvarez trovano troppo iridio nello strato che segna la fine del Cretaceo e propongono l'impatto di un asteroide. Nel 1991 si identifica il cratere: Chicxulub, nella penisola dello Yucatán.",
    },
  },
  {
    year: "1996", fichas: [], source: W("Sinosauropteryx"),
    title: { es: "Un dinosaurio con plumas", en: "A feathered dinosaur", fr: "Un dinosaure à plumes", it: "Un dinosauro con le piume" },
    text: {
      es: "Ji Qiang y Ji Shu'an describen Sinosauropteryx, hallado en Liaoning, en China: el primer dinosaurio no aviano con restos de plumas. Le siguieron muchos más, y hoy se sabe que las plumas eran comunes entre los terópodos.",
      en: "Ji Qiang and Ji Shu'an describe Sinosauropteryx, found in Liaoning, China: the first non-avian dinosaur with traces of feathers. Many more followed, and today we know feathers were common among theropods.",
      fr: "Ji Qiang et Ji Shu'an décrivent Sinosauropteryx, trouvé au Liaoning, en Chine : le premier dinosaure non aviaire avec des traces de plumes. Beaucoup d'autres ont suivi, et l'on sait aujourd'hui que les plumes étaient courantes chez les théropodes.",
      it: "Ji Qiang e Ji Shu'an descrivono Sinosauropteryx, trovato nel Liaoning, in Cina: il primo dinosauro non aviano con tracce di piume. Ne seguirono molti altri, e oggi sappiamo che le piume erano comuni tra i teropodi.",
    },
  },
  {
    year: "2004", fichas: ["TIKTAALIK"], source: W("Tiktaalik"),
    title: { es: "Buscar un fósil antes de encontrarlo", en: "Looking for a fossil before finding it", fr: "Chercher un fossile avant de le trouver", it: "Cercare un fossile prima di trovarlo" },
    text: {
      es: "Neil Shubin y su equipo buscan a propósito rocas de la edad y el ambiente en que debía vivir un pez a medio camino hacia la tierra firme, y en el Ártico canadiense encuentran Tiktaalik. Fue una predicción cumplida de la evolución.",
      en: "Neil Shubin and his team deliberately look for rocks of the age and environment where a fish halfway to dry land should have lived, and in the Canadian Arctic they find Tiktaalik. It was a fulfilled prediction of evolution.",
      fr: "Neil Shubin et son équipe cherchent délibérément des roches de l'âge et du milieu où devait vivre un poisson à mi-chemin vers la terre ferme, et dans l'Arctique canadien ils trouvent Tiktaalik. Ce fut une prédiction de l'évolution vérifiée.",
      it: "Neil Shubin e il suo gruppo cercano di proposito rocce dell'età e dell'ambiente in cui doveva vivere un pesce a metà strada verso la terraferma, e nell'Artico canadese trovano Tiktaalik. Fu una previsione dell'evoluzione confermata.",
    },
  },
];
