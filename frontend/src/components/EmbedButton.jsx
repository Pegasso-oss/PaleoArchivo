// src/components/EmbedButton.jsx
// Botón "Insertar" de la ficha (v0.11, datos abiertos): despliega el código <iframe> de la tarjeta de
// /insertar/<nombre>, en el idioma de la web, para pegarlo en un blog o la web de un colegio.
import React, { useState } from "react";
import { Code } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { embedCode } from "../data/openData";

const CONFIRM_MS = 3000;

export default function EmbedButton({ animal, language, hex, isLight }) {
  const od = useTranslation().tSection("openData");
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const code = embedCode(animal, language);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), CONFIRM_MS);
  };

  return (
    <>
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors
          ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
        style={{ borderColor: `${hex}30`, color: hex }}>
        <Code size={13} /> {od.button}
      </button>
      {open && (
        <div className={`basis-full rounded-xl border p-4 flex flex-col gap-2 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.03] border-white/[0.08]"}`}>
          <p className="font-mono text-[11px] uppercase tracking-widest font-black" style={{ color: hex }}>{od.panelTitle}</p>
          <p className={`text-[13px] ${isLight ? "text-stone-600" : "text-stone-400"}`}>{od.panelHelp}</p>
          <textarea readOnly value={code} rows={3} onFocus={(e) => e.target.select()} aria-label={od.panelTitle}
            className={`w-full rounded-lg border p-2 font-mono text-[11px] ${isLight ? "bg-stone-50 border-stone-200 text-stone-700" : "bg-black/30 border-white/10 text-stone-300"}`} />
          <div className="flex items-center gap-3">
            <button onClick={copy} className="px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-widest font-black text-stone-950" style={{ backgroundColor: hex }}>
              {od.copy}
            </button>
            <span aria-live="polite" className="font-mono text-[11px]" style={{ color: hex }}>{copied ? od.copied : ""}</span>
          </div>
        </div>
      )}
    </>
  );
}
