// src/api/serverError.js
// Convierte un error de axios en un texto traducido. El backend responde { code } y
// translations.js → sección `serverErrors` tiene un texto por código (lo comprueba validate:i18n).
// Sin respuesta (servidor caído o sin red) → NETWORK; respuesta sin código (proxy, 502…) → SERVER_ERROR.
export const serverErrorMessage = (err, serverErrors) => {
  if (!err.response) return serverErrors.NETWORK;
  const code = err.response.data?.code;
  return code ? serverErrors[code] : serverErrors.SERVER_ERROR;
};
