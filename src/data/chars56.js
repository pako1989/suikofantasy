// Cose spaiate, capitolo 5: Teo da solo, combinazione, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  teoPa: { name: 'Teo', full: 'Teo Quill', role: 'Inventore', st: { pv: [118, 14], pe: [66, 6.4], atk: [23, 3.1], dif: [15, 2], mag: [20, 2.6], res: [15, 2], vel: [15, 1] }, mov: 4, rng: 1, sk: [['bullonePa', 1], ['magnetoPa', 1], ['zeppaPa', 1]], ris: 'tuttofarePa', bio: 'Cerca un cacciavite che ha in mano. Dice «non che ti importi» quando gli importa moltissimo.' },
});
COMBOS.push({ id: 'coperchioPa', solo: 'spai5', pair: ['teoPa', 'brando'], name: 'Pentola a Pressione', pow: 3, area: 1, el: 'fuoco', delay: 10, d: 'Brando porta la pentola, Teo stringe il coperchio un po\' troppo. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  bullonePa: { name: 'Finto Otto', kind: 'tec', ps: 14, pow: 1.7, range: 3, delay: 6, fx: 'shot', d: 'Un bullone tirato bene. Sembra un otto, ed è un nove. Fa perdere tempo.' },
  magnetoPa: { name: 'Calamita', kind: 'arte', pe: 14, pow: 1.5, range: 5, area: 1, spinge: -1, cast: 3, el: 'terra', fx: 'bolt', d: 'Attira tutto quello che ha una fibbia. Colpisce un\'area e tira i nemici di una casella.' },
  zeppaPa: { name: 'Zeppa', kind: 'tec', ps: 20, target: 'self', area: 2, buff: 'scudo', fx: 'buff', d: 'Sotto una cosa storta ci vuole una zeppa. Protegge chi è vicino.' },
  tuttofarePa: { name: 'Rimetto Insieme Tutto', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Con un cacciavite, del fil di ferro e molta ostinazione. Cura tutti, li protegge e rialza chi è a terra.' },
  // nemici
  elasticoPa: { name: 'Elastico Molle', kind: 'tec', ps: 0, pow: 1.35, range: 2, fx: 'slash' }, nodoPa: { name: 'Nodo nel Buio', kind: 'tec', ps: 0, pow: 1.1, range: 3, delay: 8, fx: 'shot' },
  cassettonePa: { name: 'Cassetto Rovesciato', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 7, warn: 1, el: 'terra', fx: 'quake' }, preselloPa: { name: 'Anche Questo È Mio', kind: 'arte', pe: 0, pow: 1.05, range: 7, ruba: 1, el: 'vento', fx: 'wind' }, abbraccioPa: { name: 'Vieni Anche Tu', kind: 'arte', pe: 0, pow: 1.2, range: 8, spinge: -2, delay: 6, el: 'terra', fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  calzinoPa: E({ name: 'Calzino Spaiato', spr: 'calzinoPa', lv: 27, pv: 420, atk: 146, dif: 42, mag: 108, res: 42, vel: 27, xp: 320, sk: [['elasticoPa', .3], ['nodoPa', .25]], weak: 'acqua', drop: ['tisana3', .4], nota: 'L\'altro è rimasto nella tinozza, nel 1187. Non si è mai rassegnato.' }),
  mucchioPa: E({ name: 'Il Mucchio', spr: 'mucchioPa', big: 1, boss: 1, gd: 20, lv: 29, pv: 4600, atk: 127, dif: 60, mag: 115, res: 58, vel: 25, mov: 3, rng: 2, xp: 3400, sk: [['cassettonePa', .26], ['preselloPa', .18], ['abbraccioPa', .2]], weak: 'terra', nota: 'Tutto quello che è rimasto uno solo. Si è tenuto per mano strada facendo.' }),
});
Object.assign(FIGHTS, {
  calziniPa: { arena: 'locPa', noflee: 1, clemente: .9, foes: [['calzinoPa', 6, 1], ['calzinoPa', 7, 2], ['calzinoPa', 6, 3], ['calzinoPa', 7, 4]] },
  mucchioPa: { arena: 'locPa', noflee: 1, music: 'boss', clemente: .84, foes: [['mucchioPa', 6, 3], ['calzinoPa', 5, 1], ['calzinoPa', 5, 4]], fasi: [
    { at: .66, sfx: 'smash', dice: [['brando', 'Quella è la mia *anta!* La cerco da tre anni!'], ['zaira', 'Non è arrabbiato. Si è perso. È diverso, tesoro.']] },
    { at: .33, sfx: 'quake', dice: [['teoPa', 'Ho capito! Non colpitelo in mezzo: svitatelo! È tenuto insieme dalla paura di cadere!'], ['vera', 'Come tutti. Procediamo.']], sk: [['cassettonePa', .3], ['preselloPa', .2], ['abbraccioPa', .22]] }] },
});
