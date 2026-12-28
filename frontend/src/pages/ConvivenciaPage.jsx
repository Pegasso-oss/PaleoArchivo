// src/pages/ConvivenciaPage.jsx
// «¿Quién convivió con quién?» (v0.13): se eligen varias fichas y una línea de tiempo a escala dibuja una
// barra por animal, de su aparición (data/lifespans.js) a su extinción (`extincion` del catálogo), y dice
// si coincidieron o cuánto tiempo los separa. La selección queda en la dirección (?f=12,134).
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Hourglass, Plus, Search, X } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { ERAS } from "../data/timelineData";
import { lifespan, THIS_YEAR } from "../data/lifespans";

const MAX = 5;
const byId = new Map(allAnimals.map((a) => [Number(a.id), a]));
const ERA_OF = Object.fromEntries(ERAS.flatMap((e) => e.periodos.map((p) => [p.nombre, e.nombre])));
const ERA_COLORS = { Precámbrico: "#9b7bd6", Paleozoico: "#6aafc5", Mesozoico: "#6abf6a", Cenozoico: "#cf9a5a" };
const colorOf = (animal) => ERA_COLORS[ERA_OF[animal.era]] ?? "#cf9a5a";
const PRESETS = [[13, 134], [38, 134], [136, 150], [55, 58, 110], [1, 2, 6]];

// Duraciones legibles: millones de años o años.
function duration(ma, t, language) {
  if (ma >= 1) return t.millions.replace("{n}", (ma >= 10 ? Math.round(ma) : Math.round(ma * 10) / 10).toLocaleString(language));
  const years = ma * 1e6;
  const rounded = years >= 1000 ? Math.round(years / 100) * 100 : Math.max(1, Math.round(years));
  return t.years.replace("{n}", rounded.toLocaleString(language));
}
// Etiquetas de la escala: millones de años (Ma), miles de años (ka) o, en los últimos 10 000 años, el año.
const sig = (n) => Number(n.toPrecision(3));
function axisLabel(ma, t, language) {
  if (ma === 0) return t.today;
  if (ma >= 1) return `${sig(ma).toLocaleString(language)} Ma`;
  if (ma >= 0.01) return `${sig(ma * 1000).toLocaleString(language)} ka`;
  const year = Math.round(THIS_YEAR - ma * 1e6);
  return year > 0 ? String(year) : t.bc.replace("{n}", (-year).toLocaleString(language));
}
const fill = (text, a, b, time) => text.replaceAll("{a}", a).replaceAll("{b}", b).replaceAll("{t}", time ?? "");

// Lo que se puede decir de dos fichas. Si la que apareció después solo conoce su período («p»), no se
// sabe cuándo apareció: solo se afirma que coincidieron si el otro seguía vivo cuando ella se extinguió.
function compare(a, b, t, language) {
  const [first, second] = a.span.from >= b.span.from ? [a, b] : [b, a];
  const names = [first.animal.nombre, second.animal.nombre];
  if (second.span.basis === "p") return fill(first.span.to <= second.span.to ? t.overlapUnknownLength : t.unknown, ...names);
  if (second.span.from >= first.span.to) {
    // El segundo apareció mientras el primero vivía.
    return fill(t.overlap, ...names, duration(second.span.from - Math.max(first.span.to, second.span.to), t, language));
  }
  // Sin solapamiento, el que apareció antes se extinguió antes de que apareciera el otro.
  const gap = first.span.to - second.span.from;
  let text = fill(t.gap, ...names, duration(gap, t, language));
  // Solo cuando sorprende: los dos vivieron hace millones de años (el estegosaurio y el tiranosaurio).
  if (gap > second.span.to && second.span.to >= 1) text += " " + fill(t.closerToUs, ...names);
  return text;
}

