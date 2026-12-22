// src/components/AnimalNickname.jsx
// Apodo de un animal en el idioma activo: en español, el subName de la ficha; en los demás idiomas,
// el apodo de su artículo, cargado bajo demanda.
import { useUser } from "../context/useUser";
import { useArticle } from "../hooks/useArticle";

export default function AnimalNickname({ animal }) {
  const { language } = useUser();
  const spanish = language === "es";
  const { article } = useArticle(spanish ? null : animal, language);
  return spanish ? animal.subName : article?.apodo ?? null;
}
