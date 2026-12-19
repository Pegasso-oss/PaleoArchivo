// src/data/allData.js
import { dinosaurios as ediacarico }    from './ediacarico';
import { dinosaurios as cambrico }    from './cambrico';
import { dinosaurios as ordovicico }  from './ordovicico';
import { dinosaurios as silurico }    from './silurico';
import { dinosaurios as devonico }    from './devonico';
import { dinosaurios as carbonifero } from './carbonifero';
import { dinosaurios as permico }     from './permico';
import { dinosaurios as triasico }    from './triasico';
import { dinosaurios as jurasico }    from './jurasico';
import { dinosaurios as cretacico }   from './cretacico';
import { dinosaurios as paleoceno }   from './paleoceno';
import { dinosaurios as eoceno }      from './eoceno';
import { dinosaurios as oligoceno }   from './oligoceno';
import { dinosaurios as mioceno }     from './mioceno';
import { dinosaurios as plioceno }    from './plioceno';
import { dinosaurios as pleistoceno } from './pleistoceno';
import { dinosaurios as holoceno }    from './holoceno';

// Archivo de período de cada ficha: los artículos (data/articles) se cargan por período.
const PERIODS = {
  ediacarico, cambrico, ordovicico, silurico, devonico, carbonifero, permico, triasico, jurasico,
  cretacico, paleoceno, eoceno, oligoceno, mioceno, plioceno, pleistoceno, holoceno,
};

export const allAnimals = Object.entries(PERIODS)
  .flatMap(([periodoArchivo, list]) => list.map((animal) => ({ ...animal, periodoArchivo })));

export const totalRegistros = allAnimals.length;
