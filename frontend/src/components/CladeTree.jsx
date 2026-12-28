// src/components/CladeTree.jsx
// Selector de clados con fichas (taxonomy.js → usedClades) que se recorre por niveles: cada vista
// muestra solo los hijos de un clado, todos alineados, y los que tienen subgrupos se abren con la
// flecha. El árbol llega a 23 niveles, imposibles de sangrar en un móvil (ni en un <select> nativo).
// Lo usan el filtro de grupos de la portada y el de la búsqueda avanzada.
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { allAnimals } from "../data/allData";
import { CLADES, cladeLabel, getClade, isInClade, usedClades } from "../data/taxonomy";
import { cladeTheme } from "../data/groupThemes";
import { useTranslation } from "../hooks/useTranslation";

const ROOT = "Vida";

// Hijos con fichas de cada clado y número de fichas de cada uno (se calcula una vez).
let cache = null;
function cladeIndex() {
  if (cache) return cache;
  const used = new Set(usedClades(allAnimals).map((c) => c.id));
  const children = new Map();
  CLADES.forEach((c) => {
    if (!used.has(c.id) || !c.parent) return;
    if (!children.has(c.parent)) children.set(c.parent, []);
    children.get(c.parent).push(c.id);
  });
  const counts = new Map([...used].map((id) => [id, allAnimals.filter((a) => isInClade(a, id)).length]));
  cache = { children, counts };
  return cache;
}

export function CladeTree({ value, onSelect, lang, isLight, anyLabel }) {
  const { tSection } = useTranslation();
  const t = tSection("search");
  const { children, counts } = cladeIndex();
  // Se abre en el nivel del grupo elegido, para que se vea marcado.
  const [node, setNode] = useState(() => (value && getClade(value)?.parent) || ROOT);
  const muted = isLight ? "text-stone-600" : "text-[#9a8a74]";
  const faint = isLight ? "text-stone-400" : "text-[#6f604f]";
  const hover = isLight ? "hover:bg-stone-100" : "hover:bg-white/5";
  const row = "flex-1 min-w-0 flex items-center gap-2 px-3 py-2 rounded-lg border text-left text-[11px] uppercase tracking-wide transition-all ";
  const parent = getClade(node)?.parent;
  const kids = children.get(node) || [];

  const option = (id, label, bold) => {
    const th = cladeTheme(id);
    const active = value === id;
    return (
      <button type="button" aria-pressed={active} onClick={() => onSelect(active ? "" : id)}
        className={row + (bold ? "font-black " : "font-semibold ") + (active ? th.bg + " " + th.border + " " + th.text : "border-transparent " + th.hoverBg + " " + th.hoverText + " " + muted)}>
        <span className={"w-2 h-2 rounded-full shrink-0 border " + th.bg + " " + th.border} />
        <span className="min-w-0 flex-1">{label}</span>
        <span className={"font-mono text-[10px] normal-case tracking-normal shrink-0 " + faint}>{counts.get(id)}</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-0.5">
      {node === ROOT ? (
        anyLabel && (
          <button type="button" aria-pressed={!value} onClick={() => onSelect("")}
            className={row + "font-black " + (!value ? "border-amber-600/40 bg-amber-600/10 text-amber-500" : "border-transparent " + muted + " " + hover)}>
            {anyLabel}
          </button>
        )
      ) : (
        <>
          <button type="button" onClick={() => setNode(parent)} aria-label={t.cladeBack.replace("{name}", parent === ROOT ? t.cladeTop : cladeLabel(parent, lang))}
            className={"flex items-center gap-1.5 px-2 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest " + faint + " " + hover}>
            <ChevronLeft size={14} className="shrink-0" />
            <span className="truncate">{parent === ROOT ? t.cladeTop : cladeLabel(parent, lang)}</span>
          </button>
          {option(node, `${cladeLabel(node, lang)} · ${t.cladeWhole}`, true)}
          <div className={"my-1 border-t " + (isLight ? "border-stone-200" : "border-[#2a2520]")} />
        </>
      )}
      {kids.map((id) => (
        <div key={id} className="flex items-stretch gap-1">
          {option(id, cladeLabel(id, lang), getClade(id)?.group)}
          {children.has(id) && (
            <button type="button" onClick={() => setNode(id)} aria-label={t.cladeOpen.replace("{name}", cladeLabel(id, lang))}
              className={"shrink-0 w-9 flex items-center justify-center rounded-lg border border-transparent " + faint + " " + hover}>
              <ChevronRight size={15} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

// Desplegable con el aspecto de los <select> de la búsqueda avanzada.
export function CladeSelect({ value, onChange, lang, isLight, anyLabel, label, className }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}
        className={"w-full flex items-center justify-between gap-2 text-left " + className}>
        <span className="truncate">{value ? cladeLabel(value, lang) : anyLabel}</span>
        <ChevronDown size={14} className={"shrink-0 transition-transform " + (open ? "rotate-180" : "")} />
      </button>
      {open && (
        <div className={"absolute left-0 right-0 top-full mt-1 z-30 max-h-80 overflow-y-auto rounded-xl border p-1.5 shadow-2xl " + (isLight ? "bg-white border-stone-200" : "bg-[#0f0e0d] border-[#2a2520]")}>
          <CladeTree value={value} lang={lang} isLight={isLight} anyLabel={anyLabel} onSelect={(id) => { onChange(id); setOpen(false); }} />
        </div>
      )}
    </div>
  );
}
