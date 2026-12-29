// src/pages/FoodWebPage.jsx
// «Red trófica interactiva» (v0.13): por período, los grupos de animales unidos por quién se comía a quién,
// con los depredadores arriba y las presas abajo. Pulsar un animal ilumina sus presas, sus depredadores y sus
// competidores, y abajo se lee cada relación con su prueba y su fuente. Datos: data/foodWeb.js.
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Network } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { ERAS } from "../data/timelineData";
import { sizedImage } from "../data/imageFit";
import { EXTERNAL, isRecord, recordOf, trophicLevels, webByPeriod } from "../data/foodWeb";

const ORDER = ERAS.flatMap((e) => e.periodos.map((p) => p.nombre));
const SLOT = 170; // ancho de cada animal dentro de su fila
const ROW = 160;
const HW = 68; // media anchura de cada foto (rectangular, apaisada)
const HH = 38; // media altura
const SCALE = 1.5; // en pantallas anchas cada unidad del dibujo ocupa 1,5 px (fotos de unos 200 × 115 px)
const TOP = HH + 10;
const EAT = "#ef4444";
const COMPETE = "#f59e0b";

// Nombre corto en dos líneas como mucho.
function lines(text) {
  const words = text.split(" ");
  if (text.length <= 14 || words.length === 1) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

function Group({ group, selected, onSelect, language, isLight, t }) {
  const levels = trophicLevels(group);
  const top = Math.max(...levels.values());
  const rows = Array.from({ length: top + 1 }, (_, i) => group.nodes.filter((n) => levels.get(n) === top - i));
  const W = Math.max(2, ...rows.map((row) => row.length)) * SLOT;
  const pos = new Map();
  rows.forEach((row, r) => row.forEach((n, i) => pos.set(n, [W / 2 + (i - (row.length - 1) / 2) * SLOT, TOP + r * ROW])));
  const H = TOP + top * ROW + HH + 34;
  const name = (n) => (isRecord(n) ? recordOf(n)?.nombre : EXTERNAL[n].name[language]);
  const touches = (l) => selected !== null && (l.from === selected || l.to === selected);
  const dim = (n) => selected !== null && n !== selected && !group.links.some((l) => touches(l) && (l.from === n || l.to === n));
  const ink = isLight ? "#44403c" : "#e7e5e4";
  // Contorno del color del panel alrededor de los nombres, para leerlos aunque una flecha pase por detrás.
  const halo = isLight ? "#ffffff" : "#1c1a18";

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto mx-auto block" style={{ width: W * SCALE, maxWidth: "100%" }} role="img" aria-label={t.groupLabel}>
      <defs>
        <marker id="fw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={EAT} />
        </marker>
      </defs>
      {group.links.map((l) => {
        const [x1, y1] = pos.get(l.to);
        const [x2, y2] = pos.get(l.from);
        const len = Math.hypot(x2 - x1, y2 - y1) || 1;
        const ux = Math.abs(x2 - x1) / len;
        const uy = (y1 - y2) / len;
        // Distancia del centro al borde del rectángulo en la dirección de la flecha.
        const edge = Math.min(ux ? HW / ux : Infinity, uy ? HH / Math.abs(uy) : Infinity);
        const k = (edge + 4) / len;
        // Si la flecha llega desde abajo, se detiene bajo el nombre del depredador para que su punta se vea.
        const kEnd = uy > 0.3 ? Math.min((HH + 30) / (uy * len), 0.45) : k;
        const opacity = selected === null || touches(l) ? 1 : 0.15;
        // La flecha va de la presa al depredador; los competidores se unen con una línea discontinua.
        return l.kind === "competes" ? (
          <line key={`${l.from}-${l.to}`} x1={x1 + (x2 - x1) * k} y1={y1 + (y2 - y1) * k} x2={x2 - (x2 - x1) * k} y2={y2 - (y2 - y1) * k}
            stroke={COMPETE} strokeWidth={2} strokeDasharray="5 4" opacity={opacity} />
        ) : (
          <line key={`${l.from}-${l.to}`} x1={x1 + (x2 - x1) * k} y1={y1 + (y2 - y1) * k} x2={x2 - (x2 - x1) * kEnd} y2={y2 - (y2 - y1) * kEnd}
            stroke={EAT} strokeWidth={2} markerEnd="url(#fw-arrow)" opacity={opacity} />
        );
      })}
      {group.nodes.map((n) => {
        const [cx, cy] = pos.get(n);
        const record = recordOf(n);
        const img = record?.imagen && sizedImage(record.imagen, "card");
        const clip = `fw-clip-${String(n)}`;
        return (
          <g key={String(n)} transform={`translate(${cx},${cy})`} className="cursor-pointer" opacity={dim(n) ? 0.3 : 1}
            onClick={() => onSelect(selected === n ? null : n)} role="button" aria-pressed={selected === n} aria-label={name(n)}>
            <clipPath id={clip}><rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} rx={8} /></clipPath>
            <rect x={-HW - 2} y={-HH - 2} width={HW * 2 + 4} height={HH * 2 + 4} rx={10} fill={isLight ? "#fff" : "#1c1917"} stroke={selected === n ? "#f59e0b" : isLight ? "#d6d3d1" : "#44403c"}
              strokeWidth={selected === n ? 3 : 1.5} strokeDasharray={record ? undefined : "4 3"} />
            {img ? <image href={img} x={-HW} y={-HH} width={HW * 2} height={HH * 2} clipPath={`url(#${clip})`} preserveAspectRatio="xMidYMid slice" />
              : <text textAnchor="middle" dy="8" fontSize="24" fill={ink}>?</text>}
            {lines(name(n)).map((ln, i) => (
              <text key={ln} y={HH + 15 + i * 12} textAnchor="middle" fontSize="10.5" fontFamily="monospace" fontWeight="700" fill={ink}
                stroke={halo} strokeWidth={4} paintOrder="stroke" strokeLinejoin="round">{ln}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export default function FoodWebPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("foodWeb");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const web = useMemo(() => webByPeriod(), []);
  const periods = ORDER.filter((p) => web[p]);
  const [period, setPeriod] = useState(periods.includes("Cretácico") ? "Cretácico" : periods[0]);
  const [selected, setSelected] = useState(null);
  const groups = web[period] ?? [];
  const links = groups.flatMap((g) => g.links).filter((l) => selected === null || l.from === selected || l.to === selected);
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const name = (n) => (isRecord(n) ? recordOf(n)?.nombre : EXTERNAL[n].name[language]);
  // Tras el verbo, el nombre de un animal sin ficha va en minúscula («comía un lagarto»).
  const nodeLink = (n, object = false) => {
    if (isRecord(n)) return <Link to={`/animal/${encodeURIComponent(recordOf(n).nombre.toLowerCase())}`} className="font-bold hover:underline">{name(n)}</Link>;
    const text = object ? name(n).charAt(0).toLowerCase() + name(n).slice(1) : name(n);
    return <span className="font-bold">{text} <span className={`font-normal text-[10px] ${muted}`}>({t.notInArchive})</span></span>;
  };

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Network size={13} /> {t.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{t.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{t.intro}</p>
        </header>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t.periods}>
          {periods.map((p) => (
            <button key={p} type="button" aria-pressed={p === period} onClick={() => { setPeriod(p); setSelected(null); }}
              className={`px-3 py-1.5 rounded-lg border text-[11px] uppercase tracking-wide transition-colors ${p === period ? "border-amber-500/60 bg-amber-500/10 text-amber-500" : panel}`}>
              {periodNames[p]}
            </button>
          ))}
        </div>

        <div className={`flex flex-wrap gap-x-4 gap-y-1 text-[11px] ${muted}`}>
          <span className="flex items-center gap-1.5"><span className="inline-block w-5 border-t-2" style={{ borderColor: EAT }} />→ {t.legendEats}</span>
          <span className="flex items-center gap-1.5"><span className="inline-block w-5 border-t-2 border-dashed" style={{ borderColor: COMPETE }} /> {t.legendCompetes}</span>
          <span className="flex items-center gap-1.5"><span className="inline-block w-3 h-3 rounded-full border border-dashed" /> {t.notInArchive}</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {groups.map((g) => (
            <section key={g.nodes.map(String).join()} className={`rounded-2xl border p-3 ${panel}`}>
              <Group group={g} selected={g.nodes.includes(selected) ? selected : null} onSelect={setSelected} language={language} isLight={isLight} t={t} />
            </section>
          ))}
        </div>

        <ul className="flex flex-col gap-2" aria-live="polite">
          {links.map((l) => (
            <li key={`${l.from}-${l.to}`} className={`rounded-xl border px-4 py-3 text-[13px] leading-relaxed ${panel}`}>
              <p>
                {nodeLink(l.from)} {l.kind === "eats" ? t.ate : t.competedWith} {nodeLink(l.to, true)}.
                {" "}<span className={muted}>{t.evidence}: {t[`ev_${l.evidence}`]}.</span>
              </p>
              {l.source ? (
                <a href={l.source.url} target="_blank" rel="noopener noreferrer" className="text-[11px] text-amber-500 hover:underline break-words">{t.source}: {l.source.titulo}</a>
              ) : (
                <span className={`text-[11px] ${muted}`}>{t.sourceArticle}</span>
              )}
            </li>
          ))}
        </ul>

        <p className={`text-[11px] leading-relaxed ${muted}`}>{t.note}</p>
      </div>
    </div>
  );
}
