// src/components/LinkedText.jsx
// Párrafo con enlaces escritos como [texto](/ruta) (dentro de la web) o [texto](https://…) (fuera).
// Lo usan Novedades, la bienvenida y la política de privacidad, cuyos textos viven en archivos de datos.
import React from "react";
import { Link } from "react-router-dom";

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const LINK_CLASS = "text-amber-500 font-semibold hover:underline";

export default function LinkedText({ text, onNavigate }) {
  const parts = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    parts.push(text.slice(last, match.index));
    const [, label, href] = match;
    parts.push(href.startsWith("/")
      ? <Link key={match.index} to={href} onClick={onNavigate} className={LINK_CLASS}>{label}</Link>
      : <a key={match.index} href={href} target="_blank" rel="noreferrer" className={LINK_CLASS}>{label}</a>);
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <p>{parts}</p>;
}
