// src/pages/ClimatePage.jsx
// «Clima de cada período» (v0.13): la temperatura media global y el CO₂ atmosférico de los últimos
// 487 millones de años según la reconstrucción PhanDA (Judd et al. 2024, data/climate.js) y el nivel del mar
// de van der Meer et al. (2022), con la mediana,
// la franja de una desviación típica, los períodos marcados y una línea de referencia en el Holoceno.
// Al pasar por la gráfica (o tocarla) se lee la etapa; al elegir un período, su resumen.
import React, { useMemo, useState } from "react";
import { Thermometer } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { ERAS } from "../data/timelineData";
import { BIG_FIVE } from "../data/cladeTimes";
import { CLIMATE, CLIMATE_SOURCE, SEA_LEVEL, SEA_LEVEL_SOURCE } from "../data/climate";
import { useTimeZoom, timeTicks, formatTime } from "../hooks/useTimeZoom";
import ZoomControls from "../components/ZoomControls";

const M = { left: 66, right: 12 };
const PANEL = 190; // alto de cada gráfica
const GAP = 34;
const T_TOP = 16;
const C_TOP = T_TOP + PANEL + GAP;
const S_TOP = C_TOP + PANEL + GAP;
const BAND_Y = S_TOP + PANEL + 6;
const BAND = 16;
const H = BAND_Y + BAND + 30;
const MAX_MA = 490;
const T_RANGE = [8, 40];
const T_TICKS = [10, 15, 20, 25, 30, 35, 40];
const C_RANGE = [150, 6000];
const C_TICKS = [200, 500, 1000, 2000, 5000];
const S_RANGE = [-30, 250];
const S_TICKS = [0, 50, 100, 150, 200, 250];

const yT = (v) => T_TOP + PANEL - ((v - T_RANGE[0]) / (T_RANGE[1] - T_RANGE[0])) * PANEL;
const yS = (v) => S_TOP + PANEL - ((v - S_RANGE[0]) / (S_RANGE[1] - S_RANGE[0])) * PANEL;
const yC = (v) => C_TOP + PANEL - ((Math.log(v) - Math.log(C_RANGE[0])) / (Math.log(C_RANGE[1]) - Math.log(C_RANGE[0]))) * PANEL;

// Escalones por etapa: la mediana como línea y el intervalo del 16 al 84 % como franja.
const stepLine = (x, idx, y) => CLIMATE.map((s, i) => `${i ? "L" : "M"}${x(s[1]).toFixed(1)},${y(s[idx]).toFixed(1)} L${x(s[2]).toFixed(1)},${y(s[idx]).toFixed(1)}`).join(" ");
const stepBand = (x, lo, hi, y) => {
  const top = CLIMATE.map((s, i) => `${i ? "L" : "M"}${x(s[1]).toFixed(1)},${y(s[hi]).toFixed(1)} L${x(s[2]).toFixed(1)},${y(s[hi]).toFixed(1)}`).join(" ");
  const bottom = [...CLIMATE].reverse().map((s) => `L${x(s[2]).toFixed(1)},${y(s[lo]).toFixed(1)} L${x(s[1]).toFixed(1)},${y(s[lo]).toFixed(1)}`).join(" ");
  return `${top} ${bottom} Z`;
};
const HOLOCENE = CLIMATE.at(-1);
// Nivel del mar (van der Meer et al. 2022): una línea por millón de años y su franja entre el mínimo y el máximo.
const seaLine = (x) => SEA_LEVEL.map(([ma, v], i) => `${i ? "L" : "M"}${x(ma).toFixed(1)},${yS(v).toFixed(1)}`).join(" ");
const seaBand = (x) => `${SEA_LEVEL.map(([ma, , , hi], i) => `${i ? "L" : "M"}${x(ma).toFixed(1)},${yS(hi).toFixed(1)}`).join(" ")} ${
  [...SEA_LEVEL].reverse().map(([ma, , lo]) => `L${x(ma).toFixed(1)},${yS(lo).toFixed(1)}`).join(" ")} Z`;
const seaAt = (ma) => SEA_LEVEL[Math.max(0, Math.min(SEA_LEVEL.length - 1, SEA_LEVEL.length - 1 - Math.round(ma)))][1];
const seaRange = (hi, lo) => {
  const vals = SEA_LEVEL.filter(([ma]) => ma <= hi && ma >= lo).map((p) => p[1]);
  return vals.length ? [Math.min(...vals), Math.max(...vals)] : null;
};

