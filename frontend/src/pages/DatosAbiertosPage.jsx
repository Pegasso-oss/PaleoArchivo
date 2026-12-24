// src/pages/DatosAbiertosPage.jsx
// Datos abiertos (/datos-abiertos, v0.11): cómo leer las fichas desde otros programas (los JSON de
// /datos/, ver scripts/build-open-data.mjs) y cómo insertar la tarjeta de una ficha en otra web.
import React from "react";
import { Database, ExternalLink } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { OPEN_DATA_INDEX, openDataRecord, embedCode, embedUrl } from "../data/openData";

const EXAMPLE = allAnimals.find((a) => a.nombre === "TYRANNOSAURUS") ?? allAnimals[0];

export default function DatosAbiertosPage() {
  const { theme, language } = useUser();
  const od = useTranslation().tSection("openData");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = `rounded-2xl border p-5 flex flex-col gap-3 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`;
  const code = `block w-full overflow-x-auto rounded-lg p-3 text-[12px] ${isLight ? "bg-stone-100 text-stone-700" : "bg-black/40 text-amber-200"}`;

  const sections = [
    { title: od.allTitle, desc: od.allDesc.replace("{n}", allAnimals.length), url: OPEN_DATA_INDEX },
    { title: od.oneTitle, desc: od.oneDesc, url: openDataRecord(EXAMPLE.id) },
  ];

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[900px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Database size={13} /> {od.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{od.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{od.intro}</p>
        </header>

        {sections.map((s) => (
          <section key={s.title} className={card}>
            <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500">{s.title}</h2>
            <p className={`text-[13px] leading-relaxed ${muted}`}>{s.desc}</p>
            <code className={code}>GET {s.url}</code>
            <a href={s.url} target="_blank" rel="noreferrer" className="self-start inline-flex items-center gap-1 text-[11px] uppercase tracking-widest font-bold text-amber-500 hover:underline">
              {od.open} <ExternalLink size={11} />
            </a>
          </section>
        ))}

        <section className={card}>
          <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500">{od.embedTitle}</h2>
          <p className={`text-[13px] leading-relaxed ${muted}`}>{od.embedDesc}</p>
          <p className={`text-[10px] uppercase tracking-widest ${muted}`}>{od.example}</p>
          <code className={`${code} whitespace-pre-wrap break-all`}>{embedCode(EXAMPLE, language)}</code>
          <iframe src={embedUrl(EXAMPLE, language).replace(/^https:\/\/paleoarchivo\.vercel\.app/, "")}
            title={`${EXAMPLE.nombre} · PaleoArchivo`} width="360" height="560" loading="lazy"
            className="max-w-full rounded-2xl border-0" />
        </section>

        <section className={card}>
          <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500">{od.licTitle}</h2>
          <p className={`text-[13px] leading-relaxed ${muted}`}>{od.licDesc}</p>
        </section>
      </div>
    </div>
  );
}
