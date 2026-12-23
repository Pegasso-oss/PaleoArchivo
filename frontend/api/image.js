// api/image.js — función de Vercel: GET /api/image?src=<url>
// Sirve las imágenes de las fichas desde nuestro dominio y con CORS abierto, para que el PDF descargable
// pueda incluirlas aunque su servidor original no deje leerlas desde otra web. Solo acepta servidores
// de data/imageHosts.js (no es un proxy abierto) y deja la respuesta en la caché de Vercel.
import { IMAGE_HOSTS } from "../src/data/imageHosts.js";

export const config = { runtime: "edge" };

export default async function handler(request) {
  let url;
  try {
    url = new URL(new URL(request.url).searchParams.get("src"));
  } catch {
    return new Response("Falta una URL de imagen válida en ?src=", { status: 400 });
  }
  if (url.protocol !== "https:" || !IMAGE_HOSTS.includes(url.hostname)) {
    return new Response(`Servidor no permitido: ${url.hostname}`, { status: 403 });
  }

  const upstream = await fetch(url, { headers: { "User-Agent": "PaleoArchivo/1.0 (https://paleoarchivo.vercel.app)" } });
  const type = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok || !type.startsWith("image/")) {
    return new Response(`La imagen no está disponible (${upstream.status}, ${type || "sin tipo"})`, { status: 502 });
  }
  // Se lee entera para enviar Content-Length: el lector de X descarta las imágenes que llegan troceadas.
  const body = await upstream.arrayBuffer();
  return new Response(body, {
    headers: {
      "Content-Type": type,
      "Content-Length": String(body.byteLength),
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=86400, s-maxage=2592000",
    },
  });
}
