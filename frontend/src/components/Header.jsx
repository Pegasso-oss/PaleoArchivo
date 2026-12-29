// src/components/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate, matchPath } from "react-router-dom";
import {
  LogIn, User, LogOut, LockOpen, AlertTriangle,
  Sun, Moon, ChevronDown, Star, Clock, Scale, X, Languages, Dices, Sparkles,
} from "lucide-react";
import paleoLogo from "../assets/logo.webp";
import { allAnimals } from "../data/allData";
import { useUser } from "../context/useUser";
import { useFavorites } from "../context/useFavorites";
import { useTimeline } from "../hooks/useTimeline";
import { useTranslation } from "../hooks/useTranslation";
import { pickRandomAnimal, animalPath } from "../data/randomAnimal";
import { openWhatsNew } from "./openWhatsNew";
import { navSectionsFor } from "../data/navSections";
import { useKiosk } from "../hooks/useKiosk";

const LANGUAGES = [
  { code: "es", label: "Español",  flag: "🇪🇸" },
  { code: "en", label: "English",  flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
];

// Subtítulo por ruta: [sección de traducción, clave]
const ROUTE_SUBTITLES = {
  "/era/ediacarico": ["periodNames", "Ediacárico"],
  "/era/paleozoico": ["eraNames", "Paleozoico"],
  "/era/paleozoico/cambrico": ["periodNames", "Cámbrico"],
  "/era/paleozoico/ordovicico": ["periodNames", "Ordovícico"],
  "/era/paleozoico/silurico": ["periodNames", "Silúrico"],
  "/era/paleozoico/devonico": ["periodNames", "Devónico"],
  "/era/paleozoico/carbonifero": ["periodNames", "Carbonífero"],
  "/era/paleozoico/permico": ["periodNames", "Pérmico"],
  "/era/mesozoico": ["eraNames", "Mesozoico"],
  "/era/mesozoico/triasico": ["periodNames", "Triásico"],
  "/era/mesozoico/jurasico": ["periodNames", "Jurásico"],
  "/era/mesozoico/cretacico": ["periodNames", "Cretácico"],
  "/era/cenozoico": ["eraNames", "Cenozoico"],
  "/era/cenozoico/paleogeno": ["eraNames", "Paleógeno"],
  "/era/cenozoico/paleogeno/paleoceno": ["periodNames", "Paleoceno"],
  "/era/cenozoico/paleogeno/eoceno": ["periodNames", "Eoceno"],
  "/era/cenozoico/paleogeno/oligoceno": ["periodNames", "Oligoceno"],
  "/era/cenozoico/neogeno": ["eraNames", "Neógeno"],
  "/era/cenozoico/neogeno/mioceno": ["periodNames", "Mioceno"],
  "/era/cenozoico/neogeno/plioceno": ["periodNames", "Plioceno"],
  "/era/cenozoico/cuaternario": ["eraNames", "Cuaternario"],
  "/era/cenozoico/cuaternario/pleistoceno": ["periodNames", "Pleistoceno"],
  "/era/cenozoico/cuaternario/holoceno": ["periodNames", "Holoceno"],
  "/arbol": ["header", "treeOfLife"],
  "/desfile": ["header", "parade"],
  "/cerca": ["header", "nearby"],
  "/estadisticas": ["header", "stats"],
  "/raices": ["header", "roots"],
  "/mitos": ["header", "myths"],
  "/rutas": ["header", "routes"],
  "/glosario": ["header", "glossary"],
  "/reconstrucciones": ["header", "reconstructions"],
  "/datos-abiertos": ["header", "openData"],
  "/beta": ["beta", "nav"],
  "/yacimientos": ["sites", "nav"],
  "/pangea": ["pangea", "nav"],
  "/convivencia": ["coexist", "nav"],
  "/arbol-tiempo": ["timeTree", "nav"],
  "/biodiversidad": ["biodiversity", "nav"],
  "/clima": ["climate", "nav"],
  "/paisajes": ["landscapes", "nav"],
  "/red-trofica": ["foodWeb", "nav"],
  "/privacidad": ["privacy", "title"],
  "/trivia": ["trivia", "title"],
  "/museo": ["museum", "title"],
  "/historia": ["history", "title"],
  "/guia-fosiles": ["fossilGuide", "title"],
};

// Ancho del menú lateral (w-72), para el arrastre de la pestaña.
const DRAWER_WIDTH = 288;
const HANDLE_KEY = "paleo-menu-handle";
// La pestaña no se acerca más de 90 px a los bordes de arriba y abajo de la pantalla.
const clampHandleTop = (px) => {
  const h = window.innerHeight;
  return Math.min(h - 90, Math.max(90, px)) / h;
};

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme, language, setLanguage } = useUser();
  const { clearFavorites } = useFavorites();
  const { openTimeline } = useTimeline();
  const { tSection } = useTranslation();

  const [showConfirm, setShowConfirm] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  // Modo quiosco: sin cuentas; mantener pulsado el logo 2 s lleva a /museo, donde se desactiva.
  const kiosk = useKiosk();
  const logoPress = useRef({ timer: null, fired: false });
  const startLogoPress = () => {
    if (!kiosk) return;
    logoPress.current.fired = false;
    logoPress.current.timer = setTimeout(() => { logoPress.current.fired = true; navigate("/museo"); }, 2000);
  };
  const endLogoPress = () => clearTimeout(logoPress.current.timer);
  // Arrastre de la pestaña del borde izquierdo: cuántos píxeles ha salido el menú (null si no se arrastra).
  const [dragX, setDragX] = useState(null);
  const dragStart = useRef(null);
  // Altura de la pestaña, como fracción de la pantalla (0,5 = centrada). Se arrastra arriba y abajo y
  // se recuerda en este navegador.
  const [handleTop, setHandleTop] = useState(() => {
    const saved = Number(localStorage.getItem(HANDLE_KEY));
    return saved > 0 && saved < 1 ? saved : 0.5;
  });
  const [isLangOpen, setIsLangOpen] = useState(false);

  const menuRef = useRef(null);
  const langRef = useRef(null);

  const t = tSection("header");
  const st = tSection("search");
  const eraNames = tSection("eraNames");
  const isLight = theme === "light";
  const iconColor = isLight ? "text-blue-500" : "text-amber-500";

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];
  const isLoggedIn = localStorage.getItem("auth") === "true";
  const username = isLoggedIn ? (localStorage.getItem("username") || t.researcher.toUpperCase()) : "";
  const avatar = isLoggedIn ? (localStorage.getItem("avatar") || "") : "";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
        setIsDrawerOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // El menú lateral se cierra con Escape (en el ordenador se abre igual que en el móvil).
  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setIsDrawerOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isDrawerOpen]);

  // Cambia idioma — usa setLanguage del UserContext (que ya persiste en localStorage con clave 'lang')
  const handleSelectLanguage = (code) => {
    setLanguage(code);
    setIsLangOpen(false);
  };

  const handleLogoutConfirm = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("username");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("avatar");
    clearFavorites();
    setShowConfirm(false);
    setIsMenuOpen(false);
    navigate("/", { state: { logoutSuccess: true } });
  };

  const getSubtitle = () => {
    if (location.pathname.includes("/favorites")) return t.favorites;
    if (location.pathname === "/login") return t.login;
    if (location.pathname === "/register") return t.register;
    if (location.pathname === "/perfil") return t.profile;
    const animalMatch = matchPath({ path: "/animal/:id" }, location.pathname);
    if (animalMatch) {
      const animal = allAnimals.find(
        (a) => a.nombre.toLowerCase() === animalMatch.params.id.toLowerCase()
      );
      return animal ? animal.nombre : decodeURIComponent(animalMatch.params.id);
    }
    // /rutas/:id, /yacimientos/:id…: el título de la sección.
    const route = ROUTE_SUBTITLES[location.pathname] ?? ROUTE_SUBTITLES[`/${location.pathname.split("/")[1]}`];
    return route ? tSection(route[0])[route[1]] : t.subtitleDefault;
  };

  const timelineLabel = t.cronologia;

  // Modo aleatorio desde cualquier página: nunca repite la ficha que se está viendo.
  const goToRandomAnimal = () => {
    const match = matchPath({ path: "/animal/:id" }, location.pathname);
    const current = match && allAnimals.find(a => a.nombre.toLowerCase() === decodeURIComponent(match.params.id).toLowerCase());
    navigate(animalPath(pickRandomAnimal(current)));
  };

  return (
    <>
      <header className="bg-[#1a1614] border-b border-[#d97706] sticky top-0 z-[50]">
        <div className="max-w-[1920px] mx-auto px-4 md:px-8 py-3 md:py-4 flex items-center justify-between gap-2">

          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <Link to="/" className="group flex items-center gap-3 shrink-0"
              onPointerDown={startLogoPress} onPointerUp={endLogoPress} onPointerLeave={endLogoPress}
              onContextMenu={(e) => { if (kiosk) e.preventDefault(); }}
              onClick={(e) => { if (logoPress.current.fired) { e.preventDefault(); logoPress.current.fired = false; } }}>
              <img src={paleoLogo} alt="PaleoArchivo"
                className="h-10 md:h-20 w-auto transition-transform group-hover:scale-110" />
              <div className="hidden xl:flex flex-col">
                {/* No es h1: el título principal (h1) es el de cada página. */}
                <p className={`text-3xl font-black tracking-tighter uppercase italic ${isLight ? "text-stone-900" : "text-white"}`}>
                  Paleo<span className="text-amber-600">Archivo</span>
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="h-0.5 w-8 bg-amber-500/40" />
                  <span className={`text-sm font-light tracking-[0.2em] uppercase italic max-w-[15rem] 2xl:max-w-none truncate ${isLight ? "text-stone-600" : "text-white"}`}>
                    {getSubtitle()}
                  </span>
                  <div className="h-0.5 w-8 bg-amber-500/40" />
                </div>
              </div>
            </Link>

          </div>

          {/* Botones derecha */}
          <div className="flex items-center gap-2">

            {/* Novedades — en móvil está en el menú lateral, para que quepan los botones de sesión */}
            <button
              onClick={openWhatsNew}
              aria-label={t.whatsNew}
              title={t.whatsNew}
              className={`hidden md:flex items-center gap-2 border-2 px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-lg transition-all
                ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-black/40 border-white/10 hover:border-white/25"}`}
            >
              <Sparkles size={18} className={`${iconColor} md:w-6 md:h-6`} />
              <span className={`hidden 2xl:inline font-mono text-[10px] uppercase tracking-widest font-bold ${iconColor}`}>
                {t.whatsNew}
              </span>
            </button>

            {/* Comparador */}
            <button
              onClick={() => navigate("/comparador")}
              aria-label={t.comparator}
              className={`hidden md:flex items-center gap-2 border-2 px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-lg transition-all
                ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-black/40 border-white/10 hover:border-white/25"}`}
            >
              <Scale size={18} className={`${iconColor} md:w-6 md:h-6`} />
              <span className={`hidden 2xl:inline font-mono text-[10px] uppercase tracking-widest font-bold ${iconColor}`}>
                {t.compare}
              </span>
            </button>

            {/* Ficha al azar */}
            <button
              onClick={goToRandomAnimal}
              aria-label={st.random}
              title={st.random}
              className={`hidden lg:flex items-center border-2 px-4 py-3 rounded-lg transition-all
                ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-black/40 border-white/10 hover:border-white/25"}`}
            >
              <Dices size={18} className={`${iconColor} md:w-6 md:h-6`} />
            </button>

            {/* Cronología — en móvil, también en el menú lateral */}
            <button
              onClick={openTimeline}
              aria-label={timelineLabel}
              className={`hidden md:flex items-center gap-2 border-2 px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-lg transition-all
                ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-black/40 border-white/10 hover:border-white/25"}`}
            >
              <Clock size={18} className={`${iconColor} md:w-6 md:h-6`} />
              <span className={`hidden 2xl:inline font-mono text-[10px] uppercase tracking-widest font-bold ${iconColor}`}>
                {timelineLabel}
              </span>
            </button>

            {/* Selector de idioma — desktop */}
            <div className="hidden md:block relative" ref={langRef}>
              <button
                onClick={() => setIsLangOpen((v) => !v)}
                aria-label={t.selectLanguage.replace("{lang}", currentLang.label)} // Describe para lectores de pantalla el idioma activo y que este botón lo cambia.
                aria-expanded={isLangOpen}
                className={`flex items-center gap-2 border-2 px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-lg transition-all
                  ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-black/40 border-white/10 hover:border-white/25"}`}
              >
                <Languages size={18} className={`${iconColor} md:w-6 md:h-6`} />
                <span className={`font-mono text-[10px] uppercase tracking-widest font-bold ${iconColor}`}>
                  {currentLang.code}
                </span>
                <ChevronDown
                  size={14}
                  className={`${iconColor} opacity-50 transition-transform ${isLangOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isLangOpen && (
                <div className={`absolute top-full right-0 mt-2 w-52 border rounded-xl z-[1001] overflow-hidden shadow-xl
                  ${isLight ? "bg-white border-stone-200" : "bg-[#1a1614] border-white/10"}`}>
                  <div className="px-3 py-2 border-b border-white/5 bg-amber-600/5">
                    <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.25em]">
                      {t.lang}
                    </p>
                  </div>
                  <div className="p-2 grid grid-cols-2 gap-1.5">
                    {[
                      { code: "es", label: "Español",  flag: "🇪🇸", active: "bg-red-600 text-white border-red-600"         },
                      { code: "en", label: "English",  flag: "🇬🇧", active: "bg-stone-200 text-stone-900 border-stone-400" },
                      { code: "fr", label: "Français", flag: "🇫🇷", active: "bg-blue-700 text-white border-blue-700"       },
                      { code: "it", label: "Italiano", flag: "🇮🇹", active: "bg-emerald-600 text-white border-emerald-600" },
                    ].map(({ code, label, flag, active }) => (
                      <button
                        key={code}
                        onClick={() => handleSelectLanguage(code)}
                        className={`flex items-center gap-2 w-full px-2.5 py-2 rounded-lg border-2 transition-all text-left
                          ${language === code
                            ? active
                            : isLight
                              ? "border-stone-200 text-stone-500 hover:border-stone-400"
                              : "border-white/10 text-stone-400 hover:border-white/25"}`}
                      >
                        <span className="text-sm leading-none">{flag}</span>
                        <span className="font-mono text-[10px] uppercase tracking-widest font-bold">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tema */}
            <button onClick={toggleTheme} aria-label={isLight ? t.darkMode : t.lightMode} title={isLight ? t.darkMode : t.lightMode}
              className={`hidden md:flex items-center justify-center border-2 px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-lg transition-all
                ${isLight ? "bg-white border-stone-200 hover:border-stone-400" : "bg-black/40 border-white/10 hover:border-white/25"}`}>
              {isLight
                ? <Moon size={18} className={`${iconColor} md:w-6 md:h-6`} />
                : <Sun size={18} className={`${iconColor} md:w-6 md:h-6`} />}
            </button>

            {/* Usuario */}
            {kiosk ? null : isLoggedIn ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex items-center gap-3 group"
                >
                  {avatar ? (
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-[2.5px] border-amber-500 transition-all group-hover:border-amber-400 shrink-0">
                      <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full border-[2.5px] border-amber-500 flex items-center justify-center transition-all group-hover:border-amber-400 shrink-0 ${isLight ? "bg-stone-100" : "bg-[#2a2520]"}`}>
                      <User size={22} className={iconColor} />
                    </div>
                  )}
                  <span className={`hidden md:block font-black italic text-lg uppercase leading-none tracking-wide ${isLight ? "text-stone-900" : "text-[#fef3c7]"}`}>
                    {username}
                  </span>
                  <ChevronDown size={18} className={`hidden md:block ${iconColor} opacity-50 transition-transform ${isMenuOpen ? "rotate-180" : ""}`} />
                </button>

                {isMenuOpen && (
                  <div className={`absolute top-full right-0 mt-3 w-60 border rounded-xl z-[1000] overflow-hidden
                    ${isLight ? "bg-white border-stone-200 text-stone-900" : "bg-[#1a1614] border-white/10 text-white"}`}>
                    <div className="px-4 py-3 border-b border-white/5 bg-amber-600/5">
                      <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.25em]">{username}</p>
                    </div>
                    <div className="p-1.5 flex flex-col gap-0.5">
                      <Link to="/favorites" onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                          ${isLight ? "hover:bg-blue-500/10 text-stone-700" : "hover:bg-white/5 text-stone-300"}`}>
                        <Star size={15} className={iconColor} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{t.favorites}</span>
                      </Link>
                      <Link to="/perfil" onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors
                          ${isLight ? "hover:bg-blue-500/10 text-stone-700" : "hover:bg-white/5 text-stone-300"}`}>
                        <User size={15} className={iconColor} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{t.myProfile}</span>
                      </Link>
                      <div className={`h-px mx-2 my-1 ${isLight ? "bg-stone-100" : "bg-white/5"}`} />
                      <button onClick={() => { setIsMenuOpen(false); setShowConfirm(true); }}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-red-500/70 hover:text-red-500 hover:bg-red-500/5 w-full">
                        <LogOut size={15} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{t.logout}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

            ) : (
              <div className="flex items-center gap-1.5 xl:gap-4">
                <Link to="/login"
                  className={`border-2 px-2.5 py-2 xl:px-5 xl:py-3 2xl:px-8 2xl:py-4 rounded-lg transition-all flex items-center gap-2 font-black tracking-widest whitespace-nowrap
                    ${isLight ? "bg-stone-100 border-stone-200 text-stone-600 hover:bg-stone-900 hover:text-white" : "bg-white/5 border-white/10 text-stone-300 hover:bg-white hover:text-black"}`}>
                  <LogIn size={14} />
                  <span className="text-[9px] xl:text-sm 2xl:text-base uppercase">{t.login}</span>
                </Link>
                <Link to="/register"
                  className="bg-amber-600/10 border-2 border-amber-600/60 px-2.5 py-2 xl:px-5 xl:py-3 2xl:px-8 2xl:py-4 whitespace-nowrap rounded-lg text-amber-500 hover:bg-amber-600 hover:text-white transition-all flex items-center gap-2 font-black shadow-lg">
                  <LockOpen size={14} />
                  <span className="text-[9px] xl:text-sm 2xl:text-base uppercase">{t.register}</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Modal confirmar logout */}
      {showConfirm && (
        <div className="fixed inset-0 z-[1002] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setShowConfirm(false)} />
          <div className={`relative border w-full max-w-md overflow-hidden rounded-2xl shadow-2xl
            ${isLight ? "bg-white border-stone-200" : "bg-[#1a1614] border-white/10"}`}>
            <div className="bg-red-600/10 border-b border-red-600/20 p-4 flex items-center gap-3">
              <AlertTriangle className="text-red-500" size={18} />
              <span className="text-red-500 font-mono text-[14px] tracking-[0.3em] font-bold uppercase">{t.logout}</span>
            </div>
            <div className="p-8 text-center">
              <h3 className={`text-xl font-black italic uppercase tracking-tighter mb-4 ${isLight ? "text-stone-900" : "text-white"}`}>
                {t.confirmLogout} <span className="text-red-600">{t.exit}</span>?
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={handleLogoutConfirm}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl uppercase tracking-widest text-xs">
                  {t.confirm}
                </button>
                <button onClick={() => setShowConfirm(false)}
                  className={`flex-1 font-black py-4 rounded-xl uppercase tracking-widest text-xs
                    ${isLight ? "bg-stone-100 text-stone-600" : "bg-stone-800 text-white"}`}>
                  {t.keep}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pestaña del borde izquierdo: abre el menú lateral con un clic o arrastrándola hacia la derecha;
          arrastrada arriba o abajo (o con las flechas), cambia de altura.
          No sale en la página de inicio en pantallas grandes, donde ya se ve su panel lateral. */}
      {!isDrawerOpen && (
        <button
          type="button"
          aria-label={t.menu}
          title={t.menu}
          aria-expanded={false}
          onClick={(e) => { if (e.detail === 0) setIsDrawerOpen(true); }}
          onKeyDown={(e) => {
            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
            e.preventDefault();
            const next = clampHandleTop(handleTop * window.innerHeight + (e.key === "ArrowUp" ? -40 : 40));
            setHandleTop(next);
            localStorage.setItem(HANDLE_KEY, String(next));
          }}
          onPointerDown={(e) => {
            // El eje se decide al moverse: en horizontal abre el menú; en vertical cambia la pestaña de altura.
            dragStart.current = { x: e.clientX, y: e.clientY, top: handleTop * window.innerHeight, axis: null };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const start = dragStart.current;
            if (!start) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (!start.axis && Math.hypot(dx, dy) > 6) start.axis = Math.abs(dy) > Math.abs(dx) ? "y" : "x";
            if (start.axis === "x") setDragX(Math.max(0, Math.min(DRAWER_WIDTH, dx)));
            if (start.axis === "y") setHandleTop(clampHandleTop(start.top + dy));
          }}
          onPointerUp={(e) => {
            const start = dragStart.current;
            if (!start) return;
            dragStart.current = null;
            setDragX(null);
            if (start.axis === "y") {
              localStorage.setItem(HANDLE_KEY, String(clampHandleTop(start.top + e.clientY - start.y)));
              return;
            }
            // Un clic (sin apenas moverse) o un arrastre de más de un tercio hacia la derecha abren el menú.
            if (!start.axis || e.clientX - start.x > DRAWER_WIDTH / 3) setIsDrawerOpen(true);
          }}
          onPointerCancel={() => { dragStart.current = null; setDragX(null); }}
          style={{ top: `${handleTop * 100}%` }}
          className={`${location.pathname === "/" ? "lg:hidden" : ""} print:hidden fixed left-0 -translate-y-1/2 z-[55] h-36 pl-[15px] pr-2 flex items-center touch-none cursor-grab active:cursor-grabbing group focus-visible:outline-none`}
        >
          {/* Cápsula con el motivo de la web: la barra ámbar larga y los cuatro trazos cortos (como en el panel de inicio). */}
          <span className={`flex flex-col items-center gap-1.5 py-3 w-4 rounded-full border-2 shadow-lg transition-all group-hover:scale-110 group-hover:border-amber-600 group-focus-visible:border-amber-500
            ${isLight ? "bg-[#f0ebe3] border-stone-300" : "bg-[#0f0e0c] border-[#2a2520]"}`}>
            <span className="block w-[3px] h-6 rounded-full bg-amber-600" />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`block w-[3px] h-2 rounded-full transition-colors group-hover:bg-amber-600/50 ${isLight ? "bg-stone-300" : "bg-[#2a2520]"}`} />
            ))}
          </span>
        </button>
      )}

      {/* Overlay drawer */}
      {(isDrawerOpen || dragX > 0) && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          style={dragX !== null ? { opacity: dragX / DRAWER_WIDTH } : undefined}
          onClick={() => setIsDrawerOpen(false)} />
      )}

      {/* Menú lateral con todas las secciones (móvil y ordenador) */}
      {/* Cerrado, `invisible` (visibility: hidden) lo saca del teclado y de los clics; se usaba `inert`, pero Opera GX
          no reactivaba los enlaces al quitarlo. Al cerrar, la visibilidad cambia cuando acaba el deslizamiento. */}
      <div aria-hidden={!isDrawerOpen && dragX === null}
        style={dragX !== null ? { transform: `translateX(${dragX - DRAWER_WIDTH}px)`, transition: "none" } : undefined}
        className={`print:hidden fixed top-0 left-0 h-full w-72 z-[70] flex flex-col transition-[transform,visibility] duration-300 ease-in-out
        ${isDrawerOpen ? "translate-x-0 visible" : `-translate-x-full ${dragX !== null ? "visible" : "invisible"}`}
        ${isLight ? "bg-[#f0ebe3] border-r border-stone-200" : "bg-[#0f0e0c] border-r border-[#2a2520]"}`}>

        <div className={`flex items-center justify-between px-4 py-4 border-b ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
          <Link to="/" onClick={() => setIsDrawerOpen(false)} className="flex items-center gap-2.5">
            <img src={paleoLogo} alt="PaleoArchivo" className="w-10 h-10 object-contain" />
            <span className={`font-mono text-[13px] font-black uppercase tracking-widest ${isLight ? "text-stone-700" : "text-[#f5e6c8]"}`}>
              Paleo<span className="text-amber-600">Archivo</span>
            </span>
          </Link>
          <button onClick={() => setIsDrawerOpen(false)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${isLight ? "text-stone-400 hover:text-stone-700" : "text-[#8f7f6a] hover:text-[#f5e6c8]"}`}>
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
          {navSectionsFor(kiosk).map(({ to, emoji, label: [section, key] }) => (
            <Link key={to} to={to} onClick={() => setIsDrawerOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-mono text-[11px] uppercase tracking-wide font-bold
                ${isLight ? "text-stone-600 hover:bg-amber-50 hover:text-amber-700" : "text-[#c8b89a] hover:bg-amber-600/10 hover:text-amber-500"}`}>
              <span className="text-base w-5 text-center">{emoji}</span>{tSection(section)[key]}
            </Link>
          ))}

          <div className={`my-2 h-px ${isLight ? "bg-stone-200" : "bg-[#2a2520]"}`} />

          <button onClick={() => { openWhatsNew(); setIsDrawerOpen(false); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all font-mono text-[11px] uppercase tracking-wide font-bold
              ${isLight ? "text-stone-600 hover:bg-amber-50 hover:text-amber-700" : "text-[#c8b89a] hover:bg-amber-600/10 hover:text-amber-500"}`}>
            <span className="text-base w-5 text-center">✨</span>{t.whatsNew}
          </button>

          <button onClick={() => { goToRandomAnimal(); setIsDrawerOpen(false); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all font-mono text-[11px] uppercase tracking-wide font-bold
              ${isLight ? "text-stone-600 hover:bg-amber-50 hover:text-amber-700" : "text-[#c8b89a] hover:bg-amber-600/10 hover:text-amber-500"}`}>
            <span className="text-base w-5 text-center">🎲</span>{t.randomAnimal}
          </button>

          <button onClick={() => { openTimeline(); setIsDrawerOpen(false); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-left transition-all font-mono text-[11px] uppercase tracking-wide font-bold
              ${isLight ? "text-stone-600 hover:bg-amber-50 hover:text-amber-700" : "text-[#c8b89a] hover:bg-amber-600/10 hover:text-amber-500"}`}>
            <Clock size={15} className="shrink-0" />{timelineLabel}
          </button>

          <div className={`my-2 h-px ${isLight ? "bg-stone-200" : "bg-[#2a2520]"}`} />

          {[
            { to: "/era/ediacarico", label: tSection("periodNames")["Ediacárico"], color: "#9b7bd6" },
            { to: "/era/paleozoico", label: eraNames.Paleozoico, color: "#6aafc5" },
            { to: "/era/mesozoico",  label: eraNames.Mesozoico,  color: "#6abf6a" },
            { to: "/era/cenozoico",  label: eraNames.Cenozoico,  color: "#cf9a5a" },
          ].map(({ to, label, color }) => (
            <Link key={to} to={to} onClick={() => setIsDrawerOpen(false)}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all font-mono text-[10px] uppercase tracking-widest ${isLight ? "hover:bg-stone-100" : "hover:bg-white/5"}`}>
              <span style={{ background: color }} className="w-2 h-2 rounded-full shrink-0" />
              <span style={{ color }}>{label}</span>
            </Link>
          ))}
        </div>

        {/* Footer drawer — tema + idioma */}
        <div className={`px-3 py-4 border-t flex flex-col gap-3 ${isLight ? "border-stone-200" : "border-[#2a2520]"}`}>
          {/* Tema */}
          <button onClick={toggleTheme}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl w-full transition-all font-mono text-[11px] uppercase tracking-wide font-bold
              ${isLight ? "text-stone-600 hover:bg-amber-50" : "text-[#c8b89a] hover:bg-amber-600/10"}`}>
            {isLight ? <Moon size={15} /> : <Sun size={15} />}
            {isLight ? (t.darkMode) : (t.lightMode)}
          </button>

          {/* Idioma — fila de banderas */}
          <div className="flex items-center gap-2 px-2">
            <span className={`font-mono text-[9px] uppercase tracking-widest shrink-0 ${isLight ? "text-stone-400" : "text-stone-500"}`}>
              {t.langShort}
            </span>
            <div className="flex items-center gap-1">
              {LANGUAGES.map(({ code, flag }) => (
                <button
                  key={code}
                  onClick={() => { handleSelectLanguage(code); setIsDrawerOpen(false); }}
                  aria-label={code}
                  className={`text-xl leading-none p-1.5 rounded-lg transition-all
                    ${code === language
                      ? "bg-amber-500/20 ring-1 ring-amber-500/50 opacity-100"
                      : "opacity-35 hover:opacity-80"}`}
                >
                  {flag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
