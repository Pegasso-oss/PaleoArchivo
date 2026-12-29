// src/components/LandscapeSection.jsx
// «Paisaje» de un período (v0.13): cómo era su vegetación, con sus fuentes (data/landscapes.js). Sale en la
// página de cada período y, uno tras otro, en /paisajes.
import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { LANDSCAPES } from "../data/landscapes";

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
      <p className={`mt-2 text-sm leading-relaxed max-w-3xl ${isLight ? "text-stone-700" : "text-stone-300"}`}>{l.text[language] ?? l.text.es}</p>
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
