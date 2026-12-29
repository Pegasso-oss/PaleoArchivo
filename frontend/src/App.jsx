import React, { lazy, Suspense, useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useUser } from "./context/useUser";
import { reloadOnce } from "./utils/reloadOnce";

// Cada página se carga al visitarla. Si su archivo ya no existe (se publicó una versión nueva con la pestaña
// abierta), se recarga la dirección en vez de dejar la página en blanco; mientras, sigue la página anterior.
const page = (load) => lazy(() => load().catch((err) => {
  if (reloadOnce()) return new Promise(() => {});
  throw err;
}));

const AdminPage = page(() => import("./pages/AdminPage.jsx"));
const LandingPage = page(() => import("./pages/LandingPage.jsx"));
const DinoDetailPage = page(() => import("./pages/DinoDetailPage.jsx"));
const FavoritesPage = page(() => import("./pages/FavoritesPage.jsx"));
const ProfilePage = page(() => import("./pages/ProfilePage.jsx"));
const ArchivoPage = page(() => import("./pages/ArchivoPage.jsx"));
const TopFavoritosPage = page(() => import("./pages/TopFavoritosPage.jsx"));
const PaleoMapPage = page(() => import("./pages/PaleoMapPage.jsx"));
const ComparadorPage = page(() => import("./pages/ComparadorPage.jsx"));
const SugerirPage = page(() => import("./pages/SugerirPage.jsx"));
const ExtinctionPage = page(() => import("./pages/ExtinctionPage.jsx"));
const TreePage = page(() => import("./pages/TreePage.jsx"));
const SearchPage = page(() => import("./pages/SearchPage.jsx"));
const DesfilePage = page(() => import("./pages/DesfilePage.jsx"));
const CercaPage = page(() => import("./pages/CercaPage.jsx"));
const EstadisticasPage = page(() => import("./pages/EstadisticasPage.jsx"));
const RaicesPage = page(() => import("./pages/RaicesPage.jsx"));
const MitosPage = page(() => import("./pages/MitosPage.jsx"));
const RutasPage = page(() => import("./pages/RutasPage.jsx"));
const GlosarioPage = page(() => import("./pages/GlosarioPage.jsx"));
const ReconstruccionesPage = page(() => import("./pages/ReconstruccionesPage.jsx"));
const NovedadesPage = page(() => import("./pages/NovedadesPage.jsx"));
const EmbedPage = page(() => import("./pages/EmbedPage.jsx"));
const DatosAbiertosPage = page(() => import("./pages/DatosAbiertosPage.jsx"));
const BetaPage = page(() => import("./pages/BetaPage.jsx"));
const SitesPage = page(() => import("./pages/SitesPage.jsx"));
const PangeaPage = page(() => import("./pages/PangeaPage.jsx"));
const ConvivenciaPage = page(() => import("./pages/ConvivenciaPage.jsx"));
const TimeTreePage = page(() => import("./pages/TimeTreePage.jsx"));
const BiodiversityPage = page(() => import("./pages/BiodiversityPage.jsx"));
const ClimatePage = page(() => import("./pages/ClimatePage.jsx"));
const LandscapesPage = page(() => import("./pages/LandscapesPage.jsx"));
const FoodWebPage = page(() => import("./pages/FoodWebPage.jsx"));
const PrivacidadPage = page(() => import("./pages/PrivacidadPage.jsx"));
const TriviaPage = page(() => import("./pages/TriviaPage.jsx"));
const MuseoPage = page(() => import("./pages/MuseoPage.jsx"));
const HistoriaPage = page(() => import("./pages/HistoriaPage.jsx"));
const GuiaFosilesPage = page(() => import("./pages/GuiaFosilesPage.jsx"));
const EdiacaricoPage = page(() => import("./pages/EdiacaricoPage.jsx"));
const PaleozoicoPage = page(() => import("./pages/PaleozoicoPage.jsx"));
const CambricoPage = page(() => import("./pages/CambricoPage.jsx"));
const OrdovicicoPage = page(() => import("./pages/OrdovicicoPage.jsx"));
const SiluricoPage = page(() => import("./pages/SiluricoPage.jsx"));
const DevonicoPage = page(() => import("./pages/DevonicoPage.jsx"));
const CarboniferoPage = page(() => import("./pages/CarboniferoPage.jsx"));
const PermicoPage = page(() => import("./pages/PermicoPage.jsx"));
const MesozoicoPage = page(() => import("./pages/MesozoicoPage.jsx"));
const TriasicoPage = page(() => import("./pages/TriasicoPage.jsx"));
const JurasicoPage = page(() => import("./pages/JurasicoPage.jsx"));
const CretacicoPage = page(() => import("./pages/CretacicoPage.jsx"));
const CenozoicoPage = page(() => import("./pages/CenozoicoPage.jsx"));
const PaleogenoPage = page(() => import("./pages/PaleogenoPage.jsx"));
const PaleocenoPage = page(() => import("./pages/PaleocenoPage.jsx"));
const EocenoPage = page(() => import("./pages/EocenoPage.jsx"));
const OligocenoPage = page(() => import("./pages/OligocenoPage.jsx"));
const NeogenoPage = page(() => import("./pages/NeogenoPage.jsx"));
const MiocenoPage = page(() => import("./pages/MiocenoPage.jsx"));
const PliocenoPage = page(() => import("./pages/PliocenoPage.jsx"));
const CuaternarioPage = page(() => import("./pages/CuaternarioPage.jsx"));
const PleistocenoPage = page(() => import("./pages/PleistocenoPage.jsx"));
const HolocenoPage = page(() => import("./pages/HolocenoPage.jsx"));

