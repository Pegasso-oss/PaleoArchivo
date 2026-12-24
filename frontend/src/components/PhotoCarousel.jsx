// src/components/PhotoCarousel.jsx
// Carrusel de fotos de la ficha: la imagen principal y las de su álbum. Flechas del color de la dieta
// (sin flecha izquierda en la primera foto ni derecha en la última), puntos para saltar, deslizar con
// el dedo y flechas del teclado. Debajo, el enlace a la fuente de la foto que se está viendo.
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { photoFitClass } from "../data/imageFit";

const MotionImg = motion.img;
const SWIPE_PX = 40;

export default function PhotoCarousel({ photos, index, onIndex, name, hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
  const touchX = useRef(null);
  const photo = photos[index];
  const last = photos.length - 1;
  const go = (next) => onIndex(Math.min(Math.max(next, 0), last));

  // Flechas altas y estrechas, de cristal: relleno oscuro translúcido que difumina la foto y borde del
  // color del animal.
  const arrow = "absolute top-1/2 -translate-y-1/2 w-7 h-14 rounded-lg flex items-center justify-center text-white border-2 bg-black/35 backdrop-blur-md shadow-lg transition-all hover:bg-black/50 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <div>
      <div
        className="relative rounded-xl overflow-hidden border aspect-[4/3] select-none"
        style={{ borderColor: `${hex}30` }}
        tabIndex={photos.length > 1 ? 0 : undefined}
        aria-roledescription="carousel"
        aria-label={dd.photoOf.replace("{n}", index + 1).replace("{total}", photos.length)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1);
          if (e.key === "ArrowRight") go(index + 1);
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        <MotionImg key={photo.url} src={photo.url} alt={name} draggable={false}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}
          className={`w-full h-full ${photoFitClass(photo)}`} />

        {index > 0 && (
          <button onClick={() => go(index - 1)} aria-label={dd.photoPrev} className={`${arrow} left-2`} style={{ borderColor: hex }}>
            <ChevronLeft size={18} />
          </button>
        )}
        {index < last && (
          <button onClick={() => go(index + 1)} aria-label={dd.photoNext} className={`${arrow} right-2`} style={{ borderColor: hex }}>
            <ChevronRight size={18} />
          </button>
        )}
        {photos.length > 1 && (
          <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/55 text-white font-mono text-[10px] tracking-widest">
            {index + 1} / {photos.length}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 mt-1.5 min-h-[18px]">
        {photo.fuente ? (
          <a href={photo.fuente} target="_blank" rel="noreferrer"
            className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest hover:underline ${isLight ? "text-stone-400" : "text-stone-500"}`}>
            {dd.imageSource} <ExternalLink size={10} />
          </a>
        ) : <span />}
        {photos.length > 1 && (
          <div className="flex gap-1.5">
            {photos.map((p, i) => (
              <button key={p.url} onClick={() => go(i)} aria-label={dd.photoOf.replace("{n}", i + 1).replace("{total}", photos.length)}
                className="w-2 h-2 rounded-full transition-all"
                style={{ backgroundColor: i === index ? hex : `${hex}40`, transform: i === index ? "scale(1.3)" : "none" }} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
