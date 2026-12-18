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
<img width="1220" height="957" alt="Capture2" src="https://github.com/user-attachments/assets/eafa1e15-845e-4ada-948a-b6fd1281bafb" />
<img width="1859" height="965" alt="Capture 1" src="https://github.com/user-attachments/assets/3df454ac-0698-48b6-b78f-582eda4c781b" />
<img width="1856" height="962" alt="Capture 3" src="https://github.com/user-attachments/assets/7832f700-3084-4e15-bf5d-7119055daa93" />
<img width="1875" height="966" alt="Capture 4" src="https://github.com/user-attachments/assets/68e3c5e6-7026-473f-a050-e712871001eb" />
<img width="1857" height="777" alt="Capture 5" src="https://github.com/user-attachments/assets/83d5241c-1c80-4dfc-aff0-fe43d862eeab" />
<img width="1836" height="558" alt="Capture  7" src="https://github.com/user-attachments/assets/abef96ac-098b-4ea2-9e1a-0341b594e316" />
<img width="778" height="432" alt="Capture 6" src="https://github.com/user-attachments/assets/2cb2608e-88f8-4592-b28e-d7c6919d202b" />
<img width="1852" height="970" alt="Capture 8" src="https://github.com/user-attachments/assets/c0402347-9460-4cc1-b34f-38dfeb993be7" />
<img width="991" height="912" alt="Capture 9" src="https://github.com/user-attachments/assets/0f54331a-3b47-444b-bd22-eefd617c8f72" />
<img width="1792" height="827" alt="Capture 10" src="https://github.com/user-attachments/assets/6ff3581b-e4ff-4915-ad27-4d5974729305" />

---

## 📍 Estado del proyecto

**Versión actual: v0.8 — Clasificación evolutiva.** El archivo reúne 200 fichas de 17 períodos geológicos, organizadas en un árbol de 123 clados que va de la Vida a cada especie.

La ambición del proyecto es convertirse en una referencia de divulgación paleontológica en cuatro idiomas: fichas tan completas como un artículo de enciclopedia, interfaz traducida de verdad y un catálogo editable con garantías. El [roadmap](#️-roadmap) recoge el camino.

| Indicador | Hoy | Objetivo |
|---|---|---|
| Fichas | 200 | 200 completas antes de crecer |
| Texto por ficha | 1-2 frases (mediana: 234 caracteres) | Artículo por secciones, sin datos repetidos |
| Idiomas del contenido | Español; el resto, traducción automática al vuelo | Texto revisado en ES / EN / FR / IT |
| Campos opcionales completos | Conservación 121/200 · Método 103/200 · Material 182/200 · Rivales 39/200 | 200/200 donde la ciencia lo permita |
| Textos de interfaz sin traducir | ~170 textos con respaldo fijo en español | 0, comprobado en CI |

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

### 🎯 v0.9 — Traducción integral de la interfaz

Hoy hay unos 170 textos que, si falta la traducción, caen a un respaldo fijo en español, repartidos en 15 archivos. A eso se suman datos que se muestran tal cual en español: era, dieta, estado y conservación. El objetivo es que la página no muestre ni una palabra en otro idioma que el elegido.

- [ ] Auditoría completa: inventario de textos fijos, claves que faltan por idioma y datos mostrados sin traducir.
- [ ] Mover cada texto a `translations.js` y eliminar los respaldos `|| "texto en español"`, una sola vía.
- [ ] Traducir los valores de datos (era, dieta, estado, región, etiquetas de medidas) desde su configuración, no desde la ficha.
- [ ] Revisión de calidad de EN / FR / IT: terminología paleontológica coherente y nada de calcos.
- [ ] Comprobación en CI: las cuatro lenguas con las mismas claves y ningún texto de interfaz fuera de `translations.js`.

**Puerta de salida:** recorrer toda la web en EN, FR e IT sin encontrar texto en español.

### 📚 v0.10 — Fichas completas

Las descripciones actuales son de una o dos frases. Cada ficha pasa a ser un artículo breve, escrito una vez y revisado en los cuatro idiomas. No repite lo que ya dicen sus datos (medidas, dieta, era, clado) y cada sección aporta información nueva.

- [ ] Nuevo modelo de contenido multilingüe por ficha (`{ es, en, fr, it }`), con secciones:
  - **Resumen:** qué era y por qué importa.
  - **Anatomía:** rasgos que lo distinguen de sus parientes.
  - **Paleobiología:** alimentación, locomoción, crecimiento y comportamiento inferido.
  - **Ecosistema:** con quién compartía hábitat, enlazando fichas del archivo.
  - **Descubrimiento:** quién, cuándo, dónde, material tipo y la historia de su nombre.
  - **Debates abiertos:** lo que aún no se sabe o se discute.
- [ ] Fuentes por ficha (artículos y museos) en un bloque de referencias.
- [ ] Completar los campos parciales: conservación, método de hallazgo, material fósil y rivales, donde la evidencia lo permita.
- [ ] Redacción por lotes de período, de Ediacárico a Holoceno, con revisión antes de publicar cada lote.
- [ ] Validador ampliado: secciones obligatorias, extensión mínima, los cuatro idiomas presentes y sin frases repetidas entre secciones ni entre fichas.
- [ ] Retirar la traducción automática al vuelo (`/translate`, MyMemory): el contenido llega ya traducido.

**Dependencia:** v0.9, para que las fichas nuevas nazcan con su interfaz traducida.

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
