// src/pages/NovedadesPage.jsx
// Novedades (/novedades): la tarjeta de novedades siempre a mano, desde el menú.
import React from "react";
import { useUser } from "../context/useUser";
import { WhatsNewCard } from "../components/WhatsNew";

export default function NovedadesPage() {
  const { theme } = useUser();
  return (
    <div className={`min-h-screen px-4 pt-10 pb-20 ${theme === "light" ? "bg-[#f5f2ed]" : "bg-[#141210]"}`}>
      <div className="max-w-3xl mx-auto">
        <WhatsNewCard />
      </div>
    </div>
  );
}