const PERIODS = ERAS.flatMap((e) => e.periodos).filter((p) => p.fin < MAX_MA);
const stageAt = (ma) => CLIMATE.find((s) => ma <= s[1] && ma >= s[2]) ?? null;
const stagesOf = (p) => CLIMATE.filter((s) => (s[1] + s[2]) / 2 <= p.inicio && (s[1] + s[2]) / 2 >= p.fin);

export default function ClimatePage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const t = tSection("climate");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const [stage, setStage] = useState(null);
  const [period, setPeriod] = useState(null);
  const zoom = useTimeZoom({ maxMa: MAX_MA, minSpan: 0.5, margin: M });
  const { x, width: W, bindSvg, handlers, maAtPx } = zoom;
  const xTicks = timeTicks(zoom.view, Math.max(3, Math.floor(W / 130)));

  const summaries = useMemo(() => Object.fromEntries(PERIODS.map((p) => {
    const st = stagesOf(p);
    if (!st.length) return [p.id, null];
    const temps = st.map((s) => s[4]);
    const co2 = st.map((s) => s[7]);
    const sea = seaRange(p.inicio, p.fin);
    return [p.id, { tmin: Math.min(...temps), tmax: Math.max(...temps), cmin: Math.min(...co2), cmax: Math.max(...co2), smin: sea?.[0], smax: sea?.[1] }];
  })), []);

  const n0 = (v) => Math.round(v).toLocaleString(language);
  const n1 = (v) => v.toLocaleString(language, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const when = (s) => {
    const mid = (s[1] + s[2]) / 2;
    return mid >= 1 ? t.agoMa.replace("{n}", (mid >= 10 ? Math.round(mid) : Math.round(mid * 10) / 10).toLocaleString(language))
      : t.agoYears.replace("{n}", (Math.round(mid * 1e6 / 1000) * 1000).toLocaleString(language));
  };

  // Leer la etapa bajo el puntero (sin cambiar de período mientras se arrastra para moverse).
  const pick = (ev) => {
    if (zoom.dragged()) return;
    const px = ev.clientX - ev.currentTarget.getBoundingClientRect().left;
    const found = stageAt(Math.max(0, Math.min(MAX_MA, maAtPx(px))));
    if (found) { setStage(found); setPeriod(null); }
  };

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const panel = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";
  const grid = isLight ? "#e7e5e4" : "rgba(255,255,255,0.06)";
  const axisText = isLight ? "#78716c" : "#a8a29e";
  const ref = isLight ? "#57534e" : "#d6d3d1";
  const chosenPeriod = PERIODS.find((p) => p.id === period);
  const summary = chosenPeriod && summaries[chosenPeriod.id];

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1100px] mx-auto flex flex-col gap-5">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Thermometer size={13} /> {t.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{t.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{t.intro}</p>
        </header>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t.periods}>
          {PERIODS.filter((p) => summaries[p.id]).map((p) => (
            <button key={p.id} type="button" aria-pressed={period === p.id}
              onClick={() => {
                const next = period === p.id ? null : p.id;
                setPeriod(next);
                setStage(null);
                // Elegir un período lo amplía en la gráfica; volver a pulsarlo vuelve a verlo todo.
                if (next) zoom.showRange(Math.min(p.inicio, MAX_MA), p.fin); else zoom.reset();
              }}
              className={`px-3 py-1.5 rounded-lg border text-[11px] uppercase tracking-wide transition-colors ${period === p.id ? "border-amber-500/60 bg-amber-500/10 text-amber-500" : panel}`}>
              <span className="inline-block w-2 h-2 rounded-full mr-1.5 align-middle" style={{ background: p.acento }} />
              {periodNames[p.nombre] ?? p.nombre}
            </button>
          ))}
        </div>

        <section className={`rounded-2xl border p-3 sm:p-4 ${panel}`}>
          <ZoomControls zoom={zoom} isLight={isLight}
            range={`${formatTime(zoom.view[0], language, t.today)} – ${formatTime(zoom.view[1], language, t.today)}`} />
          <div>
            <svg ref={bindSvg} width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.chartLabel}
              className="block max-w-full select-none cursor-grab active:cursor-grabbing" style={{ touchAction: "pan-y" }}
              {...handlers}
              onPointerMove={(ev) => { handlers.onPointerMove(ev); pick(ev); }}
              onPointerDown={(ev) => { handlers.onPointerDown(ev); pick(ev); }}>
              <defs>
                <clipPath id="climate-plot"><rect x={M.left} y={0} width={W - M.left - M.right} height={H} /></clipPath>
              </defs>
              {/* Escalas (fuera del recorte) */}
              {T_TICKS.map((v) => (
                <g key={v}>
                  <line x1={M.left} x2={W - M.right} y1={yT(v)} y2={yT(v)} stroke={grid} />
                  <text x={M.left - 6} y={yT(v) + 4} textAnchor="end" fontSize="12" fill={axisText}>{v} °C</text>
                </g>
              ))}
              {C_TICKS.map((v) => (
                <g key={v}>
                  <line x1={M.left} x2={W - M.right} y1={yC(v)} y2={yC(v)} stroke={grid} />
                  <text x={M.left - 6} y={yC(v) + 4} textAnchor="end" fontSize="12" fill={axisText}>{n0(v)}</text>
                </g>
              ))}
              {S_TICKS.map((v) => (
                <g key={`s${v}`}>
                  <line x1={M.left} x2={W - M.right} y1={yS(v)} y2={yS(v)} stroke={grid} />
                  <text x={M.left - 6} y={yS(v) + 4} textAnchor="end" fontSize="12" fill={axisText}>{v} m</text>
                </g>
              ))}
              <g clipPath="url(#climate-plot)">
              {/* Períodos: líneas de separación y la franja de abajo */}
              {PERIODS.map((p) => {
                const left = x(Math.min(p.inicio, MAX_MA));
                const width = Math.max(x(p.fin) - left, 1);
                const active = period === p.id;
                return (
                  <g key={p.id}>
                    {active && <rect x={left} y={T_TOP} width={width} height={BAND_Y - T_TOP} fill={p.acento} fillOpacity="0.12" />}
                    <line x1={left} x2={left} y1={T_TOP} y2={BAND_Y} stroke={grid} />
                    <rect x={left} y={BAND_Y} width={width} height={BAND} fill={p.acento} fillOpacity={active ? 0.95 : 0.55}>
                      <title>{periodNames[p.nombre] ?? p.nombre}</title>
                    </rect>
                    {Math.min(left + width, W - M.right) - Math.max(left, M.left) > 78 && (
                      <text x={(Math.max(left, M.left) + Math.min(left + width, W - M.right)) / 2} y={BAND_Y + BAND - 4} textAnchor="middle" fontSize="10" fill="#0c0a09" fontWeight="700">
                        {periodNames[p.nombre] ?? p.nombre}
                      </text>
                    )}
                  </g>
                );
              })}
              {BIG_FIVE.map((e) => (
                <line key={e.key} x1={x(e.ma)} x2={x(e.ma)} y1={T_TOP} y2={BAND_Y} stroke="#ef4444" strokeOpacity="0.35" strokeDasharray="4 3" />
              ))}

              {/* Temperatura */}
              <path d={stepBand(x, 3, 5, yT)} fill="#ef4444" fillOpacity="0.18" />
              <path d={stepLine(x, 4, yT)} fill="none" stroke="#ef4444" strokeWidth="2" strokeLinejoin="round" />
              <line x1={M.left} x2={W - M.right} y1={yT(HOLOCENE[4])} y2={yT(HOLOCENE[4])} stroke={ref} strokeOpacity="0.6" strokeDasharray="2 4" />

              {/* CO₂ (escala logarítmica) */}
              <path d={stepBand(x, 6, 8, yC)} fill="#38bdf8" fillOpacity="0.18" />
              <path d={stepLine(x, 7, yC)} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
              <line x1={M.left} x2={W - M.right} y1={yC(HOLOCENE[7])} y2={yC(HOLOCENE[7])} stroke={ref} strokeOpacity="0.6" strokeDasharray="2 4" />

              {/* Nivel del mar */}
              <path d={seaBand(x)} fill="#14b8a6" fillOpacity="0.18" />
              <path d={seaLine(x)} fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinejoin="round" />
              <line x1={M.left} x2={W - M.right} y1={yS(0)} y2={yS(0)} stroke={ref} strokeOpacity="0.6" strokeDasharray="2 4" />

              {stage && (
                <g pointerEvents="none">
                  <rect x={x(stage[1])} y={T_TOP} width={Math.max(x(stage[2]) - x(stage[1]), 2)} height={BAND_Y - T_TOP} fill={ref} fillOpacity="0.12" />
                  <circle cx={(x(stage[1]) + x(stage[2])) / 2} cy={yT(stage[4])} r="4.5" fill="#ef4444" />
                  <circle cx={(x(stage[1]) + x(stage[2])) / 2} cy={yC(stage[7])} r="4.5" fill="#38bdf8" />
                  <circle cx={(x(stage[1]) + x(stage[2])) / 2} cy={yS(seaAt((stage[1] + stage[2]) / 2))} r="4.5" fill="#14b8a6" />
                </g>
              )}

              </g>
              <text x={M.left + 4} y={T_TOP + 12} fontSize="12" fontWeight="700" fill="#ef4444">{t.temperature}</text>
              <text x={M.left + 4} y={C_TOP + 12} fontSize="12" fontWeight="700" fill="#38bdf8">{t.co2}</text>
              <text x={M.left + 4} y={S_TOP + 12} fontSize="12" fontWeight="700" fill="#14b8a6">{t.seaLevel}</text>
              {xTicks.map((v) => (
                <text key={v} x={x(v)} y={H - 8} fontSize="12" fill={axisText}
                  textAnchor={x(v) > W - M.right - 30 ? "end" : x(v) < M.left + 30 ? "start" : "middle"}>
                  {formatTime(v, language, t.today)}
                </text>
              ))}
            </svg>
          </div>

          <p className={`mt-2 text-[12px] leading-relaxed min-h-[2.5rem] ${muted}`} aria-live="polite">
            {stage ? (
              <>
                <span className={`font-black ${isLight ? "text-stone-800" : "text-stone-100"}`}>{stage[0]}</span> · {when(stage)}:{" "}
                {t.readout.replace("{t}", n1(stage[4])).replace("{tlo}", n1(stage[3])).replace("{thi}", n1(stage[5]))
                  .replace("{c}", n0(stage[7])).replace("{clo}", n0(stage[6])).replace("{chi}", n0(stage[8]))}{" "}
                {(() => {
                  const sl = seaAt((stage[1] + stage[2]) / 2);
                  return (sl < 0 ? t.seaReadoutBelow : t.seaReadout).replace("{s}", n0(Math.abs(sl)));
                })()}
              </>
            ) : summary ? (
              <>
                <span className="font-black" style={{ color: chosenPeriod.acento }}>{periodNames[chosenPeriod.nombre] ?? chosenPeriod.nombre}</span>:{" "}
                {t.periodSummary.replace("{tmin}", n1(summary.tmin)).replace("{tmax}", n1(summary.tmax))
                  .replace("{cmin}", n0(summary.cmin)).replace("{cmax}", n0(summary.cmax))}
                {summary.smin !== undefined && <> {t.seaSummary.replace("{smin}", n0(summary.smin)).replace("{smax}", n0(summary.smax))}</>}
              </>
            ) : t.hint}
          </p>
        </section>

        <div className={`text-[12px] leading-relaxed flex flex-col gap-2 max-w-3xl ${muted}`}>
          <p>{t.reference.replace("{t}", n1(HOLOCENE[4])).replace("{c}", n0(HOLOCENE[7]))}</p>
          <p>{t.note}</p>
          <p>
            {t.source.replace("{date}", new Date(CLIMATE_SOURCE.downloaded).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }))}{" "}
            <a href={CLIMATE_SOURCE.doi} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{t.article}</a>
            {" · "}
            <a href={CLIMATE_SOURCE.data} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{t.data}</a>
          </p>
          <p>
            {t.seaSource.replace("{date}", new Date(SEA_LEVEL_SOURCE.downloaded).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }))}{" "}
            <a href={SEA_LEVEL_SOURCE.doi} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{t.article}</a>
            {" · "}
            <a href={SEA_LEVEL_SOURCE.data} target="_blank" rel="noreferrer" className="text-amber-500 hover:underline">{t.data}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
