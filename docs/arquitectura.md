# Arquitectura de PaleoArchivo

## Stack tecnológico

| Capa | Tecnología | Versión |
|---|---|---|
| Frontend | React + Vite | 19 / 8 |
| Estilos | Tailwind CSS | 3 |
| Animaciones | Framer Motion | — |
| Iconos | Lucide React | — |
| Routing | React Router | 7 |
| HTTP client | Axios | — |
| Mobile | Capacitor | — |
| Backend | Node.js + Express | — |
| Base de datos | MongoDB + Mongoose | — |
| Auth | JWT + bcryptjs | — |

---

## Estructura de carpetas

```
PaleoArchivo/
├── frontend/
│   ├── public/
│   │   └── achievements/            # Medallas PNG de logros
│   └── src/
│       ├── api/
│       │   └── apiClient.js          # Axios centralizado con JWT automático
│       ├── assets/
│       │   └── logo.webp
│       ├── components/
│       │   ├── DinoCard.jsx          # Tarjeta de animal con rivales y favorito
│       │   ├── EraCard.jsx           # Tarjeta de era geológica
│       │   ├── Header.jsx            # Navegación global con tema e idioma
│       │   ├── Toast.jsx             # Notificaciones temporales
│       │   ├── Login.jsx             # Formulario de login
│       │   └── Register.jsx          # Formulario de registro
│       ├── context/
│       │   ├── contexts.js           # Objetos de contexto (User, Favorites, Timeline)
│       │   ├── UserContext.jsx       # Provider de tema e idioma
│       │   ├── useUser.js            # Hook para consumir UserContext
│       │   ├── FavoritesContext.jsx  # Provider de favoritos
│       │   ├── useFavorites.js       # Hook para consumir FavoritesContext
│       │   └── TimelineContext.jsx   # Provider del panel de cronología
│       ├── data/
│       │   ├── allData.js            # Agrega todos los periodos en un array
│       │   ├── dietConfig.js         # Fuente de verdad de dietas
│       │   ├── catalogValidation.js  # Reglas editoriales (CI + /admin)
│       │   ├── animalCoords.js       # Coordenadas y región de cada ficha (generado desde el catálogo)
│       │   ├── paleomapCoords.js     # Funciones del mapa sobre esas coordenadas
│       │   ├── sizeUtils.js          # Medidas de texto → metros y categorías de tamaño
│       │   ├── extinctionData.js     # Dossiers de extinciones masivas (4 idiomas)
│       │   ├── relatedAnimals.js     # Puntuación de especies relacionadas
│       │   ├── randomAnimal.js       # Ficha al azar (modo aleatorio)
│       │   ├── translations/         # Cadenas de texto, un archivo por idioma (es, en, fr, it)
│       │   ├── i18n.js               # Carga solo el idioma activo
│       │   ├── ediacarico.js
│       │   ├── cambrico.js
│       │   ├── ordovicico.js
│       │   ├── silurico.js
│       │   ├── devonico.js
│       │   ├── carbonifero.js
│       │   ├── permico.js
│       │   ├── triasico.js
│       │   ├── jurasico.js
│       │   ├── cretacico.js
│       │   ├── paleoceno.js
│       │   ├── eoceno.js
│       │   ├── oligoceno.js
│       │   ├── mioceno.js
│       │   ├── plioceno.js
│       │   ├── pleistoceno.js
│       │   └── holoceno.js
│       ├── hooks/
│       │   └── useTranslation.js     # Hook que expone t() y tSection()
│       └── pages/
│           ├── LandingPage.jsx       # Home con buscador y filtros
│           ├── DinoDetailPage.jsx    # Ficha completa de un animal
│           ├── ArchivoPage.jsx       # Página de archivo por dieta/tipo/tamaño
│           ├── SearchPage.jsx        # /buscar — búsqueda avanzada con filtros en la URL
│           ├── ExtinctionPage.jsx    # /extinciones y /extincion/:id — dossiers
│           ├── FavoritesPage.jsx     # Favoritos del usuario
│           ├── ProfilePage.jsx       # Perfil, historial, notas y logros
│           ├── AdminPage.jsx         # Administración y revisión editorial
│           └── PaleoMapPage.jsx      # Mapa paleogeográfico de hallazgos
│
├── backend/
│   ├── middleware/
│   │   └── auth.js                   # Verificación de JWT en rutas protegidas
│   ├── models/
│   │   ├── User.js                   # Modelo Mongoose: username, email, password, bio, avatar, favorites
│   │   └── Animal.js                 # Modelo preparado para una futura migración del catálogo
│   ├── routes/
│   │   ├── auth.js                   # Registro y login
│   │   ├── notes.js                  # Notas privadas por animal
│   │   ├── suggestions.js            # Sugerencias de especies
│   │   ├── achievements.js           # Comprobación y consulta de logros
│   │   └── admin.js                  # Panel de administración protegido
│   └── server.js                     # Entry point, CORS, rutas
│
└── docs/                             # Esta documentación
```

---

## Flujo de datos

### Autenticación

```
Cliente → POST /register o /login
       ← { token, userId, username, avatar }
       → localStorage: auth, token, userId, username, avatar
       → UserContext actualiza el estado global
```

### Favoritos

```
DinoCard (click estrella)
  → apiClient.post("/favorites/add", { userId, dinoId, nombre })
  ← array actualizado de favoritos
  → FavoritesContext.setFavorites(...)
  → DinoCard re-renderiza con estrella activa
```

