// src/data/whatsNew.js
// Novedades desde la v0.10: lo que enseña la tarjeta "Novedades" (WhatsNew). Al publicar novedades
// nuevas, cambia `id`: quien ya visitó la web verá la tarjeta una vez más al entrar.
export const WHATS_NEW = {
  id: "2026-12-23",
  date: "2026-12-23",
  items: [
    { emoji: "📷", to: "/animal/estegosaurus", title: {
        es: "Álbum de fotos", en: "Photo album", fr: "Album photo", it: "Album di foto" }, text: {
        es: "177 fichas tienen un carrusel de hasta seis fotos: fósiles, esqueletos y reconstrucciones.",
        en: "177 records have a carousel of up to six photos: fossils, skeletons and reconstructions.",
        fr: "177 fiches ont un carrousel de jusqu'à six photos : fossiles, squelettes et reconstitutions.",
        it: "177 schede hanno un carosello fino a sei foto: fossili, scheletri e ricostruzioni." } },
    { emoji: "🖨️", to: "/animal/opabinia", title: {
        es: "Imprimir y PDF", en: "Print and PDF", fr: "Imprimer et PDF", it: "Stampa e PDF" }, text: {
        es: "Imprime la ficha o descárgala en PDF, con sus fuentes y, si quieres, una página de preguntas.",
        en: "Print a record or download it as a PDF, with its sources and, if you like, a page of questions.",
        fr: "Imprime la fiche ou télécharge-la en PDF, avec ses sources et, si tu veux, une page de questions.",
        it: "Stampa la scheda o scaricala in PDF, con le sue fonti e, se vuoi, una pagina di domande." } },
    { emoji: "🔗", to: "/animal/dodo", title: {
        es: "Compartir", en: "Share", fr: "Partager", it: "Condividi" }, text: {
        es: "Al compartir una ficha en redes se ven su foto, su nombre y su descripción.",
        en: "When you share a record on social media, its photo, name and description show up.",
        fr: "Quand tu partages une fiche sur les réseaux, sa photo, son nom et sa description s'affichent.",
        it: "Quando condividi una scheda sui social compaiono la sua foto, il nome e la descrizione." } },
    { emoji: "🎧", to: "/animal/tyrannosaurus", title: {
        es: "Escuchar la ficha", en: "Listen to the record", fr: "Écouter la fiche", it: "Ascolta la scheda" }, text: {
        es: "La web lee el artículo en voz alta y pronuncia el nombre del animal.",
        en: "The site reads the article aloud and pronounces the animal's name.",
        fr: "Le site lit l'article à voix haute et prononce le nom de l'animal.",
        it: "Il sito legge l'articolo ad alta voce e pronuncia il nome dell'animale." } },
    { emoji: "🧍", to: "/animal/brachiosaurus", title: {
        es: "Tú frente a él", en: "You next to it", fr: "Toi face à lui", it: "Tu accanto a lui" }, text: {
        es: "Escribe tu altura y mira a qué escala te quedas junto al animal.",
        en: "Enter your height and see how you measure up next to the animal.",
        fr: "Indique ta taille et vois comment tu te situes à côté de l'animal.",
        it: "Scrivi la tua altezza e guarda come ti trovi accanto all'animale." } },
    { emoji: "🖼️", to: "/reconstrucciones", title: {
        es: "Reconstrucciones", en: "Reconstructions", fr: "Reconstitutions", it: "Ricostruzioni" }, text: {
        es: "Cómo ha cambiado la imagen de 11 animales, de 1834 a hoy.",
        en: "How the image of 11 animals has changed, from 1834 to today.",
        fr: "Comment l'image de 11 animaux a changé, de 1834 à aujourd'hui.",
        it: "Come è cambiata l'immagine di 11 animali, dal 1834 a oggi." } },
    { emoji: "📏", to: "/desfile", title: {
        es: "Desfile a escala", en: "Size parade", fr: "Défilé à l'échelle", it: "Sfilata in scala" }, text: {
        es: "Hasta 8 animales en fila, junto a una persona, un autobús o una ballena azul.",
        en: "Up to 8 animals in a row, next to a person, a bus or a blue whale.",
        fr: "Jusqu'à 8 animaux en file, à côté d'une personne, d'un bus ou d'une baleine bleue.",
        it: "Fino a 8 animali in fila, accanto a una persona, un autobus o una balenottera azzurra." } },
    { emoji: "🧭", to: "/rutas", title: {
        es: "Rutas guiadas", en: "Guided routes", fr: "Parcours guidés", it: "Percorsi guidati" }, text: {
        es: "Cinco recorridos por el archivo, como «Del agua a la tierra» o «Los primeros en volar».",
        en: "Five tours of the archive, such as \"From water to land\" or \"The first to fly\".",
        fr: "Cinq parcours dans l'archive, comme « De l'eau à la terre » ou « Les premiers à voler ».",
        it: "Cinque percorsi nell'archivio, come «Dall'acqua alla terra» o «I primi a volare»." } },
    { emoji: "📍", to: "/cerca", title: {
        es: "Fósiles cerca de ti", en: "Fossils near you", fr: "Fossiles près de chez toi", it: "Fossili vicino a te" }, text: {
        es: "Qué animales del archivo se encontraron cerca de donde estás.",
        en: "Which animals in the archive were found near where you are.",
        fr: "Quels animaux de l'archive ont été trouvés près de chez toi.",
        it: "Quali animali dell'archivio sono stati trovati vicino a dove sei." } },
    { emoji: "❓", to: "/mitos", title: {
        es: "Mitos y realidades", en: "Myths and facts", fr: "Mythes et réalités", it: "Miti e realtà" }, text: {
        es: "16 ideas muy repetidas que la ciencia ha desmentido o matizado, con su fuente.",
        en: "16 popular ideas that science has disproved or qualified, with their source.",
        fr: "16 idées très répandues que la science a réfutées ou nuancées, avec leur source.",
        it: "16 idee molto diffuse che la scienza ha smentito o precisato, con la loro fonte." } },
    { emoji: "📖", to: "/glosario", title: {
        es: "Glosario", en: "Glossary", fr: "Glossaire", it: "Glossario" }, text: {
        es: "Los términos técnicos explicados; en los artículos salen subrayados con puntos.",
        en: "Technical terms explained; in the articles they appear with a dotted underline.",
        fr: "Les termes techniques expliqués ; dans les articles, ils sont soulignés en pointillés.",
        it: "I termini tecnici spiegati; negli articoli sono sottolineati a puntini." } },
    { emoji: "🔤", to: "/raices", title: {
        es: "Raíces de los nombres", en: "Name roots", fr: "Racines des noms", it: "Radici dei nomi" }, text: {
        es: "Las piezas griegas y latinas de los nombres científicos: Tyrannosaurus, el lagarto tirano.",
        en: "The Greek and Latin pieces of scientific names: Tyrannosaurus, the tyrant lizard.",
        fr: "Les éléments grecs et latins des noms scientifiques : Tyrannosaurus, le lézard tyran.",
        it: "I pezzi greci e latini dei nomi scientifici: Tyrannosaurus, la lucertola tiranna." } },
    { emoji: "📊", to: "/estadisticas", title: {
        es: "El archivo en cifras", en: "The archive in numbers", fr: "L'archive en chiffres", it: "L'archivio in cifre" }, text: {
        es: "Lo que reúne PaleoArchivo, calculado a partir de las fichas publicadas.",
        en: "What PaleoArchivo holds, calculated from the published records.",
        fr: "Ce que réunit PaleoArchivo, calculé à partir des fiches publiées.",
        it: "Ciò che raccoglie PaleoArchivo, calcolato dalle schede pubblicate." } },
  ],
};
