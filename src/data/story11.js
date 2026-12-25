/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Spin-off: Il Retaggio dei Cento - Campagna tattica laterale
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';

export async function spinoff(C) {
  C.goto('forte', 12, 20, 'down');
  C.scene();
  C.music('forte');
  
  // Aggiungi compagni e equipaggiamento iniziale
  addMember('aren', 3);
  addMember('nives', 3);
  addMember('brando', 3);
  
  await C.fade(0, 1200);
  
  await D(C, `| Forte Falco, prime ore dell'alba. Il vento porta odore di neve e di ferro vecchio.
aren n| Nives, Brando. Siete sicuri che la capitana abbia detto proprio oggi?
nives f| Ha detto "se non partite adesso, vi mando Holt a svegliarvi con la tromba".
brando r| Ho scelto la tromba. Fino a cinque minuti fa. Adesso voto per il bosco.`);

  await D(C, `| Davanti a loro c'è il sentiero che scende verso le antiche rovine dimenticate dalla Compagnia.
aren d| Il Retaggio dei Cento. Dicono che laggiù nessuno sia mai tornato a mani vuote. O a mani intere.
nives n| Cominciamo bene. Muoviamoci, prima che il sergente ci ripensi.`);

  C.obj('Raggiungi le rovine nascoste oltre il Forte Falco');
  C.save();
}
