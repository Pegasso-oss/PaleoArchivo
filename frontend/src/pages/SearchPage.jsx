// src/pages/SearchPage.jsx
// /buscar — búsqueda avanzada: todos los filtros del archivo combinados.
// El estado vive en la query string (?dieta=…&region=…) para poder compartir la búsqueda.
import React from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { DIET_CONFIG, getDietLabel } from "../data/dietConfig";
import { ERAS } from "../data/timelineData";
import { REGIONS, getAnimalCoords } from "../data/paleomapCoords";
import { getSizeCategory, parseSizeMeters } from "../data/sizeUtils";
import DinoCard from "../components/DinoCard";
import { isInClade } from "../data/taxonomy";
import { CladeSelect } from "../components/CladeTree";

const FILTER_KEYS = ["q", "dieta", "grupo", "tamano", "periodo", "estado", "conservacion", "region", "orden"];

// Períodos en orden cronológico (más antiguo primero), con su nombre en español como valor.
const PERIODS = ERAS.flatMap(era => era.periodos.map(p => p.nombre));
const PERIOD_ORDER = new Map(PERIODS.map((p, i) => [p, i]));

const conservationLevel = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  if (n >= 80) return "excelente";
  if (n >= 50) return "moderada";
  return "fragmentaria";
};

const normalize = (text) => String(text || "").toLocaleLowerCase("es").normalize("NFD").replace(/\p{Diacritic}/gu, "");

function filterAnimals(animals, f) {
  const term = normalize(f.q).trim();
  return animals.filter(a =>
    (!term || normalize(`${a.nombre} ${a.subName}`).includes(term)) &&
    (!f.dieta || a.dieta === f.dieta) &&
    (!f.grupo || isInClade(a, f.grupo)) &&
    (!f.tamano || getSizeCategory(a.longitud) === f.tamano) &&
    (!f.periodo || a.era === f.periodo) &&
    (!f.estado || a.estado === f.estado) &&
    (!f.conservacion || conservationLevel(a.conservacion) === f.conservacion) &&
    (!f.region || getAnimalCoords(a)?.region === f.region)
  );
}

const SORTERS = {
  nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es"),
  tamano: (a, b) => (parseSizeMeters(b.longitud) ?? -1) - (parseSizeMeters(a.longitud) ?? -1),
  antiguedad: (a, b) => (PERIOD_ORDER.get(a.era) ?? 99) - (PERIOD_ORDER.get(b.era) ?? 99) || a.nombre.localeCompare(b.nombre, "es"),
};

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("search");
  const dd = tSection("dinoDetail");
  const regionLabels = tSection("regions");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";

  const f = Object.fromEntries(FILTER_KEYS.map(k => [k, params.get(k) || ""]));
  const orden = SORTERS[f.orden] ? f.orden : "nombre";

  const results = filterAnimals(allAnimals, f).sort(SORTERS[orden]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };
  const activeCount = FILTER_KEYS.filter(k => k !== "orden" && f[k]).length;

  const usedDiets = Object.keys(DIET_CONFIG).filter(d => allAnimals.some(a => a.dieta === d));

  const selects = [
    { key: "dieta", label: t.diet, options: usedDiets.map(d => [d, getDietLabel(d, language)]) },
    { key: "grupo", label: t.type, tree: true },
    { key: "tamano", label: t.size, options: [["pequeño", t.small], ["mediano", t.medium], ["grande", t.large], ["gigante", t.giant]] },
    { key: "periodo", label: t.period, options: PERIODS.map(p => [p, periodNames[p] || p]) },
    { key: "estado", label: t.status, options: [["EXTINTO", dd.extinct], ["VIVO", dd.alive]] },
    { key: "conservacion", label: t.conservation, options: [["excelente", t.cExcellent], ["moderada", t.cModerate], ["fragmentaria", t.cFragmentary]] },
    { key: "region", label: t.region, options: REGIONS.map(r => [r, regionLabels[r] || r]) },
  ];

  const field = isLight
    ? "bg-white border-stone-200 text-stone-800 focus:border-amber-500"
    : "bg-[#0f0e0c] border-[#2a2520] text-[#f5e6c8] focus:border-amber-600";
  const muted = isLight ? "text-stone-500" : "text-[#8a7a66]";

  return (
    <div className={`min-h-screen font-mono px-4 py-12 ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#0c0b0a] text-[#f5e6c8]"}`}>
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center gap-3 mb-3 text-amber-600">
          <SlidersHorizontal size={16} />
          <span className="text-[11px] uppercase tracking-[0.3em]">PaleoArchivo</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter">{t.title}</h1>
        <p className={`mt-3 max-w-2xl text-sm leading-relaxed ${muted}`}>{t.intro}</p>

        <div className={`mt-8 rounded-2xl border p-4 md:p-5 ${isLight ? "bg-white/60 border-stone-200" : "bg-white/[0.02] border-[#2a2520]"}`}>
          <label className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${field}`}>
            <Search size={18} className="text-amber-600 shrink-0" />
            <input value={f.q} onChange={e => setFilter("q", e.target.value)} placeholder={t.text} aria-label={t.text}
              className="w-full bg-transparent outline-none text-base" />
          </label>
          <div className="grid gap-3 mt-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {selects.map(({ key, label, options, tree }) => tree ? (
              // Grupos: lista en árbol propia; el <select> nativo no alinea la sangría.
              <div key={key} className="flex flex-col gap-1.5">
                <span className={`text-[10px] uppercase tracking-[0.2em] ${muted}`}>{label}</span>
                <CladeSelect value={f[key]} onChange={v => setFilter(key, v)} lang={language} isLight={isLight} anyLabel={t.any} label={label}
                  className={`rounded-xl border px-3 py-2.5 text-sm outline-none ${field} ${f[key] ? "!border-amber-600" : ""}`} />
              </div>
            ) : (
              <label key={key} className="flex flex-col gap-1.5">
                <span className={`text-[10px] uppercase tracking-[0.2em] ${muted}`}>{label}</span>
                <select value={f[key]} onChange={e => setFilter(key, e.target.value)} aria-label={label}
                  className={`rounded-xl border px-3 py-2.5 text-sm outline-none ${field} ${f[key] ? "!border-amber-600" : ""}`}>
                  <option value="">{t.any}</option>
                  {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                </select>
              </label>
            ))}
            <label className="flex flex-col gap-1.5">
              <span className={`text-[10px] uppercase tracking-[0.2em] ${muted}`}>{t.sort}</span>
              <select value={orden} aria-label={t.sort} onChange={e => setFilter("orden", e.target.value === "nombre" ? "" : e.target.value)}
                className={`rounded-xl border px-3 py-2.5 text-sm outline-none ${field}`}>
                <option value="nombre">{t.sortName}</option>
                <option value="tamano">{t.sortSize}</option>
                <option value="antiguedad">{t.sortAge}</option>
              </select>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 mt-6 mb-6">
          <p className="text-[12px] uppercase tracking-[0.25em] text-amber-600">{t.results.replace("{n}", results.length)}</p>
          {activeCount > 0 && (
            <button onClick={() => setParams({}, { replace: true })}
              className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-widest px-3 py-2 rounded-lg border transition-colors ${isLight ? "border-stone-300 hover:bg-stone-100" : "border-[#2a2520] hover:bg-white/5"}`}>
              <X size={13} /> {t.clear} ({activeCount})
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <p className={`py-20 text-center text-sm uppercase tracking-widest ${muted}`}>{t.noResults}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {results.map(dino => <DinoCard key={dino.id} dino={dino} />)}
          </div>
        )}
      </div>
    </div>
  );
}
