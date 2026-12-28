// src/data/livingRelatives.js
// «Su pariente vivo» (v0.13): el animal o grupo actual más cercano a cada ficha, con su foto, o la
// indicación de que su linaje no dejó descendientes. Formato y reglas en docs/datos.md (Parientes vivos).
//
// RELATIVES: los animales actuales, con su foto de Wikimedia Commons (`file`, el nombre del archivo
// tal cual; se muestra con Special:FilePath y se acredita en su página File:).
// RELATIONS: a qué fichas se aplica cada uno. Una regla vale para `ids` concretos o para todo un
// `clade` de taxonomy.js (menos el clado `except`). Si una ficha encaja en varias, gana la que la
// nombra por id y, si no, la del clado más concreto. Cada regla lleva una fuente publicada.
//
// kind: "alive"        la ficha es un animal que sigue vivo
//       "species"      su especie sigue viva (era una subespecie)
//       "descendants"  el animal actual desciende de él
//       "closest"      el pariente vivo más cercano
//       "ended"        su linaje no dejó descendientes; se muestra su pariente vivo más cercano
import { cladePath } from "./taxonomy.js";

const N = (es, en, fr, it) => ({ es, en, fr, it });

export const RELATIVES = {
  birds: { sci: "Aves", file: "Kleiber_Flug.jpg", name: N("Las aves", "Birds", "Les oiseaux", "Gli uccelli") },
  crocodilians: { sci: "Crocodylia", file: "Crocodilia_montage.jpg", name: N("Los cocodrilos, caimanes y gaviales", "Crocodiles, alligators and gharials", "Les crocodiles, alligators et gavials", "Coccodrilli, alligatori e gaviali") },
  alligatorids: { sci: "Alligatoridae", file: "American_Alligator.jpg", name: N("Los aligátores y caimanes", "Alligators and caimans", "Les alligators et caïmans", "Alligatori e caimani") },
  mammals: { sci: "Mammalia", file: "Mammal_collage.png", name: N("Los mamíferos", "Mammals", "Les mammifères", "I mammiferi") },
  cetaceans: { sci: "Cetacea", file: "Humpback_whale_breaching_off_Cabo_San_Lucas.jpg", name: N("Las ballenas y los delfines", "Whales and dolphins", "Les baleines et les dauphins", "Balene e delfini") },
  baleenWhales: { sci: "Mysticeti", file: "Mysticeti_Diversity.png", name: N("Las ballenas barbadas", "Baleen whales", "Les baleines à fanons", "Le balene con i fanoni") },
  spermWhale: { sci: "Physeter macrocephalus", file: "Mother_and_baby_sperm_whale.jpg", name: N("El cachalote", "The sperm whale", "Le cachalot", "Il capodoglio") },
  beluga: { sci: "Monodontidae", file: "Oceanogràfic_29102004.jpg", name: N("La beluga y el narval", "The beluga and the narwhal", "Le béluga et le narval", "Il beluga e il narvalo") },
  nicobarPigeon: { sci: "Caloenas nicobarica", file: "Caloenas_nicobarica,_Ko_Miang,_Thailand_1.jpg", name: N("La paloma de Nicobar", "The Nicobar pigeon", "Le pigeon de Nicobar", "Il piccione delle Nicobare") },
  tinamous: { sci: "Tinamidae", file: "Elegant_Crested_Tinamou_(Eudromia_elegans)_(15953728501).jpg", name: N("Los tinamúes", "Tinamous", "Les tinamous", "I tinamidi") },
  kiwis: { sci: "Apteryx", file: "TeTuatahianui.jpg", name: N("Los kiwis", "Kiwis", "Les kiwis", "I kiwi") },
  razorbill: { sci: "Alca torda", file: "Razorbill_with_a_nice_catch.jpg", name: N("El alca común", "The razorbill", "Le petit pingouin", "La gazza marina") },
  dasyuromorphs: { sci: "Dasyuromorphia", file: "Numbat,_Dryandra_Woodland,_Western_Australia.jpg", name: N("Los dasiuromorfos: el numbat, el demonio de Tasmania y los cuoles", "Dasyuromorphs: the numbat, the Tasmanian devil and the quolls", "Les dasyuromorphes : le numbat, le diable de Tasmanie et les chats marsupiaux", "I dasiuromorfi: il numbat, il diavolo della Tasmania e i dasiuri") },
  asianElephant: { sci: "Elephas maximus", file: "Elephas_maximus_(Bandipur).jpg", name: N("El elefante asiático", "The Asian elephant", "L'éléphant d'Asie", "L'elefante asiatico") },
  elephants: { sci: "Elephantidae", file: "African_Bush_Elephant.jpg", name: N("Los elefantes", "Elephants", "Les éléphants", "Gli elefanti") },
  manedWolf: { sci: "Chrysocyon brachyurus", file: "Lobo_Guará_andando.jpg", name: N("El aguará guazú", "The maned wolf", "Le loup à crinière", "Il crisocione") },
  dugong: { sci: "Dugong dugon", file: "Dugong.JPG", name: N("El dugongo", "The dugong", "Le dugong", "Il dugongo") },
  plainsZebra: { sci: "Equus quagga", file: "Equus_quagga_burchellii_-_Etosha,_2014.jpg", name: N("La cebra común", "The plains zebra", "Le zèbre des plaines", "La zebra delle pianure") },
  bandTailedPigeon: { sci: "Patagioenas", file: "Patagioenas_fasciata_-San_Luis_Obispo,_California,_USA-8_(1).jpg", name: N("Las palomas americanas del género Patagioenas", "New World pigeons of the genus Patagioenas", "Les pigeons américains du genre Patagioenas", "I colombi americani del genere Patagioenas") },
  cattle: { sci: "Bos taurus", file: "Cow_(Fleckvieh_breed)_Oeschinensee_Slaunger_2009-07-07.jpg", name: N("El ganado vacuno", "Domestic cattle", "Les bovins domestiques", "I bovini domestici") },
  hawaiianMonkSeal: { sci: "Neomonachus schauinslandi", file: "Monachus_schauinslandi.jpg", name: N("La foca monje de Hawái", "The Hawaiian monk seal", "Le phoque moine d'Hawaï", "La foca monaca delle Hawaii") },
  humans: { sci: "Homo sapiens", name: N("Los humanos actuales", "Modern humans", "Les humains actuels", "Gli esseri umani attuali") },
  orangutans: { sci: "Pongo", file: "Orang_Utan,_Semenggok_Forest_Reserve,_Sarawak,_Borneo,_Malaysia.JPG", name: N("Los orangutanes", "Orangutans", "Les orangs-outans", "Gli oranghi") },
  sumatranRhino: { sci: "Dicerorhinus sumatrensis", file: "Sumatran_Rhinoceros_at_Sumatran_Rhino_Sanctuary_Lampung_Indonesia_2013.JPG", name: N("El rinoceronte de Sumatra", "The Sumatran rhinoceros", "Le rhinocéros de Sumatra", "Il rinoceronte di Sumatra") },
  lion: { sci: "Panthera leo", file: "020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg", name: N("El león", "The lion", "Le lion", "Il leone") },
  spectacledBear: { sci: "Tremarctos ornatus", file: "Tremarctos_ornatus_in_Jardim_Zoológico_de_Curitiba.jpg", name: N("El oso de anteojos", "The spectacled bear", "L'ours à lunettes", "L'orso dagli occhiali") },
  threeToedSloths: { sci: "Bradypus", file: "Bradypus.jpg", name: N("Los perezosos de tres dedos", "Three-toed sloths", "Les paresseux tridactyles", "I bradipi tridattili") },
  armadillos: { sci: "Chlamyphoridae", file: "Priodontes_maximus_at_Régina.jpg", name: N("Los armadillos de la familia del armadillo gigante", "Armadillos of the giant armadillo's family", "Les tatous de la famille du tatou géant", "Gli armadilli della famiglia dell'armadillo gigante") },
  fallowDeer: { sci: "Dama", file: "Dülmen,_Wildpark_--_2018_--_3762.jpg", name: N("El gamo", "The fallow deer", "Le daim", "Il daino") },
  cats: { sci: "Felidae", file: "Panthera_tigris_tigris_edit2.jpg", name: N("Los felinos actuales", "Living cats", "Les félins actuels", "I felini attuali") },
  komodo: { sci: "Varanus komodoensis", file: "202306_Varanus_komodoensis.jpg", name: N("El dragón de Komodo", "The Komodo dragon", "Le dragon de Komodo", "Il drago di Komodo") },
  velvetWorms: { sci: "Onychophora", file: "Peripatoides_novaezealandiae_423146502.jpg", name: N("Los gusanos aterciopelados", "Velvet worms", "Les onychophores", "Gli onicofori") },
  rhabdopleura: { sci: "Rhabdopleura", file: "Rhabdopleura_normani_Sedgwick.png", name: N("Rhabdopleura, un graptolito vivo", "Rhabdopleura, a living graptolite", "Rhabdopleura, un graptolite vivant", "Rhabdopleura, un graptolite vivente") },
  seriemas: { sci: "Cariamidae", file: "Pedreira-19_(41407614112).jpg", name: N("Las chuñas o seriemas", "Seriemas", "Les cariamas", "Le seriema") },
  anacondas: { sci: "Boinae", file: "Sucuri_verde.jpg", name: N("Las boas y anacondas", "Boas and anacondas", "Les boas et anacondas", "I boa e le anaconde") },
  bigHeadedTurtle: { sci: "Peltocephalus dumerilianus", file: "Peltocephalus_dumerilianus_photo.jpg", name: N("La tortuga cabezona del Amazonas", "The big-headed Amazon River turtle", "La podocnémide à grosse tête", "La tartaruga testone dell'Amazzonia") },
  perissodactyls: { sci: "Perissodactyla", file: "The_Perissodactyl.jpg", name: N("Los perisodáctilos: caballos, rinocerontes y tapires", "Odd-toed ungulates: horses, rhinos and tapirs", "Les périssodactyles : chevaux, rhinocéros et tapirs", "I perissodattili: cavalli, rinoceronti e tapiri") },
  tetrapods: { sci: "Tetrapoda", file: "Tetrapoda.jpg", name: N("Los tetrápodos", "Tetrapods", "Les tétrapodes", "I tetrapodi") },
};

