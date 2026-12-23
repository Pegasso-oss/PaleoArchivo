// src/components/PrintSheet.jsx
// La ficha preparada para papel: solo aparece al imprimir, y la página normal se oculta entonces.
// Hoja A4 en blanco y negro con el contenido de buildPrintRecord (el mismo que el PDF descargable):
// cabecera, imagen y datos, artículo, fuentes con su dirección y, si se piden, las preguntas.
import React from "react";

const heading = "text-[8.5pt] font-black uppercase tracking-[0.2em] border-b border-black/40 mb-1";

export default function PrintSheet({ record, withQuestions }) {
  const { questions } = record;
  return (
    <div className="hidden print:block text-black bg-white font-sans text-[10.5pt] leading-snug">
      <div className="flex items-baseline justify-between border-b-2 border-black pb-1 mb-4 text-[8.5pt] uppercase tracking-widest">
        <span className="font-bold">{record.kicker}</span>
        <span>{record.url}</span>
      </div>

      <h1 className="text-[26pt] font-black uppercase leading-none tracking-tight">{record.name}</h1>
      {record.subName && <p className="text-[11pt] italic mt-1 mb-4">{record.subName}</p>}

      <div className="grid grid-cols-[1fr_1fr] gap-5 mb-4 break-inside-avoid">
        <figure>
          <img src={record.image} alt={record.name} className="w-full max-h-[7.5cm] object-contain border border-black/20" />
          {record.imageCredit && <figcaption className="text-[7.5pt] mt-1 break-all">{record.imageCredit}</figcaption>}
        </figure>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 self-start text-[9.5pt]">
          {record.rows.map(([label, value]) => (
            <React.Fragment key={label}>
              <dt className="font-bold uppercase text-[7.5pt] tracking-wider pt-[2px]">{label}</dt>
              <dd className="border-b border-black/15 pb-0.5">{value}</dd>
            </React.Fragment>
          ))}
        </dl>
      </div>

      <p className="text-[11pt] mb-4">{record.summary}</p>
      {record.sections.map(({ title, text }) => (
        <section key={title} className="mb-3 break-inside-avoid">
          <h2 className={heading}>{title}</h2>
          <p>{text}</p>
        </section>
      ))}

      <section className="mt-4 break-inside-avoid">
        <h2 className={heading}>{record.sourcesTitle}</h2>
        <ol className="list-decimal pl-5 text-[8.5pt] space-y-0.5">
          {record.sources.map((source) => (
            <li key={source.url}>{source.titulo}. <span className="break-all">{source.url}</span></li>
          ))}
        </ol>
      </section>

      <p className="mt-5 pt-1 border-t border-black/30 text-[7.5pt]">{record.footer}</p>

      {withQuestions && (
        <section className="break-before-page">
          <h2 className="text-xl font-black uppercase tracking-tight mb-1">{questions.title}</h2>
          <p className="text-sm mb-5">{questions.intro}</p>
          <ol className="list-decimal pl-6 space-y-5 text-[11pt]">
            {questions.items.map((question) => (
              <li key={question}>
                {question}
                <div className="border-b border-black/50 h-7" />
                <div className="border-b border-black/50 h-7" />
              </li>
            ))}
          </ol>
          <div className="mt-10 pt-3 border-t border-black/40 text-[9pt]">
            <p className="font-bold uppercase tracking-wider mb-1">{questions.answersTitle}</p>
            <p>{questions.answers}</p>
          </div>
        </section>
      )}
    </div>
  );
}
