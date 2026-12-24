// src/pages/PrivacidadPage.jsx
// Política de privacidad (/privacidad): el texto está en data/privacy.js. En los párrafos,
// [texto](/ruta) enlaza dentro de la web y [texto](https://…) fuera.
import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { PRIVACY } from "../data/privacy";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function Paragraph({ text }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    parts.push(href.startsWith("/")
      ? <Link key={match.index} to={href} className="text-amber-500 font-semibold hover:underline">{label}</Link>
      : <a key={match.index} href={href} target="_blank" rel="noreferrer" className="text-amber-500 font-semibold hover:underline">{label}</a>);
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <p>{parts}</p>;
}

export default function PrivacidadPage() {
  const { theme, language } = useUser();
  const pv = useTranslation().tSection("privacy");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const date = new Date(`${PRIVACY.updated}T12:00:00`).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <article className="max-w-[760px] mx-auto flex flex-col gap-8">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><ShieldCheck size={13} /> {pv.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{pv.title}</h1>
          <p className={`text-[12px] mt-3 ${muted}`}>{pv.updated.replace("{date}", date)}</p>
        </header>
        {PRIVACY.sections.map((section) => (
          <section key={section.title.es} className="flex flex-col gap-3">
            <h2 className={`text-[13px] font-black uppercase tracking-[0.2em] pb-1.5 border-b ${isLight ? "text-stone-900 border-stone-200" : "text-[#fef3c7] border-white/10"}`}>
              {section.title[language]}
            </h2>
            <div className={`flex flex-col gap-3 text-[14px] leading-relaxed ${isLight ? "text-stone-700" : "text-stone-300"}`}>
              {section.paragraphs.map((paragraph) => <Paragraph key={paragraph.es} text={paragraph[language]} />)}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
