// src/pages/GuiaFosilesPage.jsx
// Guía de campo de fósiles (/guia-fosiles, v0.14): cómo reconocer los fósiles más comunes, qué hacer
// si encuentras uno y qué dice la ley en España (data/fossilGuide.js).
import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Compass, Scale, AlertTriangle } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { FOSSILS, PSEUDOFOSSILS, STEPS, LAW } from "../data/fossilGuide";
import { animalPath } from "../data/randomAnimal";
import { animalColor } from "../data/taxonomy";
import { sizedImage } from "../data/imageFit";

const byName = new Map(allAnimals.map((a) => [a.nombre, a]));

export default function GuiaFosilesPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const g = tSection("fossilGuide");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const body = isLight ? "text-stone-700" : "text-stone-300";
  const heading = isLight ? "text-stone-900" : "text-[#fef3c7]";
  const card = isLight ? "bg-white border-stone-200" : "bg-white/[0.03] border-white/10";
  const sourceLink = (source) => (
    <a href={source.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-widest hover:underline ${muted}`}>
      {g.source}: {source.titulo} <ExternalLink size={10} />
    </a>
  );

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1000px] mx-auto flex flex-col gap-10">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Compass size={13} /> {g.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${heading}`}>{g.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{g.intro}</p>
        </header>

        <section aria-labelledby="guia-reconocer">
          <h2 id="guia-reconocer" className={`text-[13px] font-black uppercase tracking-[0.2em] mb-4 ${heading}`}>{g.recognize}</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {FOSSILS.map((f) => {
              const animals = f.fichas.map((name) => byName.get(name)).filter(Boolean);
              return (
                <li key={f.id} className={`rounded-xl border p-5 flex flex-col gap-3 ${card}`}>
                  <div>
                    <h3 className={`text-[17px] font-black uppercase tracking-tight flex items-center gap-2 ${heading}`}>
                      <span aria-hidden="true">{f.emoji}</span> {f.name[language]}
                    </h3>
                    <p className="text-[11px] uppercase tracking-widest text-amber-500 mt-1">{f.age[language]}</p>
                  </div>
                  <p className={`text-[13px] leading-relaxed ${body}`}><span className="font-black text-amber-500">{g.look}: </span>{f.look[language]}</p>
                  <p className={`text-[13px] leading-relaxed ${body}`}><span className="font-black text-amber-500">{g.confuse}: </span>{f.confuse[language]}</p>
                  {animals.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] uppercase tracking-widest ${muted}`}>{g.records}</span>
                      {animals.map((animal) => (
                        <Link key={animal.id} to={animalPath(animal)}
                          className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-[11px] font-bold uppercase transition-colors ${isLight ? "bg-white border-stone-200 hover:border-amber-400" : "bg-white/[0.04] border-white/10 hover:border-amber-500/50"}`}
                          style={{ color: animalColor(animal) }}>
                          <img src={sizedImage(animal.imagen, "thumb")} alt="" loading="lazy" decoding="async" className="w-6 h-6 rounded-full object-cover" />
                          {animal.nombre}
                        </Link>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto">{sourceLink(f.source)}</div>
                </li>
              );
            })}
          </ul>
          <div className={`rounded-xl border p-5 mt-4 ${card}`}>
            <h3 className={`text-[14px] font-black uppercase tracking-tight ${heading}`}>{g.pseudo}</h3>
            <p className={`text-[13px] leading-relaxed mt-2 ${body}`}>{PSEUDOFOSSILS.text[language]}</p>
            <div className="mt-2">{sourceLink(PSEUDOFOSSILS.source)}</div>
          </div>
        </section>

        <section aria-labelledby="guia-pasos">
          <h2 id="guia-pasos" className={`text-[13px] font-black uppercase tracking-[0.2em] mb-4 ${heading}`}>{g.steps}</h2>
          <ol className="flex flex-col gap-3">
            {STEPS.map((step, i) => (
              <li key={step.es} className={`rounded-xl border p-4 flex gap-4 items-start ${card}`}>
                <span className="shrink-0 w-8 h-8 rounded-full bg-amber-600 text-black font-black flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                <p className={`text-[13px] leading-relaxed pt-1 ${body}`}>{step[language]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="guia-ley">
          <h2 id="guia-ley" className={`text-[13px] font-black uppercase tracking-[0.2em] mb-2 flex items-center gap-2 ${heading}`}><Scale size={14} /> {g.law}</h2>
          <p className={`text-[13px] leading-relaxed mb-4 ${muted}`}>{g.lawIntro}</p>
          <dl className="flex flex-col gap-3">
            {LAW.articles.map((a) => (
              <div key={a.ref} className={`rounded-xl border p-4 ${card}`}>
                <dt><a href={a.url} target="_blank" rel="noreferrer" className="text-[11px] font-black uppercase tracking-widest text-amber-500 hover:underline inline-flex items-center gap-1">{a.ref} <ExternalLink size={10} /></a></dt>
                <dd className={`text-[13px] leading-relaxed mt-1 ${body}`}>{a[language]}</dd>
              </div>
            ))}
          </dl>
          <p className={`text-[13px] leading-relaxed mt-4 ${body}`}>{LAW.regions[language]}</p>
          <p className={`text-[12px] leading-relaxed mt-4 flex gap-2 items-start ${muted}`}><AlertTriangle size={14} className="shrink-0 mt-0.5 text-amber-500" /> {g.disclaimer}</p>
          <div className="mt-2">{sourceLink(LAW.source)}</div>
        </section>
      </div>
    </div>
  );
}
