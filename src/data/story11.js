/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Spin-off: Il Retaggio dei Cento - Campagna tattica laterale nelle Antiche Rovine
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';

export async function spinoff(W) {
  addMember('aren', 4);
  addMember('nives', 4);
  addMember('brando', 4);
  healAll();
  
  // Entra direttamente nelle rovine antiche segrete per un'esperienza spin-off immediata e unica
  W.enter('rovine', 18, 28, 'up', true);
  return W.run(async C => {
    C.scene();
    C.music('rovine');
    await C.fade(0, 1400);
    
    await D(C, `| Spin-Off: Il Retaggio dei Cento\n| Oltre il confine delle mappe conosciute, nelle profondità delle Rovine Senza Nome.
aren n| Nessuna traccia di sentiero. Solo pietra antica e questo strano ronzio nell'aria.
nives f| Più che un ronzio, sembra che la pietra stia contando i nostri passi.
brando r| L'importante è che conti anche le uscite. Se ci perdiamo, io mi fermo a cucinare le radici.`);

    await D(C, `| Sulla parete di fronte, tre antichi piedistalli brillano di una luce fioca, mentre la porta principale è sigillata da meccanismi sconosciuti.
aren d| Il Retaggio dei Cento ci attende. Dobbiamo attivare i tre sigilli ed esplorare il santuario prima che la guarnigione imperiale si accorga della nostra presenza.`);

    C.obj('Esamina i piedistalli nelle rovine e apri il portale segreto');
    C.save();
  });
}
