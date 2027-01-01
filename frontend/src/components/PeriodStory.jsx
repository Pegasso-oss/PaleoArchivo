// src/components/PeriodStory.jsx
// Relato en audio de un período (v0.14): un botón que lo lee en voz alta con la síntesis de voz del
// navegador y, salvo en la cronología (compact), el texto con enlaces a las fichas y sus fuentes. Los
// relatos (data/periodStories.js) se cargan aparte, solo cuando se muestra el componente.
import React, { useEffect, useRef, useState } from "react";
import { Headphones, Square } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { speak, stopSpeaking, speechSupported, sentences } from "../hooks/speech";
import { RichText } from "./ArticleSections";
import { LANDSCAPES } from "../data/landscapes";

let storiesPromise;
const loadStories = () => (storiesPromise ??= Promise.all([import("../data/periodStories"), import("../data/climate")])
  .then(([s, c]) => ({ stories: s.PERIOD_STORIES, sources: [c.CLIMATE_SOURCE, c.SEA_LEVEL_SOURCE] })));

export default function PeriodStory({ period, title, accentHex = "#d97706", textColor = accentHex, compact = false, className = "" }) {
  const { theme, language } = useUser();
  const t = useTranslation().tSection("periodStory");
  const isLight = theme === "light";
  const [data, setData] = useState(null);
  // Lo que se está leyendo, como "período:idioma"; al cambiar de período o de idioma deja de coincidir.
  const key = `${period}:${language}`;
  const [readingKey, setReadingKey] = useState(null);
  const reading = readingKey === key;
  const readingRef = useRef(false);
  useEffect(() => { readingRef.current = reading; }, [reading]);

  useEffect(() => { let alive = true; loadStories().then((d) => alive && setData(d)); return () => { alive = false; }; }, []);
  // Al cambiar de período o de idioma, o al salir, se calla, si era este relato el que sonaba.
  useEffect(() => () => { if (readingRef.current) stopSpeaking(); }, [key]);

  const text = data?.stories[period]?.[language] ?? data?.stories[period]?.es;
  if (!text || (compact && !speechSupported)) return null;

  const toggle = () => {
    if (reading) { stopSpeaking(); setReadingKey(null); return; }
    setReadingKey(key);
    speak([`${title}.`, ...sentences(text)], language, () => setReadingKey((k) => (k === key ? null : k)));
  };

  const button = speechSupported && (
    <button type="button" onClick={toggle} aria-pressed={reading}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
      style={{ borderColor: `${accentHex}66`, color: textColor }}>
      {reading ? <Square size={12} aria-hidden="true" /> : <Headphones size={13} aria-hidden="true" />} {reading ? t.stop : t.listen}
    </button>
  );
  if (compact) return <div className={className}>{button}</div>;

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const sources = [...(LANDSCAPES[period]?.sources ?? []).map((s) => ({ label: s.label, url: s.url })),
    ...data.sources.map((s) => ({ label: s.title.split(",")[0], url: s.doi }))];
  return (
    <section className={`rounded-2xl border p-5 ${className} ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`}
      aria-labelledby={`relato-${period}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] mb-1" style={{ color: accentHex }}>{t.heading}</p>
          <h2 id={`relato-${period}`} className={`font-mono font-black uppercase tracking-tight text-lg ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>
            {t.title.replace("{period}", title)}
          </h2>
        </div>
        {button}
      </div>
      <details className="mt-3 group">
        <summary className={`cursor-pointer font-mono text-[11px] uppercase tracking-wide ${muted} hover:underline`}>{t.read}</summary>
        <p className={`mt-2 text-sm leading-relaxed max-w-3xl ${isLight ? "text-stone-700" : "text-stone-300"}`}>
          <RichText text={text} hex={accentHex} />
        </p>
        <p className={`mt-3 text-[11px] leading-relaxed ${muted}`}>
          <span className="font-mono uppercase tracking-wide">{t.basedOn}: </span>
          {sources.map((s, i) => (
            <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noreferrer" className="hover:underline" style={{ color: accentHex }}>{s.label}</a></span>
          ))}
          {" · "}{t.records}
        </p>
      </details>
    </section>
  );
}
