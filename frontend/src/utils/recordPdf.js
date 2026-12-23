// src/utils/recordPdf.js
// PDF descargable de una ficha, con el mismo contenido que la hoja de impresión (buildPrintRecord):
// texto real (se puede seleccionar y buscar), A4, fuentes siempre y preguntas si se piden.
// Se carga bajo demanda desde PrintMenu, con jsPDF y una fuente propia (public/fonts) que cubre
// los caracteres de los artículos que no están en las fuentes básicas de PDF (≈, →, ₂…).
import { jsPDF } from "jspdf";

const FONT = "PaleoArchivoPDF";
const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 15;
const WIDTH = PAGE_W - 2 * MARGIN;
const BOTTOM = PAGE_H - MARGIN - 6; // deja sitio al número de página
const PT = 0.3528; // mm por punto
const GREY = 90;

async function addFont(doc, style) {
  const file = `${FONT}-${style}.ttf`;
  const response = await fetch(`/fonts/${file}`);
  if (!response.ok) throw new Error(`No se pudo cargar la fuente del PDF: ${file} (${response.status})`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  doc.addFileToVFS(file, btoa(binary));
  doc.addFont(file, FONT, style === "Bold" ? "bold" : "normal");
}

// Dirección de la imagen que se puede leer desde otra web (CORS). Las de Wikimedia Commons se piden por
// Special:FilePath, cuya redirección no lo permite: se pide la dirección directa a la API de Commons.
// imgur.com redirige a i.imgur.com, que sí lo permite.
async function corsImageUrl(src) {
  const url = new URL(src);
  if (url.hostname === "imgur.com") return `https://i.imgur.com${url.pathname}`;
  const filePath = url.hostname === "commons.wikimedia.org" && url.pathname.match(/^\/wiki\/Special:FilePath\/(.+)$/);
  if (!filePath) return src;
  const api = new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({
    action: "query", titles: `File:${decodeURIComponent(filePath[1])}`, prop: "imageinfo", iiprop: "url",
    iiurlwidth: url.searchParams.get("width") ?? "800", format: "json", origin: "*",
  }).forEach(([key, value]) => api.searchParams.set(key, value));
  const response = await fetch(api);
  if (!response.ok) throw new Error(`La API de Wikimedia Commons respondió ${response.status}`);
  const page = Object.values((await response.json()).query.pages)[0];
  return page.imageinfo[0].thumburl;
}

// La imagen solo entra si su servidor permite leerla desde otra web (CORS); si no, el PDF va sin ella.
function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    const timer = setTimeout(() => resolve(null), 10000);
    img.crossOrigin = "anonymous";
    img.onload = () => {
      clearTimeout(timer);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      try {
        resolve({ data: canvas.toDataURL("image/jpeg", 0.85), ratio: img.naturalHeight / img.naturalWidth });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => { clearTimeout(timer); resolve(null); };
    img.src = src;
  });
}

// Escribe de arriba abajo y pasa de página cuando no cabe la siguiente línea.
class Writer {
  constructor(doc) { this.doc = doc; this.y = MARGIN; }

  ensure(height) {
    if (this.y + height > BOTTOM) { this.doc.addPage(); this.y = MARGIN; }
  }

  font(size, bold = false, grey = 0) {
    this.doc.setFont(FONT, bold ? "bold" : "normal");
    this.doc.setFontSize(size);
    this.doc.setTextColor(grey);
  }

  // Texto con ajuste de línea; devuelve la altura usada.
  paragraph(text, { size, bold = false, grey = 0, x = MARGIN, width = WIDTH, gap = 0, spacing = 1.35 }) {
    this.font(size, bold, grey);
    const lineHeight = size * PT * spacing;
    for (const line of this.doc.splitTextToSize(text, width)) {
      this.ensure(lineHeight);
      this.doc.text(line, x, this.y, { baseline: "top" });
      this.y += lineHeight;
    }
    this.y += gap;
  }

  rule(weight = 0.2, grey = 0) {
    this.doc.setDrawColor(grey);
    this.doc.setLineWidth(weight);
    this.doc.line(MARGIN, this.y, PAGE_W - MARGIN, this.y);
  }

  heading(text) {
    this.ensure(14); // el título no se queda solo al pie de una página
    this.paragraph(text.toUpperCase(), { size: 8, bold: true, gap: 0.6 });
    this.rule(0.2, 120);
    this.y += 1.8;
  }
}

