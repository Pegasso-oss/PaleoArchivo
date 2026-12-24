// src/hooks/useKiosk.js
// true mientras el modo quiosco está activo en este dispositivo (data/kiosk.js).
import { useSyncExternalStore } from "react";
import { isKiosk, onKioskChange } from "../data/kiosk";

export const useKiosk = () => useSyncExternalStore(onKioskChange, isKiosk, () => false);
