// src/pages/MuseoPage.jsx
// Modo museo (/museo, v1.0): hoja de etiquetas con código QR por ficha para imprimir junto a una
// vitrina o un póster, y el modo quiosco para tabletas (data/kiosk.js). Al imprimir solo salen las
// etiquetas: la cabecera y el pie ya se ocultan en index.css, el resto de la página lleva print:hidden.
import React, { useMemo, useState } from "react";
import { Landmark, Printer, MonitorSmartphone } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { useKiosk } from "../hooks/useKiosk";
import { allAnimals } from "../data/allData";
import { animalPath } from "../data/randomAnimal";
import { SITE } from "../data/openData";
import { enterKiosk, exitKiosk, KIOSK_IDLE_MINUTES } from "../data/kiosk";
import AnimalNickname from "../components/AnimalNickname";
import QrCode from "../components/QrCode";

// Períodos en el orden del archivo, con sus fichas.
const PERIODS = allAnimals.reduce((list, animal) => {
  const last = list[list.length - 1];
  if (last?.era === animal.era) last.animals.push(animal);
  else list.push({ era: animal.era, animals: [animal] });
  return list;
}, []);

export default function MuseoPage() {
  const { theme } = useUser();
  const { tSection } = useTranslation();
  const mu = tSection("museum");
  const periodNames = tSection("periodNames");
  const kiosk = useKiosk();
  const isLight = theme === "light";
  const [era, setEra] = useState(PERIODS[0].era);

  const labels = useMemo(
    () => (era === "*" ? allAnimals : PERIODS.find((p) => p.era === era)?.animals ?? []),
    [era],
  );

  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = `rounded-2xl border p-5 flex flex-col gap-3 print:hidden ${isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]"}`;
  const button = "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[11px] uppercase tracking-widest font-black transition-colors";

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono print:p-0 print:bg-white ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[1000px] mx-auto flex flex-col gap-6">
        <header className="print:hidden">
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Landmark size={13} /> {mu.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{mu.title}</h1>
          <p className={`text-sm mt-3 max-w-3xl leading-relaxed ${muted}`}>{mu.intro}</p>
        </header>

        {/* Modo quiosco */}
        <section className={card}>
          <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500 flex items-center gap-2"><MonitorSmartphone size={15} /> {mu.kioskTitle}</h2>
          <p className={`text-[13px] leading-relaxed ${muted}`}>{mu.kioskDesc.replace("{min}", KIOSK_IDLE_MINUTES)}</p>
          {kiosk && <p className="text-[13px] font-bold text-emerald-500" role="status">{mu.kioskActive}</p>}
          <p className={`text-[12px] leading-relaxed ${muted}`}>{mu.kioskExitHint}</p>
          <div>
            {kiosk
              ? <button onClick={exitKiosk} className={`${button} border ${isLight ? "border-stone-300 text-stone-600" : "border-white/15 text-stone-300"}`}>{mu.kioskOff}</button>
              : <button onClick={enterKiosk} className={`${button} bg-amber-600 hover:bg-amber-500 text-white`}>{mu.kioskOn}</button>}
          </div>
        </section>

        {/* Etiquetas con QR */}
        <section className={card}>
          <h2 className="text-[13px] font-black uppercase tracking-widest text-amber-500 flex items-center gap-2"><Printer size={15} /> {mu.qrTitle}</h2>
          <p className={`text-[13px] leading-relaxed ${muted}`}>{mu.qrDesc}</p>
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1">
              <span className={`text-[10px] uppercase tracking-widest ${muted}`}>{mu.scope}</span>
              <select value={era} onChange={(e) => setEra(e.target.value)}
                className={`rounded-lg border px-3 py-2 text-[12px] ${isLight ? "bg-stone-50 border-stone-200" : "bg-black/30 border-white/10 text-stone-200"}`}>
                {PERIODS.map((p) => <option key={p.era} value={p.era}>{periodNames[p.era] ?? p.era} ({p.animals.length})</option>)}
                <option value="*">{mu.all.replace("{n}", allAnimals.length)}</option>
              </select>
            </label>
            <button onClick={() => window.print()} className={`${button} bg-amber-600 hover:bg-amber-500 text-white`}>
              <Printer size={14} /> {mu.print}
            </button>
            <span className={`text-[11px] ${muted}`}>{mu.count.replace("{n}", labels.length)}</span>
          </div>
        </section>

        <ol className="grid grid-cols-2 md:grid-cols-3 print:grid-cols-3 gap-3 print:gap-0">
          {labels.map((animal) => (
            <li key={animal.id} className="break-inside-avoid rounded-xl print:rounded-none border border-dashed border-stone-400 bg-white text-stone-900 p-3 flex flex-col items-center text-center gap-1.5">
              <QrCode value={`${SITE}${animalPath(animal)}`} size={112} title={`${animal.nombre} · PaleoArchivo`} />
              <p className="text-[14px] font-black uppercase italic leading-tight">{animal.nombre}</p>
              <p className="text-[10px] uppercase tracking-wide text-stone-500 leading-snug min-h-[1em]"><AnimalNickname animal={animal} /></p>
              <p className="text-[9px] uppercase tracking-widest text-stone-400">{periodNames[animal.era] ?? animal.era} · {mu.scan}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
