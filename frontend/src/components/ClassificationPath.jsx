// src/components/ClassificationPath.jsx
// Ruta del animal en el árbol de la vida, como un raíl vertical: cada nivel abre su archivo. Los
// grandes grupos llevan un punto de su color; solo el gran grupo del animal y su clado propio van
// resaltados, para que un félido no se lea como "pez" por pasar por los peces de aletas lobuladas.
// Con muchos niveles se muestran el primero y los últimos, y los intermedios se despliegan con un botón.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronsDown, ChevronsUp } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { animalColor, animalGroup, animalPath, cladeLabel, getClade } from "../data/taxonomy";

const TAIL = 5; // niveles finales siempre visibles

export default function ClassificationPath({ animal, language, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
  const [expanded, setExpanded] = useState(false);
  const path = animalPath(animal).slice(1);
  const color = animalColor(animal);
  const ownGroup = animalGroup(animal)?.id;
  const hidden = path.length - 1 - TAIL;
  const collapsed = !expanded && hidden > 1;
  const visible = collapsed ? [path[0], ...path.slice(-TAIL)] : path;

  const muted = isLight ? "text-stone-400" : "text-stone-500";
  const rail = isLight ? "bg-stone-300" : "bg-white/[0.15]";

  const toggle = (
    <li className="relative flex items-center gap-3 py-1">
      <span className={`relative z-10 w-2.5 h-2.5 rounded-full border border-dashed ${isLight ? "border-stone-300 bg-white" : "border-stone-600 bg-[#26211c]"}`} />
      <button onClick={() => setExpanded((v) => !v)}
        className={`flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest hover:opacity-80 ${muted}`}>
        {collapsed ? <ChevronsDown size={12} /> : <ChevronsUp size={12} />}
        {collapsed ? dd.classificationExpand.replace("{n}", hidden) : dd.classificationCollapse}
      </button>
    </li>
  );

  return (
    <nav aria-label={dd.classification}
      className={`rounded-xl border px-4 py-3 ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
      <div className="flex items-center justify-between mb-2">
        <p className={`text-[12px] font-black uppercase tracking-[0.2em] ${isLight ? "text-stone-400" : "text-stone-600"}`}>{dd.classification}</p>
        <span className={`font-mono text-[10px] uppercase tracking-widest ${muted}`}>{dd.classificationLevels.replace("{n}", path.length)}</span>
      </div>
      <ol className="relative">
        <span aria-hidden="true" className={`absolute left-[4.5px] top-3 bottom-3 w-px ${rail}`} />
        {visible.map((id, i) => {
          const last = i === visible.length - 1;
          const group = getClade(id)?.group && getClade(id).color;
          const highlight = group && id === ownGroup;
          return (
            <React.Fragment key={id}>
              <li className="relative flex items-center gap-3 py-1">
                <span className={`relative z-10 rounded-full shrink-0 ${last ? "w-2.5 h-2.5 ring-4" : "w-2.5 h-2.5"}`}
                  style={{
                    backgroundColor: last ? color : group || (isLight ? "#d6d3d1" : "#57534e"),
                    "--tw-ring-color": last ? `${color}33` : undefined,
                  }} />
                <Link to={`/archivo?grupo=${encodeURIComponent(id)}&ficha=${encodeURIComponent(animal.nombre.toLowerCase())}`}
                  className={`hover:underline ${last
                    ? "font-black text-sm uppercase tracking-wide"
                    : highlight ? "font-bold text-[13px]" : `text-[13px] ${isLight ? "text-stone-600" : "text-stone-300"}`}`}
                  style={last || highlight ? { color } : undefined}>
                  {cladeLabel(id, language)}
                </Link>
              </li>
              {i === 0 && hidden > 1 && toggle}
            </React.Fragment>
          );
        })}
      </ol>
      <p className={`mt-3 text-[11px] leading-relaxed ${muted}`}>{dd.classificationHint}</p>
    </nav>
  );
}
