// src/components/SizeScale.jsx
// Escala de tamaño de la ficha: el animal junto a una referencia humana a la misma escala.
// Animales pequeños (< 60 cm) se comparan con una mano; el resto, con una persona. Quien escribe su
// altura ve la persona a su medida ("Tú frente a él"); se guarda en este navegador.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Ruler, ArrowRight } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { parseSizeMeters } from "../data/sizeUtils";

// Todas las coordenadas del SVG van en centímetros, con el suelo en y = 0.
const PERSON = { length: 175, width: 46 };
const HAND = { length: 19, width: 10 };
const HAND_THRESHOLD_CM = 60;
const HEIGHT_KEY = "paleo.userHeight";
const MIN_HEIGHT = 50;
const MAX_HEIGHT = 250;

function readHeight() {
  try {
    const value = Number(localStorage.getItem(HEIGHT_KEY));
    return value >= MIN_HEIGHT && value <= MAX_HEIGHT ? value : null;
  } catch {
    return null;
  }
}

function saveHeight(value) {
  try {
    if (value) localStorage.setItem(HEIGHT_KEY, String(value));
    else localStorage.removeItem(HEIGHT_KEY);
  } catch {
    // sin almacenamiento, la altura dura lo que la página
  }
}

// La silueta está dibujada para 1,75 m; `scale` la lleva a otra altura.
function PersonSilhouette({ x, fill, scale = 1 }) {
  return (
    <g transform={`translate(${x} 0) scale(${scale})`} fill={fill}>
      <circle cx="23" cy="-163" r="12" />
      <rect x="11" y="-149" width="24" height="62" rx="8" />
      <rect x="2" y="-146" width="8" height="58" rx="4" />
      <rect x="36" y="-146" width="8" height="58" rx="4" />
      <rect x="12" y="-90" width="10" height="90" rx="4" />
      <rect x="24" y="-90" width="10" height="90" rx="4" />
    </g>
  );
}

function HandSilhouette({ x, fill }) {
  const fingers = [[0.2, 7], [1.9, 8.5], [3.6, 8], [5.3, 6.5]];
  return (
    <g transform={`translate(${x} 0)`} fill={fill}>
      <rect x="0" y="-10.5" width="7.6" height="10.5" rx="2" />
      {fingers.map(([fx, h]) => <rect key={fx} x={fx} y={-10 - h} width="1.6" height={h} rx="0.8" />)}
      <rect x="7.4" y="-10" width="1.8" height="5.5" rx="0.9" transform="rotate(30 8.3 -4.5)" />
    </g>
  );
}

function formatLength(cm, language) {
  const fmt = (value, digits) => new Intl.NumberFormat(language, { maximumFractionDigits: digits }).format(value);
  if (cm >= 100) return `${fmt(cm / 100, 2)} m`;
  if (cm >= 1) return `${fmt(cm, 1)} cm`;
  return `${fmt(cm * 10, 1)} mm`;
}

