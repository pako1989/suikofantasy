// Il mondo dopo, capitolo 3: chi si unisce al gruppo, nemici e scontri. ATTENZIONE: contiene la trama del seguito.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  arenZ: { name: 'Il terzo Aren', full: 'Aren Solvane, il terzo', role: 'Campanaro', st: { pv: [112, 14.8], pe: [66, 6.4], atk: [20, 2.8], dif: [13, 2], mag: [22, 2.9], res: [16, 2.2], vel: [13, .7] }, mov: 4, rng: 2, sk: [['strappoUd', 1], ['dietroUd', 1], ['ancoraUd', 1], ['quattroUd', 1]], ris: 'dirittoUd', bio: 'Ha tirato la corda, e poi l\'ha tirata ancora. Sa contare molto bene. Era tutto quello che gli restava da fare.' },
});
COMBOS.push(
  { id: 'treUd', pair: ['aren', 'arenZ'], name: 'Uno, Due, Tre', pow: 3.7, area: 0, el: 'tempo', delay: 30, d: 'Lo stesso passo di valzer, da due mondi diversi. Il tre lo mette il nemico, cadendo.' },
  { id: 'bendaUd', pair: ['nives', 'arenZ'], name: 'Nodo da Bambini', healPct: .5, buff: 'scudo', target: 'allies', d: 'Lui tiene il capo della benda, lei tira. Un nodo fatto male, che regge benissimo. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  strappoUd: { name: 'Strappo di Corda', kind: 'tec', ps: 18, pow: 1.6, range: 3, delay: 12, fx: 'slash', d: 'Il gesto di chi ha tirato una fune per anni. Fa perdere tempo al bersaglio.' },
  dietroUd: { name: 'Un Giro Indietro', kind: 'arte', pe: 16, heal: 2.2, range: 5, target: 'ally', cast: 5, fx: 'heal', d: 'Un compagno torna com\'era un momento fa. Un momento solo: ha smesso di esagerare. Cura un compagno.' },
  ancoraUd: { name: 'Ancora una Volta', kind: 'arte', pe: 22, pow: 1.85, range: 6, area: 1, slow: 1, el: 'tempo', cast: 9, fx: 'bolt', d: 'Il colpo di prima, di nuovo, nello stesso punto. Colpisce e rallenta un\'area.' },
  quattroUd: { name: 'Al Quattro', kind: 'tec', ps: 24, pow: 1.9, range: 2, dash: 1, fx: 'smash', d: 'Conta fino a quattro e parte al tre. Nessuno se lo aspetta, nemmeno lui.' },
  dirittoUd: { name: 'La Campana Dritta', kind: 'ris', target: 'foes', pow: 2.7, el: 'tempo', delay: 24, fx: 'bolt', d: 'Un rintocco solo, in avanti. Colpisce tutti i nemici e li fa aspettare.' },
  // nemici
  menoUd: { name: 'Meno Uno', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'slash' }, riportoUd: { name: 'Riporto', kind: 'arte', pe: 0, pow: 1.35, range: 5, cast: 7, el: 'tempo', fx: 'bolt' },
  sottraeUd: { name: 'Sottrazione', kind: 'arte', pe: 0, pow: 1.55, range: 8, area: 1, cast: 12, warn: 1, el: 'tempo', fx: 'bolt' }, pallinaUd: { name: 'Riga di Palline', kind: 'tec', ps: 0, pow: 1.65, range: 5, delay: 12, fx: 'shot' },
  totaleUd: { name: 'Totale', kind: 'arte', pe: 0, pow: 1.95, range: 9, area: 2, cast: 18, warn: 1, el: 'tempo', delay: 8, fx: 'smash' },
});
Object.assign(ITEMS, { gessettoUd: { name: 'Gessetto Consumato', slot: 'acc', mod: { mag: 14, res: 10, pv: 90 }, price: 0, d: 'Magia +14, Resistenza +10, PV +90. Ne resta un dito. Qualcuno ci ha contato qualcosa, per molto tempo.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  cifraUd: E({ name: 'Cifra', spr: 'cifraUd', lv: 22, pv: 470, atk: 98, dif: 44, mag: 92, res: 42, vel: 17, xp: 270, gold: 0, sk: [['riportoUd', .3], ['menoUd', .3]], weak: 'fuoco', drop: ['pozione3', .4] }),
  zeroUd: E({ name: 'Zero', spr: 'zeroUd', lv: 22, pv: 640, atk: 108, dif: 60, mag: 54, res: 38, vel: 13, mov: 3, xp: 300, gold: 0, sk: [['menoUd', .45]], weak: 'vento', drop: ['tisana3', .35] }),
  numeroUd: E({ name: 'Il Numero', spr: 'numeroUd', big: 1, boss: 1, gd: 9, lv: 25, pv: 6600, atk: 136, dif: 60, mag: 128, res: 62, vel: 25, rng: 3, xp: 2100, gold: 0, sk: [['sottraeUd', .3], ['pallinaUd', .3]], weak: 'vento', nota: 'Non ce l\'ha con nessuno. È solo che i conti devono tornare.' }),
});
Object.assign(FIGHTS, {
  doraUd: { arena: 'lettoUd', lieve: .85, foes: [['cifraUd', 6, 1], ['cifraUd', 6, 5], ['zeroUd', 7, 3]], noflee: 1, music: 'battaglia', meta: { k: 'proteggi', titolo: 'Proteggi Dora', chi: 'doraX', nome: 'Dora', x: 0, y: 1, pv: .8, perso: 'Le Cifre hanno messo Dora in colonna. Lei si è rimessa in disordine da sola.', spiega: 'Le Cifre vogliono togliere Dora dal conto, e <b>non deve cadere</b>. Chi si difende accanto a lei la ripara. Le cure funzionano anche su di lei.' } },
  giaccaUd: { arena: 'lettoUd', lieve: .9, foes: [['zeroUd', 5, 2], ['zeroUd', 5, 4], ['cifraUd', 6, 3, { name: 'Cifra con la giacca', scappa: 1, sk: [], mov: 2 }]], noflee: 1, music: 'lama', meta: { k: 'ferma', titolo: 'Riprendi la giacca', turni: 13, perso: 'La Cifra è entrata nel muro d\'acqua con la giacca. Loredana l\'ha ripescata con un gancio, e ha detto una parola da fiume.', spiega: 'Una Cifra ha <b>preso una prova</b> e vuole portarla nell\'acqua. Conta solo lei: va fermata prima che finiscano i vostri turni.' } },
  cifreUd: { arena: 'lettoUd', lieve: .85, foes: [['cifraUd', 6, 2], ['cifraUd', 7, 4]] },
  numeroUd: { arena: 'numeroUd', clemente: .85, foes: [['numeroUd', 6, 3], ['zeroUd', 4, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['aren', 'Fa sempre la stessa mossa. Toglie quello in fondo.'], ['arenZ', 'Allora non stiamo in fila.'], ['arenX2', 'In fila non ci siamo mai stati.']], foes: [['cifraUd', 4, 0]] },
    { at: .33, sfx: 'quake', dice: [['nives', 'Sta tirando le somme!'], ['arenZ', 'Conta da milleduecento anni e non ha mai chiesto un nome.'], ['arenZ', 'Lo so com\'è. Dopo un po\' non senti più niente.']], sk: [['totaleUd', .3], ['sottraeUd', .25], ['pallinaUd', .25]] }] },
});
