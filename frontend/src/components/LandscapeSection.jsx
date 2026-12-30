// src/components/LandscapeSection.jsx
// «Paisaje» de un período (v0.13): cómo era su vegetación, con sus fuentes (data/landscapes.js). Sale en la
// página de cada período y, uno tras otro, en /paisajes.
import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { LANDSCAPES } from "../data/landscapes";
import { allAnimals } from "../data/allData";
import { animalPath } from "../data/randomAnimal";

// Fichas de plantas del catálogo, por período, para enlazarlas desde su paisaje.
const PLANT_CLADES = new Set(["Plantae", "Tracheophyta"]);
const plantsOf = (period) => allAnimals.filter((a) => a.era === period && PLANT_CLADES.has(a.clado));

const COMMONS = "https://commons.wikimedia.org/wiki/";
const photoUrl = (file, width) => `${COMMONS}Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
const photoPage = (file) => `${COMMONS}File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export default function LandscapeSection({ period, accentHex = "#d97706", showLink = true, compact = false, className = "" }) {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("landscapes");
  const isLight = theme === "light";
  const l = LANDSCAPES[period];
  if (!l) return null;
  const plants = plantsOf(period);
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  return (
    <section className={`rounded-2xl border ${compact ? "p-4" : "p-5"} ${className} ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`}
      aria-labelledby={`paisaje-${period}`}>
      {!compact && <p className="font-mono text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: accentHex }}>{t.heading}</p>}
      <h2 id={`paisaje-${period}`} className={`font-mono font-black uppercase tracking-tight text-lg ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>
        <span aria-hidden="true" className="mr-2">{l.emoji}</span>{l.title[language] ?? l.title.es}
      </h2>
      {/* En /paisajes (compact), la foto va al lado y más pequeña para que cada tarjeta sea baja. */}
      <div className={`mt-2 flex ${compact ? "flex-row items-start gap-3" : `flex-col ${l.photo ? "md:flex-row md:items-start" : ""} gap-4`}`}>
        <p className={`${compact ? "text-[13px]" : "text-sm"} leading-relaxed max-w-3xl flex-1 min-w-0 ${isLight ? "text-stone-700" : "text-stone-300"}`}>{l.text[language] ?? l.text.es}</p>
        {l.photo && (
          <figure className={`${compact ? "w-28 sm:w-44" : "md:w-72"} shrink-0`}>
            <a href={photoPage(l.photo.file)} target="_blank" rel="noreferrer" className="block">
              <img src={photoUrl(l.photo.file, 500)} srcSet={`${photoUrl(l.photo.file, 500)} 500w, ${photoUrl(l.photo.file, 800)} 800w`} sizes="(min-width: 768px) 288px, 100vw"
                alt={l.photo.caption[language] ?? l.photo.caption.es} title={l.photo.caption[language] ?? l.photo.caption.es} loading="lazy" decoding="async"
                className={`w-full ${compact ? "h-24 sm:h-32 object-cover" : "max-h-64 object-contain"} rounded-xl ${isLight ? "bg-stone-100" : "bg-black/30"}`} />
            </a>
            <figcaption className={`mt-1.5 ${compact ? "text-[10px]" : "text-[11px]"} leading-snug ${muted}`}>
              {!compact && <>{l.photo.caption[language] ?? l.photo.caption.es}{" "}</>}
              <a href={photoPage(l.photo.file)} target="_blank" rel="noreferrer" className="hover:underline">
                {t.photo}: {l.photo.author} · {l.photo.license} · Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        )}
      </div>
      {plants.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className={`font-mono text-[11px] uppercase tracking-wide ${muted}`}>{t.plants}:</span>
          {plants.map((p) => (
            <Link key={p.id} to={animalPath(p)} className="rounded-full border px-2.5 py-0.5 text-xs italic hover:underline"
              style={{ color: accentHex, borderColor: `${accentHex}55` }}>
              {p.nombre.charAt(0) + p.nombre.slice(1).toLowerCase()}
            </Link>
          ))}
        </div>
      )}
      <div className={`mt-3 text-[11px] leading-relaxed ${muted}`}>
        <span className="font-mono uppercase tracking-wide">{t.source}: </span>
        {l.sources.map((s, i) => (
          <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noreferrer" className="hover:underline" style={{ color: accentHex }}>{s.label}</a></span>
        ))}
      </div>
      {showLink && (
        <Link to="/paisajes" className="inline-block mt-3 font-mono text-[11px] uppercase tracking-wide hover:underline" style={{ color: accentHex }}>
          {t.seeAll} →
        </Link>
      )}
    </section>
  );
}
