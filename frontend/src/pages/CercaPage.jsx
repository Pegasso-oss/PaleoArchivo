// src/pages/CercaPage.jsx
// Fósiles cerca de ti (/cerca): con permiso de ubicación del navegador, los yacimientos de referencia
// del archivo más cercanos y los animales hallados en ellos. La ubicación no sale del navegador.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LocateFixed, MapPin } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { getAnimalCoords } from "../data/paleomapCoords";
import { distanceKm } from "../data/relatedAnimals";
import { getDietConfig } from "../data/dietConfig";
import { sizedImage } from "../data/imageFit";

const SHOWN_SITES = 12;

// Yacimientos (mismas coordenadas) con sus fichas, ordenados por distancia al punto dado.
function sitesNear(point) {
  const sites = new Map();
  allAnimals.forEach((animal) => {
    const c = getAnimalCoords(animal);
    const key = `${c.lon},${c.lat}`;
    if (!sites.has(key)) sites.set(key, { key, site: c.site, km: distanceKm(point, c), animals: [] });
    sites.get(key).animals.push(animal);
  });
  return [...sites.values()].sort((a, b) => a.km - b.km).slice(0, SHOWN_SITES);
}

export default function CercaPage() {
  const { theme, language } = useUser();
  const nt = useTranslation().tSection("nearby");
  const periodNames = useTranslation().tSection("periodNames");
  const isLight = theme === "light";
  const [state, setState] = useState({ status: "idle", sites: [] });

  const locate = () => {
    if (!("geolocation" in navigator)) { setState({ status: "unsupported", sites: [] }); return; }
    setState({ status: "locating", sites: [] });
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setState({ status: "done", sites: sitesNear({ lat: coords.latitude, lon: coords.longitude }) }),
      (err) => setState({ status: err.code === err.PERMISSION_DENIED ? "denied" : "error", sites: [] }),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 },
    );
  };

  const km = (value) => new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(value < 10 ? value : Math.round(value / 10) * 10);
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const message = { unsupported: nt.unsupported, denied: nt.denied, error: nt.error }[state.status];

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><MapPin size={13} /> {nt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{nt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{nt.intro}</p>
        </header>

        <div className="flex flex-wrap items-center gap-3">
          <button onClick={locate} disabled={state.status === "locating"}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-500 text-amber-500 text-[12px] uppercase tracking-widest hover:bg-amber-500/10 disabled:opacity-60">
            <LocateFixed size={15} /> {state.status === "locating" ? nt.locating : state.status === "done" ? nt.again : nt.locate}
          </button>
          <span className={`text-[11px] ${muted}`}>{nt.privacy}</span>
        </div>
        <p aria-live="polite" className="text-sm text-red-400">{message}</p>

        {state.status === "done" && (
          <ol className="flex flex-col gap-3">
            {state.sites.map((site, i) => (
              <li key={site.key} className={`rounded-2xl border p-4 ${card}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <p className="text-sm font-bold uppercase tracking-wide">
                    <span className={`mr-2 ${muted}`}>{i + 1}</span>{site.site}
                  </p>
                  <span className="text-amber-500 text-sm font-bold">{nt.distance.replace("{km}", km(site.km))}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {site.animals.map((a) => (
                    <Link key={a.id} to={`/animal/${encodeURIComponent(a.nombre.toLowerCase())}`}
                      className={`flex items-center gap-2 pr-3 rounded-lg border overflow-hidden text-[12px] uppercase hover:opacity-80
                        ${isLight ? "border-stone-200" : "border-white/10"}`}>
                      <img src={sizedImage(a.imagen, "thumb")} alt="" loading="lazy" decoding="async" className="w-9 h-9 object-cover" />
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: getDietConfig(a.dieta).fill }} />
                      {a.nombre}
                      <span className={`normal-case ${muted}`}>· {periodNames[a.era]}</span>
                    </Link>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}
        {state.status === "done" && <p className={`text-[11px] leading-relaxed ${muted}`}>{nt.note}</p>}
      </div>
    </div>
  );
}
