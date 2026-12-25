// src/components/OfflinePhotos.jsx
// "Fotos sin conexión" (v0.12), en Archivo completo: guarda de una vez la foto principal de cada ficha
// para verlas sin conexión (data/offlinePhotos.js). Es opcional porque ocupa espacio: unos 50 MB (474 fotos en diciembre de 2026).
// Solo aparece en la web con el service worker activo; en la primera visita aún no lo está.
import { useEffect, useRef, useState } from "react";
import { Download, Check, Square } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";
import { useUser } from "../context/useUser";
import { offlinePhotosSupported, savePhotos } from "../data/offlinePhotos";

const megabytes = (bytes, language) => (bytes / 1024 / 1024).toLocaleString(language, { maximumFractionDigits: 1 });

export default function OfflinePhotos({ isLight }) {
  const t = useTranslation().tSection("offlinePhotos");
  const { language } = useUser();
  const [supported, setSupported] = useState(offlinePhotosSupported);
  const [progress, setProgress] = useState(null);
  const [status, setStatus] = useState("idle");   // idle | saving | done | error
  const abort = useRef(null);

  // El service worker puede tomar el control un momento después de cargar la página.
  useEffect(() => {
    const onChange = () => setSupported(offlinePhotosSupported());
    navigator.serviceWorker?.addEventListener?.("controllerchange", onChange);
    return () => {
      navigator.serviceWorker?.removeEventListener?.("controllerchange", onChange);
      abort.current?.abort();
    };
  }, []);

  if (!supported) return null;

  const start = async () => {
    abort.current = new AbortController();
    setStatus("saving");
    setProgress(null);
    try {
      const result = await savePhotos({ onProgress: setProgress, signal: abort.current.signal });
      setProgress(result);
      setStatus(abort.current.signal.aborted ? "idle" : "done");
    } catch (err) {
      setStatus(err.name === "AbortError" ? "idle" : "error");
    }
  };
  const stop = () => abort.current?.abort();

  const muted = isLight ? "text-stone-600" : "text-stone-400";
  const pct = progress?.total ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <section aria-labelledby="fotos-sin-conexion" className={`max-w-5xl rounded-2xl border px-6 py-5 mb-6 ${isLight ? "bg-white border-stone-200" : "bg-white/5 border-white/10"}`}>
      <h2 id="fotos-sin-conexion" className="text-[10px] uppercase tracking-[0.15em] font-bold mb-2 text-amber-600">{t.title}</h2>
      <p className={`text-sm leading-relaxed mb-4 ${isLight ? "text-stone-700" : "text-stone-300"}`}>{t.intro}</p>

      {status === "saving" && (
        <div className="mb-4" role="status" aria-live="polite">
          <div className={`h-1.5 rounded-full overflow-hidden mb-2 ${isLight ? "bg-stone-200" : "bg-white/10"}`}>
            <div className="h-full bg-amber-500 transition-[width]" style={{ width: `${pct}%` }} />
          </div>
          <p className={`text-[12px] ${muted}`}>
            {progress ? t.progress.replace("{done}", progress.done).replace("{total}", progress.total).replace("{mb}", megabytes(progress.bytes, language)) : t.preparing}
          </p>
        </div>
      )}
      {status === "done" && progress && (
        <p role="status" className={`text-[12px] mb-4 flex items-start gap-2 ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
          <Check size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            {t.done.replace("{n}", progress.saved + progress.already).replace("{mb}", megabytes(progress.bytes, language))}
            {progress.failed > 0 && ` ${t.failed.replace("{n}", progress.failed)}`}
            {progress.other > 0 && ` ${t.other.replace("{n}", progress.other)}`}
          </span>
        </p>
      )}
      {status === "error" && <p role="alert" className="text-[12px] mb-4 text-red-500">{t.error}</p>}

      {status === "saving" ? (
        <button type="button" onClick={stop}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-[12px] uppercase tracking-widest font-bold ${isLight ? "border-stone-300 text-stone-700 hover:bg-stone-100" : "border-white/20 text-stone-200 hover:bg-white/10"}`}>
          <Square size={12} aria-hidden="true" /> {t.stop}
        </button>
      ) : (
        <button type="button" onClick={start}
          className="inline-flex items-center gap-2 rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-2 text-[12px] uppercase tracking-widest font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-500/20"
          style={isLight ? undefined : { color: "#fbbf24" }}>
          <Download size={13} aria-hidden="true" /> {status === "done" ? t.again : t.save}
        </button>
      )}
    </section>
  );
}