export default function ConvivenciaPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("coexist");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");

  const ids = useMemo(() => (params.get("f") || "").split(",").map(Number).filter((id) => byId.has(id)).slice(0, MAX), [params]);
  const chosen = ids.map((id) => ({ animal: byId.get(id), span: lifespan(byId.get(id)) })).filter((c) => c.span);
  const setIds = (next) => {
    const p = new URLSearchParams(params);
    if (next.length) p.set("f", next.join(",")); else p.delete("f");
    setParams(p, { replace: true });
  };
  const add = (id) => { if (!ids.includes(id) && ids.length < MAX) setIds([...ids, id]); setQuery(""); };
  const remove = (id) => setIds(ids.filter((x) => x !== id));

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allAnimals.filter((a) => a.nombre.toLowerCase().includes(q) && !ids.includes(Number(a.id))).slice(0, 6);
  }, [query, ids]);

  // Escala: de la aparición más antigua a la extinción más reciente, con un margen.
  const domain = useMemo(() => {
    if (!chosen.length) return null;
    const older = Math.max(...chosen.map((c) => c.span.from));
    const newer = Math.min(...chosen.map((c) => c.span.to));
    const pad = Math.max((older - newer) * 0.06, 0.00002);
    return [older + pad, Math.max(0, newer - pad)];
  }, [chosen]);
  const x = (ma) => (domain ? ((domain[0] - ma) / (domain[0] - domain[1])) * 100 : 0);
  const ticks = useMemo(() => {
    if (!domain) return [];
    const span = domain[0] - domain[1];
    const step = 10 ** Math.floor(Math.log10(span / 4));
    const nice = [1, 2, 5, 10].map((m) => m * step).find((s) => span / s <= 6) ?? step * 10;
    const out = [];
    for (let v = Math.ceil(domain[1] / nice) * nice; v <= domain[0]; v += nice) out.push(Number(v.toPrecision(6)));
    return out;
  }, [domain]);

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const pairs = [];
  for (let i = 0; i < chosen.length; i += 1) for (let j = i + 1; j < chosen.length; j += 1) pairs.push([chosen[i], chosen[j]]);

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Hourglass size={13} /> {t.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{t.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{t.intro}</p>
        </header>

        {/* Elegir fichas */}
        <section className={`rounded-2xl border p-4 flex flex-col gap-3 ${panel}`}>
          <div className="flex flex-wrap gap-2">
            {chosen.map(({ animal }) => (
              <span key={animal.id} className="flex items-center gap-1.5 pl-2.5 pr-1 py-1 rounded-lg border text-[11px] uppercase tracking-wide"
                style={{ borderColor: `${colorOf(animal)}80`, color: colorOf(animal) }}>
                {animal.nombre}
                <button type="button" onClick={() => remove(Number(animal.id))} aria-label={t.remove.replace("{name}", animal.nombre)}
                  className="w-5 h-5 flex items-center justify-center rounded hover:bg-white/10"><X size={12} /></button>
              </span>
            ))}
            {!chosen.length && <span className={`text-[12px] ${muted}`}>{t.empty}</span>}
          </div>
          {ids.length < MAX ? (
            <div className="relative">
              <label className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
                <Search size={15} className="text-amber-600 shrink-0" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search}
                  className="w-full bg-transparent outline-none text-sm" />
              </label>
              {suggestions.length > 0 && (
                <ul className={`absolute left-0 right-0 top-full mt-1 z-20 rounded-xl border p-1 shadow-2xl ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0d] border-[#2a2520]"}`}>
                  {suggestions.map((a) => (
                    <li key={a.id}>
                      <button type="button" onClick={() => add(Number(a.id))}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left text-[12px] uppercase tracking-wide ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}>
                        <span style={{ color: colorOf(a) }}>{a.nombre}</span>
                        <span className={`text-[10px] normal-case ${muted}`}>{periodNames[a.era]}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <p className={`text-[11px] ${muted}`}>{t.max.replace("{n}", MAX)}</p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[10px] uppercase tracking-widest ${muted}`}>{t.try}</span>
            {PRESETS.map((set) => (
              <button key={set.join()} type="button" onClick={() => setIds(set)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] uppercase tracking-wide hover:border-amber-500/60 ${panel}`}>
                <Plus size={11} className="text-amber-500" /> {set.map((id) => byId.get(id)?.nombre).join(" · ")}
              </button>
            ))}
          </div>
        </section>

        {/* Línea de tiempo */}
        {chosen.length > 0 && domain && (
          <section className={`rounded-2xl border p-4 ${panel}`} aria-label={t.timeline}>
            <div className="relative">
              {ticks.map((v) => (
                <div key={v} className={`absolute top-0 bottom-6 border-l ${isLight ? "border-stone-200" : "border-white/[0.06]"}`} style={{ left: `${x(v)}%` }} />
              ))}
              <ul className="relative flex flex-col gap-3 pb-7">
                {chosen.map(({ animal, span }) => {
                  const color = colorOf(animal);
                  const left = x(span.from);
                  const width = Math.max(x(span.to) - left, 0.8);
                  const approx = span.basis === "p";
                  return (
                    <li key={animal.id}>
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <Link to={`/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`} className="text-[11px] font-black uppercase tracking-wide hover:underline truncate" style={{ color }}>
                          {animal.nombre}
                        </Link>
                        <span className={`text-[10px] shrink-0 ${muted}`}>
                          {axisLabel(span.from, t, language)} → {axisLabel(span.to, t, language)}{approx ? ` · ${t.approx}` : ""}
                        </span>
                      </div>
                      <div className={`relative h-3 rounded-full ${isLight ? "bg-stone-100" : "bg-white/[0.04]"}`}>
                        <div className="absolute inset-y-0 rounded-full" title={t[`basis_${span.basis}`]}
                          style={{ left: `${left}%`, width: `${width}%`, background: approx ? `linear-gradient(90deg, ${color}22, ${color})` : color }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className={`absolute left-0 right-0 bottom-0 h-5 text-[10px] ${muted}`}>
                {ticks.map((v) => (
                  <span key={v} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${x(v)}%` }}>{axisLabel(v, t, language)}</span>
                ))}
              </div>
            </div>
          </section>
        )}

        {pairs.length > 0 && (
          <ul className="flex flex-col gap-2">
            {pairs.map(([a, b]) => (
              <li key={`${a.animal.id}-${b.animal.id}`} className={`rounded-xl border px-4 py-3 text-[13px] leading-relaxed ${panel}`}>
                {compare(a, b, t, language)}
              </li>
            ))}
          </ul>
        )}

        <p className={`text-[11px] leading-relaxed ${muted}`}>{t.note}</p>
      </div>
    </div>
  );
}
