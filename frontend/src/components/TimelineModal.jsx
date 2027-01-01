// src/components/TimelineModal.jsx
// Panel lateral de la cronología geológica (botón del reloj en la cabecera; v0.12).
// - Arriba, la barra del tiempo: cada período ocupa lo que duró dentro de los 635 millones de años del
//   panel, para que se vea de un vistazo lo largo que fue el Paleozoico y lo corto que es el Holoceno.
// - Debajo, los períodos por era. Al abrir uno se despliega en su sitio: fechas, duración, descripción,
//   clima, extinción (con su dossier), especies representativas enlazadas y enlace a la página del período.
// Respeta el tema claro u oscuro, lleva el foco al panel al abrirlo y lo devuelve al cerrarlo.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X, Thermometer, AlertTriangle, ChevronDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTimeline } from "../hooks/useTimeline";
import { useTranslation } from "../hooks/useTranslation";
import { useUser } from "../context/useUser";
import { ERAS } from "../data/timelineData";
import { getExtinctionForTimelinePeriod } from "../data/extinctionData";
import { allAnimals } from "../data/allData";
import { formatMeasure } from "../data/sizeUtils";
import { getDietLabel } from "../data/dietConfig";
import PeriodStory from "./PeriodStory";

// Nombre en español de cada período (la clave de sus relatos), por su id.
const PERIOD_KEY = Object.fromEntries(ERAS.flatMap((e) => e.periodos.map((p) => [p.id, p.nombre])));
const SPAN_START = ERAS[0].periodos[0].inicio;   // 635 Ma: el principio del Ediacárico
const animalsById = new Map(allAnimals.map((a) => [a.id, a]));
const countByPeriod = allAnimals.reduce((acc, a) => ({ ...acc, [a.periodoArchivo]: (acc[a.periodoArchivo] ?? 0) + 1 }), {});

// En tema claro, los acentos (pensados para fondo oscuro) se oscurecen para leerse bien sobre blanco.
const accentText = (accent, isLight) => (isLight ? `color-mix(in srgb, ${accent} 55%, #1c1917)` : accent);

function useErasTranslated() {
  const { tSection } = useTranslation();
  const td = tSection("timelineData");
  const periodNames = tSection("periodNames");
  const eraNames = tSection("eraNames");
  return useMemo(() => ERAS.map((era) => ({
    ...era,
    eraId: era.era,
    era: eraNames[era.era],
    periodos: era.periodos.map((p) => ({ ...p, nombre: periodNames[p.nombre], ...td.periods[p.id] })),
  })), [td, periodNames, eraNames]);
}

// Las fechas de los periodos recientes (Pleistoceno y Holoceno) bajan de 1 Ma: se escriben en años y con
// el separador de miles de cada idioma, en vez de mostrar tal cual el texto en español de timelineData.
function formatRange(periodo, tl, language) {
  if (periodo.fin >= 1) return periodo.ma;
  const point = (v) => {
    if (v === 0) return tl.rangePresent;
    if (v < 1) return tl.yearsShort.replace("{n}", Math.round(v * 1e6).toLocaleString(language));
    return `${v} Ma`; // con punto decimal, como el resto de fechas en Ma
  };
  return `${point(periodo.inicio)} – ${point(periodo.fin)}`;
}

function formatDuration(periodo, tl, language) {
  const ma = periodo.inicio - periodo.fin;
  if (ma < 1) return tl.durationYears.replace("{n}", Math.round(ma * 1e6).toLocaleString(language));
  return tl.durationMa.replace("{n}", ma.toLocaleString(language, { maximumFractionDigits: 1 }));
}

