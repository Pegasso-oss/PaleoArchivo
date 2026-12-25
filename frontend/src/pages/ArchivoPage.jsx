// src/pages/ArchivoPage.jsx
import React, { useEffect, useMemo } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, GitBranch } from "lucide-react";
import { allAnimals } from "../data/allData";
import { getDietConfig, getDietLabel, DIET_CONFIG } from "../data/dietConfig";
import DinoCard from "../components/DinoCard";
import OfflinePhotos from "../components/OfflinePhotos";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { getSizeCategory } from "../data/sizeUtils";
import { CLADES, MAJOR_GROUPS, cladeLabel, cladePath, getClade, isInClade } from "../data/taxonomy";
import { groupTheme } from "../data/groupThemes";
import { ERAS } from "../data/timelineData";

// Orden de lectura de las fichas: por período, del más antiguo al más reciente, y por nombre.
const PERIOD_ORDER = new Map(ERAS.flatMap((era) => era.periodos.map((p) => p.nombre)).map((name, i) => [name, i]));
const byPeriod = (a, b) => (PERIOD_ORDER.get(a.era) - PERIOD_ORDER.get(b.era)) || a.nombre.localeCompare(b.nombre);

const SIZE_THEMES = {
  pequeño: { text: "text-green-400",  bg: "bg-green-400/10",  border: "border-green-400/40"  },
  mediano: { text: "text-blue-400",   bg: "bg-blue-400/10",   border: "border-blue-400/40"   },
  grande:  { text: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/40" },
  gigante: { text: "text-red-400",    bg: "bg-red-400/10",    border: "border-red-400/40"    },
};

const SIZE_EMOJIS = { pequeño: "🔬", mediano: "📏", grande: "📐", gigante: "🦕" };

const ArchivoPage = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const archivo = tSection("archivo");
  const isLight = theme === "light";

  const diet = params.get("diet") || "";
  const tipo = params.get("grupo") || "";
  const size = params.get("size") || "";
  // Desde la clasificación de una ficha se llega con ?ficha=<nombre>: la tarjeta se resalta y se muestra.
  const focus = params.get("ficha") || "";

  // Strings hardcodeados traducidos
  const ap = tSection("archivePage");

  const s = (key) => ap[key];

  const filteredAnimals = useMemo(() => {
    return Array.from(
      new Map(allAnimals.map(a => [a.nombre.toLowerCase(), a])).values()
    ).filter(a => {
      if (diet) return a.dieta === diet;
      if (tipo) return isInClade(a, tipo);
      if (size) return getSizeCategory(a.longitud) === size;
      return true;
    }).sort(byPeriod);
  }, [diet, tipo, size]);

  // Grupo del árbol: subgrupos con fichas, grandes grupos que contiene y fichas agrupadas por subgrupo.
  const clade = tipo ? getClade(tipo) : null;
  const subgroups = useMemo(() => CLADES
    .filter((c) => c.parent === tipo)
    .map((c) => ({ id: c.id, animals: filteredAnimals.filter((a) => isInClade(a, c.id)) }))
    .filter((g) => g.animals.length > 0), [tipo, filteredAnimals]);
  // Grandes grupos dentro de este, solo los de primer nivel (Tetrápodos, no también Mamíferos).
  const inside = MAJOR_GROUPS.filter((g) => g.id !== tipo && cladePath(g.id).includes(tipo)
    && filteredAnimals.some((a) => isInClade(a, g.id)));
  const nestedGroups = inside.filter((g) => !inside.some((o) => o.id !== g.id && cladePath(g.id).includes(o.id)));
  const ownAnimals = filteredAnimals.filter((a) => a.clado === tipo);
  // Las fichas se reparten por subgrupo (y las del propio grupo, aparte) cuando eso da más de una sección.
  const groupSections = [...(ownAnimals.length ? [{ id: tipo, own: true, animals: ownAnimals }] : []), ...subgroups];
  const sections = groupSections.length > 1 ? groupSections : [{ id: null, animals: filteredAnimals }];

  const isDiet = !!diet;
  const isTipo = !!tipo;
  const isSize = !!size;
  const noFilter = !isDiet && !isTipo && !isSize;

  const dietCfg = diet ? getDietConfig(diet) : null;
  // Un clado toma el color del gran grupo más cercano que lo contiene.
  const typeCfg = tipo ? groupTheme([...cladePath(tipo)].reverse().find((id) => getClade(id)?.group)) : null;
  const sizeCfg = size ? (SIZE_THEMES[size] || { text: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/40" }) : null;

  const activeColor = dietCfg ? dietCfg.color : isTipo ? typeCfg : isSize ? sizeCfg : { text: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/40" };
  const activeEmoji = noFilter || isTipo ? null : (dietCfg ? dietCfg.emoji : (SIZE_EMOJIS[size] || "📏"));
  const activeLabel = noFilter
    ? s("allSpecies")
    : diet
      ? getDietLabel(diet, language)
      : isTipo
        ? cladeLabel(tipo, language)
        : tSection("sizeNames")[size];

  const filterLabel = noFilter
    ? s("fullArchive")
    : isDiet ? s("diet") : isTipo ? s("type") : s("size");

  const sectionLabel = isDiet ? s("aboutDiet") : isTipo ? s("aboutType") : s("aboutSize");

  useEffect(() => {
    if (!focus) return;
    document.getElementById(`ficha-${focus}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focus, tipo]);

  const recordCount = filteredAnimals.length;
  const recordWord = recordCount === 1 ? s("records") : s("recordsP");

  const description = isDiet
    ? archivo?.diets?.[diet]
    : isTipo
      ? archivo?.groups?.[tipo]
      : archivo?.sizes?.[size];

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono transition-colors duration-500
      ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1720px] mx-auto">

        {/* Back */}
        <button onClick={() => navigate(-1)}
          className={`flex items-center gap-2 text-[13px] uppercase tracking-widest mb-8 transition-colors
            ${isLight ? "text-stone-400 hover:text-stone-700" : "text-stone-600 hover:text-stone-300"}`}>
          <ArrowLeft size={14} /> {s("back")}
        </button>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-[11px] uppercase tracking-[0.15em] font-bold px-3 py-1.5 rounded-lg border
              ${activeColor?.bg} ${activeColor?.text} ${activeColor?.border}`}>
              {filterLabel}
            </span>
            <span className={`text-[13px] uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>
              {recordCount} {recordWord}
            </span>
          </div>

          <h1 className={`text-5xl md:text-7xl font-black tracking-tighter italic uppercase leading-none mb-6
            ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>
            {activeEmoji && <span className="mr-4">{activeEmoji}</span>}
            {activeLabel}
          </h1>

          {noFilter && <OfflinePhotos isLight={isLight} />}

          {!isTipo && description && (
            <div className={`max-w-5xl rounded-2xl border px-6 py-5 mb-6
              ${isLight ? "bg-white border-stone-200" : "bg-white/5 border-white/10"}`}>
              <p className={`text-[10px] uppercase tracking-[0.15em] font-bold mb-2 ${activeColor?.text}`}>
                {sectionLabel}
              </p>
              <p className={`text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>
                {description}
              </p>
            </div>
          )}

          {isTipo && clade && (
            <div className={`max-w-5xl rounded-2xl border px-6 py-5 mb-6 flex flex-col gap-4
              ${isLight ? "bg-white border-stone-200" : "bg-white/5 border-white/10"}`}>
              <p className={`text-[10px] uppercase tracking-[0.15em] font-bold ${activeColor?.text}`}>{sectionLabel}</p>
              {description && (
                <p className={`text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>{description}</p>
              )}
              {(clade.grade || nestedGroups.length > 0) && (
                <p className={`text-xs leading-relaxed ${isLight ? "text-stone-500" : "text-stone-400"}`}>
                  {clade.grade && s("grade")}{clade.grade && nestedGroups.length > 0 && " "}
                  {nestedGroups.length > 0 && s("descendants").replace("{groups}", nestedGroups.map((g) => cladeLabel(g.id, language)).join(", "))}
                </p>
              )}
              <div>
                <p className={`text-[10px] uppercase tracking-[0.15em] mb-1.5 ${isLight ? "text-stone-400" : "text-stone-500"}`}>{s("path")}</p>
                <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px]">
                  {cladePath(tipo).slice(1).map((id, i, arr) => (
                    <li key={id} className="flex items-center gap-1.5">
                      {i < arr.length - 1
                        ? <Link to={`/archivo?grupo=${encodeURIComponent(id)}`} className={`hover:underline ${isLight ? "text-stone-500" : "text-stone-400"}`}>{cladeLabel(id, language)}</Link>
                        : <span className={`font-bold ${activeColor?.text}`}>{cladeLabel(id, language)}</span>}
                      {i < arr.length - 1 && <span className={isLight ? "text-stone-300" : "text-stone-600"}>›</span>}
                    </li>
                  ))}
                </ol>
              </div>
              {subgroups.length > 0 && (
                <div>
                  <p className={`text-[10px] uppercase tracking-[0.15em] mb-1.5 ${isLight ? "text-stone-400" : "text-stone-500"}`}>{s("subgroups")}</p>
                  <div className="flex flex-wrap gap-2">
                    {subgroups.map((g) => (
                      <Link key={g.id} to={`/archivo?grupo=${encodeURIComponent(g.id)}`}
                        className={`text-[12px] px-2.5 py-1 rounded-lg border transition-colors ${activeColor?.border} ${isLight ? "hover:bg-stone-50" : "hover:bg-white/5"}`}>
                        {cladeLabel(g.id, language)} <span className={isLight ? "text-stone-400" : "text-stone-500"}>{g.animals.length}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <Link to={`/arbol?foco=${encodeURIComponent(tipo)}`}
                className={`self-start flex items-center gap-1.5 text-[11px] uppercase tracking-widest hover:underline ${activeColor?.text}`}>
                <GitBranch size={12} /> {s("inTree")}
              </Link>
            </div>
          )}

          <div className={`h-px ${isLight ? "bg-stone-200" : "bg-white/5"}`} />
        </div>

        {/* Grid */}
        {filteredAnimals.length > 0 ? (
          <div className="flex flex-col gap-12">
            {sections.map((sec) => (
              <section key={sec.id ?? "all"}>
                {sec.id && (
                  <h2 className="flex items-baseline gap-3 mb-5">
                    {sec.own
                      ? <span className={`text-lg font-black uppercase italic tracking-tight ${activeColor?.text}`}>{s("own").replace("{group}", cladeLabel(sec.id, language))}</span>
                      : <Link to={`/archivo?grupo=${encodeURIComponent(sec.id)}`} className={`text-lg font-black uppercase italic tracking-tight hover:underline ${activeColor?.text}`}>{cladeLabel(sec.id, language)}</Link>}
                    <span className={`text-[12px] uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>
                      {sec.animals.length} {sec.animals.length === 1 ? s("records") : s("recordsP")}
                    </span>
                  </h2>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10">
                  {sec.animals.map(dino => {
                    const focused = dino.nombre.toLowerCase() === focus;
                    return (
                      <div key={dino.id} id={`ficha-${dino.nombre.toLowerCase()}`}
                        className={focused ? "rounded-[1.4rem] ring-2 ring-amber-500 ring-offset-4 ring-offset-transparent" : undefined}>
                        <DinoCard dino={dino} />
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className={`text-center py-24 text-sm uppercase tracking-widest
            ${isLight ? "text-stone-400" : "text-stone-600"}`}>
            {s("noRecords")}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArchivoPage;
