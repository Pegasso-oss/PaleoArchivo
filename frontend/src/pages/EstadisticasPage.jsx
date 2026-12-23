// src/pages/EstadisticasPage.jsx
// El archivo en cifras (/estadisticas): todo se calcula a partir del catálogo y de los artículos del
// idioma activo, así que se actualiza solo cuando cambian las fichas.
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart3 } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { ERAS } from "../data/timelineData";
import { DIET_CONFIG, getDietLabel } from "../data/dietConfig";
import { CLADES, animalGroup, cladeLabel } from "../data/taxonomy";
import { parseSizeMeters, formatMeasure } from "../data/sizeUtils";
import { loadAllArticles } from "../data/articles";

const PERIODS = ERAS.flatMap((era) => era.periodos.map((p) => p.nombre));
const countBy = (keyOf) => allAnimals.reduce((m, a) => m.set(keyOf(a), (m.get(keyOf(a)) || 0) + 1), new Map());
const byLength = [...allAnimals].sort((a, b) => parseSizeMeters(b.longitud) - parseSizeMeters(a.longitud));
const sources = allAnimals.reduce((n, a) => n + (a.fuentes?.length || 0), 0);
const living = allAnimals.filter((a) => a.estado === "VIVO").length;
const latestExtinct = allAnimals.filter((a) => a.extincion?.year).sort((a, b) => b.extincion.year - a.extincion.year)[0];
const withRivals = allAnimals.filter((a) => a.rival?.length).length;

const words = (article) => Object.values(article).join(" ").split(/\s+/).filter(Boolean).length;

function Bars({ rows, isLight, max = Math.max(...rows.map((r) => r.value)) }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {rows.map((r) => (
        <li key={r.key} className="grid grid-cols-[minmax(0,9rem)_1fr_2rem] items-center gap-3 text-[12px]">
          {r.to
            ? <Link to={r.to} className="truncate hover:underline">{r.label}</Link>
            : <span className="truncate">{r.label}</span>}
          <span className={`h-3 rounded-sm ${isLight ? "bg-stone-100" : "bg-white/[0.05]"}`}>
            <span className="block h-full rounded-sm" style={{ width: `${(r.value / max) * 100}%`, backgroundColor: r.color }} />
          </span>
          <span className="text-right font-bold">{r.value}</span>
        </li>
      ))}
    </ul>
  );
}

export default function EstadisticasPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const st = tSection("stats");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const [wordCount, setWordCount] = useState({ language: null, value: null });

  useEffect(() => {
    let active = true;
    loadAllArticles().then((all) => {
      if (active) setWordCount({ language, value: Object.values(all[language]).reduce((n, a) => n + words(a), 0) });
    });
    return () => { active = false; };
  }, [language]);

  const fmt = (n) => new Intl.NumberFormat(language).format(n);
  const card = `rounded-2xl border p-5 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`;
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const h2 = "text-[11px] uppercase tracking-[0.2em] font-bold text-amber-500 mb-4";

  const periodCounts = countBy((a) => a.era);
  const groupCounts = countBy((a) => animalGroup(a)?.id);
  const dietCounts = countBy((a) => a.dieta);

  const tiles = [
    { label: st.records, value: fmt(allAnimals.length) },
    { label: st.periods, value: fmt(PERIODS.length) },
    { label: st.clades, value: fmt(CLADES.length) },
    { label: st.sources, value: fmt(sources) },
    { label: st.words, value: wordCount.language === language && wordCount.value !== null ? fmt(wordCount.value) : "…" },
    { label: st.withRivals, value: fmt(withRivals) },
  ];

  const extremes = [
    { label: st.longest, animal: byLength[0], value: formatMeasure(byLength[0].longitud, language) },
    { label: st.smallest, animal: byLength.at(-1), value: formatMeasure(byLength.at(-1).longitud, language) },
    { label: st.latestExtinct, animal: latestExtinct, value: String(latestExtinct.extincion.year) },
  ];

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><BarChart3 size={13} /> {st.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{st.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{st.intro}</p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {tiles.map((t) => (
            <div key={t.label} className={`rounded-xl p-4 ${isLight ? "bg-stone-100" : "bg-white/[0.05]"}`}>
              <p className={`text-[11px] uppercase tracking-widest ${muted}`}>{t.label}</p>
              <p className="text-2xl font-black mt-1">{t.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className={card}>
            <h2 className={h2}>{st.byPeriod}</h2>
            <Bars isLight={isLight} rows={PERIODS.map((p) => ({ key: p, label: periodNames[p], value: periodCounts.get(p) || 0, color: "#f59e0b" }))} />
          </section>
          <div className="flex flex-col gap-4">
            <section className={card}>
              <h2 className={h2}>{st.byDiet}</h2>
              <Bars isLight={isLight} rows={Object.entries(DIET_CONFIG)
                .map(([d, cfg]) => ({ key: d, label: getDietLabel(d, language), value: dietCounts.get(d) || 0, color: cfg.fill, to: `/archivo?diet=${encodeURIComponent(d)}` }))
                .filter((r) => r.value > 0).sort((a, b) => b.value - a.value)} />
            </section>
            <section className={card}>
              <h2 className={h2}>{st.extremes}</h2>
              <ul className="flex flex-col gap-2 text-[12px]">
                {extremes.map((e) => (
                  <li key={e.label} className="flex items-baseline justify-between gap-3">
                    <span className={muted}>{e.label}</span>
                    <span className="text-right">
                      <Link to={`/animal/${encodeURIComponent(e.animal.nombre.toLowerCase())}`} className="font-bold uppercase hover:underline">{e.animal.nombre}</Link>
                      <span className={`ml-2 ${muted}`}>{e.value}</span>
                    </span>
                  </li>
                ))}
                <li className="flex items-baseline justify-between gap-3">
                  <span className={muted}>{st.living}</span><span className="font-bold">{fmt(living)}</span>
                </li>
              </ul>
            </section>
          </div>
          <section className={`${card} lg:col-span-2`}>
            <h2 className={h2}>{st.byGroup}</h2>
            <div className="grid gap-x-8 lg:grid-cols-2">
              {(() => {
                const rows = [...groupCounts.entries()].filter(([id]) => id)
                  .map(([id, value]) => ({ key: id, label: cladeLabel(id, language), value, color: CLADES.find((c) => c.id === id).color, to: `/archivo?grupo=${encodeURIComponent(id)}` }))
                  .sort((a, b) => b.value - a.value);
                const half = Math.ceil(rows.length / 2);
                return [rows.slice(0, half), rows.slice(half)].map((part, i) => <Bars key={i} isLight={isLight} rows={part} max={rows[0].value} />);
              })()}
            </div>
            <p className={`text-[11px] mt-4 ${muted}`}>{st.groupNote}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
