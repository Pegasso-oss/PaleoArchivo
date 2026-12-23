// src/components/NameRoots.jsx
// Raíces del nombre de la ficha (saurus = lagarto…), cada una enlazada a su entrada del diccionario.
import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../hooks/useTranslation";
import { rootsOf } from "../data/nameRoots";

export default function NameRoots({ animal, language, hex, isLight }) {
  const rt = useTranslation().tSection("roots");
  const roots = rootsOf(animal);
  if (!roots.length) return null;
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] ${isLight ? "text-stone-500" : "text-stone-400"}`}>
      <span className="uppercase tracking-widest">{rt.inName}</span>
      {roots.map((r) => (
        <Link key={r.id} to={`/raices?raiz=${r.id}`} className="hover:underline">
          <span className="font-bold" style={{ color: hex }}>{r.id}</span> = {r.meaning[language]}
        </Link>
      ))}
    </p>
  );
}
