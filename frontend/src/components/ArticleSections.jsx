// src/components/ArticleSections.jsx
// Cuerpo del artículo de una ficha (todas las secciones salvo el resumen, que abre la ficha) y sus
// fuentes. En el texto, [[Nombre]] enlaza a la ficha de ese animal y [[Nombre|texto]] lo hace con otro texto,
// y la primera aparición de cada término del glosario muestra su definición al pasar por encima.
import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, ExternalLink } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { ARTICLE_SECTIONS, ARTICLE_LINK } from "../data/articles";
import { useUser } from "../context/useUser";
import { glossaryMatches } from "../data/glossary";

// Texto plano con la primera aparición de cada término del glosario marcada (una vez por texto).
function withGlossary(text, language, seen, keyBase) {
  const out = [];
  let last = 0;
  for (const { index, text: word, entry } of glossaryMatches(text, language)) {
    if (seen.has(entry.id)) continue;
    seen.add(entry.id);
    out.push(text.slice(last, index));
    out.push(
      <Link key={`${keyBase}-${index}`} to={`/glosario#${entry.id}`} title={entry.def[language]}
        className="underline decoration-dotted decoration-1 underline-offset-4 cursor-help">
        {word}
      </Link>,
    );
    last = index + word.length;
  }
  out.push(text.slice(last));
  return out;
}

// Texto con enlaces [[Nombre]] o [[Nombre|texto]] a otras fichas y términos del glosario.
export function RichText({ text, hex }) {
  const { language } = useUser();
  const seen = new Set();
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(ARTICLE_LINK)) {
    parts.push(...withGlossary(text.slice(last, match.index), language, seen, last));
    const [name, label = name] = match[1].split("|");
    parts.push(
      <Link key={match.index} to={`/animal/${encodeURIComponent(name.toLowerCase())}`}
        className="font-medium underline decoration-1 underline-offset-2 hover:opacity-80" style={{ color: hex }}>
        {label}
      </Link>,
    );
    last = match.index + match[0].length;
  }
  parts.push(...withGlossary(text.slice(last), language, seen, last));
  return parts;
}

const ArticleSections = ({ article, sources, hex, isLight }) => {
  const at = useTranslation().tSection("article");
  const body = ARTICLE_SECTIONS.filter((section) => section !== "resumen");
  const card = isLight ? "bg-white border-stone-100" : "bg-white/[0.03] border-white/[0.06]";
  const text = isLight ? "text-stone-700" : "text-stone-300";

  return (
    <section aria-label={at.title} className={`mt-8 pt-6 border-t ${isLight ? "border-stone-200" : "border-white/[0.07]"}`}>
      <p className="font-mono text-[14px] uppercase tracking-[0.3em] text-stone-500 mb-4 flex items-center gap-2">
        <BookOpen size={21} style={{ color: hex }} /> {at.title}
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        {body.map((section) => (
          <article key={section} className={`rounded-xl border p-5 ${card} ${section === "debates" ? "lg:col-span-2" : ""}`}>
            <h2 className="font-mono text-[11px] font-black uppercase tracking-[0.25em] mb-3" style={{ color: hex }}>
              {at[section]}
            </h2>
            <p className={`text-[15px] leading-relaxed text-justify hyphens-auto ${text}`}>
              <RichText text={article[section]} hex={hex} />
            </p>
          </article>
        ))}
      </div>

      <div className={`mt-4 rounded-xl border p-5 ${card}`}>
        <h2 className="font-mono text-[11px] font-black uppercase tracking-[0.25em] mb-3 text-stone-500">{at.fuentes}</h2>
        <ol className="space-y-1.5 list-decimal list-inside">
          {sources.map((source) => (
            <li key={source.url} className={`text-sm ${text}`}>
              <a href={source.url} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline underline-offset-2">
                {source.titulo} <ExternalLink size={11} className="opacity-60" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ArticleSections;
