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

**Versión actual: v0.9 — Interfaz en cuatro idiomas.** El archivo reúne 200 fichas de 17 períodos geológicos, organizadas en un árbol de 124 clados que va de la Vida a cada especie. Toda la interfaz está en español, inglés, francés e italiano, comprobado en cada cambio.

La ambición del proyecto es convertirse en una referencia de divulgación paleontológica en cuatro idiomas: fichas tan completas como un artículo de enciclopedia, interfaz traducida de verdad y un catálogo editable con garantías. El [roadmap](#️-roadmap) recoge el camino.

| Indicador | Hoy | Objetivo |
|---|---|---|
| Fichas | 200 | 200 completas antes de crecer |
| Texto por ficha | 1-2 frases (mediana: 234 caracteres) | Artículo por secciones, sin datos repetidos |
| Idiomas del contenido | Español; el resto, traducción automática al vuelo | Texto revisado en ES / EN / FR / IT |
| Campos opcionales completos | Conservación 121/200 · Método 103/200 · Material 182/200 · Rivales 39/200 | 200/200 donde la ciencia lo permita |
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
* **🎲 Descubrimiento** — Animal aleatorio desde cualquier página, animal sorpresa en la portada y dato curioso dinámico.

### Fichas
* **📑 Ficha técnica** — Nombre, significado, descripción, dieta, clado, era, medidas, conservación, método de hallazgo, material fósil y extinción.
* **🧬 Clasificación y parentesco** — Ruta completa en el árbol y un cladograma de sus parientes más cercanos del catálogo, ampliable y enlazado a `/arbol`.
* **📏 Escala de tamaño** — El animal dibujado junto a una persona o una mano a la misma escala.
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

**200 fichas** en **17 períodos geológicos**:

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
│       ├── data/               # Fichas por período, taxonomy.js, paleomapCoords.js,
│       │                       # catalogValidation.js, translations.js, extinctionData.js...
│       ├── hooks/              # useTranslation y traducción de contenido
│       └── pages/              # Landing, ficha, árbol, búsqueda, archivo, extinciones, admin...
├── backend/                    # Node.js + Express + MongoDB
│   ├── middleware/             # Verificación JWT
│   ├── models/                 # User (perfil, favoritos, notas, logros) y Animal (aún sin uso)
│   └── routes/                 # auth, notas, sugerencias, logros, admin, traducción
└── docs/                       # arquitectura.md, datos.md, api.md, traducciones.md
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

### 🎯 v0.10 — Fichas completas

Las descripciones actuales son de una o dos frases. Cada ficha pasa a ser un artículo breve, escrito una vez y revisado en los cuatro idiomas. No repite lo que ya dicen sus datos (medidas, dieta, era, clado) y cada sección aporta información nueva.

Progreso: **49/200 fichas** con artículo (Ediacárico, Cámbrico, Ordovícico, Silúrico y Devónico).

- [x] Nuevo modelo de contenido multilingüe por ficha (un archivo por idioma y período, cargado bajo demanda), con secciones:
  - **Resumen:** qué era y por qué importa.
  - **Anatomía:** rasgos que lo distinguen de sus parientes.
  - **Paleobiología:** alimentación, locomoción, crecimiento y comportamiento inferido.
  - **Ecosistema:** con quién compartía hábitat, enlazando fichas del archivo.
  - **Descubrimiento:** quién, cuándo, dónde, material tipo y la historia de su nombre.
  - **Debates abiertos:** lo que aún no se sabe o se discute.
- [x] Fuentes por ficha (artículos y museos) en un bloque de referencias.
- [ ] Completar los campos parciales: conservación, método de hallazgo, material fósil y rivales, donde la evidencia lo permita.
- [ ] Redacción por lotes de período, de Ediacárico a Holoceno, con revisión antes de publicar cada lote.
- [x] Validador ampliado: secciones obligatorias, extensión mínima, los cuatro idiomas presentes y sin frases repetidas entre secciones ni entre fichas.
- [ ] Retirar la traducción automática al vuelo (`/translate`, MyMemory): el contenido llega ya traducido.

### 🗄️ v0.11 — Plataforma editorial

- [ ] Diseñar la migración del catálogo estático a API y MongoDB: modelo, script de migración, permisos editoriales y plan de vuelta atrás.
- [ ] Migrar, con el validador como guardián también en la API.
- [ ] Edición persistente desde administración, con historial de cambios y revisión antes de publicar.

**Decisión de arquitectura:** no habrá edición parcial que se aparte del catálogo público; primero la migración completa.

### 📱 v0.12 — Offline y móvil

- [ ] Catálogo completo disponible sin conexión (PWA y Capacitor), incluidas las imágenes esenciales.
- [ ] Rendimiento en móvil: carga diferida del catálogo y de las imágenes del árbol.
- [ ] Preparación de la publicación en Google Play.

### 🚀 v1.0 — Presentación y comunidad

- [ ] Compartir fichas con vista previa e imagen social.
- [ ] Ranking semanal de especies más visitadas.
- [ ] Modo trivia basado en el catálogo validado.
- [ ] Modo presentación a pantalla completa y transiciones entre páginas.
- [ ] Onboarding, política de privacidad y versión firmada en Google Play.

---

## 🌐 Links

🌐 **[Ver en producción](https://paleoarchivo.vercel.app)**  
🐦 **[Twitter / X — @PaleoArchivo](https://twitter.com/PaleoArchivo)**  
💻 **[GitHub — Pegasso-oss/PaleoArchivo](https://github.com/Pegasso-oss/PaleoArchivo)**
