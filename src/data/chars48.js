// A primavera: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  oresteDb: { ...CHARS.oreste, name: 'Oreste', full: 'Ser Oreste di Valdombra', sk: [['carica4', 1], ['scudiero', 1], ['prego48Db', 1], ['colleferro', 9]], bio: 'Un anno fa si è seduto. Si sta ancora abituando.' },
  cavallaDb: { name: 'Primavera', full: 'Primavera', role: 'Debito restituito', st: { pv: [178, 20], pe: [40, 4], atk: [28, 3.5], dif: [17, 2.2], mag: [10, 1], res: [15, 2], vel: [16, .8] }, mov: 5, rng: 1, sk: [['zoccoloDb', 1], ['sedutaDb', 1], ['sbuffoDb', 1]], ris: 'biadaDb', bio: 'È grigia, tonda, puntuale. Dove va, ci va perché vuole.' },
});
COMBOS.push({ id: 'conCavalloDb', pair: ['oresteDb', 'cavallaDb'], name: 'Alla Carica! (Con Cavallo)', pow: 3, area: 1, delay: 18, d: 'Quarant\'anni che la faceva a piedi. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  prego48Db: { name: 'In Guardia, Prego', kind: 'tec', ps: 14, pow: 1.5, range: 1, delay: 14, fx: 'slash', d: 'Avvisa, poi chiede permesso. Funziona perché nessuno se l\'aspetta. Fa perdere tempo.' },
  zoccoloDb: { name: 'Opinione', kind: 'tec', ps: 14, pow: 1.9, range: 1, spinge: 2, fx: 'smash', d: 'Con le gambe di dietro. Spinge via di due caselle.' },
  sedutaDb: { name: 'Si Siede', kind: 'tec', ps: 18, pow: 1.6, range: 1, slow: 1, fx: 'quake', d: 'Addosso a qualcuno. Rallenta, e di solito fa cambiare idea.' },
  sbuffoDb: { name: 'Fiato Caldo', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.5, ridai: 1, cast: 3, el: 'terra', fx: 'heal', d: 'Sulla nuca. Cura una persona e le fa tornare in mente quello che ha dimenticato.' },
  biadaDb: { name: 'Biada per Tutti', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'Mele, più che altro. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  // nemici
  corda48Db: { name: 'Lazo', kind: 'tec', ps: 0, pow: 1.1, range: 4, spinge: -2, fx: 'hit' }, salute48Db: { name: 'Paghiamo con la Salute', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 6, fx: 'smash' },
  artiglioDb: { name: 'Artiglio di Elmi', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'slash' }, chiDb: { name: 'Chi?', kind: 'arte', pe: 0, pow: 1.05, range: 6, cast: 5, el: 'tempo', ruba: 1, fx: 'time' }, piumeDb: { name: 'Pioggia di Punte', kind: 'tec', ps: 0, pow: 1.2, range: 6, area: 1, fx: 'shot' }, nessunoDb: { name: 'Nessuno', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 1, cast: 10, warn: 1, el: 'tempo', fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  ladroDb: E({ name: 'Mercante di Cavalli', look: 'ladroDb', lv: 8, pv: 104, atk: 32, dif: 12, mag: 12, res: 10, vel: 13, xp: 80, sk: [['corda48Db', .3], ['salute48Db', .3]], weak: 'terra', drop: ['pozione', .4], nota: 'Compra a niente e vende a tutti. I cavalli lo riconoscono dal passo.' }),
  gufoDb: E({ name: 'Il Gufo di Colle Ferro', spr: 'gufoDb', big: 1, boss: 1, fly: 1, gd: 7, lv: 11, pv: 760, atk: 50, dif: 20, mag: 47, res: 20, vel: 14, rng: 1, xp: 400, sk: [['artiglioDb', .24], ['chiDb', .18], ['piumeDb', .18], ['nessunoDb', .2]], weak: 'luce', nota: 'Una domanda a cui per quarant\'anni hanno risposto «nessuno».' }),
});
Object.assign(FIGHTS, {
  ladriDb: { arena: 'stradaDb', noflee: 1, foes: [['ladroDb', 5, 2], ['ladroDb', 7, 3], ['ladroDb', 5, 4]] },
  gufoDb: { arena: 'colleDb', noflee: 1, lieve: 1.15, clemente: 1.1, music: 'boss', foes: [['gufoDb', 6, 5]], fasi: [
    { at: .66, sfx: 'wind', dice: [['gufoDb', '«Chi? CHI?»'], ['oresteDb', 'Un momento! Alla mia età si risponde con calma!']] },
    { at: .33, sfx: 'wind', dice: [['cavallaDb', '*Sbuffa.*'], ['oresteDb', 'Appunto. Lo dica anche lei: è una bella domanda. È la risposta che era sbagliata.']] }] },
});