### Buscador + filtros

```
LandingPage
  → estado local: searchTerm, activeDiet, activeType, activeSize
  → filteredDinos = allAnimals.filter(matchSearch && matchDiet && matchType && matchSize)
  → dropdown de resultados en tiempo real (máx. 8)
  → ArchivoShortcut aparece cuando hay filtro activo → /archivo?diet=X o ?tipo=X o ?size=X
```

### Catálogo y revisión editorial

```
Archivos en frontend/src/data/
  → allData.js agrega los 17 períodos y sus fichas
  → páginas públicas consumen allAnimals
  → /admin > Animales permite buscar, filtrar y ver el informe del validador editorial
    (src/data/catalogValidation.js, mismas reglas que el CI)
  → no escribe en la API ni en MongoDB
```

El catálogo se publica como parte de la compilación del frontend. La edición persistente desde el panel exige una futura migración completa a una API y MongoDB; el modelo `Animal` del backend no está conectado al catálogo público actual.

### Rivalidades

```
Objeto animal:
  rival: [{ id: 13, rol: "presa" }, { id: 17, rol: "competidor" }]

DinoCard:
  → busca objetos completos en allAnimals por id
  → renderiza badge con foto en escala de grises
  → borde: rojo (depredador) | azul (presa) | ámbar (competidor)

DinoDetailPage:
  → sección "Rivalidad Biológica" con tarjeta por rival
  → texto generado dinámicamente según rol e idioma
```

---

## Gestión de estado

| Estado | Dónde vive | Qué contiene |
|---|---|---|
| Tema (claro/oscuro) | `UserContext` | `theme`, `toggleTheme` |
| Idioma | `UserContext` | `language`, `setLanguage` |
| Favoritos | `FavoritesContext` | `favorites[]`, `isFavorite()`, `setFavorites()` |
| Filtros de búsqueda | `LandingPage` (local) | `activeDiet`, `activeType`, `activeSize`, `searchTerm` |
| Toast | Cada página (local) | `{ show, msg, type }` |

---

## Internacionalización

Las cadenas de texto viven en `src/data/translations/<idioma>.js` (`es`, `en`, `fr`, `it`), organizadas por sección. La web solo descarga el idioma activo (`src/data/i18n.js`); `src/data/translations.js` los reúne para el validador. El hook `useTranslation` expone:

- `t(key)` — para claves simples
- `tSection(section)` — para obtener un objeto de sección completo

El idioma activo se guarda en `UserContext` y persiste en `localStorage`.

Ver [`traducciones.md`](./traducciones.md) para más detalle.

## Sin conexión y rendimiento

- **Service worker** (`vite-plugin-pwa`, configurado en `frontend/vite.config.js`): tras la primera visita guarda toda la web compilada, que incluye las fichas y los artículos en los cuatro idiomas (unos 1,4 MB comprimidos), y sirve `index.html` a cualquier ruta sin conexión. Las fotos externas se guardan al verlas (caché `fotos`, 400 como máximo, 60 días). Quedan fuera de la copia los datos abiertos (`/datos/`), los PNG originales de las medallas y lo necesario para el PDF; se descargan al usarse. Se registra desde `main.jsx` solo en producción y nunca dentro de la app de Android. Con `autoUpdate`, cada despliegue nuevo sustituye la copia al volver a abrir la web. Cada página se descarga al visitarla y sus archivos cambian de nombre en cada despliegue, así que una pestaña abierta desde antes puede pedir uno que ya no existe: `App.jsx` (las páginas) y `main.jsx` (el evento `vite:preloadError`, también para idiomas y PDF) recargan entonces la misma dirección, como mucho una vez cada 10 segundos (`utils/reloadOnce.js`), en vez de dejar la página en blanco.
- **Trozos de código** (`codeSplitting` en `vite.config.js`): React, iconos, d3 y framer-motion van en trozos aparte; framer-motion solo lo cargan las páginas que lo usan.
- **Textos por idioma** (`src/data/i18n.js`): se descarga solo el idioma activo.
- **Fotos a medida** (`sizedImage` en `src/data/imageFit.js`): las listas y tarjetas piden a Wikimedia Commons y a Imgur la foto al tamaño en que se muestra, con `loading="lazy"`.
- **Medallas de logros**: la web usa `public/achievements/<id>.webp` (168 px de alto, unos 7 KB cada una); los `.png` de al lado son los originales a tamaño completo, para regenerarlas si cambian.

## Modo museo

- **Etiquetas con QR** (`src/pages/MuseoPage.jsx`, `src/components/QrCode.jsx` con `qrcode-generator`): el QR se dibuja en SVG a partir de la matriz del código, con nivel de corrección M y el margen de 4 módulos del estándar; apunta a `/animal/<nombre>` en `paleoarchivo.vercel.app`. Al imprimir solo salen las etiquetas.
- **Modo quiosco** (`src/data/kiosk.js`, `src/hooks/useKiosk.js`, `src/components/KioskGuard.jsx`): se guarda en `localStorage` (`paleo-kiosk`). Con él activo, la cabecera oculta las cuentas, los menús ocultan las secciones marcadas `hideInKiosk` en `navSections.js` (Modo museo y Sugerir especie), la web vuelve a la portada tras `KIOSK_IDLE_MINUTES` sin actividad y mantener pulsado el logo 2 s lleva a `/museo` para desactivarlo.
