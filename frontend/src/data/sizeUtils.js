// src/data/sizeUtils.js
// Conversión de las medidas de texto del catálogo ("2.5 metros", "5 - 50 cm", "1 mm - 1.4 m") a metros.

const UNIT_TO_M = { mm: 0.001, cm: 0.01, m: 1 };

// Devuelve el valor máximo en metros, o null si el texto no contiene ninguna cifra.
// Un número sin unidad toma la unidad del siguiente número ("5 - 50 cm" → cm); por defecto, metros.
function parseParts(text) {
  if (!text) return [];
  const parts = [...String(text).toLowerCase().matchAll(/(\d+(?:[.,]\d+)?)\s*(mm|cm|m)?/g)]
    .map(([, num, unit]) => ({ value: parseFloat(num.replace(",", ".")), unit }));
  let nextUnit = "m";
  for (let i = parts.length - 1; i >= 0; i -= 1) {
    if (parts[i].unit) nextUnit = parts[i].unit;
    else parts[i].unit = nextUnit;
  }
  return parts;
}

export function parseSizeMeters(text) {
  const parts = parseParts(text);
  if (!parts.length) return null;
  return Math.max(...parts.map(({ value, unit }) => value * UNIT_TO_M[unit]));
}

// Medida lista para mostrar en el idioma activo: "7.4 - 9 metros" → "7,4 – 9 m" (es) / "7.4 – 9 m" (en).
// Las unidades se muestran con su símbolo SI, igual en los 4 idiomas.
export function formatMeasure(text, language) {
  let parts = parseParts(text);
  if (!parts.length) return text;
  // "0.85 metros" se lee mejor como "85 cm" y "0.005 metros" como "5 mm".
  if (parts.every((p) => p.unit === "m")) {
    const max = Math.max(...parts.map((p) => p.value));
    const unit = max < 0.01 ? "mm" : max < 1 ? "cm" : "m";
    parts = parts.map((p) => ({ value: (p.value * UNIT_TO_M.m) / UNIT_TO_M[unit], unit }));
  }
  const fmt = new Intl.NumberFormat(language, { maximumFractionDigits: 3 });
  const sameUnit = parts.every((p) => p.unit === parts[0].unit);
  return sameUnit
    ? `${parts.map((p) => fmt.format(p.value)).join(" – ")} ${parts[0].unit}`
    : parts.map((p) => `${fmt.format(p.value)} ${p.unit}`).join(" – ");
}

// Categorías de tamaño por longitud máxima (m): pequeño < 1 ≤ mediano < 5 ≤ grande < 12 ≤ gigante.
export function getSizeCategory(longitud) {
  const metros = parseSizeMeters(longitud);
  if (metros === null) return null;
  if (metros < 1) return "pequeño";
  if (metros < 5) return "mediano";
  if (metros < 12) return "grande";
  return "gigante";
}
