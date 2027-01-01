# Gestión de Datos

## Estructura de un animal

Cada animal es un objeto JavaScript dentro del array `dinosaurios` de su archivo de periodo correspondiente.

```js
{
  id: 10,                          // Número único, correlativo al total del catálogo
  nombre: "ALLOSAURUS",            // Mayúsculas, sin acentos en el id de URL
  subName: "Lagarto extraño",      // Apodo o traducción literal
  clado: "Tyrannosauroidea",       // Clado más concreto; ver "Clasificación" más abajo
  dieta: "Carnívoro",              // Debe coincidir exactamente con una key de dietConfig.js
  longitud: "8.5 metros",          // String libre — el parser acepta cm, rangos y decimales
  altura: "4 metros",
  estado: "EXTINTO",               // "EXTINTO" o "VIVO"
  era: "Jurásico",                 // Nombre del periodo geológico
  conservacion: "88",              // Opcional — porcentaje de 0 a 100 (string o número)
  metodo: "permineralizacion",     // Clave de FOSSIL_METHODS (fossilMethods.js)
  material: "Arenisca",            // Roca, formación o tipo de resto conservado
  extincion: { ma: 145 },          // Extintas: { ma } o { year } (negativo = a. C.); vivas: sin campo
  imagen: "https://...",           // URL pública de imagen
  imagenFuente: "https://...",     // Opcional — página de la imagen en Wikimedia Commons (crédito)
  descripcion: "...",              // Una o dos frases: el texto de las tarjetas en español (en los demás idiomas, el resumen del artículo)
  fuentes: [                       // Obligatorio si la ficha tiene artículo (ver "Artículos")
    { titulo: "Wikipedia (en): Allosaurus", url: "https://en.wikipedia.org/wiki/Allosaurus" },
  ],

  // Opcional — solo si tiene rivales confirmados
  rival: [
    { id: 13, rol: "presa" },      // rol: "presa" | "depredador" | "competidor"
    { id: 17, rol: "competidor" },
  ],
}
```

---

## Añadir un animal nuevo

> **Desde la importación del catálogo en Mongo (v0.11, fase 6), las fichas se crean y se corrigen desde el panel** (`/admin` → Animales), con revisión y fuente, y el servidor regenera estos archivos con un commit. Para una ficha nueva, el botón «Nueva ficha» abre el editor con una plantilla vacía, el siguiente ID libre y un selector de período, y admite rellenarla entera pegando un JSON `{ periodo, ficha, coords, articulos, resumen, fuentes }`. Si se edita un archivo a mano, la siguiente publicación que lo toque se detiene con un conflicto. Las reglas de abajo siguen valiendo: son las que comprueba el validador antes de publicar.

1. **Elige el archivo de periodo** (`jurasico.js`, `cretacico.js`, etc.).
2. **Asigna un `id`** — debe ser el siguiente número correlativo al mayor existente en los archivos de `src/data/`. No presupongas el último ID indicado en documentación antigua: compruébalo antes de añadir la ficha.
3. **Comprueba que `dieta`** coincide exactamente con una key de `dietConfig.js` (con tilde si la tiene: `"Carnívoro"`, `"Herbívoro"`...).
4. **Asigna `clado`**: el clado más concreto de `src/data/taxonomy.js` al que pertenece. Si no existe, añádelo al árbol con su `parent` y sus nombres en los 4 idiomas.
5. **Añade la imagen** — URL pública directa a un `.jpg` o `.png`.
6. **`allData.js` no necesita tocarse** — ya importa todos los archivos de periodo con spread.
7. **Añade sus coordenadas** en `animalCoords.js`, dentro de la sección de su período y en el mismo orden que las fichas.
8. **Comprueba el formato** con `npm run catalog:roundtrip --prefix frontend` (ver más abajo).

---

## Imágenes

Las fichas nuevas usan solo imágenes de **Wikimedia Commons**, que exige licencias libres. Se enlazan con la dirección estable `https://commons.wikimedia.org/wiki/Special:FilePath/<archivo>?width=800` y cada ficha guarda en `imagenFuente` la página del archivo (`https://commons.wikimedia.org/wiki/File:<archivo>`), donde constan autor y licencia; la ficha la muestra bajo la imagen como atribución. Las imágenes con `imagenFuente` se muestran enteras (`object-contain`) porque suelen ser reconstrucciones sobre fondo claro. Antes de añadir una, comprueba que el archivo existe y que muestra al animal correcto.

