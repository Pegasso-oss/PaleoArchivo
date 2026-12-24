// src/components/WhatsNew.jsx
// Tarjeta "Novedades" (data/whatsNew.js). WhatsNewCard es la tarjeta; WhatsNewPopup la abre sola una vez
// por cada `id` de novedades, solo a quien ya había visitado la web antes (a quien llega por primera vez
// no le interrumpe: se da por vista). El botón de Novedades de la cabecera la abre encima de la página en
// la que se esté con openWhatsNew(); /novedades se conserva solo para enlaces antiguos y hace lo mismo.
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, X } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { WHATS_NEW } from "../data/whatsNew";
import { OPEN_WHATS_NEW_EVENT } from "./openWhatsNew";

const SEEN_KEY = "paleo-whats-new";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

// Párrafo con enlaces [texto](/ruta) a páginas de la web.
function Paragraph({ text, onNavigate }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    parts.push(<Link key={match.index} to={match[2]} onClick={onNavigate} className="text-amber-500 font-semibold hover:underline">{match[1]}</Link>);
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <p>{parts}</p>;
}

export function WhatsNewCard({ onClose }) {
  const { theme, language } = useUser();
  const wn = useTranslation().tSection("whatsNew");
  const isLight = theme === "light";
  const date = new Date(`${WHATS_NEW.date}T12:00:00`).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className={`relative rounded-2xl border flex flex-col min-h-0 ${isLight ? "bg-white border-stone-200 text-stone-900" : "bg-[#1d1914] border-amber-500/30 text-white"}`}>
      {onClose && (
        <button onClick={onClose} aria-label={wn.close}
          className={`absolute top-4 right-4 p-1.5 rounded-lg ${isLight ? "text-stone-400 hover:bg-stone-100" : "text-stone-500 hover:bg-white/5"}`}>
          <X size={18} />
        </button>
      )}
      <header className="px-6 md:px-8 pt-6 md:pt-8 pb-4 font-mono">
        <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Sparkles size={13} /> {date}</p>
        <h2 className={`text-3xl md:text-4xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{wn.title}</h2>
        <p className={`text-sm mt-2 leading-relaxed ${isLight ? "text-stone-500" : "text-stone-400"}`}>{wn.intro}</p>
      </header>
      <div className={`overflow-y-auto min-h-0 px-6 md:px-8 pb-2 flex flex-col gap-7 text-[15px] leading-relaxed ${isLight ? "text-stone-700" : "text-stone-300"}`}>
        {WHATS_NEW.sections.map((section) => (
          <section key={section.title.es}>
            <h3 className={`font-mono text-[12px] font-black uppercase tracking-[0.2em] mb-2 flex items-center gap-2 pb-1.5 border-b ${isLight ? "text-stone-900 border-stone-200" : "text-[#fef3c7] border-white/10"}`}>
              <span className="text-base">{section.emoji}</span> {section.title[language]}
            </h3>
            <div className="flex flex-col gap-3">
              {section.paragraphs.map((paragraph) => (
                <Paragraph key={paragraph.es} text={paragraph[language]} onNavigate={onClose} />
              ))}
            </div>
          </section>
        ))}
      </div>
      {onClose && (
        <footer className={`px-6 md:px-8 py-4 border-t ${isLight ? "border-stone-100" : "border-white/[0.06]"}`}>
          <button onClick={onClose} className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold uppercase tracking-widest">
            {wn.gotIt}
          </button>
        </footer>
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

const markSeen = () => {
  try { localStorage.setItem(SEEN_KEY, WHATS_NEW.id); } catch { /* sin almacenamiento */ }
};

export default function WhatsNewPopup() {
  const [open, setOpen] = useState(shouldOpen);

  const close = () => {
    markSeen();
    setOpen(false);
  };

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_WHATS_NEW_EVENT, show);
    return () => window.removeEventListener(OPEN_WHATS_NEW_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") { markSeen(); setOpen(false); } };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col">
        <WhatsNewCard onClose={close} />
      </div>
    </div>
  );
}
