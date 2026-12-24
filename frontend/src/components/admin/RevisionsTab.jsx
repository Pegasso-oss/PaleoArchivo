// src/components/admin/RevisionsTab.jsx
// Pestaña "Revisiones" del panel (v0.11, fase 5): estado del sistema editorial, cola de cambios en
// revisión (aprobar o rechazar, solo admin) e historial de todas las revisiones, filtrable por estado.
import React, { useCallback, useEffect, useState } from "react";
import { Check, ExternalLink, GitCommit, Pencil, RefreshCw, ShieldAlert, ShieldCheck, X } from "lucide-react";
import { catalogApi, adminRole, apiMessage } from "../../api/adminApi";
import { ESTADO_LABELS, ESTADO_COLORS } from "./editorial";

const REPO_URL = "https://github.com/Pegasso-oss/PaleoArchivo/commit/";
const FILTERS = ["en_revision", "borrador", "rechazada", "publicada", ""];

const date = (value) => (value ? new Date(value).toLocaleString("es", { dateStyle: "medium", timeStyle: "short" }) : "");

function StatusPanel({ status, error, isLight, muted, panel }) {
  const rows = status ? [
    { ok: status.herramientas?.ok, label: "Validador y generador del catálogo", detail: status.herramientas?.ok ? "El servidor los carga desde frontend/." : `El servidor no ve la carpeta frontend/ (${status.carpetaFrontend}). En Render, pon la raíz del repositorio como carpeta raíz del servicio.` },
    { ok: status.github, label: "Publicación en GitHub", detail: status.github ? "GITHUB_TOKEN y GITHUB_REPO configurados." : "Falta GITHUB_TOKEN o GITHUB_REPO en Render." },
    { ok: typeof status.fichasEnMongo === "number" && status.fichasEnMongo > 0, label: "Catálogo en Mongo", detail: typeof status.fichasEnMongo === "number" ? (status.fichasEnMongo > 0 ? `${status.fichasEnMongo} fichas importadas.` : "Vacío: hasta importar el catálogo (fase 6) se puede editar y validar, pero no publicar.") : "No se pudo consultar." },
  ] : [];
  return (
    <div className={panel}>
      <p className="font-mono text-[11px] uppercase tracking-widest font-black text-amber-500 mb-3">Estado del sistema editorial</p>
      {error && <p className="font-mono text-[12px] text-red-400">{error}</p>}
      {!status && !error && <RefreshCw size={15} className="animate-spin text-amber-500" />}
      <ul className="flex flex-col gap-2.5">
        {rows.map((r) => {
          const Icon = r.ok ? ShieldCheck : ShieldAlert;
          return (
            <li key={r.label} className="flex gap-2.5">
              <Icon size={16} className={`shrink-0 mt-0.5 ${r.ok ? "text-emerald-500" : "text-red-400"}`} />
              <div>
                <p className={`font-mono text-[12px] font-black uppercase ${isLight ? "text-stone-700" : "text-[#f5e6c8]"}`}>{r.label}</p>
                <p className={`font-mono text-[11px] leading-relaxed ${muted}`}>{r.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function RevisionsTab({ isLight, onOpen }) {
  const isAdmin = adminRole() === "admin";
  const [status, setStatus] = useState(null);
  const [statusError, setStatusError] = useState("");
  const [filter, setFilter] = useState("en_revision");
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");
  const [rejecting, setRejecting] = useState(null);   // { id, motivo }
  const [notice, setNotice] = useState(null);         // { id, tipo, texto }

  const muted = isLight ? "text-stone-400" : "text-[#6b5e4e]";
  const panel = `rounded-2xl border p-5 md:p-6 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`;
  const input = `w-full rounded-lg border px-3 py-2 font-mono text-[12px] outline-none ${isLight ? "bg-stone-50 border-stone-200 text-stone-900" : "bg-[#0c0b0a] border-[#2a2520] text-[#f5e6c8]"}`;

  const load = useCallback(() => {
    setList(null);
    setError("");
    catalogApi.revisions(filter ? { estado: filter } : {}).then(setList).catch((err) => setError(apiMessage(err)));
  }, [filter]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    catalogApi.status().then(setStatus).catch((err) => setStatusError(apiMessage(err)));
  }, []);

  const approve = async (rev) => {
    setBusyId(rev._id);
    setNotice(null);
    try {
      const result = await catalogApi.approve(rev._id);
      setNotice({ id: rev._id, tipo: "ok", texto: `Publicada como versión ${result.version}.` });
      load();
    } catch (err) {
      const errors = err?.response?.data?.errors;
      setNotice({ id: rev._id, tipo: "error", texto: errors ? `${apiMessage(err)}: ${errors.slice(0, 3).map((e) => e.message).join(" · ")}` : apiMessage(err) });
      if (errors) load();
    } finally {
      setBusyId("");
    }
  };

  const reject = async () => {
    if (!rejecting?.motivo.trim()) return;
    setBusyId(rejecting.id);
    try {
      await catalogApi.reject(rejecting.id, rejecting.motivo.trim());
      setRejecting(null);
      load();
    } catch (err) {
      setNotice({ id: rejecting.id, tipo: "error", texto: apiMessage(err) });
    } finally {
      setBusyId("");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <StatusPanel status={status} error={statusError} isLight={isLight} muted={muted} panel={panel} />

      <div className={`rounded-2xl border overflow-hidden ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
        <div className={`p-4 md:p-5 border-b flex flex-wrap items-center gap-2 ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
          {FILTERS.map((f) => (
            <button key={f || "todas"} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-widest font-black ${filter === f ? "bg-amber-500 text-stone-950" : isLight ? "bg-stone-100 text-stone-500" : "bg-white/5 text-[#8a7b66]"}`}>
              {f ? ESTADO_LABELS[f] : "Todas"}
            </button>
          ))}
          <button onClick={load} aria-label="Recargar" className={`ml-auto p-2 rounded-lg ${muted}`}><RefreshCw size={14} /></button>
        </div>

        {error && <p className="px-6 py-6 font-mono text-[12px] text-red-400">{error}</p>}
        {!list && !error && <div className="px-6 py-8"><RefreshCw size={16} className="animate-spin text-amber-500" /></div>}
        {list && list.length === 0 && (
          <p className={`px-6 py-10 text-center font-mono text-[12px] uppercase tracking-widest ${muted}`}>
            {filter === "en_revision" ? "No hay cambios esperando revisión" : "No hay revisiones con este filtro"}
          </p>
        )}
        {list && list.length > 0 && (
          <ul className={isLight ? "divide-y divide-stone-100" : "divide-y divide-[#1a1816]"}>
            {list.map((rev) => (
              <li key={rev._id} className="px-4 md:px-5 py-4 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-md px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest font-black ${ESTADO_COLORS[rev.estado]}`}>{ESTADO_LABELS[rev.estado]}</span>
                  <span className={`font-mono text-[10px] ${muted}`}>#{rev.animalId}</span>
                  <p className={`font-mono text-[13px] font-black uppercase ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{rev.datos?.ficha?.nombre}</p>
                  {rev.autoaprobada && <span className="rounded-md px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest bg-sky-500/15 text-sky-400">Autoaprobada</span>}
                  <span className={`ml-auto font-mono text-[10px] ${muted}`}>{date(rev.publicadaEn || rev.creadaEn)}</span>
                </div>
                <p className={`font-mono text-[12px] ${isLight ? "text-stone-600" : "text-[#c8b89a]"}`}>{rev.resumen || <span className={muted}>Sin resumen</span>}</p>
                {rev.fuentes?.length > 0 && (
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {rev.fuentes.map((f) => (
                      <a key={f.url} href={f.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 font-mono text-[10px] hover:underline ${muted}`}>
                        {f.titulo} <ExternalLink size={9} />
                      </a>
                    ))}
                  </div>
                )}
                {rev.estado === "rechazada" && rev.informe?.length > 0 && (
                  <p className="font-mono text-[11px] text-red-400">✕ {rev.informe.slice(0, 3).map((e) => e.message).join(" · ")}{rev.informe.length > 3 ? ` (+${rev.informe.length - 3})` : ""}</p>
                )}
                {notice?.id === rev._id && (
                  <p role="status" className={`font-mono text-[11px] ${notice.tipo === "ok" ? "text-emerald-500" : "text-red-400"}`}>{notice.texto}</p>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <SmallButton icon={Pencil} label={["borrador", "rechazada"].includes(rev.estado) ? "Abrir y editar" : "Ver"} onClick={() => onOpen(rev.animalId, rev._id)} isLight={isLight} />
                  {isAdmin && rev.estado === "en_revision" && (
                    <>
                      <SmallButton icon={Check} label="Aprobar y publicar" primary busy={busyId === rev._id} onClick={() => approve(rev)} isLight={isLight} />
                      <SmallButton icon={X} label="Rechazar" danger onClick={() => setRejecting({ id: rev._id, motivo: "" })} isLight={isLight} />
                    </>
                  )}
                  {rev.commit && (
                    <a href={`${REPO_URL}${rev.commit}`} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1 font-mono text-[10px] hover:underline ${muted}`}>
                      <GitCommit size={12} /> {rev.commit.slice(0, 7)}
                    </a>
                  )}
                </div>
                {rejecting?.id === rev._id && (
                  <div className="flex flex-col md:flex-row gap-2">
                    <input autoFocus value={rejecting.motivo} onChange={(e) => setRejecting({ ...rejecting, motivo: e.target.value })}
                      placeholder="Motivo del rechazo (lo verá quien hizo el cambio)" aria-label="Motivo del rechazo" className={input} />
                    <SmallButton icon={X} label="Confirmar rechazo" danger busy={busyId === rev._id} onClick={reject} isLight={isLight} />
                    <SmallButton label="Cancelar" onClick={() => setRejecting(null)} isLight={isLight} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function SmallButton({ icon: Icon, label, onClick, busy, primary, danger, isLight }) {
  const tone = primary
    ? "bg-amber-500 hover:bg-amber-400 text-stone-950 border-amber-500"
    : danger
      ? isLight ? "border-red-200 text-red-500 hover:bg-red-50" : "border-red-500/30 text-red-400 hover:bg-red-500/10"
      : isLight ? "border-stone-200 text-stone-600 hover:bg-stone-100" : "border-[#2a2520] text-[#c8b89a] hover:bg-white/5";
  return (
    <button type="button" onClick={onClick} disabled={busy}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-[10px] uppercase tracking-widest font-black transition-colors disabled:opacity-50 shrink-0 ${tone}`}>
      {busy ? <RefreshCw size={12} className="animate-spin" /> : Icon && <Icon size={12} />} {label}
    </button>
  );
}