// Tabla de datos (etiqueta | valor) en una columna; devuelve dónde termina.
function dataTable(writer, rows, x, width) {
  const { doc } = writer;
  const labelWidth = 34;
  let y = writer.y;
  for (const [label, value] of rows) {
    writer.font(9.5);
    const lines = doc.splitTextToSize(String(value), width - labelWidth);
    const height = Math.max(lines.length * 9.5 * PT * 1.3, 4.6);
    const base = y + 9.5 * PT; // etiqueta y valor comparten línea base
    writer.font(6.5, true, GREY);
    doc.text(label.toUpperCase(), x, base);
    writer.font(9.5);
    doc.text(lines, x + labelWidth, base, { lineHeightFactor: 1.3 });
    y += height + 0.8;
    doc.setDrawColor(210);
    doc.setLineWidth(0.15);
    doc.line(x, y - 0.4, x + width, y - 0.4);
  }
  return y;
}

function header(writer, record, image) {
  const { doc } = writer;
  writer.font(7.5, true);
  doc.text(record.kicker.toUpperCase(), MARGIN, writer.y, { baseline: "top" });
  writer.font(7.5);
  doc.text(record.url, PAGE_W - MARGIN, writer.y, { baseline: "top", align: "right" });
  writer.y += 4;
  writer.rule(0.5);
  writer.y += 5;

  writer.paragraph(record.name.toUpperCase(), { size: 24, bold: true, spacing: 1.1 });
  if (record.subName) writer.paragraph(record.subName, { size: 11, grey: GREY, gap: 1 });
  writer.y += 3;

  const top = writer.y;
  if (image) {
    const imageWidth = 82;
    const imageHeight = Math.min(imageWidth * image.ratio, 62);
    const drawWidth = imageHeight / image.ratio;
    doc.addImage(image.data, "JPEG", MARGIN + (imageWidth - drawWidth) / 2, top, drawWidth, imageHeight);
    writer.y = top + imageHeight + 1.5;
    if (record.imageCredit) writer.paragraph(record.imageCredit, { size: 6.5, grey: GREY, width: imageWidth });
    const imageBottom = writer.y;
    writer.y = top;
    const tableBottom = dataTable(writer, record.rows, MARGIN + imageWidth + 6, WIDTH - imageWidth - 6);
    writer.y = Math.max(imageBottom, tableBottom) + 5;
  } else {
    writer.y = dataTable(writer, record.rows, MARGIN, WIDTH) + 5;
  }
}

function questionsPage(writer, questions) {
  const { doc } = writer;
  doc.addPage();
  writer.y = MARGIN;
  writer.paragraph(questions.title.toUpperCase(), { size: 16, bold: true, spacing: 1.15, gap: 1 });
  writer.paragraph(questions.intro, { size: 10, grey: GREY, gap: 6 });
  questions.items.forEach((question, i) => {
    writer.ensure(26);
    writer.paragraph(`${i + 1}. ${question}`, { size: 11 });
    doc.setDrawColor(140);
    doc.setLineWidth(0.2);
    for (let line = 0; line < 2; line += 1) {
      writer.y += 8;
      doc.line(MARGIN + 5, writer.y, PAGE_W - MARGIN, writer.y);
    }
    writer.y += 7;
  });
  writer.y += 6;
  writer.heading(questions.answersTitle);
  writer.paragraph(questions.answers, { size: 8.5 });
}

function pageNumbers(doc, record) {
  const total = doc.getNumberOfPages();
  for (let page = 1; page <= total; page += 1) {
    doc.setPage(page);
    doc.setFont(FONT, "normal");
    doc.setFontSize(7);
    doc.setTextColor(GREY);
    doc.text(record.fileName, MARGIN, PAGE_H - MARGIN + 2, { baseline: "top" });
    doc.text(`${page} / ${total}`, PAGE_W - MARGIN, PAGE_H - MARGIN + 2, { baseline: "top", align: "right" });
  }
}

export async function downloadRecordPdf(record, withQuestions) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const [image] = await Promise.all([corsImageUrl(record.image).then(loadImage), addFont(doc, "Regular"), addFont(doc, "Bold")]);
  doc.setProperties({ title: record.fileName, subject: record.url, creator: "PaleoArchivo" });

  const writer = new Writer(doc);
  header(writer, record, image);
  writer.paragraph(record.summary, { size: 11, gap: 5 });
  for (const { title, text } of record.sections) {
    writer.heading(title);
    writer.paragraph(text, { size: 10, gap: 4.5 });
  }
  writer.heading(record.sourcesTitle);
  record.sources.forEach((source, i) => {
    writer.paragraph(`${i + 1}. ${source.titulo}. ${source.url}`, { size: 8, gap: 0.8 });
  });
  writer.y += 3;
  writer.ensure(8);
  writer.rule(0.2, 120);
  writer.y += 1.5;
  writer.paragraph(record.footer, { size: 7, grey: GREY });

  if (withQuestions) questionsPage(writer, record.questions);
  pageNumbers(doc, record);
  doc.save(`${record.fileName}.pdf`);
}
