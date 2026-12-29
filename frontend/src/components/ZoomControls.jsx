// src/components/ZoomControls.jsx
// Botones de zoom de las gráficas del tiempo (useTimeZoom): ampliar, reducir y ver todo, con la ayuda
// de cómo usar la rueda, el pellizco y el arrastre.
import React from "react";
import { Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

export default function ZoomControls({ zoom, isLight, range }) {
  const { tSection } = useTranslation();
  const t = tSection("chartZoom");
  const btn = `w-8 h-8 flex items-center justify-center rounded-lg border transition-colors disabled:opacity-40 ${
    isLight ? "border-stone-200 bg-white text-stone-600 hover:text-amber-700" : "border-white/[0.08] bg-white/[0.04] text-stone-300 hover:text-amber-500"}`;
  return (
    <div className="flex flex-wrap items-center gap-2 mb-2">
      <button type="button" className={btn} onClick={zoom.zoomIn} aria-label={t.zoomIn} title={t.zoomIn}><ZoomIn size={15} /></button>
      <button type="button" className={btn} onClick={zoom.zoomOut} disabled={!zoom.zoomed} aria-label={t.zoomOut} title={t.zoomOut}><ZoomOut size={15} /></button>
      <button type="button" className={btn} onClick={zoom.reset} disabled={!zoom.zoomed} aria-label={t.reset} title={t.reset}><Maximize2 size={14} /></button>
      <span className={`text-[11px] ${isLight ? "text-stone-500" : "text-stone-400"}`} aria-live="polite">
        {zoom.zoomed ? range : t.hint}
      </span>
    </div>
  );
}
