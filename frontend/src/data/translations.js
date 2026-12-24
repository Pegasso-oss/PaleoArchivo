// src/data/translations.js
// Cubre: header, landing, eras (paleozoico/mesozoico/cenozoico/paleogeno),
//        periodos (era pages), dinoCard, dinoDetail, favorites, profile,
//        login, register, toast, common
//
// NOTA: dietLabels ya NO se define aquí. Las traducciones de dietas viven en
// dietConfig.js → DIET_CONFIG[dieta].labels. El hook useTranslation genera
// dietLabels dinámicamente a partir de ese archivo.

//
// Cada idioma vive en data/translations/<idioma>.js. La web carga solo el activo (data/i18n.js);
// este archivo los reúne para los scripts (validate:i18n) que comparan los cuatro.
import es from "./translations/es.js";
import en from "./translations/en.js";
import fr from "./translations/fr.js";
import it from "./translations/it.js";

export const translations = { es, en, fr, it };
