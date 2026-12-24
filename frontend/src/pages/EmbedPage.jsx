// src/pages/EmbedPage.jsx
// Tarjeta de ficha para insertar en otras webs (/insertar/<nombre>, v0.11): foto, nombre, período,
// dieta y resumen del artículo, con un enlace a la ficha completa. Sin cabecera ni pie (App.jsx los
// oculta en esta ruta). El idioma sale de ?lang=es|en|fr|it y, si no, del de la web; ?tema=claro la
// pone en tema claro.
import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { allAnimals } from "../data/allData";
import { loadLanguage, loadedLanguage } from "../data/i18n";
import { loadArticle, plainText, ARTICLE_LANGUAGES } from "../data/articles";
import { animalColor } from "../data/taxonomy";
import { animalPath } from "../data/randomAnimal";
import { photoFitClass } from "../data/imageFit";
import { getDietLabel } from "../data/dietConfig";
import { useUser } from "../context/useUser";

const SITE = "https://paleoarchivo.vercel.app";
const SUMMARY_CHARS = 320;

const shorten = (text) => {
  if (text.length <= SUMMARY_CHARS) return text;
  const cut = text.slice(0, SUMMARY_CHARS);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
};

export default function EmbedPage() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const { language: siteLanguage } = useUser();
  const language = ARTICLE_LANGUAGES.includes(params.get("lang")) ? params.get("lang") : siteLanguage;
  const isLight = params.get("tema") === "claro";
  const [t, setT] = useState(() => loadedLanguage(language));
  const animal = allAnimals.find((a) => a.nombre.toLowerCase() === decodeURIComponent(id ?? "").toLowerCase());
  const [text, setText] = useState({ summary: "", apodo: "" });

  useEffect(() => {
    if (!animal) return undefined;
    let cancelled = false;
    loadArticle(animal, language).then((article) => {
      if (!cancelled) setText({ summary: article ? shorten(plainText(article.resumen)) : "", apodo: article?.apodo ?? "" });
    });
    return () => { cancelled = true; };
  }, [animal, language]);

  // El idioma de la tarjeta puede no ser el de la web: se carga si hace falta.
  useEffect(() => {
    let cancelled = false;
    loadLanguage(language).then((texts) => { if (!cancelled) setT(texts); });
    return () => { cancelled = true; };
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = language;
    if (animal) document.title = `${animal.nombre} · PaleoArchivo`;
  }, [animal, language]);

  if (!t) return null;
  const shell = `min-h-screen w-full p-3 font-mono ${isLight ? "bg-[#f8f6f2] text-stone-900" : "bg-[#141210] text-white"}`;
  if (!animal) return <div className={shell}><p className="text-sm">{t.openData.notFound}</p></div>;

  const hex = animalColor(animal);
  const url = `${SITE}${animalPath(animal)}`;
  // El apodo: en español es el subName de la ficha; en los demás idiomas, el del artículo.
  const apodo = language === "es" ? animal.subName : text.apodo;

  return (
    <div className={shell}>
      <article className={`rounded-2xl border overflow-hidden flex flex-col max-w-[480px] mx-auto ${isLight ? "bg-white border-stone-200" : "bg-[#1d1914] border-white/10"}`}
        style={{ borderTop: `4px solid ${hex}` }}>
        <a href={url} target="_blank" rel="noopener" className="block aspect-[16/10] overflow-hidden bg-black/20">
          <img src={animal.imagen} alt={animal.nombre} className={`w-full h-full ${photoFitClass({ url: animal.imagen })}`} />
        </a>
        <div className="p-4 flex flex-col gap-2">
          <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: hex }}>
            {t.periodNames?.[animal.era] ?? animal.era} · {getDietLabel(animal.dieta, language)}
          </p>
          <h1 className={`text-2xl font-black italic uppercase tracking-tight leading-none ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{animal.nombre}</h1>
          {apodo && <p className={`text-[11px] uppercase tracking-widest ${isLight ? "text-stone-500" : "text-stone-400"}`}>{apodo}</p>}
          {text.summary && <p className={`text-[13px] leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>{text.summary}</p>}
          <a href={url} target="_blank" rel="noopener"
            className="mt-1 self-start text-[11px] font-black uppercase tracking-widest hover:underline" style={{ color: hex }}>
            {t.openData.seeRecord} →
          </a>
        </div>
      </article>
    </div>
  );
}
