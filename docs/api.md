# API del Backend

Base URL en producción: `https://paleoarchivo.onrender.com`

Base URL en desarrollo: `http://localhost:4000`

> El backend usa free tier de Render y puede tardar ~50 segundos en despertar tras inactividad.

---

## Autenticación

Las rutas protegidas requieren el header:

```
Authorization: Bearer <token>
```

El token se obtiene al hacer login o registro y se almacena en `localStorage` bajo la key `token`. El cliente Axios (`apiClient.js`) lo inyecta automáticamente en cada petición.

---

## Rutas de autenticación

### `POST /register`

Registra un nuevo usuario.

**Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**Respuesta 200:**
```json
{
  "token": "jwt_string",
  "userId": "mongo_id",
  "username": "STRING_UPPERCASE",
  "avatar": ""
}
```

**Errores:**
- `400` — Campos vacíos o email ya registrado.

---

### `POST /login`

Inicia sesión con usuario/email y contraseña.

**Body:**
```json
{
  "identifier": "usuario_o_email",
  "password": "string"
}
```

**Respuesta 200:**
```json
{
  "token": "jwt_string",
  "userId": "mongo_id",
  "username": "STRING_UPPERCASE",
  "avatar": "base64_o_url"
}
```

**Errores:**
- `400` — Credenciales incorrectas.

---

## Rutas de usuario

### `GET /user/:id`

Obtiene los datos del usuario. Ruta protegida.

**Respuesta 200:**
```json
{
  "_id": "mongo_id",
  "username": "string",
  "email": "string",
  "bio": "string",
  "avatar": "base64_o_url",
  "favorites": [{ "id": 10, "nombre": "ALLOSAURUS" }],
  "createdAt": "ISO_date"
}
```

---

### `PUT /user/:id`

Actualiza los datos del perfil. Ruta protegida.

**Body (todos opcionales):**
```json
{
  "username": "string",
  "email": "string",
  "bio": "string",
  "avatar": "base64_string_o_url"
}
```

> ⚠️ El avatar se guarda como string en MongoDB. Si se envía en base64, asegúrate de que el límite de body de Express esté configurado en al menos `10mb`:
> ```js
> app.use(express.json({ limit: "10mb" }));
> ```

**Respuesta 200:** objeto de usuario actualizado.

---

### `PUT /user/:id/password`

Cambia la contraseña del usuario. Ruta protegida.

**Body:**
```json
{
  "currentPassword": "string",
  "newPassword": "string"
}
```

**Respuesta 200:**
```json
{ "msg": "Contraseña actualizada" }
```

**Errores:**
- `400` — Contraseña actual incorrecta.
- `400` — Nueva contraseña demasiado corta (mínimo 6 caracteres, validado también en frontend).

---

### `DELETE /user/:id`

Elimina la cuenta del usuario y todos sus datos. Ruta protegida.

**Body:**
```json
{ "password": "string" }
```

**Respuesta 200:**
```json
{ "msg": "Cuenta eliminada" }
```

---

## Rutas de favoritos

### `POST /favorites/add`

Añade o elimina un favorito (toggle). Ruta protegida.

**Body:**
```json
{
  "userId": "mongo_id",
  "dinoId": 10,
  "nombre": "ALLOSAURUS"
}
```

**Respuesta 200:** array actualizado de favoritos del usuario.

```json
[
  { "id": 10, "nombre": "ALLOSAURUS" },
  { "id": 13, "nombre": "ESTEGOSAURUS" }
]
```

---

## Modelo de usuario (MongoDB)

```js
{
  username:  String  (requerido, único),
  email:     String  (requerido, único),
  password:  String  (hash bcrypt),
  bio:       String  (default: ""),
  avatar:    String  (default: ""),  // URL o base64
  favorites: [{ id: Number, nombre: String }],
  rol:       String  ("usuario" | "editor" | "admin", default: "usuario"),
  isAdmin:   Boolean (heredado; cuenta como rol "admin"),
  createdAt: Date    (default: Date.now)
}
```

---

## Panel de administración (`/api/admin`)

Desde la v0.11 se entra en el panel con la cuenta normal de PaleoArchivo; ya no hay credencial compartida (`ADMIN_PASSWORD` no se usa).

### Roles

| Rol | Qué puede hacer |
|---|---|
| `usuario` | Nada en el panel (por defecto). |
| `editor` | Entrar en el panel y, desde la fase 4, proponer cambios en las fichas. |
| `admin` | Todo lo del panel: estadísticas, usuarios, logros, sugerencias, roles y aprobar cambios. |

