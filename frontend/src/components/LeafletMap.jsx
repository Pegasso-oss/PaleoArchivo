// src/components/LeafletMap.jsx
// Mapa con arrastre y zoom libres (ratón, rueda y pellizco), con Leaflet y las teselas estándar de OpenStreetMap
// (sin clave; su política de uso pide atribución y un uso moderado). En el tema oscuro se oscurecen con un filtro. Lo usan Fósiles cerca de ti (/cerca) y el mapa de hallazgos
// (/mapa). Los puntos son círculos de color; al pulsar uno se llama a onSelect(id) y la página muestra el
// detalle fuera del mapa, con sus propios componentes.
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTranslation } from "../hooks/useTranslation";

const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
// Tema oscuro: se invierten los colores de las teselas y se recupera el tono, sin tocar los puntos.
const DARK_FILTER = "invert(1) hue-rotate(180deg) brightness(0.9) contrast(0.9) saturate(0.6)";

// markers: [{ id, lat, lon, color, radius?, label? }]
// view: { lat, lon, zoom } o null (todo el mundo). Cambiarlo mueve el mapa.
// place: { lat, lon, label } para la chincheta del lugar elegido; radiusKm dibuja un círculo a su alrededor.
export default function LeafletMap({ markers, selectedId, onSelect, view, place, radiusKm, isLight, className = "h-[420px]", label }) {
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
  const tiles = useRef(null);
  const layer = useRef(null);
  const placeLayer = useRef(null);
  const onSelectRef = useRef(onSelect);
  useEffect(() => { onSelectRef.current = onSelect; }, [onSelect]);

  // Crear el mapa una vez.
  useEffect(() => {
    // tolerance agranda la zona sensible de cada punto, para pulsarlos con el dedo.
    const m = L.map(el.current, { worldCopyJump: true, minZoom: 2, maxZoom: 18, renderer: L.canvas({ tolerance: 8 }), zoomSnap: 0.5, zoomControl: false })
      .setView([20, 10], 2);
    L.control.zoom({ zoomInTitle: zoomTitles.current.zoomIn, zoomOutTitle: zoomTitles.current.zoomOut }).addTo(m);
    layer.current = L.layerGroup().addTo(m);
    placeLayer.current = L.layerGroup().addTo(m);
    map.current = m;
    // El contenedor puede cambiar de tamaño (panel lateral, giro del móvil).
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(el.current);
    return () => { ro.disconnect(); m.remove(); map.current = null; };
  }, []);

  // Teselas, con el filtro oscuro según el tema.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (!tiles.current) tiles.current = L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(m);
    m.getPane("tilePane").style.filter = isLight ? "" : DARK_FILTER;
  }, [isLight]);

  // Puntos.
  useEffect(() => {
    const group = layer.current;
    if (!group) return;
    group.clearLayers();
    markers.forEach((mk) => {
      const selected = mk.id === selectedId;
      L.circleMarker([mk.lat, mk.lon], {
        radius: (mk.radius ?? 6) + (selected ? 3 : 0),
        color: selected ? "#ffffff" : isLight ? "#1c1917" : "#0c0a09",
        weight: selected ? 3 : 1,
        fillColor: mk.color,
        fillOpacity: 0.9,
      })
        .bindTooltip(mk.label ?? "", { direction: "top", offset: [0, -6] })
        .on("click", () => onSelectRef.current?.(mk.id))
        .addTo(group);
    });
  }, [markers, selectedId, isLight]);

  // Lugar elegido y su círculo.
  useEffect(() => {
    const group = placeLayer.current;
    if (!group) return;
    group.clearLayers();
    if (!place) return;
    if (radiusKm) L.circle([place.lat, place.lon], { radius: radiusKm * 1000, color: "#f59e0b", weight: 2, fillOpacity: 0.06, dashArray: "6 6" }).addTo(group);
    L.circleMarker([place.lat, place.lon], { radius: 7, color: "#ffffff", weight: 3, fillColor: "#f59e0b", fillOpacity: 1 })
      .bindTooltip(place.label ?? "", { direction: "top", offset: [0, -8], permanent: false })
      .addTo(group);
  }, [place, radiusKm]);

  // Mover la vista cuando cambia.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    if (view) m.flyTo([view.lat, view.lon], view.zoom, { duration: 0.8 });
  }, [view]);

  return <div ref={el} role="application" aria-label={label} className={`w-full rounded-xl overflow-hidden isolate ${className}`} />;
}
