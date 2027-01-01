# 🦖 PaleoArchivo

**PaleoArchivo** es una enciclopedia interactiva y visual sobre paleontología, desde el Ediacárico hasta el Holoceno. Es un registro digital diseñado para la divulgación científica con una interfaz de "archivo de expedición científica".

![Versión Móvil](https://img.shields.io/badge/Mobile-Responsive-brightgreen)
![Vite](https://img.shields.io/badge/Frontend-Vite-646CFF)
![TailwindCSS](https://img.shields.io/badge/Estilos-TailwindCSS-38B2AC)
![Multi-language](https://img.shields.io/badge/Language-ES%20|%20EN%20|%20FR%20|%20IT-orange)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933)
![Database](https://img.shields.io/badge/Base%20de%20datos-MongoDB-47A248)
![Auth](https://img.shields.io/badge/Auth-JWT-black)
![Android](https://img.shields.io/badge/Android-APK%20via%20Capacitor-3DDC84)

---

## 📸 Capturas de Pantalla

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/portada.jpg" alt="Portada: buscador, filtros rápidos, dato curioso y animal aleatorio"><br><sub>Portada: buscador, filtros rápidos, dato curioso y animal aleatorio</sub></td>
    <td width="50%"><img src="docs/capturas/ficha.jpg" alt="Ficha: descripción, medidas, imagen acreditada y datos clave"><br><sub>Ficha: descripción, medidas, imagen acreditada y datos clave</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/busqueda-avanzada.jpg" alt="Búsqueda avanzada con filtros combinables"><br><sub>Búsqueda avanzada con filtros combinables</sub></td>
    <td width="50%"><img src="docs/capturas/busqueda-resultados.jpg" alt="Resultados con imagen de cada ficha"><br><sub>Resultados con imagen de cada ficha</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/arbol-de-la-vida.jpg" alt="Árbol de la vida navegable"><br><sub>Árbol de la vida navegable</sub></td>
    <td width="50%"><img src="docs/capturas/mapa-paleogeografico.jpg" alt="Mapa con cada ficha en su yacimiento, filtrable por era"><br><sub>Mapa con cada ficha en su yacimiento, filtrable por era</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/dossier-extincion.jpg" alt="Dossier de la extinción K-Pg"><br><sub>Dossier de la extinción K-Pg</sub></td>
    <td width="50%"><img src="docs/capturas/especies-vinculadas.jpg" alt="Especies vinculadas, con el motivo de cada vínculo"><br><sub>Especies vinculadas, con el motivo de cada vínculo</sub></td>
  </tr>
</table>

<p align="center"><img src="docs/capturas/portada-en.jpg" alt="Portada en inglés" width="70%"><br><sub>La misma portada en inglés: la interfaz está en cuatro idiomas</sub></p>

---

## 📍 Estado del proyecto

**Versión actual: v0.10 — Fichas completas.** El archivo reúne 224 fichas de 17 períodos geológicos, organizadas en un árbol de 132 clados que va de la Vida a cada especie. Cada ficha es un artículo de seis secciones con fuentes, escrito en español, inglés, francés e italiano, y la interfaz está traducida a los cuatro idiomas, comprobado en cada cambio.

La ambición del proyecto es convertirse en una referencia de divulgación paleontológica en cuatro idiomas: fichas tan completas como un artículo de enciclopedia, interfaz traducida de verdad y un catálogo editable con garantías. El [roadmap](#️-roadmap) recoge el camino.

| Indicador | Hoy | Objetivo |
|---|---|---|
| Fichas | 200 | 200 completas antes de crecer |
| Texto por ficha | ✅ Artículo de 6 secciones (mediana: 2 065 caracteres en español) | Mantenerlo al crecer |
| Idiomas del contenido | ✅ Texto propio en ES / EN / FR / IT, sin traducción automática | Mantenerlo |
| Campos de la ficha | Método 200/200 · Material 200/200 · Fuentes 200/200 (412) · Conservación 121/200 · Rivales 32/200 | Conservación y rivales solo con dato publicado |
| Textos de interfaz sin traducir | ✅ 0, comprobado en CI (`validate:i18n`) | Mantenerlo |

---

## ✨ Características

### Explorar
* **⏳ Cronología geológica** — Panel deslizante con los 17 períodos agrupados por era: clima, extinción, especies representativas y acceso directo.
* **🌳 Árbol de la vida** (`/arbol`) — Toda la jerarquía, de Vida a cada ficha, con zoom, arrastre, panel desplegable y fichas con foto. Las cadenas de un solo hijo se compactan para que el árbol se lea de un vistazo.
* **🔎 Búsqueda avanzada** (`/buscar`) — Texto, dieta, grupo, tamaño, período, estado, conservación y región de hallazgo, combinables y compartibles por URL.
* **📂 Archivo por filtro** — Cada dieta, grupo y tamaño tiene su página con descripción y listado completo.
* **🗺️ Mapa paleogeográfico** — Los yacimientos de referencia situados en la Tierra actual y reconstruidos en su posición antigua, con filtros por era.
* **☄️ Dossiers de extinciones masivas** — Ordovícico-Silúrico, Pérmico-Triásico y K-Pg: causas, víctimas, supervivientes, pruebas y fuentes.
* **📏 Desfile a escala** (`/desfile`) — Hasta 8 animales en fila a la misma escala, con persona, autobús o ballena azul como referencia; la selección se comparte por URL.
* **📍 Fósiles cerca de ti** (`/cerca`) — Se escribe un pueblo o una ciudad y un mapa con arrastre y zoom muestra los yacimientos del archivo más cercanos, sus animales y, con un botón, los hallazgos fósiles a menos de 50 km de la Paleobiology Database.
* **📊 El archivo en cifras** (`/estadisticas`) — Fichas por período, dieta y gran grupo, extremos y fuentes, calculado del catálogo.
* **🔤 Raíces de los nombres** (`/raices`) — 45 raíces griegas y latinas con su significado y las fichas que las llevan; cada ficha muestra las de su nombre.
* **❓ Mitos y realidades** (`/mitos`) — 16 ideas populares desmontadas con fuente, enlazadas a sus fichas.
* **🎲 Descubrimiento** — Animal aleatorio desde cualquier página, animal sorpresa en la portada y dato curioso dinámico.

### Fichas
* **📖 Artículo** — Resumen, anatomía, paleobiología, ecosistema, descubrimiento y debates abiertos, en cuatro idiomas, con enlaces a otras fichas y fuentes verificadas.
* **📑 Ficha técnica** — Nombre, significado, descripción, dieta, clado, era, medidas, conservación, método de hallazgo, material fósil y extinción.
* **🧬 Clasificación y parentesco** — Ruta completa en el árbol y un cladograma de sus parientes más cercanos del catálogo, ampliable y enlazado a `/arbol`.
* **📏 Escala de tamaño** — El animal dibujado junto a una persona o una mano a la misma escala; quien escribe su altura se ve a su medida.
* **🔊 Escuchar la ficha** — Lectura en voz alta del artículo en el idioma elegido y pronunciación del nombre.
* **🎧 Relatos de cada período** — Un relato corto por período, leído en voz alta, que cuenta cómo era el mundo y presenta a sus animales, en la página del período y en la cronología.
* **📍 Zona de hallazgo** — Mapa del yacimiento de referencia, con su nombre y coordenadas.
* **⚔️ Rivalidades** — Depredadores, presas y competidores, cada uno con su papel.
* **🔗 Relacionados** — Especies cercanas por período, dieta, parentesco y distancia entre yacimientos, con el motivo visible.
* **⚖️ Comparador** — Dos animales frente a frente, a escala.

### Usuarios
* **🔐 Cuenta** — Registro y login con JWT, perfil con avatar propio, bio, cambio de contraseña y borrado de cuenta.
* **⭐ Favoritos** — Guardados en la base de datos, con página propia y filtros; ranking global en `/top-favoritos`.
* **📝 Notas privadas e historial** — Notas por animal y fichas visitadas.
* **🏅 Logros** — Insignias con medallas y estadísticas personales.
* **💌 Sugerencias** — Formulario para proponer especies nuevas.

### Plataforma
* **🌍 Cuatro idiomas** — Español, inglés, francés e italiano (ver estado en el [roadmap](#️-roadmap)).
* **🌓 Tema claro y oscuro** — Archivo de museo o excavación nocturna, con persistencia.
* **🛠️ Administración editorial** — Revisión de usuarios, logros, sugerencias y catálogo, con el informe del validador.
* **✅ Calidad en CI** — Cada cambio pasa lint, validación editorial del catálogo y compilación.
* **📱 Responsive y Android** — Web adaptada a móvil, tablet y escritorio, y APK mediante Capacitor.

---

## 🗂️ Catálogo

**224 fichas** en **17 períodos geológicos**:

| Era | Periodos |
|---|---|
| Precámbrico | Ediacárico |
| Paleozoico | Cámbrico, Ordovícico, Silúrico, Devónico, Carbonífero, Pérmico |
| Mesozoico | Triásico, Jurásico, Cretácico |
| Cenozoico | Paleoceno, Eoceno, Oligoceno, Mioceno, Plioceno, Pleistoceno, Holoceno |

Cada ficha cuelga de un **clado** de `taxonomy.js`: un árbol de 123 nodos con nombres en cuatro idiomas, desde la biota de Ediacara y los artrópodos cámbricos hasta dinosaurios, aves, mamíferos y homininos.

El catálogo son datos estáticos en `frontend/src/data/` y se publica con el frontend. Antes de publicar, el validador editorial comprueba:

- IDs y nombres únicos, y campos obligatorios.
- Dieta, período, estado y conservación.
- Clado dentro del árbol.
- Imágenes, coordenadas, región y yacimiento de referencia.

Las reglas están en [`docs/datos.md`](docs/datos.md).

---

## 🏗️ Arquitectura

```
PaleoArchivo/
├── frontend/                   # React + Vite + Tailwind
│   ├── scripts/                # validate-catalog.mjs (CI)
│   └── src/
│       ├── api/                # apiClient.js: axios con JWT
│       ├── components/         # Header, DinoCard, AnimalMap, KinshipCladogram, SizeScale...
│       ├── context/            # Usuario, favoritos, cronología
│       ├── data/               # Fichas por período, taxonomy.js, animalCoords.js,
│       │                       # catalogValidation.js, translations/ (un archivo por idioma), extinctionData.js...
│       ├── hooks/              # useTranslation y traducción de contenido
│       └── pages/              # Landing, ficha, árbol, búsqueda, archivo, extinciones, admin...
├── backend/                    # Node.js + Express + MongoDB
│   ├── middleware/             # Verificación JWT
│   ├── models/                 # User (perfil, favoritos, notas, logros) y Animal (aún sin uso)
│   └── routes/                 # auth, notas, sugerencias, logros, admin, traducción
└── docs/                       # arquitectura.md, datos.md, api.md, traducciones.md, google-play.md
```

Más detalle en [`docs/arquitectura.md`](docs/arquitectura.md) y [`docs/api.md`](docs/api.md).

---

## 🚀 Tecnologías

| Capa | Tecnologías |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Framer Motion, React Router 7, Lucide, Axios |
| Backend | Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs |
| Móvil | Capacitor (Android) |
| Despliegue | Vercel (frontend), Render (backend), MongoDB Atlas |
| Calidad | ESLint, validador editorial propio, GitHub Actions |

---

## 🗺️ Roadmap

### ✅ Hecho

| Versión | Qué trajo |
|---|---|
| ≤ v0.5 | Catálogo base, usuarios y JWT, favoritos, buscador, rivalidades, 4 idiomas en la interfaz, cronología, comparador, mapa paleogeográfico, notas, logros, administración, APK Android |
| Calidad | Lint a cero errores, CI (lint + validación + build), validador editorial visible en administración |
| v0.6 | Dossiers de extinciones, escala de tamaño, catálogo a 200 fichas con imágenes de Wikimedia Commons acreditadas |
| v0.7 | Búsqueda avanzada, filtros por estado, conservación y región, relacionados con motivo, modo aleatorio |
| v0.8 | Taxonomía jerárquica (`clado`), árbol de la vida (`/arbol`), cladograma de parentesco en cada ficha, yacimiento validado en el mapa |
| v0.9 | Interfaz completa en ES / EN / FR / IT sin textos de respaldo, eras, dietas, métodos de hallazgo y errores del servidor traducidos, `validate:i18n` en CI |
| v0.10 | Artículo de seis secciones con fuentes en las 200 fichas y en 4 idiomas, datos de las fichas corregidos con las fuentes, método y material completos, fin de la traducción automática, cronología enlazada al catálogo |
| Contenido | Ediacárico de 8 a 16 fichas (Ikaria, Yorgia, Fractofusus, Funisia, Parvancorina, Arkarua, Haootia y Namacalathus): catálogo a 208 fichas |
| Contenido | Plioceno de 6 a 10 fichas (Titanis, Ardipithecus, Thalassocnus y Glyptotherium): catálogo a 212 fichas |
| Contenido | Ordovícico de 8 a 10 fichas (Megalograptus y Pentecopterus): catálogo a 214 fichas |
| Contenido | Paleoceno de 9 a 10 fichas (Chriacus) y Oligoceno de 9 a 10 (Janjucetus): catálogo a 216 fichas |
| Contenido | Carbonífero de 10 a 11 fichas (Edestus) y Silúrico de 10 a 11 (Parioscorpio): catálogo a 218 fichas |
| Contenido | Mioceno de 13 a 14 fichas (Odobenocetops) y Cámbrico de 11 a 13 (Titanokorys y Sidneyia): catálogo a 221 fichas |
| Contenido | Holoceno de 11 a 12 fichas (foca monje del Caribe) y Pérmico de 11 a 12 (Anteosaurus): catálogo a 223 fichas |
| Contenido | Oligoceno de 10 a 11 fichas (Mammalodon): catálogo a 224 fichas |

### 🗄️ v0.11 — Plataforma editorial

- [x] Diseñar la migración del catálogo estático a API y MongoDB: modelo, script de migración, permisos editoriales y plan de vuelta atrás. Aprobada y hecha por fases: [`docs/v0.11-plataforma-editorial.md`](docs/v0.11-plataforma-editorial.md).
- [x] Migrar, con el validador como guardián también en la API: `npm run import-catalog --prefix backend` importa las fichas en Mongo solo si pasan el validador y regeneran los archivos idénticos, sin escribir nada hasta `--aplicar` ([fase 6](docs/v0.11-plataforma-editorial.md#18-fase-6-hecha)). Ya ejecutado: 224 fichas en Mongo, y los archivos de datos llevan el aviso de que se editan desde el panel.
- [x] Edición persistente desde administración, con historial de cambios y revisión antes de publicar: editor de ficha y artículo, cola de revisión e historial en `/admin` ([fase 5](docs/v0.11-plataforma-editorial.md#16-fase-5-hecha)). Probada en producción: la primera publicación hizo su commit en `main` y apareció en el historial de la ficha.
- [x] **Historial público de cada ficha:** apartado "Historial de cambios" en la ficha con cada corrección publicada desde el panel, su resumen, sus fuentes y la fecha; solo aparece si la ficha tiene alguna. Incluye las correcciones de datos de la v0.10, reconstruidas con Git (185 fichas, `npm run import-history --prefix backend`) y mostradas campo a campo en los 4 idiomas ([apartado 19](docs/v0.11-plataforma-editorial.md#19-historial-de-la-v010-hecho)).
- [x] **Datos abiertos y fichas para insertar:** página [Datos abiertos](https://paleoarchivo.vercel.app/datos-abiertos) con los JSON públicos de solo lectura (`/datos/fichas.json` y `/datos/fichas/<id>.json`, con artículos y fuentes), generados en cada compilación, y botón «Insertar» en cada ficha con el código de una tarjeta (`/insertar/<nombre>`) para blogs o webs de colegios.

**Decisión de arquitectura:** no habrá edición parcial que se aparte del catálogo público; primero la migración completa.

### 📱 v0.12 — Offline y móvil

- [x] Catálogo completo disponible sin conexión: tras la primera visita, un service worker guarda la web entera (todas las fichas y sus artículos en los 4 idiomas, unos 1,4 MB comprimidos) y las fotos a medida que se ven. En Archivo completo, «Fotos sin conexión» guarda de una vez la foto principal de cada ficha en sus tres tamaños (474 fotos, unos 50 MB); las de webs que no permiten descargarlas (60) se siguen guardando al verlas. La foto de la ficha se pide ya a su tamaño también en Imgur (1024 px en lugar del original, que podía pesar varios MB). En la app de Android, que no tiene service worker, las fotos ya vistas se muestran sin conexión desde la caché del propio navegador de la app.
- [x] Rendimiento en móvil: primera carga de 305 a unos 213 KB comprimidos (animaciones fuera de la portada, textos solo del idioma activo, logo en WebP) y fotos a su tamaño y con carga diferida en listas, tarjetas y árbol.
- [x] **Arreglos de diseño en móvil:** cabecera con sesión que cabe en los 4 idiomas (novedades y cronología, en el menú lateral), comparador de tamaño con escala y etiquetas que se adaptan a pantallas estrechas y animales apoyados en el suelo, y nombres de la línea de extinciones que ya no se solapan. En la app de Android, «Fósiles cerca de ti» funcionaba con la ubicación del teléfono; desde la 0.13 ya no la pide.
- [ ] Preparación de la publicación en Google Play. *Hecho: [política de privacidad](https://paleoarchivo.vercel.app/privacidad) en 4 idiomas (borrador para revisar, enlazada en el pie), manifiesto con el nombre de la app, versión 0.12 (`versionCode` 12) firmada con una clave que no entra en el repositorio, sin analítica dentro de la app, [guía de publicación](docs/google-play.md) con la ficha de la tienda en 4 idiomas, las respuestas de seguridad de los datos, icono, gráfico de funciones, capturas y vídeo, y [página para apuntarse a la beta cerrada](https://paleoarchivo.vercel.app/beta) anunciada en la portada: cada tester deja su correo de Google y el panel tiene una pestaña «Beta» para copiarlos en la lista de correos de Play Console, y quien tenga cuenta con ese correo recibe el logro «Tester de la beta» con su medalla (4 idiomas; se apaga con `open: false` en `data/beta.js`). Falta, del dueño del proyecto: hacer la prueba cerrada con 12 testers durante 14 días y pedir el acceso a producción.*
- [x] **Renovar el panel de la cronología geológica:** barra del tiempo a escala (cada período ocupa lo que duró en los 635 millones de años), períodos por era que se despliegan en su sitio con duración, clima, extinción y su dossier, especies representativas enlazadas y enlace a la página del período; tema claro y oscuro, textos con contraste suficiente y foco de teclado que entra al abrir y vuelve al cerrar.

### 🕰️ v0.13 — Contexto: tiempo y ecosistemas

- [x] **¿Quién convivió con quién?:** [/convivencia](https://paleoarchivo.vercel.app/convivencia), una línea de tiempo a escala con una barra por ficha (hasta cinco), de su aparición a su extinción, que dice si coincidieron o cuánto tiempo las separa («entre el último estegosaurio y el primer tiranosaurio pasó más tiempo que entre el último tiranosaurio y hoy»). La aparición de las 224 fichas está en `lifespans.js`: 156 con la cifra de su artículo, 41 con la etapa que nombra, 7 con la edad de su yacimiento y 20 solo con su período, marcadas como aproximadas.
- [x] **Páginas de yacimientos:** [12 yacimientos](https://paleoarchivo.vercel.app/yacimientos), de Ediacara y Mistaken Point a La Brea, pasando por Chengjiang, Burgess, el Karoo, Morrison, Solnhofen, Flaming Cliffs, Hell Creek, Messel y el Fayum, con su edad, su ambiente, cómo se descubrieron, el mapa, una fuente y las 58 fichas halladas allí, en los 4 idiomas. Cada ficha enlaza a su yacimiento.
- [x] **Red trófica interactiva:** [/red-trofica](https://paleoarchivo.vercel.app/red-trofica), por período, los grupos de animales unidos por quién se comía a quién, con los depredadores arriba; al pulsar uno se iluminan sus presas, depredadores y competidores, y cada relación muestra su prueba (contenido estomacal, marcas de dientes, heridas curadas, isótopos…) y su fuente. Son 19 relaciones, cada una con su fuente: 6 rivalidades del catálogo y 13 nuevas, algunas con animales sin ficha (las presas de Microraptor, el águila de Haast). Solo entran relaciones con prueba publicada; las rivalidades del catálogo sin una siguen en su ficha pero no en la red, así que la red es deliberadamente incompleta.
- [x] **Su pariente vivo:** en las 224 fichas, el animal o grupo actual más cercano con su foto de Wikimedia Commons (Megatherium y los perezosos de tres dedos, el dodo y la paloma de Nicobar, el moa y los tinamúes, todos los dinosaurios con las aves…), o que sigue vivo o no dejó descendientes. 102 reglas, cada una con su fuente; cuando el parentesco se discute (trilobites, euriptéridos, mosasaurios, Ediacara…), la ficha lo dice sin tomar partido.
- [x] **Fósiles cerca de ti:** se escribe un pueblo o una ciudad (sin pedir la ubicación) y un mapa con arrastre y zoom libres (Leaflet, OpenStreetMap) muestra los yacimientos del archivo más cercanos y sus animales; un botón añade los hallazgos fósiles a menos de 50 km de la Paleobiology Database, y al pulsar uno se ven sus fósiles, enlazados a la ficha cuando el género está en el archivo. El mapa de hallazgos (/mapa) usa el mismo mapa.
- [x] **Curva de la biodiversidad:** [/biodiversidad](https://paleoarchivo.vercel.app/biodiversidad), cuántos géneros de animales se conocen en cada una de las 98 etapas del Cámbrico al Pleistoceno según la Paleobiology Database (CC BY 4.0), con las cinco grandes extinciones marcadas (al elegir una, cuánto baja la curva) y las 224 fichas como puntos en su aparición, en los 4 idiomas. Son conteos brutos sin corregir el muestreo, y la página lo advierte. Los datos se descargan una vez con `npm run biodiversity`.
- [x] **Pangea en movimiento:** [/pangea](https://paleoarchivo.vercel.app/pangea), un deslizador de hace 640 millones de años a hoy (67 momentos, con reproducción automática) que mueve los continentes con el modelo de placas de Merdith et al. (2021) vía GPlates y muestra las 224 fichas en su período, en la posición que tenía entonces su yacimiento, en los 4 idiomas. El mapa usa Leaflet, con zoom y arrastre hasta ×16, y las costas con el máximo detalle del servicio: una vista general de unos 70 KB comprimidos por momento y, al ampliar, el detalle (unos 200 KB). Se generan una vez con `npm run paleogeography`.
- [x] **Árbol de la vida en el tiempo:** [/arbol-tiempo](https://paleoarchivo.vercel.app/arbol-tiempo), los grandes grupos sobre un eje de 640 millones de años, desplegables en sus subgrupos: cada rama va de su ficha más antigua a la más reciente y, si el grupo sigue vivo, continúa punteada hasta hoy. Las cinco grandes extinciones están marcadas y, al elegir una, se ve qué linajes la cruzaron y cuáles terminaron con ella (con el K-Pg, los pterosaurios y los ornitisquios; los dinosaurios siguen en las aves). Se calcula de las fichas, no de las fechas de origen de cada clado, y la página lo advierte.
- [x] **Clima de cada período:** [/clima](https://paleoarchivo.vercel.app/clima), la temperatura media global y el CO₂ de las 85 etapas de los últimos 487 millones de años según PhanDA (Judd et al. 2024, *Science*) y el nivel del mar de cada millón de años según van der Meer et al. (2022, *Gondwana Research*), las dos con licencia CC BY 4.0, con su incertidumbre, los períodos y las cinco grandes extinciones marcados y el Holoceno como referencia, en los 4 idiomas y con zoom. Los datos se descargan una vez con `npm run climate`.
- [x] **Paisajes y plantas:** la vegetación de cada período (bosques de licopodios, helechos con semilla, la llegada de las flores y la hierba), con fichas de plantas fósiles. *Hecho: [/paisajes](https://paleoarchivo.vercel.app/paisajes) y un apartado «Paisaje» en cada período cuentan la vegetación de los 17 períodos, cada uno con su fuente y en los 4 idiomas (`data/landscapes.js`, validado), y enlazan a las fichas de plantas de su período. El catálogo tiene 13 plantas: *Cooksonia* y 12 nuevas creadas desde `/admin` (#225–#236), de *Aglaophyton* a *Metasequoia*, cada una con fuente comprobada. Quedan candidatas en [`docs/borrador-plantas.md`](docs/borrador-plantas.md) (*Williamsonia*, *Dicroidium*, *Araucaria mirabilis*), a la espera de una fuente.*

### 📚 v0.14 — Aprender

- [x] **Raíces de los nombres:** diccionario de raíces griegas y latinas ("saurus", "ceras", "odon"…) con su significado y todos los animales que las llevan.
- [x] **Glosario enlazado:** los términos técnicos de los artículos (clado, permineralización, coprolito, holotipo…) muestran su definición al pasar por encima, con una página de glosario en los 4 idiomas.
- [x] **Rutas guiadas:** recorridos temáticos de 6 a 10 fichas con hilo narrativo ("Gigantes del mar", "Supervivientes de las extinciones", "Del pez al tetrápodo"…) y progreso.
- [x] **Escuchar la ficha:** botón que lee el artículo en voz alta en el idioma elegido y otro que pronuncia el nombre científico, con la síntesis de voz del navegador.
- [x] **Mitos y realidades:** unos 20 mitos populares desmontados con fuente (el Velociraptor del cine, el megalodón vivo…), enlazados a las fichas.
- [x] **Historia de la paleontología:** [/historia](https://paleoarchivo.vercel.app/historia), 16 hitos de 1764 a 2004 (Mary Anning, Cuvier, Owen, la guerra de los huesos de Cope y Marsh, Burgess, Ediacara, el renacimiento de los dinosaurios, la hipótesis de los Álvarez…), cada uno con su fuente y enlazado a las fichas que describieron; el validador comprueba los enlaces.
- [x] **Guía de campo de fósiles:** cómo reconocer los fósiles más comunes (ammonites, trilobites, belemnites, dientes de tiburón) y qué hacer si encuentras uno, con la normativa de patrimonio paleontológico en España. *Hecho en [/guia-fosiles](https://paleoarchivo.vercel.app/guia-fosiles): seis fósiles con sus rasgos y con qué no confundirlos, falsos fósiles, cinco pasos y los artículos de la Ley 16/1985 que afectan a quien encuentra uno, enlazados al BOE.*
- [x] **Relatos en audio por período:** un episodio corto por período que cuenta cómo era el mundo y presenta a sus animales, enlazado desde la cronología. *Hecho: un relato de alrededor de un minuto por cada uno de los 17 períodos, en los 4 idiomas (`data/periodStories.js`, validado), con enlaces a las fichas que presenta. Lo lee la misma voz del navegador que «Escuchar la ficha», con el botón «Escuchar el relato» en la página de cada período y en cada período de la cronología; en la página también se puede leer, con sus fuentes.*
- [ ] **Versión para niños:** un interruptor que cambia cada artículo por una versión sencilla para 6 a 10 años, en los 4 idiomas y con la misma validación.
- [x] **Fichas imprimibles para clase:** hoja A4 con foto, datos, resumen y preguntas de comprensión, en el idioma elegido. *Menú "Imprimir / PDF" con cuatro opciones: imprimir solo la ficha o con la trivia (preguntas de comprensión en página aparte, con soluciones), y descargar un PDF de cualquiera de las dos. La hoja impresa y el PDF salen del mismo contenido (`data/printRecord.js`) y llevan siempre las fuentes con su URL; el PDF es de texto real, con la imagen cuando su servidor lo permite.*
- [x] **Modo museo:** [/museo](https://paleoarchivo.vercel.app/museo) con hojas de etiquetas por período (código QR que abre la ficha, nombre y apodo) para imprimir junto a una vitrina o un póster, y un modo quiosco para tabletas: sin cuentas, a pantalla completa y de vuelta a la portada tras 3 minutos sin uso; se sale manteniendo pulsado el logo.

### 🖼️ v0.15 — Imágenes, escala y museos

- [x] **Álbum de fotos en cada ficha:** la foto principal pasa a ser un carrusel con flechas a los lados del color de la dieta; la izquierda no aparece en la primera foto ni la derecha en la última. Varias imágenes por ficha, cada una con su crédito de Wikimedia Commons. *177 fichas con álbum (557 fotos extra de Commons: fósiles, esqueletos y reconstrucciones del artículo de la Wikipedia de cada animal), en `data/albums.js` y validado; también con puntos, teclado y deslizar en el móvil. La hoja impresa y el PDF usan la foto que se está viendo.*
- [ ] **Del fósil al animal:** deslizador entre la foto del fósil real y la reconstrucción en vida, indicando qué es hueso conservado y qué es interpretación.
- [x] **Cómo ha cambiado su imagen:** reconstrucciones históricas de un animal a lo largo del tiempo (el Iguanodon de 1850, el T. rex arrastrando la cola…), con ilustraciones de dominio público. *Página `/reconstrucciones` y apartado en la ficha: 11 animales (Iguanodon, Megalosaurus, Elasmosaurus, Stegosaurus, Brontosaurus, Diplodocus, T. rex, Edmontosaurus, Dimetrodon, Edaphosaurus y Spinosaurus) con 35 imágenes de Commons de 1834 a hoy, en `data/reconstructions.js` y validadas.*
- [x] **Desfile a escala:** hasta 8 animales en fila a la misma escala, junto a referencias como una persona, un autobús o una ballena azul.
- [x] **Tú frente a él:** en la escala de tamaño, la silueta de persona toma la altura que escribas, guardada en el navegador.
- [ ] **Dónde verlo:** museos que exponen cada animal (fósil original o réplica) y un mapa de museos, con especial atención a España, todo con fuente.
- [ ] **Un día en el pasado:** escenas ilustradas de un ecosistema (Hell Creek, Burgess, Messel) con puntos que abren cada animal y planta, y un recorrido narrado del amanecer a la noche. Requiere paleoarte encargado o con licencia.
- [ ] **Modelos 3D de fósiles:** visor 3D en la ficha para girar y ampliar cráneos y esqueletos escaneados por museos (Smithsonian 3D, MorphoSource, Sketchfab con licencia libre).
- [ ] **El animal en tu salón:** realidad aumentada desde el móvil para ver el animal a tamaño real, con WebXR o model-viewer y modelos de cuerpo entero con licencia.

### 🎮 v0.16 — Jugar

- [ ] **Excavación virtual:** minijuego de retirar capas de roca, descubrir huesos, identificarlos y revelar de qué animal son, con varios yacimientos jugables.

### 🚀 v1.0 — Presentación y comunidad

- [x] Compartir fichas con vista previa e imagen social. *Botón "Compartir" en la ficha (menú del sistema en el móvil, copiar enlace en el ordenador) y `middleware.js` en Vercel, que sirve /animal/<nombre> con título, descripción y foto del animal para X, WhatsApp, Telegram… La vista previa completa funciona en Discord; en X sale la tarjeta sin la foto, y la causa sigue sin aclarar.*
- [x] Ranking semanal de especies más visitadas: en [Top favoritos](https://paleoarchivo.vercel.app/top-favoritos?modo=semana), las fichas que más personas con cuenta han abierto en los últimos 7 días (`GET /api/auth/top-visited`), agregado y sin nombres.
- [x] Modo trivia basado en el catálogo validado: [/trivia](https://paleoarchivo.vercel.app/trivia), rondas de 10 preguntas generadas de las fichas (período, dieta, tamaño y extinción), con enlace a cada ficha y la mejor marca guardada en el navegador.
- [ ] Modo presentación a pantalla completa y transiciones entre páginas.
- [ ] **Novedades paleontológicas:** descubrimientos recientes que afectan a las fichas, enlazados a su estudio y a la ficha que cambia, revisados cada mes.
- [ ] **Vota la próxima ficha:** los usuarios proponen animales que faltan y votan; los más votados entran en el siguiente lote, con crédito para quien los propuso.
- [ ] **Contribuciones con revisión:** cualquier usuario propone una corrección con su fuente; un editor la revisa y, si la aprueba, se publica con crédito y queda en el historial de la ficha.
- [x] **Estadísticas del archivo:** página pública con cifras del catálogo (fichas por período, grupo y dieta, extremos de tamaño, fuentes citadas, palabras escritas).
- [ ] **Boletín mensual:** correo para suscriptores con doble confirmación, enviado con Resend: fichas nuevas, novedades, efeméride del mes y un animal destacado.
- [ ] Onboarding, política de privacidad y versión firmada en Google Play. *Hecho: bienvenida en la primera visita (qué es PaleoArchivo y cuatro pistas, en 4 idiomas) y [política de privacidad](https://paleoarchivo.vercel.app/privacidad). Falta la versión firmada.*

### 🌍 v1.1 — Más idiomas

- [ ] Interfaz y todos los artículos completos en **portugués, alemán, catalán, sueco y japonés**, con la misma revisión que los cuatro idiomas actuales. El japonés necesita además una tipografía con caracteres japoneses y revisar los textos que se cortan por longitud.

### 🗃️ Archivadas para más adelante

Ideas buenas que hoy no son viables; se retoman cuando cambien las condiciones.

- **Pregunta al archivo:** buscador conversacional que responde con fichas y citas de sus artículos, sin inventar fuera de ellos. Necesita un modelo de IA en el servidor, búsqueda sobre los artículos y control de coste y de uso.

---

## 🌐 Links

🌐 **[Ver en producción](https://paleoarchivo.vercel.app)**  
🐦 **[Twitter / X — @PaleoArchivo](https://twitter.com/PaleoArchivo)**  
💻 **[GitHub — Pegasso-oss/PaleoArchivo](https://github.com/Pegasso-oss/PaleoArchivo)**
