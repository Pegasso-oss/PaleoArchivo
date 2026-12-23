// src/pages/TriviaPage.jsx
// Trivia (/trivia): rondas de 10 preguntas generadas del catálogo (data/trivia.js). Tras cada respuesta
// se ve la correcta y el enlace a la ficha; la mejor puntuación se guarda en este navegador.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Brain, Check, X, RotateCcw } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import { allAnimals } from "../data/allData";
import { buildRound, TRIVIA_LENGTH } from "../data/trivia";
import { getDietLabel } from "../data/dietConfig";
import { imageFitClass } from "../data/imageFit";

const BEST_KEY = "paleo-trivia-best";

const readBest = () => {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
};
const saveBest = (score) => {
  try { localStorage.setItem(BEST_KEY, String(score)); } catch { /* sin almacenamiento: no se guarda */ }
};

const displayName = (nombre) => nombre.charAt(0) + nombre.slice(1).toLowerCase();
const animalPath = (nombre) => `/animal/${encodeURIComponent(nombre.toLowerCase())}`;

export default function TriviaPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const tt = tSection("trivia");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const muted = isLight ? "text-stone-500" : "text-stone-400";
  const card = isLight ? "bg-white border-stone-200" : "bg-white/[0.04] border-white/[0.08]";

  const [round, setRound] = useState(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [best, setBest] = useState(readBest);

  const start = () => { setRound(buildRound(allAnimals)); setStep(0); setAnswers([]); };
  const question = round?.[step];
  const chosen = answers[step];
  const finished = round && answers.length === TRIVIA_LENGTH && step === TRIVIA_LENGTH;
  const score = answers.filter((a, i) => round && a === round[i].answer).length;

  const label = (q, option) =>
    q.type === "period" ? periodNames[option]
      : q.type === "diet" ? getDietLabel(option, language)
        : option;
  const prompt = (q) => tt[q.type].replace("{name}", q.animal ? displayName(q.animal.nombre) : "");

  const answer = (option) => {
    if (chosen) return;
    setAnswers([...answers, option]);
  };
  const next = () => {
    const nextStep = step + 1;
    if (nextStep === TRIVIA_LENGTH && score > best) { saveBest(score); setBest(score); }
    setStep(nextStep);
  };

  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 font-mono ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#141210] text-white"}`}>
      <div className="max-w-[760px] mx-auto flex flex-col gap-6">
        <header>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-500 flex items-center gap-2"><Brain size={13} /> {tt.kicker}</p>
          <h1 className={`text-4xl md:text-6xl font-black italic uppercase tracking-tighter mt-2 ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>{tt.title}</h1>
          <p className={`text-sm mt-3 leading-relaxed ${muted}`}>{tt.intro}</p>
        </header>

        {!round && (
          <div className={`rounded-2xl border p-6 flex flex-col items-start gap-4 ${card}`}>
            {best > 0 && <p className={`text-sm ${muted}`}>{tt.best.replace("{n}", best).replace("{total}", TRIVIA_LENGTH)}</p>}
            <button onClick={start} className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold uppercase tracking-widest">
              {tt.start}
            </button>
          </div>
        )}

        {question && (
          <div className={`rounded-2xl border p-6 flex flex-col gap-5 ${card}`}>
            <p className={`text-[11px] uppercase tracking-widest ${muted}`}>
              {tt.progress.replace("{n}", step + 1).replace("{total}", TRIVIA_LENGTH)} · {tt.score.replace("{n}", score)}
            </p>
            {question.animal && (
              <div className="rounded-xl overflow-hidden aspect-[16/9] bg-black/20">
                <img src={question.animal.imagen} alt="" className={`w-full h-full ${imageFitClass(question.animal)}`} />
              </div>
            )}
            <h2 className="text-xl md:text-2xl font-black leading-snug">{prompt(question)}</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {question.options.map((option) => {
                const isAnswer = option === question.answer;
                const state = !chosen ? "" : isAnswer ? "border-green-500 bg-green-500/10" : option === chosen ? "border-red-500 bg-red-500/10" : "opacity-50";
                return (
                  <button key={option} onClick={() => answer(option)} disabled={Boolean(chosen)}
                    className={`flex items-center justify-between gap-2 text-left px-4 py-3 rounded-xl border text-sm font-bold transition-colors
                      ${isLight ? "border-stone-200" : "border-white/10"} ${chosen ? "" : "hover:border-amber-500"} ${state}`}>
                    {label(question, option)}
                    {chosen && isAnswer && <Check size={16} className="text-green-500 shrink-0" />}
                    {chosen && option === chosen && !isAnswer && <X size={16} className="text-red-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {chosen && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className={`text-sm font-bold ${chosen === question.answer ? "text-green-500" : "text-red-400"}`}>
                  {chosen === question.answer ? tt.right : tt.wrong.replace("{answer}", label(question, question.answer))}
                </p>
                <div className="flex items-center gap-3">
                  <Link to={animalPath(question.animal?.nombre ?? question.answer)} className="text-xs uppercase font-bold text-amber-500 hover:underline">
                    {tt.seeRecord}
                  </Link>
                  <button onClick={next} className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold uppercase tracking-widest">
                    {step + 1 === TRIVIA_LENGTH ? tt.finish : tt.next}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {finished && (
          <div className={`rounded-2xl border p-6 flex flex-col gap-4 ${card}`}>
            <p className="text-3xl font-black">{tt.result.replace("{n}", score).replace("{total}", TRIVIA_LENGTH)}</p>
            <p className={`text-sm ${muted}`}>{tt.best.replace("{n}", best).replace("{total}", TRIVIA_LENGTH)}</p>
            {score < TRIVIA_LENGTH && (
              <div>
                <p className="text-xs uppercase tracking-widest font-bold mb-2">{tt.review}</p>
                <ul className="flex flex-col gap-1.5 text-sm">
                  {round.map((q, i) => answers[i] !== q.answer && (
                    <li key={i}>
                      {prompt(q)} → <Link to={animalPath(q.animal?.nombre ?? q.answer)} className="font-bold text-amber-500 hover:underline">{label(q, q.answer)}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button onClick={start} className="self-start flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold uppercase tracking-widest">
              <RotateCcw size={14} /> {tt.again}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
