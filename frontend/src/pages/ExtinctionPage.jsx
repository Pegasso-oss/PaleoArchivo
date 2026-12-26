// src/pages/ExtinctionPage.jsx
// /extinciones → índice de dossiers · /extincion/:id → dossier de una extinción masiva.
// Estilo de expediente del archivo (ArchiveHeader / ArchivePanel) con una línea del tiempo geológica.
import React from "react";
import { Link, useParams } from "react-router-dom";
import { AlertTriangle, Skull, Sprout, Microscope, BookOpen, ArrowRight } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { EXTINCTIONS, getExtinction } from "../data/extinctionData";
import { ERAS } from "../data/timelineData";
import { allAnimals } from "../data/allData";
import DinoCard from "../components/DinoCard";
import ArchiveHeader, { ArchivePanel } from "../components/ArchiveHeader";

const TIMELINE_START = 541; // Ma, inicio del Cámbrico
const textFor = (dossier, language) => dossier.text[language] || dossier.text.es;
const pos = (ma) => `${((TIMELINE_START - ma) / TIMELINE_START) * 100}%`;
const ERA_BANDS = ERAS.filter(e => e.era !== "Precámbrico").map(e => ({
  name: e.era, color: e.eraTextColor,
  start: Math.max(...e.periodos.map(p => p.inicio)), end: Math.min(...e.periodos.map(p => p.fin)),
}));
// Los nombres largos ("Ordovícico-Silúrico") se parten por el guion en dos líneas: en el móvil la línea del
// tiempo mide unos 280 px y, en una sola, chocan entre sí. "K-Pg" es corto y no se parte.
const labelLines = (label) => {
  const match = label.length > 8 && label.match(/^(.+?[-–])(.+)$/);
  return match ? [match[1], match[2]] : [label];
};
const recordNo = (d) => `EX-${String(EXTINCTIONS.indexOf(d) + 1).padStart(2, "0")}`;