El rol efectivo (`backend/utils/roles.js`) es el campo `rol`, salvo dos casos que cuentan como `admin`: las cuentas antiguas con `isAdmin: true` y **la cuenta cuyo correo coincide con la variable de entorno `ADMIN_EMAIL`**. Así el dueño del proyecto entra con su cuenta en cuanto se despliega, sin tocar la base de datos. La primera vez que esa cuenta entra en el panel, el rol `admin` se guarda en ella; a partir de entonces conviene quitar `ADMIN_EMAIL` de Render, porque la web no verifica correos y cualquiera que se registrara con esa dirección (si la cuenta la cambiara o se borrara) heredaría el panel.

### `POST /api/admin/login`

```json
{ "email": "tu@correo.com", "password": "..." }
```

- `200` → `{ "token": "...", "rol": "admin", "username": "..." }`. El token dura 8 horas y lleva el id de la cuenta (`{ user: { id }, panel: true }`).
- `401` → `{ "msg": "Credenciales incorrectas" }`, igual para correo desconocido que para contraseña errónea.
- `403` → la cuenta existe pero su rol es `usuario`.

Las rutas del panel leen el token del header `x-auth-token` y **consultan el rol en cada petición**: quitarle el rol a alguien le cierra el panel al momento. Los tokens de la web normal y los de la antigua credencial compartida se rechazan con `401`.

### `GET /api/auth/top-visited?days=7&limit=10` (público, sin sesión)

Ranking de fichas más visitadas: para cada ficha, cuántas personas distintas con cuenta la abrieron en los últimos `days` días (1 a 31, 7 por defecto), según su historial. Devuelve `[{ id, count }]`, como mucho `limit` (1 a 100). Lo muestra Top favoritos con `?modo=semana`.

### `GET /api/catalog/history/:animalId` (público, sin sesión)

Historial público de una ficha: las revisiones publicadas, de la más reciente a la más antigua, como `[{ version, resumen, fuentes: [{ titulo, url }], fecha, commit }]`. Las correcciones de la v0.10 (cargadas con `npm run import-history --prefix backend`) traen además `origen: "v0.10"` y `cambios: [{ campo, antes, despues }]`, y la ficha muestra cada campo traducido en lugar del resumen. No incluye quién hizo o aprobó el cambio, ni borradores ni rechazadas. Lo muestra la ficha en la sección "Historial de cambios" (`frontend/src/components/ChangeHistory.jsx`), que no aparece si la lista está vacía o el servidor no responde.

### Si no recuerdas la contraseña

La web aún no tiene "he olvidado mi contraseña". Desde tu ordenador, con `backend/.env` apuntando a la base de datos, ejecuta `npm run set-password --prefix backend`: pide el correo y la contraseña nueva dos veces, sin mostrarla, y la guarda cifrada con bcrypt.

### `PUT /api/admin/users/:id/rol`

Solo `admin`. Cuerpo `{ "rol": "editor" }`. Mantiene `isAdmin` sincronizado. Nadie puede cambiar su propio rol (`400`), para que el último administrador no se quede fuera.

### Catálogo editorial (`/api/admin/catalog`)

Modelos:

- `Animal` (`backend/models/Animal.js`): la ficha publicada, `{ _id, periodo, orden, ficha, coords, articulos, version, publicadoEn }`, una entrada de `catalog.json`.
- `Revision` (`backend/models/Revision.js`): un cambio propuesto con la ficha completa (`datos: { periodo, ficha, coords, articulos }`). Al pasar a `publicada` exige al menos una fuente, un resumen y un revisor; `autoaprobada` marca las que aprobó su propio autor y `commit` guarda el commit con que se publicó.

Rutas (todas con `x-auth-token` del panel; rol mínimo `editor` salvo donde se indica):

| Método y ruta | Qué hace |
|---|---|
| `GET /status` | Si el servidor carga las herramientas del catálogo desde `frontend/`, si GitHub está configurado y cuántas fichas hay en Mongo. Es lo primero que hay que mirar tras desplegar. |
| `GET /animals`, `GET /animals/:id` | Fichas publicadas en Mongo. |
| `GET /revisions?estado=&animalId=` | Las revisiones propias; un admin ve todas. |
| `GET /revisions/:id` | Una revisión. |
| `POST /revisions` | Crea un borrador: `{ animalId, periodo, ficha, coords, articulos, resumen, fuentes }`. Su `baseVersion` es la versión publicada en ese momento (0 si la ficha es nueva). |
| `PUT /revisions/:id` | Edita un borrador o una rechazada propia (vuelve a borrador). |
| `DELETE /revisions/:id` | Borra un borrador o una rechazada propia. |
| `POST /revisions/:id/validar` | Valida el catálogo entero con el cambio, sin cambiar nada. |
| `POST /revisions/:id/enviar` | Borrador → en revisión. Exige resumen y al menos una fuente. |
| `POST /revisions/:id/aprobar` | **admin.** Publica: valida, hace el commit en GitHub y actualiza Mongo. `422` con los errores si no valida (queda rechazada); `409` si la ficha cambió desde que se editó o si el repositorio no coincide con Mongo. |
| `POST /revisions/:id/rechazar` | **admin.** `{ motivo }`. En revisión → rechazada. |

