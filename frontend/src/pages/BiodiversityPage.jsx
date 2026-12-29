// src/pages/BiodiversityPage.jsx
// «Curva de la biodiversidad» (v0.13): cuántos géneros de animales había en cada etapa de los últimos
// 540 millones de años (Paleobiology Database, data/biodiversity.js), con las cinco grandes extinciones
// marcadas y cada ficha como un punto sobre la curva en el momento en que aparece (data/lifespans.js).
// Las fichas del Ediacárico quedan antes de la curva, sobre la línea de base: la base no da cifras para él.
import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TrendingUp } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { ERAS } from "../data/timelineData";
import { lifespan } from "../data/lifespans";
import { BIG_FIVE } from "../data/cladeTimes";
import { BIODIVERSITY_SOURCE, STAGES } from "../data/biodiversity";
import { animalPath } from "../data/randomAnimal";
import { useTimeZoom, timeTicks, formatTime } from "../hooks/useTimeZoom";
import ZoomControls from "../components/ZoomControls";

const M = { left: 66, right: 12, top: 18, bottom: 54 };
const MAX_MA = 580;
const MAX_GENERA = Math.ceil(Math.max(...STAGES.map((s) => s[3])) / 1000) * 1000;
const Y_TICKS = Array.from({ length: MAX_GENERA / 1000 + 1 }, (_, i) => i * 1000);
const BAND = 16; // alto de la franja de períodos
const CURVE_START = STAGES[0][1];

// Géneros de la etapa que contiene ese momento; 0 antes de la curva.
function generaAt(ma) {
  const stage = STAGES.find(([, from, to]) => ma <= from && ma > to) ?? (ma <= STAGES.at(-1)[2] ? STAGES.at(-1) : null);
  return stage ? stage[3] : 0;
}

const PERIODS = ERAS.flatMap((e) => e.periodos);
const ERA_OF = Object.fromEntries(ERAS.flatMap((e) => e.periodos.map((p) => [p.nombre, e.era])));
const ERA_COLORS = { Precámbrico: "#9b7bd6", Paleozoico: "#6aafc5", Mesozoico: "#6abf6a", Cenozoico: "#cf9a5a" };

// La caída de cada extinción: la etapa que termina con ella frente a la que empieza.
function dropAt(ma) {
  const before = STAGES.reduce((best, s) => (Math.abs(s[2] - ma) < Math.abs(best[2] - ma) ? s : best));
  const after = STAGES[STAGES.indexOf(before) + 1];
  if (!after) return null;
  return { before: before[3], after: after[3], pct: Math.round(((after[3] - before[3]) / before[3]) * 100) };
}

const fmtMa = (ma, language) => (ma >= 10 ? Math.round(ma) : Math.round(ma * 10) / 10).toLocaleString(language);