import Header        from "./components/Header.jsx";
import WhatsNewPopup from "./components/WhatsNew.jsx";
import Welcome       from "./components/Welcome.jsx";
import Footer        from "./components/Footer.jsx";
// Login y Register usan framer-motion: se cargan al abrir su ruta para no meterla en la primera visita.
const Login = page(() => import("./components/Login.jsx"));
const Register = page(() => import("./components/Register.jsx"));
import Toast         from "./components/Toast.jsx";
import TimelineModal from "./components/TimelineModal.jsx";
import KioskGuard    from "./components/KioskGuard.jsx";

function App() {
  const location = useLocation();
  const { theme } = useUser();
  const isLight = theme === "light";

  const [toast, setToast] = useState({ isVisible: false, message: "", type: "success" });

  // La tarjeta para insertar en otras webs (/insertar/...) va sola, sin cabecera, pie ni novedades.
  const isEmbed = location.pathname.startsWith("/insertar/");
  const hideHeader = isEmbed || location.pathname === "/login" || location.pathname === "/register" || location.pathname === "/admin";

  useEffect(() => {
    document.body.style.backgroundColor = isLight ? "#f8f6f2" : "#1d1914";
    document.body.style.transition = "background-color 0.4s ease";
  }, [isLight]);

  return (
    <div className={`min-h-screen flex flex-col selection:bg-amber-500/30 transition-all duration-500 ${
      isLight ? "light-theme bg-[#f8f6f2] text-stone-900" : "bg-[#1d1914] text-white"
    }`}>
      {!hideHeader && <Header />}
      {!hideHeader && <WhatsNewPopup />}
      {!hideHeader && <Welcome />}

      <div style={{ position: "relative", zIndex: 99999 }}>
        <Toast
          isVisible={toast.isVisible}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, isVisible: false })}
        />
      </div>

      <main className="flex-grow flex flex-col">
        <Suspense fallback={<div className="flex-grow" aria-busy="true" />}>
          <Routes>

          {/* PERSONAL */}
          <Route path="/"              element={<LandingPage />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/register"      element={<Register />} />
          <Route path="/favorites"     element={<FavoritesPage />} />
          <Route path="/perfil"        element={<ProfilePage />} />
          <Route path="/animal/:id"    element={<DinoDetailPage />} />
          <Route path="/archivo"       element={<ArchivoPage />} />
          <Route path="/top-favoritos" element={<TopFavoritosPage />} />
          <Route path="/mapa"          element={<PaleoMapPage />} />
          <Route path="/comparador"    element={<ComparadorPage />} />
          <Route path="/sugerir"       element={<SugerirPage />} />
          <Route path="/admin"         element={<AdminPage />} />
          <Route path="/arbol"         element={<TreePage />} />
          <Route path="/buscar"        element={<SearchPage />} />
          <Route path="/desfile"       element={<DesfilePage />} />
          <Route path="/cerca"         element={<CercaPage />} />
          <Route path="/estadisticas"  element={<EstadisticasPage />} />
          <Route path="/raices"        element={<RaicesPage />} />
          <Route path="/mitos"         element={<MitosPage />} />
          <Route path="/rutas"         element={<RutasPage />} />
          <Route path="/rutas/:id"     element={<RutasPage />} />
          <Route path="/glosario"      element={<GlosarioPage />} />
          <Route path="/reconstrucciones" element={<ReconstruccionesPage />} />
          <Route path="/novedades"     element={<NovedadesPage />} />
          <Route path="/insertar/:id"  element={<EmbedPage />} />
          <Route path="/datos-abiertos" element={<DatosAbiertosPage />} />
          <Route path="/beta"          element={<BetaPage />} />
          <Route path="/yacimientos"     element={<SitesPage />} />
          <Route path="/pangea"          element={<PangeaPage />} />
          <Route path="/convivencia"     element={<ConvivenciaPage />} />
          <Route path="/arbol-tiempo"    element={<TimeTreePage />} />
          <Route path="/biodiversidad"   element={<BiodiversityPage />} />
          <Route path="/clima"           element={<ClimatePage />} />
          <Route path="/paisajes"        element={<LandscapesPage />} />
          <Route path="/red-trofica"     element={<FoodWebPage />} />
          <Route path="/yacimientos/:id" element={<SitesPage />} />
          <Route path="/privacidad"    element={<PrivacidadPage />} />
          <Route path="/trivia"        element={<TriviaPage />} />
          <Route path="/museo"         element={<MuseoPage />} />
          <Route path="/historia"      element={<HistoriaPage />} />
          <Route path="/guia-fosiles"  element={<GuiaFosilesPage />} />
          <Route path="/extinciones"   element={<ExtinctionPage />} />
          <Route path="/extincion/:id" element={<ExtinctionPage />} />
          
          {/* Precambrico */}
          <Route path="/era/ediacarico"             element={<EdiacaricoPage />} />

          {/* PALEOZOICO */}
          <Route path="/era/paleozoico"             element={<PaleozoicoPage />} />
          <Route path="/era/paleozoico/cambrico"    element={<CambricoPage />} />
          <Route path="/era/paleozoico/ordovicico"  element={<OrdovicicoPage />} />
          <Route path="/era/paleozoico/silurico"    element={<SiluricoPage />} />
          <Route path="/era/paleozoico/devonico"    element={<DevonicoPage />} />
          <Route path="/era/paleozoico/carbonifero" element={<CarboniferoPage />} />
          <Route path="/era/paleozoico/permico"     element={<PermicoPage />} />

          {/* MESOZOICO */}
          <Route path="/era/mesozoico"           element={<MesozoicoPage />} />
          <Route path="/era/mesozoico/triasico"  element={<TriasicoPage />} />
          <Route path="/era/mesozoico/jurasico"  element={<JurasicoPage />} />
          <Route path="/era/mesozoico/cretacico" element={<CretacicoPage />} />

          {/* CENOZOICO */}
          <Route path="/era/cenozoico" element={<CenozoicoPage />} />

          <Route path="/era/cenozoico/paleogeno"           element={<PaleogenoPage />} />
          <Route path="/era/cenozoico/paleogeno/paleoceno" element={<PaleocenoPage />} />
          <Route path="/era/cenozoico/paleogeno/eoceno"    element={<EocenoPage />} />
          <Route path="/era/cenozoico/paleogeno/oligoceno" element={<OligocenoPage />} />

          <Route path="/era/cenozoico/neogeno"          element={<NeogenoPage />} />
          <Route path="/era/cenozoico/neogeno/mioceno"  element={<MiocenoPage />} />
          <Route path="/era/cenozoico/neogeno/plioceno" element={<PliocenoPage />} />

          <Route path="/era/cenozoico/cuaternario"             element={<CuaternarioPage />} />
          <Route path="/era/cenozoico/cuaternario/pleistoceno" element={<PleistocenoPage />} />
          <Route path="/era/cenozoico/cuaternario/holoceno"    element={<HolocenoPage />} />

          </Routes>
        </Suspense>
      </main>

      {!hideHeader && location.pathname !== "/arbol" && <Footer />}

      {/* Modal cronología — fuera del layout, se gestiona solo */}
      {!isEmbed && <TimelineModal />}
      <KioskGuard />
    </div>
  );
}

export default App;
