// src/components/ChangeHistory.jsx
// Historial público de una ficha (v0.11): las correcciones publicadas desde el panel editorial, con
// su resumen, sus fuentes y la fecha (GET /api/catalog/history/:id). La sección no aparece si la ficha
// no tiene cambios publicados o si el servidor no responde (puede estar despertando): no estorba.
import React, { useEffect, useState } from "react";
import { ExternalLink, History } from "lucide-react";
import { baseClient } from "../api/apiClient";
import { useTranslation } from "../hooks/useTranslation";
import { useUser } from "../context/useUser";

export default function ChangeHistory({ animalId, hex, isLight }) {
  const dd = useTranslation().tSection("dinoDetail");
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
            <p className={`text-[14px] mt-1 ${isLight ? "text-stone-800" : "text-stone-200"}`}>{entry.resumen}</p>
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
