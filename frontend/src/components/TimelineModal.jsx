import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { X, Clock, Thermometer, AlertTriangle } from "lucide-react";
import { useTimeline } from "../hooks/useTimeline";
import { useTranslation } from "../hooks/useTranslation";
import { Link } from "react-router-dom";
import { ERAS } from "../data/timelineData";
import { getExtinctionForTimelinePeriod } from "../data/extinctionData";
import { allAnimals } from "../data/allData";
import { formatMeasure } from "../data/sizeUtils";
import { useUser } from "../context/useUser";

/* ─── Fusionar datos estáticos (animales, colores) con traducciones ──────── */
function useErasTranslated() {
  const { tSection } = useTranslation();
  const td = tSection("timelineData");
  const periodNames = tSection("periodNames");
  const eraNames = tSection("eraNames");

  return useMemo(() => ERAS.map((era) => ({
    ...era,
    era: eraNames[era.era],
    periodos: era.periodos.map((p) => ({ ...p, nombre: periodNames[p.nombre], ...td.periods[p.id] })),
  })), [td, periodNames, eraNames]);
}

/* ─── chip de animal ─────────────────────────────────────── */
function AnimalChip({ animal, acento, tl, onNavigate }) {
  const dietLabels = useTranslation().tSection("dietLabels");
  const { language } = useUser();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{ borderColor: `${acento}40`, color: acento }}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded border bg-transparent text-[10px] font-mono uppercase tracking-wider transition-all hover:opacity-80"
      >
        {animal.nombre}
        <span style={{ fontSize: 8, opacity: 0.6 }}>▼</span>
      </button>
      {open && (
        <div style={{ borderColor: `${acento}50`, zIndex: 10 }} className="absolute top-[calc(100%+4px)] left-0 min-w-[160px] bg-[#0f0e0c] border rounded-lg px-3 py-2">
          <Link to={`/animal/${encodeURIComponent(animal.nombre.toLowerCase())}`} onClick={onNavigate} style={{ color: acento }}
            className="block text-[10px] font-mono font-bold uppercase mb-1.5 hover:underline">{animal.nombre}</Link>
          <p className="text-[10px] font-mono text-[#6b5e4e]">{tl.diet}: <span className="text-[#c8b89a]">{dietLabels[animal.dieta]}</span></p>
          <p className="text-[10px] font-mono text-[#6b5e4e]">{tl.size}: <span className="text-[#c8b89a]">{formatMeasure(animal.longitud, language)}</span></p>
        </div>
      )}
    </div>
  );
}

