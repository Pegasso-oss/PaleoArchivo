// src/components/admin/BetaTab.jsx
// Pestaña «Beta» del panel (solo administradores): correos de quienes se apuntaron en /beta a la prueba
// cerrada de Android. Se copian los pendientes, se pegan en Play Console (Prueba cerrada → Testers →
// lista de correos) y se marcan como añadidos para no copiarlos otra vez. También se pueden añadir
// correos a mano (los que llegan por redes o en persona).
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Copy, Check, Trash2, RefreshCw, UserPlus } from "lucide-react";
import { ADMIN_URL, adminHeaders } from "../../api/adminApi";
import { BETA } from "../../data/beta";

const BETA_URL = ADMIN_URL.replace(/\/admin$/, "/beta");

export default function BetaTab({ isLight }) {
  const [testers, setTesters] = useState(null);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");
  const [manualLang, setManualLang] = useState("es");
  const [manualMsg, setManualMsg] = useState(null); // { ok, text }
  const [markMsg, setMarkMsg] = useState(null);     // { ok, text } tras marcar como añadidos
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
    try {
      const r = await axios.post(`${BETA_URL}/testers/anadidos`, { ids: pending.map((t) => t._id) }, { headers: adminHeaders() });
      // El logro solo llega a las cuentas de PaleoArchivo con el mismo correo; el resto se da a mano.
      const { marcados = 0, logros = 0 } = r.data;
      const sinCuenta = marcados - logros;
      setMarkMsg({
        ok: true,
        text: `${marcados} marcado${marcados === 1 ? "" : "s"} · ${logros} cuenta${logros === 1 ? " ha" : "s han"} recibido el logro «Tester de la beta»`
          + (sinCuenta > 0 ? ` · ${sinCuenta} sin cuenta con ese correo (o ya lo tenía${sinCuenta === 1 ? "" : "n"}): dáselo a mano en Usuarios si hace falta` : ""),
      });
      load();
    } catch {
      setMarkMsg({ ok: false, text: "No se han podido marcar" });
    }
  };
  const addManual = async (e) => {
    e.preventDefault();
    try {
      const r = await axios.post(`${BETA_URL}/testers/manual`, { emails: manual, idioma: manualLang }, { headers: adminHeaders() });
      const { nuevos, repetidos, invalidos } = r.data;
      setManualMsg({
        ok: !invalidos.length,
        text: `${nuevos} añadido${nuevos === 1 ? "" : "s"}`
          + (repetidos ? ` · ${repetidos} ya estaba${repetidos === 1 ? "" : "n"}` : "")
          + (invalidos.length ? ` · no válido${invalidos.length === 1 ? "" : "s"}: ${invalidos.join(", ")}` : ""),
      });
      setManual(invalidos.join(", "));
      load();
    } catch (err) {
      setManualMsg({ ok: false, text: err.response?.data?.code === "TOO_LONG" ? "Como mucho 200 correos de una vez" : "No se han podido añadir" });
    }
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
        {markMsg && (
          <p role="status" className={`font-mono text-[11px] leading-relaxed ${markMsg.ok ? "text-green-500" : "text-red-400"}`}>{markMsg.text}</p>
        )}
      </div>

      <form onSubmit={addManual} className={`${card} p-5 flex flex-col gap-3`}>
        <label htmlFor="beta-manual" className="font-mono text-[12px] font-black uppercase tracking-widest text-amber-500">Añadir a mano</label>
        <p className={`font-mono text-[12px] leading-relaxed ${muted}`}>
          Para quien te pase su correo por redes o en persona. Puedes pegar varios, separados por comas, espacios o saltos de línea.
        </p>
        <textarea id="beta-manual" rows={2} value={manual} onChange={(e) => { setManual(e.target.value); setManualMsg(null); }}
          placeholder="nombre@gmail.com, otra@gmail.com" className={`rounded-xl border px-3 py-2.5 font-mono text-[12px] focus:outline-none focus:border-amber-500 ${isLight ? "bg-white border-stone-200 text-stone-800" : "bg-black/30 border-[#2a2520] text-[#f5e6c8]"} resize-y`} />
        <div className="flex flex-wrap items-center gap-2">
          <select aria-label="Idioma" value={manualLang} onChange={(e) => setManualLang(e.target.value)} className={`rounded-xl border px-3 py-2.5 font-mono text-[12px] focus:outline-none focus:border-amber-500 ${isLight ? "bg-white border-stone-200 text-stone-800" : "bg-black/30 border-[#2a2520] text-[#f5e6c8]"} uppercase`}>
            {["es", "en", "fr", "it"].map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <button type="submit" disabled={!manual.trim()} className={button}><UserPlus size={13} /> Añadir</button>
          {manualMsg && (
            <span role="status" className={`font-mono text-[11px] ${manualMsg.ok ? "text-green-500" : "text-red-400"}`}>{manualMsg.text}</span>
          )}
        </div>
      </form>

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
