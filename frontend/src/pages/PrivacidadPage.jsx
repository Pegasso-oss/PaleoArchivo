// src/pages/PrivacidadPage.jsx
// Política de privacidad (/privacidad): el texto está en data/privacy.js. En los párrafos,
// [texto](/ruta) enlaza dentro de la web y [texto](https://…) fuera.
import React, { useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { PRIVACY } from "../data/privacy";
import LinkedText from "../components/LinkedText";

export default function PrivacidadPage() {
  const { theme, language } = useUser();
  const pv = useTranslation().tSection("privacy");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  // Los apartados con `id` tienen enlace propio (/privacidad#borrar-cuenta): al llegar, se va a él.
  useEffect(() => {
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    target?.scrollIntoView({ block: "start" });
  }, []);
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
          <section key={section.title.es} id={section.id} className="flex flex-col gap-3 scroll-mt-24">
            <h2 className={`text-[13px] font-black uppercase tracking-[0.2em] pb-1.5 border-b ${isLight ? "text-stone-900 border-stone-200" : "text-[#fef3c7] border-white/10"}`}>
              {section.title[language]}
            </h2>
            <div className={`flex flex-col gap-3 text-[14px] leading-relaxed ${isLight ? "text-stone-700" : "text-stone-300"}`}>
              {section.paragraphs.map((paragraph) => <LinkedText key={paragraph.es} text={paragraph[language]} />)}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