Al publicar, el servidor regenera los archivos de `frontend/src/data` desde el catálogo de Mongo con el cambio, comprueba que los archivos que van a cambiar coinciden en GitHub con lo que genera Mongo antes del cambio (si alguien los editó a mano, se detiene) y hace un solo commit con ellos, sin forzar la rama. Las publicaciones se procesan de una en una. Variables de entorno: `GITHUB_TOKEN` (permisos finos: contenidos de lectura y escritura, solo este repositorio), `GITHUB_REPO` (`dueño/repositorio`) y `GITHUB_BRANCH` (por defecto `main`).

El panel usa estas rutas desde la pestaña Animales (lápiz de cada ficha: editor) y la pestaña Revisiones (estado, cola e historial); el cliente está en `frontend/src/api/adminApi.js`.

Las pruebas están en `backend/test` (`npm test` en `backend/`, sin base de datos).

---

### Beta cerrada de Android (`/api/beta`)

`POST /api/beta/testers` (público, sin sesión) con `{ email, idioma }` apunta un correo de Google a la beta cerrada (`frontend/src/pages/BetaPage.jsx`). Responde siempre `201 { ok: true }`, también si el correo ya estaba, para no revelar quién se ha apuntado; `400 { code: "INVALID_EMAIL" }` si no parece un correo. Un campo trampa (`web`) descarta a los robots sin guardar nada. Modelo: `backend/models/BetaTester.js` (`email` único en minúsculas, `idioma`, `anadido`, fechas).

Solo para administradores del panel (`x-auth-token`): `GET /api/beta/testers` lista los correos, `POST /api/beta/testers/manual` con `{ emails, idioma }` añade a mano uno o varios correos (separados por comas, espacios o saltos de línea; como mucho 200) y responde `{ nuevos, repetidos, invalidos }`, `POST /api/beta/testers/anadidos` con `{ ids }` los marca como ya añadidos en Play Console y `DELETE /api/beta/testers/:id` borra uno. Los usa la pestaña «Beta» del panel (`frontend/src/components/admin/BetaTab.jsx`). Al marcar como añadidos, las cuentas de PaleoArchivo con ese mismo correo reciben el logro `beta_tester` («Tester de la beta»); `checkAchievements` también lo da si el correo de la cuenta está en la lista como añadido. Si alguien se apuntó con otro correo, se le da a mano desde la ficha del usuario en el panel.

## Límite de intentos

Para frenar a quien prueba contraseñas o crea cuentas en masa, algunas rutas limitan las peticiones por dirección IP (`backend/middleware/rateLimit.js`, en memoria; la IP real llega del proxy de Render gracias a `trust proxy`):

| Ruta | Límite |
|---|---|
| `POST /api/auth/login` | 10 cada 15 minutos |
| `POST /api/auth/register` | 5 cada hora |
| `POST /api/admin/login` | 10 cada 15 minutos |
| `POST /api/auth/suggestions` | 10 cada hora |
| `POST /api/beta/testers` | 5 cada hora |
| `PUT /api/auth/user/:id/password` y `DELETE /api/auth/user/:id` (piden la contraseña actual) | 10 cada 15 minutos, juntas |

Al pasarlo, la respuesta es `429` con `{ code: "TOO_MANY_REQUESTS" }` y la cabecera `Retry-After` en segundos.

## Perfil: avatar y biografía

`PUT /api/auth/user/:id` admite como avatar `""` (el predeterminado), una URL `https` de hasta 2048 caracteres o una imagen PNG, JPG, GIF o WebP en base64 de hasta 500 KB; si no cambia respecto al guardado, se acepta tal cual. La web reduce las fotos subidas a 256 px en WebP antes de enviarlas. La biografía, hasta 300 caracteres. Si no se cumple: `400` con `INVALID_AVATAR` o `BIO_TOO_LONG`.

## Notas, favoritos e historial

El identificador de ficha (`animalId`, `dinoId` o el `:animalId` de la ruta) debe ser un número o un texto de hasta 40 letras, cifras, guiones o guiones bajos; si no, `400 INVALID_ID`. Los textos de apoyo se recortan (nombre a 100 caracteres, dieta y era a 40) y la nota debe ser texto (`400 NOTE_TEXT_REQUIRED`). Cada cuenta guarda como mucho 1000 notas y 1000 favoritos (`400 LIMIT_REACHED`); el historial ya se limita a las 50 últimas visitas.

## CORS

Los orígenes permitidos en producción son:

```js
[
  "https://paleoarchivo.vercel.app",
  "http://localhost:5173",
  "https://localhost",
  "capacitor://localhost",
]
```

Si despliegas el frontend en otro dominio, añádelo al array `ALLOWED_ORIGINS` en `server.js` y redespliega en Render.