export default function SizeScale({ animal, hex }) {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const dd = tSection("dinoDetail");
  const isLight = theme === "light";
  const [userHeight, setUserHeight] = useState(readHeight);
  const [draft, setDraft] = useState(() => (readHeight() ? String(readHeight()) : ""));
  const [heightError, setHeightError] = useState("");

  const applyHeight = (e) => {
    e.preventDefault();
    if (!draft.trim()) { setUserHeight(null); saveHeight(null); setHeightError(""); return; }
    const value = Math.round(Number(draft.replace(",", ".")));
    if (!(value >= MIN_HEIGHT && value <= MAX_HEIGHT)) {
      setHeightError(dd.scaleHeightError.replace("{min}", MIN_HEIGHT).replace("{max}", MAX_HEIGHT));
      return;
    }
    setUserHeight(value); saveHeight(value); setHeightError(""); setDraft(String(value));
  };

  const lengthM = parseSizeMeters(animal.longitud);
  if (!lengthM) return null; // el validador exige longitud; sin cifra no hay escala que dibujar
  const heightM = parseSizeMeters(animal.altura);

  const L = lengthM * 100;
  const H = heightM ? heightM * 100 : null;
  const useHand = Math.max(L, H ?? 0) < HAND_THRESHOLD_CM;
  const personScale = userHeight ? userHeight / PERSON.length : 1;
  const person = { length: PERSON.length * personScale, width: PERSON.width * personScale };
  const ref = useHand ? HAND : person;
  const refLabel = useHand ? dd.scaleRefHand
    : userHeight ? dd.scaleRefYou.replace("{size}", formatLength(userHeight, language)) : dd.scaleRefPerson;

  const tallest = Math.max(ref.length, H ?? 0);
  const pad = Math.max(ref.width, L) * 0.06;
  const gap = Math.max(ref.width * 0.6, L * 0.06);
  const animalX = pad + ref.width + gap;
  const viewW = animalX + L + pad;
  const viewH = tallest * 1.12;
  const barH = H ?? viewH * 0.06;

  const ratio = L >= ref.length ? L / ref.length : ref.length / L;
  const n = new Intl.NumberFormat(language, { maximumFractionDigits: ratio >= 10 ? 0 : 1 }).format(ratio);
  // Por debajo de 1,05 la proporción se redondearía a "1 veces": se dice que miden más o menos lo mismo.
  const sentence = (ratio < 1.05 ? dd.scaleSimilar : L >= ref.length ? dd.scaleBigger : dd.scaleSmaller)
    .replace("{size}", formatLength(L, language))
    .replace("{n}", n)
    .replace("{ref}", refLabel);

  const refFill = isLight ? "#a8a29e" : "#57534e";
  const ground = isLight ? "#d6d3d1" : "#2a2520";

  return (
    <div className={`rounded-xl border overflow-hidden ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
      <div className="px-5 py-3.5 flex items-center gap-2"
        style={{ background: `linear-gradient(90deg, ${hex}12 0%, transparent 70%)`, borderBottom: `1px solid ${hex}18` }}>
        <Ruler size={12} style={{ color: hex }} />
        <span className="font-mono text-[14px] font-black uppercase tracking-[0.25em]" style={{ color: hex }}>
          {dd.sizeScale}
        </span>
        <Link to={`/desfile?ids=${animal.id}`}
          className="ml-auto flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest hover:underline" style={{ color: hex }}>
          {dd.scaleParade} <ArrowRight size={11} />
        </Link>
      </div>
      <div className="px-5 pt-5 pb-4">
        <svg role="img" aria-label={H ? sentence : `${sentence} ${dd.scaleNoHeight}`}
          viewBox={`0 ${-viewH} ${viewW} ${viewH}`} preserveAspectRatio="xMidYMax meet"
          className="w-full max-h-36" style={{ aspectRatio: `${viewW} / ${viewH}` }}>
          {useHand ? <HandSilhouette x={pad} fill={refFill} /> : <PersonSilhouette x={pad} fill={refFill} scale={personScale} />}
          <rect x={animalX} y={-barH} width={L} height={barH} rx={Math.min(L, barH) * 0.15}
            fill={`${hex}33`} stroke={hex} strokeWidth="2" vectorEffect="non-scaling-stroke"
            strokeDasharray={H ? undefined : "6 4"} />
          <line x1="0" y1="0" x2={viewW} y2="0" stroke={ground} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className={`font-mono text-[12px] leading-relaxed mt-3 ${isLight ? "text-stone-600" : "text-stone-300"}`}>{sentence}</p>
        {!H && (
          <p className={`font-mono text-[11px] mt-1 ${isLight ? "text-stone-400" : "text-stone-600"}`}>{dd.scaleNoHeight}</p>
        )}
        {!useHand && (
          <form onSubmit={applyHeight} className="flex flex-wrap items-center gap-2 mt-3">
            <label htmlFor="user-height" className={`font-mono text-[11px] uppercase tracking-widest ${isLight ? "text-stone-500" : "text-stone-500"}`}>
              {dd.scaleYourHeight}
            </label>
            <input id="user-height" type="number" inputMode="numeric" min={MIN_HEIGHT} max={MAX_HEIGHT} step="1"
              value={draft} onChange={(e) => { setDraft(e.target.value); setHeightError(""); }}
              placeholder="175" aria-describedby="user-height-error"
              className={`w-20 px-2 py-1 rounded-lg border font-mono text-xs bg-transparent outline-none focus:border-current
                ${isLight ? "border-stone-200 text-stone-800" : "border-white/10 text-stone-200"}`} style={{ color: hex }} />
            <span className={`font-mono text-[11px] ${isLight ? "text-stone-400" : "text-stone-500"}`}>cm</span>
            <button type="submit" className="font-mono text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-lg border hover:opacity-80"
              style={{ borderColor: `${hex}50`, color: hex }}>{dd.scaleApply}</button>
            <span id="user-height-error" aria-live="polite" className="font-mono text-[11px] text-red-400">{heightError}</span>
          </form>
        )}
      </div>
    </div>
  );
}
