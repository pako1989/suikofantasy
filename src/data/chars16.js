// Il mostro di Nives: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  nivesG: { ...CHARS.nives, role: 'Aiutante in infermeria', st: { pv: [118, 14], pe: [84, 8], atk: [22, 3], dif: [12, 1.7], mag: [21, 2.8], res: [17, 2.2], vel: [13, .7] }, sk: [['cura', 1], ['dardo', 1], ['fascia', 4], ['curae', 6]], ris: 'polsoY', bio: 'Sedici anni, diciannove giorni di infermeria e un grembiule troppo lungo. Doveva solo consegnare delle bende.' },
  ivo: { name: 'Ivo', full: 'Ivo Brandelli', role: 'Cacciatore di mostri', st: { pv: [140, 17], pe: [52, 5], atk: [27, 3.5], dif: [15, 2.1], mag: [12, 1.6], res: [12, 1.7], vel: [13, .8] }, mov: 4, rng: 2, sk: [['ventiseiY', 1], ['posaY', 1], ['tuttiY', 5]], ris: 'primomostro', bio: 'Ventisei mostri abbattuti. Lo dice lui. Lo dice spesso.' },
  cencia: { name: 'Cencia', full: 'Crescenza Corvi', role: 'Capraia', st: { pv: [112, 13], pe: [70, 7], atk: [21, 2.8], dif: [12, 1.6], mag: [21, 2.8], res: [15, 2], vel: [17, 1] }, mov: 5, rng: 1, sk: [['biancaY', 1], ['fischioY', 1], ['sassoY', 5]], ris: 'greggeY', bio: 'Dodici anni, undici capre e un amico molto grande di cui non dovrebbe parlare.' },
});
COMBOS.push(
  { id: 'lanciaY', pair: ['nivesG', 'ivo'], name: 'Prima Fila', pow: 2.7, area: 0, healPair: .25, d: 'Lui si mette davanti, anche se trema. Lei mira da sopra la sua spalla e poi lo rattoppa.' },
  { id: 'capreY', pair: ['nivesG', 'cencia'], name: 'Latte e Riposo', heal: .45, all: 1, d: 'La cura più noiosa del mondo. Funziona su tutti.' },
  { id: 'branY', pair: ['ivo', 'cencia'], name: 'Attenti alla Bianca', pow: 2.7, area: 1, delay: 18, d: 'Lui grida. Lei fischia. La capra non ascolta nessuno dei due.' });
