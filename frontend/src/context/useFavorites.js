// src/context/useFavorites.js
import { useContext } from "react";
import { FavoritesContext } from "./contexts";

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites debe usarse dentro de un FavoritesProvider");
  }
  return context;
};
