// src/hooks/useArticle.js
// Artículo de una ficha en el idioma activo, cargado bajo demanda. `article` es null mientras carga
// o si la ficha aún no tiene artículo (las fichas se redactan por lotes de período).
import { useEffect, useState } from "react";
import { loadArticle } from "../data/articles";

export function useArticle(animal, language) {
  const [state, setState] = useState({ key: null, article: null });
  const key = animal ? `${language}:${animal.id}` : null;

  useEffect(() => {
    if (!animal) return undefined;
    let active = true;
    loadArticle(animal, language).then((article) => {
      if (active) setState({ key: `${language}:${animal.id}`, article });
    });
    return () => { active = false; };
  }, [animal, language]);

  const ready = state.key === key;
  return { article: ready ? state.article : null, loading: !ready };
}
