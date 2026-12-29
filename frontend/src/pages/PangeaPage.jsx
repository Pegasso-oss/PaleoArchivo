// src/pages/PangeaPage.jsx
// «Pangea en movimiento» (v0.13): un deslizador de 640 millones de años a hoy mueve los continentes
// (modelo de placas de Merdith et al. 2021, vía GPlates) y muestra las fichas que vivían en cada momento
// en el lugar donde estaba su yacimiento. Costas en public/pangea/<ma>.json y posiciones en
// data/paleogeography.js, ambos generados por scripts/build-paleogeography.mjs.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Globe2, Loader, Pause, Play } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { ANIMAL_COORDS } from "../data/animalCoords";
import { ERAS } from "../data/timelineData";
import { sizedImage } from "../data/imageFit";
import { PALEO_FROM, PALEO_MODEL, PALEO_POINTS, PALEO_STEPS } from "../data/paleogeography";
import PangeaMap from "../components/PangeaMap";
import { decodeRings } from "../data/pangeaCoast";

const ERA_COLORS = { Precámbrico: "#9b7bd6", Paleozoico: "#6aafc5", Mesozoico: "#6abf6a", Cenozoico: "#cf9a5a" };
const PERIODS = ERAS.flatMap((e) => e.periodos.map((p) => ({ ...p, era: e.nombre })));
const periodAt = (t) => PERIODS.find((p) => t <= p.inicio && t >= p.fin) ?? PERIODS[0];
const byId = new Map(allAnimals.map((a) => [Number(a.id), a]));
// Del más antiguo al más reciente, para que el deslizador avance hacia hoy.
const TIMELINE = [...PALEO_STEPS].sort((a, b) => b - a);

// Costas de cada momento en dos niveles: la vista general (<ma>.json) y el detalle (<ma>-hd.json), que solo
// se pide al ampliar el mapa. Se guardan ya decodificadas.
const coastCache = new Map();
function loadCoast(t, hd) {
  const key = `${t}${hd ? "-hd" : ""}`;
  if (!coastCache.has(key)) {
    coastCache.set(key, fetch(`/pangea/${key}.json`).then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then((data) => ({ t, hd, rings: decodeRings(data) })).catch((err) => { coastCache.delete(key); throw err; }));
  }
  return coastCache.get(key);
}

// Solo las fichas cuyas coordenadas actuales coinciden con las reconstruidas.
function pointsAt(t) {
  return (PALEO_POINTS[t] ?? []).map(([id, lon, lat]) => {
    const animal = byId.get(id);
    const now = animal && ANIMAL_COORDS[animal.nombre?.toUpperCase()];
    const from = PALEO_FROM[id];
    if (!now || !from || now.lon !== from[0] || now.lat !== from[1]) return null;
    return { animal, lon, lat };
  }).filter(Boolean);
}

