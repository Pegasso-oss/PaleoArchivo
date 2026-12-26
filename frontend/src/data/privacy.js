// src/data/privacy.js
// Política de privacidad (/privacidad), por apartados y en los cuatro idiomas. Describe lo que hace el
// código: si cambia qué datos se guardan o a qué servicios se envían, hay que actualizarla (y `updated`).
// Borrador escrito a partir del código; conviene que lo revise quien publica la app.
export const PRIVACY = {
  updated: "2026-12-26",
  sections: [
    {
      title: { es: "Quién está detrás", en: "Who runs it", fr: "Qui est derrière", it: "Chi c'è dietro" },
      paragraphs: [{
        es: "PaleoArchivo es un proyecto personal de divulgación sobre paleontología, sin publicidad ni fines comerciales. Para cualquier pregunta sobre tus datos, escribe a través de [GitHub](https://github.com/Pegasso-oss/PaleoArchivo/issues) o de [@PaleoArchivo](https://twitter.com/PaleoArchivo).",
        en: "PaleoArchivo is a personal palaeontology outreach project, with no advertising and no commercial purpose. For any question about your data, get in touch through [GitHub](https://github.com/Pegasso-oss/PaleoArchivo/issues) or [@PaleoArchivo](https://twitter.com/PaleoArchivo).",
        fr: "PaleoArchivo est un projet personnel de vulgarisation en paléontologie, sans publicité ni but commercial. Pour toute question sur vos données, écrivez via [GitHub](https://github.com/Pegasso-oss/PaleoArchivo/issues) ou [@PaleoArchivo](https://twitter.com/PaleoArchivo).",
        it: "PaleoArchivo è un progetto personale di divulgazione paleontologica, senza pubblicità né scopi commerciali. Per qualsiasi domanda sui tuoi dati, scrivi tramite [GitHub](https://github.com/Pegasso-oss/PaleoArchivo/issues) o [@PaleoArchivo](https://twitter.com/PaleoArchivo).",
      }],
    },
    {
      title: { es: "Sin cuenta", en: "Without an account", fr: "Sans compte", it: "Senza account" },
      paragraphs: [{
        es: "Puedes usar casi toda la web sin registrarte. Algunas preferencias se guardan solo en tu navegador y nunca salen de él: el idioma, el tema claro u oscuro, tu altura en la escala de tamaño, el progreso de las rutas guiadas, tu mejor marca en la trivia, si ya viste las novedades, la posición de la pestaña del menú y si el modo quiosco está activo. Tras la primera visita, el navegador guarda además una copia de la web para que funcione sin conexión.",
        en: "You can use almost all of the site without signing up. A few preferences are stored only in your browser and never leave it: the language, the light or dark theme, your height in the size scale, your progress on the guided routes, your best trivia score, whether you have seen the news, the position of the menu tab and whether kiosk mode is on. After your first visit, the browser also keeps a copy of the site so it works offline.",
        fr: "Vous pouvez utiliser presque tout le site sans vous inscrire. Quelques préférences sont enregistrées uniquement dans votre navigateur et n'en sortent jamais : la langue, le thème clair ou sombre, votre taille dans l'échelle de taille, votre progression dans les parcours guidés, votre meilleur score au quiz, si vous avez vu les nouveautés, la position de l'onglet du menu et si le mode kiosque est actif. Après la première visite, le navigateur garde aussi une copie du site pour qu'il fonctionne hors connexion.",
        it: "Puoi usare quasi tutto il sito senza registrarti. Alcune preferenze sono salvate solo nel tuo browser e non ne escono mai: la lingua, il tema chiaro o scuro, la tua altezza nella scala delle dimensioni, i progressi nei percorsi guidati, il tuo record nel quiz, se hai già visto le novità, la posizione della linguetta del menu e se la modalità chiosco è attiva. Dopo la prima visita, il browser conserva anche una copia del sito perché funzioni offline.",
      }, {
        es: "Para saber qué páginas se visitan usamos Vercel Web Analytics, que cuenta visitas de forma anónima, sin cookies y sin identificarte. En «Fósiles cerca de ti», tu ubicación solo se usa en tu navegador para calcular distancias: no se envía a ningún sitio.",
        en: "To know which pages are visited we use Vercel Web Analytics, which counts visits anonymously, without cookies and without identifying you. In \"Fossils near you\", your location is only used in your browser to work out distances: it is not sent anywhere.",
        fr: "Pour savoir quelles pages sont visitées, nous utilisons Vercel Web Analytics, qui compte les visites de façon anonyme, sans cookies et sans vous identifier. Dans « Fossiles près de chez toi », votre position sert uniquement dans votre navigateur à calculer les distances : elle n'est envoyée nulle part.",
        it: "Per sapere quali pagine vengono visitate usiamo Vercel Web Analytics, che conta le visite in modo anonimo, senza cookie e senza identificarti. In «Fossili vicino a te», la tua posizione si usa solo nel browser per calcolare le distanze: non viene inviata da nessuna parte.",
      }],
    },
    {
      title: { es: "Con cuenta", en: "With an account", fr: "Avec un compte", it: "Con un account" },
      paragraphs: [{
        es: "Si te registras, guardamos tu nombre de usuario, tu correo y tu contraseña cifrada (con bcrypt: nadie, tampoco nosotros, puede leerla), y lo que añadas tú: biografía y avatar, favoritos, el historial de fichas que visitas, tus notas privadas, tus logros y las especies que sugieras, con su foto si la adjuntas. En tu navegador se guarda un identificador de sesión que caduca a los 7 días.",
        en: "If you sign up, we store your username, your email and your encrypted password (with bcrypt: nobody, us included, can read it), plus what you add yourself: bio and avatar, favourites, the history of records you visit, your private notes, your achievements and the species you suggest, with their photo if you attach one. Your browser keeps a session identifier that expires after 7 days.",
        fr: "Si vous vous inscrivez, nous enregistrons votre nom d'utilisateur, votre e-mail et votre mot de passe chiffré (avec bcrypt : personne, nous compris, ne peut le lire), ainsi que ce que vous ajoutez : biographie et avatar, favoris, l'historique des fiches consultées, vos notes privées, vos succès et les espèces que vous suggérez, avec leur photo si vous en joignez une. Votre navigateur garde un identifiant de session qui expire au bout de 7 jours.",
        it: "Se ti registri, salviamo il tuo nome utente, la tua email e la password cifrata (con bcrypt: nessuno, noi compresi, può leggerla), oltre a ciò che aggiungi tu: biografia e avatar, preferiti, la cronologia delle schede visitate, le note private, i traguardi e le specie che suggerisci, con la foto se la alleghi. Il browser conserva un identificativo di sessione che scade dopo 7 giorni.",
      }, {
        es: "Usamos estos datos solo para que tu cuenta funcione. No los vendemos, no los cedemos y no mostramos publicidad. El «Top favoritos» cuenta los favoritos de todos los usuarios, y su ranking semanal las fichas que han abierto en los últimos 7 días, siempre de forma agregada y sin nombres. Cuando sugieres una especie, se envía un correo al responsable del proyecto con tu sugerencia y tu nombre de usuario.",
        en: "We use this data only to make your account work. We do not sell it, we do not share it and we show no advertising. \"Top favourites\" counts everyone's favourites, and its weekly ranking the records opened over the last 7 days, always in aggregate and without names. When you suggest a species, an email with your suggestion and your username is sent to the person who runs the project.",
        fr: "Nous utilisons ces données uniquement pour faire fonctionner votre compte. Nous ne les vendons pas, nous ne les cédons pas et nous n'affichons pas de publicité. Le « Top favoris » compte les favoris de tous les utilisateurs, et son classement hebdomadaire les fiches ouvertes ces 7 derniers jours, toujours de façon agrégée et sans noms. Quand vous suggérez une espèce, un e-mail avec votre suggestion et votre nom d'utilisateur est envoyé au responsable du projet.",
        it: "Usiamo questi dati solo per far funzionare il tuo account. Non li vendiamo, non li cediamo e non mostriamo pubblicità. La «Top preferiti» conta i preferiti di tutti gli utenti, e la sua classifica settimanale le schede aperte negli ultimi 7 giorni, sempre in forma aggregata e senza nomi. Quando suggerisci una specie, viene inviata un'email con il suggerimento e il tuo nome utente a chi gestisce il progetto.",
      }],
    },
    {
      title: { es: "Dónde se guardan y quién interviene", en: "Where it is stored and who is involved", fr: "Où sont-elles stockées et qui intervient", it: "Dove sono salvati e chi interviene" },
      paragraphs: [{
        es: "La web se sirve desde Vercel, el servidor funciona en Render, las cuentas se guardan en MongoDB Atlas y los correos de sugerencias se envían con Resend. Estos servicios procesan los datos solo para prestar ese servicio.",
        en: "The site is served from Vercel, the server runs on Render, accounts are stored in MongoDB Atlas and suggestion emails are sent with Resend. These services process the data only to provide that service.",
        fr: "Le site est servi par Vercel, le serveur fonctionne sur Render, les comptes sont stockés dans MongoDB Atlas et les e-mails de suggestions sont envoyés avec Resend. Ces services traitent les données uniquement pour fournir ce service.",
        it: "Il sito è servito da Vercel, il server funziona su Render, gli account sono salvati in MongoDB Atlas e le email dei suggerimenti sono inviate con Resend. Questi servizi trattano i dati solo per fornire quel servizio.",
      }, {
        es: "Al ver las fichas, tu navegador descarga fotos directamente de Wikimedia Commons, Imgur y otras webs, que reciben tu dirección IP como en cualquier visita. La sección de literatura científica busca artículos en OpenAlex enviando solo el nombre del animal, y la lectura en voz alta usa las voces de tu propio dispositivo.",
        en: "When you view records, your browser downloads photos directly from Wikimedia Commons, Imgur and other websites, which receive your IP address as with any visit. The scientific literature section searches OpenAlex sending only the animal's name, and the read-aloud feature uses your own device's voices.",
        fr: "En consultant les fiches, votre navigateur télécharge des photos directement depuis Wikimedia Commons, Imgur et d'autres sites, qui reçoivent votre adresse IP comme lors de toute visite. La section de littérature scientifique cherche des articles dans OpenAlex en n'envoyant que le nom de l'animal, et la lecture à voix haute utilise les voix de votre propre appareil.",
        it: "Quando guardi le schede, il browser scarica le foto direttamente da Wikimedia Commons, Imgur e altri siti, che ricevono il tuo indirizzo IP come in qualsiasi visita. La sezione di letteratura scientifica cerca articoli su OpenAlex inviando solo il nome dell'animale, e la lettura ad alta voce usa le voci del tuo dispositivo.",
      }],
    },
    {
      // Beta cerrada de Android (data/beta.js, backend/routes/beta.js). Quitar cuando se borre la lista.
      id: "beta",
      title: { es: "Beta de la app de Android", en: "Android app beta", fr: "Bêta de l'appli Android", it: "Beta dell'app Android" },
      paragraphs: [{
        es: "Si te apuntas a la beta cerrada de la app de Android en [/beta](/beta), guardamos el correo de Google que escribas y tu idioma, sin necesidad de cuenta. Solo lo ve el responsable del proyecto, que lo añade a la lista de testers de Google Play Console para que Google te deje instalar la beta; desde ese momento Google también lo trata según su propia política de privacidad. Lo borramos de nuestra base de datos y de la lista de Google Play al terminar la beta. Si quieres quitarlo antes, escríbenos por GitHub o @PaleoArchivo.",
        en: "If you sign up for the closed beta of the Android app at [/beta](/beta), we store the Google email you enter and your language, with no account needed. Only the person who runs the project sees it, and adds it to the testers list in Google Play Console so that Google lets you install the beta; from then on Google also handles it under its own privacy policy. We delete it from our database and from the Google Play list when the beta ends. If you want it removed sooner, write to us on GitHub or @PaleoArchivo.",
        fr: "Si vous vous inscrivez à la bêta fermée de l'appli Android sur [/beta](/beta), nous enregistrons l'adresse Google que vous saisissez et votre langue, sans besoin de compte. Seul le responsable du projet la voit, et l'ajoute à la liste des testeurs de Google Play Console pour que Google vous laisse installer la bêta ; dès lors, Google la traite aussi selon sa propre politique de confidentialité. Nous la supprimons de notre base de données et de la liste Google Play à la fin de la bêta. Pour la retirer avant, écrivez-nous sur GitHub ou @PaleoArchivo.",
        it: "Se ti iscrivi alla beta chiusa dell'app Android su [/beta](/beta), salviamo l'email Google che scrivi e la tua lingua, senza bisogno di un account. La vede solo il responsabile del progetto, che la aggiunge alla lista dei tester di Google Play Console perché Google ti lasci installare la beta; da quel momento anche Google la tratta secondo la propria informativa sulla privacy. La cancelliamo dal nostro database e dalla lista di Google Play alla fine della beta. Se vuoi toglierla prima, scrivici su GitHub o @PaleoArchivo.",
      }],
    },
    {
      title: { es: "Tus datos, tus decisiones", en: "Your data, your choice", fr: "Vos données, vos choix", it: "I tuoi dati, le tue scelte" },
      paragraphs: [{
        es: "Desde tu [perfil](/perfil) puedes cambiar tu nombre, correo, biografía, avatar y contraseña, y borrar tu cuenta: al hacerlo se eliminan de inmediato todos sus datos (favoritos, historial, notas, logros y sugerencias). Para cualquier otra petición, como recibir una copia de tus datos, escríbenos por los medios de arriba. Si eres menor de edad, crea la cuenta con permiso de tu familia o de tu centro.",
        en: "From your [profile](/perfil) you can change your name, email, bio, avatar and password, and delete your account: doing so immediately removes all its data (favourites, history, notes, achievements and suggestions). For any other request, such as getting a copy of your data, contact us through the channels above. If you are under age, create the account with permission from your family or school.",
        fr: "Depuis votre [profil](/perfil), vous pouvez modifier votre nom, votre e-mail, votre biographie, votre avatar et votre mot de passe, et supprimer votre compte : toutes ses données (favoris, historique, notes, succès et suggestions) sont alors effacées immédiatement. Pour toute autre demande, comme recevoir une copie de vos données, écrivez-nous par les moyens ci-dessus. Si vous êtes mineur, créez le compte avec l'accord de votre famille ou de votre établissement.",
        it: "Dal tuo [profilo](/perfil) puoi cambiare nome, email, biografia, avatar e password, ed eliminare l'account: così si cancellano subito tutti i suoi dati (preferiti, cronologia, note, traguardi e suggerimenti). Per qualsiasi altra richiesta, come ricevere una copia dei tuoi dati, scrivici tramite i canali sopra. Se sei minorenne, crea l'account con il permesso della tua famiglia o della tua scuola.",
      }],
    },
    {
      // Enlace propio (/privacidad#borrar-cuenta): es el que pide Google Play para borrar la cuenta.
      id: "borrar-cuenta",
      title: { es: "Borrar tu cuenta de PaleoArchivo", en: "Deleting your PaleoArchivo account", fr: "Supprimer votre compte PaleoArchivo", it: "Eliminare il tuo account PaleoArchivo" },
      paragraphs: [{
        es: "Puedes borrar tu cuenta de PaleoArchivo cuando quieras, desde la web o desde la app de Android: 1) inicia sesión; 2) abre «Mi perfil»; 3) baja hasta «Zona de peligro» y pulsa «Borrar mi cuenta»; 4) escribe tu contraseña para confirmar. La cuenta se borra en ese momento y no se puede recuperar.",
        en: "You can delete your PaleoArchivo account at any time, on the website or in the Android app: 1) log in; 2) open \"My profile\"; 3) scroll down to \"Danger zone\" and tap \"Delete my account\"; 4) enter your password to confirm. The account is deleted straight away and cannot be recovered.",
        fr: "Vous pouvez supprimer votre compte PaleoArchivo à tout moment, sur le site ou dans l'application Android : 1) connectez-vous ; 2) ouvrez « Mon profil » ; 3) descendez jusqu'à « Zone de danger » et touchez « Supprimer mon compte » ; 4) saisissez votre mot de passe pour confirmer. Le compte est supprimé immédiatement et ne peut pas être récupéré.",
        it: "Puoi eliminare il tuo account PaleoArchivo quando vuoi, dal sito o dall'app Android: 1) accedi; 2) apri «Il mio profilo»; 3) scorri fino a «Zona pericolo» e tocca «Elimina il mio account»; 4) inserisci la password per confermare. L'account viene eliminato subito e non si può recuperare.",
      }, {
        es: "Se borran todos los datos de la cuenta: nombre de usuario, correo, contraseña cifrada, biografía, avatar, favoritos, historial de visitas, notas privadas, logros y sugerencias. No se conserva nada en la base de datos. Lo único que queda son los correos que ya recibió el responsable del proyecto con las sugerencias que enviaste; si quieres que también se borren, pídelo por los medios de arriba. Si no puedes entrar en tu cuenta, escríbenos y la borraremos por ti.",
        en: "All account data is deleted: username, email, encrypted password, bio, avatar, favourites, visit history, private notes, achievements and suggestions. Nothing is kept in the database. The only thing left is the emails the person who runs the project already received with the suggestions you sent; if you want those deleted too, ask through the contact details above. If you cannot log in, get in touch and we will delete the account for you.",
        fr: "Toutes les données du compte sont supprimées : nom d'utilisateur, e-mail, mot de passe chiffré, biographie, avatar, favoris, historique des visites, notes privées, succès et suggestions. Rien n'est conservé dans la base de données. Il ne reste que les e-mails déjà reçus par le responsable du projet avec les suggestions que vous avez envoyées ; si vous voulez qu'ils soient aussi supprimés, demandez-le par les moyens indiqués plus haut. Si vous ne pouvez pas vous connecter, écrivez-nous et nous supprimerons le compte pour vous.",
        it: "Vengono eliminati tutti i dati dell'account: nome utente, email, password cifrata, biografia, avatar, preferiti, cronologia delle visite, note private, traguardi e suggerimenti. Nel database non resta nulla. Restano solo le email già ricevute da chi gestisce il progetto con i suggerimenti che hai inviato; se vuoi che vengano eliminate anche queste, chiedilo tramite i contatti indicati sopra. Se non riesci ad accedere, scrivici e lo elimineremo noi.",
      }],
    },
  ],
};