const S = (titulo, doi) => ({ titulo, url: `https://doi.org/${doi}` });

export const RELATIONS = [
  // Grupos enteros
  { clade: "Dinosauria", except: "Aves", rel: "birds", kind: "ended",
    source: S("Brusatte, O'Connor y Jarvis (2015), Current Biology: The origin and diversification of birds", "10.1016/j.cub.2015.08.003"),
    text: N(
      "Las aves son dinosaurios: descienden de pequeños terópodos del Jurásico. Este animal no dejó descendientes, pero de todos los seres vivos de hoy los más cercanos a él son las aves.",
      "Birds are dinosaurs: they descend from small Jurassic theropods. This animal left no descendants, but of everything alive today its closest relatives are the birds.",
      "Les oiseaux sont des dinosaures : ils descendent de petits théropodes du Jurassique. Cet animal n'a pas laissé de descendants, mais de tous les êtres vivants actuels, ses plus proches parents sont les oiseaux.",
      "Gli uccelli sono dinosauri: discendono da piccoli teropodi del Giurassico. Questo animale non ha lasciato discendenti, ma tra tutti i viventi di oggi i suoi parenti più stretti sono gli uccelli.") },
  { clade: "Pterosauria", rel: "birds", kind: "ended",
    source: S("Nesbitt (2011), Bulletin of the AMNH: The early evolution of archosaurs", "10.1206/352.1"),
    text: N(
      "Los pterosaurios no dejaron descendientes. Eran parientes cercanos de los dinosaurios, así que sus parientes vivos más cercanos son las aves, y después los cocodrilos.",
      "Pterosaurs left no descendants. They were close relatives of the dinosaurs, so their closest living relatives are the birds, followed by the crocodilians.",
      "Les ptérosaures n'ont pas laissé de descendants. Proches parents des dinosaures, ils ont pour plus proches parents vivants les oiseaux, puis les crocodiliens.",
      "Gli pterosauri non hanno lasciato discendenti. Erano parenti stretti dei dinosauri, quindi i loro parenti viventi più stretti sono gli uccelli e poi i coccodrilli.") },
  { clade: "Pseudosuchia", except: "Crocodylia", rel: "crocodilians", kind: "ended",
    source: S("Nesbitt (2011), Bulletin of the AMNH: The early evolution of archosaurs", "10.1206/352.1"),
    text: N(
      "Pertenecía a los pseudosuquios, la rama de los arcosaurios que lleva a los cocodrilos. Su linaje se extinguió; sus parientes vivos más cercanos son los cocodrilos actuales.",
      "It belonged to the pseudosuchians, the branch of archosaurs that leads to crocodiles. Its lineage died out; its closest living relatives are today's crocodilians.",
      "Il appartenait aux pseudosuchiens, la branche des archosaures qui mène aux crocodiles. Sa lignée s'est éteinte ; ses plus proches parents vivants sont les crocodiliens actuels.",
      "Apparteneva agli pseudosuchi, il ramo degli arcosauri che porta ai coccodrilli. La sua linea si è estinta; i suoi parenti viventi più stretti sono i coccodrilli attuali.") },
  { clade: "Synapsida", except: "Mammalia", rel: "mammals", kind: "ended",
    source: S("Angielczyk (2009), Evolution: Education and Outreach: Dimetrodon is not a dinosaur", "10.1007/s12052-009-0117-4"),
    text: N(
      "No era un mamífero ni su antepasado directo, pero pertenecía a los sinápsidos, la rama de la que salieron los mamíferos. Sus parientes vivos más cercanos son los mamíferos, nosotros incluidos.",
      "It was neither a mammal nor its direct ancestor, but it belonged to the synapsids, the branch that gave rise to mammals. Its closest living relatives are the mammals, ourselves included.",
      "Ce n'était ni un mammifère ni son ancêtre direct, mais il appartenait aux synapsides, la branche d'où sont issus les mammifères. Ses plus proches parents vivants sont les mammifères, nous compris.",
      "Non era un mammifero né il suo antenato diretto, ma apparteneva ai sinapsidi, il ramo da cui sono nati i mammiferi. I suoi parenti viventi più stretti sono i mammiferi, noi compresi.") },
  { clade: "Graptolithina", rel: "rhabdopleura", kind: "closest",
    source: S("Mitchell et al. (2013), Lethaia: Phylogenetic analysis reveals that Rhabdopleura is an extant graptolite", "10.1111/j.1502-3931.2012.00319.x"),
    text: N(
      "Los graptolitos no desaparecieron del todo: Rhabdopleura, un diminuto animal colonial del fondo marino, es un graptolito vivo.",
      "Graptolites did not vanish completely: Rhabdopleura, a tiny colonial animal of the sea floor, is a living graptolite.",
      "Les graptolites n'ont pas totalement disparu : Rhabdopleura, minuscule animal colonial des fonds marins, est un graptolite vivant.",
      "I graptoliti non sono scomparsi del tutto: Rhabdopleura, un minuscolo animale coloniale dei fondali, è un graptolite vivente.") },
  { ids: [42, 177, 45], rel: "cetaceans", kind: "closest",
    source: S("Thewissen et al. (2007), Nature: Whales originated from aquatic artiodactyls in the Eocene epoch of India", "10.1038/nature06343"),
    text: N(
      "Fue una de las primeras ballenas. Sus parientes vivos más cercanos son los cetáceos actuales; fuera de ellos, los más próximos son los hipopótamos.",
      "It was one of the first whales. Its closest living relatives are today's cetaceans; outside them, the nearest are the hippos.",
      "Ce fut l'une des premières baleines. Ses plus proches parents vivants sont les cétacés actuels ; en dehors d'eux, les plus proches sont les hippopotames.",
      "Fu una delle prime balene. I suoi parenti viventi più stretti sono i cetacei attuali; fuori da loro, i più vicini sono gli ippopotami.") },
  { ids: [55, 190, 107, 56], rel: "cats", kind: "ended",
    source: S("Paijmans et al. (2017), Current Biology: Evolutionary history of saber-toothed cats based on ancient mitogenomics", "10.1016/j.cub.2017.09.033"),
    text: N(
      "Fue un félido dientes de sable. Ese linaje no dejó descendientes y se separó del de los felinos actuales hace unos 20 millones de años; todos ellos, del gato al tigre, son sus parientes vivos más cercanos.",
      "It was a sabre-toothed cat. That lineage left no descendants and split from today's cats about 20 million years ago; all of them, from the house cat to the tiger, are its closest living relatives.",
      "C'était un félin à dents de sabre. Cette lignée n'a pas laissé de descendants et s'est séparée de celle des félins actuels il y a environ 20 millions d'années ; tous, du chat au tigre, sont ses plus proches parents vivants.",
      "Fu un felide dai denti a sciabola. Quella linea non ha lasciato discendenti e si separò da quella dei felini attuali circa 20 milioni di anni fa; tutti loro, dal gatto alla tigre, sono i suoi parenti viventi più stretti.") },
  { ids: [109, 212], rel: "armadillos", kind: "ended",
    source: S("Delsuc et al. (2016), Current Biology: The phylogenetic affinities of the extinct glyptodonts", "10.1016/j.cub.2016.01.039"),
    text: N(
      "El ADN antiguo mostró que los gliptodontes eran armadillos gigantes, dentro de la misma familia que el armadillo gigante y los armadillos de tres bandas. No dejaron descendientes.",
      "Ancient DNA showed that glyptodonts were giant armadillos, inside the same family as the giant armadillo and the three-banded armadillos. They left no descendants.",
      "L'ADN ancien a montré que les glyptodontes étaient des tatous géants, de la même famille que le tatou géant et les tatous à trois bandes. Ils n'ont pas laissé de descendants.",
      "Il DNA antico ha mostrato che i gliptodonti erano armadilli giganti, della stessa famiglia dell'armadillo gigante e degli armadilli a tre fasce. Non hanno lasciato discendenti.") },
  { ids: [54, 211], rel: "threeToedSloths", kind: "ended",
    source: S("Delsuc et al. (2019), Current Biology: Ancient mitogenomes reveal the evolutionary history and biogeography of sloths", "10.1016/j.cub.2019.05.043"),
    text: N(
      "Los perezosos de tres dedos no son una rama aparte: están dentro del grupo de perezosos terrestres que incluye a Megatherium. Este animal no dejó descendientes, pero ellos son sus parientes vivos más cercanos.",
      "Three-toed sloths are not a separate branch: they sit inside the group of ground sloths that includes Megatherium. This animal left no descendants, but they are its closest living relatives.",
      "Les paresseux tridactyles ne forment pas une branche à part : ils se placent dans le groupe de paresseux terrestres qui comprend Megatherium. Cet animal n'a pas laissé de descendants, mais ce sont ses plus proches parents vivants.",
      "I bradipi tridattili non sono un ramo a parte: stanno dentro il gruppo di bradipi terricoli che comprende Megatherium. Questo animale non ha lasciato discendenti, ma loro sono i suoi parenti viventi più stretti.") },
  { ids: [106, 105], rel: "perissodactyls", kind: "ended",
    source: S("Welker et al. (2015), Nature: Ancient proteins resolve the evolutionary history of Darwin's South American ungulates", "10.1038/nature14249"),
    text: N(
      "Desde Darwin no se supo dónde encajaban los ungulados nativos de Sudamérica. Las proteínas antiguas mostraron que su linaje, ya extinto, es el pariente más cercano de los perisodáctilos.",
      "Since Darwin, nobody knew where South America's native ungulates belonged. Ancient proteins showed that their lineage, now extinct, is the closest relative of the odd-toed ungulates.",
      "Depuis Darwin, on ignorait où placer les ongulés natifs d'Amérique du Sud. Les protéines anciennes ont montré que leur lignée, aujourd'hui éteinte, est la plus proche des périssodactyles.",
      "Da Darwin in poi non si è saputo dove collocare gli ungulati nativi del Sud America. Le proteine antiche hanno mostrato che la loro linea, ormai estinta, è la più vicina ai perissodattili.") },
  { ids: [188, 210], rel: "humans", kind: "closest",
    source: S("White et al. (2009), Science: Ardipithecus ramidus and the paleobiology of early hominids", "10.1126/science.1175802"),
    text: N(
      "Pertenecía a los homininos, la rama de los simios que lleva hasta nosotros. Los humanos actuales somos sus parientes vivos más cercanos.",
      "It belonged to the hominins, the branch of apes that leads to us. Modern humans are its closest living relatives.",
      "Il appartenait aux homininés, la branche des grands singes qui mène jusqu'à nous. Les humains actuels sont ses plus proches parents vivants.",
      "Apparteneva agli ominini, il ramo delle scimmie antropomorfe che porta fino a noi. Gli esseri umani attuali sono i suoi parenti viventi più stretti.") },
  { ids: [57, 209], rel: "seriemas", kind: "ended",
    source: S("Mayr (2022), Paleogene Fossil Birds: Cariamiformes (Seriemas and allies)", "10.1007/978-3-030-87645-6_8"),
    text: N(
      "Las aves del terror no dejaron descendientes. Pertenecían al mismo grupo que las chuñas o seriemas, aves corredoras de Sudamérica que son sus parientes vivos más cercanos.",
      "Terror birds left no descendants. They belonged to the same group as the seriemas, running birds of South America that are their closest living relatives.",
      "Les oiseaux-terreur n'ont pas laissé de descendants. Ils appartenaient au même groupe que les cariamas, oiseaux coureurs d'Amérique du Sud qui sont leurs plus proches parents vivants.",
      "Gli uccelli del terrore non hanno lasciato discendenti. Appartenevano allo stesso gruppo delle seriema, uccelli corridori del Sud America che sono i loro parenti viventi più stretti.") },
  { ids: [58, 65], rel: "asianElephant", kind: "closest",
    source: S("Rohland et al. (2007), PLoS Biology: Proboscidean mitogenomics", "10.1371/journal.pbio.0050207"),
    text: N(
      "El ADN de los mamuts muestra que su pariente vivo más cercano es el elefante asiático, del que se separaron hace unos 6 millones de años.",
      "Mammoth DNA shows that their closest living relative is the Asian elephant, from which they split about 6 million years ago.",
      "L'ADN des mammouths montre que leur plus proche parent vivant est l'éléphant d'Asie, dont ils se sont séparés il y a environ 6 millions d'années.",
      "Il DNA dei mammut mostra che il loro parente vivente più stretto è l'elefante asiatico, da cui si separarono circa 6 milioni di anni fa.") },
  // Fichas una a una
  { ids: [194], rel: "elephants", kind: "ended",
    source: S("Rohland et al. (2007), PLoS Biology: Proboscidean mitogenomics", "10.1371/journal.pbio.0050207"),
    text: N(
      "El mastodonte no era un elefante: su linaje se separó del de los elefantes y mamuts hace más de 20 millones de años y no dejó descendientes. Sus parientes vivos más cercanos son los elefantes.",
      "The mastodon was not an elephant: its lineage split from that of elephants and mammoths more than 20 million years ago and left no descendants. Its closest living relatives are the elephants.",
      "Le mastodonte n'était pas un éléphant : sa lignée s'est séparée de celle des éléphants et des mammouths il y a plus de 20 millions d'années, sans descendants. Ses plus proches parents vivants sont les éléphants.",
      "Il mastodonte non era un elefante: la sua linea si separò da quella di elefanti e mammut oltre 20 milioni di anni fa e non ha lasciato discendenti. I suoi parenti viventi più stretti sono gli elefanti.") },
  { ids: [63], rel: "nicobarPigeon", kind: "closest",
    source: S("Shapiro et al. (2002), Science: Flight of the dodo", "10.1126/science.295.5560.1683"),
    text: N(
      "El dodo era una paloma gigante que perdió el vuelo en Mauricio. Su ADN muestra que su pariente vivo más cercano es la paloma de Nicobar, del sudeste asiático.",
      "The dodo was a giant pigeon that lost flight on Mauritius. Its DNA shows that its closest living relative is the Nicobar pigeon of South-East Asia.",
      "Le dodo était un pigeon géant devenu incapable de voler à Maurice. Son ADN montre que son plus proche parent vivant est le pigeon de Nicobar, d'Asie du Sud-Est.",
      "Il dodo era un piccione gigante che a Mauritius perse la capacità di volare. Il suo DNA mostra che il parente vivente più stretto è il piccione delle Nicobare, del Sud-est asiatico.") },
  { ids: [111], rel: "tinamous", kind: "closest",
    source: S("Phillips et al. (2010), Systematic Biology: Tinamous and moa flock together", "10.1093/sysbio/syp079"),
    text: N(
      "Sorprendentemente, el moa no está emparentado con el kiwi, su vecino en Nueva Zelanda, sino con los tinamúes de Sudamérica, unas aves que sí vuelan.",
      "Surprisingly, the moa is not most closely related to the kiwi, its neighbour in New Zealand, but to the tinamous of South America, birds that can fly.",
      "Étonnamment, le moa n'est pas le plus proche du kiwi, son voisin de Nouvelle-Zélande, mais des tinamous d'Amérique du Sud, des oiseaux qui volent.",
      "Sorprendentemente, il moa non è più vicino al kiwi, suo vicino in Nuova Zelanda, ma ai tinamidi del Sud America, uccelli che volano.") },
  { ids: [112], rel: "kiwis", kind: "closest",
    source: S("Mitchell et al. (2014), Science: Ancient DNA reveals elephant birds and kiwi are sister taxa", "10.1126/science.1251981"),
    text: N(
      "El ADN antiguo mostró que el pájaro elefante de Madagascar y los kiwis de Nueva Zelanda son parientes directos, aunque viven a miles de kilómetros y no se parecen en nada.",
      "Ancient DNA showed that Madagascar's elephant bird and New Zealand's kiwis are each other's closest relatives, even though they live thousands of kilometres apart and look nothing alike.",
      "L'ADN ancien a montré que l'oiseau-éléphant de Madagascar et les kiwis de Nouvelle-Zélande sont les plus proches parents, bien qu'ils vivent à des milliers de kilomètres et ne se ressemblent en rien.",
      "Il DNA antico ha mostrato che l'uccello elefante del Madagascar e i kiwi della Nuova Zelanda sono i parenti più stretti, anche se vivono a migliaia di chilometri e non si somigliano affatto.") },
  { ids: [62], rel: "razorbill", kind: "closest",
    source: S("Moum, Arnason y Arnason (2002), Molecular Biology and Evolution: Mitochondrial DNA sequence evolution and phylogeny of the Atlantic Alcidae", "10.1093/oxfordjournals.molbev.a004206"),
    text: N(
      "Su pariente vivo más cercano es el alca común, un ave marina del Atlántico Norte que, a diferencia de ella, sí vuela.",
      "Its closest living relative is the razorbill, a North Atlantic seabird that, unlike the great auk, can fly.",
      "Son plus proche parent vivant est le petit pingouin, oiseau marin de l'Atlantique Nord qui, lui, sait voler.",
      "Il suo parente vivente più stretto è la gazza marina, un uccello marino del Nord Atlantico che, a differenza sua, vola.") },
  { ids: [64], rel: "dasyuromorphs", kind: "ended",
    source: S("Miller et al. (2009), Genome Research: The mitochondrial genome sequence of the Tasmanian tiger", "10.1101/gr.082628.108"),
    text: N(
      "Era el último de su familia y no dejó descendientes. Su ADN lo sitúa en la base de los dasiuromorfos, así que sus parientes vivos más cercanos son el numbat, el demonio de Tasmania y los cuoles.",
      "It was the last of its family and left no descendants. Its DNA places it at the base of the dasyuromorphs, so its closest living relatives are the numbat, the Tasmanian devil and the quolls.",
      "Dernier de sa famille, il n'a pas laissé de descendants. Son ADN le place à la base des dasyuromorphes : ses plus proches parents vivants sont le numbat, le diable de Tasmanie et les chats marsupiaux.",
      "Era l'ultimo della sua famiglia e non ha lasciato discendenti. Il suo DNA lo colloca alla base dei dasiuromorfi, quindi i parenti viventi più stretti sono il numbat, il diavolo della Tasmania e i dasiuri.") },
  { ids: [113], rel: "manedWolf", kind: "closest",
    source: S("Slater et al. (2009), Current Biology: Evolutionary history of the Falklands wolf", "10.1016/j.cub.2009.09.018"),
    text: N(
      "Su ADN muestra que su pariente vivo más cercano es el aguará guazú, el cánido de patas largas de los pastizales de Sudamérica.",
      "Its DNA shows that its closest living relative is the maned wolf, the long-legged canid of South America's grasslands.",
      "Son ADN montre que son plus proche parent vivant est le loup à crinière, le canidé aux longues pattes des prairies d'Amérique du Sud.",
      "Il suo DNA mostra che il parente vivente più stretto è il crisocione, il canide dalle zampe lunghe delle praterie sudamericane.") },
  { ids: [197], rel: "dugong", kind: "closest",
    source: S("Springer et al. (2015), Molecular Phylogenetics and Evolution: Interordinal gene capture, the phylogenetic position of Steller's sea cow", "10.1016/j.ympev.2015.05.022"),
    text: N(
      "Su pariente vivo más cercano es el dugongo, del Índico y el Pacífico occidental; los manatíes están algo más lejos.",
      "Its closest living relative is the dugong of the Indian Ocean and western Pacific; the manatees are a little further away.",
      "Son plus proche parent vivant est le dugong, de l'océan Indien et du Pacifique ouest ; les lamantins sont un peu plus éloignés.",
      "Il suo parente vivente più stretto è il dugongo, dell'oceano Indiano e del Pacifico occidentale; i lamantini sono un po' più lontani.") },
  { ids: [198], rel: "plainsZebra", kind: "species",
    source: S("Leonard et al. (2005), Biology Letters: A rapid loss of stripes: the evolutionary history of the extinct quagga", "10.1098/rsbl.2005.0323"),
    text: N(
      "El cuaga no era una especie aparte: era una subespecie de la cebra común que perdió parte de sus rayas. Su especie sigue viva en África.",
      "The quagga was not a separate species: it was a subspecies of the plains zebra that lost part of its stripes. Its species is still alive in Africa.",
      "Le couagga n'était pas une espèce à part : c'était une sous-espèce du zèbre des plaines qui avait perdu une partie de ses rayures. Son espèce vit toujours en Afrique.",
      "Il quagga non era una specie a sé: era una sottospecie della zebra delle pianure che aveva perso parte delle strisce. La sua specie vive ancora in Africa.") },
  { ids: [199], rel: "bandTailedPigeon", kind: "closest",
    source: S("Johnson et al. (2010), Molecular Phylogenetics and Evolution: The flight of the passenger pigeon", "10.1016/j.ympev.2010.05.010"),
    text: N(
      "No estaba emparentada con la tórtola huilota, como se creía, sino con las palomas americanas del género Patagioenas, como la paloma de collar del oeste de Norteamérica.",
      "It was not related to the mourning dove, as was long believed, but to the New World pigeons of the genus Patagioenas, such as the band-tailed pigeon.",
      "Elle n'était pas apparentée à la tourterelle triste, comme on le croyait, mais aux pigeons américains du genre Patagioenas, comme le pigeon à queue barrée.",
      "Non era imparentato con la tortora lamentosa, come si credeva, ma con i colombi americani del genere Patagioenas, come il colombo dalla coda fasciata.") },
  { ids: [200], rel: "cattle", kind: "descendants",
    source: S("Park et al. (2015), Genome Biology: Genome sequencing of the extinct Eurasian wild aurochs", "10.1186/s13059-015-0790-2"),
    text: N(
      "El uro salvaje se extinguió en 1627, pero el ganado vacuno desciende de él: fue domesticado hace unos 10 000 años en Oriente Próximo y en la India.",
      "The wild aurochs died out in 1627, but domestic cattle descend from it: it was domesticated about 10,000 years ago in the Near East and in India.",
      "L'aurochs sauvage s'est éteint en 1627, mais les bovins domestiques en descendent : il a été domestiqué il y a environ 10 000 ans au Proche-Orient et en Inde.",
      "L'uro selvatico si estinse nel 1627, ma i bovini domestici discendono da lui: fu addomesticato circa 10.000 anni fa nel Vicino Oriente e in India.") },
  { ids: [222], rel: "hawaiianMonkSeal", kind: "closest",
    source: S("Scheel et al. (2014), ZooKeys: Biogeography and taxonomy of extinct and endangered monk seals illuminated by ancient DNA", "10.3897/zookeys.409.6244"),
    text: N(
      "El ADN de museo mostró que su pariente vivo más cercano es la foca monje de Hawái, más que la del Mediterráneo; las dos forman hoy el género Neomonachus.",
      "Museum DNA showed that its closest living relative is the Hawaiian monk seal rather than the Mediterranean one; together they now form the genus Neomonachus.",
      "L'ADN de musée a montré que son plus proche parent vivant est le phoque moine d'Hawaï plutôt que celui de Méditerranée ; ensemble, ils forment le genre Neomonachus.",
      "Il DNA museale ha mostrato che il suo parente vivente più stretto è la foca monaca delle Hawaii, più di quella del Mediterraneo; insieme formano il genere Neomonachus.") },
  { ids: [110], rel: "humans", kind: "closest",
    source: S("Green et al. (2010), Science: A draft sequence of the Neandertal genome", "10.1126/science.1188021"),
    text: N(
      "Los humanos actuales somos sus parientes vivos más cercanos, y algo más: muchas personas fuera de África conservan entre un 1 y un 4 % de ADN neandertal.",
      "Modern humans are its closest living relatives, and more than that: many people outside Africa carry 1 to 4 % Neanderthal DNA.",
      "Les humains actuels sont ses plus proches parents vivants, et plus encore : beaucoup de personnes hors d'Afrique portent 1 à 4 % d'ADN néandertalien.",
      "Gli esseri umani attuali sono i suoi parenti viventi più stretti, e non solo: molte persone fuori dall'Africa portano dall'1 al 4 % di DNA neandertaliano.") },
  { ids: [51], rel: "orangutans", kind: "closest",
    source: S("Welker et al. (2019), Nature: Enamel proteome shows that Gigantopithecus was an early diverging pongine", "10.1038/s41586-019-1728-8"),
    text: N(
      "Las proteínas de su esmalte dental muestran que era un pongino: sus parientes vivos más cercanos son los orangutanes.",
      "Proteins from its tooth enamel show that it was a pongine: its closest living relatives are the orangutans.",
      "Les protéines de son émail dentaire montrent que c'était un ponginé : ses plus proches parents vivants sont les orangs-outans.",
      "Le proteine del suo smalto dentale mostrano che era un pongino: i suoi parenti viventi più stretti sono gli oranghi.") },
  { ids: [108], rel: "sumatranRhino", kind: "closest",
    source: S("Liu et al. (2021), Cell: Ancient and modern genomes unravel the evolutionary history of the rhinoceros family", "10.1016/j.cell.2021.07.032"),
    text: N(
      "Su pariente vivo más cercano es el rinoceronte de Sumatra, el más pequeño y peludo de los rinocerontes actuales.",
      "Its closest living relative is the Sumatran rhinoceros, the smallest and hairiest of today's rhinos.",
      "Son plus proche parent vivant est le rhinocéros de Sumatra, le plus petit et le plus velu des rhinocéros actuels.",
      "Il suo parente vivente più stretto è il rinoceronte di Sumatra, il più piccolo e peloso dei rinoceronti attuali.") },
  { ids: [60], rel: "lion", kind: "closest",
    source: S("de Manuel et al. (2020), PNAS: The evolutionary history of extinct and living lions", "10.1073/pnas.1919423117"),
    text: N(
      "Su pariente vivo más cercano es el león actual; los dos linajes se separaron hace unos 500 000 años.",
      "Its closest living relative is the modern lion; the two lineages split about 500,000 years ago.",
      "Son plus proche parent vivant est le lion actuel ; les deux lignées se sont séparées il y a environ 500 000 ans.",
      "Il suo parente vivente più stretto è il leone attuale; le due linee si separarono circa 500.000 anni fa.") },
  { ids: [193], rel: "spectacledBear", kind: "closest",
    source: S("Mitchell et al. (2016), Biology Letters: Ancient mitochondrial DNA reveals convergent evolution of giant short-faced bears", "10.1098/rsbl.2016.0062"),
    text: N(
      "Su pariente vivo más cercano es el oso de anteojos de los Andes, el último superviviente de los osos de cara corta.",
      "Its closest living relative is the spectacled bear of the Andes, the last survivor of the short-faced bears.",
      "Son plus proche parent vivant est l'ours à lunettes des Andes, dernier survivant des ours à face courte.",
      "Il suo parente vivente più stretto è l'orso dagli occhiali delle Ande, l'ultimo superstite degli orsi dal muso corto.") },
  { ids: [59], rel: "fallowDeer", kind: "closest",
    source: S("Lister et al. (2005), Nature: The phylogenetic position of the 'giant deer' Megaloceros giganteus", "10.1038/nature04134"),
    text: N(
      "Pese a su tamaño, su pariente vivo más cercano es el gamo, un ciervo mediano de Europa y Asia occidental.",
      "Despite its size, its closest living relative is the fallow deer, a medium-sized deer of Europe and western Asia.",
      "Malgré sa taille, son plus proche parent vivant est le daim, un cerf de taille moyenne d'Europe et d'Asie occidentale.",
      "Nonostante le dimensioni, il suo parente vivente più stretto è il daino, un cervo di taglia media d'Europa e Asia occidentale.") },
  { ids: [192], rel: "komodo", kind: "closest",
    source: S("Hocknull et al. (2009), PLoS ONE: Dragon's paradise lost", "10.1371/journal.pone.0007241"),
    text: N(
      "Megalania (Varanus priscus) era un varano, del mismo género que el dragón de Komodo, que también vivió en Australia en aquella época.",
      "Megalania (Varanus priscus) was a monitor lizard, in the same genus as the Komodo dragon, which also lived in Australia at the time.",
      "Megalania (Varanus priscus) était un varan, du même genre que le dragon de Komodo, qui vivait lui aussi en Australie à cette époque.",
      "Megalania (Varanus priscus) era un varano, dello stesso genere del drago di Komodo, che a quel tempo viveva anch'esso in Australia.") },
  { ids: [102], rel: "spermWhale", kind: "closest",
    source: S("Lambert et al. (2010), Nature: The giant bite of a new raptorial sperm whale from the Miocene epoch of Peru", "10.1038/nature09067"),
    text: N(
      "Fue un cachalote cazador con dientes enormes en las dos mandíbulas. Su pariente vivo más cercano es el cachalote actual.",
      "It was a hunting sperm whale with huge teeth in both jaws. Its closest living relative is the modern sperm whale.",
      "C'était un cachalot chasseur aux dents énormes sur les deux mâchoires. Son plus proche parent vivant est le cachalot actuel.",
      "Fu un capodoglio cacciatore con denti enormi in entrambe le mascelle. Il suo parente vivente più stretto è il capodoglio attuale.") },
  { ids: [216], rel: "baleenWhales", kind: "closest",
    source: S("Fitzgerald (2006), Proceedings of the Royal Society B: A bizarre new toothed mysticete from Australia", "10.1098/rspb.2006.3664"),
    text: N(
      "Era una ballena barbada primitiva que aún tenía dientes, antes de que aparecieran las barbas. Sus parientes vivos más cercanos son las ballenas barbadas.",
      "It was an early baleen whale that still had teeth, before baleen appeared. Its closest living relatives are the baleen whales.",
      "C'était une baleine à fanons primitive qui avait encore des dents, avant l'apparition des fanons. Ses plus proches parents vivants sont les baleines à fanons.",
      "Era una balena con i fanoni primitiva che aveva ancora i denti, prima della comparsa dei fanoni. I suoi parenti viventi più stretti sono le balene con i fanoni.") },
  { ids: [224], rel: "baleenWhales", kind: "closest",
    source: S("Fitzgerald (2010), Zoological Journal of the Linnean Society: The morphology and systematics of Mammalodon colliveri", "10.1111/j.1096-3642.2009.00572.x"),
    text: N(
      "Era una ballena barbada primitiva que aún tenía dientes, antes de que aparecieran las barbas. Sus parientes vivos más cercanos son las ballenas barbadas.",
      "It was an early baleen whale that still had teeth, before baleen appeared. Its closest living relatives are the baleen whales.",
      "C'était une baleine à fanons primitive qui avait encore des dents, avant l'apparition des fanons. Ses plus proches parents vivants sont les baleines à fanons.",
      "Era una balena con i fanoni primitiva che aveva ancora i denti, prima della comparsa dei fanoni. I suoi parenti viventi più stretti sono le balene con i fanoni.") },
  { ids: [219], rel: "beluga", kind: "ended",
    source: S("de Muizon (1993), Nature: Walrus-like feeding adaptation in a new cetacean from the Pliocene of Peru", "10.1038/365745a0"),
    text: N(
      "Pese a parecerse a una morsa, era un cetáceo emparentado con la beluga y el narval. Su linaje no dejó descendientes.",
      "Although it looked like a walrus, it was a cetacean related to the beluga and the narwhal. Its lineage left no descendants.",
      "Bien qu'il ressemble à un morse, c'était un cétacé apparenté au béluga et au narval. Sa lignée n'a pas laissé de descendants.",
      "Pur somigliando a un tricheco, era un cetaceo imparentato con il beluga e il narvalo. La sua linea non ha lasciato discendenti.") },
  { ids: [66], rel: "velvetWorms", kind: "closest",
    source: S("Smith y Caron (2015), Nature: Hallucigenia's head and the pharyngeal armature of early ecdysozoans", "10.1038/nature14573"),
    text: N(
      "Hallucigenia era un lobópodo de la rama que lleva a los gusanos aterciopelados, pequeños animales de la hojarasca de los bosques húmedos.",
      "Hallucigenia was a lobopodian on the branch leading to velvet worms, small animals of damp forest leaf litter.",
      "Hallucigenia était un lobopode de la branche qui mène aux onychophores, petits animaux de la litière des forêts humides.",
      "Hallucigenia era un lobopode del ramo che porta agli onicofori, piccoli animali della lettiera delle foreste umide.") },
  { ids: [151], rel: "alligatorids", kind: "ended",
    source: S("Cossette y Brochu (2020), Journal of Vertebrate Paleontology: A systematic review of the giant alligatoroid Deinosuchus", "10.1080/02724634.2020.1767638"),
    text: N(
      "Pese a su nombre de «cocodrilo terrible», era un aligatoroideo: de la rama de los aligátores y caimanes, aunque fuera de su familia actual. No dejó descendientes.",
      "Despite its 'terrible crocodile' name, it was an alligatoroid: on the branch of alligators and caimans, though outside their living family. It left no descendants.",
      "Malgré son nom de « crocodile terrible », c'était un alligatoroïde : de la branche des alligators et caïmans, mais hors de leur famille actuelle. Il n'a pas laissé de descendants.",
      "Nonostante il nome di «coccodrillo terribile», era un alligatoroide: del ramo di alligatori e caimani, ma fuori dalla loro famiglia attuale. Non ha lasciato discendenti.") },
  { ids: [22], rel: "anacondas", kind: "closest",
    source: S("Head et al. (2009), Nature: Giant boid snake from the Palaeocene neotropics", "10.1038/nature07671"),
    text: N(
      "Titanoboa era una boa, de la misma subfamilia que las anacondas y las boas actuales de Sudamérica, sus parientes vivos más cercanos.",
      "Titanoboa was a boa, in the same subfamily as today's anacondas and boas of South America, its closest living relatives.",
      "Titanoboa était un boa, de la même sous-famille que les anacondas et les boas actuels d'Amérique du Sud, ses plus proches parents vivants.",
      "Titanoboa era un boa, della stessa sottofamiglia delle anaconde e dei boa attuali del Sud America, i suoi parenti viventi più stretti.") },
  { ids: [189], rel: "bigHeadedTurtle", kind: "closest",
    source: S("Cadena et al. (2020), Science Advances: The anatomy, paleobiology, and evolutionary relationships of the largest extinct side-necked turtle", "10.1126/sciadv.aay4593"),
    text: N(
      "Era una tortuga de cuello lateral. Su pariente vivo más cercano es la tortuga cabezona del Amazonas, mucho más pequeña.",
      "It was a side-necked turtle. Its closest living relative is the much smaller big-headed Amazon River turtle.",
      "C'était une tortue à cou de côté. Son plus proche parent vivant est la podocnémide à grosse tête, bien plus petite.",
      "Era una tartaruga dal collo laterale. Il suo parente vivente più stretto è la tartaruga testone dell'Amazzonia, molto più piccola.") },
  { ids: [31], rel: "tetrapods", kind: "closest",
    source: S("Daeschler, Shubin y Jenkins (2006), Nature: A Devonian tetrapod-like fish and the evolution of the tetrapod body plan", "10.1038/nature04639"),
    text: N(
      "Tiktaalik está entre los peces y los primeros animales de cuatro patas. Sus parientes vivos más cercanos son los tetrápodos: anfibios, reptiles, aves y mamíferos.",
      "Tiktaalik sits between fish and the first four-legged animals. Its closest living relatives are the tetrapods: amphibians, reptiles, birds and mammals.",
      "Tiktaalik se situe entre les poissons et les premiers animaux à quatre pattes. Ses plus proches parents vivants sont les tétrapodes : amphibiens, reptiles, oiseaux et mammifères.",
      "Tiktaalik sta tra i pesci e i primi animali a quattro zampe. I suoi parenti viventi più stretti sono i tetrapodi: anfibi, rettili, uccelli e mammiferi.") },
  { ids: [15], kind: "alive",
    source: S("Ebert y Compagno (2009), Zootaxa: Chlamydoselachus africana, a new species of frilled shark from southern Africa", "10.11646/zootaxa.2173.1.1"),
    text: N(
      "No se ha extinguido: el tiburón anguila sigue viviendo en aguas profundas de casi todos los océanos, y en 2009 se describió una segunda especie en el sur de África.",
      "It is not extinct: the frilled shark still lives in deep water in almost every ocean, and a second species was described from southern Africa in 2009.",
      "Il n'a pas disparu : le requin-lézard vit toujours dans les eaux profondes de presque tous les océans, et une deuxième espèce a été décrite en Afrique australe en 2009.",
      "Non si è estinto: lo squalo dal collare vive ancora nelle acque profonde di quasi tutti gli oceani, e nel 2009 è stata descritta una seconda specie nell'Africa australe.") },
];

// Foto de Commons a un ancho dado y página del archivo, para acreditarla.
export const relativePhoto = (file, width = 500) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
export const relativePhotoPage = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

// Regla que corresponde a una ficha: primero por id; si no, la del clado más concreto que la contiene.
export function relationFor(animal) {
  if (!animal) return null;
  const id = Number(animal.id);
  const byId = RELATIONS.find((r) => r.ids?.includes(id));
  if (byId) return byId;
  const path = cladePath(animal.clado);
  let best = null;
  let bestDepth = -1;
  RELATIONS.forEach((r) => {
    if (!r.clade) return;
    const depth = path.indexOf(r.clade);
    if (depth < 0 || (r.except && path.includes(r.except))) return;
    if (depth > bestDepth) { best = r; bestDepth = depth; }
  });
  return best;
}