`metodo` y `material` son obligatorios; `conservacion` es opcional: si no hay un dato publicado sobre lo completo del material, se deja fuera en lugar de estimarlo. `metodo` usa una lista cerrada (`frontend/src/data/fossilMethods.js`) cuyos nombres en los cuatro idiomas están en `translations.js` → `fossilMethods`; el validador rechaza cualquier otro valor. `extincion` es `{ ma: 66 }` para fechas geológicas o `{ year: 1936 }` para extinciones históricas (`{ year: -1650 }` = 1650 a. C.); la ficha lo muestra en el idioma elegido.

---

## Revisión del catálogo desde administración

La pestaña **Animales** de `/admin` permite buscar las fichas publicadas, filtrarlas por período y abrir cada ficha en la vista pública. Muestra además el informe del validador editorial (las mismas reglas que `npm run validate:catalog`): estado general, incidencias sin ficha concreta y, en cada ficha, los errores que la marcan como «Revisar».

En la versión actual es una herramienta de **revisión editorial**: los datos siguen viviendo en los archivos de `frontend/src/data/` y se publican en la compilación del frontend. Por tanto, una edición persistente desde el panel requiere una migración previa y completa del catálogo a la API y a MongoDB; no se debe guardar una edición parcial en el panel porque no se reflejaría en las páginas públicas.

---

## Mapa de hallazgos

Las coordenadas modernas de cada ficha viven en `frontend/src/data/animalCoords.js` (las funciones del mapa que las usan, en `paleomapCoords.js`). Representan el yacimiento o la localidad fosilífera de referencia —no la posición de un espécimen individual— y el mapa las usa únicamente para situar los hallazgos en la Tierra actual. Los dos mapas con arrastre y zoom (`/mapa` y `/cerca`) usan `components/LeafletMap.jsx`, con las teselas estándar de OpenStreetMap (sin clave; su política pide atribución y uso moderado), oscurecidas con un filtro en el tema oscuro. «Fósiles cerca de ti» busca el lugar en Nominatim solo al pulsar «Buscar», como pide su política, y los hallazgos cercanos en la API pública de la Paleobiology Database (CC BY 4.0).

Para las fichas del Ediacárico se han usado localidades documentadas por fuentes científicas o institucionales:

