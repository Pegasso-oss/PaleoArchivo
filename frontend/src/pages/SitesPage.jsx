// src/pages/SitesPage.jsx
// Yacimientos (v0.13): /yacimientos lista los grandes lugares de fósiles del archivo, del más antiguo al
// más moderno, y /yacimientos/:id cuenta uno: edad, ambiente, descubrimiento, mapa y las fichas halladas
// allí. Los datos están en data/sites.js.
import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Landmark, MapPin, Mountain } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { ERAS } from "../data/timelineData";
import { getAnimalCoords } from "../data/paleomapCoords";
import { sizedImage } from "../data/imageFit";
import { SITES, getSite } from "../data/sites";
import DinoCard from "../components/DinoCard";
import AnimalMap from "../components/AnimalMap";

const PERIODS = Object.fromEntries(ERAS.flatMap((e) => e.periodos).map((p) => [p.id, p]));
const animalById = (id) => allAnimals.find((a) => a.id === id);

// "hace unos 508 millones de años", "hace entre 156 y 147…", o en años para La Brea.
function ageText(site, st, language) {
  const n = (x) => x.toLocaleString(language);
  if (site.years) return st.ageYears.replace("{from}", n(site.years[0])).replace("{to}", n(site.years[1]));
  const [from, to] = site.ma;
  return from === to ? st.ageOne.replace("{n}", n(from)) : st.ageRange.replace("{from}", n(from)).replace("{to}", n(to));
}

function PeriodLinks({ site, periodNames, className = "" }) {
  return (
    <span className={`flex flex-wrap gap-1.5 ${className}`}>
      {site.periods.map((id) => (
        <Link key={id} to={PERIODS[id].path}
          className="px-2 py-0.5 rounded-md border border-amber-500/40 text-amber-500 text-[10px] uppercase tracking-widest hover:bg-amber-500/10">
          {periodNames[PERIODS[id].nombre]}
        </Link>
      ))}
    </span>
  );
}

export default function SitesPage() {
  const { id } = useParams();
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const st = tSection("sites");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const site = id ? getSite(id) : null;
  const ctx = {
    st, periodNames, language, isLight,
    muted: isLight ? "text-stone-500" : "text-stone-400",
    panel: isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]",
    heading: isLight ? "text-stone-900" : "text-[#fef3c7]",
  };

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6">
        {site ? <SiteView site={site} {...ctx} /> : <SiteList notFound={Boolean(id)} {...ctx} />}
      </div>
    </div>
  );
}

function SiteList({ st, periodNames, language, isLight, muted, panel, heading, notFound }) {
  return (
    <>
      <header>
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Mountain size={13} /> {st.kicker}</p>
        <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${heading}`}>{st.title}</h1>
        <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{notFound ? st.notFound : st.intro}</p>
      </header>
      <ol className="grid gap-4 md:grid-cols-2">
        {SITES.map((site) => {
          const cover = animalById(site.fichas[0]);
          return (
            <li key={site.id}>
              <Link to={`/yacimientos/${site.id}`}
                className={`group flex h-full rounded-2xl border overflow-hidden transition-colors hover:border-amber-500/60 ${panel}`}>
                <img src={sizedImage(cover.imagen, "card")} alt="" loading="lazy" decoding="async"
                  className="w-28 sm:w-36 shrink-0 object-cover" />
                <div className="p-4 flex flex-col gap-1.5 min-w-0">
                  <p className={`text-[10px] uppercase tracking-widest ${muted}`}>{ageText(site, st, language)}</p>
                  <h2 className={`text-lg font-black uppercase italic tracking-tight leading-tight group-hover:text-amber-500 ${heading}`}>{site.name[language]}</h2>
                  <p className={`text-[12px] flex items-start gap-1 ${muted}`}><MapPin size={12} className="shrink-0 mt-0.5" /> {site.place[language]}</p>
                  <p className={`text-[12px] leading-snug ${isLight ? "text-stone-600" : "text-stone-300"}`}>{site.environment[language]}</p>
                  <p className="mt-auto pt-1 text-[10px] uppercase tracking-widest text-amber-500">
                    {site.periods.map((p) => periodNames[PERIODS[p].nombre]).join(" · ")} · {st.records.replace("{n}", site.fichas.length)}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function SiteView({ site, st, periodNames, language, isLight, muted, panel, heading }) {
  const index = SITES.indexOf(site);
  const prev = SITES[index - 1];
  const next = SITES[index + 1];
  const animals = site.fichas.map(animalById);
  const coords = getAnimalCoords(animalById(site.coordsFrom));
  const body = isLight ? "text-stone-700" : "text-stone-200";
  const navLink = `flex items-center gap-2 px-4 py-2 rounded-xl border text-[12px] uppercase tracking-widest transition-colors border-amber-500/50 text-amber-500 ${isLight ? "hover:bg-amber-50" : "hover:bg-amber-500/10"}`;

  return (
    <>
      <Link to="/yacimientos" className={`self-start flex items-center gap-2 text-[12px] uppercase tracking-widest hover:underline ${muted}`}>
        <ArrowLeft size={13} /> {st.allSites}
      </Link>
      <header className="flex flex-col gap-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><MapPin size={13} /> {site.place[language]}</p>
        <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter ${heading}`}>{site.name[language]}</h1>
        <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] uppercase tracking-widest ${muted}`}>
          <span>{ageText(site, st, language)}</span>
          <PeriodLinks site={site} periodNames={periodNames} />
          {site.unesco && (
            <span className="flex items-center gap-1.5 text-amber-500">
              <Landmark size={13} /> {site.unesco === true ? st.unescoPart : st.unesco.replace("{year}", site.unesco)}
            </span>
          )}
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-[minmax(0,1fr)_360px] items-start">
        <div className={`rounded-2xl border p-5 flex flex-col gap-4 ${panel}`}>
          <div>
            <h2 className="text-[12px] font-black uppercase tracking-widest text-amber-500">{st.environment}</h2>
            <p className={`mt-1 text-[15px] font-bold ${heading}`}>{site.environment[language]}</p>
          </div>
          <p className={`text-[15px] leading-relaxed text-justify hyphens-auto ${body}`}>{site.text[language]}</p>
          <div>
            <h2 className="text-[12px] font-black uppercase tracking-widest text-amber-500">{st.discovery}</h2>
            <p className={`mt-1 text-[15px] leading-relaxed text-justify hyphens-auto ${body}`}>{site.discovery[language]}</p>
          </div>
          <a href={site.source.url} target="_blank" rel="noreferrer"
            className={`self-start inline-flex items-center gap-1 text-[11px] uppercase tracking-widest hover:text-amber-500 ${muted}`}>
            {st.source}: {site.source.title} <ExternalLink size={11} />
          </a>
        </div>
        <AnimalMap coords={coords} label={st.map} site={site.name[language]} hex="#f59e0b" />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={`text-xl font-black uppercase italic tracking-tight ${heading}`}>{st.found.replace("{n}", animals.length)}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {animals.map((a) => <li key={a.id}><DinoCard dino={a} /></li>)}
        </ul>
      </section>

      <nav aria-label={st.otherSites} className="flex flex-wrap justify-between gap-3">
        {prev ? <Link to={`/yacimientos/${prev.id}`} className={navLink}><ArrowLeft size={13} /> {prev.name[language]}</Link> : <span />}
        {next && <Link to={`/yacimientos/${next.id}`} className={navLink}>{next.name[language]} <ArrowRight size={13} /></Link>}
      </nav>
    </>
  );
}
