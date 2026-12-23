// api/image.js — función de Vercel: GET /api/image?src=<url>
// Sirve las imágenes de las fichas desde nuestro dominio y con CORS abierto, para que el PDF descargable
// pueda incluirlas aunque su servidor original no deje leerlas desde otra web, y para la foto de la vista
// previa al compartir una ficha (data/shareMeta.js). Solo acepta servidores de data/imageHosts.js (no es
// un proxy abierto) y deja la respuesta en la caché de Vercel.
// Va en el runtime de Node, no en el edge: el edge envía siempre la respuesta troceada, sin Content-Length,
// y el lector de tarjetas de X descarta así la imagen.
import { Buffer } from "node:buffer";
import { IMAGE_HOSTS } from "../src/data/imageHosts.js";

export default async function handler(req, res) {
  let url;
  try {
    url = new URL(new URL(req.url, "https://localhost").searchParams.get("src"));
  } catch {
    res.status(400).send("Falta una URL de imagen válida en ?src=");
    return;
  }
  if (url.protocol !== "https:" || !IMAGE_HOSTS.includes(url.hostname)) {
    res.status(403).send(`Servidor no permitido: ${url.hostname}`);
    return;
  }

  const upstream = await fetch(url, { headers: { "User-Agent": "PaleoArchivo/1.0 (https://paleoarchivo.vercel.app)" } });
  const type = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok || !type.startsWith("image/")) {
    res.status(502).send(`La imagen no está disponible (${upstream.status}, ${type || "sin tipo"})`);
    return;
  }

  const body = Buffer.from(await upstream.arrayBuffer());
  res.setHeader("Content-Type", type);
  res.setHeader("Content-Length", body.length);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=2592000");
  res.end(body);
}
