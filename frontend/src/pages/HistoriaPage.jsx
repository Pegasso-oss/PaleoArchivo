// src/pages/HistoriaPage.jsx
// Historia de la paleontología (/historia, v0.14): línea de tiempo de los grandes hallazgos
// (data/history.js), cada uno con su fuente y enlazado a las fichas que describieron.
import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ScrollText, Skull } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { HISTORY } from "../data/history";
import { animalPath } from "../data/randomAnimal";
import { animalColor } from "../data/taxonomy";
import { sizedImage } from "../data/imageFit";
import { getExtinction } from "../data/extinctionData";

const byName = new Map(allAnimals.map((a) => [a.nombre, a]));

export default function HistoriaPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const hs = tSection("history");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[860px] mx-auto flex flex-col gap-8">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><ScrollText size={13} /> {hs.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{hs.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{hs.intro}</p>
        </header>

        <ol className={`relative border-l-2 ml-3 md:ml-16 flex flex-col gap-8 ${isLight ? "border-amber-600/30" : "border-amber-500/25"}`}>
          {HISTORY.map((h) => {
            const animals = h.fichas.map((name) => byName.get(name)).filter(Boolean);
            const extinction = h.extincion && getExtinction(h.extincion);
            return (
              <li key={`${h.year}-${h.title.es}`} className="relative pl-6 md:pl-8">
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-amber-600 border-4 border-[#141210]" aria-hidden="true" />
                <p className="md:absolute md:-left-[88px] md:top-0 md:w-16 md:text-right text-[15px] font-black text-amber-500 tabular-nums">{h.year}</p>
                <h2 className={`text-[16px] font-black uppercase tracking-tight ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{h.title[language]}</h2>
                <p className={`text-[14px] leading-relaxed mt-2 ${isLight ? "text-stone-700" : "text-stone-300"}`}>{h.text[language]}</p>

                {(animals.length > 0 || extinction) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] uppercase tracking-widest ${muted}`}>{hs.records}</span>
                    {animals.map((animal) => (
                      <Link key={animal.id} to={animalPath(animal)}
                        className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-[11px] font-bold uppercase transition-colors ${isLight ? "bg-white border-stone-200 hover:border-amber-400" : "bg-white/[0.04] border-white/10 hover:border-amber-500/50"}`}
                        style={{ color: animalColor(animal) }}>
                        <img src={sizedImage(animal.imagen, "thumb")} alt="" loading="lazy" decoding="async" className="w-6 h-6 rounded-full object-cover" />
                        {animal.nombre}
                      </Link>
                    ))}
                    {extinction && (
                      <Link to={`/extincion/${extinction.id}`}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-bold uppercase text-red-400 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/10"}`}>
                        <Skull size={12} /> {extinction.text[language]?.name ?? extinction.text.es.name}
                      </Link>
                    )}
                  </div>
                )}

                <a href={h.source.url} target="_blank" rel="noreferrer" className={`mt-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-widest hover:underline ${muted}`}>
                  {hs.source}: {h.source.titulo} <ExternalLink size={10} />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
