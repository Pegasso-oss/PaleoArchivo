// middleware.js — middleware de Vercel para /animal/<nombre>.
// La web es una SPA: sin esto, quien comparte una ficha en X, WhatsApp o Telegram ve la portada genérica,
// porque esos servicios no ejecutan JavaScript. Aquí se sirve el mismo index.html con las etiquetas de
// vista previa de la ficha (data/shareMeta.js). Si el nombre no es de ninguna ficha, sigue sin tocar nada.
import { allAnimals } from "./src/data/allData";
import { animalMeta, metaTags } from "./src/data/shareMeta";

export const config = { matcher: "/animal/:name*" };

const META_BLOCK = /<!-- meta:start -->[\s\S]*<!-- meta:end -->/;

export default async function middleware(request) {
  const name = decodeURIComponent(new URL(request.url).pathname.split("/")[2] ?? "").toLowerCase();
  const animal = allAnimals.find((a) => a.nombre.toLowerCase() === name);
  if (!animal) return undefined;

  const page = await fetch(new URL("/index.html", request.url));
  if (!page.ok) throw new Error(`No se pudo leer index.html (${page.status})`);
  const html = await page.text();
  if (!META_BLOCK.test(html)) throw new Error("index.html no tiene el bloque <!-- meta:start --> … <!-- meta:end -->");

  return new Response(html.replace(META_BLOCK, metaTags(animalMeta(animal))), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=86400" },
  });
}
