// src/components/PrintSheet.jsx
// La ficha preparada para papel o PDF: solo aparece al imprimir, y la página normal se oculta entonces.
// Hoja A4 en blanco y negro con cabecera, imagen y datos, el artículo completo, las fuentes con su
// dirección (en papel no se puede pulsar un enlace) y, en página aparte, las preguntas de comprensión.
import React from "react";
import { useTranslation } from "../hooks/useTranslation";
import { ARTICLE_SECTIONS, plainText } from "../data/articles";
import { getDietLabel } from "../data/dietConfig";
import { formatMeasure } from "../data/sizeUtils";
import { cladeLabel } from "../data/taxonomy";
import { getAnimalCoords } from "../data/paleomapCoords";
import ComprehensionQuestions from "./ComprehensionQuestions";

const SITE = "paleoarchivo.vercel.app";

export default function PrintSheet({ dino, article, subName, language, extinctionText }) {
  const { tSection } = useTranslation();
  const dd = tSection("dinoDetail");
  const at = tSection("article");
  const regions = tSection("regions");
  const path = `/animal/${encodeURIComponent(dino.nombre.toLowerCase())}`;

  const data = [
    [dd.era, tSection("periodNames")[dino.era]],
    [dd.type, cladeLabel(dino.clado, language)],
    [dd.diet, getDietLabel(dino.dieta, language)],
    [dd.length, formatMeasure(dino.longitud, language)],
    [dd.height, formatMeasure(dino.altura, language)],
    [dd.status, dino.estado === "VIVO" ? dd.alive : dd.extinct],
    [dd.extinction, extinctionText],
    [regions.label, regions[getAnimalCoords(dino)?.region]],
    [dd.fossilConservation, dino.conservacion && `${dino.conservacion} %`],
    [dd.method, dino.metodo && tSection("fossilMethods")[dino.metodo]],
    [dd.material, dino.material],
  ].filter(([, value]) => value);

  return (
    <div className="hidden print:block text-black bg-white font-sans text-[10.5pt] leading-snug">
      <div className="flex items-baseline justify-between border-b-2 border-black pb-1 mb-4 text-[8.5pt] uppercase tracking-widest">
        <span className="font-bold">PaleoArchivo · #{String(dino.id).padStart(3, "0")}</span>
        <span>{SITE}{path}</span>
      </div>

      <h1 className="text-[26pt] font-black uppercase leading-none tracking-tight">{dino.nombre}</h1>
      {subName && <p className="text-[11pt] italic mt-1 mb-4">{subName}</p>}

      <div className="grid grid-cols-[1fr_1fr] gap-5 mb-4 break-inside-avoid">
        <figure>
          <img src={dino.imagen} alt={dino.nombre} className="w-full max-h-[7.5cm] object-contain border border-black/20" />
          {dino.imagenFuente && <figcaption className="text-[7.5pt] mt-1 break-all">{dd.imageSource}: {dino.imagenFuente}</figcaption>}
        </figure>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 self-start text-[9.5pt]">
          {data.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt className="font-bold uppercase text-[7.5pt] tracking-wider pt-[2px]">{label}</dt>
              <dd className="border-b border-black/15 pb-0.5">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>

      {article && (
        <>
          <p className="text-[11pt] mb-4">{plainText(article.resumen)}</p>
          {ARTICLE_SECTIONS.filter((s) => s !== "resumen").map((section) => (
            <section key={section} className="mb-3 break-inside-avoid">
              <h2 className="text-[8.5pt] font-black uppercase tracking-[0.2em] border-b border-black/40 mb-1">{at[section]}</h2>
              <p>{plainText(article[section])}</p>
            </section>
          ))}
        </>
      )}

      {dino.fuentes?.length > 0 && (
        <section className="mt-4 break-inside-avoid">
          <h2 className="text-[8.5pt] font-black uppercase tracking-[0.2em] border-b border-black/40 mb-1">{at.fuentes}</h2>
          <ol className="list-decimal pl-5 text-[8.5pt] space-y-0.5">
            {dino.fuentes.map((source) => (
              <li key={source.url}>{source.titulo}. <span className="break-all">{source.url}</span></li>
            ))}
          </ol>
        </section>
      )}

      <p className="mt-5 pt-1 border-t border-black/30 text-[7.5pt]">
        {dd.printFooter.replace("{url}", `${SITE}${path}`).replace("{date}", new Date().toLocaleDateString(language))}
      </p>

      {article && <ComprehensionQuestions dino={dino} article={article} language={language} extinctionText={extinctionText} />}
    </div>
  );
}
