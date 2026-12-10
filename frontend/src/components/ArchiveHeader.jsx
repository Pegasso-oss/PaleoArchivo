// src/components/ArchiveHeader.jsx
// Cabecera de "expediente" compartida por las páginas de contenido (paleogeografía, sugerencias,
// extinciones): misma tipografía, acento ámbar y fondo que la landing y las fichas.
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";

export default function ArchiveHeader({ eyebrow, record, title, accent, lead, aside, accentHex = "#d97706" }) {
  const navigate = useNavigate();
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const ui = tSection("archiveUi");
  const isLight = theme === "light";

  return (
    <header className="mb-10">
      <button onClick={() => navigate(-1)}
        className={`flex items-center gap-2 text-[11px] uppercase tracking-widest mb-8 transition-colors ${isLight ? "text-stone-400 hover:text-stone-700" : "text-stone-500 hover:text-stone-300"}`}>
        <ArrowLeft size={13} /> {ui.back}
      </button>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[3px]" style={{ backgroundColor: accentHex }} />
            <span className={`text-[11px] uppercase tracking-[0.25em] ${isLight ? "text-stone-500" : "text-[#8a7a66]"}`}>
              PaleoArchivo · {eyebrow}
            </span>
            {record && (
              <span className="text-[10px] uppercase tracking-[0.2em] px-2 py-0.5 rounded border"
                style={{ color: accentHex, borderColor: `${accentHex}55` }}>
                {ui.record} {record}
              </span>
            )}
          </div>
          <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter uppercase italic leading-[0.92] ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>
            {title} {accent && <span style={{ color: accentHex }}>{accent}</span>}
          </h1>
          {lead && (
            <p className={`mt-5 max-w-2xl text-[15px] leading-relaxed ${isLight ? "text-stone-600" : "text-[#a89a85]"}`}>{lead}</p>
          )}
        </div>
        {aside}
      </div>
    </header>
  );
}

// Panel con el estilo de las tarjetas del archivo.
export function ArchivePanel({ title, icon, children, className = "" }) {
  const { theme } = useUser();
  const isLight = theme === "light";
  const Icon = icon;
  return (
    <section className={`rounded-2xl border p-5 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"} ${className}`}>
      {title && (
        <h2 className={`flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.25em] mb-4 ${isLight ? "text-stone-500" : "text-[#8a7a66]"}`}>
          {Icon && <Icon size={13} className="text-amber-600" />} {title}
        </h2>
      )}
      {children}
    </section>
  );
}
