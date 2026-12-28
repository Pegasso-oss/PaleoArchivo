// src/pages/PaleoMapPage.jsx
// Paleogeografía: el mapa de hallazgos (PaleoMap, con LeafletMap) presentado como una lámina del archivo,
// con guía de uso, cifras del catálogo y hallazgos por región.
import React from "react";
import { Link } from "react-router-dom";
import { Globe2, MapPin, ArrowRight } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import PaleoMap from "../components/PaleoMap";
import ArchiveHeader, { ArchivePanel } from "../components/ArchiveHeader";
import { allAnimals } from "../data/allData";
import { REGIONS, getAnimalCoords } from "../data/paleomapCoords";

const mapped = allAnimals.map(getAnimalCoords).filter(Boolean);
const SITES = new Set(mapped.map(c => `${c.lon},${c.lat}`)).size;
const BY_REGION = REGIONS
  .map(region => ({ region, count: mapped.filter(c => c.region === region).length }))
  .filter(r => r.count > 0)
  .sort((a, b) => b.count - a.count);

export default function PaleoMapPage() {
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("mapPage");
  const ui = tSection("archiveUi");
  const regionLabels = tSection("regions");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-[#8a7a66]";
  const strong = isLight ? "text-stone-900" : "text-[#f5e6c8]";
  const maxCount = BY_REGION[0]?.count || 1;

  const stats = [
    { value: mapped.length, label: t.statRecords },
    { value: SITES, label: t.statSites },
    { value: BY_REGION.length, label: t.statRegions },
  ];

  return (
    <div className={`min-h-screen font-mono transition-colors duration-500 ${isLight ? "bg-[#f5f2ed]" : "bg-[#0c0b0a]"}`}>
      <div className="max-w-7xl mx-auto px-4 py-8 pb-20">
        <ArchiveHeader
          eyebrow={t.eyebrow}
          record="PG-01"
          title={t.title}
          accent={t.titleAccent}
          lead={t.lead}
          aside={
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2">
              {stats.map(s => (
                <div key={s.label} className={`rounded-xl border px-4 py-3 flex lg:items-baseline lg:justify-between flex-col lg:flex-row gap-1
                  ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
                  <span className={`text-[10px] uppercase tracking-[0.2em] ${muted}`}>{s.label}</span>
                  <span className="text-2xl font-black text-amber-600">{s.value}</span>
                </div>
              ))}
            </div>
          }
        />

        <ol className="grid gap-2 sm:grid-cols-3 mb-6">
          {[t.how1, t.how2, t.how3].map((step, i) => (
            <li key={step} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-[12px] ${isLight ? "border-stone-200 bg-white/60" : "border-[#2a2520] bg-white/[0.02]"} ${strong}`}>
              <span className="w-6 h-6 shrink-0 rounded-full bg-amber-600 text-[#0c0b0a] text-[11px] font-black flex items-center justify-center">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        {/* Lámina: el mapa con marco de archivo */}
        <figure className={`relative rounded-2xl border p-3 sm:p-4 ${isLight ? "border-stone-300 bg-white" : "border-[#3a3028] bg-[#0f0e0c]"}`}>
          {["top-2 left-2 border-t-2 border-l-2", "top-2 right-2 border-t-2 border-r-2", "bottom-2 left-2 border-b-2 border-l-2", "bottom-2 right-2 border-b-2 border-r-2"].map(pos => (
            <span key={pos} className={`pointer-events-none absolute w-5 h-5 border-amber-600/70 ${pos}`} />
          ))}
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-amber-600">
              <Globe2 size={14} /> {ui.plate} I · {t.eyebrow}
            </span>
          </div>
          <PaleoMap />
          <figcaption className={`mt-3 px-1 text-[11px] leading-relaxed ${muted}`}>{t.caption}</figcaption>
        </figure>

        {/* Pangea en movimiento: los mismos hallazgos sobre los continentes de su época */}
        <Link to="/pangea"
          className={`mt-4 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-[12px] uppercase tracking-widest text-amber-600 hover:border-amber-600/60 transition-colors ${isLight ? "border-stone-200 bg-white/60" : "border-[#2a2520] bg-white/[0.02]"}`}>
          <span>🌍 {tSection("pangea").title}</span>
          <span aria-hidden="true">→</span>
        </Link>

        <div className="mt-8">
          <ArchivePanel title={t.byRegion} icon={MapPin}>
            <p className={`text-[11px] mb-4 ${muted}`}>{t.byRegionHint}</p>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {BY_REGION.map(({ region, count }) => (
                <li key={region}>
                  <Link to={`/buscar?region=${region}`}
                    className={`group block rounded-xl border px-4 py-3 transition-colors ${isLight ? "border-stone-200 hover:border-amber-500" : "border-[#2a2520] hover:border-amber-600/60"}`}>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[12px] uppercase tracking-widest font-bold ${strong}`}>{regionLabels[region]}</span>
                      <span className="flex items-center gap-2 text-amber-600 font-black">
                        {count} <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                    <div className={`mt-2 h-1.5 rounded-full overflow-hidden ${isLight ? "bg-stone-100" : "bg-white/[0.06]"}`}>
                      <div className="h-full bg-amber-600 rounded-full" style={{ width: `${(count / maxCount) * 100}%` }} />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </ArchivePanel>
        </div>
      </div>
    </div>
  );
}
