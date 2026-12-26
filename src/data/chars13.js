// Il Crepuscolo delle Corone: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  aethel: { name: 'Aethel', full: 'Aethelgard', role: 'Capitano esiliato', st: { pv: [138, 17], pe: [44, 4], atk: [25, 3.4], dif: [16, 2.2], mag: [10, 1.3], res: [13, 1.8], vel: [13, .7] }, mov: 4, rng: 1, sk: [['fendente', 1], ['tieniporta', 1], ['ordineE', 5]], ris: 'portaaperta', bio: 'Undici anni fa ha aperto una porta che doveva restare chiusa. Da allora le tiene aperte tutte, per abitudine.' },
  vespera: { name: 'Vespera', full: 'Vespera Vane', role: 'Archivista', st: { pv: [92, 11], pe: [106, 9], atk: [12, 1.5], dif: [10, 1.5], mag: [24, 3.2], res: [20, 2.6], vel: [14, .7] }, mov: 3, rng: 4, magA: 1, sk: [['erratacorrige', 1], ['postilla', 1], ['sabbiatura', 5]], ris: 'bellacopia', bio: 'Ha la calligrafia più bella dell\'impero. Non è un complimento: è il motivo per cui non dorme.' },
  caspian: { name: 'Caspian', full: 'Caspian Crest', role: 'Fabbro di frontiera', st: { pv: [164, 20], pe: [36, 3], atk: [25, 3.3], dif: [19, 2.5], mag: [8, 1], res: [11, 1.5], vel: [10, .5] }, mov: 3, rng: 1, sk: [['spazzata', 1], ['presente', 1], ['ferrocaldo', 5]], ris: 'quarantacolpi', bio: 'Tiene un forte che non esiste più, almeno sulla carta. Ogni lunedì ha mandato un rapporto.' },
});
COMBOS.push(
  { id: 'noteamargine', pair: ['aethel', 'vespera'], name: 'Nota a Margine', pow: 2.7, area: 0, el: 'luce', d: 'Lei segna il punto con una croce. Lui non sbaglia mai le croci.' },
  { id: 'cardini', pair: ['aethel', 'caspian'], name: 'Fuori dai Cardini', pow: 2.7, area: 1, delay: 20, d: 'Uno tiene la porta. L\'altro la toglie.' },
  { id: 'duecopie', pair: ['vespera', 'caspian'], name: 'In Duplice Copia', heal: .4, buff: 'scudo', all: 1, d: '«Tutti presenti?» «Presenti.» Lo scrivono due volte, per sicurezza.' });