function GeoTimeline({ activeId, language, isLight }) {
  const { tSection } = useTranslation();
  const xx = tSection("extinctionExtra");
  return (
    <div className={`rounded-2xl border p-5 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
        <p className={`text-[11px] font-black uppercase tracking-[0.25em] ${isLight ? "text-stone-600" : "text-[#c8b89a]"}`}>{xx.timelineTitle}</p>
        <p className={`text-[10px] uppercase tracking-widest ${isLight ? "text-stone-400" : "text-[#9a8a74]"}`}>{xx.timelineHint}</p>
      </div>
      <div className="relative h-[112px] mx-2">
        {/* bandas de era */}
        <div className="absolute inset-x-0 top-[60px] h-3 rounded-full overflow-hidden flex">
          {ERA_BANDS.map(b => (
            <div key={b.name} title={b.name} style={{ width: `${((b.start - b.end) / TIMELINE_START) * 100}%`, backgroundColor: `${b.color}66` }} />
          ))}
        </div>
        <div className="absolute inset-x-0 top-[78px] flex">
          {ERA_BANDS.map((b, i) => (
            // El Cenozoico es estrecho: su nombre se alinea a la derecha y ocupa el sitio que haga falta.
            <span key={b.name} className={`text-[9px] uppercase tracking-widest whitespace-nowrap ${i === ERA_BANDS.length - 1 ? "flex justify-end" : "truncate"}`}
              style={{ width: `${((b.start - b.end) / TIMELINE_START) * 100}%`, color: b.color }}>{b.name}</span>
          ))}
        </div>
        <span className={`absolute top-[96px] left-0 text-[9px] ${isLight ? "text-stone-400" : "text-[#9a8a74]"}`}>541 Ma</span>
        <span className={`absolute top-[96px] right-0 text-[9px] ${isLight ? "text-stone-400" : "text-[#9a8a74]"}`}>{xx.now}</span>
        {/* marcadores */}
        {EXTINCTIONS.map(d => {
          const active = d.id === activeId;
          return (
            <Link key={d.id} to={`/extincion/${d.id}`} aria-label={textFor(d, language).name}
              className="group absolute top-0 -translate-x-1/2 flex flex-col items-center" style={{ left: pos(d.ma) }}>
              <span className="h-[26px] mb-1 flex flex-col items-center justify-end text-[10px] leading-[13px] font-black whitespace-nowrap text-center transition-opacity" style={{ color: d.accent, opacity: active || !activeId ? 1 : 0.55 }}>
                {labelLines(textFor(d, language).short).map((line) => <span key={line}>{line}</span>)}
              </span>
              <span className="w-[2px] h-7" style={{ backgroundColor: d.accent }} />
              <span className={`w-4 h-4 rounded-full border-2 -mt-0.5 transition-transform group-hover:scale-125 ${active ? "scale-125" : ""}`}
                style={{ borderColor: d.accent, backgroundColor: active ? d.accent : isLight ? "#fff" : "#0f0e0c" }} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function DossierCard({ dossier, language, ex, isLight }) {
  const tx = textFor(dossier, language);
  return (
    <Link to={`/extincion/${dossier.id}`}
      className={`group relative rounded-2xl border p-6 flex flex-col gap-4 overflow-hidden transition-all hover:-translate-y-1
        ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-[#0f0e0c] border-[#2a2520] hover:border-[#4a3f32]"}`}>
      <span className="absolute inset-x-0 top-0 h-[3px]" style={{ backgroundColor: dossier.accent }} />
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
        <span style={{ color: dossier.accent }}>{ex.ago.replace("{date}", tx.date)}</span>
        <span className={isLight ? "text-stone-400" : "text-[#9a8a74]"}>{recordNo(dossier)}</span>
      </div>
      <h2 className={`text-2xl font-black italic uppercase leading-tight tracking-tight ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>{tx.name}</h2>
      <p className={`text-[13px] leading-relaxed line-clamp-4 ${isLight ? "text-stone-600" : "text-[#a89a85]"}`}>{tx.summary}</p>
      <div className={`mt-auto pt-4 border-t flex items-end justify-between gap-3 ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
        <div>
          <p className="text-3xl font-black" style={{ color: dossier.accent }}>{tx.figures[0].value}</p>
          <p className={`text-[10px] uppercase tracking-widest ${isLight ? "text-stone-400" : "text-[#9a8a74]"}`}>{tx.figures[0].label}</p>
        </div>
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" style={{ color: dossier.accent }} />
      </div>
    </Link>
  );
}

function AnimalGrid({ title, animals, isLight }) {
  if (!animals.length) return null;
  return (
    <section className="mt-12">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-6 h-[3px] bg-amber-600" />
        <h2 className={`text-[12px] uppercase tracking-[0.25em] ${isLight ? "text-stone-500" : "text-[#8a7a66]"}`}>{title} · {animals.length}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {animals.map(dino => <DinoCard key={dino.id} dino={dino} />)}
      </div>
    </section>
  );
}

export default function ExtinctionPage() {
  const { id } = useParams();
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const ex = tSection("extinction");
  const isLight = theme === "light";
  const page = `min-h-screen font-mono transition-colors duration-500 ${isLight ? "bg-[#f5f2ed]" : "bg-[#0c0b0a]"}`;
  const body = isLight ? "text-stone-700" : "text-[#c8b89a]";

  if (!id) {
    return (
      <div className={page}>
        <div className="max-w-7xl mx-auto px-4 py-8 pb-20">
          <ArchiveHeader eyebrow={ex.dossier} title={ex.indexTitle} lead={ex.indexIntro} accentHex="#ef4444" />
          <GeoTimeline language={language} isLight={isLight} />
          <div className="grid gap-5 md:grid-cols-3 mt-8">
            {[...EXTINCTIONS].sort((a, b) => b.ma - a.ma).map(d => (
              <DossierCard key={d.id} dossier={d} language={language} ex={ex} isLight={isLight} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const dossier = getExtinction(id);
  if (!dossier) {
    return (
      <div className={`${page} px-4 py-24 text-center uppercase tracking-widest ${body}`}>
        <p>{ex.notFound}</p>
        <Link to="/extinciones" className="text-amber-600 mt-4 inline-block">{ex.indexTitle}</Link>
      </div>
    );
  }

  const tx = textFor(dossier, language);
  const accent = dossier.accent;
  const before = allAnimals.filter(a => a.era === dossier.endsPeriod);
  const after = allAnimals.filter(a => a.era === dossier.startsPeriod);
  const others = EXTINCTIONS.filter(d => d.id !== dossier.id);

  return (
    <div className={page}>
      <div className="max-w-7xl mx-auto px-4 py-8 pb-20">
        <ArchiveHeader
          eyebrow={`${ex.dossier} · ${ex.ago.replace("{date}", tx.date)}`}
          record={recordNo(dossier)}
          title={tx.name}
          lead={tx.summary}
          accentHex={accent}
          aside={
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
              {tx.figures.map(f => (
                <div key={f.label} className={`rounded-xl border px-4 py-3 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
                  <p className="text-2xl lg:text-3xl font-black whitespace-nowrap" style={{ color: accent }}>{f.value}</p>
                  <p className={`text-[10px] uppercase tracking-widest mt-0.5 ${isLight ? "text-stone-400" : "text-[#9a8a74]"}`}>{f.label}</p>
                </div>
              ))}
            </div>
          }
        />

        <GeoTimeline activeId={dossier.id} language={language} isLight={isLight} />

        <div className="grid gap-5 lg:grid-cols-2 mt-8">
          <ArchivePanel title={ex.causes} icon={AlertTriangle}>
            <ol className="flex flex-col gap-3">
              {tx.causes.map((c, i) => (
                <li key={c} className={`flex gap-3 text-[14px] leading-relaxed ${body}`}>
                  <span className="font-black shrink-0" style={{ color: accent }}>{String(i + 1).padStart(2, "0")}</span>{c}
                </li>
              ))}
            </ol>
          </ArchivePanel>
          <div className="flex flex-col gap-5">
            <ArchivePanel title={ex.victims} icon={Skull}>
              <ul className="flex flex-wrap gap-2">
                {tx.victims.map(v => (
                  <li key={v} className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-lg border"
                    style={{ borderColor: `${accent}55`, color: accent, backgroundColor: `${accent}12` }}>{v}</li>
                ))}
              </ul>
            </ArchivePanel>
            <ArchivePanel title={ex.survivors} icon={Sprout}>
              <p className={`text-[14px] leading-relaxed ${body}`}>{tx.survivors}</p>
            </ArchivePanel>
          </div>
          <ArchivePanel title={ex.evidence} icon={Microscope}>
            <p className={`text-[14px] leading-relaxed ${body}`}>{tx.evidence}</p>
          </ArchivePanel>
          <ArchivePanel title={ex.sources} icon={BookOpen}>
            <ul className="flex flex-col gap-2.5">
              {dossier.sources.map(s => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className={`text-[13px] underline underline-offset-4 decoration-1 hover:text-amber-600 ${body}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </ArchivePanel>
        </div>

        <AnimalGrid title={ex.before.replace("{period}", tx.endsName)} animals={before} isLight={isLight} />
        <AnimalGrid title={ex.after.replace("{period}", tx.startsName)} animals={after} isLight={isLight} />

        <section className="mt-12">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-6 h-[3px] bg-amber-600" />
            <h2 className={`text-[12px] uppercase tracking-[0.25em] ${isLight ? "text-stone-500" : "text-[#8a7a66]"}`}>{ex.others}</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {others.map(d => <DossierCard key={d.id} dossier={d} language={language} ex={ex} isLight={isLight} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
