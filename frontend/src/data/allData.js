// src/data/allData.js
import { dinosaurios as ediacarico }    from './ediacarico.js';
import { dinosaurios as cambrico }    from './cambrico.js';
import { dinosaurios as ordovicico }  from './ordovicico.js';
import { dinosaurios as silurico }    from './silurico.js';
import { dinosaurios as devonico }    from './devonico.js';
import { dinosaurios as carbonifero } from './carbonifero.js';
import { dinosaurios as permico }     from './permico.js';
import { dinosaurios as triasico }    from './triasico.js';
import { dinosaurios as jurasico }    from './jurasico.js';
import { dinosaurios as cretacico }   from './cretacico.js';
import { dinosaurios as paleoceno }   from './paleoceno.js';
import { dinosaurios as eoceno }      from './eoceno.js';
import { dinosaurios as oligoceno }   from './oligoceno.js';
import { dinosaurios as mioceno }     from './mioceno.js';
import { dinosaurios as plioceno }    from './plioceno.js';
import { dinosaurios as pleistoceno } from './pleistoceno.js';
import { dinosaurios as holoceno }    from './holoceno.js';

// Archivo de período de cada ficha: los artículos (data/articles) se cargan por período.
const PERIODS = {
  ediacarico, cambrico, ordovicico, silurico, devonico, carbonifero, permico, triasico, jurasico,
  cretacico, paleoceno, eoceno, oligoceno, mioceno, plioceno, pleistoceno, holoceno,
};

export const allAnimals = Object.entries(PERIODS)
  .flatMap(([periodoArchivo, list]) => list.map((animal) => ({ ...animal, periodoArchivo })));

export const totalRegistros = allAnimals.length;
