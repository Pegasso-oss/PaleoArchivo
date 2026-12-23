// src/components/ReconstructionTimeline.jsx
// "Cómo ha cambiado su imagen": las reconstrucciones de un animal en orden, de la más antigua a la de
// hoy, cada una con su fecha, qué mostraba y el enlace a su archivo en Wikimedia Commons.
import React from "react";
import { ExternalLink } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { commonsPhoto } from "../data/photos";

export default function ReconstructionTimeline({ entry, language, hex, isLight }) {
  const rt = useTranslation().tSection("reconstructions");
  return (
    <ol className="flex gap-3 overflow-x-auto pb-2 snap-x">
      {entry.steps.map((step) => {
        const photo = commonsPhoto(step.file);
        const today = step.label === null;
        return (
          <li key={step.file} className={`snap-start shrink-0 w-[260px] rounded-xl border overflow-hidden flex flex-col
            ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`}
            style={today ? { borderColor: hex } : undefined}>
            <div className="aspect-[4/3] bg-[#f3efe8]">
              <img src={photo.url} alt="" loading="lazy" className="w-full h-full object-contain" />
            </div>
            <div className="p-3 flex flex-col gap-1.5 flex-1">
              <span className="font-mono text-[11px] font-black uppercase tracking-widest" style={{ color: today ? hex : undefined }}>
                {today ? rt.today : step.label}
              </span>
              <p className={`text-sm leading-snug flex-1 ${isLight ? "text-stone-600" : "text-stone-300"}`}>{step.text[language]}</p>
              <a href={photo.fuente} target="_blank" rel="noreferrer"
                className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest hover:underline ${isLight ? "text-stone-400" : "text-stone-500"}`}>
                {rt.credit} <ExternalLink size={10} />
              </a>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
