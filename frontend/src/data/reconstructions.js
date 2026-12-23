// src/data/reconstructions.js
// "Cómo ha cambiado su imagen": reconstrucciones de un animal a lo largo del tiempo, de las primeras
// (casi siempre equivocadas) a la actual. Ilustraciones de Wikimedia Commons, las antiguas de dominio
// público, con los datos de los pies de foto de la Wikipedia en inglés de cada animal.
// `label` es el año o la fecha aproximada; null en la última, la imagen de hoy.
export const RECONSTRUCTIONS = [
  {
    id: 138, // IGUANODON
    steps: [
      { label: "c. 1834", file: "Mantell's_Iguanodon_restoration.jpg", text: {
        es: "Gideon Mantell lo reconstruyó a partir de huesos sueltos y puso la púa del pulgar en la nariz, como un cuerno.",
        en: "Gideon Mantell reconstructed it from scattered bones and put the thumb spike on its nose, like a horn.",
        fr: "Gideon Mantell le reconstitua à partir d'os isolés et plaça l'épine du pouce sur le nez, comme une corne.",
        it: "Gideon Mantell lo ricostruì da ossa sparse e mise lo sperone del pollice sul naso, come un corno." } },
      { label: "1854", file: "Mantellodon_in_Crystal_Palace_Park.jpg", text: {
        es: "En las esculturas de Crystal Palace (Londres) es un enorme cuadrúpedo, todavía con el cuerno en la nariz.",
        en: "In the Crystal Palace sculptures (London) it is a huge quadruped, still with the horn on its nose.",
        fr: "Dans les sculptures de Crystal Palace (Londres), c'est un énorme quadrupède, toujours avec la corne sur le nez.",
        it: "Nelle sculture di Crystal Palace (Londra) è un enorme quadrupede, ancora con il corno sul naso." } },
      { label: "1896", file: "Marsh_Iguanodon.jpg", text: {
        es: "Tras los esqueletos completos de Bernissart (Bélgica) la púa pasa al pulgar. Esqueleto dibujado por O. C. Marsh.",
        en: "After the complete skeletons from Bernissart (Belgium) the spike moves to the thumb. Skeleton drawn by O. C. Marsh.",
        fr: "Après les squelettes complets de Bernissart (Belgique), l'épine passe au pouce. Squelette dessiné par O. C. Marsh.",
        it: "Dopo gli scheletri completi di Bernissart (Belgio) lo sperone passa al pollice. Scheletro disegnato da O. C. Marsh." } },
      { label: null, file: "Iguanodon_bernissartensis_(Davide_Bonadonna,_cropped).png", text: {
        es: "Hoy se ve como un animal que caminaba sobre todo a cuatro patas, con la espalda y la cola horizontales.",
        en: "Today it is seen as an animal that walked mostly on all fours, with its back and tail held horizontally.",
        fr: "Aujourd'hui, on le voit marcher surtout à quatre pattes, le dos et la queue à l'horizontale.",
        it: "Oggi è visto come un animale che camminava soprattutto a quattro zampe, con schiena e coda orizzontali." } },
    ],
  },
  {
    id: 89, // MEGALOSAURUS
    steps: [
      { label: "1854", file: "London_-_Crystal_Palace_-_Victorian_Dinosaurs_1.jpg", text: {
        es: "En Crystal Palace, siguiendo a Richard Owen, se esculpió como un gran cuadrúpedo.",
        en: "At Crystal Palace, following Richard Owen, it was sculpted as a large quadruped.",
        fr: "À Crystal Palace, d'après Richard Owen, il fut sculpté comme un grand quadrupède.",
        it: "A Crystal Palace, seguendo Richard Owen, fu scolpito come un grande quadrupede." } },
      { label: "1863", file: "Iguanodon_versus_Megalosaurus.jpg", text: {
        es: "Édouard Riou lo pintó luchando contra un Iguanodon para el libro «La Terre avant le déluge».",
        en: "Édouard Riou painted it fighting an Iguanodon for the book \"La Terre avant le déluge\".",
        fr: "Édouard Riou le peignit en lutte contre un Iguanodon pour le livre « La Terre avant le déluge ».",
        it: "Édouard Riou lo dipinse mentre lotta contro un Iguanodon per il libro «La Terre avant le déluge»." } },
      { label: null, file: "Megalosaurus_TD.png", text: {
        es: "Hoy es bípedo, como casi todos los terópodos, con la cola en el aire.",
        en: "Today it is bipedal, like almost all theropods, with its tail held off the ground.",
        fr: "Aujourd'hui il est bipède, comme presque tous les théropodes, la queue au-dessus du sol.",
        it: "Oggi è bipede, come quasi tutti i teropodi, con la coda sollevata da terra." } },
    ],
  },
  {
    id: 146, // ELASMOSAURUS
    steps: [
      { label: "1869", file: "Laelaps-cope.jpg", text: {
        es: "Edward Cope le dio un cuello corto: había colocado la cabeza en el extremo de la cola.",
        en: "Edward Cope gave it a short neck: he had placed the head at the end of the tail.",
        fr: "Edward Cope lui donna un cou court : il avait placé la tête au bout de la queue.",
        it: "Edward Cope gli diede un collo corto: aveva messo la testa all'estremità della coda." } },
      { label: "1897", file: "The_Snake-necked_Elasmosaurus.jpg", text: {
        es: "Charles R. Knight le dio un cuello de serpiente, enroscado; hoy se sabe que era mucho menos flexible.",
        en: "Charles R. Knight gave it a curled, snake-like neck; today we know it was far less flexible.",
        fr: "Charles R. Knight lui donna un cou de serpent enroulé ; on sait aujourd'hui qu'il était bien moins souple.",
        it: "Charles R. Knight gli diede un collo da serpente, arrotolato; oggi sappiamo che era molto meno flessibile." } },
      { label: "1914", file: "Image_from_page_90_of_\"Water_reptiles_of_the_past_and_present\"_(1914)_(14749987246).jpg", text: {
        es: "Samuel Williston lo dibujó con el cuello levantado sobre el agua, como un cisne.",
        en: "Samuel Williston drew it with its neck raised above the water, like a swan.",
        fr: "Samuel Williston le dessina le cou dressé au-dessus de l'eau, comme un cygne.",
        it: "Samuel Williston lo disegnò con il collo sollevato sopra l'acqua, come un cigno." } },
      { label: null, file: "Elasmosaurus.jpg", text: {
        es: "Hoy se representa con el cuello extendido hacia delante, bajo el agua.",
        en: "Today it is shown with its neck stretched forward, under the water.",
        fr: "Aujourd'hui on le représente le cou tendu vers l'avant, sous l'eau.",
        it: "Oggi è raffigurato con il collo disteso in avanti, sott'acqua." } },
    ],
  },
  {
    id: 13, // ESTEGOSAURUS
    steps: [
      { label: "1884", file: "Dinosaurs_Sci_Am_1884.png", text: {
        es: "Una de las primeras restauraciones publicadas, de A. Jobin.",
        en: "One of the first published restorations, by A. Jobin.",
        fr: "L'une des premières restaurations publiées, par A. Jobin.",
        it: "Uno dei primi restauri pubblicati, di A. Jobin." } },
      { label: "1891", file: "Stego-marsh-1896-US_geological_survey.png", text: {
        es: "O. C. Marsh lo dibujó con una sola fila de 12 placas grandes y ocho púas en la cola.",
        en: "O. C. Marsh drew it with a single row of 12 large plates and eight tail spikes.",
        fr: "O. C. Marsh le dessina avec une seule rangée de 12 grandes plaques et huit pointes à la queue.",
        it: "O. C. Marsh lo disegnò con una sola fila di 12 grandi placche e otto spine sulla coda." } },
      { label: "1899", file: "Stegosaur.jpg", text: {
        es: "Con las placas tumbadas sobre la espalda y púas por todo el lomo.",
        en: "With the plates lying flat on its back and spikes all over it.",
        fr: "Avec les plaques couchées sur le dos et des pointes sur tout le dos.",
        it: "Con le placche distese sulla schiena e spine su tutto il dorso." } },
      { label: "1901", file: "Stego.jpg", text: {
        es: "Charles R. Knight colocó las placas por parejas, en dos filas iguales, y ocho púas en la cola.",
        en: "Charles R. Knight arranged the plates in pairs, in two matching rows, with eight tail spikes.",
        fr: "Charles R. Knight disposa les plaques par paires, en deux rangées identiques, avec huit pointes à la queue.",
        it: "Charles R. Knight dispose le placche a coppie, in due file uguali, con otto spine sulla coda." } },
      { label: null, file: "Stegosaurus_stenops_Life_Reconstruction.png", text: {
        es: "Dos filas de placas alternas y cuatro púas en la cola, como el esqueleto «Sophie».",
        en: "Two rows of alternating plates and four tail spikes, as in the \"Sophie\" skeleton.",
        fr: "Deux rangées de plaques alternées et quatre pointes à la queue, comme le squelette « Sophie ».",
        it: "Due file di placche alternate e quattro spine sulla coda, come nello scheletro «Sophie»." } },
    ],
  },
  {
    id: 130, // BRONTOSAURUS
    steps: [
      { label: "1897", file: "Pasta-Brontosaurus.jpg", text: {
        es: "Charles R. Knight lo pintó sumergido en el agua: se creía que un animal tan grande necesitaba flotar.",
        en: "Charles R. Knight painted it submerged in water: such a large animal was thought to need to float.",
        fr: "Charles R. Knight le peignit immergé : on pensait qu'un animal si grand devait flotter.",
        it: "Charles R. Knight lo dipinse immerso nell'acqua: si pensava che un animale così grande dovesse galleggiare." } },
      { label: "1905", file: "Annual_report_of_the_American_Museum_of_Natural_History_for_the_year_(1901)_(18426246345).jpg", text: {
        es: "Montaje de Nueva York con un cráneo esculpido, porque no se había encontrado el suyo.",
        en: "New York mount with a sculpted skull, because its own had not been found.",
        fr: "Montage de New York avec un crâne sculpté, car le sien n'avait pas été trouvé.",
        it: "Montaggio di New York con un cranio scolpito, perché il suo non era stato trovato." } },
      { label: null, file: "Brontosaurus_by_Tom_Parker.png", text: {
        es: "Hoy es un animal terrestre, con el cráneo largo y bajo de los diplodócidos.",
        en: "Today it is a land animal, with the long, low skull of the diplodocids.",
        fr: "Aujourd'hui c'est un animal terrestre, au crâne long et bas des diplodocidés.",
        it: "Oggi è un animale terrestre, con il cranio lungo e basso dei diplodocidi." } },
    ],
  },
  {
    id: 16, // DIPLODOCUS
    steps: [
      { label: "1910", file: "Diplodocus_by_Hay_1910.jpg", text: {
        es: "Oliver P. Hay lo dibujó con las patas abiertas hacia los lados, como un lagarto.",
        en: "Oliver P. Hay drew it with its legs sprawled out to the sides, like a lizard.",
        fr: "Oliver P. Hay le dessina les pattes écartées sur les côtés, comme un lézard.",
        it: "Oliver P. Hay lo disegnò con le zampe divaricate ai lati, come una lucertola." } },
      { label: null, file: "Diplodocus_carnegii.jpg", text: {
        es: "Patas rectas bajo el cuerpo, cuello horizontal, cola de látigo y espinas de queratina en la espalda.",
        en: "Straight legs under the body, horizontal neck, whip tail and keratin spines along the back.",
        fr: "Pattes droites sous le corps, cou horizontal, queue en fouet et épines de kératine sur le dos.",
        it: "Zampe dritte sotto il corpo, collo orizzontale, coda a frusta e spine di cheratina sul dorso." } },
    ],
  },
  {
    id: 134, // TYRANNOSAURUS
    steps: [
      { label: "1905", file: "Tyrannosaurus_skeleton.jpg", text: {
        es: "Primera reconstrucción del esqueleto, de William D. Matthew: erguido y con la cola apoyada en el suelo.",
        en: "First skeletal reconstruction, by William D. Matthew: upright, with its tail resting on the ground.",
        fr: "Première reconstitution du squelette, par William D. Matthew : dressé, la queue posée au sol.",
        it: "Prima ricostruzione dello scheletro, di William D. Matthew: eretto, con la coda appoggiata a terra." } },
      { label: "1906", file: "T._rex_old_posture.jpg", text: {
        es: "La primera restauración en vida, de Charles R. Knight: erguido frente a una familia de Triceratops.",
        en: "The first life restoration, by Charles R. Knight: upright, facing a family of Triceratops.",
        fr: "La première restauration du vivant, par Charles R. Knight : dressé face à une famille de Triceratops.",
        it: "Il primo restauro in vita, di Charles R. Knight: eretto davanti a una famiglia di Triceratops." } },
      { label: null, file: "Tyrannosaurus_rex_mmartyniuk.png", text: {
        es: "Cuerpo horizontal y cola en el aire para equilibrar la cabeza. Esta versión añade plumas en parte del cuerpo, algo aún en debate.",
        en: "Horizontal body and tail held up to balance the head. This version adds feathers on part of the body, which is still debated.",
        fr: "Corps horizontal et queue relevée pour équilibrer la tête. Cette version ajoute des plumes sur une partie du corps, ce qui reste débattu.",
        it: "Corpo orizzontale e coda sollevata per bilanciare la testa. Questa versione aggiunge piume su parte del corpo, cosa ancora dibattuta." } },
    ],
  },
  {
    id: 147, // EDMONTOSAURUS
    steps: [
      { label: "1897", file: "Knight_hadrosaurs.jpg", text: {
        es: "Charles R. Knight lo pintó semiacuático, comiendo solo plantas blandas del agua: una idea muy extendida entonces.",
        en: "Charles R. Knight painted it as semi-aquatic, eating only soft water plants: a popular idea at the time.",
        fr: "Charles R. Knight le peignit semi-aquatique, ne mangeant que des plantes aquatiques tendres : une idée répandue à l'époque.",
        it: "Charles R. Knight lo dipinse semiacquatico, capace di mangiare solo piante acquatiche tenere: un'idea diffusa all'epoca." } },
      { label: null, file: "Edmontosaurus_sp._reconstruction.PNG", text: {
        es: "Hoy es un animal terrestre que masticaba plantas duras con cientos de dientes; el dibujo de la piel sigue al fósil «momificado» NDGS 2000.",
        en: "Today it is a land animal that chewed tough plants with hundreds of teeth; the skin pattern follows the \"mummified\" fossil NDGS 2000.",
        fr: "Aujourd'hui c'est un animal terrestre qui mâchait des plantes dures avec des centaines de dents ; le motif de la peau suit le fossile « momifié » NDGS 2000.",
        it: "Oggi è un animale terrestre che masticava piante dure con centinaia di denti; il disegno della pelle segue il fossile «mummificato» NDGS 2000." } },
    ],
  },
  {
    id: 38, // DIMETRODON
    steps: [
      { label: "1897", file: "DimetrodonKnight.jpg", text: {
        es: "Una de las primeras restauraciones en vida, de Charles R. Knight, con un Edaphosaurus al fondo.",
        en: "One of the first life restorations, by Charles R. Knight, with an Edaphosaurus in the background.",
        fr: "L'une des premières restaurations du vivant, par Charles R. Knight, avec un Edaphosaurus à l'arrière-plan.",
        it: "Uno dei primi restauri in vita, di Charles R. Knight, con un Edaphosaurus sullo sfondo." } },
      { label: "1908", file: "PSM_V73_D566_Restoration_of_dimetrodon.png", text: {
        es: "Con la cola corta: aún no se habían encontrado esqueletos con la cola completa.",
        en: "With a short tail: skeletons with complete tails had not yet been found.",
        fr: "Avec une queue courte : on n'avait pas encore trouvé de squelettes à la queue complète.",
        it: "Con la coda corta: non erano ancora stati trovati scheletri con la coda completa." } },
      { label: "1930", file: "Permian_Reptiles_and_Amphibians_by_Knight.jpg", text: {
        es: "Mural de Knight en el Field Museum: un humedal del Pérmico de Texas con Edaphosaurus y Diplocaulus.",
        en: "Knight's mural at the Field Museum: a Permian wetland in Texas with Edaphosaurus and Diplocaulus.",
        fr: "Fresque de Knight au Field Museum : une zone humide du Permien du Texas avec Edaphosaurus et Diplocaulus.",
        it: "Murale di Knight al Field Museum: una zona umida del Permiano del Texas con Edaphosaurus e Diplocaulus." } },
      { label: null, file: "Dimetrodon_NT2_small.jpg", text: {
        es: "Cola larga y la vela de piel con las puntas de las espinas al descubierto.",
        en: "A long tail and a skin sail with the tips of the spines exposed.",
        fr: "Une longue queue et une voile de peau aux pointes des épines dénudées.",
        it: "Coda lunga e vela di pelle con le punte delle spine scoperte." } },
    ],
  },
  {
    id: 37, // EDAPHOSAURUS
    steps: [
      { label: "1907", file: "The_life_of_a_fossil_hunter_BHL19032104.jpg", text: {
        es: "Knight lo modeló como «Naosaurus», con cráneo de carnívoro: el esqueleto mezclaba huesos de Edaphosaurus con un cráneo de Dimetrodon.",
        en: "Knight modelled it as \"Naosaurus\", with a carnivore's skull: the skeleton mixed Edaphosaurus bones with a Dimetrodon skull.",
        fr: "Knight le modela en « Naosaurus », avec un crâne de carnivore : le squelette mêlait des os d'Edaphosaurus et un crâne de Dimetrodon.",
        it: "Knight lo modellò come «Naosaurus», con un cranio da carnivoro: lo scheletro mescolava ossa di Edaphosaurus e un cranio di Dimetrodon." } },
      { label: null, file: "Edaphosaurus_NT_small.jpg", text: {
        es: "Hoy es un herbívoro de cabeza pequeña; los travesaños de la vela sí eran suyos.",
        en: "Today it is a small-headed herbivore; the crossbars on its sail were indeed its own.",
        fr: "Aujourd'hui c'est un herbivore à petite tête ; les barres transversales de la voile étaient bien les siennes.",
        it: "Oggi è un erbivoro dalla testa piccola; le barre trasversali della vela erano davvero sue." } },
    ],
  },
  {
    id: 137, // SPINOSAURUS
    steps: [
      { label: "1936", file: "Spinosaurus_Monograph.png", text: {
        es: "Reconstrucción del esqueleto a partir del ejemplar de Stromer, que se destruyó en la Segunda Guerra Mundial.",
        en: "Skeletal reconstruction based on Stromer's specimen, which was destroyed in the Second World War.",
        fr: "Reconstitution du squelette d'après le spécimen de Stromer, détruit pendant la Seconde Guerre mondiale.",
        it: "Ricostruzione dello scheletro dall'esemplare di Stromer, distrutto nella Seconda guerra mondiale." } },
      { label: "2014", file: "Spinosaurus_-_Museu_Blau_-_2016_-_01.jpg", text: {
        es: "Escultura según la reconstrucción de 2014, con patas traseras cortas, aún sin la cola en forma de remo.",
        en: "Sculpture following the 2014 reconstruction, with short hind legs, still without the paddle-like tail.",
        fr: "Sculpture d'après la reconstitution de 2014, aux pattes arrière courtes, encore sans la queue en forme de pagaie.",
        it: "Scultura secondo la ricostruzione del 2014, con zampe posteriori corte, ancora senza la coda a forma di pagaia." } },
      { label: null, file: "Spinosaurus_aegyptiacus_life_reconstruction.png", text: {
        es: "Desde 2020 se le pone una cola alta y aplanada, como un remo, que le servía para nadar.",
        en: "Since 2020 it is given a tall, flattened tail, like a paddle, used for swimming.",
        fr: "Depuis 2020, on lui donne une queue haute et aplatie, comme une pagaie, qui lui servait à nager.",
        it: "Dal 2020 gli si dà una coda alta e appiattita, come una pagaia, che gli serviva per nuotare." } },
    ],
  },
];

export const getReconstruction = (animalId) => RECONSTRUCTIONS.find((r) => r.id === animalId);
