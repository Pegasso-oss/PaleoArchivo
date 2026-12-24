// src/hooks/useAchievementToast.js
import { useCallback } from "react";
import { useTranslation } from "./useTranslation";

export function useAchievementToast() {
  const achT = useTranslation().tSection("achievements");
  const show = useCallback((newAchievements) => {
    if (!newAchievements?.length) return;

    newAchievements.forEach((id, i) => {
      setTimeout(() => {
        const name = achT[id].name;
        const label = achT.unlocked;

        // Crear toast DOM directamente para no depender del estado de ningún componente
        const toast = document.createElement("div");
        toast.style.cssText = `
          position: fixed;
          bottom: ${80 + i * 80}px;
          left: 50%;
          transform: translateX(-50%) translateY(20px);
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          background: #1a1614;
          border: 1px solid rgba(251,191,36,0.4);
          border-radius: 14px;
          font-family: monospace;
          z-index: 9999;
          opacity: 0;
          transition: opacity 0.3s ease, transform 0.3s ease;
          min-width: 220px;
          max-width: 320px;
        `;

        const img = document.createElement("img");
        img.src = `/achievements/${id}.webp`;
        img.style.cssText = "width:40px;height:40px;object-fit:contain;flex-shrink:0;";
        img.onerror = () => { img.style.display = "none"; };

        const text = document.createElement("div");
        text.innerHTML = `
          <p style="font-size:9px;text-transform:uppercase;letter-spacing:0.15em;color:#f59e0b;margin:0 0 3px;">${label}</p>
          <p style="font-size:13px;font-weight:900;text-transform:uppercase;color:#fef3c7;margin:0;">${name}</p>
        `;

        toast.appendChild(img);
        toast.appendChild(text);
        document.body.appendChild(toast);

        // Animar entrada
        requestAnimationFrame(() => {
          toast.style.opacity = "1";
          toast.style.transform = "translateX(-50%) translateY(0)";
        });

        // Eliminar tras 3.5s
        setTimeout(() => {
          toast.style.opacity = "0";
          toast.style.transform = "translateX(-50%) translateY(20px)";
          setTimeout(() => toast.remove(), 300);
        }, 3500);
      }, i * 400);
    });
  }, [achT]);

  return show;
}