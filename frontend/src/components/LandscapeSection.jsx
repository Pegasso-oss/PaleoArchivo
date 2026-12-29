// src/components/LandscapeSection.jsx
// «Paisaje» de un período (v0.13): cómo era su vegetación, con sus fuentes (data/landscapes.js). Sale en la
// página de cada período y, uno tras otro, en /paisajes.
import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { LANDSCAPES } from "../data/landscapes";

const COMMONS = "https://commons.wikimedia.org/wiki/";
const photoUrl = (file, width) => `${COMMONS}Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
const photoPage = (file) => `${COMMONS}File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export default function LandscapeSection({ period, accentHex = "#d97706", showLink = true, compact = false }) {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("landscapes");
  const isLight = theme === "light";
  const l = LANDSCAPES[period];
  if (!l) return null;
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  return (
    <section className={`rounded-2xl border p-5 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`}
      aria-labelledby={`paisaje-${period}`}>
      {!compact && <p className="font-mono text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: accentHex }}>{t.heading}</p>}
      <h2 id={`paisaje-${period}`} className={`font-mono font-black uppercase tracking-tight text-lg ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>
        <span aria-hidden="true" className="mr-2">{l.emoji}</span>{l.title[language] ?? l.title.es}
      </h2>
      <div className={`mt-2 flex flex-col ${l.photo ? "md:flex-row md:items-start" : ""} gap-4`}>
        <p className={`text-sm leading-relaxed max-w-3xl flex-1 ${isLight ? "text-stone-700" : "text-stone-300"}`}>{l.text[language] ?? l.text.es}</p>
        {l.photo && (
          <figure className="md:w-72 shrink-0">
            <a href={photoPage(l.photo.file)} target="_blank" rel="noreferrer" className="block">
              <img src={photoUrl(l.photo.file, 500)} srcSet={`${photoUrl(l.photo.file, 500)} 500w, ${photoUrl(l.photo.file, 800)} 800w`} sizes="(min-width: 768px) 288px, 100vw"
                alt={l.photo.caption[language] ?? l.photo.caption.es} loading="lazy" decoding="async"
                className={`w-full max-h-64 rounded-xl object-contain ${isLight ? "bg-stone-100" : "bg-black/30"}`} />
            </a>
            <figcaption className={`mt-1.5 text-[11px] leading-snug ${muted}`}>
              {l.photo.caption[language] ?? l.photo.caption.es}{" "}
              <a href={photoPage(l.photo.file)} target="_blank" rel="noreferrer" className="hover:underline">
                {t.photo}: {l.photo.author} · {l.photo.license} · Wikimedia Commons
              </a>
            </figcaption>
          </figure>
        )}
      </div>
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
