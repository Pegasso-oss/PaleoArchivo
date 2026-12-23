// src/components/ShareButton.jsx
// Botón "Compartir" de la ficha: copia el enlace al portapapeles y lo confirma a su derecha unos segundos.
// La vista previa al pegarlo en redes (foto, nombre y descripción) la pone middleware.js.
import React, { useState } from "react";
import { Share2 } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

const CONFIRM_MS = 3000;

export default function ShareButton({ url, hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), CONFIRM_MS);
  };

  return (
    <div className="flex items-center gap-2">
      <button onClick={copy}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors
          ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
        style={{ borderColor: `${hex}30`, color: hex }}>
        <Share2 size={13} /> {dd.share}
      </button>
      <span aria-live="polite" className="font-mono text-[11px]" style={{ color: hex }}>{copied ? dd.linkCopied : ""}</span>
    </div>
  );
}
