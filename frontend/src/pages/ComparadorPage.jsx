// src/pages/ComparadorPage.jsx
import React, { useState, useMemo } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { Search, X, ArrowLeft, RefreshCw, Scale } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { getDietConfig, getDietLabel } from "../data/dietConfig";
import { parseSizeMeters, formatMeasure } from "../data/sizeUtils";

const HUMAN_HEIGHT_M = 1.75;

function AnimalPicker({ value, onChange, exclude, isLight, accentHex, label, cm }) {
  const periodNames = useTranslation().tSection("periodNames");
  const { language } = useUser();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return allAnimals
      .filter(a => a.nombre.toLowerCase().includes(query.toLowerCase()) && a.id !== exclude?.id)
      .slice(0, 8);
  }, [query, exclude]);

  const select = (animal) => { onChange(animal); setQuery(""); setOpen(false); };

  return (
    <div className="flex flex-col gap-2">
      <p className={`font-mono text-[9px] uppercase tracking-[0.2em] ${isLight ? "text-stone-400" : "text-[#8f7f6a]"}`}>
        {label}
      </p>
      {value ? (
        <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border ${isLight ? "border-stone-200 bg-stone-50" : "border-[#2a2520] bg-[#0f0e0c]"}`}>
          <img src={value.imagen} alt={value.nombre} className="w-10 h-10 rounded-lg object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <p className={`font-mono text-[11px] font-bold uppercase truncate ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{value.nombre}</p>
            <p className={`font-mono text-[9px] ${isLight ? "text-stone-400" : "text-[#8f7f6a]"}`}>{value.longitud ? formatMeasure(value.longitud, language) : "?"}</p>
          </div>
          <button onClick={() => onChange(null)} className={`shrink-0 transition-colors ${isLight ? "text-stone-400 hover:text-stone-700" : "text-[#8f7f6a] hover:text-[#f5e6c8]"}`}>
            <X size={14} />
          </button>
        </div>
      ) : (
        <div className="relative">
          <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${isLight ? "border-stone-200 bg-stone-50" : "border-[#2a2520] bg-[#0f0e0c]"}`}>
            <Search size={14} style={{ color: accentHex }} />
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
              placeholder={cm.searchPlh}
              aria-label={`${label}: ${cm.searchPlh}`}
              className={`flex-1 bg-transparent font-mono text-[11px] uppercase tracking-wide outline-none ${isLight ? "text-stone-700 placeholder:text-stone-300" : "text-[#f5e6c8] placeholder:text-[#8f7f6a]"}`}
            />
          </div>
          {open && results.length > 0 && (
            <div className={`absolute top-full left-0 right-0 mt-1 rounded-xl border shadow-2xl overflow-hidden z-30 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
              {results.map(a => {
                const cfg = getDietConfig(a.dieta);
                return (
                  <button key={a.id} onMouseDown={() => select(a)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-left border-b last:border-none transition-colors
                      ${isLight ? "border-stone-50 hover:bg-amber-50" : "border-[#1a1816] hover:bg-amber-600/5"}`}>
                    <img src={a.imagen} alt={a.nombre} className="w-9 h-9 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className={`font-mono text-[11px] font-bold uppercase truncate ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{a.nombre}</p>
                      <p className={`font-mono text-[9px] ${isLight ? "text-stone-400" : "text-[#8f7f6a]"}`}>{periodNames[a.era]}</p>
                    </div>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border uppercase shrink-0 ${cfg.color.bg} ${cfg.color.text} ${cfg.color.border}`}>{cfg.emoji}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ScaleVisualizer({ animalA, animalB, colorA, colorB, isLight, cm }) {
  const { language } = useUser();
  const containerRef = React.useRef(null);
  const [containerW, setContainerW] = React.useState(600);

  React.useEffect(() => {
    const ro = new ResizeObserver(([e]) => setContainerW(Math.round(e.contentRect.width)));
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const lonA = parseSizeMeters(animalA?.longitud);
  const lonB = parseSizeMeters(animalB?.longitud);
  const altA = parseSizeMeters(animalA?.altura);
  const altB = parseSizeMeters(animalB?.altura);

  const HUMAN_H = HUMAN_HEIGHT_M;
  const HUMAN_W = 0.5;
  const GAP_M = 1;
  const totalLonM = HUMAN_W + GAP_M + (lonA || 0) + GAP_M + (lonB || 0) + GAP_M;
  const maxAltM = Math.max(altA || 0, altB || 0, HUMAN_H, 1);

  const CANVAS_H = 240;
  const PADDING_LEFT = 40;
  const CANVAS_W = containerW - PADDING_LEFT - 16;
  const scaleH = CANVAS_H / maxAltM;
  const scaleW = CANVAS_W / totalLonM;
  const PX_PER_M = Math.min(scaleH, scaleW);
  const humanUrl = "https://imgur.com/gBbR4lF.png";
  const mutedColor = isLight ? "#a09080" : "#8f7f6a";

  const humanPxH = Math.round(HUMAN_H * PX_PER_M);
  const humanPxW = Math.round(HUMAN_W * PX_PER_M);
  const rectA = animalA && lonA && altA ? { w: Math.round(lonA * PX_PER_M), h: Math.round(altA * PX_PER_M) } : null;
  const rectB = animalB && lonB && altB ? { w: Math.round(lonB * PX_PER_M), h: Math.round(altB * PX_PER_M) } : null;
  const GAP = Math.round(GAP_M * PX_PER_M);
  const LEFT_MARGIN = PADDING_LEFT;
  const humanRight = LEFT_MARGIN + humanPxW + GAP;
  const rectARight = humanRight + (rectA?.w || lonA ? Math.round((lonA||0) * PX_PER_M) : 0) + GAP;

  // En pantallas estrechas la escala se encoge: una marca cada 1, 2, 5… m para que queden al menos a 14 px,
  // y el nombre y la longitud solo van dentro (o debajo) del rectángulo si caben; si no, a la leyenda.
  const tickStep = [1, 2, 5, 10, 20, 50, 100].find((step) => step * PX_PER_M >= 14) ?? 100;
  const ticks = Array.from({ length: Math.floor(maxAltM / tickStep) + 1 }, (_, i) => i * tickStep);
  const textW = (text, size) => String(text).length * size * 0.62;
  const fits = (rect, animal) => !!rect && rect.w >= textW(animal.nombre, 10) + 10 && rect.h >= 18;
  const lengthFits = (rect, animal) => !!rect && rect.w >= textW(`↔ ${formatMeasure(animal.longitud, language)}`, 8);
  // Alto del dibujo: si manda el ancho (móvil), los animales quedan bajos y la caja se ajusta a ellos.
  const drawnH = Math.min(CANVAS_H, Math.max(maxAltM * PX_PER_M, 70));
  const legend = [[animalA, rectA, colorA], [animalB, rectB, colorB]]
    .filter(([animal, rect]) => animal && rect && (!fits(rect, animal) || !lengthFits(rect, animal)));

  return (
    <div ref={containerRef} className={`relative rounded-xl overflow-hidden ${isLight ? "bg-stone-50" : "bg-[#0c0b0a]"}`} style={{ minHeight: drawnH + 100 + (legend.length ? 30 : 0) }}>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: isLight ? 0.1 : 0.06 }}>
        <defs>
          <pattern id="g-s" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke={isLight ? "#000" : "#fff"} strokeWidth="0.5" />
          </pattern>
          <pattern id="g-l" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke={isLight ? "#000" : "#fff"} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#g-s)" />
        <rect width="100%" height="100%" fill="url(#g-l)" />
      </svg>

      <div className="absolute left-2 pointer-events-none" style={{ bottom: 40, height: drawnH }}>
        {ticks.map((m) => (
          <div key={m} style={{ position: "absolute", bottom: m * PX_PER_M, left: 0, display: "flex", alignItems: "center", gap: 3, transform: "translateY(50%)" }}>
            <span style={{ fontFamily: "monospace", fontSize: 8, color: mutedColor }}>{m}m</span>
            <div style={{ width: 6, height: 1, background: mutedColor, opacity: 0.4 }} />
          </div>
        ))}
      </div>

      {/* Ocupa toda la caja: los animales se apoyan en la misma línea de suelo que la escala (bottom: 40). */}
      <div style={{ position: "absolute", inset: 0 }}>
        <div style={{ position: "absolute", bottom: 40, left: LEFT_MARGIN, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <img src={humanUrl} alt={cm.human} style={{ height: humanPxH, width: "auto", objectFit: "contain", objectPosition: "bottom", filter: isLight ? "brightness(0) opacity(0.3)" : "brightness(0) invert(1) opacity(0.25)" }} />
          {humanPxW + GAP >= textW("1.75m", 8) && (
            <span style={{ position: "absolute", top: "100%", fontFamily: "monospace", fontSize: 8, color: mutedColor, marginTop: 3, whiteSpace: "nowrap" }}>1.75m</span>
          )}
        </div>

        {rectA && (
          <div style={{ position: "absolute", bottom: 40, left: humanRight }}>
            <div style={{ width: rectA.w, height: rectA.h, background: `${colorA}30`, border: `2px solid ${colorA}`, borderRadius: 4, boxShadow: `0 0 16px ${colorA}30`, position: "relative" }}>
              {fits(rectA, animalA) && (
                <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontFamily: "monospace", fontSize: 10, color: colorA, fontWeight: "bold", textTransform: "uppercase", textShadow: "0 1px 4px rgba(0,0,0,0.7)", whiteSpace: "nowrap" }}>
                  {animalA.nombre}
                </span>
              )}
            </div>
            {lengthFits(rectA, animalA) && (
              <div style={{ position: "absolute", top: "100%", left: 0, right: 0, display: "flex", justifyContent: "center", marginTop: 3 }}>
                <span style={{ fontFamily: "monospace", fontSize: 8, color: `${colorA}99`, whiteSpace: "nowrap" }}>↔ {formatMeasure(animalA.longitud, language)}</span>
              </div>
            )}
          </div>
        )}

        {rectB && (
          <div style={{ position: "absolute", bottom: 40, left: rectARight }}>
            <div style={{ width: rectB.w, height: rectB.h, background: `${colorB}30`, border: `2px solid ${colorB}`, borderRadius: 4, boxShadow: `0 0 16px ${colorB}30`, position: "relative" }}>
              {fits(rectB, animalB) && (
                <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontFamily: "monospace", fontSize: 10, color: colorB, fontWeight: "bold", textTransform: "uppercase", textShadow: "0 1px 4px rgba(0,0,0,0.7)", whiteSpace: "nowrap" }}>
                  {animalB.nombre}
                </span>
              )}
            </div>
            {lengthFits(rectB, animalB) && (
              <div style={{ position: "absolute", top: "100%", left: 0, right: 0, display: "flex", justifyContent: "center", marginTop: 3 }}>
                <span style={{ fontFamily: "monospace", fontSize: 8, color: `${colorB}99`, whiteSpace: "nowrap" }}>↔ {formatMeasure(animalB.longitud, language)}</span>
              </div>
            )}
          </div>
        )}

        {animalA && lonA && !altA && (
          <div style={{ position: "absolute", bottom: 40, left: humanRight, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <span style={{ fontFamily: "monospace", fontSize: 9, fontWeight: "bold", textTransform: "uppercase", color: colorA, marginBottom: 4 }}>{animalA.nombre}</span>
            <div style={{ width: Math.round(lonA * PX_PER_M), height: 28, background: `${colorA}30`, border: `2px solid ${colorA}`, borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 8 }}>
              <span style={{ fontFamily: "monospace", fontSize: 9, color: colorA, fontWeight: "bold" }}>{formatMeasure(animalA.longitud, language)}</span>
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 8, color: mutedColor, marginTop: 2 }}>{cm.noHeight}</span>
          </div>
        )}
        {animalB && lonB && !altB && (
          <div style={{ position: "absolute", bottom: 40, left: rectARight, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <span style={{ fontFamily: "monospace", fontSize: 9, fontWeight: "bold", textTransform: "uppercase", color: colorB, marginBottom: 4 }}>{animalB.nombre}</span>
            <div style={{ width: Math.round(lonB * PX_PER_M), height: 28, background: `${colorB}30`, border: `2px solid ${colorB}`, borderRadius: 4, display: "flex", alignItems: "center", paddingLeft: 8 }}>
              <span style={{ fontFamily: "monospace", fontSize: 9, color: colorB, fontWeight: "bold" }}>{formatMeasure(animalB.longitud, language)}</span>
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 8, color: mutedColor, marginTop: 2 }}>{cm.noHeight}</span>
          </div>
        )}
      </div>

      {legend.length > 0 && (
        <ul className="absolute top-3 right-3 flex flex-col items-end gap-1 pointer-events-none">
          {legend.map(([animal, , color]) => (
            <li key={animal.id} style={{ fontFamily: "monospace", fontSize: 9, fontWeight: "bold", color, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 9, height: 9, borderRadius: 2, background: `${color}40`, border: `1.5px solid ${color}` }} />
              {animal.nombre} · {formatMeasure(animal.longitud, language)}
            </li>
          ))}
        </ul>
      )}

      <div className="absolute left-0 right-0 h-[2px]" style={{ bottom: 40, background: isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)" }} />
      <div className="absolute bottom-2 right-4 flex items-center gap-4 pointer-events-none">
        <span style={{ fontFamily: "monospace", fontSize: 8, color: mutedColor }}>{cm.scaleLegend}</span>
      </div>
    </div>
  );
}

function StatRow({ label, valA, valB, isLight }) {
  return (
    <div className={`flex items-center gap-3 py-2 border-b last:border-none ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
      <span className={`font-mono text-[10px] uppercase tracking-widest w-24 shrink-0 ${isLight ? "text-stone-400" : "text-[#9a8a74]"}`}>{label}</span>
      <span className={`flex-1 font-mono text-[13px] font-bold ${isLight ? "text-stone-700" : "text-[#f5e6c8]"}`}>{valA || "—"}</span>
      <span className={`w-px h-4 ${isLight ? "bg-stone-200" : "bg-[#2a2520]"}`} />
      <span className={`flex-1 font-mono text-[13px] font-bold text-right ${isLight ? "text-stone-700" : "text-[#f5e6c8]"}`}>{valB || "—"}</span>
    </div>
  );
}

export default function ComparadorPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const cm = tSection("comparador");
  // Con la coma o el punto decimal del idioma, como el resto de medidas (formatMeasure).
  const oneDecimal = (value) => Number(value).toLocaleString(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const dd = tSection("dinoDetail");
  const isLight = theme === "light";

  const initA = allAnimals.find(a => a.nombre.toLowerCase() === (params.get("a") || "").toLowerCase()) || null;
  const initB = allAnimals.find(a => a.nombre.toLowerCase() === (params.get("b") || "").toLowerCase()) || null;
  const [animalA, setAnimalA] = useState(initA);
  const [animalB, setAnimalB] = useState(initB);

  const cfgA = animalA ? getDietConfig(animalA.dieta) : null;
  const cfgB = animalB ? getDietConfig(animalB.dieta) : null;
  const colorA = cfgA?.fill || "#d97706";
  const colorB = cfgB?.fill || "#6b5e4e";

  const metrosA = parseSizeMeters(animalA?.longitud);
  const metrosB = parseSizeMeters(animalB?.longitud);

  const comparMsg = useMemo(() => {
    if (!metrosA || !metrosB || metrosA === metrosB) return null;
    const bigger  = metrosA > metrosB ? animalA : animalB;
    const smaller = metrosA > metrosB ? animalB : animalA;
    const veces = (Math.max(metrosA, metrosB) / Math.min(metrosA, metrosB)).toFixed(1);
    const diff  = Math.abs(metrosA - metrosB).toFixed(1);
    const bigColor   = metrosA > metrosB ? colorA : colorB;
    const smallColor = metrosA > metrosB ? colorB : colorA;
    return { bigger, smaller, veces, diff, bigColor, smallColor };
  }, [metrosA, metrosB, animalA, animalB, colorA, colorB]);

  const periodNames = tSection("periodNames");
  const eraA = animalA && periodNames[animalA.era];
  const eraB = animalB && periodNames[animalB.era];

  const swap = () => { setAnimalA(animalB); setAnimalB(animalA); };

  return (
    <div className={`min-h-screen font-mono transition-colors duration-500 ${isLight ? "bg-[#f5f2ed]" : "bg-[#0c0b0a]"}`}>
      <div className="max-w-5xl mx-auto px-4 py-8 pb-20">

        {/* Back */}
        <button onClick={() => navigate(-1)}
          className={`flex items-center gap-2 text-[11px] uppercase tracking-widest mb-8 transition-colors ${isLight ? "text-stone-400 hover:text-stone-700" : "text-stone-600 hover:text-stone-300"}`}>
          <ArrowLeft size={13} /> {cm.back}
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-6 h-[3px] bg-amber-600" />
            <span className={`text-[10px] uppercase tracking-[0.2em] ${isLight ? "text-stone-400" : "text-[#8f7f6a]"}`}>
              {cm.breadcrumb}
            </span>
          </div>
          <h1 className={`text-4xl sm:text-5xl font-black tracking-tighter uppercase italic leading-none ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>
            {cm.title} <span className="text-amber-600">{cm.titleAccent}</span>?
          </h1>
        </div>

        {/* Selectores */}
        <div className={`rounded-2xl border p-5 mb-6 ${isLight ? "border-stone-200 bg-white" : "border-[#2a2520] bg-[#0f0e0c]"}`}>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-4 items-end">
            <AnimalPicker value={animalA} onChange={setAnimalA} exclude={animalB}
              isLight={isLight} accentHex={colorA} label={cm.speciesA} cm={cm} />
            <button onClick={swap} aria-label={tSection("a11y").swap} title={tSection("a11y").swap}
              className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-all hover:scale-110 mx-auto
                ${isLight ? "border-stone-200 text-stone-400 hover:border-amber-400 hover:text-amber-600"
                          : "border-[#2a2520] text-[#8f7f6a] hover:border-amber-600/40 hover:text-amber-500"}`}>
              <RefreshCw size={14} />
            </button>
            <AnimalPicker value={animalB} onChange={setAnimalB} exclude={animalA}
              isLight={isLight} accentHex={colorB} label={cm.speciesB} cm={cm} />
          </div>
        </div>

        {/* Visualizador */}
        {(animalA || animalB) ? (
          <div className={`rounded-2xl border overflow-hidden mb-6 ${isLight ? "border-stone-200 bg-white" : "border-[#2a2520] bg-[#0f0e0c]"}`}>
            <div className={`px-5 py-3 border-b flex items-center gap-2 ${isLight ? "border-stone-100 bg-stone-50" : "border-[#1a1816] bg-[#0c0b0a]"}`}>
              <Scale size={12} className="text-amber-600" />
              <span className={`font-mono text-[9px] uppercase tracking-[0.2em] ${isLight ? "text-stone-400" : "text-[#8f7f6a]"}`}>
                {cm.scaleCaption}
              </span>
            </div>

            <div className="p-4">
              <ScaleVisualizer animalA={animalA} animalB={animalB} colorA={colorA} colorB={colorB} isLight={isLight} cm={cm} />
            </div>

            {comparMsg && (
              <div className={`px-6 py-4 border-t text-center ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
                <p className={`font-mono text-[12px] leading-relaxed ${isLight ? "text-stone-600" : "text-[#a09080]"}`}>
                  <span className="font-bold" style={{ color: comparMsg.bigColor }}>{comparMsg.bigger.nombre}</span>
                  {" "}{cm.was}{" "}
                  <span className="font-black text-amber-600">{oneDecimal(comparMsg.veces)}×</span>
                  {" "}{cm.biggerThan}{" "}
                  <span className="font-bold" style={{ color: comparMsg.smallColor }}>{comparMsg.smaller.nombre}</span>
                  {" "}{cm.diffOf}{" "}
                  <span className="font-black text-amber-600">{oneDecimal(comparMsg.diff)} m</span>
                </p>
              </div>
            )}

            {animalA && animalB && (
              <div className={`px-6 py-4 border-t ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-bold text-[10px] uppercase tracking-widest flex-1 font-mono" style={{ color: colorA }}>{animalA.nombre}</span>
                  <span className={`font-mono text-[9px] uppercase tracking-widest ${isLight ? "text-stone-300" : "text-[#3a3028]"}`}>vs</span>
                  <span className="font-bold text-[10px] uppercase tracking-widest flex-1 text-right font-mono" style={{ color: colorB }}>{animalB.nombre}</span>
                </div>
                <StatRow label={dd.length} valA={formatMeasure(animalA.longitud, language)} valB={formatMeasure(animalB.longitud, language)} isLight={isLight} />
                <StatRow label={dd.height}   valA={formatMeasure(animalA.altura, language)}   valB={formatMeasure(animalB.altura, language)}   isLight={isLight} />
                <StatRow label={dd.diet}    valA={getDietLabel(animalA.dieta, language)} valB={getDietLabel(animalB.dieta, language)} isLight={isLight} />
                <StatRow label={dd.era}      valA={eraA}             valB={eraB}             isLight={isLight} />
              </div>
            )}
          </div>
        ) : (
          <div className={`rounded-2xl border-2 border-dashed flex flex-col items-center justify-center py-16 gap-4 ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
            <span className="text-5xl">⚖️</span>
            <div className="text-center">
              <p className={`font-mono text-[12px] uppercase tracking-[0.2em] font-black mb-1 ${isLight ? "text-stone-400" : "text-stone-600"}`}>
                {cm.emptyTitle}
              </p>
              <p className={`font-mono text-[10px] uppercase tracking-widest ${isLight ? "text-stone-300" : "text-stone-700"}`}>
                {cm.emptySub}
              </p>
            </div>
          </div>
        )}

        {(animalA || animalB) && (
          <div className="flex gap-3 flex-wrap">
            {animalA && (
              <Link to={`/animal/${encodeURIComponent(animalA.nombre.toLowerCase())}`}
                style={{ borderColor: `${colorA}40`, color: colorA }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border font-mono text-[10px] uppercase tracking-widest hover:opacity-80 transition-all min-w-[200px]">
                {cm.viewRecord} → {animalA.nombre}
              </Link>
            )}
            {animalB && (
              <Link to={`/animal/${encodeURIComponent(animalB.nombre.toLowerCase())}`}
                style={{ borderColor: `${colorB}40`, color: colorB }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border font-mono text-[10px] uppercase tracking-widest hover:opacity-80 transition-all min-w-[200px]">
                {cm.viewRecord} → {animalB.nombre}
              </Link>
            )}
          </div>
        )}

      </div>
    </div>
  );
}