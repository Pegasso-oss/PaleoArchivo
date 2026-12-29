// src/data/whatsNew.js
// Novedades desde la v0.10: lo que cuenta la tarjeta "Novedades" (WhatsNew), por apartados y redactado.
// En los párrafos, [texto](/ruta) es un enlace dentro de la web. Al publicar novedades nuevas, cambia
// `id`: quien ya visitó la web verá la tarjeta una vez más al entrar. Un párrafo con `beta: true` solo sale
// mientras la beta de Android está abierta y fuera de la app (data/beta.js).
export const WHATS_NEW = {
  id: "2026-12-29",
  date: "2026-12-29",
  sections: [
    {
      emoji: "🌍",
      title: { es: "Tiempo y ecosistemas", en: "Time and ecosystems", fr: "Le temps et les écosystèmes", it: "Il tempo e gli ecosistemi" },
      paragraphs: [
        {
          es: "[Pangea en movimiento](/pangea) mueve los continentes de hace 640 millones de años a hoy, con cada ficha donde estaba entonces su yacimiento; el mapa se amplía con todo el detalle de las costas. Los [yacimientos](/yacimientos), de Ediacara a La Brea, tienen ya su página, y en [Fósiles cerca de ti](/cerca) escribes tu pueblo o ciudad y ves los hallazgos de alrededor.",
          en: "[Pangaea in motion](/pangea) moves the continents from 640 million years ago to today, with each record where its site was at the time; the map zooms in to the full detail of the coastlines. The [fossil sites](/yacimientos), from Ediacara to La Brea, now have their own pages, and in [Fossils near you](/cerca) you type your town or city and see the finds around it.",
          fr: "[La Pangée en mouvement](/pangea) déplace les continents d'il y a 640 millions d'années à aujourd'hui, avec chaque fiche là où se trouvait alors son gisement ; la carte s'agrandit avec tout le détail des côtes. Les [gisements](/yacimientos), d'Ediacara à La Brea, ont désormais leur page, et dans [Fossiles près de chez toi](/cerca), on tape sa ville ou son village pour voir les découvertes alentour.",
          it: "[Pangea in movimento](/pangea) muove i continenti da 640 milioni di anni fa a oggi, con ogni scheda dove si trovava allora il suo giacimento; la mappa si ingrandisce con tutto il dettaglio delle coste. I [giacimenti](/yacimientos), da Ediacara a La Brea, hanno ora la loro pagina, e in [Fossili vicino a te](/cerca) scrivi il tuo paese o la tua città e vedi i ritrovamenti intorno.",
        },
        {
          es: "[¿Quién convivió con quién?](/convivencia) pone hasta cinco fichas en una línea de tiempo y dice si coincidieron o cuánto tiempo las separa. El [árbol de la vida en el tiempo](/arbol-tiempo) dibuja cada gran grupo sobre 640 millones de años y qué linajes cruzaron cada extinción, y la [red trófica](/red-trofica) muestra quién se comía a quién, cada relación con su prueba y su fuente.",
          en: "[Who lived with whom?](/convivencia) puts up to five records on a timeline and tells you whether they overlapped or how much time separates them. The [tree of life through time](/arbol-tiempo) draws each major group over 640 million years and which lineages crossed each extinction, and the [food web](/red-trofica) shows who ate whom, each link with its evidence and source.",
          fr: "[Qui a vécu avec qui ?](/convivencia) place jusqu'à cinq fiches sur une frise et dit si elles ont coïncidé ou combien de temps les sépare. L'[arbre de la vie dans le temps](/arbol-tiempo) trace chaque grand groupe sur 640 millions d'années et les lignées qui ont traversé chaque extinction, et le [réseau trophique](/red-trofica) montre qui mangeait qui, chaque relation avec sa preuve et sa source.",
          it: "[Chi visse con chi?](/convivencia) mette fino a cinque schede su una linea del tempo e dice se coincisero o quanto tempo le separa. L'[albero della vita nel tempo](/arbol-tiempo) disegna ogni grande gruppo su 640 milioni di anni e quali stirpi superarono ogni estinzione, e la [rete trofica](/red-trofica) mostra chi mangiava chi, ogni relazione con la sua prova e la sua fonte.",
        },
        {
          es: "La [curva de la biodiversidad](/biodiversidad) cuenta los géneros de animales de cada etapa desde el Cámbrico, con las cinco grandes extinciones y las fichas como puntos, y el [clima de cada período](/clima) enseña la temperatura media y el CO₂ de los últimos 487 millones de años; las dos gráficas se amplían. Y cada ficha dice ya cuál es su pariente vivo más cercano, con su foto.",
          en: "The [biodiversity curve](/biodiversidad) counts the animal genera of each stage since the Cambrian, with the big five extinctions and the records as dots, and the [climate of each period](/clima) shows the average temperature and CO₂ of the last 487 million years; both charts zoom in. And every record now names its closest living relative, with a photo.",
          fr: "La [courbe de la biodiversité](/biodiversidad) compte les genres d'animaux de chaque étage depuis le Cambrien, avec les cinq grandes extinctions et les fiches en points, et le [climat de chaque période](/clima) montre la température moyenne et le CO₂ des 487 derniers millions d'années ; les deux graphiques s'agrandissent. Et chaque fiche indique désormais son plus proche parent vivant, avec sa photo.",
          it: "La [curva della biodiversità](/biodiversidad) conta i generi di animali di ogni piano dal Cambriano, con le cinque grandi estinzioni e le schede come punti, e il [clima di ogni periodo](/clima) mostra la temperatura media e la CO₂ degli ultimi 487 milioni di anni; entrambi i grafici si ingrandiscono. E ogni scheda indica ora il suo parente vivente più vicino, con la sua foto.",
        },
      ],
    },
    {
      emoji: "📱",
      title: { es: "Una cronología nueva, y la app de Android en camino", en: "A new timeline, and the Android app on its way", fr: "Une nouvelle chronologie, et l'appli Android en route", it: "Una nuova cronologia, e l'app Android in arrivo" },
      paragraphs: [
        {
          beta: true, // solo mientras dure la beta y fuera de la app (data/beta.js)
          es: "¿Tienes un móvil Android? La app de PaleoArchivo está casi lista y busco 12 personas que la prueben durante 14 días antes de publicarla en Google Play. [Apúntate a la beta](/beta): solo hace falta tu correo de Google, y quien la pruebe se lleva un logro secreto.",
          en: "Got an Android phone? The PaleoArchivo app is almost ready, and I'm looking for 12 people to test it for 14 days before it goes on Google Play. [Join the beta](/beta): all it takes is your Google email, and testers earn a secret achievement.",
          fr: "Vous avez un téléphone Android ? L'appli PaleoArchivo est presque prête, et je cherche 12 personnes pour la tester pendant 14 jours avant de la publier sur Google Play. [Inscrivez-vous à la bêta](/beta) : il suffit de votre e-mail Google, et les testeurs gagnent un succès secret.",
          it: "Hai un telefono Android? L'app di PaleoArchivo è quasi pronta e cerco 12 persone che la provino per 14 giorni prima di pubblicarla su Google Play. [Iscriviti alla beta](/beta): basta la tua email Google, e chi la prova ottiene un traguardo segreto.",
        },
        {
          es: "El botón «Cronología» (en el móvil, en el menú) abre un panel nuevo: una barra con cada período a escala de lo que duró, y debajo cada era con sus períodos, que se despliegan con su duración, su clima, su extinción y algunas especies, enlazadas a sus fichas.",
          en: "The \"Timeline\" button (on mobile, in the menu) opens a new panel: a bar with each period to the scale of how long it lasted, and below it each era with its periods, which open up to show their length, climate, extinction and a few species, linked to their records.",
          fr: "Le bouton « Chronologie » (sur mobile, dans le menu) ouvre un nouveau panneau : une barre où chaque période est à l'échelle de sa durée, et en dessous chaque ère avec ses périodes, qui se déplient pour montrer leur durée, leur climat, leur extinction et quelques espèces, avec un lien vers leurs fiches.",
          it: "Il pulsante «Cronologia» (sul telefono, nel menu) apre un nuovo pannello: una barra con ogni periodo in scala rispetto alla sua durata, e sotto ogni era con i suoi periodi, che si aprono mostrando durata, clima, estinzione e alcune specie, con il link alle loro schede.",
        },
        {
          es: "El «Historial de cambios» de las fichas ya muestra las 185 correcciones que se hicieron en la v0.10, campo por campo y en tu idioma. Y en el móvil, la cabecera cabe en los cuatro idiomas, el [comparador de tamaño](/comparador) adapta su escala a pantallas estrechas y la línea de las [extinciones](/extinciones) ya no monta unos nombres sobre otros.",
          en: "The records' \"Change history\" now shows the 185 corrections made in v0.10, field by field and in your language. And on mobile, the header fits in all four languages, the [size comparison](/comparador) adapts its scale to narrow screens, and the [extinctions](/extinciones) timeline no longer stacks names on top of each other.",
          fr: "L'« Historique des modifications » des fiches montre maintenant les 185 corrections faites dans la v0.10, champ par champ et dans votre langue. Et sur mobile, l'en-tête tient dans les quatre langues, le [comparateur de taille](/comparador) adapte son échelle aux écrans étroits et la frise des [extinctions](/extinciones) ne superpose plus les noms.",
          it: "La «Cronologia delle modifiche» delle schede mostra ora le 185 correzioni fatte nella v0.10, campo per campo e nella tua lingua. E sul telefono l'intestazione entra nelle quattro lingue, il [confronto delle dimensioni](/comparador) adatta la scala agli schermi stretti e la linea delle [estinzioni](/extinciones) non sovrappone più i nomi.",
        },
        {
          es: "Si vas a usar la web sin cobertura, en el [Archivo completo](/archivo) puedes guardar de una vez la foto principal de todas las fichas: ocupa unos 50 MB, así que mejor con wifi.",
          en: "If you'll be using the site without signal, in the [Full archive](/archivo) you can save the main photo of every record in one go: it takes about 50 MB, so better on wifi.",
          fr: "Si vous comptez utiliser le site sans réseau, dans l'[Archive complète](/archivo) vous pouvez enregistrer d'un coup la photo principale de toutes les fiches : environ 50 Mo, donc plutôt en wifi.",
          it: "Se userai il sito senza campo, nell'[Archivio completo](/archivo) puoi salvare in una volta la foto principale di tutte le schede: occupa circa 50 MB, quindi meglio con il wifi.",
        },
      ],
    },
    {
      emoji: "⚡",
      title: { es: "Más rápida, también sin conexión", en: "Faster, and offline too", fr: "Plus rapide, même hors connexion", it: "Più veloce, anche offline" },
      paragraphs: [
        {
          es: "La web pesa un tercio menos al abrirla: solo descarga los textos de tu idioma y las fotos de las listas llegan a su tamaño y cuando aparecen en pantalla. Y después de tu primera visita funciona sin conexión, con todas las fichas y sus artículos.",
          en: "The site is a third lighter when it opens: it only downloads the texts in your language, and photos in lists arrive at their size and only when they appear on screen. And after your first visit it works offline, with all the records and their articles.",
          fr: "Le site pèse un tiers de moins à l'ouverture : il ne télécharge que les textes de votre langue, et les photos des listes arrivent à leur taille et seulement quand elles apparaissent à l'écran. Et après votre première visite, il fonctionne hors connexion, avec toutes les fiches et leurs articles.",
          it: "Il sito pesa un terzo in meno all'apertura: scarica solo i testi nella tua lingua, e le foto degli elenchi arrivano alla loro misura e solo quando compaiono sullo schermo. E dopo la prima visita funziona offline, con tutte le schede e i loro articoli.",
        },
      ],
    },
    {
      emoji: "🧠",
      title: { es: "Para jugar, compartir y reutilizar", en: "To play, share and reuse", fr: "Pour jouer, partager et réutiliser", it: "Per giocare, condividere e riutilizzare" },
      paragraphs: [
        {
          es: "La [trivia](/trivia) propone rondas de diez preguntas sacadas de las fichas, con tu mejor marca guardada. Cada ficha tiene un botón «Insertar» para poner su tarjeta en un blog o en la web de tu colegio, y en [Datos abiertos](/datos-abiertos) están todas las fichas en archivos para otros programas.",
          en: "The [trivia](/trivia) offers rounds of ten questions taken from the records, with your best score saved. Every record has an \"Embed\" button to put its card on a blog or your school's website, and [Open data](/datos-abiertos) has all the records in files for other programs.",
          fr: "Le [quiz](/trivia) propose des manches de dix questions tirées des fiches, avec votre meilleur score enregistré. Chaque fiche a un bouton « Intégrer » pour mettre sa carte sur un blog ou le site de votre école, et les [Données ouvertes](/datos-abiertos) réunissent toutes les fiches dans des fichiers pour d'autres programmes.",
          it: "Il [quiz](/trivia) propone round di dieci domande tratte dalle schede, con il tuo record salvato. Ogni scheda ha un pulsante «Inserisci» per mettere la sua scheda in un blog o nel sito della tua scuola, e nei [Dati aperti](/datos-abiertos) ci sono tutte le schede in file per altri programmi.",
        },
        {
          es: "Las fichas estrenan un «Historial de cambios» que mostrará cada corrección publicada con su fuente, y la nueva página de [Privacidad](/privacidad) explica qué datos guarda PaleoArchivo y cómo borrarlos.",
          en: "Records gain a \"Change history\" that will show every published correction with its source, and the new [Privacy](/privacidad) page explains what data PaleoArchivo keeps and how to delete it.",
          fr: "Les fiches inaugurent un « Historique des modifications » qui montrera chaque correction publiée avec sa source, et la nouvelle page [Confidentialité](/privacidad) explique quelles données PaleoArchivo conserve et comment les effacer.",
          it: "Le schede hanno ora una «Cronologia delle modifiche» che mostrerà ogni correzione pubblicata con la sua fonte, e la nuova pagina [Privacy](/privacidad) spiega quali dati conserva PaleoArchivo e come cancellarli.",
        },
        {
          es: "[Top favoritos](/top-favoritos?modo=semana) suma un ranking de las fichas más visitadas cada semana, y el [modo museo](/museo) imprime etiquetas con un código QR por ficha para vitrinas y pósteres, y convierte una tableta en un quiosco para el público.",
          en: "[Top favourites](/top-favoritos?modo=semana) adds a ranking of the most visited records each week, and [museum mode](/museo) prints labels with a QR code per record for display cases and posters, and turns a tablet into a public kiosk.",
          fr: "Le [Top favoris](/top-favoritos?modo=semana) ajoute un classement des fiches les plus visitées chaque semaine, et le [mode musée](/museo) imprime des étiquettes avec un code QR par fiche pour vitrines et affiches, et transforme une tablette en borne pour le public.",
          it: "La [Top preferiti](/top-favoritos?modo=semana) aggiunge una classifica delle schede più visitate ogni settimana, e la [modalità museo](/museo) stampa etichette con un codice QR per scheda per vetrine e poster, e trasforma un tablet in un chiosco per il pubblico.",
        },
        {
          es: "Y la [historia de la paleontología](/historia) recorre en 16 hitos de 1764 a hoy quién encontró qué, de Mary Anning y la guerra de los huesos a los dinosaurios con plumas, enlazada a las fichas.",
          en: "And the [history of palaeontology](/historia) walks through 16 milestones from 1764 to today on who found what, from Mary Anning and the Bone Wars to feathered dinosaurs, linked to the records.",
          fr: "Et l'[histoire de la paléontologie](/historia) parcourt en 16 étapes, de 1764 à nos jours, qui a trouvé quoi, de Mary Anning et la guerre des os aux dinosaures à plumes, avec des liens vers les fiches.",
          it: "E la [storia della paleontologia](/historia) ripercorre in 16 tappe, dal 1764 a oggi, chi trovò cosa, da Mary Anning e la guerra delle ossa ai dinosauri piumati, con i link alle schede.",
        },
        {
          es: "¿Has encontrado algo en el campo? La [guía de fósiles](/guia-fosiles) enseña a reconocer ammonites, trilobites, belemnites, dientes de tiburón, braquiópodos y erizos, a no dejarse engañar por los falsos fósiles, y qué hacer y qué dice la ley en España.",
          en: "Found something outdoors? The [fossil guide](/guia-fosiles) shows how to recognise ammonites, trilobites, belemnites, shark teeth, brachiopods and sea urchins, how not to be fooled by fake fossils, and what to do and what the law says in Spain.",
          fr: "Vous avez trouvé quelque chose sur le terrain ? Le [guide des fossiles](/guia-fosiles) apprend à reconnaître ammonites, trilobites, bélemnites, dents de requin, brachiopodes et oursins, à ne pas se laisser tromper par les faux fossiles, et explique quoi faire et ce que dit la loi en Espagne.",
          it: "Hai trovato qualcosa all'aperto? La [guida ai fossili](/guia-fosiles) insegna a riconoscere ammoniti, trilobiti, belemniti, denti di squalo, brachiopodi e ricci di mare, a non farsi ingannare dai falsi fossili, e cosa fare e cosa dice la legge in Spagna.",
        },
      ],
    },
    {
      emoji: "📄",
      title: { es: "En cada ficha", en: "On every record", fr: "Dans chaque fiche", it: "In ogni scheda" },
      paragraphs: [
        {
          es: "Las fichas estrenan [álbum de fotos](/animal/estegosaurus): 177 de ellas tienen ya un carrusel de hasta seis imágenes de Wikimedia Commons, con fósiles, esqueletos montados y reconstrucciones del propio animal. Las flechas toman el color de su dieta y cada foto enlaza a su autor y su licencia.",
          en: "Records now have a [photo album](/animal/estegosaurus): 177 of them come with a carousel of up to six Wikimedia Commons images, showing fossils, mounted skeletons and reconstructions of the animal itself. The arrows take the colour of its diet and every photo links to its author and licence.",
          fr: "Les fiches inaugurent un [album photo](/animal/estegosaurus) : 177 d'entre elles ont déjà un carrousel de jusqu'à six images de Wikimedia Commons, avec des fossiles, des squelettes montés et des reconstitutions de l'animal lui-même. Les flèches prennent la couleur de son régime et chaque photo renvoie à son auteur et à sa licence.",
          it: "Le schede inaugurano un [album di foto](/animal/estegosaurus): 177 di esse hanno già un carosello fino a sei immagini di Wikimedia Commons, con fossili, scheletri montati e ricostruzioni dell'animale stesso. Le frecce prendono il colore della sua dieta e ogni foto rimanda al suo autore e alla sua licenza.",
        },
        {
          es: "Debajo del resumen hay botones nuevos. «Escuchar la ficha» lee el artículo en voz alta y «Pronunciar el nombre» te dice cómo suena. «Imprimir / PDF» prepara una hoja limpia, con la foto que estés viendo y siempre con las fuentes, que puedes imprimir o descargar en PDF, sola o con una página de preguntas para clase. Y «Compartir» copia el enlace: al pegarlo en redes aparecen la foto, el nombre y la descripción del animal.",
          en: "Below the summary there are new buttons. \"Listen to the record\" reads the article aloud and \"Pronounce the name\" tells you how it sounds. \"Print / PDF\" prepares a clean sheet, with the photo you are viewing and always with the sources, which you can print or download as a PDF, on its own or with a page of questions for class. And \"Share\" copies the link: when you paste it on social media, the animal's photo, name and description show up.",
          fr: "Sous le résumé, il y a de nouveaux boutons. « Écouter la fiche » lit l'article à voix haute et « Prononcer le nom » te dit comment il se prononce. « Imprimer / PDF » prépare une feuille propre, avec la photo que tu regardes et toujours avec les sources, que tu peux imprimer ou télécharger en PDF, seule ou avec une page de questions pour la classe. Et « Partager » copie le lien : quand tu le colles sur les réseaux, la photo, le nom et la description de l'animal s'affichent.",
          it: "Sotto il riassunto ci sono nuovi pulsanti. «Ascolta la scheda» legge l'articolo ad alta voce e «Pronuncia il nome» ti dice come suona. «Stampa / PDF» prepara un foglio pulito, con la foto che stai guardando e sempre con le fonti, che puoi stampare o scaricare in PDF, da solo o con una pagina di domande per la classe. E «Condividi» copia il link: quando lo incolli sui social compaiono la foto, il nome e la descrizione dell'animale.",
        },
        {
          es: "En la escala de tamaño, «Tú frente a él» te deja escribir tu altura para verte junto al animal.",
          en: "In the size scale, \"You next to it\" lets you enter your height to see yourself beside the animal.",
          fr: "Dans l'échelle de taille, « Toi face à lui » te permet d'indiquer ta taille pour te voir à côté de l'animal.",
          it: "Nella scala delle dimensioni, «Tu accanto a lui» ti permette di scrivere la tua altezza per vederti accanto all'animale.",
        },
      ],
    },
    {
      emoji: "🧭",
      title: { es: "Nuevas formas de recorrer el archivo", en: "New ways to explore the archive", fr: "De nouvelles façons de parcourir l'archive", it: "Nuovi modi di esplorare l'archivio" },
      paragraphs: [
        {
          es: "[Rutas guiadas](/rutas) propone cinco recorridos con un hilo común, como «Del agua a la tierra» o «Los primeros en volar», y recuerda por dónde ibas. En el [desfile a escala](/desfile) pones en fila hasta ocho animales junto a una persona, un autobús o una ballena azul. [Fósiles cerca de ti](/cerca) usa tu ubicación para decirte qué animales del archivo se encontraron más cerca, y [El archivo en cifras](/estadisticas) resume todo lo que reúne PaleoArchivo.",
          en: "[Guided routes](/rutas) offers five tours with a common thread, such as \"From water to land\" or \"The first to fly\", and remembers where you left off. In the [size parade](/desfile) you line up to eight animals next to a person, a bus or a blue whale. [Fossils near you](/cerca) uses your location to tell you which animals in the archive were found closest, and [The archive in numbers](/estadisticas) sums up everything PaleoArchivo holds.",
          fr: "[Parcours guidés](/rutas) propose cinq parcours avec un fil conducteur, comme « De l'eau à la terre » ou « Les premiers à voler », et se souvient d'où tu en étais. Dans le [défilé à l'échelle](/desfile), tu alignes jusqu'à huit animaux à côté d'une personne, d'un bus ou d'une baleine bleue. [Fossiles près de chez toi](/cerca) utilise ta position pour te dire quels animaux de l'archive ont été trouvés le plus près, et [L'archive en chiffres](/estadisticas) résume tout ce que réunit PaleoArchivo.",
          it: "[Percorsi guidati](/rutas) propone cinque percorsi con un filo comune, come «Dall'acqua alla terra» o «I primi a volare», e ricorda dove eri arrivato. Nella [sfilata in scala](/desfile) metti in fila fino a otto animali accanto a una persona, un autobus o una balenottera azzurra. [Fossili vicino a te](/cerca) usa la tua posizione per dirti quali animali dell'archivio sono stati trovati più vicino, e [L'archivio in cifre](/estadisticas) riassume tutto ciò che raccoglie PaleoArchivo.",
        },
      ],
    },
    {
      emoji: "📚",
      title: { es: "Para aprender", en: "To learn", fr: "Pour apprendre", it: "Per imparare" },
      paragraphs: [
        {
          es: "[Reconstrucciones](/reconstrucciones) cuenta cómo ha cambiado la imagen de 11 animales desde 1834: el Iguanodon con el pulgar en la nariz, el Elasmosaurus con la cabeza en la cola o el Spinosaurus antes de su cola de remo. [Mitos y realidades](/mitos) desmonta 16 ideas muy repetidas, cada una con su fuente.",
          en: "[Reconstructions](/reconstrucciones) tells how the image of 11 animals has changed since 1834: Iguanodon with its thumb on its nose, Elasmosaurus with its head on its tail, or Spinosaurus before its paddle tail. [Myths and facts](/mitos) takes apart 16 popular ideas, each with its source.",
          fr: "[Reconstitutions](/reconstrucciones) raconte comment l'image de 11 animaux a changé depuis 1834 : l'Iguanodon avec le pouce sur le nez, l'Elasmosaurus avec la tête au bout de la queue ou le Spinosaurus avant sa queue en pagaie. [Mythes et réalités](/mitos) démonte 16 idées très répandues, chacune avec sa source.",
          it: "[Ricostruzioni](/reconstrucciones) racconta come è cambiata l'immagine di 11 animali dal 1834: l'Iguanodon con il pollice sul naso, l'Elasmosaurus con la testa sulla coda o lo Spinosaurus prima della sua coda a pagaia. [Miti e realtà](/mitos) smonta 16 idee molto diffuse, ognuna con la sua fonte.",
        },
        {
          es: "En los artículos, los términos técnicos salen subrayados con puntos y llevan al [glosario](/glosario). Y [Raíces de los nombres](/raices) explica las piezas griegas y latinas con las que se forman los nombres científicos: Tyrannosaurus es el lagarto tirano.",
          en: "In the articles, technical terms have a dotted underline and lead to the [glossary](/glosario). And [Name roots](/raices) explains the Greek and Latin pieces that scientific names are built from: Tyrannosaurus is the tyrant lizard.",
          fr: "Dans les articles, les termes techniques sont soulignés en pointillés et mènent au [glossaire](/glosario). Et [Racines des noms](/raices) explique les éléments grecs et latins qui forment les noms scientifiques : Tyrannosaurus est le lézard tyran.",
          it: "Negli articoli i termini tecnici sono sottolineati a puntini e portano al [glossario](/glosario). E [Radici dei nomi](/raices) spiega i pezzi greci e latini con cui si formano i nomi scientifici: Tyrannosaurus è la lucertola tiranna.",
        },
      ],
    },
    {
      emoji: "🗺️",
      title: { es: "Moverse por la web", en: "Getting around", fr: "Se déplacer sur le site", it: "Muoversi nel sito" },
      paragraphs: [
        {
          es: "Todas las secciones están ahora a mano desde cualquier página. En la portada, el panel de la izquierda las reúne todas; en el resto de páginas y en el móvil, la pestaña del borde izquierdo abre ese mismo menú encima de lo que estés viendo: púlsala o arrástrala hacia la derecha. Si te estorba, arrástrala arriba o abajo y se quedará a la altura que elijas.",
          en: "Every section is now within reach from any page. On the home page, the left panel lists them all; on other pages and on mobile, the tab on the left edge opens that same menu over whatever you are viewing: tap it or drag it to the right. If it is in the way, drag it up or down and it will stay at the height you choose.",
          fr: "Toutes les sections sont désormais accessibles depuis n'importe quelle page. Sur l'accueil, le panneau de gauche les réunit toutes ; sur les autres pages et sur mobile, l'onglet du bord gauche ouvre ce même menu par-dessus ce que vous regardez : touchez-le ou faites-le glisser vers la droite. S'il vous gêne, faites-le glisser vers le haut ou vers le bas : il restera à la hauteur choisie.",
          it: "Tutte le sezioni sono ora a portata di mano da qualsiasi pagina. Nella home il pannello di sinistra le raccoglie tutte; nelle altre pagine e sul telefono, la linguetta sul bordo sinistro apre lo stesso menu sopra ciò che stai guardando: toccala o trascinala verso destra. Se ti dà fastidio, trascinala in alto o in basso e resterà all'altezza che scegli.",
        },
        {
          es: "[Mitos y realidades](/mitos) muestra junto a cada mito el álbum de fotos del animal en cuestión, y los álbumes de toda la web estrenan flechas de cristal con el borde del color del animal.",
          en: "[Myths and facts](/mitos) now shows the photo album of the animal in question beside each myth, and albums across the site get new glass arrows edged in the animal's colour.",
          fr: "[Mythes et réalités](/mitos) affiche à côté de chaque mythe l'album photo de l'animal concerné, et les albums de tout le site reçoivent de nouvelles flèches en verre bordées de la couleur de l'animal.",
          it: "[Miti e realtà](/mitos) mostra accanto a ogni mito l'album fotografico dell'animale in questione, e gli album di tutto il sito hanno nuove frecce di vetro con il bordo del colore dell'animale.",
        },
      ],
    },
    {
      emoji: "🌊",
      title: { es: "Más Holoceno y Pérmico", en: "More Holocene and Permian", fr: "Plus d'Holocène et de Permien", it: "Più Olocene e Permiano" },
      paragraphs: [
        {
          es: "La [foca monje del Caribe](/animal/foca%20monje%20del%20caribe) lleva el [Holoceno](/era/cenozoico/cuaternario/holoceno) a 12 fichas: la única foca del Caribe, cazada durante siglos por su aceite desde los viajes de Colón; la última se vio en 1952.",
          en: "The [Caribbean monk seal](/animal/foca%20monje%20del%20caribe) brings the [Holocene](/era/cenozoico/cuaternario/holoceno) to 12 records: the Caribbean's only seal, hunted for its oil for centuries from Columbus's voyages onwards; the last one was seen in 1952.",
          fr: "Le [phoque moine des Caraïbes](/animal/foca%20monje%20del%20caribe) porte l'[Holocène](/era/cenozoico/cuaternario/holoceno) à 12 fiches : le seul phoque des Caraïbes, chassé pour son huile pendant des siècles depuis les voyages de Colomb ; le dernier fut vu en 1952.",
          it: "La [foca monaca dei Caraibi](/animal/foca%20monje%20del%20caribe) porta l'[Olocene](/era/cenozoico/cuaternario/holoceno) a 12 schede: l'unica foca dei Caraibi, cacciata per secoli per il suo olio fin dai viaggi di Colombo; l'ultima fu vista nel 1952.",
        },
        {
          es: "Y [Anteosaurus](/animal/anteosaurus) lleva el [Pérmico](/era/paleozoico/permico) a 12 y el archivo a 223: el mayor depredador terrestre del Pérmico, de 5 a 6 metros, que cazaba a los enormes herbívoros del sur de África.",
          en: "And [Anteosaurus](/animal/anteosaurus) brings the [Permian](/era/paleozoico/permico) to 12 and the archive to 223: the largest land predator of the Permian, 5 to 6 metres long, which hunted the huge herbivores of southern Africa.",
          fr: "Et [Anteosaurus](/animal/anteosaurus) porte le [Permien](/era/paleozoico/permico) à 12 et l'archive à 223 : le plus grand prédateur terrestre du Permien, long de 5 à 6 mètres, qui chassait les énormes herbivores du sud de l'Afrique.",
          it: "E [Anteosaurus](/animal/anteosaurus) porta il [Permiano](/era/paleozoico/permico) a 12 e l'archivio a 223: il più grande predatore terrestre del Permiano, lungo da 5 a 6 metri, che cacciava gli enormi erbivori dell'Africa meridionale.",
        },
      ],
    },
    {
      emoji: "🦭",
      title: { es: "Más Mioceno y Cámbrico", en: "More Miocene and Cambrian", fr: "Plus de Miocène et de Cambrien", it: "Più Miocene e Cambriano" },
      paragraphs: [
        {
          es: "[Odobenocetops](/animal/odobenocetops) lleva el [Mioceno](/era/cenozoico/neogeno/mioceno) a 14 fichas: un pariente de los narvales con dos colmillos que apuntaban hacia atrás, que sorbía almejas del fondo del mar como una morsa.",
          en: "[Odobenocetops](/animal/odobenocetops) brings the [Miocene](/era/cenozoico/neogeno/mioceno) to 14 records: a narwhal relative with two backward-pointing tusks that sucked clams from the sea floor like a walrus.",
          fr: "[Odobenocetops](/animal/odobenocetops) porte le [Miocène](/era/cenozoico/neogeno/mioceno) à 14 fiches : un parent des narvals aux deux défenses dirigées vers l'arrière, qui aspirait des palourdes au fond de la mer comme un morse.",
          it: "[Odobenocetops](/animal/odobenocetops) porta il [Miocene](/era/cenozoico/neogeno/mioceno) a 14 schede: un parente dei narvali con due zanne rivolte all'indietro, che risucchiava vongole dal fondale come un tricheco.",
        },
        {
          es: "Y [Titanokorys](/animal/titanokorys) lleva el [Cámbrico](/era/paleozoico/cambrico) a 12: un pariente de Anomalocaris de medio metro, apodado «la nave nodriza» por el enorme caparazón con el que removía el fondo del mar. Con [Sidneyia](/animal/sidneyia), que trituraba trilobites con las patas, el Cámbrico llega a 13 y el archivo a 221.",
          en: "And [Titanokorys](/animal/titanokorys) brings the [Cambrian](/era/paleozoico/cambrico) to 12: a half-metre relative of Anomalocaris, nicknamed 'the mothership' for the huge shield it used to stir up the sea floor. With [Sidneyia](/animal/sidneyia), which crushed trilobites with its legs, the Cambrian reaches 13 and the archive 221.",
          fr: "Et [Titanokorys](/animal/titanokorys) porte le [Cambrien](/era/paleozoico/cambrico) à 12 : un parent d'Anomalocaris d'un demi-mètre, surnommé « le vaisseau-mère » pour l'énorme carapace avec laquelle il remuait le fond marin. Avec [Sidneyia](/animal/sidneyia), qui broyait des trilobites avec ses pattes, le Cambrien atteint 13 fiches et l'archive 221.",
          it: "E [Titanokorys](/animal/titanokorys) porta il [Cambriano](/era/paleozoico/cambrico) a 12: un parente di Anomalocaris di mezzo metro, soprannominato «l'astronave madre» per l'enorme scudo con cui smuoveva il fondale. Con [Sidneyia](/animal/sidneyia), che triturava trilobiti con le zampe, il Cambriano arriva a 13 schede e l'archivio a 221.",
        },
      ],
    },
    {
      emoji: "🦈",
      title: { es: "Más Carbonífero y Silúrico", en: "More Carboniferous and Silurian", fr: "Plus de Carbonifère et de Silurien", it: "Più Carbonifero e Siluriano" },
      paragraphs: [
        {
          es: "[Edestus](/animal/edestus) lleva el [Carbonífero](/era/paleozoico/carbonifero) a 11 fichas: el «tiburón tijera», un pariente de las quimeras de más de 6 metros con una sola hilera curva de dientes en cada mandíbula, quizá el mayor depredador marino hasta entonces.",
          en: "[Edestus](/animal/edestus) brings the [Carboniferous](/era/paleozoico/carbonifero) to 11 records: the 'scissor-tooth shark', a relative of chimaeras over 6 metres long with a single curved row of teeth in each jaw, perhaps the largest marine predator up to then.",
          fr: "[Edestus](/animal/edestus) porte le [Carbonifère](/era/paleozoico/carbonifero) à 11 fiches : le « requin-ciseaux », un parent des chimères de plus de 6 mètres avec une seule rangée courbe de dents à chaque mâchoire, peut-être le plus grand prédateur marin jusque-là.",
          it: "[Edestus](/animal/edestus) porta il [Carbonifero](/era/paleozoico/carbonifero) a 11 schede: lo «squalo forbice», un parente delle chimere lungo oltre 6 metri con un'unica fila curva di denti in ogni mascella, forse il più grande predatore marino fino ad allora.",
        },
        {
          es: "Y [Parioscorpio](/animal/parioscorpio) lleva el [Silúrico](/era/paleozoico/silurico) a 11 y el archivo a 218: un pequeño cazador al acecho que en 2020 se presentó como el escorpión más antiguo y que, un año después, resultó no ser un escorpión.",
          en: "And [Parioscorpio](/animal/parioscorpio) brings the [Silurian](/era/paleozoico/silurico) to 11 and the archive to 218: a small ambush hunter presented in 2020 as the oldest scorpion, which a year later turned out not to be a scorpion at all.",
          fr: "Et [Parioscorpio](/animal/parioscorpio) porte le [Silurien](/era/paleozoico/silurico) à 11 et l'archive à 218 : un petit chasseur à l'affût présenté en 2020 comme le plus ancien scorpion, qui un an plus tard s'est révélé ne pas en être un.",
          it: "E [Parioscorpio](/animal/parioscorpio) porta il [Siluriano](/era/paleozoico/silurico) a 11 e l'archivio a 218: un piccolo cacciatore all'agguato presentato nel 2020 come lo scorpione più antico, che un anno dopo si è rivelato non esserlo affatto.",
        },
      ],
    },
    {
      emoji: "🐾",
      title: { es: "Más Paleoceno y Oligoceno", en: "More Paleocene and Oligocene", fr: "Plus de Paléocène et d'Oligocène", it: "Più Paleocene e Oligocene" },
      paragraphs: [
        {
          es: "[Chriacus](/animal/chriacus) lleva el [Paleoceno](/era/cenozoico/paleogeno/paleoceno) a 10 fichas: un mamífero que trepaba como un coatí poco después de la extinción de los dinosaurios y que bajaba de los árboles cabeza abajo, como las ardillas.",
          en: "[Chriacus](/animal/chriacus) brings the [Paleocene](/era/cenozoico/paleogeno/paleoceno) to 10 records: a mammal that climbed like a coati shortly after the dinosaurs died out, and came down trees head first, like squirrels.",
          fr: "[Chriacus](/animal/chriacus) porte le [Paléocène](/era/cenozoico/paleogeno/paleoceno) à 10 fiches : un mammifère qui grimpait comme un coati peu après l'extinction des dinosaures et descendait des arbres la tête en bas, comme les écureuils.",
          it: "[Chriacus](/animal/chriacus) porta il [Paleocene](/era/cenozoico/paleogeno/paleoceno) a 10 schede: un mammifero che si arrampicava come un coati poco dopo l'estinzione dei dinosauri e scendeva dagli alberi a testa in giù, come gli scoiattoli.",
        },
        {
          es: "Y [Janjucetus](/animal/janjucetus) lleva el [Oligoceno](/era/cenozoico/paleogeno/oligoceno) a 10: una ballena barbada sin barbas, con dientes para desgarrar y ojos enormes, cuyo cráneo encontró un surfista adolescente en Australia. Su pariente [Mammalodon](/animal/mammalodon), de hocico romo, lleva el Oligoceno a 11 y el archivo a 224.",
          en: "And [Janjucetus](/animal/janjucetus) brings the [Oligocene](/era/cenozoico/paleogeno/oligoceno) to 10: a baleen whale without baleen, with shredding teeth and huge eyes, whose skull a teenage surfer found in Australia. Its blunt-snouted relative [Mammalodon](/animal/mammalodon) brings the Oligocene to 11 and the archive to 224.",
          fr: "Et [Janjucetus](/animal/janjucetus) porte l'[Oligocène](/era/cenozoico/paleogeno/oligoceno) à 10 : une baleine à fanons sans fanons, aux dents tranchantes et aux yeux énormes, dont un surfeur adolescent a trouvé le crâne en Australie. Sa parente au museau obtus, [Mammalodon](/animal/mammalodon), porte l'Oligocène à 11 et l'archive à 224.",
          it: "E [Janjucetus](/animal/janjucetus) porta l'[Oligocene](/era/cenozoico/paleogeno/oligoceno) a 10: una balena con i fanoni senza fanoni, con denti per sbranare e occhi enormi, il cui cranio fu trovato da un surfista adolescente in Australia. La sua parente dal muso tozzo, [Mammalodon](/animal/mammalodon), porta l'Oligocene a 11 e l'archivio a 224.",
        },
      ],
    },
    {
      emoji: "🦂",
      title: { es: "Más Ordovícico", en: "More Ordovician", fr: "Plus d'Ordovicien", it: "Più Ordoviciano" },
      paragraphs: [
        {
          es: "Dos escorpiones marinos llevan el [Ordovícico](/era/paleozoico/ordovicico) a 10 fichas y el archivo a 214: [Megalograptus](/animal/megalograptus), con sus apéndices erizados de espinas y una cola que agarraba, y [Pentecopterus](/animal/pentecopterus), un gigante de 1,7 metros que cazaba en un cráter de impacto inundado.",
          en: "Two sea scorpions bring the [Ordovician](/era/paleozoico/ordovicico) to 10 records and the archive to 214: [Megalograptus](/animal/megalograptus), with spiny appendages and a grasping tail, and [Pentecopterus](/animal/pentecopterus), a 1.7-metre giant that hunted in a flooded impact crater.",
          fr: "Deux scorpions de mer portent l'[Ordovicien](/era/paleozoico/ordovicico) à 10 fiches et l'archive à 214 : [Megalograptus](/animal/megalograptus), aux appendices hérissés d'épines et à la queue préhensile, et [Pentecopterus](/animal/pentecopterus), un géant de 1,7 mètre qui chassait dans un cratère d'impact envahi par la mer.",
          it: "Due scorpioni di mare portano l'[Ordoviciano](/era/paleozoico/ordovicico) a 10 schede e l'archivio a 214: [Megalograptus](/animal/megalograptus), con appendici irte di spine e una coda prensile, e [Pentecopterus](/animal/pentecopterus), un gigante di 1,7 metri che cacciava in un cratere da impatto invaso dal mare.",
        },
      ],
    },
    {
      emoji: "🦤",
      title: { es: "Más Plioceno", en: "More Pliocene", fr: "Plus de Pliocène", it: "Più Pliocene" },
      paragraphs: [
        {
          es: "El [Plioceno](/era/cenozoico/neogeno/plioceno) pasa de 6 a 10 fichas, y el archivo, a 212: [Titanis](/animal/titanis), la única ave del terror de Norteamérica; [Ardipithecus](/animal/ardipithecus), el homínino de «Ardi»; [Thalassocnus](/animal/thalassocnus), el perezoso que pastaba en el mar, y [Glyptotherium](/animal/glyptotherium), el gliptodonte que viajó al norte.",
          en: "The [Pliocene](/era/cenozoico/neogeno/plioceno) grows from 6 to 10 records, and the archive to 212: [Titanis](/animal/titanis), North America's only terror bird; [Ardipithecus](/animal/ardipithecus), the hominin of 'Ardi'; [Thalassocnus](/animal/thalassocnus), the sloth that grazed the sea; and [Glyptotherium](/animal/glyptotherium), the glyptodont that travelled north.",
          fr: "Le [Pliocène](/era/cenozoico/neogeno/plioceno) passe de 6 à 10 fiches, et l'archive à 212 : [Titanis](/animal/titanis), le seul oiseau-terreur d'Amérique du Nord ; [Ardipithecus](/animal/ardipithecus), l'homininé d'« Ardi » ; [Thalassocnus](/animal/thalassocnus), le paresseux qui broutait la mer, et [Glyptotherium](/animal/glyptotherium), le glyptodonte parti vers le nord.",
          it: "Il [Pliocene](/era/cenozoico/neogeno/plioceno) passa da 6 a 10 schede, e l'archivio a 212: [Titanis](/animal/titanis), l'unico uccello del terrore del Nord America; [Ardipithecus](/animal/ardipithecus), l'ominino di «Ardi»; [Thalassocnus](/animal/thalassocnus), il bradipo che pascolava nel mare, e [Glyptotherium](/animal/glyptotherium), il gliptodonte partito verso nord.",
        },
      ],
    },
    {
      emoji: "🪸",
      title: { es: "Más Ediacárico", en: "More Ediacaran", fr: "Plus d'Édiacarien", it: "Più Ediacarano" },
      paragraphs: [
        {
          es: "El [Ediacárico](/era/ediacarico) pasa de 8 a 16 fichas, y el archivo, a 208: Ikaria, Yorgia, Fractofusus, Funisia, Parvancorina, Arkarua, Haootia y Namacalathus, cada una con su artículo en los cuatro idiomas, sus fuentes, su yacimiento en el mapa y su álbum de fotos.",
          en: "The [Ediacaran](/era/ediacarico) grows from 8 to 16 records, and the archive to 208: Ikaria, Yorgia, Fractofusus, Funisia, Parvancorina, Arkarua, Haootia and Namacalathus, each with its article in four languages, its sources, its site on the map and its photo album.",
          fr: "L'[Édiacarien](/era/ediacarico) passe de 8 à 16 fiches, et l'archive à 208 : Ikaria, Yorgia, Fractofusus, Funisia, Parvancorina, Arkarua, Haootia et Namacalathus, chacune avec son article en quatre langues, ses sources, son gisement sur la carte et son album photo.",
          it: "L'[Ediacarano](/era/ediacarico) passa da 8 a 16 schede, e l'archivio a 208: Ikaria, Yorgia, Fractofusus, Funisia, Parvancorina, Arkarua, Haootia e Namacalathus, ognuna con il suo articolo in quattro lingue, le sue fonti, il suo giacimento sulla mappa e il suo album fotografico.",
        },
      ],
    },
    {
      emoji: "✨",
      title: { es: "Y además", en: "And also", fr: "Et aussi", it: "E inoltre" },
      paragraphs: [
        {
          es: "El dato «Material» de las 200 fichas está ahora traducido a los cuatro idiomas: la Formación Morrison es la Morrison Formation en inglés.",
          en: "The \"Material\" field of all 200 records is now translated into the four languages, so the Formación Morrison reads as the Morrison Formation.",
          fr: "Le champ « Matériel » des 200 fiches est désormais traduit dans les quatre langues : la Formación Morrison devient la Formation de Morrison.",
          it: "Il campo «Materiale» delle 200 schede è ora tradotto nelle quattro lingue: la Formación Morrison diventa la Formazione di Morrison.",
        },
      ],
    },
  ],
};
