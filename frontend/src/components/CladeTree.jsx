// src/components/CladeTree.jsx
// Lista de clados con fichas en orden de árbol (taxonomy.js → usedClades), sangrada con margen
// real: los <select> nativos no alinean bien la sangría hecha con espacios.
// La usan el filtro de grupos de la portada y el de la búsqueda avanzada.
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { allAnimals } from "../data/allData";
import { cladeLabel, cladePath, getClade, usedClades } from "../data/taxonomy";
import { cladeTheme } from "../data/groupThemes";

// Sin la raíz "Vida". El árbol real llega a 22 niveles, demasiados para un móvil: cada clado se sangra
// solo por los grandes grupos (y los reinos: Animales, Plantas…) que tiene por encima. Así los grandes
// grupos anidan entre sí (Tetrápodos > Sinápsidos > Mamíferos) y sus subclados quedan un paso dentro.
const isLevel = (c) => c.group || c.parent === "Vida";
const cladeTreeOptions = () => usedClades(allAnimals).filter((c) => c.depth > 0).map((c) => ({
  id: c.id,
  depth: cladePath(c.id).slice(1, -1).filter((id) => isLevel(getClade(id))).length,
}));

export function CladeTree({ value, onSelect, lang, isLight, anyLabel }) {
  const options = cladeTreeOptions();
  const muted = isLight ? "text-stone-600" : "text-[#9a8a74]";
  const row = "w-full flex items-center gap-2 py-2 pr-3 rounded-lg border text-left text-[11px] uppercase tracking-wide transition-all ";
  return (
    <ul className="flex flex-col gap-0.5" role="listbox">
      {anyLabel && (
        <li>
          <button type="button" role="option" aria-selected={!value} onClick={() => onSelect("")}
            className={row + "pl-3 font-black " + (!value ? "border-amber-600/40 bg-amber-600/10 text-amber-500" : "border-transparent " + muted + (isLight ? " hover:bg-stone-100" : " hover:bg-white/5"))}>
            {anyLabel}
          </button>
        </li>
      )}
      {options.map(({ id, depth }) => {
        const th = cladeTheme(id);
        const active = value === id;
        const group = getClade(id)?.group;
        return (
          <li key={id}>
            <button type="button" role="option" aria-selected={active} onClick={() => onSelect(active ? "" : id)}
              style={{ paddingLeft: `${0.75 + depth * 0.85}rem` }}
              className={row + (group ? "font-black " : "font-semibold ") + (active ? th.bg + " " + th.border + " " + th.text : "border-transparent " + th.hoverBg + " " + th.hoverText + " " + th.hoverBorder + " " + muted)}>
              <span className={"w-2 h-2 rounded-full shrink-0 border " + th.bg + " " + th.border} />
              <span className="min-w-0">{cladeLabel(id, lang)}</span>
            </button>
          </li>
        );
      })}
    </ul>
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
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}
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
