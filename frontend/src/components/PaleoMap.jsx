// src/components/PaleoMap.jsx
// Mapa de hallazgos (/mapa): el yacimiento de referencia de cada ficha sobre un mapa con arrastre y zoom libres
// (LeafletMap), filtrable por era. Las fichas del mismo yacimiento forman un solo punto; al pulsarlo, la lista de
// sus animales aparece bajo el mapa.
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { sizedImage } from "../data/imageFit";
import { getAnimalCoords } from "../data/paleomapCoords";
import LeafletMap from "./LeafletMap";

const ERA_CONFIG = {
  Precámbrico: { color: "#9b7bd6", bg: "rgba(155,123,214,0.15)", border: "rgba(155,123,214,0.5)", ma: "635–538 Ma" },
  Paleozoico: { color: "#6aafc5", bg: "rgba(106,175,197,0.15)", border: "rgba(106,175,197,0.5)", ma: "538–252 Ma" },
  Mesozoico:  { color: "#6abf6a", bg: "rgba(106,191,106,0.15)", border: "rgba(106,191,106,0.5)",  ma: "252–66 Ma"  },
  Cenozoico:  { color: "#cf9a5a", bg: "rgba(207,154,90,0.15)",  border: "rgba(207,154,90,0.5)",   ma: "66 Ma–" },
};

const ERA_MAP = {
  "Ediacárico": "Precámbrico",
  "Cámbrico": "Paleozoico", "Ordovícico": "Paleozoico", "Silúrico": "Paleozoico",
  "Devónico": "Paleozoico", "Carbonífero": "Paleozoico", "Pérmico": "Paleozoico",
  "Triásico": "Mesozoico",  "Jurásico": "Mesozoico",    "Cretácico": "Mesozoico",
  "Paleoceno": "Cenozoico", "Eoceno": "Cenozoico",      "Oligoceno": "Cenozoico",
  "Mioceno": "Cenozoico",   "Plioceno": "Cenozoico",    "Pleistoceno": "Cenozoico",
  "Holoceno": "Cenozoico",
};

// Cada ficha con su yacimiento y su era.
const FINDS = allAnimals.map((animal) => {
  const c = getAnimalCoords(animal);
  const eraGrupo = ERA_MAP[animal.era];
  return c && eraGrupo ? { animal, eraGrupo, lat: c.lat, lon: c.lon, site: c.site, key: `${c.lon},${c.lat}` } : null;
}).filter(Boolean);

// ── Tarjeta de era ────────────────────────────────────────────────────────────
function EraCard({ config, count, active, onToggle, isLight, am, label }) {
  return (
    <button
      onClick={onToggle}
      style={{ borderColor: active ? config.border : isLight ? "#e5e0d8" : "#2a2520", background: active ? config.bg : "transparent" }}
      className="flex-1 flex flex-col items-start gap-1 px-2 py-2 sm:px-4 sm:py-3 rounded-xl border transition-all hover:scale-[1.02]"
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <span style={{ background: config.color }} className="w-2 h-2 rounded-full shrink-0" />
          <span style={{ color: active ? config.color : isLight ? "#78716c" : "#9a8a74" }} className="font-mono text-[9px] sm:text-[11px] font-bold uppercase tracking-wide">
            {label}
          </span>
        </div>
        <span style={{ background: active ? config.color : "transparent", borderColor: active ? config.color : isLight ? "#d5cfc8" : "#3a3028" }} className="w-4 h-4 rounded border-2 flex items-center justify-center transition-all shrink-0">
          {active && <span className="text-white font-bold" style={{ fontSize: 9, lineHeight: 1 }}>✓</span>}
        </span>
      </div>
      <span style={{ color: isLight ? "#a09080" : "#8f7f6a" }} className="hidden sm:block font-mono text-[9px] uppercase tracking-widest">
        {config.ma}{config.ma.endsWith("–") && am.today}
      </span>
      <span style={{ color: active ? config.color : isLight ? "#a09080" : "#8f7f6a" }} className="font-mono text-[10px] font-bold">
        {count} {count === 1 ? (am.speciesSingular) : (am.speciesPlural)}
      </span>
    </button>
  );
}

