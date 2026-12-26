// src/components/admin/BetaTab.jsx
// Pestaña «Beta» del panel (solo administradores): correos de quienes se apuntaron en /beta a la prueba
// cerrada de Android. Se copian los pendientes, se pegan en Play Console (Prueba cerrada → Testers →
// lista de correos) y se marcan como añadidos para no copiarlos otra vez.
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Copy, Check, Trash2, RefreshCw } from "lucide-react";
import { ADMIN_URL, adminHeaders } from "../../api/adminApi";
import { BETA } from "../../data/beta";

const BETA_URL = ADMIN_URL.replace(/\/admin$/, "/beta");

export default function BetaTab({ isLight }) {
  const [testers, setTesters] = useState(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const muted = isLight ? "text-stone-400" : "text-[#9a8a74]";
  const card = `rounded-2xl border ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`;
  const button = `inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest border transition-colors disabled:opacity-40
    ${isLight ? "border-stone-200 hover:border-amber-400 text-stone-700" : "border-[#2a2520] hover:border-amber-600/60 text-[#f5e6c8]"}`;

  const load = () => {
    axios.get(`${BETA_URL}/testers`, { headers: adminHeaders() })
      .then((r) => { setTesters(r.data); setError(false); }).catch(() => setError(true));
  };
  useEffect(load, []);

  if (error) return <p className="font-mono text-[11px] text-red-400">Error al cargar</p>;
  if (!testers) return <p className={`font-mono text-[11px] uppercase tracking-widest ${muted}`}>Cargando...</p>;

  const pending = testers.filter((t) => !t.anadido);

  const copyPending = async () => {
    await navigator.clipboard.writeText(pending.map((t) => t.email).join(", "));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const markAdded = async () => {
    await axios.post(`${BETA_URL}/testers/anadidos`, { ids: pending.map((t) => t._id) }, { headers: adminHeaders() });
    load();
  };
  const remove = async (tester) => {
    if (!window.confirm(`¿Borrar ${tester.email} de la lista?`)) return;
    await axios.delete(`${BETA_URL}/testers/${tester._id}`, { headers: adminHeaders() });
    load();
  };

  return (
    <div className="flex flex-col gap-4">
      <div className={`${card} p-5 flex flex-col gap-3`}>
        <p className="font-mono text-[13px] font-black uppercase tracking-widest text-amber-500">
          {testers.length} / {BETA.testers} testers · {pending.length} sin añadir
        </p>
        <p className={`font-mono text-[12px] leading-relaxed ${muted}`}>
          Copia los pendientes y pégalos en Play Console → Prueba cerrada → Testers → tu lista de correos. Después
          márcalos como añadidos. Al terminar la beta, borra la lista: la política de privacidad lo promete.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={copyPending} disabled={!pending.length} className={button}>
            {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? "Copiados" : "Copiar pendientes"}
          </button>
          <button type="button" onClick={markAdded} disabled={!pending.length} className={button}>
            <Check size={13} /> Marcar como añadidos
          </button>
          <button type="button" onClick={load} className={button}><RefreshCw size={13} /> Recargar</button>
        </div>
      </div>

      <div className={`${card} overflow-hidden`}>
        {testers.length === 0 ? (
          <p className={`px-6 py-8 font-mono text-[13px] uppercase tracking-widest text-center ${muted}`}>Nadie se ha apuntado aún</p>
        ) : testers.map((t) => (
          <div key={t._id} className={`flex items-center gap-4 px-5 py-3 border-b last:border-none font-mono text-[12px] ${isLight ? "border-stone-100" : "border-[#1a1816]"}`}>
            <span className={`flex-1 min-w-0 truncate ${isLight ? "text-stone-800" : "text-[#f5e6c8]"}`}>{t.email}</span>
            <span className={`uppercase ${muted}`}>{t.idioma}</span>
            <span className={`hidden sm:inline ${muted}`}>{new Date(t.createdAt).toLocaleDateString("es-ES")}</span>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${t.anadido ? "text-green-500" : "text-amber-500"}`}>
              {t.anadido ? "Añadido" : "Pendiente"}
            </span>
            <button type="button" onClick={() => remove(t)} aria-label={`Borrar ${t.email}`} className="text-red-400 hover:text-red-300">
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
