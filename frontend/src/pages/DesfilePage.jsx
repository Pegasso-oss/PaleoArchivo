// src/pages/DesfilePage.jsx
// Desfile a escala (/desfile?ids=…): hasta 8 animales en fila sobre el mismo suelo y a la misma escala,
// del más pequeño al más grande, junto a referencias (persona, autobús, ballena azul). La selección
// vive en la URL para poder compartirla.
import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X, Ruler } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { getDietConfig } from "../data/dietConfig";
import { parseSizeMeters, formatMeasure } from "../data/sizeUtils";

const MAX_ANIMALS = 8;
const EXAMPLE = [136, 55, 134, 91, 50]; // Velociraptor, Smilodon, Tyrannosaurus, Argentinosaurus, Megalodon
const CANVAS_H = 220;          // px que ocupa el elemento más alto
const MAX_PX_PER_M = 80;       // tope para que los animales pequeños no se vuelvan enormes
const GAP_PX = 14;
const MIN_SLOT = 22;           // ancho mínimo por elemento, para que su número se lea aunque sea diminuto
const FLAT_BAR = 0.06;         // altura (en fracción del lienzo) de una barra sin altura registrada

// Referencias: medidas habituales, no de un ejemplar concreto.
const REFS = {
  person: { length: 0.46, height: 1.75 },
  bus: { length: 12, height: 3 },
  whale: { length: 25, height: null },
};

const parseIds = (value) => (value || "").split(",").map(Number).filter((id) => allAnimals.some((a) => a.id === id));

