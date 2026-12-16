// src/pages/DinoDetailPage.jsx
import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { allAnimals } from "../data/allData";
import { useFavorites } from "../context/useFavorites";
import { useUser } from "../context/useUser";
import { useTranslation } from "../hooks/useTranslation";
import apiClient from "../api/apiClient";
import Toast from "../components/Toast";
import {
  Ruler, Utensils, Skull, ArrowsUpFromLine,
  Star, Pickaxe, FlaskConical, Layers, Clock,
  Dna, MapPin, Swords, BookOpen, ChevronDown, ExternalLink, Scale, AlertTriangle,
} from "lucide-react";
import { getDietConfig, getDietLabel } from "../data/dietConfig";
import useTranslatedDescription from "../hooks/useTranslatedDescription";
import useTranslatedSubName from "../hooks/useTranslatedSubName";
import { useAchievementToast } from "../hooks/useAchievementToast";
import AnimalMap from "../components/AnimalMap";
import AnimalNotes from "../components/AnimalNotes";
import SizeScale from "../components/SizeScale";
import { formatMeasure } from "../data/sizeUtils";
import { imageFitClass } from "../data/imageFit";
import { getExtinctionEndingPeriod } from "../data/extinctionData";
import { getAnimalCoords } from "../data/paleomapCoords";
import { getRelatedAnimals } from "../data/relatedAnimals";
import { animalPath, animalColor, cladeLabel } from "../data/taxonomy";
import KinshipCladogram from "../components/KinshipCladogram";

const MotionDiv = motion.div;

const getRivalText = (dino, rival, language) => {
  const texts = {
    es: { presa: `${rival.nombre} era una presa habitual de`, depredador: `${rival.nombre} cazaba activamente a`, competidor: `${rival.nombre} competía por los mismos recursos que` },
    en: { presa: `${rival.nombre} was regular prey for`, depredador: `${rival.nombre} actively hunted`, competidor: `${rival.nombre} competed for resources with` },
    fr: { presa: `${rival.nombre} était une proie habituelle de`, depredador: `${rival.nombre} chassait activement`, competidor: `${rival.nombre} était en compétition avec` },
    it: { presa: `${rival.nombre} era una preda abituale di`, depredador: `${rival.nombre} cacciava attivamente`, competidor: `${rival.nombre} competeva per le risorse con` },
  };
  return (texts[language] || texts.es)[rival.rol] || texts.es[rival.rol];
};

const RIVAL_STYLE = {
  presa:      { border: "border-blue-500/40",   bg: "bg-blue-500/5",   text: "text-blue-400",   label: { es: "PRESA", en: "PREY", fr: "PROIE", it: "PREDA" } },
  depredador: { border: "border-red-500/40",    bg: "bg-red-500/5",    text: "text-red-400",    label: { es: "DEPREDADOR", en: "PREDATOR", fr: "PRÉDATEUR", it: "PREDATORE" } },
  competidor: { border: "border-amber-500/40",  bg: "bg-amber-500/5",  text: "text-amber-400",  label: { es: "RIVAL", en: "RIVAL", fr: "RIVAL", it: "RIVALE" } },
};

