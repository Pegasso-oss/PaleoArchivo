// src/components/PrintButton.jsx
// "Imprimir ficha": abre el diálogo de impresión del navegador. Las reglas @media print de index.css
// dejan una hoja limpia, en blanco y negro, con la ficha y su artículo, sin menús ni mapas.
import React from "react";
import { Printer } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

export default function PrintButton({ hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
  return (
    <button onClick={() => window.print()}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors
        ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
      style={{ borderColor: `${hex}30`, color: hex }}>
      <Printer size={13} /> {dd.print}
    </button>
  );
}
