// src/pages/RaicesPage.jsx
// Raíces de los nombres (/raices?raiz=…): diccionario de raíces griegas y latinas con su significado y
// las fichas cuyo nombre las lleva. ?raiz= resalta una raíz y la lleva a la vista.
import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Languages, Search } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { NAME_ROOTS } from "../data/nameRoots";
import { animalColor } from "../data/taxonomy";

const ROOTS = NAME_ROOTS
  .map((root) => ({ ...root, animals: allAnimals.filter((a) => root.match.test(a.nombre.toLowerCase())) }))
  .sort((a, b) => b.animals.length - a.animals.length || a.id.localeCompare(b.id));

export default function RaicesPage() {
  const { theme, language } = useUser();
  const rt = useTranslation().tSection("roots");
  const isLight = theme === "light";
  const [params] = useSearchParams();
  const focus = params.get("raiz") || "";
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (focus) document.getElementById(`raiz-${focus}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focus]);

  const q = query.trim().toLowerCase();
  const shown = q
    ? ROOTS.filter((r) => r.id.includes(q) || r.word.toLowerCase().includes(q) || r.meaning[language].toLowerCase().includes(q)
      || r.animals.some((a) => a.nombre.toLowerCase().includes(q)))
    : ROOTS;

  const muted = isLight ? "text-stone-500" : "text-stone-400";

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1300px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Languages size={13} /> {rt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{rt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{rt.intro}</p>
        </header>

        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border max-w-md ${isLight ? "border-stone-200 bg-white" : "border-white/10 bg-white/[0.03]"}`}>
          <Search size={14} className="text-amber-500" />
          <label htmlFor="roots-search" className="sr-only">{rt.search}</label>
          <input id="roots-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={rt.search}
            className="flex-1 bg-transparent text-[12px] outline-none" />
        </div>

        {shown.length === 0 && <p className={`text-sm ${muted}`}>{rt.empty}</p>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((root) => (
            <section key={root.id} id={`raiz-${root.id}`}
              className={`rounded-2xl border p-5 flex flex-col gap-3 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}
                ${root.id === focus ? "ring-2 ring-amber-500" : ""}`}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-2xl font-black italic text-amber-500">-{root.id}-</h2>
                <span className={`text-[11px] ${muted}`}>{rt.count.replace("{n}", root.animals.length)}</span>
              </div>
              <p className="text-sm">
                <span className="font-bold">{root.meaning[language]}</span>
                <span className={`ml-2 ${muted}`}>· {rt.origins[root.origin]} <i>{root.word}</i></span>
              </p>
              <div className="flex flex-wrap gap-1.5">
                {root.animals.map((a) => (
                  <Link key={a.id} to={`/animal/${encodeURIComponent(a.nombre.toLowerCase())}`}
                    className={`text-[11px] uppercase px-2 py-1 rounded-md border hover:opacity-80 ${isLight ? "border-stone-200" : "border-white/10"}`}
                    style={{ color: animalColor(a) }}>
                    {a.nombre}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
