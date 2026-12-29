// src/hooks/useTimeZoom.js
// Zoom y desplazamiento del eje del tiempo de una gráfica SVG (curva de la biodiversidad y clima, v0.13).
// La gráfica se dibuja al ancho real de su contenedor (1 unidad del SVG = 1 píxel, así los textos se leen
// igual en el móvil) y el tramo visible, `view = [hi, lo]` en millones de años, se cambia con:
//   - la rueda del ratón (amplía o reduce alrededor del puntero),
//   - pellizcando con dos dedos,
//   - arrastrando con el ratón o un dedo (mueve el tramo),
//   - los botones de la gráfica (zoomIn, zoomOut, reset) y showRange(hi, lo).
// Tras un arrastre, el clic que lo acompaña se anula, para no abrir una ficha sin querer.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export function useTimeZoom({ maxMa, minSpan = 1, margin }) {
  const [svg, setSvg] = useState(null); // ref de función: el elemento como estado
  const [width, setWidth] = useState(1000);
  const [view, setView] = useState([maxMa, 0]);
  const viewRef = useRef(view);
  useEffect(() => { viewRef.current = view; }, [view]);
  const gesture = useRef({ pointers: new Map(), moved: 0, pinch: null });

  useLayoutEffect(() => {
    const box = svg?.parentElement;
    if (!box) return undefined;
    const measure = () => setWidth(Math.max(300, Math.round(box.clientWidth)));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [svg]);

  const plotW = width - margin.left - margin.right;
  const x = useCallback((ma) => margin.left + ((view[0] - ma) / (view[0] - view[1])) * plotW, [view, plotW, margin.left]);
  const maAtPx = useCallback((px, v = viewRef.current) => v[0] - ((px - margin.left) / plotW) * (v[0] - v[1]), [plotW, margin.left]);

  const clamp = useCallback(([hi, lo]) => {
    const span = Math.min(Math.max(hi - lo, minSpan), maxMa);
    let h = hi;
    let l = h - span;
    if (h > maxMa) { h = maxMa; l = h - span; }
    if (l < 0) { l = 0; h = span; }
    return [h, l];
  }, [maxMa, minSpan]);

  const zoomAround = useCallback((ma, factor) => {
    setView(([hi, lo]) => clamp([ma + (hi - ma) * factor, ma - (ma - lo) * factor]));
  }, [clamp]);

  const pxOf = useCallback((clientX) => clientX - (svg?.getBoundingClientRect().left ?? 0), [svg]);

  // La rueda tiene que poder cancelar el desplazamiento de la página: escucha no pasiva.
  useEffect(() => {
    if (!svg) return undefined;
    const onWheel = (e) => {
      e.preventDefault();
      zoomAround(maAtPx(pxOf(e.clientX)), e.deltaY > 0 ? 1.25 : 0.8);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [svg, zoomAround, maAtPx, pxOf]);

  const onPointerDown = (e) => {
    const g = gesture.current;
    g.pointers.set(e.pointerId, e.clientX);
    if (g.pointers.size === 1) g.moved = 0;
    if (g.pointers.size === 2) {
      const [a, b] = [...g.pointers.values()];
      g.pinch = { dist: Math.abs(a - b) || 1 };
    }
  };
  const onPointerMove = (e) => {
    const g = gesture.current;
    const prev = g.pointers.get(e.pointerId);
    if (prev === undefined) return;
    g.pointers.set(e.pointerId, e.clientX);
    if (g.pointers.size >= 2 && g.pinch) {
      const [a, b] = [...g.pointers.values()];
      const dist = Math.abs(a - b) || 1;
      zoomAround(maAtPx(pxOf((a + b) / 2)), g.pinch.dist / dist);
      g.pinch.dist = dist;
      g.moved += 10;
      return;
    }
    const dx = e.clientX - prev;
    g.moved += Math.abs(dx);
    if (g.moved < 5) return;
    const [hi, lo] = viewRef.current;
    const dMa = (dx / plotW) * (hi - lo);
    setView(clamp([hi + dMa, lo + dMa]));
  };
  const onPointerEnd = (e) => {
    const g = gesture.current;
    g.pointers.delete(e.pointerId);
    if (g.pointers.size < 2) g.pinch = null;
  };
  const onClickCapture = (e) => {
    if (gesture.current.moved >= 5) {
      e.preventDefault();
      e.stopPropagation();
      gesture.current.moved = 0;
    }
  };

  const span = view[0] - view[1];
  const mid = (view[0] + view[1]) / 2;
  return {
    bindSvg: setSvg,
    width,
    view,
    x,
    maAtPx,
    zoomed: span < maxMa - 0.001,
    dragged: () => gesture.current.moved >= 5,
    zoomIn: () => zoomAround(mid, 0.6),
    zoomOut: () => zoomAround(mid, 1 / 0.6),
    reset: () => setView([maxMa, 0]),
    showRange: (hi, lo) => {
      const pad = (hi - lo) * 0.08;
      setView(clamp([hi + pad, Math.max(0, lo - pad)]));
    },
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: onPointerEnd,
      onPointerCancel: onPointerEnd,
      onPointerLeave: onPointerEnd,
      onClickCapture,
    },
  };
}

// Marcas del eje del tiempo para el tramo visible: pasos redondos (1, 2, 5 × 10ⁿ).
export function timeTicks([hi, lo], count) {
  const raw = (hi - lo) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toPrecision(10)));
  return out;
}

// Una fecha del eje: millones de años (Ma), miles de años (ka) o «hoy».
export function formatTime(ma, language, today) {
  if (ma <= 0) return today;
  if (ma >= 1) return `${Number(ma.toPrecision(3)).toLocaleString(language)} Ma`;
  return `${Math.round(ma * 1000).toLocaleString(language)} ka`;
}
