// src/components/ComprehensionQuestions.jsx
// Preguntas de comprensión de la hoja impresa: solo aparecen al imprimir la ficha. Las de respuesta
// cerrada salen de los datos de la ficha (período, dieta, longitud, extinción, vecinos del artículo),
// así que sus soluciones son siempre las de la ficha; las abiertas remiten al artículo.
import React from "react";
import { useTranslation } from "../hooks/useTranslation";
import { getDietLabel } from "../data/dietConfig";
import { formatMeasure } from "../data/sizeUtils";
import { ARTICLE_LINK } from "../data/articles";

const displayName = (nombre) => nombre.charAt(0) + nombre.slice(1).toLowerCase();

// Animales enlazados en la sección "ecosistema" del artículo, con el texto con que aparecen.
const neighbours = (article) =>
  [...new Set([...(article.ecosistema ?? "").matchAll(ARTICLE_LINK)].map((m) => m[1].split("|").pop()))].slice(0, 3);

export default function ComprehensionQuestions({ dino, article, language, extinctionText }) {
  const { tSection } = useTranslation();
  const q = tSection("comprehension");
  const name = displayName(dino.nombre);
  const fill = (text) => text.replace("{name}", name);
  const near = neighbours(article);

  const closed = [
    [dino.estado === "VIVO" ? q.periodAlive : q.period, tSection("periodNames")[dino.era]],
    [q.diet, getDietLabel(dino.dieta, language)],
    [q.length, formatMeasure(dino.longitud, language)],
    dino.estado === "VIVO" ? [q.alive, q.aliveAnswer] : [q.extinct, extinctionText],
    near.length >= 2 && [q.neighbours, near.join(", ")],
  ].filter(Boolean);
  const open = [q.discovery, q.anatomy];

  return (
    <section className="hidden print:block break-before-page">
      <h2 className="text-xl font-black uppercase tracking-tight mb-1">{fill(q.title)}</h2>
      <p className="text-sm mb-5">{q.intro}</p>
      <ol className="list-decimal pl-6 space-y-5 text-[11pt]">
        {[...closed.map(([question]) => question), ...open].map((question) => (
          <li key={question}>
            {fill(question)}
            <div className="border-b border-black/50 h-7" />
            <div className="border-b border-black/50 h-7" />
          </li>
        ))}
      </ol>
      <div className="mt-10 pt-3 border-t border-black/40 text-[9pt]">
        <p className="font-bold uppercase tracking-wider mb-1">{q.answers}</p>
        <p>
          {closed.map(([, answer], i) => `${i + 1}. ${answer}`).join(" · ")}
          {" · "}{q.openNote.replace("{from}", closed.length + 1).replace("{to}", closed.length + open.length)}
        </p>
      </div>
    </section>
  );
}
