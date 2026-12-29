// src/pages/LandscapesPage.jsx
// «Paisajes y plantas» (v0.13): la vegetación de cada período, del Ediacárico al Holoceno, en orden y con el
// color de su período (data/landscapes.js). Cada apartado enlaza a la página de su período.
import React from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { ERAS } from "../data/timelineData";
import LandscapeSection from "../components/LandscapeSection";

const PERIODS = ERAS.flatMap((e) => e.periodos.map((p) => ({ ...p, era: e.era })));

export default function LandscapesPage() {
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("landscapes");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1400px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Leaf size={13} /> {t.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{t.title}</h1>
          <p className={`text-sm mt-3 leading-relaxed max-w-4xl ${muted}`}>{t.intro}</p>
        </header>
        <ol className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {PERIODS.map((p) => (
            <li key={p.id} className="flex flex-col gap-1.5 min-w-0">
              <Link to={p.path} className="self-start font-mono text-[11px] uppercase tracking-widest hover:underline" style={{ color: p.acento }}>
                {periodNames[p.nombre] ?? p.nombre}
              </Link>
              <LandscapeSection period={p.nombre} accentHex={p.acento} showLink={false} compact className="flex-1" />
            </li>
          ))}
        </ol>
        <p className={`text-[12px] leading-relaxed ${muted}`}>{t.note}</p>
      </div>
    </div>
  );
}
