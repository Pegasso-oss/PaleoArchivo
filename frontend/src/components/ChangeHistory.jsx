// src/components/ChangeHistory.jsx
// Historial público de una ficha (v0.11): las correcciones publicadas desde el panel editorial, con
// su resumen, sus fuentes y la fecha (GET /api/catalog/history/:id). Las de la revisión de la v0.10
// traen además `cambios` ({ campo, antes, despues }), que se muestran traducidos campo a campo. La sección no aparece si la ficha
// no tiene cambios publicados o si el servidor no responde (puede estar despertando): no estorba.
import React, { useEffect, useState } from "react";
import { ExternalLink, History } from "lucide-react";
import { baseClient } from "../api/apiClient";
import { useTranslation } from "../hooks/useTranslation";
import { useUser } from "../context/useUser";
import { formatMeasure } from "../data/sizeUtils";
import { getDietLabel } from "../data/dietConfig";
import { MATERIALS } from "../data/materials";
import { formatExtinction } from "../data/formatExtinction";

const LABEL_KEYS = {
  nombre: "historyName", era: "era", clado: "type", dieta: "diet", longitud: "length", altura: "height",
  extincion: "extinction", conservacion: "fossilConservation", rival: "biologicalRivalry", metodo: "method", material: "material",
};

// Un cambio en el idioma activo: "Longitud: 5 cm → 1,5 – 6 cm". Del método y el material, que antes de la
// v0.10 no siempre tenían traducción, solo se muestra el valor nuevo; de los rivales, que se revisaron.
function describeChange({ campo, antes, despues }, { dd, periodNames, methods, language }) {
  const label = dd[LABEL_KEYS[campo]] ?? campo;
  const show = (value) => {
    if (value === null || value === undefined) return null;
    switch (campo) {
      case "longitud": case "altura": return formatMeasure(value, language);
      case "dieta": return getDietLabel(value, language);
      case "era": return periodNames[value] ?? value;
      case "extincion": return formatExtinction(value, dd, language);
      case "conservacion": return `${value} %`;
      case "metodo": return methods[value] ?? null;
      case "material": return language === "es" ? value : MATERIALS[value]?.[language] ?? null;
      default: return String(value);
    }
  };
  const line = (value) => dd.historyField.replace("{field}", label).replace("{value}", value);
  if (campo === "rival") return line(dd.historyRevised);
  const after = show(despues);
  if (campo === "metodo" || campo === "material") return line(after ?? dd.historyRevised);
  const before = show(antes);
  if (before === after) return null;
  if (!after) return line(dd.historyRevised);
  return line(before ? `${before} → ${after}` : after);
}

export default function ChangeHistory({ animalId, hex, isLight }) {
  const { tSection } = useTranslation();
  const dd = tSection("dinoDetail");
  const { language } = useUser();
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    let cancelled = false;
    baseClient.get(`/api/catalog/history/${animalId}`, { timeout: 60000 })
      .then(({ data }) => { if (!cancelled && Array.isArray(data)) setEntries(data); })
      .catch(() => {});
    return () => { cancelled = true; setEntries([]); };
  }, [animalId]);

  if (!entries.length) return null;
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const context = { dd, periodNames: tSection("periodNames"), methods: tSection("fossilMethods"), language };

  return (
    <section className="mt-10">
      <h2 className={`font-mono text-[12px] font-black uppercase tracking-[0.25em] mb-1 flex items-center gap-2 ${muted}`}>
        <History size={15} style={{ color: hex }} aria-hidden="true" /> {dd.historyTitle}
      </h2>
      <p className={`font-mono text-[11px] mb-4 ${muted}`}>{dd.historyIntro}</p>
      <ol className="flex flex-col gap-3">
        {entries.map((entry) => (
          <li key={`${entry.version}-${entry.fecha}`} className={`rounded-xl border p-4 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.03] border-white/[0.08]"}`}>
            <p className="font-mono text-[10px] uppercase tracking-widest flex flex-wrap gap-x-3" style={{ color: hex }}>
              <span>{dd.historyVersion.replace("{n}", entry.version)}</span>
              {entry.fecha && <time dateTime={entry.fecha} className={muted}>{new Date(entry.fecha).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric" })}</time>}
            </p>
            {entry.origen ? (
              <>
                <p className={`text-[14px] mt-1 ${isLight ? "text-stone-800" : "text-stone-200"}`}>{dd.historyOrigin.replace("{origin}", entry.origen)}</p>
                <ul className={`mt-1 list-disc pl-5 text-[13px] ${isLight ? "text-stone-700" : "text-stone-300"}`}>
                  {(entry.cambios ?? [])
                    .map((change) => describeChange(change, context))
                    .filter(Boolean)
                    .map((text) => <li key={text}>{text}</li>)}
                </ul>
              </>
            ) : (
              <p className={`text-[14px] mt-1 ${isLight ? "text-stone-800" : "text-stone-200"}`}>{entry.resumen}</p>
            )}
            {entry.fuentes?.length > 0 && (
              <ul className="mt-2 flex flex-col gap-1">
                {entry.fuentes.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 font-mono text-[11px] hover:underline ${muted}`}>
                      {source.titulo} <ExternalLink size={10} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
