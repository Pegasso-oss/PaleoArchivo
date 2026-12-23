/**
 * paleomapCoords.js
 * Coordenadas modernas (lon, lat) del lugar de hallazgo fósil de cada animal.
 * GPlates Web Service las reconstruye automáticamente a la posición paleogeográfica
 * correspondiente a cada periodo.
 */

// Región (continente actual) del yacimiento de referencia. La usan la búsqueda avanzada
// y los relacionados; "oceans" marca especies sin un yacimiento continental representativo.
export const REGIONS = ["africa", "asia", "europe", "north-america", "south-america", "oceania", "oceans"];

export const ANIMAL_COORDS = {
  // ── EDIACÁRICO ──────────────────────────────────────────────────────────────
  // Coordenadas modernas de yacimientos representativos, no de especímenes
  // individuales. Fuentes y criterio de selección: docs/datos.md#mapa-de-hallazgos.
  "DICKINSONIA":      { lon: 138.97,  lat: -31.35, region: "oceania", site: "Ediacara Hills, Flinders Ranges, Australia" },
  "CHARNIA":          { lon: -1.24,   lat: 52.69, region: "europe", site: "Bradgate Park, Charnwood Forest, Reino Unido" },
  "SPRIGGINA":        { lon: 138.97,  lat: -31.35, region: "oceania", site: "Ediacara Hills, Flinders Ranges, Australia" },
  "KIMBERELLA":       { lon: 39.7667, lat: 65.55, region: "europe", site: "Zimnie Gory, costa del Mar Blanco, Rusia" },
  "TRIBRACHIDIUM":    { lon: 138.97,  lat: -31.35, region: "oceania", site: "Ediacara Member, Flinders Ranges, Australia" },
  "PTERIDINIUM":      { lon: 16.4997, lat: -26.7322, region: "africa", site: "Nama Group (Seilacher block), Namibia" },
  "CLOUDINA":         { lon: 16.664167, lat: -23.860489, region: "africa", site: "Driedoornvlakte, Nama Group, Namibia" },
  "PALAEOPASCICHNUS": { lon: 39.705,  lat: 65.51, region: "europe", site: "Yelovy Creek, Zimnie Gory, Rusia" },
  "IKARIA":           { lon: 138.1348, lat: -30.8057, region: "oceania", site: "Nilpena Ediacara, Flinders Ranges, Australia" },
  "YORGIA":           { lon: 39.7667, lat: 65.55, region: "europe", site: "Zimnie Gory, costa del Mar Blanco, Rusia" },
  "FRACTOFUSUS":      { lon: -53.16139, lat: 46.62556, region: "north-america", site: "Mistaken Point, Terranova, Canadá" },
  "FUNISIA":          { lon: 138.1348, lat: -30.8057, region: "oceania", site: "Nilpena Ediacara, Flinders Ranges, Australia" },
  // ── CÁMBRICO ────────────────────────────────────────────────────────────────
  "TRILOBITE":         { lon: 103,  lat: 25, region: "asia", site: "Chengjiang, Yunnan, China" },
  "ANOMALOCARIS":      { lon: 103,  lat: 25, region: "asia", site: "Chengjiang, China (también Burgess Shale)" },
  "OPABINIA":          { lon: -116, lat: 51, region: "north-america", site: "Burgess Shale, Columbia Británica, Canadá" },
  "PIKAIA":            { lon: -116, lat: 51, region: "north-america", site: "Burgess Shale, Columbia Británica, Canadá" },
  "MEGACHELICERAX":    { lon: 103,  lat: 25, region: "asia", site: "Chengjiang, Yunnan, China" },
  "HALLUCIGENIA":      { lon: 103,  lat: 25, region: "asia", site: "Chengjiang, China (también Burgess Shale)" },
  "WIWAXIA":           { lon: -116, lat: 51, region: "north-america", site: "Burgess Shale, Canadá" },
  "MARRELLA":          { lon: -116, lat: 51, region: "north-america", site: "Burgess Shale, Canadá (especie tipo)" },
  // ── ORDOVÍCICO ───────────────────────────────────────────────────────────────
  "EURYPTERIDA":       { lon: 15,   lat: 55, region: "europe", site: "Europa / Norteamérica" },
  "CAMEROCERAS":       { lon: -85,  lat: 43, region: "north-america", site: "Ohio / Ontario" },
  "ASTRASPIS":         { lon: -105, lat: 40, region: "north-america", site: "Colorado, USA" },
  "ORTHOCERAS":        { lon: 15,   lat: 55, region: "europe", site: "Escandinavia / Europa" },
  "SACABAMBASPIS":     { lon: -65,  lat: -17, region: "south-america", site: "Bolivia" },
  "PTERYGOTUS":        { lon: -79,  lat: 43, region: "north-america", site: "Ontario, Canadá" },
  // ── SILÚRICO ─────────────────────────────────────────────────────────────────
  "COOKSONIA":         { lon: -4,   lat: 52, region: "europe", site: "Gales, Reino Unido" },
  "PNEUMODESMUS":      { lon: -3,   lat: 56, region: "europe", site: "Escocia" },
  "BIRKENIA":          { lon: -4,   lat: 57, region: "europe", site: "Escocia" },
  "ENTELOGNATHUS":     { lon: 105,  lat: 42, region: "asia", site: "China" },
  "CEPHALASPIS":       { lon: -4,   lat: 52, region: "europe", site: "Gales, Reino Unido" },
  "EURYPTERUS":        { lon: -78.9, lat: 42.9, region: "north-america", site: "Formación Bertie, Nueva York, EE. UU." },
  "MONOGRAPTUS":       { lon: 15,   lat: 50, region: "europe", site: "Europa central" },
  // ── DEVÓNICO ─────────────────────────────────────────────────────────────────
  "DUNKLEOSTEUS":      { lon: -82,  lat: 41, region: "north-america", site: "Ohio, USA" },
  "TIKTAALIK":         { lon: -85,  lat: 75, region: "north-america", site: "Ártico canadiense" },
  "ICHTHYOSTEGA":      { lon: -25,  lat: 72, region: "north-america", site: "Groenlandia" },
  "BOTHRIOLEPIS":      { lon: -66,  lat: 49, region: "north-america", site: "Quebec, Canadá" },
  "CLADOSELACHE":      { lon: -82,  lat: 41, region: "north-america", site: "Ohio, USA" },
  "HYNERPETON":        { lon: -76,  lat: 41, region: "north-america", site: "Pennsylvania, USA" },
  "EUSTHENOPTERON":    { lon: -68,  lat: 49, region: "north-america", site: "Quebec, Canadá" },
  // ── CARBONÍFERO ──────────────────────────────────────────────────────────────
  "MEGANEURA":         { lon: 3,    lat: 46, region: "europe", site: "Francia" },
  "ARTHROPLEURA":      { lon: -2,   lat: 55, region: "europe", site: "Escocia / Norteamérica" },
  "HYLONOMUS":         { lon: -63,  lat: 46, region: "north-america", site: "Nueva Escocia, Canadá" },
  "EDAPHOSAURUS":      { lon: -97,  lat: 35, region: "north-america", site: "Texas, USA" },
  "ERYOPS":            { lon: -97,  lat: 33, region: "north-america", site: "Texas, USA" },
  "PETROLACOSAURUS":   { lon: -96,  lat: 38, region: "north-america", site: "Kansas, USA" },
  "PROTEROGYRINUS":    { lon: -82,  lat: 38, region: "north-america", site: "West Virginia, USA" },
  // ── PÉRMICO ──────────────────────────────────────────────────────────────────
  "DIMETRODON":        { lon: -97,  lat: 35, region: "north-america", site: "Texas / Oklahoma, USA" },
  "MOSCHOPS":          { lon: 25,   lat: -32, region: "africa", site: "Sudáfrica (Cuenca de Karoo)" },
  "GORGONOPS":         { lon: 24,   lat: -33, region: "africa", site: "Sudáfrica (Karoo)" },
  "LYSTROSAURUS":      { lon: 26,   lat: -31, region: "africa", site: "Sudáfrica / India / Antártida" },
  "OPHIACODON":        { lon: -96,  lat: 36, region: "north-america", site: "Texas / New Mexico, USA" },
  "SCUTOSAURUS":       { lon: 54,   lat: 62, region: "europe", site: "Rusia (cuenca del Dvina)" },
  "DICYNODON":         { lon: 25,   lat: -31, region: "africa", site: "Sudáfrica (Karoo)" },
  // ── TRIÁSICO ─────────────────────────────────────────────────────────────────
  "EORAPTOR":          { lon: -68,  lat: -30, region: "south-america", site: "San Juan, Argentina" },
  "COELOPHYSIS":       { lon: -108, lat: 36, region: "north-america", site: "Nuevo México, USA" },
  "POSTOSUCHUS":       { lon: -97,  lat: 32, region: "north-america", site: "Texas, USA" },
  "PLATEOSAURUS":      { lon: 10,   lat: 48, region: "europe", site: "Alemania / Francia / Suiza" },
  // ── JURÁSICO ─────────────────────────────────────────────────────────────────
  "ALLOSAURUS":        { lon: -111, lat: 39, region: "north-america", site: "Utah, USA" },
  "BRACHIOSAURUS":     { lon: -108, lat: 39, region: "north-america", site: "Colorado, USA / Tanzania" },
  "ARCHAEOPTERYX":     { lon: 11,   lat: 49, region: "europe", site: "Baviera, Alemania" },
  "ESTEGOSAURUS":      { lon: -108, lat: 39, region: "north-america", site: "Colorado, USA" },
  "DILOPHOSAURUS":     { lon: -111, lat: 35, region: "north-america", site: "Arizona, USA" },
  "CHLAMYDOSELACHUS":  { lon: -10,  lat: 50, region: "europe", site: "Europa occidental" },
  "DIPLODOCUS":        { lon: -107, lat: 41, region: "north-america", site: "Wyoming, USA" },
  "CERATOSAURUS":      { lon: -110, lat: 39, region: "north-america", site: "Utah / Colorado, USA" },
  "PLIOSAURUS":        { lon: -1,   lat: 52, region: "europe", site: "Oxfordshire, Reino Unido" },
  "COMPSOGNATHUS":     { lon: 12,   lat: 49, region: "europe", site: "Alemania / Francia" },
  "LEEDSICHTHYS":      { lon: -1,   lat: 53, region: "europe", site: "Lincolnshire, Reino Unido" },
  "KENTROSAURUS":      { lon: 39,   lat: -9, region: "africa", site: "Tanzania (Tendaguru)" },
  "MEGALOSAURUS":      { lon: -1,   lat: 52, region: "europe", site: "Oxfordshire, Reino Unido" },
  // ── CRETÁCICO ────────────────────────────────────────────────────────────────
  "AUCASAURUS":        { lon: -68,  lat: -38, region: "south-america", site: "Neuquén, Argentina" },
  "ABELISAURUS":       { lon: -68,  lat: -39, region: "south-america", site: "Río Negro, Argentina" },
  "CARNOTAURUS":       { lon: -68,  lat: -40, region: "south-america", site: "Patagonia, Argentina" },
  "ARGENTINOSAURUS":   { lon: -69,  lat: -39, region: "south-america", site: "Neuquén, Argentina" },
  "MOSASAURUS":        { lon: 5,    lat: 51, region: "europe", site: "Países Bajos / Kansas, USA" },
  // ── PALEOCENO ────────────────────────────────────────────────────────────────
  "TITANOBOA":         { lon: -74,  lat: 11, region: "south-america", site: "Colombia (La Guajira)" },
  "GASTORNIS":         { lon: 2,    lat: 49, region: "europe", site: "Francia / Bélgica / Alemania" },
  "CORYPHODON":        { lon: -105, lat: 41, region: "north-america", site: "Wyoming, USA" },
  "BOVERISUCHUS":      { lon: 11,   lat: 51, region: "europe", site: "Alemania" },
  "CHAMPSOSAURUS":     { lon: -108, lat: 50, region: "north-america", site: "Alberta, Canadá" },
  "PLESIADAPIS":       { lon: 3,    lat: 47, region: "europe", site: "Francia / Colorado, USA" },
  "PHOSPHATHERIUM":    { lon: -5,   lat: 32, region: "africa", site: "Marruecos" },
  // ── EOCENO ───────────────────────────────────────────────────────────────────
  "PAKICETUS":         { lon: 70,   lat: 30, region: "asia", site: "Pakistán / India" },
  "UINTATHERIUM":      { lon: -109, lat: 41, region: "north-america", site: "Utah / Wyoming, USA" },
  "ANDREWSARCHUS":     { lon: 98,   lat: 48, region: "asia", site: "Mongolia" },
  "BASILOSAURUS":      { lon: 30,   lat: 29, region: "africa", site: "Egipto (Wadi Al-Hitan)" },
  "EMBOLOTHERIUM":     { lon: 100,  lat: 46, region: "asia", site: "Mongolia" },
  "HYRACOTHERIUM":     { lon: -110, lat: 42, region: "north-america", site: "Wyoming, USA" },
  "GODINOTIA":         { lon: 8,    lat: 50, region: "europe", site: "Messel, Alemania" },
  // ── OLIGOCENO ────────────────────────────────────────────────────────────────
  "PARACERATHERIUM":   { lon: 65,   lat: 35, region: "asia", site: "Pakistán / China / Mongolia" },
  "ENTELODON":         { lon: 10,   lat: 48, region: "europe", site: "Europa / Asia" },
  "HYAENODON":         { lon: 15,   lat: 48, region: "europe", site: "Europa / Asia / Norteamérica" },
  "MESOHIPPUS":        { lon: -102, lat: 44, region: "north-america", site: "Dakotas, USA" },
  "CHALICOTHERIUM":    { lon: 15,   lat: 48, region: "europe", site: "Europa / Asia" },
  "CYNODICTIS":        { lon: 2,    lat: 47, region: "europe", site: "Francia" },
  "ANTHRACOTHERIUM":   { lon: 15,   lat: 46, region: "europe", site: "Europa / Asia" },
  // ── MIOCENO ──────────────────────────────────────────────────────────────────
  "MEGALODON":         { lon: -40,  lat: 20, region: "oceans", site: "Océanos globales" },
  "GIGANTOPITHECUS":   { lon: 108,  lat: 24, region: "asia", site: "China (Guangxi)" },
  "SIVATHERIUM":       { lon: 77,   lat: 20, region: "asia", site: "India / África oriental" },
  "AMPHICYON":         { lon: 2,    lat: 47, region: "europe", site: "Europa / Norteamérica" },
  "LIVYATAN":          { lon: -75,  lat: -15, region: "south-america", site: "Perú (Formación Pisco)" },
  "MOROPUS":           { lon: -99,  lat: 41, region: "north-america", site: "Nebraska, USA" },
  "CERATOTHERIUM PRAECOX": { lon: 37, lat: 0, region: "africa", site: "África oriental" },
  // ── PLIOCENO ─────────────────────────────────────────────────────────────────
  "MEGATHERIUM":       { lon: -65,  lat: -35, region: "south-america", site: "Argentina / Uruguay" },
  "SMILODON":          { lon: -68,  lat: -35, region: "south-america", site: "Argentina / California" },
  "DINOFELIS":         { lon: 37,   lat: -3, region: "africa", site: "África oriental / Asia" },
  "PHORUSRHACOS":      { lon: -65,  lat: -35, region: "south-america", site: "Argentina (Patagonia)" },
  "MACRAUCHENIA":      { lon: -68,  lat: -38, region: "south-america", site: "Patagonia, Argentina" },
  "TOXODON":           { lon: -64,  lat: -34, region: "south-america", site: "Uruguay / Argentina" },
  "MEGANTEREON":       { lon: 36,   lat: 2, region: "africa", site: "África oriental / Eurasia" },
  // ── PLEISTOCENO ──────────────────────────────────────────────────────────────
  "MAMMUTHUS":         { lon: 100,  lat: 65, region: "asia", site: "Siberia / Norteamérica" },
  "MEGALOCEROS":       { lon: -8,   lat: 53, region: "europe", site: "Irlanda / Europa" },
  "PANTHERA SPELAEA":  { lon: 30,   lat: 50, region: "europe", site: "Europa / Siberia" },
  "DEINOTHERIUM":      { lon: 37,   lat: 1, region: "africa", site: "África oriental" },
  "COELODONTA":        { lon: 90,   lat: 55, region: "asia", site: "Siberia / Europa" },
  "GLYPTODON":         { lon: -64,  lat: -34, region: "south-america", site: "Argentina / Uruguay" },
  "HOMO NEANDERTHALENSIS": { lon: 12, lat: 45, region: "europe", site: "Europa / Oriente Medio" },
  // ── HOLOCENO ─────────────────────────────────────────────────────────────────
  "ALCA GIGANTE":      { lon: -23,  lat: 65, region: "europe", site: "Islandia / Atlántico Norte" },
  "DODO":              { lon: 57,   lat: -20, region: "africa", site: "Isla Mauricio" },
  "TIGRE DE TASMANIA": { lon: 147,  lat: -42, region: "oceania", site: "Tasmania, Australia" },
  "MAMUT DE WRANGEL":  { lon: -179.5, lat: 71.2, region: "asia", site: "Isla de Wrangel, Rusia" },
  "MOA GIGANTE":       { lon: 172,  lat: -43, region: "oceania", site: "Nueva Zelanda" },
  "PÁJARO ELEFANTE":   { lon: 47,   lat: -20, region: "africa", site: "Madagascar" },
  "LOBO DE LAS MALVINAS": { lon: -59,  lat: -51, region: "south-america", site: "Islas Malvinas" },
  // ── AMPLIACIÓN v0.6 (yacimientos de referencia; región calculada con scripts de docs/datos.md) ──
  "HERRERASAURUS": { lon: -67.9, lat: -30.0, region: "south-america", site: "Ischigualasto, San Juan, Argentina" },
  "NOTHOSAURUS": { lon: 9.9, lat: 49.8, region: "europe", site: "Muschelkalk, Baviera, Alemania" },
  "SHONISAURUS": { lon: -117.6, lat: 38.9, region: "north-america", site: "Berlin-Ichthyosaur, Nevada, EE. UU." },
  "TANYSTROPHEUS": { lon: 8.95, lat: 45.9, region: "europe", site: "Monte San Giorgio, Suiza" },
  "DESMATOSUCHUS": { lon: -109.8, lat: 35.1, region: "north-america", site: "Bosque Petrificado, Arizona, EE. UU." },
  "PLACERIAS": { lon: -109.6, lat: 34.5, region: "north-america", site: "Cantera Placerias, Arizona, EE. UU." },
  "CYNOGNATHUS": { lon: 26.5, lat: -31.0, region: "africa", site: "Cuenca del Karoo, Sudáfrica" },
  "EUDIMORPHODON": { lon: 9.65, lat: 45.75, region: "europe", site: "Cene, Bérgamo, Italia" },
  "BRONTOSAURUS": { lon: -106.3, lat: 41.9, region: "north-america", site: "Como Bluff, Wyoming, EE. UU." },
  "OPHTHALMOSAURUS": { lon: -0.25, lat: 52.57, region: "europe", site: "Peterborough, Inglaterra, Reino Unido" },
  "RHAMPHORHYNCHUS": { lon: 11.0, lat: 48.9, region: "europe", site: "Solnhofen, Baviera, Alemania" },
  "SCELIDOSAURUS": { lon: -2.9, lat: 50.73, region: "europe", site: "Charmouth, Dorset, Reino Unido" },
  "TYRANNOSAURUS": { lon: -106.9, lat: 47.6, region: "north-america", site: "Hell Creek, Montana, EE. UU." },
  "TRICERATOPS": { lon: -104.6, lat: 46.0, region: "north-america", site: "Hell Creek, Dakota del Norte, EE. UU." },
  "VELOCIRAPTOR": { lon: 103.7, lat: 44.15, region: "asia", site: "Flaming Cliffs, Gobi, Mongolia" },
  "SPINOSAURUS": { lon: -4.4, lat: 31.1, region: "africa", site: "Kem Kem, Marruecos" },
  "IGUANODON": { lon: 3.73, lat: 50.43, region: "europe", site: "Bernissart, Bélgica" },
  "ANKYLOSAURUS": { lon: -106.5, lat: 47.4, region: "north-america", site: "Hell Creek, Montana, EE. UU." },
  "PACHYCEPHALOSAURUS": { lon: -105.5, lat: 46.2, region: "north-america", site: "Hell Creek, Montana, EE. UU." },
  "PARASAUROLOPHUS": { lon: -111.5, lat: 50.75, region: "north-america", site: "Dinosaur Provincial Park, Alberta, Canadá" },
  "GIGANOTOSAURUS": { lon: -68.9, lat: -39.1, region: "south-america", site: "Villa El Chocón, Neuquén, Argentina" },
  "DEINONYCHUS": { lon: -108.0, lat: 45.2, region: "north-america", site: "Formación Cloverly, Montana, EE. UU." },
  "QUETZALCOATLUS": { lon: -103.2, lat: 29.3, region: "north-america", site: "Big Bend, Texas, EE. UU." },
  "PTERANODON": { lon: -100.5, lat: 38.9, region: "north-america", site: "Formación Niobrara, Kansas, EE. UU." },
  "ELASMOSAURUS": { lon: -101.5, lat: 38.9, region: "north-america", site: "Kansas, EE. UU." },
  "EDMONTOSAURUS": { lon: -103.0, lat: 46.2, region: "north-america", site: "Hell Creek, Dakota del Norte, EE. UU." },
  "THERIZINOSAURUS": { lon: 101.0, lat: 43.5, region: "asia", site: "Formación Nemegt, Gobi, Mongolia" },
  "OVIRAPTOR": { lon: 103.7, lat: 44.15, region: "asia", site: "Flaming Cliffs, Gobi, Mongolia" },
  "PROTOCERATOPS": { lon: 103.7, lat: 44.2, region: "asia", site: "Flaming Cliffs, Gobi, Mongolia" },
  "DEINOSUCHUS": { lon: -103.3, lat: 29.4, region: "north-america", site: "Big Bend, Texas, EE. UU." },
  "ARCHELON": { lon: -102.0, lat: 44.0, region: "north-america", site: "Lutita Pierre, Dakota del Sur, EE. UU." },
  "MICRORAPTOR": { lon: 120.4, lat: 41.6, region: "asia", site: "Liaoning, China" },
  "ISOTELUS": { lon: -84.5, lat: 39.1, region: "north-america", site: "Cincinnati, Ohio, EE. UU." },
  "AEGIROCASSIS": { lon: -5.9, lat: 30.7, region: "africa", site: "Fezouata, Zagora, Marruecos" },
  "PROMISSUM": { lon: 19.0, lat: -32.3, region: "africa", site: "Lutita Soom, Cederberg, Sudáfrica" },
  "SLIMONIA": { lon: -3.9, lat: 55.6, region: "europe", site: "Lesmahagow, Escocia, Reino Unido" },
  "PROTOTAXITES": { lon: -64.5, lat: 48.9, region: "north-america", site: "Gaspé, Quebec, Canadá" },
  "GUIYU": { lon: 103.8, lat: 25.5, region: "asia", site: "Qujing, Yunnan, China" },
  "HYNERIA": { lon: -76.6, lat: 41.3, region: "north-america", site: "Red Hill, Pensilvania, EE. UU." },
  "ACANTHOSTEGA": { lon: -23.5, lat: 72.5, region: "north-america", site: "Este de Groenlandia" },
  "STETHACANTHUS": { lon: -108.7, lat: 46.8, region: "north-america", site: "Bear Gulch, Montana, EE. UU." },
  "JAEKELOPTERUS": { lon: 7.6, lat: 50.3, region: "europe", site: "Willwerath, Renania, Alemania" },
  "PULMONOSCORPIUS": { lon: -3.6, lat: 55.9, region: "europe", site: "East Kirkton, Escocia, Reino Unido" },
  "CRASSIGYRINUS": { lon: -3.9, lat: 55.9, region: "europe", site: "Cowdenbeath, Escocia, Reino Unido" },
  "AMPHIBAMUS": { lon: -88.2, lat: 41.2, region: "north-america", site: "Mazon Creek, Illinois, EE. UU." },
  "HELICOPRION": { lon: -111.8, lat: 42.7, region: "north-america", site: "Formación Phosphoria, Idaho, EE. UU." },
  "DIPLOCAULUS": { lon: -99.0, lat: 33.6, region: "north-america", site: "Lechos rojos, Texas, EE. UU." },
  "INOSTRANCEVIA": { lon: 44.0, lat: 63.4, region: "europe", site: "Sokolki, Dvina Septentrional, Rusia" },
  "ESTEMMENOSUCHUS": { lon: 56.0, lat: 58.0, region: "europe", site: "Óblast de Perm, Rusia" },
  "HAIKOUICHTHYS": { lon: 102.8, lat: 24.7, region: "asia", site: "Haikou, Chengjiang, Yunnan, China" },
  "WAPTIA": { lon: -116.5, lat: 51.4, region: "north-america", site: "Esquisto de Burgess, Columbia Británica, Canadá" },
  "LEANCHOILIA": { lon: -116.5, lat: 51.4, region: "north-america", site: "Esquisto de Burgess, Columbia Británica, Canadá" },
  "PURGATORIUS": { lon: -106.9, lat: 47.6, region: "north-america", site: "Garbani, Montana, EE. UU." },
  "PANTOLAMBDA": { lon: -107.5, lat: 36.3, region: "north-america", site: "Cuenca de San Juan, Nuevo México, EE. UU." },
  "ECTOCONUS": { lon: -107.6, lat: 36.4, region: "north-america", site: "Cuenca de San Juan, Nuevo México, EE. UU." },
  "AMBULOCETUS": { lon: 72.5, lat: 33.6, region: "asia", site: "Kala Chitta, Punjab, Pakistán" },
  "DARWINIUS": { lon: 8.75, lat: 49.92, region: "europe", site: "Pozo de Messel, Hesse, Alemania" },
  "ARSINOITHERIUM": { lon: 30.6, lat: 29.6, region: "africa", site: "Fayum, Egipto" },
  "ICARONYCTERIS": { lon: -110.7, lat: 41.8, region: "north-america", site: "Fossil Butte, Wyoming, EE. UU." },
  "AEGYPTOPITHECUS": { lon: 30.6, lat: 29.6, region: "africa", site: "Fayum, Egipto" },
  "ARCHAEOTHERIUM": { lon: -102.2, lat: 43.9, region: "north-america", site: "Badlands, Dakota del Sur, EE. UU." },
  "HOPLOPHONEUS": { lon: -102.3, lat: 43.8, region: "north-america", site: "Badlands, Dakota del Sur, EE. UU." },
  "ARGENTAVIS": { lon: -63.0, lat: -37.0, region: "south-america", site: "Provincia de La Pampa, Argentina" },
  "GOMPHOTHERIUM": { lon: 11.0, lat: 48.5, region: "europe", site: "Baviera, Alemania" },
  "PURUSSAURUS": { lon: -68.0, lat: -9.0, region: "south-america", site: "Río Purus, Acre, Brasil" },
  "HIPPARION": { lon: 23.8, lat: 38.1, region: "europe", site: "Pikermi, Grecia" },
  "AUSTRALOPITHECUS": { lon: 40.5, lat: 11.1, region: "africa", site: "Hadar, Afar, Etiopía" },
  "STUPENDEMYS": { lon: -70.27, lat: 11.2, region: "south-america", site: "Urumaco, Falcón, Venezuela" },
  "HOMOTHERIUM": { lon: -98.4, lat: 29.6, region: "north-america", site: "Cueva Friesenhahn, Texas, EE. UU." },
  "DIPROTODON": { lon: 140.1, lat: -29.7, region: "oceania", site: "Lago Callabonna, Australia Meridional" },
  "MEGALANIA": { lon: 151.5, lat: -27.5, region: "oceania", site: "Darling Downs, Queensland, Australia" },
  "ARCTODUS": { lon: -118.36, lat: 34.06, region: "north-america", site: "Rancho La Brea, California, EE. UU." },
  "MAMMUT": { lon: -74.0, lat: 41.4, region: "north-america", site: "Valle del Hudson, Nueva York, EE. UU." },
  "THYLACOLEO": { lon: 140.8, lat: -37.0, region: "oceania", site: "Naracoorte, Australia Meridional" },
  "CASTOROIDES": { lon: -84.0, lat: 40.0, region: "north-america", site: "Ohio, EE. UU." },
  "VACA MARINA DE STELLER": { lon: 166.0, lat: 55.0, region: "asia", site: "Islas del Comandante, Rusia" },
  "CUAGA": { lon: 24.0, lat: -31.0, region: "africa", site: "Karoo, Sudáfrica" },
  "PALOMA MIGRATORIA": { lon: -84.5, lat: 39.1, region: "north-america", site: "Zoo de Cincinnati, Ohio, EE. UU." },
  "URO": { lon: 20.55, lat: 52.08, region: "europe", site: "Jaktorów, Polonia" },
};

/**
 * Devuelve los hallazgos de un array de animales del catálogo
 * con sus coordenadas de hallazgo modernas.
 * Los animales sin coordenadas conocidas se omiten.
 */
export function getHallazgosForAnimals(animals) {
  return animals
    .map(a => {
      const coords = ANIMAL_COORDS[a.nombre.toUpperCase()];
      if (!coords) return null;
      return {
        nombre: a.nombre,
        id: a.id,
        lon: coords.lon,
        lat: coords.lat,
      };
    })
    .filter(Boolean);
}

export const getAnimalCoords = (animal) => ANIMAL_COORDS[animal?.nombre?.toLocaleUpperCase("es")];