const Sparkles = ({ isFav, fill }) => {
  const pts = [
    { x: -38, y: -38, d: 0 }, { x: 38, y: -38, d: 0.08 },
    { x: -38, y: 38, d: 0.18 }, { x: 38, y: 38, d: 0.12 },
    { x: 0, y: -50, d: 0.04 },
  ];
  return (
    <AnimatePresence>
      {isFav && (
      <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center">
          {pts.map((s, i) => (
            <MotionDiv key={i} className="absolute w-2 h-2 rounded-full" style={{ backgroundColor: fill }}
              initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
              animate={{ x: s.x, y: s.y, opacity: [0, 1, 0], scale: [0, 1.6, 0] }}
              transition={{ duration: 0.75, ease: "easeOut", delay: s.d }} />
          ))}
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};

// ── Papers científicos ────────────────────────────────────────────────────
const PapersSection = ({ nombreAnimal, hex, isLight, language, dd }) => {
  const [papers, setPapers]               = useState([]);
  const [loading, setLoading]             = useState(false);
  const [expanded, setExpanded]           = useState(false);
  const [fetched, setFetched]             = useState(false);
  const [error, setError]                 = useState(false);
  const [visible, setVisible]             = useState(3);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const isLoggedIn = localStorage.getItem("auth") === "true";

  const labels = {
    es: { title: "Literatura Científica", loading: "Buscando...", empty: "No se encontraron publicaciones indexadas.", scholar: "Ver en Google Scholar", authors: "et al.", noAuthors: "Autor desconocido", btn: "Literatura científica", lockedTitle: "Acceso restringido", lockedMsg: "Inicia sesión para acceder a la literatura científica indexada.", lockedBtn: "Entendido", showVerb: "mostrar", showMore: "más", citations: "citas" },
    en: { title: "Scientific Literature",    loading: "Searching...", empty: "No indexed publications found.",             scholar: "View on Google Scholar",  authors: "et al.", noAuthors: "Unknown author",    btn: "Scientific literature",  lockedTitle: "Restricted access",  lockedMsg: "Log in to access indexed scientific literature.",                    lockedBtn: "Got it",   showVerb: "show",     showMore: "more",    citations: "citations" },
    fr: { title: "Littérature Scientifique", loading: "Recherche...", empty: "Aucune publication indexée trouvée.",         scholar: "Voir sur Google Scholar",  authors: "et al.", noAuthors: "Auteur inconnu",    btn: "Littérature scientifique", lockedTitle: "Accès restreint",    lockedMsg: "Connectez-vous pour accéder à la littérature scientifique indexée.", lockedBtn: "Compris",  showVerb: "afficher", showMore: "de plus", citations: "citations" },
    it: { title: "Letteratura Scientifica",  loading: "Ricerca...",   empty: "Nessuna pubblicazione indicizzata trovata.", scholar: "Vedi su Google Scholar",   authors: "et al.", noAuthors: "Autore sconosciuto", btn: "Letteratura scientifica",  lockedTitle: "Accesso limitato",   lockedMsg: "Accedi per visualizzare la letteratura scientifica indicizzata.",    lockedBtn: "Capito",  showVerb: "mostra",   showMore: "in più",  citations: "citazioni" },
  };
  const l = labels[language] || labels.es;

  const searchName = nombreAnimal.trim().toLowerCase();
  const scholarUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(searchName + " paleontology fossil")}`;

  const handleToggle = () => {
    if (!isLoggedIn) { setShowLoginModal(true); return; }
    if (fetched) {
      if (expanded) setVisible(3);
      setExpanded(e => !e);
      return;
    }
    setLoading(true);
    setError(false);
    setExpanded(true);
    setVisible(3);

    const nameWords = searchName.split(" ").filter(w => w.length > 2);
    const PALEO_FIELDS = ["paleontol", "fossil", "extinct", "dinosaur", "cretaceous", "jurassic", "triassic", "pleistocene", "eocene", "miocene", "oligocene", "pliocene", "permian", "carbonifer", "devonian", "silurian", "ordovician", "cambrian", "holocene", "prehistor", "mesozoic", "cenozoic", "paleozoic", "mammoth", "specimen", "stratigraphy", "theropod", "sauropod", "mammal", "reptile", "amphibian", "vertebrate", "invertebrate", "arthropod"];
    const SPAM_FIELDS  = ["marketing", "machine learning", "deep learning", "neural network", "covid", "cancer", "drug", "clinical", "patient", "hospital", "nursing", "surgery", "cryptocurrency", "blockchain", "social media", "twitter", "facebook", "e-commerce", "supply chain", "algorithm", "cloud computing"];

    const parseWork = work => ({
      title:        work.title || dd.noTitle || "Sin título",
      year:         work.publication_year || null,
      authors:      work.authorships?.slice(0, 3).map(a => a.author?.display_name).filter(Boolean) || [],
      totalAuthors: work.authorships?.length || 0,
      url:          work.primary_location?.landing_page_url || (work.doi ? `https://doi.org/${work.doi}` : null),
      journal:      work.primary_location?.source?.display_name || null,
      cited:        work.cited_by_count || 0,
      titleLower:   (work.title || "").toLowerCase(),
    });

    const isSpam  = p => SPAM_FIELDS.some(s => p.titleLower.includes(s));
    const hasName = p => nameWords.some(w => p.titleLower.includes(w));
    const hasPaleo = p => PALEO_FIELDS.some(f => p.titleLower.includes(f));

    Promise.all([
      fetch(`https://api.openalex.org/works?search=${encodeURIComponent(searchName)}&per_page=50&filter=open_access.is_oa:true&sort=cited_by_count:desc`).then(r => r.json()),
      fetch(`https://api.openalex.org/works?search=${encodeURIComponent(searchName + " fossil paleontology")}&per_page=30&filter=open_access.is_oa:true&sort=cited_by_count:desc`).then(r => r.json()),
    ])
      .then(([dataA, dataB]) => {
        const allWorks = [...(dataA.results || []), ...(dataB.results || [])];
        const seen = new Set();
        const parsed = allWorks
          .map(parseWork)
          .filter(p => {
            if (!p.url || isSpam(p)) return false;
            if (seen.has(p.url)) return false;
            seen.add(p.url);
            return true;
          });

        const tier1 = parsed.filter(p => hasName(p) && hasPaleo(p));
        const tier2 = parsed.filter(p => hasName(p) && !hasPaleo(p));
        const tier3 = parsed.filter(p => !hasName(p) && hasPaleo(p));

        setPapers([...tier1, ...tier2, ...tier3].map(({ titleLower, ...paper }) => {
          void titleLower;
          return paper;
        }));
        setFetched(true);
      })
      .catch(() => { setError(true); setExpanded(false); setFetched(false); })
      .finally(() => setLoading(false));
  };

  const btnBase     = "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 font-black text-xs uppercase tracking-widest transition-all";
  const btnLocked   = isLight ? "bg-stone-50 border-stone-200 text-stone-300 cursor-pointer" : "bg-white/[0.02] border-white/5 text-stone-700 cursor-pointer";
  const btnExpanded = isLight ? "bg-stone-100 border-stone-300 text-stone-700" : "bg-white/10 border-white/20 text-white";
  const btnDefault  = isLight ? "bg-white border-stone-200 text-stone-500 hover:border-stone-400" : "bg-white/5 border-white/10 text-stone-400 hover:border-white/25";
  const btnClass    = `${btnBase} ${!isLoggedIn ? btnLocked : expanded ? btnExpanded : btnDefault}`;

  return (
    <div className={`mt-8 pt-6 border-t ${isLight ? "border-stone-200" : "border-white/[0.07]"}`}>

      <AnimatePresence>
        {showLoginModal && (
          <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setShowLoginModal(false)}>
            <MotionDiv initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className={`w-full max-w-md rounded-2xl border overflow-hidden ${isLight ? "bg-white border-stone-200" : "bg-[#131211] border-[#2a2520]"}`}>
              <div className="px-5 py-4 flex items-center gap-3 border-b"
                style={{ borderColor: `${hex}30`, background: `linear-gradient(90deg, ${hex}10 0%, transparent 70%)` }}>
                <BookOpen size={15} style={{ color: hex }} />
                <span className="text-[11px] font-black uppercase tracking-[0.25em]" style={{ color: hex }}>
                  {l.lockedTitle}
                </span>
              </div>
              <div className="p-6 flex flex-col gap-5">
                <p className={`text-sm leading-relaxed ${isLight ? "text-stone-600" : "text-stone-400"}`}>
                  🔒 {l.lockedMsg}
                </p>
                <div className="flex items-center gap-3">
                  <button onClick={() => setShowLoginModal(false)}
                    className="px-5 py-2.5 rounded-xl font-black text-[11px] uppercase tracking-widest text-white transition-all hover:opacity-80"
                    style={{ backgroundColor: hex }}>
                    {l.lockedBtn}
                  </button>
                  <Link to="/login" onClick={() => setShowLoginModal(false)}
                    className="px-5 py-2.5 rounded-xl border-2 font-black text-[11px] uppercase tracking-widest transition-all hover:opacity-80"
                    style={{ borderColor: hex, color: hex }}>
                    {dd.loginToAccess || "Login"}
                  </Link>
                </div>
              </div>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>

      <button onClick={handleToggle} className={btnClass}>
        <BookOpen size={14}
          className={!isLoggedIn ? isLight ? "text-stone-300" : "text-stone-600" : ""}
          style={isLoggedIn ? { color: hex } : undefined} />
        {loading ? l.loading : l.btn}
        {fetched && papers.length > 0 && isLoggedIn && (
          <span className="px-1.5 py-0.5 rounded-md font-mono text-[10px]"
            style={{ backgroundColor: `${hex}20`, color: hex }}>
            {papers.length}
          </span>
        )}
        {!isLoggedIn
          ? <span className={isLight ? "text-stone-300" : "text-stone-600"}>🔒</span>
          : <ChevronDown size={13} style={{ color: hex }}
              className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""} ${loading ? "animate-spin" : ""}`} />
        }
      </button>

      <AnimatePresence>
        {expanded && !loading && (
          <MotionDiv
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden">
            <div className="mt-4">
              <div className="flex items-center justify-between mb-3">
                <p className={`text-[10px] font-mono uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>
                  {language !== "en" ? (dd.literatureEnglishOnly || "😅 Solo disponible en inglés, lo sentimos.") : ""}
                </p>
                <a href={scholarUrl} target="_blank" rel="noopener noreferrer"
                  className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest transition-colors
                    ${isLight ? "text-stone-400 hover:text-stone-700" : "text-stone-600 hover:text-stone-300"}`}>
                  <ExternalLink size={11} /> {l.scholar}
                </a>
              </div>
              {(error || papers.length === 0) && (
                <p className={`text-[11px] font-mono uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>
                  {l.empty}
                </p>
              )}
              {!error && papers.length > 0 && (
                <div className={`rounded-xl border overflow-hidden ${isLight ? "bg-white border-stone-100" : "bg-white/[0.03] border-white/[0.06]"}`}>
                  {papers.slice(0, visible).map((paper, i) => (
                    <a key={i} href={paper.url} target="_blank" rel="noopener noreferrer"
                      className={`group flex flex-col gap-1.5 px-5 py-4 transition-colors
                        ${i < Math.min(visible, papers.length) - 1
                          ? isLight ? "border-b border-stone-100" : "border-b border-white/[0.06]"
                          : ""}
                        ${isLight ? "hover:bg-amber-500/5" : "hover:bg-white/[0.03]"}`}>
                      <p className={`text-sm font-bold leading-snug group-hover:text-amber-500 transition-colors line-clamp-2
                        ${isLight ? "text-stone-800" : "text-stone-200"}`}>
                        {paper.title}
                      </p>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className={`text-[10px] font-mono ${isLight ? "text-stone-500" : "text-stone-500"}`}>
                          {paper.authors.length > 0
                            ? paper.authors.join(", ") + (paper.totalAuthors > 3 ? ` ${l.authors}` : "")
                            : l.noAuthors}
                        </span>
                        {paper.year && <>
                          <span className={`text-[10px] ${isLight ? "text-stone-300" : "text-stone-700"}`}>·</span>
                          <span className="text-[10px] font-mono font-bold" style={{ color: hex }}>{paper.year}</span>
                        </>}
                        {paper.journal && <>
                          <span className={`text-[10px] ${isLight ? "text-stone-300" : "text-stone-700"}`}>·</span>
                          <span className={`text-[10px] font-mono italic ${isLight ? "text-stone-400" : "text-stone-600"}`}>{paper.journal}</span>
                        </>}
                        {paper.cited > 0 && <>
                          <span className={`text-[10px] ${isLight ? "text-stone-300" : "text-stone-700"}`}>·</span>
                          <span className={`text-[10px] font-mono ${isLight ? "text-stone-400" : "text-stone-600"}`}>{paper.cited} {l.citations}</span>
                        </>}
                        <ExternalLink size={10}
                          className={`ml-auto shrink-0 opacity-0 group-hover:opacity-60 transition-opacity ${isLight ? "text-stone-500" : "text-stone-500"}`} />
                      </div>
                    </a>
                  ))}
                  {visible < papers.length && (
                    <button onClick={() => setVisible(v => v + 3)}
                      className={`w-full flex items-center justify-center gap-2 px-5 py-3.5
                        text-[10px] font-black uppercase tracking-widest transition-all
                        ${isLight
                          ? "border-t border-stone-100 text-stone-400 hover:text-stone-700 hover:bg-stone-50"
                          : "border-t border-white/[0.06] text-stone-600 hover:text-stone-300 hover:bg-white/[0.02]"}`}>
                      <ChevronDown size={13} />
                      {`${l.showVerb} ${Math.min(3, papers.length - visible)} ${l.showMore}`}
                    </button>
                  )}
                </div>
              )}
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Página principal ──────────────────────────────────────────────────────
const DinoDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, setFavorites } = useFavorites();
  const { theme: colorTheme, language } = useUser();
  const { tSection } = useTranslation();
  const showAchievement = useAchievementToast(language);
  const dd = tSection("dinoDetail");
  const ex = tSection("extinction");
  const regionLabels = tSection("regions");
  const related = tSection("related");
  const isLight = colorTheme === "light";
  const [toast, setToast] = useState({ show: false, msg: "", type: "success" });

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  const dino = allAnimals.find(d => d.nombre.toLowerCase() === decodeURIComponent(id).toLowerCase());
  const endingExtinction = dino && getExtinctionEndingPeriod(dino.era);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    if (!userId || !dino) return;
    apiClient.post("/history/add", {
      userId,
      animalId: String(dino.id),
      animalNombre: dino.nombre,
      animalEra: dino.era || "",
    }).then(res => { if (res.data.newAchievements?.length) showAchievement(res.data.newAchievements); }).catch(() => {});
  }, [dino, showAchievement]);

  const { translated: descripcionTraducida, loading: loadingDesc } = useTranslatedDescription(dino?.descripcion ?? null, language);
  const { translated: subNameTraducido } = useTranslatedSubName(dino?.subName ?? null, language);
  const { translated: eraTraducida } = useTranslatedSubName(dino?.era ?? null, language);
  const isFav = dino ? isFavorite(dino.id) : false;
  const theme = useMemo(() => getDietConfig(dino?.dieta), [dino]);
  const hex = theme.fill;
  const conservacion = parseInt(dino?.conservacion) || 0;
  const getTheme = (dieta) => getDietConfig(dieta);

  const rivals = useMemo(() => {
    if (!dino?.rival) return [];
    return dino.rival.map(r => {
      const animal = allAnimals.find(a => a.id === r.id);
      return animal ? { ...animal, rol: r.rol } : null;
    }).filter(Boolean);
  }, [dino]);

  const recommendations = useMemo(() => {
    if (!dino) return [];
    const rivalIds = (dino.rival || []).map(r => r.id);
    return getRelatedAnimals(dino, allAnimals, { exclude: rivalIds });
  }, [dino]);

  const handleToggleFavorite = async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) { setToast({ show: true, msg: dd.authRequired, type: "error" }); return; }
    try {
      const response = await apiClient.post("/favorites/add", { userId, dinoId: dino.id, nombre: dino.nombre, dieta: dino.dieta || "" });
      if (setFavorites) setFavorites((response.data.favorites || response.data).map(fav => String(fav.id)));
      if (response.data.newAchievements?.length) showAchievement(response.data.newAchievements);
      setToast({ show: true, msg: isFav ? dd.removedFav : dd.addedFav, type: "success" });
    } catch {
      setToast({ show: true, msg: dd.connectionError, type: "error" });
    }
  };

  if (!dino) return (
    <div className={`min-h-screen flex items-center justify-center font-mono italic tracking-[0.5em] text-sm
      ${isLight ? "bg-[#f5f2ed] text-stone-400" : "bg-[#0f0d0b] text-amber-600"}`}>
      {dd.loading}
    </div>
  );

  const fossilFields = [
    { label: dd.method,     value: dino.metodo,    icon: <FlaskConical size={11} /> },
    { label: dd.material,   value: dino.material,  icon: <Layers size={11} /> },
    { label: dd.extinction, value: dino.extincion, icon: <Clock size={11} /> },
  ].filter(f => f.value);

  const conservacionLabel =
    conservacion >= 80 ? dd.conservationExcellent :
    conservacion >= 50 ? dd.conservationModerate  : dd.conservationFragmentary;

  const conservacionColor =
    conservacion >= 80 ? "#22c55e" :
    conservacion >= 50 ? "#f59e0b" : "#ef4444";

  const imageCredit = dino.imagenFuente && (
    <a href={dino.imagenFuente} target="_blank" rel="noreferrer"
      className={`inline-flex items-center gap-1 mt-1.5 font-mono text-[10px] uppercase tracking-widest hover:underline ${isLight ? "text-stone-400" : "text-stone-500"}`}>
      {dd.imageSource} <ExternalLink size={10} />
    </a>
  );

  const extraFields = [
    { label: dd.type, value: cladeLabel(dino.clado, language) },
    { label: dd.era,  value: eraTraducida },
    { label: regionLabels.label, value: regionLabels[getAnimalCoords(dino)?.region] },
  ].filter(f => f.value);

  return (
    <MotionDiv initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className={`min-h-screen transition-colors duration-500 ${isLight ? "bg-[#f5f2ed] text-stone-900" : "bg-[#1d1914] text-white"}`}>
      <Toast isVisible={toast.show} message={toast.msg} type={toast.type}
        onClose={() => setToast(t => ({ ...t, show: false }))} />

      <div className="max-w-[1920px] mx-auto px-4 lg:px-10 py-6 pb-28">

        {/* TOP BAR */}
        <div className="flex items-center mb-8">
          <button onClick={() => navigate(-1)}
            className="text-amber-500/80 hover:text-amber-500 font-mono text-xs uppercase tracking-[0.3em] transition-colors flex items-center gap-2 group">
            <span className="text-lg group-hover:-translate-x-1 transition-transform">←</span> {dd.backToRecords}
          </button>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-6 xl:gap-12 items-start">

          {/* COLUMNA IZQUIERDA */}
          <div className="flex flex-col gap-5">

            {/* Título */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <h1 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter leading-[0.85] break-words min-w-0">
                  {dino.nombre}
                </h1>
                <div className="hidden lg:flex items-center gap-2 shrink-0 mt-2">
                  <div className="font-mono text-lg font-black px-3 py-1.5 rounded-lg border"
                    style={{ borderColor: `${hex}50`, color: hex, backgroundColor: `${hex}14` }}>
                    #{String(dino.id).padStart(3, "0")}
                  </div>
                  <button onClick={handleToggleFavorite} className="relative p-2 outline-none group">
                    <Sparkles isFav={isFav} fill={hex} />
                    <MotionDiv animate={{ scale: isFav ? [1, 1.5, 1] : 1, rotate: isFav ? [0, 12, -12, 0] : 0 }}>
                      <Star size={30} fill={isFav ? hex : "none"} stroke={isFav ? hex : "currentColor"}
                        className={`transition-all duration-300 group-hover:scale-110 ${isFav ? "" : "opacity-25 hover:opacity-60"}`} />
                    </MotionDiv>
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-px w-8 shrink-0" style={{ backgroundColor: hex }} />
                  <span className="font-mono text-[14px] uppercase tracking-[0.3em] truncate" style={{ color: hex }}>
                    {subNameTraducido}
                  </span>
                </div>
                <div className="flex lg:hidden items-center gap-1.5 shrink-0">
                  <div className="font-mono text-[12px] font-black px-2.5 py-1 rounded-lg border"
                    style={{ borderColor: `${hex}50`, color: hex, backgroundColor: `${hex}14` }}>
                    #{String(dino.id).padStart(3, "0")}
                  </div>
                  <button onClick={handleToggleFavorite} className="relative p-1.5 outline-none group">
                    <Sparkles isFav={isFav} fill={hex} />
                    <MotionDiv animate={{ scale: isFav ? [1, 1.5, 1] : 1, rotate: isFav ? [0, 12, -12, 0] : 0 }}>
                      <Star size={20} fill={isFav ? hex : "none"} stroke={isFav ? hex : "currentColor"}
                        className={`transition-all duration-300 ${isFav ? "" : "opacity-25"}`} />
                    </MotionDiv>
                  </button>
                </div>
              </div>
            </div>

            {/* Imagen móvil */}
            <div className="lg:hidden">
              <div className="rounded-xl overflow-hidden border aspect-[4/3]" style={{ borderColor: `${hex}30` }}>
                <img src={dino.imagen} alt={dino.nombre} className={`w-full h-full ${imageFitClass(dino)}`} />
              </div>
              {imageCredit}
            </div>

            {/* Descripción */}
            <p className={`text-base leading-relaxed font-light border rounded-xl p-5
              ${isLight ? "text-stone-600 bg-white border-stone-100" : "text-stone-400 bg-white/[0.03] border-white/[0.06]"}`}>
              {loadingDesc ? "..." : descripcionTraducida}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: dd.length, value: formatMeasure(dino.longitud, language), icon: <Ruler size={11} />,            accentHex: "#78716c" },
                { label: dd.height, value: formatMeasure(dino.altura, language),   icon: <ArrowsUpFromLine size={11} />, accentHex: "#78716c" },
                { label: dd.diet,   value: getDietLabel(dino.dieta, language).toUpperCase(), icon: <Utensils size={11} />, accentHex: hex, textColor: theme.color.text },
                { label: dd.status, value: (dino.estado === "VIVO" ? (dd.alive || "VIVO") : (dd.extinct || "EXTINTO")).toUpperCase(), icon: <Skull size={11} />,
                  accentHex: dino.estado === "VIVO" ? "#22d3ee" : "#ef4444",
                  textColor: dino.estado === "VIVO" ? "text-cyan-400" : "text-red-400" },
              ].map(({ label, value, icon, accentHex, textColor }) => (
                <div key={label} className={`relative flex flex-col gap-2 p-4 rounded-xl border overflow-hidden
                  ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
                  <div className="absolute inset-x-0 top-0 h-[2px]" style={{ backgroundColor: accentHex }} />
                  <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.2em] text-stone-500 mt-1">
                    <span style={{ color: accentHex }}>{icon}</span> {label}
                  </div>
                  <div className={`text-xl font-mono font-black leading-none ${textColor || (isLight ? "text-stone-900" : "text-white")}`}>
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <SizeScale animal={dino} hex={hex} />

            {/* Conservación */}
            {dino.conservacion && (
              <MotionDiv initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                className={`rounded-xl border overflow-hidden ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
                <div className="px-5 py-3.5 flex items-center justify-between"
                  style={{ background: `linear-gradient(90deg, ${hex}12 0%, transparent 70%)`, borderBottom: `1px solid ${hex}18` }}>
                  <div className="flex items-center gap-2">
                    <Pickaxe size={12} style={{ color: hex }} />
                    <span className="font-mono text-[14px] font-black uppercase tracking-[0.25em]" style={{ color: hex }}>
                      {dd.fossilConservation}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[12px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-lg border"
                      style={{ color: conservacionColor, borderColor: `${conservacionColor}40`, backgroundColor: `${conservacionColor}12` }}>
                      {conservacionLabel}
                    </span>
                    <span className="font-mono text-xl font-black" style={{ color: hex }}>{conservacion}%</span>
                  </div>
                </div>
                <div className="px-5 py-4">
                  <div className={`relative h-2 rounded-full overflow-hidden ${isLight ? "bg-stone-100" : "bg-white/[0.06]"}`}>
                    <MotionDiv className="absolute inset-y-0 left-0 rounded-full" style={{ backgroundColor: hex }}
                      initial={{ width: 0 }} animate={{ width: `${conservacion}%` }}
                      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }} />
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className={`text-[12px] font-mono uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>{dd.specimenIntegrity}</span>
                    <span className={`text-[12px] font-mono uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>100%</span>
                  </div>
                </div>
                {fossilFields.length > 0 && (
                  <div className={`grid border-t
                    ${fossilFields.length === 3 ? "grid-cols-3" : fossilFields.length === 2 ? "grid-cols-2" : "grid-cols-1"}
                    ${isLight ? "border-stone-100 divide-x divide-stone-100" : "border-white/[0.06] divide-x divide-white/[0.06]"}`}>
                    {fossilFields.map(({ label, value, icon }) => (
                      <div key={label} className="px-5 py-4">
                        <div className="flex items-center gap-1.5 mb-1.5 text-[9px] font-black uppercase tracking-[0.2em] text-stone-500">
                          <span style={{ color: hex }}>{icon}</span> {label}
                        </div>
                        <span className={`font-mono text-sm font-bold break-words ${isLight ? "text-stone-800" : "text-stone-200"}`}>{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </MotionDiv>
            )}

            <AnimalNotes animalId={String(dino.id)} animalNombre={dino.nombre} hex={hex} />
          </div>

          {/* COLUMNA DERECHA */}
          <div className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="hidden lg:block">
              <div className="rounded-xl overflow-hidden border aspect-[4/3]" style={{ borderColor: `${hex}30` }}>
                <img src={dino.imagen} alt={dino.nombre} className={`w-full h-full ${imageFitClass(dino)}`} />
              </div>
              {imageCredit}
            </div>
            {extraFields.length > 0 && (
              <div className={`rounded-xl border overflow-hidden ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
                {extraFields.map(({ label, value }, i) => (
                  <div key={label} className={`flex items-center justify-between px-4 py-3
                    ${i < extraFields.length - 1 ? isLight ? "border-b border-stone-100" : "border-b border-white/[0.06]" : ""}`}>
                    <span className={`text-[12px] font-black uppercase tracking-[0.2em] ${isLight ? "text-stone-400" : "text-stone-600"}`}>{label}</span>
                    <span className={`font-mono text-xs font-bold ${isLight ? "text-stone-800" : "text-stone-200"}`}>{value}</span>
                  </div>
                ))}
              </div>
            )}
            {/* Clasificación: ruta completa en el árbol, cada nivel abre su archivo */}
            <nav aria-label={dd.classification} className={`rounded-xl border px-4 py-3 ${isLight ? "bg-white border-stone-100" : "bg-white/[0.04] border-white/[0.06]"}`}>
              <p className={`text-[12px] font-black uppercase tracking-[0.2em] mb-2 ${isLight ? "text-stone-400" : "text-stone-600"}`}>{dd.classification}</p>
              <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[11px]">
                {animalPath(dino).slice(1).map((id, i, arr) => (
                  <li key={id} className="flex items-center gap-1.5">
                    <Link to={`/archivo?grupo=${encodeURIComponent(id)}`}
                      className={`hover:underline ${i === arr.length - 1 ? "font-black" : isLight ? "text-stone-500" : "text-stone-400"}`}
                      style={i === arr.length - 1 ? { color: animalColor(dino) } : undefined}>
                      {cladeLabel(id, language)}
                    </Link>
                    {i < arr.length - 1 && <span className={isLight ? "text-stone-300" : "text-stone-600"}>›</span>}
                  </li>
                ))}
              </ol>
            </nav>
            <KinshipCladogram key={dino.id} animal={dino} language={language} isLight={isLight} />
            <AnimalMap animal={dino} hex={hex} />
            <button
              onClick={() => navigate(`/comparador?a=${encodeURIComponent(dino.nombre.toLowerCase())}`)}
              style={{ borderColor: `${hex}40`, color: hex }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border font-mono text-[10px] uppercase tracking-widest hover:opacity-80 transition-all"
            >
              <Scale size={13} /> {dd.compareWith || "Comparar con otra especie"}
            </button>
            {endingExtinction && (
              <Link to={`/extincion/${endingExtinction.id}`}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-red-500/40 text-red-400 font-mono text-[10px] uppercase tracking-widest hover:opacity-80 transition-all">
                <AlertTriangle size={13} /> {ex.openDossier}
              </Link>
            )}
          </div>
        </div>

        {/* RIVALIDAD */}
        {rivals.length > 0 && (
          <div className={`mt-8 pt-6 border-t ${isLight ? "border-stone-200" : "border-white/[0.07]"}`}>
            <p className="font-mono text-[14px] uppercase tracking-[0.3em] text-stone-500 mb-4 flex items-center gap-2">
              <Swords size={18} style={{ color: hex }} />
              {dd.biologicalRivalry}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rivals.map(rival => {
                const style = RIVAL_STYLE[rival.rol] || RIVAL_STYLE.competidor;
                const rt = getTheme(rival.dieta);
                return (
                  <Link key={rival.id} to={`/animal/${encodeURIComponent(rival.nombre.toLowerCase())}`}
                    className={`group rounded-xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
                      ${isLight ? "bg-white" : "bg-white/[0.03]"} ${style.border}`}>
                    <div className="relative h-40 overflow-hidden">
                      <img src={rival.imagen} alt={rival.nombre}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border backdrop-blur-md
                        ${style.border} ${style.bg} ${style.text}`}>
                        {style.label[language] || style.label.es}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className={`text-base font-black italic uppercase leading-tight mb-1 group-hover:text-amber-500 transition-colors
                        ${isLight ? "text-stone-900" : "text-white"}`}>{rival.nombre}</h4>
                      <p className={`text-[11px] font-mono leading-relaxed mb-3 ${isLight ? "text-stone-500" : "text-stone-400"}`}>
                        {getRivalText(dino, rival, language)}{" "}
                        <span className={`font-black ${style.text}`}>{dino.nombre}</span>.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide border"
                          style={{ color: rt.fill, borderColor: `${rt.fill}35`, backgroundColor: `${rt.fill}10` }}>
                          {getDietLabel(rival.dieta, language)}
                        </span>
                        <span className={`text-[9px] font-mono uppercase tracking-widest ${isLight ? "text-stone-400" : "text-stone-600"}`}>{rival.era}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* LITERATURA CIENTÍFICA */}
        <PapersSection key={dino.nombre} nombreAnimal={dino.nombre} hex={hex} isLight={isLight} language={language} dd={dd} />

        {/* ESPECIES RELACIONADAS */}
        {recommendations.length > 0 && (
          <div className={`mt-8 pt-6 border-t ${isLight ? "border-stone-200" : "border-white/[0.07]"}`}>
            <p className="font-mono text-[14px] uppercase tracking-[0.3em] text-stone-500 mb-4 flex items-center gap-2">
              <Dna size={21} style={{ color: hex }} /> {dd.relatedSpecies}
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {recommendations.map(({ animal: rec, reasons }) => {
                const rt = getTheme(rec.dieta);
                return (
                  <Link key={rec.id} to={`/animal/${encodeURIComponent(rec.nombre.toLowerCase())}`}
                    className={`group rounded-xl overflow-hidden border transition-all duration-300 hover:-translate-y-1
                      ${isLight ? "bg-white border-stone-100 hover:border-stone-300 hover:shadow-md" : "bg-white/[0.03] border-white/[0.06] hover:border-white/20"}`}>
                    <div className="relative h-48 overflow-hidden">
                      <img src={rec.imagen} alt={rec.nombre}
                        className={`w-full h-full ${imageFitClass(rec)} transition-transform duration-700 group-hover:scale-110`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ backgroundColor: rt.fill }} />
                    </div>
                    <div className="p-3.5">
                      <h4 className={`text-sm font-black italic uppercase leading-tight mb-1 ${isLight ? "text-stone-900" : "text-white"}`}>{rec.nombre}</h4>
                      <p className="text-stone-500 text-[9px] uppercase tracking-[0.15em] mb-2 line-clamp-1">{rec.subName}</p>
                      <span className="text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide border"
                        style={{ color: rt.fill, borderColor: `${rt.fill}35`, backgroundColor: `${rt.fill}10` }}>
                        {getDietLabel(rec.dieta, language)}
                      </span>
                      <p className="mt-2 text-[10px] font-mono leading-snug text-stone-500">
                        {reasons.map(r => r.key === "nearby"
                          ? related.nearby.replace("{km}", new Intl.NumberFormat(language).format(Math.round(r.km / 10) * 10))
                          : r.key === "sameClade"
                            ? related.sameClade.replace("{clade}", cladeLabel(r.clade, language))
                            : related[r.key]).join(" · ")}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </MotionDiv>
  );
};

export default DinoDetailPage;
