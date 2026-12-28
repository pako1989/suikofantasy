// Manca qualcosa: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  foscoFs: { ...CHARS.fosco, name: 'Fosco', full: 'Fosco', role: 'Cuoco', sk: [['trinciante', 1], ['brodo', 1], ['spezie', 1], ['disosso', 9]], ris: 'servitoFs', bio: 'Alla fine del pranzo la gente si alza. Lui ogni volta ci rimane bene.' },
  quagliaFs: { name: 'Quaglia', full: 'Perpetua Quaglia', role: 'Notaia', st: { pv: [120, 15], pe: [54, 5], atk: [23, 3], dif: [15, 2], mag: [19, 2.6], res: [16, 2.1], vel: [13, .75] }, mov: 4, rng: 1, sk: [['codiceFs', 1], ['timbraFs', 1], ['commaFs', 1]], ris: 'servitoFs', bio: 'Le parole le legge, non le giudica. Il codice pesa quattro chili.' },
});
COMBOS.push({ id: 'contoFs', pair: ['foscoFs', 'quagliaFs'], name: 'Letto, Servito e Sottoscritto', pow: 3, area: 1, delay: 18, d: 'Lui serve, lei certifica. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  servitoFs: { name: 'Un Pizzico a Tutti', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'Per chi non si sa. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  codiceFs: { name: 'Codice Rilegato', kind: 'tec', ps: 12, pow: 1.7, range: 3, delay: 8, fx: 'smash', d: 'Quattro chili di leggi, lanciati bene. Fa perdere tempo.' },
  timbraFs: { name: 'Visto e Approvato', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.5, buff: 'scudo', cast: 3, el: 'luce', fx: 'heal', d: 'Cura una persona e la protegge, con timbro.' },
  commaFs: { name: 'Comma Terzo', kind: 'arte', pe: 16, pow: 1.9, range: 4, area: 1, slow: 1, cast: 5, el: 'luce', fx: 'wind', d: 'Lo legge tutto, ad alta voce. Colpisce un\'area e rallenta.' },
  // nemici
  mestolataFs: { name: 'Mestolata', kind: 'tec', ps: 0, pow: 1.25, range: 1, delay: 8, fx: 'smash' }, pepeFs: { name: 'Troppo Pepe', kind: 'tec', ps: 0, pow: 1.1, range: 4, slow: 1, fx: 'shot' },
  tralcioFs: { name: 'Tralcio', kind: 'tec', ps: 0, pow: 1.3, range: 3, spinge: -2, fx: 'hit' }, morsoFs: { name: 'Fame Arretrata', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'smash' }, moscatoFs: { name: 'Mandorla e Foglia Bagnata', kind: 'arte', pe: 0, pow: 1.15, range: 6, area: 1, cast: 6, el: 'terra', dot: 1, fx: 'poison' }, vendemmiaFs: { name: 'Vendemmia Tardiva', kind: 'tec', ps: 0, pow: 1.75, range: 9, area: 1, cast: 10, warn: 1, fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  cuginoFs: E({ name: 'Cuoco del Cugino', look: 'cuginoFs', lv: 8, pv: 118, atk: 33, dif: 13, mag: 14, res: 10, vel: 12, xp: 80, sk: [['mestolataFs', .32]], weak: 'acqua', drop: ['pozione', .4], nota: 'La sua specialità è l\'acqua. Bollita. Troppo.' }),
  sguatteraFs: E({ name: 'Sguattera del Cugino', look: 'sguatteraFs', lv: 8, pv: 90, atk: 30, dif: 10, mag: 18, res: 11, vel: 16, rng: 3, xp: 80, sk: [['pepeFs', .35]], weak: 'luce', drop: ['tisana', .4], nota: 'Conserva tutti i biglietti dei clienti. Quello con «coraggio» è appeso.' }),
  viteFs: E({ name: 'La Vite Vecchia', spr: 'viteFs', big: 1, boss: 1, gd: 7, lv: 11, pv: 740, atk: 50, dif: 21, mag: 47, res: 19, vel: 13, rng: 2, xp: 400, sk: [['morsoFs', .24], ['tralcioFs', .18], ['moscatoFs', .18], ['vendemmiaFs', .2]], weak: 'fuoco', nota: 'Ha bevuto per più di un anno quello che era per un\'altra.' }),
});
Object.assign(FIGHTS, {
  cuginoFs: { arena: 'cortileFs', noflee: 1, foes: [['cuginoFs', 5, 2], ['sguatteraFs', 7, 3], ['cuginoFs', 5, 4]] },
  viteFs: { arena: 'cantinaFs', noflee: 1, lieve: 1.06, clemente: 1.18, music: 'boss', foes: [['viteFs', 6, 3]], fasi: [
    { at: .66, sfx: 'quake', dice: [['quagliaFs', 'Sta mettendo i grappoli! In cantina! È irregolare!'], ['foscoFs', 'Non li assaggi, notaia.']] },
    { at: .33, sfx: 'quake', dice: [['foscoFs', 'Lo so che hai fame. Lo so. Siamo in due ad averti cucinato male.']] }] },
});
