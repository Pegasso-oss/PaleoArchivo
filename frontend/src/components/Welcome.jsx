// src/components/Welcome.jsx
// Bienvenida (onboarding, v1.0): una tarjeta breve que se abre una sola vez, en la primera visita, con
// qué es PaleoArchivo y cuatro pistas para empezar. Las novedades (WhatsNew) son para quien vuelve, así
// que no coinciden. No se abre en modo quiosco (cada visitante sería "nuevo") ni en la tarjeta para
// insertar (App no la monta ahí).
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Compass, Dices, BookOpen, Search, WifiOff, X } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { pickRandomAnimal, animalPath } from "../data/randomAnimal";
import { isKiosk } from "../data/kiosk";
import LinkedText from "./LinkedText";

const SEEN_KEY = "paleo-welcome";

// Como en WhatsNew: `theme` lo guarda UserContext tras el primer render, así que si aún no está, es la
// primera visita.
const shouldOpen = () => {
  try {
    if (localStorage.getItem(SEEN_KEY) || isKiosk()) return false;
    const firstVisit = localStorage.getItem("theme") === null;
    if (!firstVisit) localStorage.setItem(SEEN_KEY, "1");
    return firstVisit;
  } catch {
    return false;
  }
};

const markSeen = () => {
  try { localStorage.setItem(SEEN_KEY, "1"); } catch { /* sin almacenamiento */ }
};

export default function Welcome() {
  const { theme } = useUser();
  const wl = useTranslation().tSection("welcome");
  const navigate = useNavigate();
  const [open, setOpen] = useState(shouldOpen);
  const isLight = theme === "light";

  const close = () => { markSeen(); setOpen(false); };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const tips = [
    { icon: Compass, text: wl.tipMenu },
    { icon: BookOpen, text: wl.tipRecord },
    { icon: Search, text: wl.tipSearch },
    { icon: WifiOff, text: wl.tipOffline },
  ];

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="welcome-title"
      className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className={`relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl border font-mono p-6 md:p-8 flex flex-col gap-5
        ${isLight ? "bg-white border-stone-200 text-stone-900" : "bg-[#1d1914] border-amber-500/30 text-white"}`}>
        <button onClick={close} aria-label={wl.start}
          className={`absolute top-4 right-4 p-1.5 rounded-lg ${isLight ? "text-stone-400 hover:bg-stone-100" : "text-stone-500 hover:bg-white/5"}`}>
          <X size={18} />
        </button>
        <header>
          <div className="w-8 h-[3px] bg-amber-600 mb-4" />
          <h2 id="welcome-title" className={`text-2xl md:text-3xl font-black italic uppercase tracking-tighter pr-8 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{wl.title}</h2>
          <p className={`text-sm mt-3 leading-relaxed ${isLight ? "text-stone-600" : "text-stone-300"}`}>{wl.intro.replace("{n}", allAnimals.length)}</p>
        </header>
        <ul className="flex flex-col gap-3">
          {tips.map(({ icon: Icon, text }) => (
            <li key={text} className={`flex gap-3 text-[13px] leading-relaxed ${isLight ? "text-stone-700" : "text-stone-300"}`}>
              <Icon size={17} className="shrink-0 mt-0.5 text-amber-500" aria-hidden="true" />
              <LinkedText text={text} onNavigate={close} />
            </li>
          ))}
        </ul>
        <footer className="flex flex-wrap gap-2 pt-1">
          <button onClick={close} className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold uppercase tracking-widest">
            {wl.start}
          </button>
          <button onClick={() => { close(); navigate(animalPath(pickRandomAnimal(null))); }}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-widest flex items-center gap-2 ${isLight ? "border-stone-200 text-stone-600 hover:bg-stone-50" : "border-white/10 text-stone-300 hover:bg-white/5"}`}>
            <Dices size={14} /> {wl.random}
          </button>
        </footer>
      </div>
    </div>
  );
}
