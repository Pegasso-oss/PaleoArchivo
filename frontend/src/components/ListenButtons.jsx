// src/components/ListenButtons.jsx
// "Escuchar la ficha": lee en voz alta el artículo en el idioma activo y pronuncia el nombre, con la
// síntesis de voz del navegador (hooks/speech.js). Si el navegador no tiene síntesis de voz, no se muestra.
import React, { useEffect, useState } from "react";
import { Volume2, Square, AudioLines } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { ARTICLE_SECTIONS } from "../data/articles";
import { speak, speechSupported as supported, sentences } from "../hooks/speech";

export default function ListenButtons({ animal, article, language, hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
  const at = useTranslation().tSection("article");
  // Lo que se está leyendo, como "ficha:idioma"; al cambiar de ficha o de idioma deja de coincidir.
  const key = `${animal.id}:${language}`;
  const [readingKey, setReadingKey] = useState(null);
  const reading = readingKey === key;

  // Al cambiar de ficha o de idioma, o al salir de la página, se calla.
  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [key]);

  if (!supported || !article) return null;

  const readAll = () => {
    if (reading) { window.speechSynthesis.cancel(); setReadingKey(null); return; }
    const texts = [animal.nombre + ".", ...ARTICLE_SECTIONS.flatMap((section) => [
      ...(section === "resumen" ? [] : [at[section] + "."]),
      ...sentences(article[section]),
    ])];
    setReadingKey(key);
    speak(texts, language, () => setReadingKey((k) => (k === key ? null : k)));
  };

  const pronounce = () => { setReadingKey(null); speak([animal.nombre.toLowerCase()], language); };

  const btn = `flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors
    ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`;

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={readAll} aria-pressed={reading} className={btn} style={{ borderColor: `${hex}50`, color: hex }}>
        {reading ? <Square size={12} /> : <Volume2 size={13} />} {reading ? dd.listenStop : dd.listen}
      </button>
      <button onClick={pronounce} className={btn} style={{ borderColor: `${hex}30`, color: hex }}>
        <AudioLines size={13} /> {dd.pronounce}
      </button>
    </div>
  );
}