export default function DesfilePage() {
  const { theme, language } = useUser();
  const dp = useTranslation().tSection("parade");
  const isLight = theme === "light";
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [refs, setRefs] = useState({ person: true, bus: false, whale: false });
  const boxRef = useRef(null);
  const [boxW, setBoxW] = useState(1200);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setBoxW(Math.round(e.contentRect.width)));
    if (boxRef.current) ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);

  const ids = params.has("ids") ? parseIds(params.get("ids")) : EXAMPLE;
  const setIds = (next) => setParams({ ids: next.join(",") }, { replace: true });
  const selected = ids.map((id) => allAnimals.find((a) => a.id === id));

  const q = query.trim().toLowerCase();
  const results = q ? allAnimals.filter((a) => a.nombre.toLowerCase().includes(q) && !ids.includes(a.id)).slice(0, 8) : [];

  const add = (animal) => { setIds([...ids, animal.id]); setQuery(""); };
  const full = ids.length >= MAX_ANIMALS;

  // Elementos del desfile, ordenados por longitud.
  const items = [
    ...selected.map((a) => ({
      key: a.id, animal: a, label: a.nombre,
      length: parseSizeMeters(a.longitud), height: parseSizeMeters(a.altura), color: getDietConfig(a.dieta).fill,
    })),
    ...Object.entries(REFS).filter(([k]) => refs[k]).map(([k, r]) => ({
      key: k, label: dp[`ref_${k}`], length: r.length, height: r.height, color: isLight ? "#a8a29e" : "#78716c", ref: k,
    })),
  ].sort((a, b) => a.length - b.length);

  // Escala: la que hace caber al más alto en el lienzo y a toda la fila en el ancho disponible.
  const tallest = Math.max(...items.map((i) => i.height ?? 0), 1);
  const totalLength = items.reduce((s, i) => s + i.length, 0);
  const free = boxW - 34 - GAP_PX * (items.length + 1) - MIN_SLOT * items.length;
  const pxPerM = Math.min(CANVAS_H / tallest, MAX_PX_PER_M, Math.max(free, 100) / totalLength);
  const slot = (i) => Math.max(i.length * pxPerM, MIN_SLOT);
  const width = items.reduce((w, i) => w + slot(i) + GAP_PX, GAP_PX);
  const groundY = Math.max(tallest * pxPerM * 1.15, 80); // el lienzo se ajusta al más alto

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div ref={boxRef} className="max-w-[1400px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Ruler size={13} /> {dp.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{dp.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{dp.intro}</p>
        </header>

        {/* Selección */}
        <div className={`rounded-2xl border p-4 flex flex-col gap-3 ${card}`}>
          <div className="flex flex-wrap gap-2">
            {selected.map((a) => (
              <span key={a.id} className="flex items-center gap-2 pl-3 pr-1 py-1 rounded-lg border text-[12px] uppercase"
                style={{ borderColor: `${getDietConfig(a.dieta).fill}60` }}>
                <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: getDietConfig(a.dieta).fill }} />
                {a.nombre}
                <button onClick={() => setIds(ids.filter((id) => id !== a.id))} aria-label={dp.remove.replace("{name}", a.nombre)}
                  className={`p-1 rounded ${isLight ? "hover:bg-stone-100" : "hover:bg-white/10"}`}><X size={12} /></button>
              </span>
            ))}
            {selected.length > 0 && (
              <button onClick={() => setIds([])} className={`text-[11px] uppercase tracking-widest px-2 ${muted} hover:underline`}>{dp.clear}</button>
            )}
          </div>
          <div className="relative max-w-md">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${isLight ? "border-stone-200" : "border-white/10"}`}>
              <Search size={14} className="text-amber-500" />
              <label htmlFor="parade-search" className="sr-only">{dp.searchPlh}</label>
              <input id="parade-search" value={query} disabled={full} onChange={(e) => setQuery(e.target.value)}
                placeholder={full ? dp.max.replace("{n}", MAX_ANIMALS) : dp.searchPlh}
                className="flex-1 bg-transparent text-[12px] uppercase tracking-wide outline-none" />
            </div>
            {results.length > 0 && (
              <div className={`absolute top-full left-0 right-0 mt-1 rounded-xl border shadow-2xl overflow-hidden z-30 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
                {results.map((a) => (
                  <button key={a.id} onClick={() => add(a)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2 text-left text-[12px] uppercase ${isLight ? "hover:bg-amber-50" : "hover:bg-amber-600/10"}`}>
                    <span>{a.nombre}</span>
                    <span className={muted}>{formatMeasure(a.longitud, language)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[11px] uppercase tracking-widest ${muted}`}>{dp.refs}</span>
            {Object.keys(REFS).map((k) => (
              <button key={k} aria-pressed={refs[k]} onClick={() => setRefs({ ...refs, [k]: !refs[k] })}
                className={`text-[11px] uppercase tracking-widest px-2.5 py-1 rounded-lg border transition-colors
                  ${refs[k] ? "border-amber-500 text-amber-500" : `${isLight ? "border-stone-200" : "border-white/10"} ${muted}`}`}>
                {dp[`ref_${k}`]}
              </button>
            ))}
          </div>
        </div>

        {/* Desfile */}
        {items.length > 0 ? (
          <div className={`rounded-2xl border p-4 ${card}`}>
            <div className="overflow-x-auto">
              <svg role="img" aria-label={items.map((i) => `${i.label} ${formatMeasure(`${i.length} metros`, language)}`).join(", ")}
                width={width} height={groundY + 28} className="block">
                {items.reduce((acc, item, n) => {
                  const w = Math.max(item.length * pxPerM, 2);
                  const x = acc.x + (slot(item) - w) / 2;
                  const h = item.height ? item.height * pxPerM : Math.max(groundY * FLAT_BAR, 3);
                  acc.nodes.push(
                    <g key={item.key}>
                      <rect x={x} y={groundY - h} width={w} height={h} rx={Math.min(w, h) * 0.12}
                        fill={`${item.color}33`} stroke={item.color} strokeWidth="1.5" strokeDasharray={item.height ? undefined : "5 4"} />
                      <text x={x + w / 2} y={groundY + 18} textAnchor="middle" fontSize="12" fontWeight="700"
                        fill={isLight ? "#44403c" : "#d6d3d1"}>{n + 1}</text>
                    </g>,
                  );
                  acc.x += slot(item) + GAP_PX;
                  return acc;
                }, { x: GAP_PX, nodes: [] }).nodes}
                <line x1="0" y1={groundY} x2={width} y2={groundY} stroke={isLight ? "#d6d3d1" : "#3f3833"} strokeWidth="2" />
              </svg>
            </div>
            <ol className="mt-4 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item, n) => (
                <li key={item.key} className="flex items-center gap-2 text-[12px]">
                  <span className={`w-5 text-right font-bold ${muted}`}>{n + 1}</span>
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
                  {item.animal
                    ? <Link to={`/animal/${encodeURIComponent(item.animal.nombre.toLowerCase())}`} className="uppercase hover:underline truncate">{item.label}</Link>
                    : <span className={`uppercase truncate ${muted}`}>{item.label}</span>}
                  <span className={`ml-auto shrink-0 ${muted}`}>
                    {item.ref === "person"
                      ? `↕ ${formatMeasure(`${item.height} metros`, language)}`
                      : `${formatMeasure(`${item.length} metros`, language)}${item.height ? ` × ${formatMeasure(`${item.height} metros`, language)}` : ""}`}
                  </span>
                </li>
              ))}
            </ol>
            <p className={`text-[11px] mt-4 leading-relaxed ${muted}`}>{dp.note}</p>
          </div>
        ) : (
          <div className={`rounded-2xl border p-10 text-center text-sm ${card} ${muted}`}>
            {dp.empty}{" "}
            <button onClick={() => setIds(EXAMPLE)} className="text-amber-500 hover:underline">{dp.example}</button>
          </div>
        )}
      </div>
    </div>
  );
}
