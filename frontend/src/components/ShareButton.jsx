// src/components/ShareButton.jsx
// Botón "Compartir" de la ficha: en el móvil abre el menú de compartir del sistema; en el ordenador
// copia el enlace. La vista previa (foto, nombre y descripción) la pone middleware.js.
import React from "react";
import { Share2 } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

export default function ShareButton({ title, url, hex, isLight, onCopied }) {
  const dd = useTranslation().tSection("dinoDetail");

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (error.name !== "AbortError") throw error; // cerrar el menú no es un error
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    onCopied();
  };

  return (
    <button onClick={share}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors
        ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
      style={{ borderColor: `${hex}30`, color: hex }}>
      <Share2 size={13} /> {dd.share}
    </button>
  );
}
