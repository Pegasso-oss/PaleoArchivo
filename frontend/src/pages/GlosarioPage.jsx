// src/pages/GlosarioPage.jsx
// Glosario (/glosario): los términos técnicos de los artículos, por orden alfabético en el idioma
// activo. Los artículos enlazan aquí (/glosario#término) desde la primera aparición de cada término.
import React, { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { BookA } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { GLOSSARY } from "../data/glossary";

export default function GlosarioPage() {
  const { theme, language } = useUser();
  const gt = useTranslation().tSection("glossary");
  const { hash } = useLocation();
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const focus = decodeURIComponent(hash.slice(1));

  const entries = useMemo(() => [...GLOSSARY]
    .sort((a, b) => a.forms[language][0].localeCompare(b.forms[language][0], language)), [language]);

  useEffect(() => {
    if (focus) document.getElementById(focus)?.scrollIntoView({ block: "center" });
  }, [focus]);

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[900px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><BookA size={13} /> {gt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{gt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{gt.intro}</p>
        </header>
        <dl className="flex flex-col gap-3">
          {entries.map((e) => (
            <div key={e.id} id={e.id}
              className={`rounded-xl border px-5 py-4 scroll-mt-28 ${e.id === focus ? "border-amber-500" : isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`}>
              <dt className={`text-base font-black ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{e.forms[language][0]}</dt>
              <dd className={`mt-1 text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>{e.def[language]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
