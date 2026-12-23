// src/components/PrintMenu.jsx
// Botón "Imprimir / PDF" de la ficha: despliega imprimir o descargar en PDF, cada uno solo con la ficha
// o con la trivia (preguntas de comprensión). Las fuentes van siempre. Al imprimir se ve PrintSheet;
// el PDF lo genera utils/recordPdf, que se carga solo al pedirlo.
import React, { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Printer, FileDown, ChevronDown, Loader2 } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

export default function PrintMenu({ record, onPrintQuestions, hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.type === "keydown" ? event.key === "Escape" : !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  // El navegador usa el título de la pestaña como nombre del archivo si se guarda en PDF desde el diálogo.
  const print = (withQuestions) => {
    setOpen(false);
    flushSync(() => onPrintQuestions(withQuestions));
    const title = document.title;
    window.addEventListener("afterprint", () => { document.title = title; }, { once: true });
    document.title = record.fileName;
    window.print();
  };

  const download = async (withQuestions) => {
    setOpen(false);
    setBusy(true);
    try {
      const { downloadRecordPdf } = await import("../utils/recordPdf");
      await downloadRecordPdf(record, withQuestions);
    } finally {
      setBusy(false);
    }
  };

  const options = [
    { label: dd.printOnly, icon: Printer, run: () => print(false) },
    { label: dd.printQuiz, icon: Printer, run: () => print(true) },
    { label: dd.pdfOnly, icon: FileDown, run: () => download(false) },
    { label: dd.pdfQuiz, icon: FileDown, run: () => download(true) },
  ];

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} disabled={!record || busy} aria-expanded={open} aria-haspopup="menu"
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[11px] uppercase tracking-widest transition-colors disabled:opacity-50
          ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}
        style={{ borderColor: `${hex}30`, color: hex }}>
        {busy ? <Loader2 size={13} className="animate-spin" /> : <Printer size={13} />}
        {busy ? dd.pdfPreparing : dd.print}
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div role="menu" className={`absolute left-0 top-full mt-1 z-30 min-w-[240px] rounded-xl border p-1 shadow-xl
          ${isLight ? "bg-white border-stone-200" : "bg-[#1d1914] border-white/10"}`}>
          {options.map(({ label, icon: Icon, run }) => (
            <button key={label} role="menuitem" onClick={run}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left font-mono text-[11px] uppercase tracking-wider
                ${isLight ? "text-stone-700 hover:bg-stone-100" : "text-stone-300 hover:bg-white/5"}`}>
              <Icon size={13} style={{ color: hex }} /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
