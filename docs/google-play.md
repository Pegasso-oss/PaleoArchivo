# Publicar la app de Android en Google Play

La app es la web compilada dentro de un contenedor de Capacitor (`frontend/android`, `com.pegasso.paleoarchivo`). Lleva la web dentro, así que funciona sin conexión salvo las cuentas, las fotos que no ha visto y la literatura científica.

## Lo que ya está preparado

- **Versión:** `versionCode 12` y `versionName "0.12"` en `frontend/android/app/build.gradle` (la 11, «0.11», fue la primera subida). En cada subida nueva a Google Play, `versionCode` tiene que ser mayor que el anterior.
- **Firma:** `build.gradle` firma la versión de release con la clave que indique `frontend/android/keystore.properties`. Ese archivo, la clave (`*.jks`, `*.keystore`) y sus contraseñas están en `.gitignore` y no se suben nunca al repositorio. Sin el archivo, la compilación de release sale sin firmar.
- **SDK:** `targetSdkVersion 36`, el que exige Google Play para apps nuevas.
- **Política de privacidad:** [paleoarchivo.vercel.app/privacidad](https://paleoarchivo.vercel.app/privacidad), en los cuatro idiomas. Es un borrador escrito a partir del código: revísalo antes de publicar.
- **Analítica:** la app no envía visitas a Vercel Web Analytics; solo la web.
- **Permisos:** internet y estado de la conexión (para mostrar sin conexión las fotos ya vistas). La app ya no pide la ubicación: desde la 0.13, «Fósiles cerca de ti» funciona con un pueblo o una ciudad que escribe la persona. Hay que subir una versión nueva para que el permiso desaparezca de la ficha de Play.

## Lo que tiene que hacer el dueño del proyecto

### 1. Crear la clave de firma (una sola vez)

En una terminal, fuera del repositorio o en `frontend/android` (está ignorada):

```powershell
keytool -genkeypair -v -keystore paleoarchivo-release.jks -alias paleoarchivo -keyalg RSA -keysize 2048 -validity 10000
```

`keytool` viene con el JDK (está en `C:\Program Files\Java\jdk-21\bin`). Pide dos contraseñas y unos datos de quién firma. **Guarda la clave y las contraseñas en un sitio seguro y con copia:** si se pierden, no se puede actualizar la app. Con la firma de apps de Google Play (opción por defecto), esta clave es la de subida y Google guarda la de firma final; si se pierde la de subida, se puede pedir otra a Google.

### 2. Crear `frontend/android/keystore.properties`

```properties
storeFile=C:/ruta/a/paleoarchivo-release.jks
storePassword=la-contraseña-del-almacén
keyAlias=paleoarchivo
keyPassword=la-contraseña-de-la-clave
```

### 3. Comprobar que la app puede hablar con el servidor

La app sirve la web desde `https://localhost`. En Render, si `ALLOWED_ORIGINS` está definida, tiene que incluir `https://localhost`, además de `https://paleoarchivo.vercel.app`. Si no está definida, el servidor ya lo admite por defecto.

### 4. Compilar el paquete

```powershell
npm run build --prefix frontend
```

```powershell
npx --prefix frontend cap sync android
```

```powershell
cd frontend/android; .\gradlew.bat bundleRelease
```

El paquete queda en `frontend/android/app/build/outputs/bundle/release/app-release.aab`. Antes de subirlo, conviene probar la app en un teléfono (Android Studio → Run) en los cuatro idiomas y sin conexión.

### 5. Google Play Console

- Crear la app (cuenta de desarrollador de Google, de pago único), elegir la firma de apps de Google Play y subir el `.aab` a una prueba interna antes de producción. Las cuentas personales nuevas tienen que hacer una prueba cerrada con testers antes de publicar en producción.
- **Ficha de la tienda:** los textos de abajo, el icono de 512 × 512 (`frontend/public/web-app-manifest-512x512.png`), una imagen destacada de 1024 × 500 y al menos dos capturas de teléfono. Las capturas de `docs/capturas` sirven de punto de partida.
- **Categoría:** Educación. **Contacto:** el correo de la cuenta del proyecto.
- **Clasificación de contenido:** cuestionario de IARC. La app no tiene violencia gráfica, compras ni chat entre usuarios; los usuarios pueden escribir notas privadas y una biografía, y sugerir especies con foto, que revisa el responsable antes de publicar nada.
- **Público objetivo:** si se marca que va dirigida también a menores de 13 años, Google aplica la política de familias. Lo más sencillo es «13 años o más», aunque la puedan usar colegios con un adulto.
- **Seguridad de los datos:** las respuestas de abajo.

### 6. Prueba cerrada: buscar testers

La prueba cerrada usa una **lista de correos**. La web la anuncia en la portada y en [`/beta`](https://paleoarchivo.vercel.app/beta), con los pasos en 4 idiomas: cada tester deja ahí su correo de Google, sin cuenta, y queda guardado en la base de datos (`POST /api/beta/testers`, ver `docs/api.md`).

1. En Play Console → *Pruebas → Prueba cerrada → Testers*, elegir *Listas de correo electrónico*, crear una lista (por ejemplo «Testers PaleoArchivo») y marcarla.
2. Para añadir testers: en `/admin`, pestaña **Beta**, pulsar *Copiar pendientes* (los correos separados por comas), pegarlos en la lista de Play Console, guardar y pulsar *Marcar como añadidos*.
3. Comprobar que el *enlace de participación* que da Play Console es `https://play.google.com/apps/testing/com.pegasso.paleoarchivo` (es el `optInUrl` de `frontend/src/data/beta.js`). Google no avisa a los testers: la página `/beta` les dice que vuelvan en uno o dos días a abrir ese enlace.
4. Al terminar la beta: poner `open: false` en `beta.js` (desaparecen el aviso, el enlace del menú y la página), borrar los correos de la pestaña Beta y la lista de Play Console, y quitar el apartado «Beta de la app de Android» de la política de privacidad (`frontend/src/data/privacy.js`), que promete borrarlos.

Google pide al menos 12 testers durante 14 días seguidos. Conviene buscar unos cuantos más, porque algunos se desinstalan la app antes de tiempo.

## Recursos de la ficha (`docs/google-play/`)

| Archivo | Para qué | Tamaño |
|---|---|---|
| `icono.png` | Icono de la aplicación (el mismo de la app instalada) | 512 × 512 |
| `grafico-funciones.png` | Gráfico de funciones | 1024 × 500 |
| `encabezado.png` | Encabezado de la página de desarrollador | 4096 × 2304 |
| `capturas/1-portada.png` … `8-trivia.png` | Capturas de teléfono, en este orden | 1080 × 1920 |
| `traducciones-ficha.txt` | Ficha en inglés, francés e italiano para «Importar traducciones» | — |
| `video-promocional.webm` | Vídeo de 36 s para subir a YouTube; no está en el repositorio (`.gitignore`) | 1920 × 1080 |

Las tres imágenes salen de los HTML del mismo nombre, con Chrome sin interfaz y al tamaño exacto, por ejemplo:

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=512,512 --screenshot="$PWD\docs\google-play\icono.png" "$PWD\docs\google-play\icono.html"
```

Las capturas son de la web publicada en un móvil simulado de 360 × 640 a 3x, en español y tema oscuro, con la pestaña del menú bajada para que no tape texto.

## Textos de la ficha

Nombre (30 caracteres como máximo): **PaleoArchivo**

| | Descripción breve (80 caracteres como máximo) |
|---|---|
| ES | Enciclopedia de la vida prehistórica: fichas con fuentes, mapa y trivia |
| EN | An encyclopedia of prehistoric life: sourced records, a map and a quiz |
| FR | Encyclopédie de la vie préhistorique : fiches sourcées, carte et quiz |
| IT | Enciclopedia della vita preistorica: schede con fonti, mappa e quiz |

**Descripción completa (ES):**

> PaleoArchivo es una enciclopedia de la vida prehistórica, desde los primeros animales del Ediacárico hasta los que se extinguieron hace poco. Cada ficha tiene un artículo con sus fuentes científicas, fotos, el yacimiento en el mapa, su tamaño junto al de una persona y su lugar en el árbol de la vida.
>
> • Más de 200 fichas en 17 períodos geológicos, en español, inglés, francés e italiano.
> • Cronología geológica a escala, extinciones masivas, mitos y leyendas, rutas guiadas y glosario.
> • Mapa de hallazgos, comparador de tamaños y desfile de especies.
> • Trivia, guía para reconocer fósiles e historia de la paleontología.
> • Funciona sin conexión. Con una cuenta, guarda favoritos, notas privadas y logros.
>
> Sin publicidad y sin fines comerciales. Las fichas corregidas muestran su historial de cambios con sus fuentes.

**Full description (EN):**

> PaleoArchivo is an encyclopedia of prehistoric life, from the first animals of the Ediacaran to those that died out recently. Each record has an article with its scientific sources, photos, its fossil site on the map, its size next to a person and its place in the tree of life.
>
> • Over 200 records across 17 geological periods, in English, Spanish, French and Italian.
> • A to-scale geological timeline, mass extinctions, myths and legends, guided routes and a glossary.
> • A map of finds, a size comparer and a species parade.
> • A quiz, a guide to recognising fossils and a history of palaeontology.
> • Works offline. With an account, keep favourites, private notes and achievements.
>
> No ads and no commercial purpose. Corrected records show their change history with sources.

**Description complète (FR) :**

> PaleoArchivo est une encyclopédie de la vie préhistorique, des premiers animaux de l'Édiacarien à ceux qui ont disparu récemment. Chaque fiche a un article avec ses sources scientifiques, des photos, son gisement sur la carte, sa taille à côté de celle d'une personne et sa place dans l'arbre du vivant.
>
> • Plus de 200 fiches sur 17 périodes géologiques, en français, espagnol, anglais et italien.
> • Une chronologie géologique à l'échelle, les extinctions de masse, mythes et légendes, parcours guidés et glossaire.
> • Une carte des découvertes, un comparateur de tailles et un défilé des espèces.
> • Un quiz, un guide pour reconnaître les fossiles et une histoire de la paléontologie.
> • Fonctionne hors connexion. Avec un compte, gardez favoris, notes privées et succès.
>
> Sans publicité ni but commercial. Les fiches corrigées affichent leur historique des modifications avec leurs sources.

**Descrizione completa (IT):**

> PaleoArchivo è un'enciclopedia della vita preistorica, dai primi animali dell'Ediacarano a quelli estinti di recente. Ogni scheda ha un articolo con le sue fonti scientifiche, foto, il giacimento sulla mappa, le dimensioni accanto a una persona e il suo posto nell'albero della vita.
>
> • Oltre 200 schede in 17 periodi geologici, in italiano, spagnolo, inglese e francese.
> • Una cronologia geologica in scala, le estinzioni di massa, miti e leggende, percorsi guidati e glossario.
> • Una mappa dei ritrovamenti, un comparatore di dimensioni e una sfilata delle specie.
> • Un quiz, una guida per riconoscere i fossili e una storia della paleontologia.
> • Funziona offline. Con un account, conserva preferiti, note private e traguardi.
>
> Senza pubblicità né scopi commerciali. Le schede corrette mostrano la cronologia delle modifiche con le fonti.

## Seguridad de los datos

**URL de eliminación de cuentas:** `https://paleoarchivo.vercel.app/privacidad#borrar-cuenta` (pasos, datos que se borran y lo que se conserva, en los 4 idiomas). **Método de inicio de sesión:** nombre de usuario o correo y contraseña. **Borrar algunos datos sin borrar la cuenta:** no, de momento.

Respuestas según lo que hace el código y la política de privacidad (si cambia una, hay que cambiar la otra):

| Pregunta | Respuesta |
|---|---|
| ¿Recoge o comparte datos? | Recoge; no comparte con terceros. |
| ¿Cifrados en tránsito? | Sí (HTTPS). |
| ¿Se pueden borrar? | Sí: «Borrar mi cuenta» en el perfil borra la cuenta con sus favoritos, notas, historial y logros, que se guardan dentro de ella. Las sugerencias ya enviadas llegaron por correo al responsable y se borran a petición. |
| Información personal | Correo electrónico y nombre de usuario (obligatorios para tener cuenta), para la funcionalidad de la app y la gestión de la cuenta. |
| Fotos | Avatar del perfil y foto de una sugerencia, opcionales, para la funcionalidad de la app. |
| Actividad en la app | Fichas visitadas (historial) y favoritos, para la funcionalidad de la app; el ranking de Top favoritos los usa de forma agregada y sin nombres. |
| Otro contenido generado por el usuario | Notas privadas, biografía y sugerencias, para la funcionalidad de la app. |
| Ubicación | No se recoge: la app no tiene permiso de ubicación. «Fósiles cerca de ti» busca el pueblo o la ciudad que escribe la persona en OpenStreetMap (Nominatim) y envía la zona elegida a la Paleobiology Database; no es la ubicación del dispositivo. |
| Analítica, publicidad | No. |

Sin cuenta, la app no envía ningún dato personal.
