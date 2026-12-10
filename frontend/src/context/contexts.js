// src/context/contexts.js
// Objetos de contexto compartidos. Los providers viven en sus propios .jsx
// y los hooks de acceso (useUser, useFavorites, useTimeline) en archivos aparte,
// para que Fast Refresh funcione (cada .jsx exporta solo componentes).
import { createContext } from "react";

export const UserContext = createContext(null);
export const FavoritesContext = createContext(null);
export const TimelineContext = createContext(null);
