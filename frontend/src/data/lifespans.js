// src/data/lifespans.js
// «¿Quién convivió con quién?» (v0.13): cuándo apareció cada ficha. El final sale del catálogo
// (`extincion`, con sus fuentes); aquí solo se guarda el comienzo, en millones de años, y de dónde sale:
//   "a"  una cifra del artículo de la ficha ("vivió hace entre unos 155 y 143 millones de años")
//   "t"  una etapa que nombra el artículo ("del Devónico superior"), pasada a millones de años con la
//        tabla cronoestratigráfica internacional (ICS, v2023/09)
//   "s"  la edad del yacimiento de data/sites.js en el que se halló
//   "p"  solo se sabe su período: el comienzo del período, y la página lo marca como aproximado
// Formato y reglas en docs/datos.md (Convivencia).
import { ERAS } from "./timelineData.js";

export const APPEARANCES = {
  // Ediacárico
  114: [555, "a"], 115: [570, "a"], 116: [559, "a"], 117: [558, "a"], 118: [555, "s"], 119: [567, "a"],
  120: [550, "a"], 121: [580, "a"], 201: [560, "a"], 202: [555, "a"], 203: [565, "a"], 204: [555, "a"],
  205: [555, "a"], 206: [555, "a"], 207: [560, "a"], 208: [549, "a"],
  // Cámbrico
  1: [521, "a"], 2: [518, "s"], 3: [505, "a"], 4: [505, "a"], 5: [500, "a"], 66: [518, "s"], 67: [518, "s"],
  68: [508, "s"], 171: [518, "a"], 172: [510, "a"], 173: [518, "s"], 220: [508, "a"], 221: [518, "s"],
  // Ordovícico
  6: [480, "a"], 7: [453, "t"], 8: [485, "p"], 69: [470, "t"], 70: [470, "a"], 154: [470, "t"], 155: [480, "a"],
  156: [445, "t"], 213: [453, "a"], 214: [467, "a"],
  // Silúrico
  26: [433, "a"], 27: [428, "a"], 28: [433, "t"], 29: [419, "a"], 73: [432, "a"], 74: [444, "p"], 157: [430, "a"],
  158: [427, "t"], 159: [425, "a"], 71: [433, "t"], 218: [437, "a"],
  // Devónico
  30: [382, "a"], 31: [375, "a"], 32: [383, "t"], 33: [419, "p"], 75: [383, "t"], 76: [361, "a"], 77: [385, "a"],
  160: [372, "t"], 161: [365, "a"], 162: [383, "t"], 163: [408, "t"], 72: [419, "t"], 225: [410.8, "t"],
  226: [387.7, "t"], 227: [385, "a"],
  // Carbonífero
  34: [304, "a"], 35: [344, "a"], 36: [318, "a"], 37: [303, "a"], 78: [307, "t"], 79: [305, "a"], 80: [331, "a"],
  164: [341, "a"], 165: [359, "t"], 166: [323, "t"], 217: [313, "a"],
  228: [359, "a"], 229: [360, "a"],
  // Pérmico
  38: [294, "a"], 39: [264, "a"], 40: [260, "a"], 41: [252, "a"], 81: [307, "t"], 82: [259, "a"], 83: [259, "t"],
  167: [290, "a"], 168: [307, "t"], 169: [259, "t"], 170: [267, "a"], 223: [262, "a"],
  230: [330.9, "t"], 231: [299, "p"],
  // Triásico
  9: [231, "a"], 84: [215, "a"], 85: [237, "t"], 86: [237, "t"], 122: [231, "a"], 123: [245, "a"], 124: [227, "a"],
  125: [245, "a"], 126: [237, "t"], 127: [230, "a"], 128: [247, "t"], 129: [219, "a"],
  232: [251.9, "t"],
  // Jurásico
  10: [155, "a"], 11: [155, "a"], 12: [150, "a"], 13: [155, "a"], 14: [196, "a"], 16: [152, "a"], 17: [156, "a"],
  18: [161, "t"], 19: [150, "a"], 87: [165, "a"], 88: [152, "a"], 89: [166, "a"], 130: [156, "a"], 131: [174, "t"],
  132: [161, "t"], 133: [191, "a"],
  // Cretácico
  20: [83, "a"], 21: [83, "a"], 90: [69, "a"], 91: [95, "a"], 92: [82, "a"], 134: [69, "a"], 135: [69, "a"],
  136: [75, "a"], 137: [100, "a"], 138: [130, "a"], 139: [68, "a"], 140: [72.1, "t"], 141: [76.5, "a"],
  142: [110, "a"], 143: [115, "a"], 144: [67, "a"], 145: [88, "a"], 146: [80.5, "a"], 147: [73, "a"],
  148: [72.1, "t"], 149: [75, "a"], 150: [75, "a"], 151: [82, "a"], 152: [80, "a"], 153: [125, "a"], 15: [95, "a"],
  233: [125, "a"], 234: [130, "a"],
  // Paleoceno
  22: [60, "a"], 23: [60, "a"], 24: [59.2, "t"], 93: [72.1, "t"], 94: [66, "p"], 95: [56, "a"], 174: [65.9, "a"],
  175: [61.6, "t"], 176: [66, "a"], 215: [66, "t"],
  // Eoceno
  42: [50, "a"], 43: [50, "a"], 44: [47.8, "a"], 45: [41, "a"], 96: [37.7, "t"], 97: [56, "t"], 98: [45, "a"],
  177: [48, "a"], 178: [47, "a"], 179: [36, "a"], 180: [52, "a"], 25: [56, "t"],
  235: [49, "a"], 236: [100.5, "t"],
  // Oligoceno
  46: [34, "a"], 47: [37, "a"], 48: [38, "a"], 49: [37, "a"], 100: [37, "a"], 101: [47.8, "t"], 181: [30.2, "a"],
  182: [35, "a"], 183: [35.7, "a"], 216: [25, "a"], 224: [25.7, "a"],
  // Mioceno
  50: [23, "a"], 52: [7, "a"], 53: [22, "a"], 102: [9.9, "a"], 103: [20.4, "a"], 104: [7, "a"], 184: [9, "a"],
  185: [19.5, "a"], 186: [23, "p"], 187: [10, "a"], 99: [23, "a"], 57: [18, "a"], 189: [13, "a"], 219: [9.6, "a"],
  // Plioceno
  56: [7, "a"], 105: [3.6, "t"], 106: [5.33, "t"], 107: [3.6, "t"], 188: [4.2, "a"], 190: [4.2, "a"], 209: [5, "a"],
  210: [4.4, "a"], 211: [7, "a"], 212: [3.9, "a"],
  // Pleistoceno
  58: [0.8, "a"], 59: [0.4, "a"], 60: [0.7, "a"], 61: [16, "t"], 108: [0.45, "a"], 109: [3.2, "a"], 110: [0.24, "a"],
  191: [1, "a"], 192: [2.6, "p"], 193: [2.6, "a"], 194: [2.6, "p"], 195: [2, "a"], 196: [2.6, "p"], 51: [2, "a"],
  54: [3.6, "a"], 55: [2.5, "a"],
  // Holoceno: los artículos cuentan su extinción, no su aparición
  62: [0.0117, "p"], 63: [0.0117, "p"], 64: [0.0117, "p"], 65: [0.0117, "p"], 111: [0.0117, "p"], 112: [0.0117, "p"],
  113: [0.0117, "p"], 197: [0.0117, "p"], 198: [0.0117, "p"], 199: [0.0117, "p"], 200: [0.0117, "p"], 222: [0.0117, "p"],
};

export const BASES = ["a", "t", "s", "p"];
export const THIS_YEAR = 2026;

// Final en millones de años a partir de `extincion` ({ ma } o { year }, con años negativos antes de Cristo).
export function endMa(animal) {
  const ext = animal?.extincion;
  if (animal?.estado === "VIVO" || !ext) return 0;
  if (typeof ext.ma === "number") return ext.ma;
  if (typeof ext.year === "number") return (THIS_YEAR - ext.year) / 1e6;
  return null;
}

export const PERIOD_START = Object.fromEntries(ERAS.flatMap((e) => e.periodos.map((p) => [p.nombre, p.inicio])));

// { from, to, basis, alive } en millones de años, o null si la ficha no tiene datos.
export function lifespan(animal) {
  const entry = APPEARANCES[Number(animal?.id)];
  const to = endMa(animal);
  if (!entry || to === null) return null;
  return { from: entry[0], to, basis: entry[1], alive: to === 0 };
}