export default function BiodiversityPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("biodiversity");
  const tt = tSection("timeTree");
  const periodNames = tSection("periodNames");
  const navigate = useNavigate();
  const isLight = theme === "light";
  const [event, setEvent] = useState("permian");
  const [focus, setFocus] = useState(null);
  const zoom = useTimeZoom({ maxMa: MAX_MA, minSpan: 2, margin: M });
  const { x, width: W, bindSvg, handlers } = zoom;
  const H = Math.round(Math.max(300, Math.min(400, W * 0.42)));
  const y = (v) => H - M.bottom - (v / MAX_GENERA) * (H - M.top - M.bottom);

  // Escalón por etapa: cada etapa es un tramo horizontal, unido con el siguiente por un tramo vertical.
  const curvePath = STAGES.map(([, from, to, v], i) => `${i ? "L" : "M"}${x(from).toFixed(1)},${y(v).toFixed(1)} L${x(to).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const areaPath = `${curvePath} L${x(STAGES.at(-1)[2]).toFixed(1)},${y(0)} L${x(CURVE_START).toFixed(1)},${y(0)} Z`;

  const points = useMemo(() => allAnimals.map((animal) => {
    const span = lifespan(animal);
    if (!span) return null;
    return { animal, from: span.from, at: Math.min(span.from, MAX_MA), genera: generaAt(Math.min(span.from, MAX_MA)), color: ERA_COLORS[ERA_OF[animal.era]] ?? "#cf9a5a" };
  }).filter(Boolean), []);
  const xTicks = timeTicks(zoom.view, Math.max(3, Math.floor(W / 130)));

  const chosen = BIG_FIVE.find((e) => e.key === event);
  const drop = chosen ? dropAt(chosen.ma) : null;
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const grid = isLight ? "#e7e5e4" : "rgba(255,255,255,0.06)";
  const axisText = isLight ? "#78716c" : "#a8a29e";
  const curve = isLight ? "#57534e" : "#d6d3d1"; // neutra, para que destaquen los puntos de color de las fichas
  const n = (v) => v.toLocaleString(language);
  const focusGenera = focus ? generaAt(focus.from) : 0;

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><TrendingUp size={13} /> {t.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{t.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{t.intro}</p>
        </header>

        <div className="flex flex-wrap gap-2" role="group" aria-label={tt.extinctions}>
          {BIG_FIVE.map((e) => (
            <button key={e.key} type="button" aria-pressed={event === e.key} onClick={() => setEvent(event === e.key ? null : e.key)}
              className={`px-3 py-1.5 rounded-lg border text-[11px] uppercase tracking-wide transition-colors ${event === e.key ? "border-red-500/60 bg-red-500/10 text-red-400" : panel}`}>
              ☄️ {tt[`ev_${e.key}`]} · {e.ma} Ma
            </button>
          ))}
        </div>

        {drop && (
          <p className={`rounded-2xl border px-4 py-3 text-[13px] leading-relaxed ${panel}`} aria-live="polite">
            {t.drop.replace("{a}", n(drop.before)).replace("{b}", n(drop.after)).replace("{pct}", n(drop.pct))}
            {chosen.dossier && <> <Link to={`/extincion/${chosen.dossier}`} className="text-amber-500 hover:underline text-[12px]">{tt.dossier} →</Link></>}
          </p>
        )}

        <section className={`rounded-2xl border p-3 sm:p-4 ${panel}`}>
          <ZoomControls zoom={zoom} isLight={isLight}
            range={`${formatTime(zoom.view[0], language, t.today)} – ${formatTime(zoom.view[1], language, t.today)}`} />
          <div>
          <svg ref={bindSvg} width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.chartLabel}
            className="block max-w-full select-none cursor-grab active:cursor-grabbing" style={{ touchAction: "pan-y" }} {...handlers}>
            <defs>
              <clipPath id="bio-plot"><rect x={M.left} y={0} width={W - M.left - M.right} height={H} /></clipPath>
            </defs>
            {Y_TICKS.map((v) => (
              <g key={v}>
                <line x1={M.left} x2={W - M.right} y1={y(v)} y2={y(v)} stroke={grid} />
                <text x={M.left - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill={axisText}>{n(v)}</text>
              </g>
            ))}
            <text x={12} y={y(MAX_GENERA / 2)} transform={`rotate(-90 12 ${y(MAX_GENERA / 2)})`} textAnchor="middle" fontSize="12" fill={axisText}>{t.genera}</text>

            <g clipPath="url(#bio-plot)">
            <path d={areaPath} fill={curve} fillOpacity={isLight ? 0.12 : 0.1} />
            <path d={curvePath} fill="none" stroke={curve} strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" />

            {BIG_FIVE.map((e) => (
              <line key={e.key} x1={x(e.ma)} x2={x(e.ma)} y1={M.top} y2={y(0)} stroke="#ef4444"
                strokeOpacity={event === e.key ? 0.9 : 0.3} strokeWidth={event === e.key ? 2 : 1.5} strokeDasharray="4 3" />
            ))}

            {points.map((p) => (
              <a key={p.animal.id} href={animalPath(p.animal)} aria-label={p.animal.nombre}
                onClick={(ev) => {
                  ev.preventDefault();
                  // En pantallas táctiles no hay «pasar por encima»: el primer toque dice qué ficha es y el segundo la abre.
                  if (focus !== p) setFocus(p); else navigate(animalPath(p.animal));
                }}
                onMouseEnter={() => setFocus(p)} onFocus={() => setFocus(p)}>
                <circle cx={x(p.at)} cy={y(p.genera)} r="9" fill="transparent" />
                <circle cx={x(p.at)} cy={y(p.genera)} r={focus === p ? 6.5 : 4.5} fill={p.color}
                  stroke={isLight ? "#fff" : "#141210"} strokeWidth="1" />
              </a>
            ))}

            {/* Franja de períodos y escala */}
            {PERIODS.filter((p) => p.inicio > 0.02).map((p) => {
              const left = x(Math.min(p.inicio, MAX_MA));
              const right = x(p.fin);
              // La etiqueta va en el centro de la parte visible del período.
              const visL = Math.max(left, M.left);
              const visR = Math.min(right, W - M.right);
              return (
                <g key={p.id}>
                  <rect x={left} y={y(0) + 4} width={Math.max(right - left, 1)} height={BAND} fill={p.acento} fillOpacity="0.55">
                    <title>{periodNames[p.nombre] ?? p.nombre}</title>
                  </rect>
                  {visR - visL > 78 && (
                    <text x={(visL + visR) / 2} y={y(0) + 4 + BAND - 4} textAnchor="middle" fontSize="10" fill="#0c0a09" fontWeight="700">
                      {periodNames[p.nombre] ?? p.nombre}
                    </text>
                  )}
                </g>
              );
            })}
            </g>
            {xTicks.map((v) => (
              <text key={v} x={x(v)} y={H - 12} fontSize="12" fill={axisText}
                textAnchor={x(v) > W - M.right - 30 ? "end" : x(v) < M.left + 30 ? "start" : "middle"}>
                {formatTime(v, language, t.today)}
              </text>
            ))}
          </svg>
          </div>

          <p className={`mt-2 text-[12px] leading-relaxed min-h-[2.5rem] ${muted}`} aria-live="polite">
            {focus ? (
              <>
                <Link to={animalPath(focus.animal)} className="font-black uppercase hover:underline" style={{ color: focus.color }}>{focus.animal.nombre}</Link>{" "}
                {(focus.from > CURVE_START ? t.pointBefore : t.point)
                  .replace("{ma}", fmtMa(focus.from, language)).replace("{n}", n(focusGenera))}
              </>
            ) : t.hint}
          </p>
        </section>

        <div className={`text-[12px] leading-relaxed flex flex-col gap-2 max-w-3xl ${muted}`}>
          <p>{t.note}</p>
          <p>
            {t.source.replace("{date}", new Date(BIODIVERSITY_SOURCE.downloaded).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }))}{" "}
            <a href={BIODIVERSITY_SOURCE.url} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{t.sourceLink}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