Object.assign(SKILLS, {
  fascia: { name: 'Bende per Undici', kind: 'arte', pe: 14, range: 5, area: 1, target: 'ally', buff: 'scudo', cast: 6, fx: 'buff', d: 'Ne aveva una cassa intera. Aumenta la difesa in un\'area.' },
  polsoY: { name: 'Indice e Medio', kind: 'ris', target: 'allies', healPct: .6, revive: 1, buff: 'scudo', fx: 'heal', d: 'Trova il battito di tutti e lo rimette al passo. Cura e rialza chi è a terra.' },
  ventiseiY: { name: 'Il Ventisettesimo', kind: 'tec', ps: 20, pow: 1.55, range: 2, fx: 'slash', d: 'Un affondo da manuale. Il manuale lo ha letto davvero.' },
  posaY: { name: 'Posa Eroica', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Provata allo specchio. I nemici se la prendono con lui.' },
  tuttiY: { name: 'Mulinello Tremante', kind: 'tec', ps: 35, pow: 1.7, range: 2, area: 1, fx: 'smash', d: 'Se la lancia trema, tanto vale approfittarne. Colpisce un\'area.' },
  primomostro: { name: 'Zero Mostri', kind: 'ris', pow: 3.7, range: 3, area: 1, el: 'fuoco', delay: 25, fx: 'slash', d: 'Il colpo di uno che non ha più niente da inventare.' },
  biancaY: { name: 'La Bianca', kind: 'tec', ps: 20, pow: 1.5, range: 3, delay: 12, fx: 'smash', d: 'Una capra attraversa il campo. Il nemico perde tempo a capire.' },
  fischioY: { name: 'Fischio', kind: 'arte', pe: 10, target: 'ally', range: 4, area: 1, buff: 'furia', fx: 'buff', d: 'Due dita in bocca. Aumenta l\'attacco in un\'area.' },
  sassoY: { name: 'Frana Piccola', kind: 'arte', pe: 16, pow: 1.65, range: 4, area: 1, el: 'terra', slow: 1, cast: 6, fx: 'smash', d: 'In montagna basta spostare il sasso giusto. Rallenta.' },
  greggeY: { name: 'Tutte e Undici', kind: 'ris', target: 'foes', pow: 2.5, el: 'terra', delay: 18, fx: 'smash', d: 'Arrivano tutte insieme e non si fermano per nessuno. Colpisce tutti i nemici.' },
  // nemici
  morsoY: { name: 'Morso', kind: 'tec', ps: 0, pow: 1.3, range: 1, fx: 'slash' }, rovoY: { name: 'Spore', kind: 'arte', pe: 0, pow: 1.3, range: 4, cast: 7, el: 'terra', fx: 'poison' },
  cornaY: { name: 'Corna alla Cieca', kind: 'tec', ps: 0, pow: 1.5, range: 4, dash: 1, fx: 'smash' }, urloY: { name: 'Il Grido della Valle', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 2, cast: 18, warn: 1, el: 'terra', delay: 10, fx: 'smash' },
  laccioY: { name: 'Laccio', kind: 'tec', ps: 0, pow: 1.25, range: 3, slow: 1, fx: 'shot' }, scureY: { name: 'Scure da Pelli', kind: 'tec', ps: 0, pow: 1.6, range: 1, delay: 10, fx: 'slash' }, reteY: { name: 'Rete Chiodata', kind: 'arte', pe: 0, pow: 1.55, range: 8, area: 1, cast: 14, warn: 1, fx: 'smash' },
});
Object.assign(ITEMS, {
  grembiuleY: { name: 'Grembiule Troppo Lungo', slot: 'acc', mod: { pv: 30, res: 3 }, price: 0, d: 'PV massimi +30, Resistenza +3. Ci si inciampa, ma con dignità.' },
  campanaY: { name: 'Campanaccio', slot: 'acc', mod: { atk: 4, vel: 2 }, price: 0, d: 'Attacco +4, Velocità +2. Della bianca. Se lo era tolto da sola.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  lupoY: E({ name: 'Lupo di Valcupa', spr: 'lupo', lv: 3, pv: 82, atk: 21, dif: 10, mag: 8, res: 9, vel: 14, mov: 5, xp: 34, gold: 4, sk: [['morsoY', .3]], weak: 'fuoco', drop: ['pozione', .45], branco: 'lupi' }),
  fungoY: E({ name: 'Fungo Grigio', spr: 'fungo', lv: 4, pv: 98, atk: 21, dif: 13, mag: 21, res: 12, vel: 8, mov: 3, xp: 38, gold: 6, sk: [['rovoY', .4]], weak: 'fuoco', drop: ['tisana', .3], nota: 'Cresce dove l\'acqua non è buona.' }),
  cerY: E({ name: 'Il Mostro di Valcupa', spr: 'cervoY', boss: 1, lv: 6, pv: 740, atk: 33, dif: 17, mag: 21, res: 14, vel: 11, xp: 170, gold: 0, sk: [['cornaY', .32], ['urloY', .28]], weak: 'acqua', nota: 'Non è arrabbiato. Ha male.' }),
  lupaY: E({ name: 'Lupaio', look: 'lupaioY', lv: 5, pv: 118, atk: 27, dif: 14, mag: 9, res: 11, vel: 12, rng: 2, xp: 54, gold: 14, sk: [['laccioY', .35]], weak: 'terra', drop: ['pozione', .4] }),
  rocY: E({ name: 'Rocco Tagliamacchie', look: 'roccoY', boss: 1, lv: 8, pv: 1060, atk: 39, dif: 20, mag: 22, res: 16, vel: 12, xp: 260, gold: 0, sk: [['scureY', .34], ['reteY', .28]], weak: 'acqua', nota: 'Vende pelli. Non chiede mai di chi erano.' }),
});
Object.assign(FIGHTS, {
  lupiY: { arena: 'valleY', lieve: .85, foes: [['lupoY', 6, 1], ['lupoY', 7, 3], ['lupoY', 6, 5]], noflee: 1, meta: { k: 'resisti', titolo: 'Tieni la strada', turni: 11, almeno: 3, arrivi: [['lupoY', 8, 1], ['lupoY', 8, 4]], spiega: 'Il cervo ha bisogno di tempo per tornare nel bosco. Non serve battere tutti i lupi: ne arrivano altri. Basta che <b>qualcuno resti in piedi</b> fino alla fine del conto.' } },
  bosY1: { arena: 'boscoY', foes: [['lupoY', 6, 2], ['fungoY', 7, 4]] }, bosY2: { arena: 'boscoY', foes: [['fungoY', 6, 2], ['fungoY', 7, 4]] },
  cervoY: { arena: 'tanaY', lieve: 1.3, clemente: 1.38, foes: [['cerY', 6, 3]], music: 'boss', noflee: 1, fasi: [{ at: .55, sfx: 'quake', dice: [['cencia', 'Bartolomeo! Sono IO!'], ['nivesG', 'Rallenta. Guardate, rallenta. Ancora un poco.']] }] },
  roccoY: { arena: 'valleY', foes: [['rocY', 6, 3], ['lupaY', 7, 1], ['lupaY', 7, 5]], music: 'duello', noflee: 1, fasi: [
    { at: .6, sfx: 'smash', dice: [['roccoY', 'Per un cervo! Tutto questo per un CERVO!'], ['ivo', 'E per una fontana. È un discorso più lungo.']], buff: 'furia' },
    { at: .3, dice: [['nivesG', 'Brandelli, ti trema la lancia.'], ['ivo', 'Lo so!'], ['nivesG', 'Volevo dire: stai andando benissimo.']] }] },
});
