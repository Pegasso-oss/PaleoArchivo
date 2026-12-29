# Borrador: fichas de plantas fósiles (v0.13, «Paisajes y plantas»)

Candidatas para las unas 15 fichas de plantas que pide el roadmap. Las fichas se crean desde `/admin` (el catálogo vive en MongoDB y los archivos de datos se regeneran desde allí; ver [`datos.md`](datos.md#añadir-un-animal-nuevo)). El grupo `Plantae` ya existe en `taxonomy.js` y `groupThemes.js`.

Cada candidata lleva una fuente con DOI comprobado en Crossref. Es un punto de partida para escribir el artículo de seis secciones, no un texto terminado: tamaños, edades exactas y yacimientos hay que tomarlos de la fuente al redactar. Las marcadas con ⚠️ necesitan una fuente mejor antes de publicarse.

| # | Planta | Período | Qué es | Por qué entra | Fuente |
|---|---|---|---|---|---|
| 1 | *Cooksonia* | Silúrico | Planta vascular primitiva, tallo ramificado sin hojas | Una de las plantas vasculares más antiguas | Edwards y Feehan (1980), *Nature* 287 — [10.1038/287041a0](https://doi.org/10.1038/287041a0) |
| 2 | *Aglaophyton* | Devónico | Planta del sílex de Rhynie (Escocia) | Ecosistema terrestre del Devónico conservado al detalle | Edwards (1986), *Bot. J. Linn. Soc.* 93 — [10.1111/j.1095-8339.1986.tb01020.x](https://doi.org/10.1111/j.1095-8339.1986.tb01020.x) |
| 3 | *Eospermatopteris* / *Wattieza* | Devónico | Árbol parecido a un helecho arborescente | Los primeros bosques (Gilboa, Nueva York) | Stein et al. (2007), *Nature* 446 — [10.1038/nature05705](https://doi.org/10.1038/nature05705) |
| 4 | *Archaeopteris* | Devónico | Progimnosperma con raíces profundas | El primer árbol «moderno» | Stein et al. (2020), *Current Biology* 30 — [10.1016/j.cub.2019.11.067](https://doi.org/10.1016/j.cub.2019.11.067) |
| 5 | *Lepidodendron* | Carbonífero | Licopodio gigante («árbol escama») | Árbol emblemático de las selvas del carbón | DiMichele y Bateman (2020), *J. Syst. Evol.* 58 — [10.1111/jse.12662](https://doi.org/10.1111/jse.12662) |
| 6 | *Calamites* | Carbonífero | Cola de caballo arborescente | Pariente gigante de los equisetos actuales | Armstrong y Armstrong (2009), *New Phytologist* 184 — [10.1111/j.1469-8137.2009.02907.x](https://doi.org/10.1111/j.1469-8137.2009.02907.x) (compara su ventilación con la del equiseto gigante actual) |
| 7 | *Medullosa* | Carbonífero–Pérmico | Helecho con semilla | Planta con semillas antes que las coníferas | Luthardt et al. (2022), *PeerJ* — [10.7717/peerj.13051](https://doi.org/10.7717/peerj.13051) |
| 8 | *Glossopteris* | Pérmico | Árbol de hojas en lengua | Dominaba Gondwana; clave en la deriva continental | McLoughlin et al. (2021), *The Palaeobotanist* 70 — [10.54991/jop.2021.11](https://doi.org/10.54991/jop.2021.11) |
| 9 | *Pleuromeia* | Triásico | Licopodio pequeño | Pionera tras la extinción del Pérmico | Looy et al. (1999), *PNAS* 96 — [10.1073/pnas.96.24.13857](https://doi.org/10.1073/pnas.96.24.13857) |
| 10 | *Dicroidium* | Triásico | Helecho con semilla de Gondwana | Flora típica del Triásico del sur | ⚠️ Solo se encontró un preprint (Srivastava 2010, *Nature Precedings*); buscar un artículo revisado |
| 11 | *Williamsonia* | Jurásico | Bennettital con estructuras parecidas a flores | Las «falsas flores» del Mesozoico | Sharma (1976), *Geobios* 9 — [10.1016/S0016-6995(76)80005-8](https://doi.org/10.1016/S0016-6995(76)80005-8) |
| 12 | *Araucaria mirabilis* | Jurásico | Conífera del bosque petrificado de Cerro Cuadrado (Argentina) | Piñas petrificadas en tres dimensiones | ⚠️ Buscar una fuente sobre la especie (lo encontrado trata de hongos en sus piñas) |
| 13 | *Archaefructus* | Cretácico | Planta con flor acuática sin pétalos | De las plantas con flor más antiguas | Sun et al. (2002), *Science* 296 — [10.1126/science.1069439](https://doi.org/10.1126/science.1069439) |
| 14 | *Montsechia* | Cretácico | Planta con flor acuática del Montsec (Lleida) | Una de las plantas con flor más antiguas, y española | Gomez et al. (2015), *PNAS* 112 — [10.1073/pnas.1509241112](https://doi.org/10.1073/pnas.1509241112) |
| 15 | *Azolla* | Eoceno | Helecho de agua dulce | Cubrió el océano Ártico durante unos 800 000 años | Brinkhuis et al. (2006), *Nature* 441 — [10.1038/nature04692](https://doi.org/10.1038/nature04692) |
| 16 | *Metasequoia* | Paleógeno | Secuoya del alba | Bosques fósiles en el Ártico canadiense; sigue viva | Francis (1991), Geological Survey of Canada — [10.4095/131946](https://doi.org/10.4095/131946) |

Con las 16 se cubren del Silúrico al Paleógeno; si son 15, la que antes se puede quitar es *Dicroidium* o *Araucaria mirabilis*, que aún no tienen fuente.

Cuando estén en el catálogo, el apartado «Paisaje» de cada período (`data/landscapes.js`) puede enlazar a ellas.