Object.assign(SKILLS, {
  tieniporta: { name: 'Tenere la Porta', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si mette in mezzo e ci resta. I nemici se la prendono con lui.' },
  ordineE: { name: 'Ordine Contrario', kind: 'tec', ps: 35, pow: 2.1, range: 1, delay: 18, fx: 'slash', d: 'Fa il contrario di quello che si aspettano. È stato il suo primo reato.' },
  portaaperta: { name: 'Porta Aperta', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: '«Dentro. Tutti.» Cura tutti e rialza chi è a terra.' },
  erratacorrige: { name: 'Errata Corrige', kind: 'arte', pe: 10, pow: 1.55, range: 5, el: 'luce', cast: 6, fx: 'bolt', d: 'Dove c\'era scritto «nemico», leggasi «a terra».' },
  postilla: { name: 'Postilla', kind: 'arte', pe: 12, heal: 1.8, range: 5, area: 1, target: 'ally', cast: 7, fx: 'heal', d: 'Due righe in fondo alla pagina che cambiano tutto. Cura i compagni in un\'area.' },
  sabbiatura: { name: 'Sabbia sull\'Inchiostro', kind: 'arte', pe: 16, pow: 1.4, range: 5, area: 1, el: 'terra', slow: 1, cast: 8, fx: 'smash', d: 'Serve ad asciugare in fretta. Negli occhi rallenta parecchio.' },
  bellacopia: { name: 'Bella Copia', kind: 'ris', target: 'foes', pow: 2.4, el: 'luce', delay: 15, fx: 'bolt', d: 'Riscrive la battaglia da capo, senza errori. Colpisce tutti i nemici.' },
  presente: { name: 'Presente!', kind: 'tec', ps: 20, target: 'ally', range: 4, area: 1, buff: 'furia', fx: 'buff', d: 'Lo grida come all\'appello. Aumenta l\'attacco dei compagni in un\'area.' },
  ferrocaldo: { name: 'Ferro Caldo', kind: 'tec', ps: 35, pow: 1.8, range: 1, area: 1, el: 'fuoco', delay: 14, fx: 'fire', d: 'Si batte finché è caldo. Poi ancora un po\'.' },
  quarantacolpi: { name: 'Quaranta Colpi', kind: 'ris', pow: 3.7, range: 3, area: 1, el: 'terra', delay: 25, fx: 'smash', d: 'Uno per ciascuno. Li conta ad alta voce.' },
  // nemici
  sgombero: { name: 'Sgombero', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 10, fx: 'slash' }, bottino: { name: 'Mani in Tasca', kind: 'tec', ps: 0, pow: 1.3, range: 1, fx: 'slash' },
  fiaccolaE: { name: 'Fiaccola', kind: 'arte', pe: 0, pow: 1.3, range: 5, area: 1, cast: 9, el: 'fuoco', dot: 1, fx: 'fire' },
  medagliaE: { name: 'Pioggia di Medaglie', kind: 'arte', pe: 0, pow: 1.65, range: 8, area: 1, cast: 14, warn: 1, el: 'terra', fx: 'smash' },
  caricaE: { name: 'Carica alle Spalle', kind: 'tec', ps: 0, pow: 1.5, range: 4, dash: 1, fx: 'slash' }, ritirataE: { name: 'Ritirata Gloriosa', kind: 'arte', pe: 0, pow: 1.9, range: 9, area: 2, cast: 18, warn: 1, el: 'fuoco', delay: 8, fx: 'fire' },
});
Object.assign(ITEMS, {
  pennaE: { name: 'Penna d\'Oca Imperiale', slot: 'acc', mod: { mag: 5, vel: 1 }, price: 0, d: 'Magia +5, Velocità +1. Ha firmato tre guerre. Adesso fa la spesa.' },
  calzeE: { name: 'Calze di Forte Cicogna', slot: 'acc', mod: { pv: 35, res: 3 }, price: 0, d: 'PV massimi +35, Resistenza +3. Rammendate quaranta volte, da quaranta persone.' },
  livreaE: { name: 'Livrea Dimenticata', slot: 'arm', mod: { dif: 6, res: 5, pv: 10 }, price: 0, d: 'Difesa +6, Resistenza +5, PV massimi +10. Il padrone è partito. Lei è rimasta.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  predE: E({ name: 'Sciacallo di strada', look: 'predoneE', lv: 2, pv: 58, atk: 19, dif: 8, mag: 6, res: 6, vel: 11, xp: 22, gold: 9, sk: [['bottino', .3]], weak: 'terra', drop: ['pozione', .4] }),
  guaE: E({ name: 'Guardia del Maresciallo', look: 'guardiaE', lv: 4, pv: 104, atk: 25, dif: 15, mag: 8, res: 9, vel: 11, rng: 2, xp: 40, gold: 14, sk: [['sgombero', .35]], weak: 'fuoco', drop: ['pozione', .35] }),
  fuoE: E({ name: 'Addetto alle fiamme', look: 'guardiaE', lv: 4, pv: 86, atk: 16, dif: 11, mag: 21, res: 12, vel: 12, rng: 4, magA: 1, xp: 40, gold: 14, sk: [['fiaccolaE', .4]], weak: 'terra', drop: ['tisana', .35] }),
  ratE: E({ name: 'Alasega di Cisterna', spr: 'pipistrello', fly: 1, lv: 4, pv: 74, atk: 22, dif: 9, mag: 10, res: 9, vel: 16, mov: 5, xp: 30, gold: 6, sk: [['stridio', .3]], weak: 'fuoco', drop: ['tisana', .25] }),
  angE: E({ name: 'Anguilla Cieca', spr: 'anguilla', fly: 1, lv: 5, pv: 108, atk: 24, dif: 12, mag: 18, res: 12, vel: 13, rng: 2, xp: 38, gold: 8, sk: [['stridio', .3]], weak: 'fuoco', drop: ['pozione', .35], nota: 'Vive al buio da sempre. Ci vede con le orecchie.' }),
  marescE: E({ name: 'Maresciallo Ferrante', look: 'marE', boss: 1, lv: 9, pv: 980, atk: 34, dif: 20, mag: 24, res: 17, vel: 13, rng: 1, xp: 300, gold: 0, sk: [['caricaE', .35], ['medagliaE', .3]], weak: 'terra', nota: 'Ha sessantuno medaglie. Le battaglie sono state di meno.' }),
});
const FASI = [
  { at: .66, sfx: 'smash', dice: [['marE', 'Io ho servito questo impero per trent\'anni!'], ['caspian', 'E a tavola, chi serviva?']], buff: 'furia' },
  { at: .33, sfx: 'quake', dice: [['marE', 'Un bambino! Una vita sola, in cambio di tutte le nostre!'], ['vespera', 'La sua, Maresciallo. In cambio della sua.'], ['aethel', 'Tenete la porta. Non passa.']], sk: [['ritirataE', .35], ['caricaE', .3], ['medagliaE', .25]] }];
Object.assign(FIGHTS, {
  stradaE: { arena: 'colleE', foes: [['predE', 6, 2], ['predE', 7, 4]], noflee: 1 },
  rondaE: { arena: 'archivioE', foes: [['guaE', 5, 1], ['fuoE', 6, 4, { scappa: 1, sk: [], mov: 2 }]], noflee: 1, meta: { k: 'ferma', titolo: 'Ferma l\'addetto', turni: 7, perso: 'L\'addetto è arrivato alla campana.', spiega: 'L\'addetto alle fiamme vuole <b>dare l\'allarme</b>. Conta solo lui: va fermato prima che finiscano i vostri turni.' } },
  cisE1: { arena: 'cisternaE', foes: [['ratE', 6, 1], ['ratE', 6, 4]] }, cisE2: { arena: 'cisternaE', foes: [['angE', 6, 3], ['ratE', 7, 1]] },
  sbarroE: { arena: 'cisternaE', foes: [['guaE', 5, 1], ['fuoE', 7, 3], ['guaE', 5, 5]], noflee: 1 },
  // Con l'invito del Cancelliere il Maresciallo si è preparato; con l'aiuto del borgo ha un uomo in meno
  maresE1: { arena: 'tronoE', foes: [['marescE', 6, 3], ['guaE', 7, 1]], music: 'boss', noflee: 1, fasi: FASI },
  maresE2: { arena: 'tronoE', foes: [['marescE', 6, 3], ['guaE', 7, 1], ['fuoE', 8, 4]], music: 'boss', noflee: 1, fasi: FASI },
});