- **Dickinsonia, Spriggina y Tribrachidium:** Ediacara Hills / Flinders Ranges, Australia; [Departamento australiano de Cambio Climático, Energía, Medio Ambiente y Agua](https://www.dcceew.gov.au/parks-heritage/heritage/places/national/ediacara) y Botha & García-Bellido (2024), *Journal of Paleontology*, para *Tribrachidium*.
- **Charnia:** Bradgate Park, Charnwood Forest, Reino Unido; [British Geological Survey](https://www.bgs.ac.uk/discovering-geology/maps-and-resources/office-geology/bradgate-park-leicestershire/).
- **Kimberella y Palaeopascichnus (antes Yelovichnus):** Zimnie Gory / Yelovy Creek, costa del Mar Blanco, Rusia; Fedonkin *et al.* (2007), guía de campo de Zimnie Gory, y Popov *et al.* (2002), *Journal of Geophysical Research*.
- **Pteridinium:** Seilacher block, Nama Group, Namibia; [IUGS Geological Heritage Site 132](https://iugs-geoheritage.org/publications-dl/IUGS-SECOND-100-SITES-WEB-BOOK.pdf).
- **Ikaria y Funisia:** Parque Nacional Nilpena Ediacara, Flinders Ranges, Australia; [Wikipedia: Nilpena Ediacara National Park](https://en.wikipedia.org/wiki/Nilpena_Ediacara_National_Park), con las coordenadas del parque, y Evans *et al.* (2020), *PNAS*, y Surprenant y Droser (2025), *Journal of Paleontology*, que sitúan allí los fósiles.
- **Yorgia:** Zimnie Gory, costa del Mar Blanco, Rusia; el mismo punto que *Kimberella*, en la costa de Invierno donde Ivantsov (1999) describió el género.
- **Fractofusus:** Mistaken Point, Terranova, Canadá; [Wikipedia: Mistaken Point Ecological Reserve](https://en.wikipedia.org/wiki/Mistaken_Point_Ecological_Reserve), con las coordenadas del cabo, y Mitchell *et al.* (2015), *Nature*, que estudia sus superficies "D" y "E".
- **Parvancorina:** Parque Nacional Nilpena Ediacara; Paterson *et al.* (2017), *Scientific Reports*, estudia sus poblaciones en el yacimiento.
- **Arkarua:** Flinders Ranges, Australia Meridional, el mismo punto que *Dickinsonia*; Gehling (1987) lo describe en el Subgrupo Pound sin publicar una localidad más precisa.
- **Haootia:** Back Cove, a 1,8 km de Melrose, península de Bonavista, Terranova; Liu *et al.* (2014), *Proceedings of the Royal Society B*. Se usan las coordenadas del municipio de Trinity Bay North, que incluye Melrose ([Wikipedia](https://en.wikipedia.org/wiki/Trinity_Bay_North)).
- **Namacalathus:** Grupo Nama, Namibia; Grotzinger *et al.* (2000) lo describen en los arrecifes del centro y el sur del país. Se usa el punto de *Cloudina*, con la que aparece siempre, a falta de coordenadas publicadas de su localidad tipo.
- **Anteosaurus:** cuenca del Karoo, Sudáfrica; la mayoría de sus más de 30 localidades están cerca de Beaufort West, Prince Albert y Laingsburg (Day *et al.*, 2020). Se usan las coordenadas de [Beaufort West](https://en.wikipedia.org/wiki/Beaufort_West).
- **Foca monje del Caribe:** banco Serranilla, en el mar Caribe, donde se vio por última vez en 1952. Se usan las coordenadas del [banco](https://en.wikipedia.org/wiki/Serranilla_Bank).
- **Sidneyia:** cantera de Walcott, Esquisto de Burgess, Columbia Británica, donde Walcott lo encontró en 1910. Se usan las coordenadas de la [cantera](https://en.wikipedia.org/wiki/Walcott_Quarry).
- **Titanokorys:** Marble Canyon, junto al arroyo Tokumm, en el norte del Parque Nacional Kootenay, Columbia Británica (Caron y Moysiuk, 2021). Se usan las coordenadas del [parque](https://en.wikipedia.org/wiki/Kootenay_National_Park); la página «Marble Canyon (British Columbia)» de Wikipedia es otro cañón, cerca de Lillooet.
- **Odobenocetops:** horizonte Sud-Sacaco de la Formación Pisco, Perú (de Muizon, 1993). Se usan las mismas coordenadas de la formación que en *Thalassocnus*.
- **Parioscorpio:** biota de Waukesha, Formación Brandon Bridge, Wisconsin (Wendruff *et al.*, 2020). Se usan las coordenadas de [Waukesha](https://en.wikipedia.org/wiki/Waukesha,_Wisconsin).
- **Edestus:** mina de carbón cerca de Lehigh, Iowa, de donde procede la primera pareja asociada de espirales dentales (Hay, 1912); el holotipo de *E. vorax* es de procedencia dudosa. Se usan las coordenadas de [Lehigh](https://en.wikipedia.org/wiki/Lehigh,_Iowa).
- **Mammalodon:** Jan Juc, Victoria, Australia, donde se recogió el holotipo de *M. colliveri* en 1932 (Fitzgerald, 2010); mismas coordenadas que *Janjucetus*.
- **Janjucetus:** Marga de Jan Juc, junto a la localidad de Jan Juc, Victoria, Australia, donde Staumn Hunder encontró el holotipo (Fitzgerald, 2006). Se usan las coordenadas de [Jan Juc](https://en.wikipedia.org/wiki/Jan_Juc).
- **Chriacus:** cuenca de San Juan, Nuevo México, de donde procede la especie tipo, *C. pelvidens* (Cope, 1881). Se usan las coordenadas de la [cuenca](https://en.wikipedia.org/wiki/San_Juan_Basin).
- **Megalograptus:** Formación Elkhorn, cerca de Liberty, Ohio, donde L. B. Welch encontró el material tipo de *M. welchi* (Miller, 1874). Se usan las coordenadas de [Liberty](https://en.wikipedia.org/wiki/Liberty,_Ohio).
- **Pentecopterus:** Lutita de Winneshiek, en el cráter de Decorah, Iowa (Lamsdell *et al.*, 2015). Se usan las coordenadas del [cráter de Decorah](https://en.wikipedia.org/wiki/Decorah_crater).
- **Titanis:** río Santa Fe, entre los condados de Gilchrist y Columbia, Florida, donde Waller y Allen encontraron el holotipo (Brodkorb, 1963). Se usan las coordenadas del río en [Wikipedia](https://en.wikipedia.org/wiki/Santa_Fe_River_(Florida)), a falta de las del punto exacto.
- **Ardipithecus:** Aramis, Awash Medio, Afar, Etiopía (White, Suwa y Asfaw, 1994; White *et al.*, 2009). Se usan las coordenadas del [Awash Medio](https://en.wikipedia.org/wiki/Middle_Awash).
- **Thalassocnus:** Formación Pisco, Perú, donde aparecen sus cinco especies (de Muizon y McDonald, 1995). Se usan las coordenadas de la formación en [Wikipedia](https://en.wikipedia.org/wiki/Pisco_Formation).
- **Glyptotherium:** estratos blancanos del Llano Estacado, Texas, de donde procede el holotipo de *G. texanum* (Osborn, 1903). Se usan las coordenadas de [Mount Blanco](https://en.wikipedia.org/wiki/Mount_Blanco), localidad tipo de la Formación Blanco.
- **Cloudina:** Driedoornvlakte, Nama Group, Namibia; Elliott *et al.* (2024), *Journal of Paleontology*, con coordenadas de la localidad publicadas.

Al añadir coordenadas, usa un yacimiento publicado y escribe la localidad en `site` (se muestra en el mapa de la ficha y el validador la exige). Si la identificación o la localidad de referencia es incierta, no añadas el punto hasta verificarla.

Cada punto lleva también `region`, el continente actual del yacimiento: `africa`, `asia`, `europe`, `north-america`, `south-america`, `oceania` u `oceans` (especies sin un yacimiento continental representativo, como Megalodon). La lista está en `REGIONS` (mismo archivo) y el validador rechaza cualquier otro valor. La búsqueda avanzada filtra por ella y las especies relacionadas usan la distancia entre yacimientos.

---

## Yacimientos

`frontend/src/data/sites.js` describe los grandes yacimientos del archivo (`/yacimientos` y `/yacimientos/:id`), ordenados del más antiguo al más moderno. Cada uno lleva nombre, lugar, ambiente, texto y descubrimiento en los 4 idiomas, su edad (`ma: [desde, hasta]` en millones de años, o `years` en años), los períodos de `timelineData.js`, el año de Patrimonio Mundial si lo es, una fuente y la lista de fichas (`fichas`, por id).

- Una ficha entra en un yacimiento solo si su artículo la sitúa allí; no basta con que lo cite como comparación.
- El mapa usa las coordenadas de una de sus fichas (`coordsFrom`), para no repetir coordenadas.
- La ficha muestra un enlace a cada yacimiento en el que aparece (Hallucigenia, por ejemplo, está en Chengjiang y en Burgess).
- `npm run validate:catalog` comprueba ids, textos, fichas, coordenadas, períodos, edad y fuente.

## Parientes vivos

`frontend/src/data/livingRelatives.js` da a cada ficha su pariente vivo más cercano, con foto, o indica que sigue viva o que su linaje no dejó descendientes. La ficha lo muestra en el bloque «Su pariente vivo», bajo el mapa.

- `RELATIVES` son los animales actuales: nombre científico (`sci`), nombre en los 4 idiomas y, si hay, la foto de Wikimedia Commons (`file`, el nombre del archivo; se carga con `Special:FilePath` y enlaza a su página para la licencia).
- `RELATIONS` son las reglas: para fichas concretas (`ids`) o para todo un clado de `taxonomy.js` (`clade`, menos `except`). Gana la regla que nombra la ficha por id y, si no, la del clado más concreto. Cada regla lleva el tipo (`alive`, `species`, `descendants`, `closest`, `ended` o `debated`), un texto en los 4 idiomas y una fuente publicada.
- Todas las fichas tienen su regla. Cuando el parentesco se discute (trilobites, euriptéridos, mosasaurios, Ediacara…), el tipo es `debated`: el texto explica la discusión sin tomar partido y, si hay, se muestra el grupo vivo más amplio. Una ficha nueva sin regla no muestra el bloque hasta que se le añada.
- `npm run validate:catalog` comprueba fichas, clados, tipos, parientes (opcionales en `alive` y `debated`), textos y fuentes, y que ninguna ficha esté en dos reglas por id.

## Pangea en movimiento

`/pangea` mueve los continentes de hace 640 millones de años a hoy con el modelo de placas de Merdith et al. (2021), a través del [GPlates Web Service](https://gws.gplates.org). Los datos no se piden al servicio desde el navegador: se generan una vez con `npm run paleogeography` (en `frontend/`), que escribe:

- `public/pangea/<ma>.json` y `<ma>-hd.json`: las costas de 67 momentos (0, 1, 3 y cada 10 millones de años hasta 640) con el máximo detalle del servicio (`coastlines`) en dos niveles: la vista general (simplificada a 0,1°, sin islotes de menos de 0,05 grados²) y el detalle (a 0,01°, unos 1 km, con todas las islas), que la página solo pide al ampliar. Cada anillo va como lista plana de enteros (primer punto y diferencias, en 1/100 o 1/1000 de grado), que `data/pangeaCoast.js` decodifica. La descarga entera tarda unos 20 minutos, porque el servicio no comprime y tarda unos 13 s por momento.
- `src/data/paleogeography.js`: los momentos, la fuente y, para cada momento, la posición de entonces del yacimiento de cada ficha que vivía en él (según su período en `timelineData.js`).

Hay que volver a ejecutarlo cuando cambien las coordenadas o el período de una ficha. Mientras tanto, la página no dibuja las fichas cuyas coordenadas actuales no coinciden con las reconstruidas.

El mapa es Leaflet sin teselas (`components/PangeaMap.jsx`), en proyección equirrectangular (`L.CRS.EPSG4326`), que llega a los polos sin estirarlos. Cada costa es un polígono propio con un borde del color de la tierra, para que no se vean las juntas entre placas ni se vacíen las zonas donde se solapan. Zoom y arrastre libres hasta ×16 (rueda, pellizco, doble clic y botones); el zoom se mantiene al cambiar de momento.

## Curva de la biodiversidad

`/biodiversidad` dibuja cuántos géneros de animales (Metazoa) se conocen en cada etapa geológica, del Cámbrico al Pleistoceno, con las cinco grandes extinciones de `cladeTimes.js` (`BIG_FIVE`) y cada ficha como un punto en su aparición (`lifespans.js`). Los datos no se piden desde el navegador: se descargan una vez con `npm run biodiversity` (en `frontend/`), que consulta la API de diversidad de la [Paleobiology Database](https://paleobiodb.org) (CC BY 4.0) y escribe `src/data/biodiversity.js` (no editar a mano).

- La cifra de cada etapa es la diversidad «range-through» de la API (`xft + xbl + xfl + xbt`): los géneros hallados en la etapa y los que se conocen antes y después. Es un conteo bruto, sin corregir el muestreo, y la página lo advierte.
- Las tres etapas del Holoceno se descartan: casi ningún hallazgo de la base se data por etapa dentro del Holoceno. La base tampoco da cifras del Ediacárico, así que sus fichas quedan sobre la línea de base, antes de la curva.
- La caída que se muestra en cada extinción compara la etapa que termina más cerca de su fecha con la siguiente.
- Las dos gráficas (biodiversidad y clima) comparten el zoom del eje del tiempo de `hooks/useTimeZoom.js`: rueda del ratón, pellizco con dos dedos, arrastre y los botones de `components/ZoomControls.jsx`. Se dibujan al ancho real de su contenedor, sin desplazamiento lateral en el móvil. En el clima, elegir un período lo amplía.

## Clima de cada período

`/clima` dibuja la temperatura media global en superficie y el CO₂ atmosférico de las etapas de los últimos 487 millones de años según la reconstrucción PhanDA (Judd et al. 2024, *Science*, doi:10.1126/science.adk3705). Los datos se descargan una vez con `npm run climate` (en `frontend/`), que lee `5_Outputs/PhanDA_GMSTandCO2_percentiles.csv` del repositorio de los autores ([EJJudd/PhanDA](https://github.com/EJJudd/PhanDA), CC BY 4.0) y escribe `src/data/climate.js` (no editar a mano).

- De cada etapa se guardan la mediana y los percentiles 16 y 84 de las dos series: la página dibuja la mediana como línea y ese intervalo como franja.
- El CO₂ va en escala logarítmica. La línea de referencia es la etapa del Holoceno de la propia serie.
- El nivel del mar es la curva «TGE» (tectono-glacio-eustática) de van der Meer et al. (2022, *Gondwana Research*, doi:10.1016/j.gr.2022.07.014, CC BY 4.0), en metros sobre el actual cada millón de años, con su mínimo y su máximo; el script la lee de la tabla suplementaria (`.xlsx`) sin dependencias y la guarda como `SEA_LEVEL` en `climate.js`.
- El resumen de un período usa las etapas cuyo punto medio cae dentro de él (fechas de `timelineData.js`); el Cámbrico no aparece porque la serie empieza en el Ordovícico.

## Paisajes y plantas

`data/landscapes.js` guarda, por cada período de `timelineData.js` (la clave es su nombre), cómo era su vegetación: un título y un texto corto en los 4 idiomas y al menos una fuente con DOI comprobado. Lo muestran `/paisajes` y el apartado «Paisaje» de cada página de período (`components/LandscapeSection.jsx`). `validate:catalog` exige que estén los 17 períodos, con título y texto en los 4 idiomas y fuentes con enlace. El texto solo afirma lo que dice su fuente o lo que es de manual. Puede llevar una `photo` de Wikimedia Commons con licencia libre (archivo, autor y licencia tal como los da Commons, y un pie en los 4 idiomas que dice si es un fósil, una reconstrucción o un ejemplo actual parecido); la validación exige esos campos si la hay. Hoy la tienen 12 de los 17 períodos: para el Cámbrico, el Paleoceno, el Oligoceno, el Mioceno y el Holoceno no se encontró una imagen libre que muestre lo que cuenta el texto. Las fichas de plantas fósiles van al catálogo como cualquier ficha (desde `/admin`); las candidatas están en [`borrador-plantas.md`](borrador-plantas.md). Cada paisaje enlaza solo a las fichas de su período cuyo clado es `Plantae` o `Tracheophyta` («Plantas en el archivo»), sin listas que mantener a mano.

## Relatos de cada período

`data/periodStories.js` guarda un relato por período de `timelineData.js` (la clave es su nombre), con el texto en los 4 idiomas. `components/PeriodStory.jsx` lo muestra en la página de cada período y, solo con el botón, en la cronología; lo lee la síntesis de voz del navegador (`hooks/speech.js`, la misma de «Escuchar la ficha»), frase a frase. El archivo se carga aparte, solo al mostrarse un relato. En el texto, `[[Nombre]]` o `[[Nombre|texto]]` enlaza a una ficha. `validate:catalog` exige los 17 períodos, los 4 idiomas, de 500 a 1400 caracteres sin el marcado y que cada enlace lleve a una ficha que existe. El relato solo cuenta lo que dicen las fuentes del paisaje del período, las series de clima y nivel del mar de `data/climate.js` (que se citan debajo), las fichas enlazadas o lo que es de manual.

## Convivencia

`/convivencia` («¿Quién convivió con quién?») dibuja una barra por ficha, de su aparición a su extinción, y dice si dos fichas coincidieron o cuánto tiempo las separa. La selección queda en la dirección (`?f=13,134`).

- La extinción es la del catálogo (`extincion`), la misma que muestra la ficha.
- La aparición está en `frontend/src/data/lifespans.js`, en millones de años, con su origen: `a` una cifra del artículo de la ficha, `t` una etapa que nombra el artículo pasada a millones de años con la tabla cronoestratigráfica internacional (ICS), `s` la edad de su yacimiento en `sites.js`, o `p` solo su período (se usa el comienzo del período y la barra se difumina).
- Con `p` no se sabe cuándo apareció la ficha, así que la página no afirma separaciones con ella y solo dice que coincidió con otra si esa otra seguía viva cuando ella se extinguió.
- Al añadir una ficha hay que añadir su aparición; `npm run validate:catalog` comprueba que estén todas, que ninguna aparezca después de extinguirse y que las `p` empiecen con su período.

## Árbol de la vida en el tiempo

`/arbol-tiempo` dibuja los grandes grupos de `taxonomy.js` sobre un eje de 640 millones de años, y cada uno se despliega en sus subgrupos. Lo calcula `frontend/src/data/cladeTimes.js` a partir de las fichas:

- Cada rama va de la aparición más antigua de sus fichas a su extinción más reciente (`lifespans.js` y `extincion`). No es el origen real del grupo, que suele ser anterior, y la página lo dice.
- `EXTANT` lista los clados que siguen vivos aunque no tengan fichas vivas (los mamíferos, las aves, las lampreas dentro de los agnatos, Rhabdopleura dentro de los graptolitos…): su rama sigue punteada hasta hoy. Al añadir un clado nuevo hay que decidir si va en la lista; `npm run validate:catalog` comprueba que todos sus clados existan.
- `BIG_FIVE` son las cinco grandes extinciones; las que tienen dossier enlazan a él. Un grupo «termina» en una si su última ficha está a menos de 3 millones de años.

## Red trófica

`/red-trofica` muestra, por período, los grupos de animales unidos por quién se comía a quién, con los depredadores arriba. `frontend/src/data/foodWeb.js` junta dos fuentes:

- Solo `LINKS`: enlaces con su prueba (`stomach`, `bite`, `healed`, `association`, `den`, `isotopes`, `history` y, solo para competidores, `samePrey`) y una fuente publicada (`S(título, doi)`, o `SU(título, url)` si no tiene DOI). Pueden unir fichas (por id) o animales sin ficha de `EXTERNAL` (el lagarto que comió Compsognathus, el águila de Haast…), que se dibujan con borde discontinuo.
- Las rivalidades del catálogo (`rival`, ver «Añadir rivales a un animal») no entran solas: una rivalidad sale en la red solo si `LINKS` le da su prueba y su fuente.
- Solo entra una relación con prueba directa; la dieta de una ficha no basta. `era` fija el período si la prueba es de otro que la ficha.
- `npm run validate:catalog` comprueba que existan las fichas y los animales externos, el tipo, la prueba, la fuente y que dos fichas enlazadas sean del mismo período.

## Artículos

Cada ficha se completa con un artículo escrito en los cuatro idiomas (v0.10). Los artículos viven en `frontend/src/data/articles/<idioma>/<período>.js`, un archivo por idioma y período con el mismo nombre que el archivo de datos del período. Cada uno exporta por defecto un objeto cuyas claves son los `id` de las fichas:

```js
export default {
  120: {
    apodo: "The First Tube Builder",   // Solo en en, fr e it: en español el apodo es el subName de la ficha
    resumen: "…",                      // Abre la ficha, en lugar de la descripción corta
    anatomia: "…",
    paleobiologia: "…",
    ecosistema: "…",                   // [[Pteridinium]] enlaza a esa ficha; [[Trilobite|trilobites]], con otro texto
    descubrimiento: "…",
    debates: "…",
  },
};
```

La página de la ficha carga solo el archivo del idioma y período abiertos. Cada sección aporta información nueva: no repite los datos de la ficha (medidas, dieta, era) ni frases de otras secciones o de otras fichas. Los datos se comprueban en fuentes (`fuentes` en la ficha), y cada lote de período se revisa antes de publicarse.

Todas las fichas tienen artículo. En inglés, francés e italiano, las tarjetas y los listados toman el apodo y el resumen del artículo; en español, `subName` y `descripcion` de la ficha. No hay traducción automática.

---

## Validar el catálogo

Antes de publicar una modificación de `src/data/`, ejecuta:

```bash
npm run validate:catalog --prefix frontend
npm run catalog:roundtrip --prefix frontend
```

El validador carga con Node, sin Vite, los mismos módulos de datos que usa la web, y comprueba IDs únicos, nombres únicos, campos esenciales, períodos de la cronología, dietas, estado, conservación, URLs de imagen y la correspondencia/rango de las coordenadas del mapa. También valida los artículos: los cuatro idiomas presentes, las seis secciones con al menos 250 caracteres, el apodo en en/fr/it, enlaces `[[Nombre]]` a fichas que existan, al menos dos fuentes por ficha y ninguna frase repetida entre secciones ni entre fichas. Comprueba también que los hitos de la historia de la paleontología (`src/data/history.js`) enlacen a fichas y dossiers que existan, con texto en los 4 idiomas y fuente, y que la guía de fósiles (`src/data/fossilGuide.js`) tenga todos sus textos en los 4 idiomas, fichas existentes, fuente por fósil y enlace al BOE por artículo de ley. Al final indica cuántas fichas tienen ya artículo completo. No hace solicitudes de red ni modifica el catálogo.

Para que Node pueda cargarlos, los imports entre módulos de `src/data/` llevan siempre la extensión `.js` (`from "./taxonomy.js"`), y las constantes del formato de artículos están en `articles/format.js`, sin dependencias de Vite. La API de la v0.11 usará estos mismos validadores.

### Catálogo editorial e ida y vuelta

Desde la v0.11, las fichas, sus artículos y sus coordenadas tienen una segunda forma: un único `catalog.json`, que es lo que guardará Mongo (formato en `docs/v0.11-plataforma-editorial.md`). Los scripts de `frontend/scripts/catalog/` pasan de una forma a otra:

- `npm run catalog:export [-- ruta.json]` escribe el catálogo (por defecto, `frontend/catalog.json`, que no se versiona).
- `npm run catalog:regenerate [-- ruta.json]` reescribe desde un catálogo los archivos de período, los de `articles/` y `animalCoords.js`.
- `npm run catalog:roundtrip` exporta, regenera en memoria y comprueba que sale **exactamente lo mismo, byte a byte**, que los archivos actuales. Lo ejecuta la CI.

Por eso esos archivos siguen un formato fijo, el que produce el generador: dos espacios de sangría, comillas dobles, una ficha o un artículo por bloque, listas de más de un elemento una por línea (las `fuentes`, siempre) y coma final en todo. Si `catalog:roundtrip` falla tras una edición a mano, indica el archivo y la línea que no coincide.

Las reglas viven en `frontend/src/data/catalogValidation.js`, que comparten el script y el panel de administración: cualquier regla nueva se añade solo ahí. El workflow `.github/workflows/catalog-quality.yml` ejecuta lint, validación y build en cada push o pull request que toque `frontend/`.

---

## Clasificación

La clasificación vive en `src/data/taxonomy.js`: un árbol de clados (`CLADES`), cada uno con `parent`, su nombre en los 4 idiomas y, en los grandes grupos, `group: true` y un color. Cada ficha guarda solo su clado más concreto en `clado`; la ruta completa (Vida → Animales → … → clado) se calcula subiendo por `parent`, así que nunca se repite en los datos.

- **Filtros rápidos y colores:** usan los grandes grupos (`group: true`); los temas de Tailwind están en `src/data/groupThemes.js`.
- **Búsqueda avanzada y archivo:** filtran por cualquier clado (`/archivo?grupo=Theropoda`, `/buscar?grupo=Mammalia`), incluidas todas las fichas que cuelgan de él.
- **Relacionados:** puntúan por la profundidad del ancestro común (`sharedDepth`).
- Los nodos con `grade: true` son grupos divulgativos que no son clados estrictos (p. ej. "Peces sin mandíbula" o "Biota de Ediacara").

El validador rechaza un `clado` que no exista en el árbol y cualquier ficha que aún use `tipo`.

---

## Añadir una dieta nueva

Las dietas viven exclusivamente en `src/data/dietConfig.js`. El formato es:

```js
"NombreDieta": {
  emoji: "🌿",
  fill: "#color_hex",
  color: {
    text:   "text-color-400",
    bg:     "bg-color-400/10",
    border: "border-color-400/40",
    // ... variantes hover para filtros
  },
  labels: {
    es: "Nombre en español",
    en: "Name in English",
    fr: "Nom en français",
    it: "Nome in italiano",
  },
}
```

Después añade la descripción en `translations/<idioma>.js` → sección `archivo.diets` en los 4 idiomas.

> ⚠️ La key de la dieta debe coincidir **exactamente** con el valor del campo `dieta` en los objetos de animal, incluyendo tildes (`"Carnívoro"`, no `"Carnivoro"`).

---

## Añadir rivales a un animal

El campo `rival` es un array de objetos con `id` y `rol`. `rol` es el papel del **otro** animal:

```js
// En la ficha de Tyrannosaurus:
rival: [
  { id: 135, rol: "presa" },       // Triceratops era su presa
]
// En la ficha de Triceratops:
rival: [
  { id: 134, rol: "depredador" },  // Tyrannosaurus era su depredador
]
```

| Rol | Significado | Color en badge |
|---|---|---|
| `"presa"` | El otro animal era su presa | 🔵 Azul |
| `"depredador"` | El otro animal lo cazaba | 🔴 Rojo |
| `"competidor"` | Competían por los mismos recursos | 🟡 Ámbar |

Solo se añade una rivalidad con pruebas publicadas (marcas de dientes, contenido estomacal, fósiles juntos) o, para competidores, si convivían en el mismo yacimiento. El validador comprueba que la otra ficha exista, sea del mismo período y tenga la relación inversa (`presa` ↔ `depredador`, `competidor` ↔ `competidor`).

---

## Filtro de tamaño — rangos

El campo `longitud` se parsea con `src/data/sizeUtils.js` (`parseSizeMeters` y `getSizeCategory`), que usan la landing, el archivo, la búsqueda avanzada, el comparador y la escala de tamaño de la ficha. Los rangos son:

| Categoría | Rango |
|---|---|
| Pequeño | < 1 metro |
| Mediano | 1 — 5 metros |
| Grande | 5 — 12 metros |
| Gigante | > 12 metros |

El parser acepta los siguientes formatos en el campo `longitud`:

- `"8.5 metros"` → 8.5 m
- `"30 cm"` → 0.30 m
- `"5 - 10 cm"` → toma el mayor valor → 0.10 m
- `"7.4 - 9 metros"` → toma el mayor valor → 9 m
- `"2 mm"` → 0.002 m · `"1 mm - 1.4 m"` → 1.4 m (cada número con su unidad; uno sin unidad toma la del siguiente)

---

## Páginas de archivo

Cuando el usuario activa un filtro en la LandingPage, aparece un shortcut que lleva a `/archivo` con un parámetro:

| Filtro | URL |
|---|---|
| Dieta | `/archivo?diet=Carnívoro` |
| Grupo | `/archivo?grupo=Theropoda` |
| Tamaño | `/archivo?size=gigante` |

La página `ArchivoPage.jsx` lee el parámetro y filtra `allAnimals` en consecuencia. Las descripciones de cada categoría se leen de `translations/<idioma>.js` → `archivo.diets`, `archivo.types` o `archivo.sizes`.