export default function PangeaPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const pt = tSection("pangea");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  // Abre con Pangea entera, hace 200 millones de años.
  const [index, setIndex] = useState(() => Math.max(0, TIMELINE.indexOf(200)));
  const [coast, setCoast] = useState(null);
  const [detail, setDetail] = useState(false); // el mapa está ampliado: se carga el detalle
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState(null);
  const timer = useRef(null);
  const t = TIMELINE[index];
  const period = periodAt(t);
  const color = ERA_COLORS[period.era] ?? "#cf9a5a";
  const points = useMemo(() => pointsAt(t), [t]);
  const markers = useMemo(() => points.map(({ animal, lon, lat }) => ({ id: animal.id, lon, lat, color, label: animal.nombre })), [points, color]);


  useEffect(() => {
    let alive = true;
    // Primero la vista general, que llega antes; con el mapa ampliado, después el detalle la sustituye.
    loadCoast(t, false).then((data) => {
      if (!alive) return;
      setCoast((cur) => (cur?.t === t && cur.hd ? cur : data));
      setFailed(false);
      if (detail) loadCoast(t, true).then((hd) => { if (alive) setCoast(hd); }).catch(() => {});
    }).catch(() => { if (alive) setFailed(true); });
    const next = TIMELINE[index + 1];
    if (next !== undefined) loadCoast(next, false).catch(() => {});
    return () => { alive = false; };
  }, [t, index, detail]);

  useEffect(() => {
    if (!playing) return undefined;
    timer.current = setInterval(() => {
      setIndex((i) => {
        if (i >= TIMELINE.length - 1) { setPlaying(false); return i; }
        return i + 1;
      });
    }, 900);
    return () => clearInterval(timer.current);
  }, [playing]);

  const go = (i) => { setIndex(Math.max(0, Math.min(TIMELINE.length - 1, i))); setSelected(null); };
  const ago = t === 0 ? pt.today : pt.ago.replace("{n}", t.toLocaleString(language));
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const btn = `w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border transition-colors ${isLight ? "border-stone-200 text-stone-600 hover:bg-stone-100" : "border-white/10 text-stone-300 hover:bg-white/5"}`;
  const shown = selected && points.find((p) => p.animal.id === selected.id) ? selected : null;

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Globe2 size={13} /> {pt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{pt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{pt.intro}</p>
        </header>

        <section className={`rounded-2xl border overflow-hidden ${panel}`}>
          <div className="px-4 py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-inherit">
            <p className="text-2xl md:text-3xl font-black tracking-tight" style={{ color }} aria-live="polite">{ago}</p>
            <p className={`text-[11px] uppercase tracking-widest ${muted}`}>
              <Link to={period.path} className="hover:underline" style={{ color }}>{periodNames[period.nombre]}</Link>
              {" · "}{pt.records.replace("{n}", points.length)}
            </p>
          </div>

          <div className="relative">
            <PangeaMap rings={coast?.rings} points={markers} selectedId={shown?.id ?? null} isLight={isLight}
              label={`${pt.title}: ${ago}`} onDetailChange={setDetail}
              onSelect={(id) => setSelected((cur) => (cur?.id === id ? null : byId.get(Number(id)) ?? null))} />
            {(!coast || coast.t !== t) && !failed && (
              <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/55 text-white/80 rounded-lg px-2 py-1 text-[10px] uppercase tracking-widest">
                <Loader size={11} className="animate-spin" /> {pt.loading}
              </div>
            )}
            {failed && (
              <div className="absolute inset-x-2 top-2 bg-black/70 text-white/90 rounded-lg px-3 py-2 text-[11px]">{pt.error}</div>
            )}
          </div>

          <div className="px-4 py-4 flex items-center gap-2">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={pt.older} className={btn + " disabled:opacity-30"}><ChevronLeft size={16} /></button>
            <button type="button" onClick={() => { if (index >= TIMELINE.length - 1) go(0); setPlaying((p) => !p); }}
              aria-label={playing ? pt.pause : pt.play} className={btn} style={{ color }}>
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <input type="range" min={0} max={TIMELINE.length - 1} step={1} value={index} aria-label={pt.slider} aria-valuetext={ago}
              onChange={(e) => { setPlaying(false); go(Number(e.target.value)); }}
              className="flex-1 min-w-0 accent-amber-500" />
            <button type="button" onClick={() => go(index + 1)} disabled={index === TIMELINE.length - 1} aria-label={pt.newer} className={btn + " disabled:opacity-30"}><ChevronRight size={16} /></button>
          </div>
          <div className={`px-4 pb-3 -mt-2 flex justify-between text-[10px] uppercase tracking-widest ${muted}`}>
            <span>{pt.ago.replace("{n}", TIMELINE[0].toLocaleString(language))}</span><span>{pt.today}</span>
          </div>
        </section>

        {shown && (
          <Link to={`/animal/${encodeURIComponent(shown.nombre.toLowerCase())}`}
            className={`flex items-center gap-3 rounded-2xl border p-3 hover:border-amber-500/60 transition-colors ${panel}`}>
            {shown.imagen && <img src={sizedImage(shown.imagen, "thumb")} alt="" className="w-14 h-14 rounded-xl object-cover shrink-0" />}
            <span className="min-w-0 flex-1">
              <span className="block font-black uppercase tracking-wide truncate" style={{ color }}>{shown.nombre}</span>
              <span className={`block text-[11px] truncate ${muted}`}>{periodNames[shown.era]} · {ANIMAL_COORDS[shown.nombre.toUpperCase()]?.site}</span>
            </span>
            <ChevronRight size={16} className={muted} />
          </Link>
        )}

        {points.length > 0 ? (
          <ul className="flex flex-wrap gap-2" aria-label={pt.records.replace("{n}", points.length)}>
            {points.map(({ animal }) => (
              <li key={animal.id}>
                <button type="button" onClick={() => setSelected(animal)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] uppercase tracking-wide transition-colors ${shown?.id === animal.id ? "" : panel}`}
                  style={shown?.id === animal.id ? { borderColor: color, color, background: `${color}18` } : undefined}>
                  {animal.nombre}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className={`text-sm ${muted}`}>{pt.none}</p>
        )}

        <p className={`text-[11px] leading-relaxed ${muted}`}>
          {pt.note}{" "}
          <a href={PALEO_MODEL.url} target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:underline">{pt.source}: {PALEO_MODEL.name}</a>
          {" · "}
          <a href={PALEO_MODEL.service} target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:underline">GPlates Web Service</a>
        </p>
      </div>
    </div>
  );
}
