// src/components/LivingRelative.jsx
// «Su pariente vivo» en la ficha: el animal o grupo actual más cercano, con su foto de Wikimedia
// Commons, o la indicación de que sigue vivo o de que su linaje no dejó descendientes
// (data/livingRelatives.js).
import { Leaf } from "lucide-react";
import { RELATIVES, relationFor, relativePhoto, relativePhotoPage } from "../data/livingRelatives";
import { useTranslation } from "../hooks/useTranslation";

export default function LivingRelative({ animal, hex, isLight }) {
  const { tSection, language } = useTranslation();
  const t = tSection("relative");
  const relation = relationFor(animal);
  if (!relation) return null;
  const relative = relation.rel ? RELATIVES[relation.rel] : null;
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const ended = relation.kind === "ended";
  const debated = relation.kind === "debated";

  return (
    <section aria-label={t.title}
      className={`rounded-xl border overflow-hidden ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
      <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2"
        style={{ background: `linear-gradient(90deg, ${hex}12 0%, transparent 70%)`, borderBottom: `1px solid ${hex}18` }}>
        <h2 className="flex items-center gap-2 font-mono text-[14px] font-black uppercase tracking-[0.25em]" style={{ color: hex }}>
          <Leaf size={12} /> {t.title}
        </h2>
        <span className={`font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-lg border ${debated
          ? "text-amber-500 border-amber-500/40 bg-amber-500/10"
          : ended
            ? (isLight ? "text-stone-500 border-stone-300 bg-stone-100" : "text-stone-400 border-white/15 bg-white/5")
            : "text-emerald-500 border-emerald-500/40 bg-emerald-500/10"}`}>
          {t[relation.kind]}
        </span>
      </div>

      {relative?.file && (
        <a href={relativePhotoPage(relative.file)} target="_blank" rel="noopener noreferrer" className="block relative">
          <img src={relativePhoto(relative.file, 640)} alt={relative.name[language]} loading="lazy"
            className={`w-full h-44 object-cover ${isLight ? "bg-stone-100" : "bg-white/5"}`} />
          <span className="absolute bottom-1.5 right-2 font-mono text-[9px] uppercase tracking-widest text-white/80 bg-black/45 rounded px-1.5 py-0.5">
            {t.photo}
          </span>
        </a>
      )}

      <div className="px-5 py-4 flex flex-col gap-2">
        {relative && (
          <p className={`font-bold text-[15px] ${isLight ? "text-stone-800" : "text-stone-100"}`}>
            {relative.name[language]} <span className={`font-normal italic text-sm ${muted}`}>({relative.sci})</span>
          </p>
        )}
        <p className={`text-[15px] leading-relaxed text-justify hyphens-auto ${muted}`}>{relation.text[language]}</p>
        <a href={relation.source.url} target="_blank" rel="noopener noreferrer"
          className="font-mono text-[11px] hover:underline break-words" style={{ color: hex }}>
          {t.source}: {relation.source.titulo}
        </a>
      </div>
    </section>
  );
}
