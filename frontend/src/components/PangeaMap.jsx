// src/components/PangeaMap.jsx
// El mapa de «Pangea en movimiento» con Leaflet. No usa teselas: dibuja las costas reconstruidas de cada
// momento (public/pangea/<ma>.json) sobre un océano liso, en proyección equirrectangular (CRS EPSG:4326),
// que llega a los polos sin estirarlos como Mercator. Al dibujarse en el plano, los trozos de costa que
// GPlates corta por la línea de 180° o que tocan el polo se rellenan bien (con d3, en la esfera, uno se
// invertía). Cada costa lleva un borde del mismo color que la tierra, para que no se vean las juntas entre
// las placas. Zoom y arrastre libres (rueda, pellizco, doble clic y los botones de Leaflet), hasta ×16; al
// ampliar avisa con onDetailChange(true) para que la página cargue las costas con todo su detalle.
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTranslation } from "../hooks/useTranslation";

const WORLD = [[-90, -180], [90, 180]];
const DETAIL_FROM = 1; // niveles de zoom sobre el mundo entero a partir de los que se pide el detalle

// rings: [[[lon, lat], …], …]; points: [{ id, lat, lon, color, label }]
export default function PangeaMap({ rings, points, selectedId, onSelect, onDetailChange, isLight, label, className = "" }) {
  const el = useRef(null);
  const { tSection } = useTranslation();
  const tz = tSection("chartZoom");
  // Títulos de los botones de zoom en el idioma elegido (Leaflet los trae en inglés).
  const zoomTitles = useRef(tz);
  useEffect(() => {
    zoomTitles.current = tz;
    // Al cambiar de idioma con el mapa ya creado.
    const box = el.current;
    if (!box) return;
    box.querySelector(".leaflet-control-zoom-in")?.setAttribute("title", tz.zoomIn);
    box.querySelector(".leaflet-control-zoom-in")?.setAttribute("aria-label", tz.zoomIn);
    box.querySelector(".leaflet-control-zoom-out")?.setAttribute("title", tz.zoomOut);
    box.querySelector(".leaflet-control-zoom-out")?.setAttribute("aria-label", tz.zoomOut);
  }, [tz]);
  const map = useRef(null);
  const coastLayer = useRef(null);
  const gridLayer = useRef(null);
  const pointLayer = useRef(null);
  const pointRenderer = useRef(null);
  const onSelectRef = useRef(onSelect);
  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);
  const onDetailRef = useRef(onDetailChange);
  useEffect(() => { onDetailRef.current = onDetailChange; }, [onDetailChange]);

  // Crear el mapa una vez, ajustado al mundo entero.
  useEffect(() => {
    const m = L.map(el.current, {
      crs: L.CRS.EPSG4326,
      renderer: L.canvas({ tolerance: 8, padding: 0.5 }),
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      wheelPxPerZoomLevel: 90,
      maxBoundsViscosity: 1,
      attributionControl: false,
      zoomControl: false,
    });
    L.control.zoom({ zoomInTitle: zoomTitles.current.zoomIn, zoomOutTitle: zoomTitles.current.zoomOut }).addTo(m);
    const fit = () => {
      m.invalidateSize();
      // Si se estaba viendo el mundo entero (o el mapa es nuevo), se vuelve a encajar al nuevo tamaño.
      const wasWhole = m.getZoom() === undefined || m.getZoom() <= m.getMinZoom() + 0.01;
      // getBoundsZoom no baja del mínimo vigente: se suelta antes de medir (si no, al estrechar no encaja).
      m.setMinZoom(-5);
      const z = m.getBoundsZoom(WORLD, false); // el mundo entero cabe (de polo a polo)
      m.setMinZoom(z);
      m.setMaxZoom(z + 4);
      m.setMaxBounds(L.latLngBounds(WORLD).pad(0.02));
      if (wasWhole || m.getZoom() < z) m.fitBounds(WORLD, { animate: false });
    };
    m.fitBounds(WORLD, { animate: false });
    fit();
    // Los puntos van en su propio panel y lienzo, por encima del de las costas: con un solo lienzo, las costas
    // que se vuelven a dibujar al cambiar de momento o al cargar el detalle quedaban encima de los puntos.
    m.createPane("fichas");
    m.getPane("fichas").style.zIndex = 620; // por encima de las costas (400), por debajo de las etiquetas (650)
    pointRenderer.current = L.canvas({ pane: "fichas", tolerance: 8 });
    gridLayer.current = L.layerGroup().addTo(m);
    coastLayer.current = L.layerGroup().addTo(m);
    pointLayer.current = L.layerGroup().addTo(m);
    map.current = m;
    m.on("zoomend", () => onDetailRef.current?.(m.getZoom() >= m.getMinZoom() + DETAIL_FROM));
    const ro = new ResizeObserver(fit);
    ro.observe(el.current);
    return () => { ro.disconnect(); m.remove(); map.current = null; };
  }, []);

  // Paralelos y meridianos cada 30°.
  useEffect(() => {
    const g = gridLayer.current;
    if (!g) return;
    g.clearLayers();
    const style = { color: isLight ? "#c9d8e2" : "#18293a", weight: 1, interactive: false };
    for (let lat = -60; lat <= 60; lat += 30) L.polyline([[lat, -180], [lat, 180]], style).addTo(g);
    for (let lon = -150; lon <= 150; lon += 30) L.polyline([[-90, lon], [90, lon]], style).addTo(g);
  }, [isLight]);

  // Costas del momento.
  useEffect(() => {
    const g = coastLayer.current;
    if (!g) return;
    g.clearLayers();
    if (!rings?.length) return;
    const land = isLight ? "#e2d3b5" : "#4a3f2e";
    // Un polígono por costa: las placas se solapan y, juntas en uno solo, la regla de relleno de Leaflet
    // («evenodd») vaciaría las zonas solapadas.
    const style = { color: land, weight: 1, fillColor: land, fillOpacity: 1, interactive: false, smoothFactor: 0.5 };
    rings.forEach((ring) => L.polygon(ring.map(([lon, lat]) => [lat, lon]), style).addTo(g));
  }, [rings, isLight]);

  // Puntos de las fichas.
  useEffect(() => {
    const g = pointLayer.current;
    if (!g) return;
    g.clearLayers();
    points.forEach((p) => {
      const selected = p.id === selectedId;
      L.circleMarker([p.lat, p.lon], {
        radius: selected ? 8 : 6,
        color: selected ? "#ffffff" : isLight ? "#ffffff" : "#141210",
        weight: selected ? 3 : 1.5,
        fillColor: p.color,
        fillOpacity: 1,
        pane: "fichas",
        renderer: pointRenderer.current,
      })
        .bindTooltip(p.label, { direction: "top", offset: [0, -6] })
        .on("click", () => onSelectRef.current?.(p.id))
        .addTo(g);
    });
  }, [points, selectedId, isLight]);

  return (
    <div ref={el} role="application" aria-label={label}
      className={`w-full aspect-[2/1] isolate ${className}`}
      style={{ background: isLight ? "#dbe7ef" : "#0b1620" }} />
  );
}
