// src/hooks/speech.js
// Lectura en voz alta con la síntesis de voz del navegador, compartida por «Escuchar la ficha»
// (ListenButtons) y los relatos de cada período (PeriodStory). El texto se lee frase a frase, porque
// algunos navegadores cortan los enunciados largos.
import { plainText } from "../data/articles";

const VOICE_LANG = { es: "es-ES", en: "en-GB", fr: "fr-FR", it: "it-IT" };

export const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;

// Voz del idioma pedido, si el sistema tiene una; si no, el navegador elige con `lang`.
function voiceFor(language) {
  const prefix = VOICE_LANG[language].slice(0, 2);
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? null;
}

export function speak(texts, language, onEnd) {
  const synth = window.speechSynthesis;
  synth.cancel();
  const voice = voiceFor(language);
  texts.forEach((text, i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = VOICE_LANG[language];
    if (voice) u.voice = voice;
    // Al terminar, o si se corta (otra lectura la cancela), se avisa para quitar el estado de «leyendo».
    if (i === texts.length - 1) { u.onend = onEnd; u.onerror = onEnd; }
    synth.speak(u);
  });
}

export function stopSpeaking() {
  if (speechSupported) window.speechSynthesis.cancel();
}

// Frases del texto, sin el marcado de enlaces. Se corta tras el punto seguido de espacio, para no partir
// números como «3.5».
export const sentences = (text) => plainText(text).split(/(?<=[.!?…])\s+/).map((s) => s.trim()).filter(Boolean);
