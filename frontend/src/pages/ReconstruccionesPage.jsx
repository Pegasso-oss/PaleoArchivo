// src/pages/ReconstruccionesPage.jsx
// Reconstrucciones (/reconstrucciones): cómo ha cambiado la imagen de algunos animales del archivo desde
// las primeras restauraciones del siglo XIX hasta hoy (data/reconstructions.js).
import React from "react";
import { Link } from "react-router-dom";
import { History } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { RECONSTRUCTIONS } from "../data/reconstructions";
import { allAnimals } from "../data/allData";
import { getDietConfig } from "../data/dietConfig";
import ReconstructionTimeline from "../components/ReconstructionTimeline";

export default function ReconstruccionesPage() {
  const { theme, language } = useUser();
  const rt = useTranslation().tSection("reconstructions");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-10">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><History size={13} /> {rt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{rt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{rt.intro}</p>
        </header>
        {RECONSTRUCTIONS.map((entry) => {
          const animal = allAnimals.find((a) => a.id === entry.id);
          const hex = getDietConfig(animal.dieta).fill;
          return (
            <section key={entry.id} className="flex flex-col gap-3">
              <Link to={`/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`}
                className="self-start text-2xl font-black uppercase tracking-tight hover:underline" style={{ color: hex }}>
                {animal.nombre}
              </Link>
              <ReconstructionTimeline entry={entry} language={language} hex={hex} isLight={isLight} />
            </section>
          );
        })}
      </div>
    </div>
  );
}
