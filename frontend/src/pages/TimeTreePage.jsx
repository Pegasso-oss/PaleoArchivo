// src/pages/TimeTreePage.jsx
// «Árbol de la vida en el tiempo» (v0.13): los grandes grupos del árbol sobre un eje de 640 millones de años.
// Cada rama va de la ficha más antigua del grupo a la más reciente y, si el grupo sigue vivo, continúa hasta
// hoy con trazo punteado. Las cinco grandes extinciones se marcan en el eje, y al elegir una se ve qué ramas
// la cruzaron y cuáles terminaron allí. Pulsar un grupo despliega sus subgrupos. Datos: data/cladeTimes.js.
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronRight, GitBranch } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { MAJOR_GROUPS, cladeLabel, cladePath, getClade } from "../data/taxonomy";
import { BIG_FIVE, acrossExtinction, childClades, cladeSpans } from "../data/cladeTimes";

const MAX_MA = 640;
const TICKS = [600, 500, 400, 300, 200, 100, 0];
const x = (ma) => ((MAX_MA - ma) / MAX_MA) * 100;
const FALLBACK = "#a8a29e";

// Color del gran grupo más cercano por encima del clado.
function colorOf(id) {
  const path = cladePath(id);
  for (let i = path.length - 1; i >= 0; i -= 1) if (getClade(path[i])?.group) return getClade(path[i]).color;
  return FALLBACK;
}
const groupDepth = (id) => cladePath(id).slice(0, -1).filter((p) => getClade(p)?.group).length;
const fmt = (ma, language) => (ma >= 1 ? `${Math.round(ma).toLocaleString(language)} Ma` : ma === 0 ? null : `${(Math.round(ma * 1000)).toLocaleString(language)} ka`);

export default function TimeTreePage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("timeTree");
  const isLight = theme === "light";
  const spans = cladeSpans();
  const [open, setOpen] = useState(() => new Set());
  const [event, setEvent] = useState("kpg");

  // Filas: los grandes grupos en orden de árbol y, bajo los desplegados, sus subgrupos con fichas.
  const rows = useMemo(() => {
    const out = [];
    const addChildren = (id, depth) => {
      childClades(id).forEach((child) => {
        if (!spans[child]) return;
        out.push({ id: child, depth });
        if (open.has(child)) addChildren(child, depth + 1);
      });
    };
    MAJOR_GROUPS.filter((g) => spans[g.id]).forEach((g) => {
      const depth = groupDepth(g.id);
      out.push({ id: g.id, depth, major: true });
      if (open.has(g.id)) addChildren(g.id, depth + 1);
    });
    return out;
  }, [open, spans]);

  const toggle = (id) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const chosen = BIG_FIVE.find((e) => e.key === event);
  const result = chosen ? acrossExtinction(rows.map((r) => r.id), chosen.ma) : null;
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const names = (ids) => ids.map((id) => cladeLabel(id, language)).join(", ");

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><GitBranch size={13} /> {t.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{t.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{t.intro}</p>
        </header>

        {/* Elegir una extinción */}
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.extinctions}>
          {BIG_FIVE.map((e) => (
            <button key={e.key} type="button" aria-pressed={event === e.key} onClick={() => setEvent(event === e.key ? null : e.key)}
              className={`px-3 py-1.5 rounded-lg border text-[11px] uppercase tracking-wide transition-colors ${event === e.key ? "border-red-500/60 bg-red-500/10 text-red-400" : panel}`}>
              ☄️ {t[`ev_${e.key}`]} · {e.ma} Ma
            </button>
          ))}
        </div>

        {result && (
          <section className={`rounded-2xl border px-4 py-3 text-[13px] leading-relaxed flex flex-col gap-1.5 ${panel}`} aria-live="polite">
            <p><span className="text-emerald-500 font-bold">{t.crossed}</span> {result.crossed.length ? names(result.crossed) : t.noneShown}</p>
            <p><span className="text-red-400 font-bold">{t.ended}</span> {result.ended.length ? names(result.ended) : t.noneShown}</p>
            {chosen.dossier && <Link to={`/extincion/${chosen.dossier}`} className="text-amber-500 hover:underline text-[12px]">{t.dossier} →</Link>}
          </section>
        )}

        {/* Ramas */}
        <section className={`rounded-2xl border p-4 ${panel}`} aria-label={t.title}>
          <div className="relative">
            {TICKS.map((v) => (
              <div key={v} className={`absolute top-0 bottom-6 border-l ${isLight ? "border-stone-200" : "border-white/[0.06]"}`} style={{ left: `${x(v)}%` }} />
            ))}
            {BIG_FIVE.map((e) => (
              <div key={e.key} className={`absolute top-0 bottom-6 border-l-2 ${event === e.key ? "border-red-500/80" : "border-red-500/20"}`} style={{ left: `${x(e.ma)}%` }} />
            ))}
            <ul className="relative flex flex-col gap-2.5 pb-7">
              {rows.map(({ id, depth, major }) => {
                const s = spans[id];
                const color = colorOf(id);
                const hasChildren = childClades(id).some((c) => spans[c]);
                const isOpen = open.has(id);
                const left = x(s.from);
                const solid = Math.max(x(s.lastRecord) - left, 0.6);
                return (
                  <li key={id} style={{ paddingLeft: `${depth * 0.7}rem` }}>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <button type="button" onClick={() => hasChildren && toggle(id)} aria-expanded={hasChildren ? isOpen : undefined}
                        disabled={!hasChildren}
                        className={`flex items-center gap-1 text-left text-[11px] uppercase tracking-wide truncate ${major ? "font-black" : "font-semibold"} ${hasChildren ? "hover:underline" : "cursor-default"}`}
                        style={{ color }}>
                        {hasChildren ? (isOpen ? <ChevronDown size={12} className="shrink-0" /> : <ChevronRight size={12} className="shrink-0" />) : <span className="w-3 shrink-0" />}
                        <span className="truncate">{cladeLabel(id, language)}</span>
                      </button>
                      <span className={`text-[10px] shrink-0 ${muted}`}>
                        {fmt(s.from, language)} → {s.extant ? t.today : `${fmt(s.lastRecord, language)} †`}
                      </span>
                    </div>
                    <div className="relative h-2.5">
                      <div className="absolute inset-y-0 rounded-full" style={{ left: `${left}%`, width: `${solid}%`, background: color }} />
                      {s.extant && x(s.lastRecord) < 100 && (
                        <div className="absolute inset-y-[3px] border-t-2 border-dotted" style={{ left: `${x(s.lastRecord)}%`, right: 0, borderColor: color }} />
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className={`absolute left-0 right-0 bottom-0 h-5 text-[10px] ${muted}`}>
              {TICKS.map((v) => (
                <span key={v} className={`absolute whitespace-nowrap ${v === 0 ? "-translate-x-full" : v === 600 ? "" : "-translate-x-1/2"} ${v % 200 ? "hidden sm:inline" : ""}`} style={{ left: `${x(v)}%` }}>
                  {v === 0 ? t.today : `${v} Ma`}
                </span>
              ))}
            </div>
          </div>
        </section>

        <p className={`text-[11px] leading-relaxed ${muted}`}>{t.note}</p>
      </div>
    </div>
  );
}
