// src/pages/BetaPage.jsx
// Beta cerrada de la app de Android (/beta, v0.12): por qué hacen falta testers y los pasos para
// apuntarse (grupo de Google, enlace de participación e instalación desde Google Play). Los enlaces
// y el interruptor para cerrarla están en data/beta.js.
import React from "react";
import { Navigate } from "react-router-dom";
import { Smartphone, ExternalLink, Users, CheckCircle2, ShieldCheck } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { BETA, showBeta } from "../data/beta";

const fill = (text) => text.replace("{n}", BETA.testers).replace("{days}", BETA.days);

export default function BetaPage() {
  const { theme } = useUser();
  const bt = useTranslation().tSection("beta");
  const isLight = theme === "light";

  if (!showBeta) return <Navigate to="/" replace />;

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = `rounded-2xl border p-5 flex flex-col gap-3 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`;
  const button = "self-start inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[11px] font-black uppercase tracking-widest bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors";

  const steps = [
    { title: bt.step1Title, desc: bt.step1Desc, url: BETA.groupUrl, action: bt.step1Action },
    { title: bt.step2Title, desc: bt.step2Desc, url: BETA.optInUrl, action: bt.step2Action },
    { title: bt.step3Title, desc: bt.step3Desc, url: BETA.playUrl, action: bt.step3Action },
    { title: bt.step4Title, desc: fill(bt.step4Desc) },
  ];

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[900px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Smartphone size={13} /> {bt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{bt.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{fill(bt.intro)}</p>
        </header>

        <section className={card}>
          <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500 flex items-center gap-2"><Users size={14} /> {bt.needTitle}</h2>
          <ul className={`text-[13px] leading-relaxed flex flex-col gap-1.5 ${muted}`}>
            {[bt.need1, bt.need2, fill(bt.need3)].map((item) => (
              <li key={item} className="flex gap-2"><CheckCircle2 size={14} className="text-amber-500 shrink-0 mt-0.5" /> {item}</li>
            ))}
          </ul>
        </section>

        <ol className="flex flex-col gap-4">
          {steps.map((s, i) => (
            <li key={s.title} className={card}>
              <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500 flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center text-[12px] shrink-0">{i + 1}</span>
                {s.title}
              </h2>
              <p className={`text-[13px] leading-relaxed ${muted}`}>{s.desc}</p>
              {s.url && (
                <a href={s.url} target="_blank" rel="noreferrer" className={button}>
                  {s.action} <ExternalLink size={12} />
                </a>
              )}
            </li>
          ))}
        </ol>

        <section className={card}>
          <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500 flex items-center gap-2"><ShieldCheck size={14} /> {bt.privacyTitle}</h2>
          <p className={`text-[13px] leading-relaxed ${muted}`}>{bt.privacyDesc}</p>
        </section>
      </div>
    </div>
  );
}
