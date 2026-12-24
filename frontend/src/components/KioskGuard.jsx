// src/components/KioskGuard.jsx
// En modo quiosco (data/kiosk.js), vuelve a la portada si nadie toca la pantalla durante
// KIOSK_IDLE_MINUTES. Fuera del modo quiosco no hace nada.
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useKiosk } from "../hooks/useKiosk";
import { KIOSK_IDLE_MINUTES } from "../data/kiosk";

const ACTIVITY = ["pointerdown", "keydown", "wheel", "touchstart", "scroll"];

export default function KioskGuard() {
  const kiosk = useKiosk();
  const navigate = useNavigate();

  useEffect(() => {
    if (!kiosk) return undefined;
    let timer;
    const reset = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        navigate("/");
        window.scrollTo(0, 0);
      }, KIOSK_IDLE_MINUTES * 60 * 1000);
    };
    reset();
    ACTIVITY.forEach((type) => window.addEventListener(type, reset, { passive: true }));
    return () => {
      clearTimeout(timer);
      ACTIVITY.forEach((type) => window.removeEventListener(type, reset));
    };
  }, [kiosk, navigate]);

  return null;
}
