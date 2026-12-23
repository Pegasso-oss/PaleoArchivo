// src/pages/NovedadesPage.jsx
// /novedades ya no es una página: las novedades se abren encima de la página actual (WhatsNewPopup).
// Esta ruta queda para enlaces antiguos: abre la tarjeta y lleva a la portada.
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { openWhatsNew } from "../components/openWhatsNew";

export default function NovedadesPage() {
  useEffect(() => { openWhatsNew(); }, []);
  return <Navigate to="/" replace />;
}
