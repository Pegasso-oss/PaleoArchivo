// src/components/PrintButton.jsx
// "Imprimir / PDF": abre el diálogo de impresión del navegador, desde el que también se guarda en PDF.
// Al imprimir se ve la hoja de PrintSheet; el título de la pestaña pasa a ser el nombre del animal
// mientras dura el diálogo, porque el navegador lo usa como nombre del PDF.
import React from "react";
import { Printer } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

export default function PrintButton({ name, hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");

  const print = () => {
    const title = document.title;
    window.addEventListener("afterprint", () => { document.title = title; }, { once: true });
    document.title = `${name.charAt(0)}${name.slice(1).toLowerCase()} - PaleoArchivo`;
    window.print();
  };

  return (
    <button onClick={print} title={dd.printHint}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors
        ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
      style={{ borderColor: `${hex}30`, color: hex }}>
      <Printer size={13} /> {dd.print}
    </button>
  );
}