/* ─── panel de detalle del periodo ──────────────────────── */
function PeriodDetail({ periodo, tl, ex, onNavigate }) {
  const dossier = periodo && getExtinctionForTimelinePeriod(periodo.id);
  if (!periodo) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-[#4a3f32] font-mono text-[11px] uppercase tracking-widest text-center p-8">
        <Clock size={24} strokeWidth={1} />
        <span>{tl.selectPeriod}</span>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5">
      <div>
        <div className="flex items-baseline justify-between mb-2">
          <h3 style={{ color: periodo.acento }} className="font-mono text-base font-bold uppercase tracking-widest m-0">
            {periodo.nombre}
          </h3>
          <span className="font-mono text-[10px] text-[#6b5e4e] tracking-wide">{periodo.ma}</span>
        </div>
        <div className="h-px w-full bg-[#2a2520] mb-3">
          <div
            style={{ width: `${Math.min(((periodo.inicio - periodo.fin) / 538) * 100, 100)}%`, background: periodo.acento }}
            className="h-full opacity-60"
          />
        </div>
        <p className="font-mono text-[11px] text-[#a09080] leading-relaxed">{periodo.descripcion}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="bg-[#0f0e0c] border border-[#2a2520] rounded-lg p-3">
          <div className="flex items-center gap-1.5 text-[#6b5e4e] text-[9px] uppercase tracking-widest font-mono mb-1.5">
            <Thermometer size={10} strokeWidth={1.5} />
            {tl.climate}
          </div>
          <p className="font-mono text-[10px] text-[#c8b89a] leading-relaxed">{periodo.clima}</p>
        </div>
        <div className="bg-[#0f0e0c] border border-[#cf6a6a30] rounded-lg p-3">
          <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-mono mb-1.5" style={{ color: "#cf6a6a80" }}>
            <AlertTriangle size={10} strokeWidth={1.5} />
            {tl.extinction}
          </div>
          <p className="font-mono text-[10px] text-[#cf8888] leading-relaxed">{periodo.extinciones}</p>
          {dossier && (
            <Link to={`/extincion/${dossier.id}`} onClick={onNavigate}
              className="inline-block mt-2 font-mono text-[10px] uppercase tracking-widest text-[#e0a0a0] underline underline-offset-4 hover:text-white">
              {ex.openDossier} →
            </Link>
          )}
        </div>
      </div>

      <div>
        <p className="font-mono text-[9px] uppercase tracking-widest text-[#4a3f32] mb-2.5">
          {tl.repSpecies} — {periodo.animales.length} {tl.records}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {periodo.animales.map(id => (
            <AnimalChip key={id} animal={allAnimals.find(a => a.id === id)} acento={periodo.acento} tl={tl} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── lista de periodos ───────────────────────────────────── */
function TimelineList({ erasTranslated, selectedId, onSelect }) {
  return (
    <div className="border-b border-[#2a2520]">
      {erasTranslated.map((era) => (
        <div key={era.era}>
          <div className="flex items-center gap-2 px-5 pt-4 pb-1.5">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#3a3028] font-bold">{era.era}</span>
            <div className="flex-1 h-px bg-[#1a1814]" />
          </div>
          <div className="relative px-5 pb-2">
            <div className="absolute left-[22px] top-0 bottom-0 w-px bg-[#2a2520]" />
            {era.periodos.map((p) => {
              const isSelected = selectedId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelect(p)}
                  className="w-full flex items-center gap-3 py-[5px] group/tl text-left transition-all"
                >
                  <div
                    style={{ background: p.acento, borderColor: "#0c0b0a", outline: isSelected ? `2px solid ${p.acento}50` : "none" }}
                    className="w-[11px] h-[11px] rounded-full shrink-0 border-2 z-10 transition-all group-hover/tl:scale-125"
                  />
                  <div className="flex items-baseline justify-between flex-1 gap-1 min-w-0">
                    <span
                      style={isSelected ? { color: p.acento } : {}}
                      className={`font-mono text-[12px] font-bold uppercase tracking-wide truncate transition-colors group-hover/tl:text-amber-500 ${isSelected ? "" : "text-[#6b5e4e]"}`}
                    >
                      {p.nombre}
                    </span>
                    <span className="font-mono text-[11px] shrink-0 text-[#3a3028]">
                      {p.inicio}<span className="text-[9px]">Ma</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── componente principal ───────────────────────────────── */
export default function TimelineModal() {
  const { isOpen, closeTimeline } = useTimeline();
  const { tSection } = useTranslation();
  const tl = tSection("timeline");
  const ex = tSection("extinction");
  const erasTranslated = useErasTranslated();
  const periodCount = ERAS.reduce((total, era) => total + era.periodos.length, 0);
  const timelineSubtitle = (tl.subtitle)
    .replace("{count}", periodCount);
  const [selectedPeriodo, setSelectedPeriodo] = useState(null);
  const handleClose = useCallback(() => {
    setSelectedPeriodo(null);
    closeTimeline();
  }, [closeTimeline]);

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <div
        onClick={handleClose}
        aria-hidden="true"
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.6)",
          zIndex: 40,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.25s ease",
        }}
      />

      <aside
        className="print:!hidden"
        role="dialog"
        aria-modal="true"
        aria-label={tl.title}
        style={{
          position: "fixed", top: 0, right: 0, bottom: 0,
          width: "min(460px, 96vw)",
          background: "#0c0b0a",
          borderLeft: "0.5px solid #2a2520",
          zIndex: 50,
          display: "flex",
          flexDirection: "column",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
        }}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2a2520] shrink-0">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5e6c8] font-bold">
              {tl.title}
            </p>
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#4a3f32] mt-0.5">
              {timelineSubtitle}
            </p>
          </div>
          <button
            onClick={handleClose}
            aria-label={tl.close}
            className="w-7 h-7 flex items-center justify-center border border-[#2a2520] rounded text-[#6b5e4e] hover:text-[#f5e6c8] hover:border-[#4a3f32] transition-all"
          >
            <X size={13} strokeWidth={1.5} />
          </button>
        </div>

        <TimelineList erasTranslated={erasTranslated} selectedId={selectedPeriodo?.id} onSelect={setSelectedPeriodo} />
        <PeriodDetail periodo={selectedPeriodo} tl={tl} ex={ex} onNavigate={handleClose} />
      </aside>
    </>
  );
}