// ── Componente principal ──────────────────────────────────────────────────────
export default function PaleoMap() {
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const am = tSection("animalMap");
  const eraNames = tSection("eraNames");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const [activeEras, setActiveEras] = useState({ Precámbrico: true, Paleozoico: true, Mesozoico: true, Cenozoico: true });
  const [selected, setSelected] = useState(null);

  const visible = useMemo(() => FINDS.filter((f) => activeEras[f.eraGrupo]), [activeEras]);
  const countByEra = useMemo(() => {
    const counts = { Precámbrico: 0, Paleozoico: 0, Mesozoico: 0, Cenozoico: 0 };
    FINDS.forEach((f) => { counts[f.eraGrupo] += 1; });
    return counts;
  }, []);

  // Un punto por yacimiento, con el color de la era de su primera ficha visible.
  const sites = useMemo(() => {
    const map = new Map();
    visible.forEach((f) => {
      if (!map.has(f.key)) map.set(f.key, { key: f.key, lat: f.lat, lon: f.lon, site: f.site, finds: [] });
      map.get(f.key).finds.push(f);
    });
    return [...map.values()];
  }, [visible]);
  const markers = useMemo(() => sites.map((s) => ({
    id: s.key, lat: s.lat, lon: s.lon, color: ERA_CONFIG[s.finds[0].eraGrupo].color,
    radius: s.finds.length > 1 ? 8 : 6, label: `${s.site} · ${s.finds.length}`,
  })), [sites]);
  const selectedSite = sites.find((s) => s.key === selected);

  const toggleEra = (era) => { setActiveEras((prev) => ({ ...prev, [era]: !prev[era] })); setSelected(null); };
  const muted = isLight ? "text-stone-400" : "text-[#8f7f6a]";

  return (
    <div className={`rounded-2xl border overflow-hidden ${isLight ? "border-stone-200 bg-white" : "border-[#2a2520] bg-[#0f0e0c]"}`}>

      {/* Tarjetas de era */}
      <div className={`px-5 py-4 border-b ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
        <p className={`font-mono text-[9px] uppercase tracking-[0.2em] mb-3 ${muted}`}>
          <span className="hidden sm:inline">{am.filterByEra} — </span>
          {visible.length} {am.of} {FINDS.length} {am.speciesVisible}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.entries(ERA_CONFIG).map(([era, config]) => (
            <EraCard key={era} config={config} label={eraNames[era]} count={countByEra[era] || 0} active={activeEras[era]} onToggle={() => toggleEra(era)} isLight={isLight} am={am} />
          ))}
        </div>
      </div>

      {/* Mapa */}
      <div className="p-2 sm:p-3">
        <LeafletMap markers={markers} selectedId={selected} onSelect={setSelected} isLight={isLight}
          className="h-[420px] sm:h-[520px]" label={am.findingsOnMap} />
      </div>

      {/* Fichas del yacimiento pulsado */}
      {selectedSite && (
        <div className={`border-t ${isLight ? "border-stone-200 bg-stone-50" : "border-[#2a2520] bg-[#0c0b0a]"}`}>
          <div className="flex items-center justify-between gap-2 px-4 pt-3">
            <p className={`font-mono text-[11px] font-bold uppercase tracking-widest ${isLight ? "text-stone-600" : "text-[#c8b89a]"}`}>
              {selectedSite.site} · {selectedSite.finds.length} {selectedSite.finds.length === 1 ? am.speciesSingular : am.speciesPlural}
            </p>
            <button onClick={() => setSelected(null)} aria-label={tSection("a11y").close} className={`w-7 h-7 flex items-center justify-center rounded-lg ${muted}`}>
              <X size={14} />
            </button>
          </div>
          <ul className="px-2 pb-2">
            {selectedSite.finds.map(({ animal, eraGrupo }) => {
              const color = ERA_CONFIG[eraGrupo].color;
              return (
                <li key={animal.id}>
                  <Link to={`/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`}
                    className={`flex items-center gap-3 px-2 py-2 rounded-lg transition-colors ${isLight ? "hover:bg-amber-50" : "hover:bg-amber-600/5"}`}>
                    {animal.imagen && (
                      <img src={sizedImage(animal.imagen, "thumb")} alt="" loading="lazy" decoding="async" className="w-10 h-10 shrink-0 rounded-lg object-cover border" style={{ borderColor: `${color}40` }} />
                    )}
                    <span className="flex-1 min-w-0">
                      <span style={{ color }} className="block font-mono text-[11px] font-bold uppercase tracking-wide truncate">{animal.nombre}</span>
                      <span className={`block font-mono text-[10px] truncate ${muted}`}>{periodNames[animal.era]}</span>
                    </span>
                    <span style={{ color }} className="font-mono text-[10px] uppercase tracking-widest shrink-0">{am.viewRecord} →</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
