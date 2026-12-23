// src/pages/MitosPage.jsx
// Mitos y realidades (/mitos): ideas populares sobre la paleontología frente a lo que dicen las
// fuentes, cada una enlazada a su ficha cuando la hay.
import React from "react";
import { Link } from "react-router-dom";
import { CircleX, CircleCheck, ExternalLink, HelpCircle } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { MYTHS } from "../data/myths";
import { animalColor } from "../data/taxonomy";

export default function MitosPage() {
  const { theme, language } = useUser();
  const mt = useTranslation().tSection("myths");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><HelpCircle size={13} /> {mt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{mt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{mt.intro}</p>
        </header>

        <ol className="grid gap-4 md:grid-cols-2">
          {MYTHS.map((m, i) => {
            const animal = m.ficha && allAnimals.find((a) => a.nombre === m.ficha);
            return (
              <li key={m.id} className={`rounded-2xl border p-5 flex flex-col gap-3 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`}>
                <p className="flex gap-2 text-sm font-bold text-red-400">
                  <CircleX size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <span><span className="sr-only">{mt.myth}: </span><span className={muted}>{i + 1}.</span> {m.myth[language]}</span>
                </p>
                <p className={`flex gap-2 text-[13px] leading-relaxed ${isLight ? "text-stone-700" : "text-stone-300"}`}>
                  <CircleCheck size={16} className="shrink-0 mt-0.5 text-green-500" aria-hidden="true" />
                  <span><span className="sr-only">{mt.reality}: </span>{m.reality[language]}</span>
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-3 text-[11px]">
                  {animal && (
                    <Link to={`/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`} className="uppercase font-bold hover:underline" style={{ color: animalColor(animal) }}>
                      {mt.seeRecord.replace("{name}", animal.nombre)}
                    </Link>
                  )}
                  <a href={m.source.url} target="_blank" rel="noreferrer" className={`flex items-center gap-1 hover:underline ${muted}`}>
                    {m.source.titulo} <ExternalLink size={10} />
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
