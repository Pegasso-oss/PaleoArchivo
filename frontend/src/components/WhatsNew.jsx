// src/components/WhatsNew.jsx
// Tarjeta "Novedades" (data/whatsNew.js). WhatsNewCard es la tarjeta; WhatsNewPopup la abre sola una vez
// por cada `id` de novedades, solo a quien ya había visitado la web antes (a quien llega por primera vez
// no le interrumpe: se da por vista). También se puede ver siempre en /novedades.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, X } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { WHATS_NEW } from "../data/whatsNew";

const SEEN_KEY = "paleo-whats-new";

export function WhatsNewCard({ onClose }) {
  const { theme, language } = useUser();
  const wn = useTranslation().tSection("whatsNew");
  const isLight = theme === "light";
  const date = new Date(WHATS_NEW.date).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className={`relative rounded-2xl border p-6 md:p-8 font-mono ${isLight ? "bg-white border-stone-200 text-stone-900" : "bg-[#1d1914] border-amber-500/30 text-white"}`}>
      {onClose && (
        <button onClick={onClose} aria-label={wn.close}
          className={`absolute top-4 right-4 p-1.5 rounded-lg ${isLight ? "text-stone-400 hover:bg-stone-100" : "text-stone-500 hover:bg-white/5"}`}>
          <X size={18} />
        </button>
      )}
      <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Sparkles size={13} /> {date}</p>
      <h2 className={`text-3xl md:text-4xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{wn.title}</h2>
      <p className={`text-sm mt-2 mb-6 leading-relaxed ${isLight ? "text-stone-500" : "text-stone-400"}`}>{wn.intro}</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {WHATS_NEW.items.map((item) => (
          <li key={item.to + item.emoji}>
            <Link to={item.to} onClick={onClose}
              className={`flex gap-3 h-full rounded-xl border px-4 py-3 transition-colors
                ${isLight ? "border-stone-200 hover:border-amber-500 hover:bg-amber-50" : "border-white/[0.08] hover:border-amber-500/60 hover:bg-amber-500/5"}`}>
              <span className="text-xl leading-none pt-0.5">{item.emoji}</span>
              <span>
                <span className="block text-[12px] font-black uppercase tracking-wider">{item.title[language]}</span>
                <span className={`block text-[13px] leading-snug mt-0.5 font-sans ${isLight ? "text-stone-600" : "text-stone-300"}`}>{item.text[language]}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {onClose && (
        <button onClick={onClose} className="mt-6 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold uppercase tracking-widest">
          {wn.gotIt}
        </button>
      )}
    </div>
  );
}

// `theme` lo guarda UserContext en la primera visita, después de este primer render: si ya está al
// cargar, la persona había venido antes.
const shouldOpen = () => {
  try {
    if (localStorage.getItem(SEEN_KEY) === WHATS_NEW.id) return false;
    const returning = localStorage.getItem("theme") !== null;
    if (!returning) localStorage.setItem(SEEN_KEY, WHATS_NEW.id);
    return returning;
  } catch {
    return false; // sin almacenamiento no se puede recordar que ya se vio: no se abre sola
  }
};

export default function WhatsNewPopup() {
  const [open, setOpen] = useState(shouldOpen);
  if (!open) return null;

  const close = () => {
    try { localStorage.setItem(SEEN_KEY, WHATS_NEW.id); } catch { /* sin almacenamiento */ }
    setOpen(false);
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[9999] bg-black/60 flex items-start md:items-center justify-center overflow-y-auto p-4"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      <div className="w-full max-w-3xl my-8">
        <WhatsNewCard onClose={close} />
      </div>
    </div>
  );
}
