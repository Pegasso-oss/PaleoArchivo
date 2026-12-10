// src/pages/SugerirPage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send, CheckCircle, AlertCircle, Lock, ImagePlus, X, ClipboardCheck, Lightbulb, BarChart3 } from "lucide-react";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import apiClient from "../api/apiClient";
import { useAchievementToast } from "../hooks/useAchievementToast";
import ArchiveHeader, { ArchivePanel } from "../components/ArchiveHeader";
import { allAnimals } from "../data/allData";

const PERIODOS = [
  { era: "Precámbrico", periodos: ["Ediacárico"] },
  { era: "Paleozoico", periodos: ["Cámbrico","Ordovícico","Silúrico","Devónico","Carbonífero","Pérmico"] },
  { era: "Mesozoico",  periodos: ["Triásico","Jurásico","Cretácico"] },
  { era: "Cenozoico",  periodos: ["Paleoceno","Eoceno","Oligoceno","Mioceno","Plioceno","Pleistoceno","Holoceno"] },
];

const ERA_COLOR = { Precámbrico: "#d946ef", Paleozoico: "#6aafc5", Mesozoico: "#6abf6a", Cenozoico: "#cf9a5a" };

// Fichas por período, para orientar hacia los períodos con menos cobertura.
const COVERAGE = PERIODOS.flatMap(({ era, periodos }) =>
  periodos.map(p => ({ era, periodo: p, count: allAnimals.filter(a => a.era === p).length })));
const MAX_COVERAGE = Math.max(...COVERAGE.map(c => c.count));

