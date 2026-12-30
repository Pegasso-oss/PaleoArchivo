// src/components/admin/RecordEditor.jsx
// Editor de una ficha (v0.11, fase 5): datos de la ficha, coordenadas y artículo en los cuatro idiomas,
// más el resumen del cambio y sus fuentes. Guarda una revisión (borrador), la valida con el catálogo
// entero en el servidor, la envía a revisión y, si quien edita es admin, la publica. Nada cambia en la
// web hasta que una revisión se publica.
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { ArrowLeft, Check, Plus, RefreshCw, Save, Send, ShieldCheck, Trash2, X } from "lucide-react";
import { ARTICLE_LANGUAGES, ARTICLE_SECTIONS } from "../../data/articles";
import { REGIONS } from "../../data/paleomapCoords";
import { catalogApi, adminRole, apiMessage } from "../../api/adminApi";
import { loadPublished, newRecord, PERIOD_FILES, diffRecords, preview, ESTADO_LABELS, ESTADO_COLORS } from "./editorial";

const LANG_NAMES = { es: "Español", en: "English", fr: "Français", it: "Italiano" };
const LONG_FIELDS = new Set(["descripcion"]);

const clone = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
const articleKeys = (article, lang) => {
  const keys = [...(lang === "es" ? [] : ["apodo"]), ...ARTICLE_SECTIONS];
  return [...keys, ...Object.keys(article ?? {}).filter((k) => !keys.includes(k))];
};

function Field({ label, children, hint }) {
  return (
    <label className="flex flex-col gap-1 min-w-0">
      <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a7b66]">{label}</span>
      {children}
      {hint && <span className="font-mono text-[10px] text-red-400">{hint}</span>}
    </label>
  );
}

