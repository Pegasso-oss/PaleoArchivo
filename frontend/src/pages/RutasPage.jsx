// src/pages/RutasPage.jsx
// Rutas guiadas: /rutas lista los recorridos y /rutas/:id recorre uno parada a parada. Las paradas
// vistas se recuerdan en este navegador (localStorage), solo para mostrar el progreso.
import React, { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Route as RouteIcon } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { ROUTES, getRoute } from "../data/routes";
import DinoCard from "../components/DinoCard";

const STORAGE_KEY = "paleo-routes";

function readProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
}
function saveProgress(progress) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* sin almacenamiento: no se guarda */ }
}

export default function RutasPage() {
  const { id } = useParams();
  const { theme, language } = useUser();
  const rt = useTranslation().tSection("routes");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const [progress, setProgress] = useState(readProgress);
  const route = id ? getRoute(id) : null;

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6">
        {route
          ? <RouteView route={route} language={language} rt={rt} muted={muted} panel={panel} isLight={isLight}
              visited={progress[route.id] || []}
              markVisited={(i) => {
                const next = { ...progress, [route.id]: [...new Set([...(progress[route.id] || []), i])] };
                setProgress(next); saveProgress(next);
              }} />
          : <RouteList language={language} rt={rt} muted={muted} panel={panel} isLight={isLight} progress={progress} notFound={!!id} />}
      </div>
    </div>
  );
}

function RouteList({ language, rt, muted, panel, isLight, progress, notFound }) {
  return (
    <>
      <header>
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><RouteIcon size={13} /> {rt.kicker}</p>
        <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{rt.title}</h1>
        <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{notFound ? rt.notFound : rt.intro}</p>
      </header>
      <ul className="grid gap-4 md:grid-cols-2">
        {ROUTES.map((r) => {
          const done = (progress[r.id] || []).length;
          return (
            <li key={r.id}>
              <Link to={`/rutas/${r.id}`} className={`block h-full rounded-2xl border p-5 transition-colors hover:border-amber-500/60 ${panel}`}>
                <p className="text-3xl" aria-hidden="true">{r.icon}</p>
                <h2 className={`mt-2 text-xl font-black uppercase italic tracking-tight ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{r.title[language]}</h2>
                <p className={`mt-2 text-[13px] leading-relaxed ${muted}`}>{r.intro[language]}</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${isLight ? "bg-stone-100" : "bg-white/[0.08]"}`}>
                    <div className="h-full bg-amber-500" style={{ width: `${(done / r.stops.length) * 100}%` }} />
                  </div>
                  <span className={`text-[11px] uppercase tracking-widest ${muted}`}>
                    {done === r.stops.length ? rt.completed : rt.progress.replace("{n}", done).replace("{total}", r.stops.length)}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function RouteView({ route, language, rt, muted, panel, isLight, visited, markVisited }) {
  const [params, setParams] = useSearchParams();
  const total = route.stops.length;
  const step = Math.min(Math.max(Number(params.get("paso")) || 1, 1), total) - 1;
  const [animalId, note] = route.stops[step];
  const animal = allAnimals.find((a) => a.id === animalId);
  const go = (i) => { markVisited(step); setParams({ paso: String(i + 1) }); };
  const btn = `flex items-center gap-2 px-4 py-2 rounded-xl border text-[12px] uppercase tracking-widest transition-colors border-amber-500/50 text-amber-500
    ${isLight ? "hover:bg-amber-50" : "hover:bg-amber-500/10"}`;

  return (
    <>
      <Link to="/rutas" className={`self-start flex items-center gap-2 text-[12px] uppercase tracking-widest hover:underline ${muted}`}>
        <ArrowLeft size={13} /> {rt.allRoutes}
      </Link>
      <header>
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500">{route.icon} {rt.kicker}</p>
        <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{route.title[language]}</h1>
        <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{route.intro[language]}</p>
      </header>

      <ol className="flex flex-wrap gap-2" aria-label={rt.stops}>
        {route.stops.map(([id], i) => {
          const a = allAnimals.find((x) => x.id === id);
          const current = i === step;
          return (
            <li key={id}>
              <button onClick={() => go(i)} aria-current={current ? "step" : undefined}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] uppercase tracking-wide transition-colors
                  ${current ? "border-amber-500 text-amber-500 bg-amber-500/10" : `${isLight ? "border-stone-200" : "border-white/10"} ${muted}`}`}>
                {visited.includes(i) && !current ? <Check size={11} className="text-green-500" /> : <span>{i + 1}.</span>}
                {a.nombre}
              </button>
            </li>
          );
        })}
      </ol>

      <section className={`rounded-2xl border p-5 grid gap-6 md:grid-cols-[300px_minmax(0,1fr)] items-start ${panel}`}>
        <DinoCard dino={animal} />
        <div className="flex flex-col gap-4">
          <p className={`text-[11px] uppercase tracking-widest ${muted}`}>{rt.step.replace("{n}", step + 1).replace("{total}", total)}</p>
          <p className={`text-base leading-relaxed ${isLight ? "text-stone-700" : "text-stone-200"}`}>{note[language]}</p>
          <div className="flex flex-wrap gap-3 mt-2">
            {step > 0 && <button onClick={() => go(step - 1)} className={btn}><ArrowLeft size={13} /> {rt.prev}</button>}
            {step < total - 1
              ? <button onClick={() => go(step + 1)} className={btn}>{rt.next} <ArrowRight size={13} /></button>
              : <Link to="/rutas" onClick={() => markVisited(step)} className={btn}><Check size={13} /> {rt.finish}</Link>}
          </div>
        </div>
      </section>
    </>
  );
}