export default function SugerirPage() {
  const { theme, language } = useUser();
  const { tSection } = useTranslation();
  const s = tSection("suggest");
  const sx = tSection("suggestExtra");
  const periodNames = tSection("periodNames");
  const isLight = theme === "light";
  const token    = localStorage.getItem("token");
  const username = localStorage.getItem("username") || "";
  const showAchievement = useAchievementToast(language);

  const [nombre,  setNombre]  = useState("");
  const [periodo, setPeriodo] = useState("");
  const [fuente,  setFuente]  = useState("");
  const [foto,    setFoto]    = useState(null);   // base64
  const [fotoErr, setFotoErr] = useState("");
  const [status,  setStatus]  = useState(null);
  const [msg,     setMsg]     = useState("");

  const bg          = isLight ? "bg-[#f5f2ed]"   : "bg-[#0c0b0a]";
  const bgCard      = isLight ? "bg-white"         : "bg-[#0f0e0c]";
  const border      = isLight ? "border-stone-200" : "border-[#2a2520]";
  const textPrimary = isLight ? "text-stone-900"   : "text-[#f5e6c8]";
  const textMuted   = isLight ? "text-stone-400"   : "text-[#6b5e4e]";
  const inputBg     = isLight ? "bg-stone-50"      : "bg-[#0c0b0a]";
  const inputFocus  = "focus:border-amber-600 focus:outline-none";

  const handleFoto = (e) => {
    setFotoErr("");
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setFotoErr(sx.imageType); return; }
    if (file.size > 3 * 1024 * 1024) { setFotoErr(sx.imageSize); return; }
    const reader = new FileReader();
    reader.onload = (ev) => setFoto(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!nombre.trim() || !periodo) {
      setStatus("error");
      setMsg(s.validation || "El nombre y el periodo son obligatorios.");
      return;
    }
    setStatus("loading");
    try {
      const res = await apiClient.post("/suggestions", { nombre, periodo, fuente, foto });
      setStatus("ok");
      setMsg(res.data.msg);
      if (res.data.newAchievements?.length) showAchievement(res.data.newAchievements);
      setNombre(""); setPeriodo(""); setFuente(""); setFoto(null);
    } catch (err) {
      setStatus("error");
      setMsg(err.response?.data?.msg || s.sendError || "Error al enviar. Inténtalo de nuevo.");
    }
  };

  const header = (
    <ArchiveHeader
      eyebrow={s.breadcrumb?.split("·").pop()?.trim() || "Sugerir especie"}
      record="SG-01"
      title={s.title || "Sugerir una"}
      accent={s.titleAccent || "especie"}
      lead={s.subtitle}
    />
  );

  const label = (n, text, extra) => (
    <div className="flex items-baseline gap-3 mb-3">
      <span className="text-[11px] font-black text-amber-600">{String(n).padStart(2, "0")}</span>
      <span className={`text-[12px] uppercase tracking-[0.2em] font-bold ${textPrimary}`}>{text}</span>
      {extra && <span className={`text-[11px] ${textMuted}`}>{extra}</span>}
    </div>
  );

  const aside = (
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
            <ArchivePanel title={sx.stepsTitle} icon={ClipboardCheck}>
              <ol className="flex flex-col gap-3">
                {[sx.step1, sx.step2, sx.step3].map((step, i) => (
                  <li key={step} className={`flex gap-3 text-[12px] leading-relaxed ${textPrimary}`}>
                    <span className="w-5 h-5 shrink-0 rounded-full border border-amber-600 text-amber-600 text-[10px] font-black flex items-center justify-center">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </ArchivePanel>
            <ArchivePanel title={sx.tipsTitle} icon={Lightbulb}>
              <ul className="flex flex-col gap-2">
                {[sx.tip1, sx.tip2, sx.tip3].map(tip => (
                  <li key={tip} className={`text-[12px] pl-3 border-l-2 border-amber-600/60 ${textPrimary}`}>{tip}</li>
                ))}
              </ul>
            </ArchivePanel>
            <ArchivePanel title={sx.coverageTitle} icon={BarChart3}>
              <p className={`text-[11px] leading-relaxed mb-3 ${textMuted}`}>{sx.coverageHint}</p>
              <ul className="flex flex-col gap-1.5">
                {COVERAGE.map(({ era, periodo: p, count }) => (
                  <li key={p} className="grid grid-cols-[88px_minmax(0,1fr)_24px] items-center gap-2 text-[10px] uppercase tracking-wide">
                    <span className={textMuted}>{periodNames[p] || p}</span>
                    <span className={`h-1.5 rounded-full overflow-hidden ${isLight ? "bg-stone-100" : "bg-white/[0.06]"}`}>
                      <span className="block h-full rounded-full" style={{ width: `${(count / MAX_COVERAGE) * 100}%`, backgroundColor: ERA_COLOR[era] }} />
                    </span>
                    <span className={`text-right font-bold ${textPrimary}`}>{count}</span>
                  </li>
                ))}
              </ul>
            </ArchivePanel>
          </aside>
  );

  if (!token) {
    return (
      <div className={`min-h-screen font-mono ${bg}`}>
        <div className="max-w-6xl mx-auto px-4 py-8 pb-20">
          {header}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
          <div className={`rounded-2xl border p-8 ${bgCard} ${border}`}>
            <Lock size={28} className="text-amber-600 mb-4" />
            <h2 className={`text-xl font-black uppercase tracking-tight mb-2 ${textPrimary}`}>{s.locked || "Acceso restringido"}</h2>
            <p className={`text-[14px] leading-relaxed mb-6 ${textMuted}`}>{s.lockedDesc || "Necesitas una cuenta para sugerir especies al archivo."}</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link to="/login" className="flex-1 flex items-center justify-center py-3 rounded-xl bg-amber-600 text-[#0c0b0a] text-[12px] uppercase tracking-widest font-black hover:bg-amber-500 transition-all">{s.login || "Iniciar sesión"}</Link>
              <Link to="/register" className={`flex-1 flex items-center justify-center py-3 rounded-xl border text-[12px] uppercase tracking-widest font-bold transition-all ${border} ${textMuted} hover:border-amber-600 hover:text-amber-600`}>{s.register || "Crear cuenta"}</Link>
            </div>
          </div>
          {aside}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen font-mono transition-colors duration-500 ${bg}`}>
      <div className="max-w-6xl mx-auto px-4 py-8 pb-20">
        {header}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] items-start">
          {/* Formulario de campo */}
          <div className={`rounded-2xl border overflow-hidden ${bgCard} ${border}`}>
            <div className={`px-6 py-3.5 border-b flex items-center justify-between gap-3 ${isLight ? "border-stone-100 bg-stone-50" : "border-[#1a1816] bg-[#0c0b0a]"}`}>
              <span className={`text-[11px] uppercase tracking-[0.2em] ${textMuted}`}>
                {s.sendingAs || "Enviando como"} <span className="text-amber-600 font-bold">{username}</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
            </div>

            <div className={`divide-y ${isLight ? "divide-stone-100" : "divide-[#1a1816]"}`}>
              <section className="p-6">
                {label(1, sx.section1, null)}
                <label className={`block text-[11px] uppercase tracking-[0.2em] mb-2 ${textMuted}`}>{s.nameLabel || "Nombre de la especie"} *</label>
                <input value={nombre} onChange={e => setNombre(e.target.value)}
                  placeholder={s.namePlh || "Ej: Therizinosaurus cheloniformis"} maxLength={100}
                  className={`w-full px-4 py-3.5 rounded-xl border text-[15px] italic transition-all ${inputBg} ${border} ${textPrimary} ${inputFocus}`} />
                <span className={`block mt-1.5 text-right text-[11px] ${textMuted}`}>{nombre.length}/100</span>
              </section>

              <section className="p-6">
                {label(2, sx.section2, periodo ? (periodNames[periodo] || periodo) : null)}
                <div className="flex flex-col gap-4">
                  {PERIODOS.map(({ era, periodos }) => (
                    <div key={era}>
                      <p style={{ color: ERA_COLOR[era] }} className="text-[11px] uppercase tracking-widest mb-2">{era}</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
                        {periodos.map(p => (
                          <button key={p} onClick={() => setPeriodo(p)} aria-pressed={periodo === p}
                            style={periodo === p ? { borderColor: ERA_COLOR[era], color: ERA_COLOR[era], background: `${ERA_COLOR[era]}18` } : {}}
                            className={`px-3 py-2.5 rounded-lg border text-[11px] uppercase tracking-wide text-left transition-all
                              ${periodo === p ? "font-bold" : isLight ? "border-stone-200 text-stone-500 hover:border-stone-400" : "border-[#2a2520] text-[#8a7a66] hover:border-[#4a3f32]"}`}>
                            {periodNames[p] || p}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="p-6 flex flex-col gap-5">
                {label(3, sx.section3, `(${s.optional || "opcional"})`)}
                <div>
                  <label className={`block text-[11px] uppercase tracking-[0.2em] mb-2 ${textMuted}`}>{s.sourceLabel || "Fuente científica"}</label>
                  <textarea value={fuente} onChange={e => setFuente(e.target.value)}
                    placeholder={s.sourcePlh || "Ej: Wikipedia, paper DOI, libro de referencia..."} maxLength={400} rows={3}
                    className={`w-full px-4 py-3.5 rounded-xl border text-[14px] transition-all resize-none ${inputBg} ${border} ${textPrimary} ${inputFocus}`} />
                  <span className={`block mt-1.5 text-[11px] ${textMuted}`}>{fuente.length}/400 · {s.sourceHint || "Paper, libro, Wikipedia con referencias, o enlace a fuente primaria"}</span>
                </div>
                <div>
                  <label className={`block text-[11px] uppercase tracking-[0.2em] mb-2 ${textMuted}`}>{s.photoLabel || "Foto de referencia"}</label>
                  {foto ? (
                    <div className="relative w-fit">
                      <img src={foto} alt="preview" className="h-36 rounded-xl object-cover border border-amber-600/40" />
                      <button onClick={() => setFoto(null)} aria-label="X"
                        className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-red-500 flex items-center justify-center text-white hover:bg-red-600 transition-colors">
                        <X size={13} />
                      </button>
                    </div>
                  ) : (
                    <label className={`flex flex-col items-center justify-center gap-2 py-7 rounded-xl border-2 border-dashed cursor-pointer transition-all
                      ${isLight ? "border-stone-200 text-stone-400 hover:border-amber-400 hover:text-amber-600 hover:bg-amber-50"
                                : "border-[#2a2520] text-[#6b5e4e] hover:border-amber-600/50 hover:text-amber-500 hover:bg-amber-600/5"}`}>
                      <ImagePlus size={22} />
                      <span className="text-[11px] uppercase tracking-widest">{s.photoPlh || "Subir imagen · máx. 3 MB"}</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleFoto} />
                    </label>
                  )}
                  {fotoErr && <p className="mt-2 text-[11px] text-red-400">{fotoErr}</p>}
                </div>
              </section>

              <section className="p-6 flex flex-col gap-4">
                {status === "ok" && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30">
                    <CheckCircle size={16} className="text-green-500 shrink-0" />
                    <p className="text-[12px] text-green-500">{msg}</p>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30">
                    <AlertCircle size={16} className="text-red-400 shrink-0" />
                    <p className="text-[12px] text-red-400">{msg}</p>
                  </div>
                )}
                <button onClick={handleSubmit} disabled={status === "loading"}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-amber-600 text-[#0c0b0a] text-[12px] uppercase tracking-widest font-black hover:bg-amber-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                  {status === "loading" ? (
                    <><div className="w-4 h-4 rounded-full border-2 border-black/20 border-t-black animate-spin" />{s.sending || "Enviando..."}</>
                  ) : (
                    <><Send size={14} /> {s.submit || "Enviar sugerencia"}</>
                  )}
                </button>
                <p className={`text-[11px] leading-relaxed ${textMuted}`}>
                  {s.disclaimer || "Las sugerencias son revisadas manualmente. No todas pueden añadirse, pero todas se valoran."}
                </p>
              </section>
            </div>
          </div>

          {aside}
        </div>
      </div>
    </div>
  );
}
