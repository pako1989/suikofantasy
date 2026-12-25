/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Spin-off: Il Retaggio dei Cento - Campagna originale nell'Abisso dei Ricordi
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';

export async function spinoff(W) {
  addMember('aren', 5);
  addMember('nives', 5);
  addMember('zaira', 5);
  healAll();
  
  // Entra nella mappa originale ed esclusiva dello spin-off: l'Abisso dei Ricordi
  W.enter('abisso', 18, 18, 'up', true);
  return W.run(async C => {
    C.scene();
    C.music('boss');
    await C.fade(0, 1400);
    
    await D(C, `| Spin-Off Originale: Il Retaggio dei Cento\n| Abisso dei Ricordi - Un piano dimensionale sospeso fuori dal tempo e dallo spazio.
aren s| Dove siamo finiti? Questa non è la miniera e non è Ponteluce.
zaira f| Una sala di cristallo fluttuante. Guarda laggiù: le pareti riflettono ricordi che non abbiamo ancora vissuto.
nives n| O forse ricordi di qualcun altro che ha cercato questo posto prima di noi. Tenete le armi pronte.`);

    await D(C, `| Al centro della sala, un antico braciere si accende di una fiamma bluastra, rivelando una via d'uscita sigillata da antichi enigmi tattici.
aren d| Il Retaggio dei Cento ci ha scelti. Dobbiamo superare le prove dell'abisso e scoprire cosa custodisce il cuore di questo tempio dimenticato.`);

    C.obj('Esamina il braciere e supera le prove nell\'Abisso dei Ricordi');
    C.save();
  });
}
