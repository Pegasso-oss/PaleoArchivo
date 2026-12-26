// src/pages/BetaPage.jsx
// Beta cerrada de la app de Android (/beta, v0.12): por qué hacen falta testers y los pasos para
// apuntarse. La prueba cerrada de Google Play usa una lista de correos: aquí se deja el correo de
// Google (POST /api/beta/testers), el responsable lo añade en Play Console y el tester vuelve para
// aceptar la invitación e instalar la app. Enlaces e interruptor para cerrarla: data/beta.js.
import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { Smartphone, ExternalLink, Users, CheckCircle2, ShieldCheck, Send, Loader2 } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { baseClient } from "../api/apiClient";
import { serverErrorMessage } from "../api/serverError";
import { BETA, showBeta } from "../data/beta";

const fill = (text) => text.replace("{n}", BETA.testers).replace("{days}", BETA.days);

function SignUpForm({ bt, serverErrors, isLight, language }) {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // El servidor de Render tarda en despertar si lleva rato parado.
      await baseClient.post("/api/beta/testers", { email, idioma: language, web: trap }, { timeout: 60000 });
      setStatus("done");
    } catch (err) {
      setError(serverErrorMessage(err, serverErrors));
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <p role="status" className="flex gap-2 text-[13px] leading-relaxed text-green-500">
        <CheckCircle2 size={16} className="shrink-0 mt-0.5" /> {bt.done}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2" noValidate>
      <label htmlFor="beta-email" className={`text-[11px] uppercase tracking-widest font-bold ${isLight ? "text-stone-600" : "text-stone-300"}`}>{bt.emailLabel}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input id="beta-email" type="email" required autoComplete="email" inputMode="email" maxLength={254}
          value={email} onChange={(e) => setEmail(e.target.value)} placeholder={bt.emailPlaceholder}
          aria-invalid={status === "error"} aria-describedby={status === "error" ? "beta-error" : undefined}
          className={`flex-1 min-w-0 rounded-xl border px-4 py-2.5 text-[14px] focus:outline-none focus:border-amber-500
            ${isLight ? "bg-white border-stone-300 text-stone-900 placeholder:text-stone-400" : "bg-black/30 border-white/15 text-white placeholder:text-stone-500"}`} />
        {/* Campo trampa para robots: oculto a la vista y a los lectores de pantalla. */}
        <input type="text" name="web" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap}
          onChange={(e) => setTrap(e.target.value)} className="hidden" />
        <button type="submit" disabled={status === "sending" || !email.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[11px] font-black uppercase tracking-widest bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors disabled:opacity-50">
          {status === "sending" ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
          {status === "sending" ? bt.sending : bt.submit}
        </button>
      </div>
      {status === "error" && <p id="beta-error" role="alert" className="text-[12px] text-red-400">{error}</p>}
    </form>
  );
}

export default function BetaPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const bt = tSection("beta");
  const isLight = theme === "light";

  if (!showBeta) return <Navigate to="/" replace />;

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = `rounded-2xl border p-5 flex flex-col gap-3 ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`;
  const button = "self-start inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[11px] font-black uppercase tracking-widest bg-amber-500 text-stone-950 hover:bg-amber-400 transition-colors";

  const steps = [
    { title: bt.step1Title, desc: bt.step1Desc, form: true },
    { title: bt.step2Title, desc: bt.step2Desc },
    { title: bt.step3Title, desc: bt.step3Desc, url: BETA.optInUrl, action: bt.step3Action },
    { title: bt.step4Title, desc: bt.step4Desc, url: BETA.playUrl, action: bt.step4Action },
    { title: bt.step5Title, desc: fill(bt.step5Desc) },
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
              {s.form && <SignUpForm bt={bt} serverErrors={tSection("serverErrors")} isLight={isLight} language={language} />}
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
