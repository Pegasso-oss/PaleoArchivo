# Sistema de Traducciones

PaleoArchivo soporta **4 idiomas**: Español (`es`), Inglés (`en`), Francés (`fr`) e Italiano (`it`).

---

## Arquitectura

El sistema se compone de tres piezas:

| Archivo | Rol |
|---|---|
| `src/data/translations/<idioma>.js` | Fuente de verdad de las cadenas de texto, un archivo por idioma (`es.js`, `en.js`, `fr.js`, `it.js`) |
| `src/data/translations.js` | Reúne los cuatro para los scripts que los comparan (`validate:i18n`); la web no lo carga |
| `src/data/i18n.js` | Descarga solo el idioma activo: `main.jsx` carga el inicial antes de pintar la web y `UserContext` carga el nuevo antes de cambiar |
| `src/context/UserContext.jsx` | Almacena el idioma activo (`language`) |
| `src/hooks/useTranslation.js` | Expone las funciones de traducción a los componentes |

El idioma activo se persiste en `localStorage` bajo la key `lang` y se cambia desde el selector de idioma de la cabecera. Cada idioma es un archivo aparte que se descarga cuando hace falta, en lugar de los cuatro en la primera visita.

---

## Hook `useTranslation`

```js
const { t, tSection } = useTranslation();
```

### `tSection(seccion)`

Devuelve el objeto completo de una sección para el idioma activo.

```js
const lnd = tSection("landing");
// lnd.heroTitle → "Explora" (en español)
// lnd.heroTitle → "Explore" (en inglés)
```

### `t(key, params?)`

Para claves anidadas con notación de punto (uso menos frecuente).

```js
t("header.login") // → "Iniciar Sesión"
```

---

## Estructura de cada idioma

Cada archivo de `src/data/translations/` exporta por defecto el objeto de su idioma, con las mismas secciones y claves en los cuatro:

```js
// src/data/translations/es.js
export default {
    header:    { ... },
    landing:   { eras: { paleozoico: { desc: "..." }, ... }, ... },
    eraPage:   { mesozoico: { triasico: { desc: "..." }, ... }, ... },
    dinoCard:  { ... },
    dinoDetail:{ ... },
    favorites: { ... },
    profile:   { ... },
    login:     { ... },
    register:  { ... },
    toast:     { ... },
    typeLabels:{ Theropod: "Terópodo", ... },
    archivo: {
      diets: { "Carnívoro": "...", ... },
      types: { Theropod: "...", ... },
      sizes: { pequeño: "...", mediano: "...", grande: "...", gigante: "..." },
    },
  },
  en: { /* misma estructura */ },
  fr: { /* misma estructura */ },
  it: { /* misma estructura */ },
}
```

---

## Secciones disponibles

| Sección | Usado en |
|---|---|
| `header` | `Header.jsx` |
| `landing` | `LandingPage.jsx` |
| `eraPage` | Páginas de era y periodo |
| `dinoCard` | `DinoCard.jsx` |
| `dinoDetail` | `DinoDetailPage.jsx` |
| `favorites` | `FavoritesPage.jsx` |
| `profile` | `ProfilePage.jsx` |
| `login` | `Login.jsx` |
| `register` | `Register.jsx` |
| `toast` | `Toast.jsx` |
| `typeLabels` | Filtros, `FavoritesPage`, `DinoDetailPage` |
| `archivo.diets` | `ArchivoPage.jsx` — descripción de dietas |
| `archivo.types` | `ArchivoPage.jsx` — descripción de tipos |
| `archivo.sizes` | `ArchivoPage.jsx` — descripción de tamaños |
| `search` | `SearchPage.jsx`, enlaces a búsqueda avanzada y botón de ficha al azar |
| `extinction` | `ExtinctionPage.jsx`, enlaces a dossiers (cronología, ficha, landing) |
| `regions` | Región de hallazgo (ficha y búsqueda avanzada) |
| `related` | Motivos de las especies relacionadas en la ficha |
| `periodNames` | Nombre de cada período por su nombre en español (`allData.era`) |

El texto largo de los dossiers de extinción no está en `translations.js`: vive en `src/data/extinctionData.js`, con un bloque `text.{es,en,fr,it}` por dossier.

---

## Añadir una cadena nueva

1. Añade la key en la sección correspondiente del idioma `es`.
2. Añade la misma key con su traducción en `en`, `fr` e `it`.
3. Consúmela en el componente con `tSection("seccion").tuKey`.

**Ejemplo:**

```js
// translations/es.js
dinoDetail: {
  // ... existentes
  rivalrySection: "Rivalidad Biológica",
},

// translations/en.js
dinoDetail: {
  rivalrySection: "Biological Rivalry",
},
// etc.

// En el componente:
const dd = tSection("dinoDetail");
<p>{dd.rivalrySection}</p>
```

---

## Añadir un idioma nuevo

1. Copia `src/data/translations/es.js` como `de.js` (con el código ISO del nuevo idioma).
2. Añádelo a `src/data/translations.js` y a `LOADERS` en `src/data/i18n.js`, y su código a `SUPPORTED_LANGUAGES` en `src/context/initialLanguage.js`.
3. Traduce todas las cadenas.
4. Añade el nuevo idioma al selector en `ProfilePage.jsx`:

```jsx
{ code: "de", label: "Deutsch", active: "bg-yellow-400 text-black border-yellow-400" }
```

5. Actualiza `UserContext.jsx` si hay alguna lógica que dependa de la lista de idiomas.

---

## Traducciones de dietas

Las **labels de dieta** (el texto del badge) no viven en `translations.js` sino en `dietConfig.js`, bajo la key `labels` de cada dieta:

```js
"Carnívoro": {
  labels: {
    es: "Carnívoro",
    en: "Carnivore",
    fr: "Carnivore",
    it: "Carnivoro",
  },
  // ...
}
```

El hook `useTranslation` genera `dietLabels` dinámicamente a partir de `dietConfig.js`. Para obtener el label de una dieta usa la función:

```js
import { getDietLabel } from "../data/dietConfig";
getDietLabel("Carnívoro", language) // → "Carnivore" en inglés
```

---

## Notas

- Las **descripciones largas** de los animales (campo `descripcion`) están solo en español. Si en el futuro se quieren traducir, el patrón recomendado sería añadir un campo `descripcion_en`, `descripcion_fr`, etc. en cada objeto de animal, o mover las descripciones a `translations.js` indexadas por `id`.
- Los **nombres propios** de los animales (`nombre`, `subName`) no se traducen — son nombres científicos o apodos universales.