export default function RecordEditor({ animalId, revisionId, isLight, onClose }) {
  const isAdmin = adminRole() === "admin";
  const [base, setBase] = useState(null);          // versión publicada
  const [draft, setDraft] = useState(null);        // { periodo, ficha, coords, articulos }
  const [jsonText, setJsonText] = useState({});    // campos que no son texto ni número, como JSON editable
  const [jsonErrors, setJsonErrors] = useState({});
  const [resumen, setResumen] = useState("");
  const [fuentes, setFuentes] = useState([{ titulo: "", url: "" }]);
  const [revision, setRevision] = useState(null);
  const [lang, setLang] = useState("es");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState(null);    // { tipo: "ok" | "error", texto }
  const [errors, setErrors] = useState([]);

  const input = `w-full rounded-lg border px-3 py-2 font-mono text-[12px] outline-none focus:border-amber-500/60 ${isLight ? "bg-stone-50 border-stone-200 text-stone-900" : "bg-[#0c0b0a] border-[#2a2520] text-[#f5e6c8]"}`;
  const panel = `rounded-2xl border p-5 md:p-6 ${isLight ? "bg-white border-stone-200" : "bg-[#0f0e0c] border-[#2a2520]"}`;
  const muted = isLight ? "text-stone-400" : "text-[#9a8a74]";
  const heading = `font-mono text-[11px] uppercase tracking-widest font-black text-amber-500 mb-3`;

  // Carga la versión publicada y, si se abre una revisión existente, sus datos.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        // Una ficha que aún no existe (botón «Nueva ficha») parte de una plantilla vacía.
        const published = (await loadPublished(animalId)) ?? newRecord();
        const existing = revisionId ? await catalogApi.revision(revisionId) : null;
        if (cancelled) return;
        const data = existing ? existing.datos : published;
        setBase(published);
        setRevision(existing);
        setDraft({ periodo: data.periodo, ficha: clone(data.ficha), coords: clone(data.coords), articulos: clone(data.articulos) ?? {} });
        setJsonText(Object.fromEntries(Object.entries(data.ficha).filter(([, v]) => v !== null && typeof v === "object").map(([k, v]) => [k, JSON.stringify(v, null, 2)])));
        if (existing) {
          setResumen(existing.resumen || "");
          setFuentes(existing.fuentes?.length ? existing.fuentes : [{ titulo: "", url: "" }]);
          if (existing.estado === "rechazada") setErrors(existing.informe ?? []);
        }
      } catch (err) {
        if (!cancelled) setMessage({ tipo: "error", texto: apiMessage(err) });
      }
    })();
    return () => { cancelled = true; };
  }, [animalId, revisionId]);

  const changes = useMemo(() => (base && draft ? diffRecords(
    { periodo: base.periodo, ficha: base.ficha, coords: base.coords, articulos: base.articulos },
    draft,
  ) : []), [base, draft]);

  if (!draft) {
    return (
      <div className={`${panel} flex items-center gap-3`}>
        {message ? <p className="font-mono text-[12px] text-red-400">{message.texto}</p> : <RefreshCw size={16} className="animate-spin text-amber-500" />}
        <button onClick={onClose} className={`ml-auto font-mono text-[11px] uppercase tracking-widest ${muted}`}>Volver</button>
      </div>
    );
  }

  const editable = !revision || ["borrador", "rechazada"].includes(revision.estado);
  const isNew = base?.origen === "nueva";
  const objectFields = (ficha) => Object.fromEntries(Object.entries(ficha).filter(([, v]) => v !== null && typeof v === "object").map(([k, v]) => [k, JSON.stringify(v, null, 2)]));
  // Rellena la ficha entera desde un JSON { periodo, ficha, coords, articulos, resumen, fuentes }.
  const importJson = (text) => {
    try {
      const data = JSON.parse(text);
      if (!data || typeof data !== "object" || !data.ficha || typeof data.ficha !== "object") throw new Error("Falta «ficha».");
      if (data.periodo && !PERIOD_FILES.includes(data.periodo)) throw new Error(`Período desconocido: ${data.periodo}.`);
      setDraft((d) => ({ periodo: data.periodo ?? d.periodo, ficha: data.ficha, coords: data.coords ?? null, articulos: data.articulos ?? {} }));
      setJsonText(objectFields(data.ficha));
      setJsonErrors({});
      if (typeof data.resumen === "string") setResumen(data.resumen);
      if (Array.isArray(data.fuentes) && data.fuentes.length) setFuentes(data.fuentes);
      setMessage({ tipo: "ok", texto: "JSON cargado. Revisa los datos y guarda el borrador." });
    } catch (err) {
      setMessage({ tipo: "error", texto: `JSON no válido: ${err.message}` });
    }
  };
  const setFicha = (key, value) => setDraft((d) => ({ ...d, ficha: { ...d.ficha, [key]: value } }));
  const setCoord = (key, value) => setDraft((d) => ({ ...d, coords: { ...(d.coords ?? {}), [key]: value } }));
  const setArticle = (key, value) => setDraft((d) => ({ ...d, articulos: { ...d.articulos, [lang]: { ...(d.articulos[lang] ?? {}), [key]: value } } }));
  const setJsonField = (key, text) => {
    setJsonText((t) => ({ ...t, [key]: text }));
    try {
      setFicha(key, JSON.parse(text));
      setJsonErrors((e) => ({ ...e, [key]: null }));
    } catch {
      setJsonErrors((e) => ({ ...e, [key]: "JSON no válido" }));
    }
  };

  const body = () => ({
    animalId, ...draft, resumen,
    fuentes: fuentes.filter((f) => f.titulo.trim() || f.url.trim()).map((f) => ({ titulo: f.titulo.trim(), url: f.url.trim() })),
  });

  // Guarda la revisión (la crea si no existe) y devuelve la guardada.
  const save = async () => {
    if (Object.values(jsonErrors).some(Boolean)) throw new Error("Hay campos con JSON no válido.");
    const saved = revision ? await catalogApi.update(revision._id, body()) : await catalogApi.create(body());
    setRevision(saved);
    return saved;
  };

  const run = async (label, task) => {
    setBusy(label);
    setMessage(null);
    try {
      await task();
    } catch (err) {
      const data = err?.response?.data;
      if (data?.errors) setErrors(data.errors);
      setMessage({ tipo: "error", texto: axios.isAxiosError(err) ? apiMessage(err) : err.message });
      // Los errores de la API (o de conexión) se explican con apiMessage; los propios, como un JSON no válido, con su texto.
    } finally {
      setBusy("");
    }
  };

  const onSave = () => run("save", async () => {
    await save();
    setMessage({ tipo: "ok", texto: "Borrador guardado. La web no cambia hasta que se publique." });
  });

  const onValidate = () => run("validate", async () => {
    const saved = await save();
    const result = await catalogApi.validate(saved._id);
    setErrors(result.errors);
    setMessage(result.ok
      ? { tipo: "ok", texto: "El catálogo entero pasa la validación con este cambio." }
      : { tipo: "error", texto: `${result.errors.length} error(es) de validación.` });
  });

  const onSubmit = (publish) => run(publish ? "publish" : "submit", async () => {
    const saved = await save();
    const sent = await catalogApi.submit(saved._id);
    setRevision(sent);
    if (!publish) {
      setMessage({ tipo: "ok", texto: "Enviada a revisión. Un admin la aprobará o la rechazará." });
      return;
    }
    let result;
    try {
      result = await catalogApi.approve(saved._id);
    } finally {
      // Si no se publica (validación o conflicto), la revisión queda rechazada o en revisión: se recarga.
      if (!result) setRevision(await catalogApi.revision(saved._id).catch(() => sent));
    }
    setRevision(result.revision);
    setErrors([]);
    setMessage({ tipo: "ok", texto: `Publicada como versión ${result.version} (commit ${String(result.commit).slice(0, 7)}). Vercel la desplegará en 1-2 minutos.` });
  });

  const onDelete = () => run("delete", async () => {
    await catalogApi.remove(revision._id);
    onClose();
  });

  const article = draft.articulos[lang] ?? {};

  return (
    <div className="flex flex-col gap-5">
      {/* Cabecera */}
      <div className={panel}>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={onClose} aria-label="Volver al catálogo"
            className={`p-2 rounded-lg ${isLight ? "hover:bg-stone-100 text-stone-500" : "hover:bg-white/5 text-[#8a7b66]"}`}>
            <ArrowLeft size={16} />
          </button>
          <div className="min-w-0 flex-1">
            <p className={`font-mono text-[10px] uppercase tracking-widest ${muted}`}>
              #{animalId} · {isNew ? "ficha nueva" : base?.version ? `versión publicada ${base.version}` : "sin publicar desde el panel (datos de la web)"}
            </p>
            <h2 className={`font-mono text-2xl font-black uppercase italic truncate ${isLight ? "text-stone-900" : "text-[#f5e6c8]"}`}>{draft.ficha.nombre || "Nueva ficha"}</h2>
          </div>
          {revision && (
            <span className={`rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-widest font-black ${ESTADO_COLORS[revision.estado]}`}>
              {ESTADO_LABELS[revision.estado]}
            </span>
          )}
        </div>
        {!editable && (
          <p className={`font-mono text-[11px] mt-3 ${muted}`}>Esta revisión está {ESTADO_LABELS[revision.estado].toLowerCase()}: ya no se puede editar. Para otro cambio, abre la ficha de nuevo.</p>
        )}
      </div>

      <fieldset disabled={!editable || Boolean(busy)} className="flex flex-col gap-5 min-w-0">
        {isNew && (
          <section className={panel}>
            <h3 className={heading}>Ficha nueva</h3>
            <div className="grid gap-3 md:grid-cols-[220px_1fr]">
              <Field label="Período (archivo)">
                <select value={draft.periodo} onChange={(e) => setDraft((d) => ({ ...d, periodo: e.target.value }))} className={input}>
                  {PERIOD_FILES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </Field>
              <Field label="Rellenar desde JSON (opcional)">
                <textarea rows={3} placeholder='{ "periodo": "devonico", "ficha": { … }, "coords": { … }, "articulos": { "es": { … } }, "resumen": "…", "fuentes": [ … ] }'
                  onBlur={(e) => e.target.value.trim() && importJson(e.target.value)} spellCheck={false} className={input} />
              </Field>
            </div>
          </section>
        )}

        {/* Datos de la ficha */}
        <section className={panel}>
          <h3 className={heading}>Datos de la ficha</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {Object.entries(draft.ficha).map(([key, value]) => {
              if (typeof value === "number") {
                return (
                  <Field key={key} label={key}>
                    <input type="number" value={value} onChange={(e) => setFicha(key, e.target.value === "" ? 0 : Number(e.target.value))} className={input} />
                  </Field>
                );
              }
              if (typeof value === "string") {
                return (
                  <Field key={key} label={key}>
                    {LONG_FIELDS.has(key) || value.length > 90
                      ? <textarea value={value} rows={3} onChange={(e) => setFicha(key, e.target.value)} className={input} />
                      : <input value={value} onChange={(e) => setFicha(key, e.target.value)} className={input} />}
                  </Field>
                );
              }
              return (
                <div key={key} className="md:col-span-2">
                  <Field label={`${key} (JSON)`} hint={jsonErrors[key]}>
                    <textarea value={jsonText[key] ?? ""} rows={Math.min(10, (jsonText[key] ?? "").split("\n").length + 1)}
                      onChange={(e) => setJsonField(key, e.target.value)} spellCheck={false} className={input} />
                  </Field>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coordenadas */}
        <section className={panel}>
          <h3 className={heading}>Yacimiento en el mapa</h3>
          <div className="grid gap-3 md:grid-cols-4">
            <Field label="Longitud"><input type="number" step="any" value={draft.coords?.lon ?? ""} onChange={(e) => setCoord("lon", Number(e.target.value))} className={input} /></Field>
            <Field label="Latitud"><input type="number" step="any" value={draft.coords?.lat ?? ""} onChange={(e) => setCoord("lat", Number(e.target.value))} className={input} /></Field>
            <Field label="Región">
              <select value={draft.coords?.region ?? ""} onChange={(e) => setCoord("region", e.target.value)} className={input}>
                <option value="" disabled>Elige una región</option>
                {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </Field>
            <Field label="Yacimiento"><input value={draft.coords?.site ?? ""} onChange={(e) => setCoord("site", e.target.value)} className={input} /></Field>
          </div>
        </section>

        {/* Artículo */}
        <section className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h3 className={`${heading} mb-0`}>Artículo</h3>
            <div role="tablist" aria-label="Idioma del artículo" className="flex gap-1">
              {ARTICLE_LANGUAGES.map((l) => (
                <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => setLang(l)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11px] uppercase tracking-widest font-black ${lang === l ? "bg-amber-500 text-stone-950" : isLight ? "bg-stone-100 text-stone-500" : "bg-white/5 text-[#8a7b66]"}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <p className={`font-mono text-[10px] mb-3 ${muted}`}>{LANG_NAMES[lang]} · mínimo 250 caracteres por sección · enlaces a otras fichas con [[Nombre]]</p>
          <div className="flex flex-col gap-3">
            {articleKeys(article, lang).map((key) => {
              const value = article[key] ?? "";
              return (
                <Field key={`${lang}-${key}`} label={`${key}${key === "apodo" ? "" : ` · ${value.length} caracteres`}`}>
                  {key === "apodo"
                    ? <input value={value} onChange={(e) => setArticle(key, e.target.value)} className={input} />
                    : <textarea value={value} rows={5} onChange={(e) => setArticle(key, e.target.value)} className={`${input} leading-relaxed`} />}
                </Field>
              );
            })}
          </div>
        </section>

        {/* El cambio */}
        <section className={panel}>
          <h3 className={heading}>El cambio</h3>
          <div className="flex flex-col gap-3">
            <Field label="Resumen (sale en el historial público)">
              <input value={resumen} maxLength={300} onChange={(e) => setResumen(e.target.value)} placeholder="Longitud corregida según Evans et al. (2020)" className={input} />
            </Field>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8a7b66]">Fuentes del cambio (al menos una para enviarlo)</span>
              {fuentes.map((f, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-2">
                  <input aria-label="Título de la fuente" value={f.titulo} placeholder="Título" onChange={(e) => setFuentes((list) => list.map((x, j) => (j === i ? { ...x, titulo: e.target.value } : x)))} className={input} />
                  <input aria-label="URL de la fuente" value={f.url} placeholder="https://doi.org/…" onChange={(e) => setFuentes((list) => list.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} className={input} />
                  <button type="button" aria-label="Quitar fuente" onClick={() => setFuentes((list) => (list.length > 1 ? list.filter((_, j) => j !== i) : [{ titulo: "", url: "" }]))}
                    className={`p-2 rounded-lg shrink-0 ${isLight ? "text-stone-400 hover:bg-red-50 hover:text-red-500" : "text-[#9a8a74] hover:bg-red-500/10 hover:text-red-400"}`}>
                    <X size={15} />
                  </button>
                </div>
              ))}
              <button type="button" onClick={() => setFuentes((list) => [...list, { titulo: "", url: "" }])}
                className="self-start inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-amber-500 hover:text-amber-400">
                <Plus size={13} /> Añadir fuente
              </button>
            </div>
          </div>
        </section>
      </fieldset>

      {/* Qué cambia */}
      <section className={panel}>
        <h3 className={heading}>Qué cambia respecto a lo publicado ({changes.length})</h3>
        {changes.length === 0 ? (
          <p className={`font-mono text-[12px] ${muted}`}>Aún no hay cambios.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {changes.map((c) => (
              <li key={c.ruta} className="font-mono text-[11px] leading-relaxed">
                <span className="text-amber-500 font-black">{c.ruta}</span>
                <span className="block text-red-400 line-through break-words">{preview(c.antes)}</span>
                <span className="block text-emerald-500 break-words">{preview(c.despues)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Errores de validación */}
      {errors.length > 0 && (
        <section className={`${panel} border-red-500/40`}>
          <h3 className="font-mono text-[11px] uppercase tracking-widest font-black text-red-400 mb-3">Validación: {errors.length} error(es)</h3>
          <ul className="flex flex-col gap-1.5">
            {errors.map((e, i) => (
              <li key={i} className="font-mono text-[11px] text-red-400">✕ [{e.grupo}] {e.nombre ? `${e.nombre}: ` : ""}{e.message}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Acciones */}
      <div className={`${panel} flex flex-col gap-3 sticky bottom-3`}>
        {message && (
          <p role="status" className={`font-mono text-[12px] ${message.tipo === "ok" ? "text-emerald-500" : "text-red-400"}`}>{message.texto}</p>
        )}
        {editable && (
          <div className="flex flex-wrap gap-2">
            <ActionButton icon={Save} label="Guardar borrador" busy={busy === "save"} disabled={Boolean(busy)} onClick={onSave} isLight={isLight} />
            <ActionButton icon={ShieldCheck} label="Validar" busy={busy === "validate"} disabled={Boolean(busy)} onClick={onValidate} isLight={isLight} />
            <ActionButton icon={Send} label="Enviar a revisión" busy={busy === "submit"} disabled={Boolean(busy)} onClick={() => onSubmit(false)} isLight={isLight} />
            {isAdmin && (
              <ActionButton icon={Check} label="Publicar" primary busy={busy === "publish"} disabled={Boolean(busy)} onClick={() => onSubmit(true)} isLight={isLight} />
            )}
            {revision && (
              <ActionButton icon={Trash2} label="Borrar revisión" danger busy={busy === "delete"} disabled={Boolean(busy)} onClick={onDelete} isLight={isLight} />
            )}
          </div>
        )}
        <p className={`font-mono text-[10px] leading-relaxed ${muted}`}>
          Validar y publicar comprueban el catálogo entero con el cambio aplicado. Publicar hace un commit en GitHub y la web se actualiza en 1-2 minutos.
          {isAdmin && " Si publicas tu propio cambio, queda marcado como autoaprobado en el historial."}
        </p>
      </div>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, busy, disabled, primary, danger, isLight }) {
  const tone = primary
    ? "bg-amber-500 hover:bg-amber-400 text-stone-950 border-amber-500"
    : danger
      ? isLight ? "border-red-200 text-red-500 hover:bg-red-50" : "border-red-500/30 text-red-400 hover:bg-red-500/10"
      : isLight ? "border-stone-200 text-stone-600 hover:bg-stone-100" : "border-[#2a2520] text-[#c8b89a] hover:bg-white/5";
  return (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-mono text-[11px] uppercase tracking-widest font-black transition-colors disabled:opacity-50 ${tone}`}>
      {busy ? <RefreshCw size={13} className="animate-spin" /> : <Icon size={13} />} {label}
    </button>
  );
}