/* ─── barra del tiempo, proporcional ─────────────────────────────────────── */
function TimeRibbon({ eras, selectedId, onSelect, tl, isLight, language }) {
  return (
    <div className="px-5 pt-4 pb-3">
      <p className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${isLight ? "text-stone-600" : "text-[#9a8a74]"}`}>{tl.ribbonTitle}</p>
      <div className="flex h-7 w-full rounded-md overflow-hidden" role="group" aria-label={tl.ribbonTitle}>
        {eras.flatMap((era) => era.periodos).map((p) => {
          const share = ((p.inicio - p.fin) / SPAN_START) * 100;
          const selected = selectedId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelect(p.id)}
              title={`${p.nombre} · ${formatRange(p, tl, language)}`}
              aria-label={`${p.nombre}, ${formatRange(p, tl, language)}`}
              aria-pressed={selected}
              style={{ flexGrow: share, flexBasis: 0, minWidth: 3, background: p.acento, opacity: selectedId && !selected ? 0.35 : 1 }}
              className="h-full transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
            />
          );
        })}
      </div>
      <div className="flex w-full mt-1.5" aria-hidden="true">
        {eras.map((era, i) => {
          const share = (era.periodos.reduce((t, p) => t + p.inicio - p.fin, 0) / SPAN_START) * 100;
          // El Cenozoico es estrecho: su nombre se alinea a la derecha y ocupa el sitio que haga falta.
          const last = i === eras.length - 1;
          return (
            <span key={era.eraId} style={{ flexGrow: share, flexBasis: 0, minWidth: 0 }}
              className={`font-mono text-[9px] uppercase tracking-wider whitespace-nowrap ${last ? "flex justify-end border-r pr-1" : "truncate border-l pl-1"} ${isLight ? "text-stone-600 border-stone-300" : "text-[#8f7f6a] border-[#3a3028]"}`}>
              {era.era}
            </span>
          );
        })}
      </div>
      <div className={`flex justify-between font-mono text-[9px] mt-1 ${isLight ? "text-stone-500" : "text-[#8f7f6a]"}`} aria-hidden="true">
        <span>{SPAN_START} Ma</span>
        <span>{tl.present}</span>
      </div>
    </div>
  );
}

/* ─── detalle de un período, desplegado en la lista ───────────────────────── */
function PeriodDetail({ periodo, tl, ex, onNavigate, isLight, language }) {
  const dossier = getExtinctionForTimelinePeriod(periodo.id);
  const count = countByPeriod[periodo.id] ?? 0;
  const share = ((periodo.inicio - periodo.fin) / SPAN_START) * 100;
  const card = isLight ? "bg-stone-50 border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]";
  const body = isLight ? "text-stone-700" : "text-[#c8b89a]";
  const label = isLight ? "text-stone-600" : "text-[#9a8a74]";
  const animals = periodo.animales.map((id) => animalsById.get(id)).filter(Boolean);

  return (
    <div className="pl-[26px] pr-1 pt-1 pb-4 flex flex-col gap-3">
      <p className={`font-mono text-[10px] uppercase tracking-widest ${label}`}>
        {formatDuration(periodo, tl, language)} · {tl.share.replace("{pct}", share < 1 ? "<1" : Math.round(share))}
      </p>
      <p className={`text-[13px] leading-relaxed ${body}`}>{periodo.descripcion}</p>
      <PeriodStory period={PERIOD_KEY[periodo.id]} title={periodo.nombre} accentHex={periodo.acento} textColor={accentText(periodo.acento, isLight)} compact />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className={`border rounded-lg p-3 ${card}`}>
          <p className={`flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-mono mb-1 ${label}`}>
            <Thermometer size={11} strokeWidth={1.5} aria-hidden="true" /> {tl.climate}
          </p>
          <p className={`text-[12px] leading-relaxed ${body}`}>{periodo.clima}</p>
        </div>
        <div className={`border rounded-lg p-3 ${isLight ? "bg-red-50 border-red-200" : "bg-[#0f0e0c] border-[#cf6a6a40]"}`}>
          <p className={`flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-mono mb-1 ${isLight ? "text-red-800" : "text-[#e0a0a0]"}`}>
            <AlertTriangle size={11} strokeWidth={1.5} aria-hidden="true" /> {tl.extinction}
          </p>
          <p className={`text-[12px] leading-relaxed ${isLight ? "text-red-900" : "text-[#e8b4b4]"}`}>{periodo.extinciones}</p>
          {dossier && (
            <Link to={`/extincion/${dossier.id}`} onClick={onNavigate}
              className={`inline-block mt-2 font-mono text-[10px] uppercase tracking-widest underline underline-offset-4 ${isLight ? "text-red-800 hover:text-red-950" : "text-[#e0a0a0] hover:text-white"}`}>
              {ex.openDossier} →
            </Link>
          )}
        </div>
      </div>

      {animals.length > 0 && (
        <div>
          <p className={`font-mono text-[10px] uppercase tracking-widest mb-1.5 ${label}`}>{tl.repSpecies}</p>
          <ul className="flex flex-col">
            {animals.map((animal) => (
              <li key={animal.id}>
                <Link
                  to={`/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`}
                  onClick={onNavigate}
                  className={`flex items-baseline justify-between gap-3 py-1.5 border-b group ${isLight ? "border-stone-200" : "border-[#1f1c18]"}`}
                >
                  <span style={{ color: accentText(periodo.acento, isLight) }} className="font-mono text-[12px] font-bold uppercase tracking-wide group-hover:underline underline-offset-4">
                    {animal.nombre}
                  </span>
                  <span className={`font-mono text-[10px] text-right shrink-0 ${label}`}>
                    {getDietLabel(animal.dieta, language)} · {formatMeasure(animal.longitud, language)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link
        to={periodo.path}
        onClick={onNavigate}
        style={{ color: accentText(periodo.acento, isLight), borderColor: `${periodo.acento}66` }}
        className="self-start inline-flex items-center gap-2 border rounded-lg px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-widest hover:opacity-80"
      >
        {tl.openPeriod.replace("{n}", count)} <ArrowRight size={12} aria-hidden="true" />
      </Link>
    </div>
  );
}

/* ─── lista de períodos por era ───────────────────────────────────────────── */
function PeriodList({ eras, selectedId, onToggle, tl, ex, onNavigate, isLight, language }) {
  return (
    <div className="px-5 pb-6">
      {eras.map((era) => (
        <section key={era.eraId} aria-label={era.era}>
          <div className="flex items-center gap-2 pt-4 pb-1">
            <h3 className={`font-mono text-[10px] uppercase tracking-[0.18em] font-bold m-0 ${isLight ? "text-stone-600" : "text-[#9a8a74]"}`}>{era.era}</h3>
            <div className={`flex-1 h-px ${isLight ? "bg-stone-200" : "bg-[#2a2520]"}`} />
          </div>
          <ul className="relative">
            <span aria-hidden="true" className={`absolute left-[5px] top-2 bottom-2 w-px ${isLight ? "bg-stone-200" : "bg-[#2a2520]"}`} />
            {era.periodos.map((p) => {
              const open = selectedId === p.id;
              return (
                <li key={p.id} id={`cronologia-${p.id}`}>
                  <button
                    type="button"
                    onClick={() => onToggle(p.id)}
                    aria-expanded={open}
                    aria-controls={`cronologia-detalle-${p.id}`}
                    className="w-full flex items-center gap-3 py-2 text-left group"
                  >
                    <span
                      aria-hidden="true"
                      style={{ background: p.acento, boxShadow: open ? `0 0 0 3px ${p.acento}40` : "none" }}
                      className={`w-[11px] h-[11px] rounded-full shrink-0 z-10 border-2 transition-transform group-hover:scale-125 ${isLight ? "border-white" : "border-[#0c0b0a]"}`}
                    />
                    <span
                      style={open ? { color: accentText(p.acento, isLight) } : undefined}
                      className={`flex-1 font-mono text-[13px] font-bold uppercase tracking-wide truncate ${open ? "" : isLight ? "text-stone-800 group-hover:text-amber-700" : "text-[#e8dcc4] group-hover:text-amber-500"}`}
                    >
                      {p.nombre}
                    </span>
                    <span className={`font-mono text-[11px] shrink-0 ${isLight ? "text-stone-600" : "text-[#9a8a74]"}`}>{formatRange(p, tl, language)}</span>
                    <ChevronDown size={14} aria-hidden="true"
                      className={`shrink-0 transition-transform ${open ? "rotate-180" : ""} ${isLight ? "text-stone-500" : "text-[#8f7f6a]"}`} />
                  </button>
                  <div id={`cronologia-detalle-${p.id}`} hidden={!open}>
                    {open && <PeriodDetail periodo={p} tl={tl} ex={ex} onNavigate={onNavigate} isLight={isLight} language={language} />}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* ─── componente principal ───────────────────────────────────────────────── */
export default function TimelineModal() {
  const { isOpen, closeTimeline } = useTimeline();
  const { tSection } = useTranslation();
  const { theme, language } = useUser();
  const isLight = theme === "light";
  const tl = tSection("timeline");
  const ex = tSection("extinction");
  const eras = useErasTranslated();
  const periodCount = ERAS.reduce((total, era) => total + era.periodos.length, 0);
  const [selectedId, setSelectedId] = useState(null);
  const closeRef = useRef(null);
  const scrollRef = useRef(null);
  const returnFocus = useRef(null);

  const handleClose = useCallback(() => {
    setSelectedId(null);
    closeTimeline();
  }, [closeTimeline]);

  // Al abrir, el foco va al botón de cerrar; al cerrar, vuelve a donde estaba (el botón del reloj).
  useEffect(() => {
    if (isOpen) {
      returnFocus.current = document.activeElement;
      closeRef.current?.focus();
      return undefined;
    }
    if (returnFocus.current) {
      returnFocus.current.focus?.();
      returnFocus.current = null;
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handler = (e) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, handleClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Elegir un período en la barra lo abre en la lista y lo trae a la vista.
  const selectFromRibbon = useCallback((id) => {
    setSelectedId(id);
    requestAnimationFrame(() => {
      const row = scrollRef.current?.querySelector(`#cronologia-${id}`);
      row?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  }, []);
  const toggle = useCallback((id) => setSelectedId((current) => (current === id ? null : id)), []);

  return (
    <>
      <div
        onClick={handleClose}
        aria-hidden="true"
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: 40,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.25s ease",
        }}
      />

      <aside
        className={`print:!hidden ${isLight ? "bg-white border-l border-stone-200" : "bg-[#0c0b0a] border-l border-[#2a2520]"}`}
        role="dialog"
        aria-modal="true"
        aria-label={tl.title}
        aria-hidden={!isOpen}
        style={{
          position: "fixed", top: 0, right: 0, bottom: 0,
          width: "min(480px, 100vw)",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          // Cerrado, `visibility: hidden` lo saca del teclado y de los clics (en lugar de `inert`, que Opera GX
          // no deshacía al abrir); al cerrar espera a que acabe el deslizamiento.
          visibility: isOpen ? "visible" : "hidden",
          transition: `transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0s linear ${isOpen ? "0s" : "0.3s"}`,
        }}
      >
        <div className={`flex items-center justify-between px-5 py-3.5 border-b shrink-0 ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
          <div>
            <h2 className={`font-mono text-[12px] uppercase tracking-[0.14em] font-bold m-0 ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>{tl.title}</h2>
            <p className={`font-mono text-[10px] uppercase tracking-widest mt-0.5 ${isLight ? "text-stone-600" : "text-[#9a8a74]"}`}>
              {tl.subtitle.replace("{count}", periodCount)}
            </p>
          </div>
          <button
            ref={closeRef}
            onClick={handleClose}
            aria-label={tl.close}
            className={`w-8 h-8 flex items-center justify-center border rounded transition-all ${isLight ? "border-stone-300 text-stone-600 hover:text-stone-900 hover:border-stone-500" : "border-[#2a2520] text-[#9a8a74] hover:text-[#f5e6c8] hover:border-[#8f7f6a]"}`}
          >
            <X size={14} strokeWidth={1.5} />
          </button>
        </div>

        <div className={`shrink-0 border-b ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
          <TimeRibbon eras={eras} selectedId={selectedId} onSelect={selectFromRibbon} tl={tl} isLight={isLight} language={language} />
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">
          <PeriodList eras={eras} selectedId={selectedId} onToggle={toggle} tl={tl} ex={ex} onNavigate={handleClose} isLight={isLight} language={language} />
        </div>
      </aside>
    </>
  );
}
