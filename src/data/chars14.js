// Sette giorni a Borgo Sale: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  tore: { name: 'Tore', full: 'Tore Lanza', role: 'Postino supplente', st: { pv: [126, 15], pe: [50, 5], atk: [23, 3.1], dif: [14, 1.9], mag: [14, 1.9], res: [14, 1.9], vel: [16, .9] }, mov: 5, rng: 1, sk: [['timbroQ', 1], ['raccomandata', 1], ['espressoQ', 5]], ris: 'recapito', bio: 'Consegna lettere altrui da undici anni. Non ne ha mai ricevuta una, e dice che non ci ha fatto caso.' },
  marisol: { name: 'Marisol', full: 'Marisol', role: 'Salinaia', st: { pv: [120, 14], pe: [54, 5], atk: [26, 3.4], dif: [13, 1.8], mag: [16, 2.1], res: [13, 1.8], vel: [14, .8] }, mov: 4, rng: 2, sk: [['palataQ', 1], ['saleferite', 1], ['essicca', 5]], ris: 'montagnasale', bio: 'Spala il mare da quando ha nove anni. Sotto il materasso tiene un segreto grande come un biglietto.' },
  quirino: { name: 'Quirino', full: 'Quirino', role: 'Guardiano delle chiuse', st: { pv: [166, 20], pe: [70, 6], atk: [22, 2.8], dif: [19, 2.5], mag: [18, 2.3], res: [16, 2.1], vel: [9, .5] }, mov: 3, rng: 1, sk: [['paratiaQ', 1], ['tisanaQ', 1], ['chiaveQ', 5]], ris: 'chiudetutto', bio: 'Da trent\'anni lucida una manopola che non è la sua. Se gli si chiede perché, dice la ruggine.' },
});
COMBOS.push(
  { id: 'saleQ', pair: ['tore', 'marisol'], name: 'Affrancatura Salata', pow: 2.7, area: 1, el: 'terra', d: 'Lei la lancia. Lui la timbra prima che cada.' },
  { id: 'settimaQ', pair: ['tore', 'quirino'], name: 'La Settima Manopola', pow: 2.7, area: 0, delay: 22, d: 'In due la girano. Dovevano essere in due da sempre.' },
  { id: 'chiusaQ', pair: ['marisol', 'quirino'], name: 'A Tempo Sbagliato', heal: .4, buff: 'scudo', all: 1, d: 'Una canzone stonata che tiene insieme tutti. Cura e protegge il gruppo.' });
Object.assign(SKILLS, {
  timbroQ: { name: 'Timbro', kind: 'tec', ps: 20, pow: 1.5, range: 1, delay: 12, fx: 'smash', d: 'Un colpo solo, dritto, senza guardare. Ritarda il turno del nemico.' },
  raccomandata: { name: 'Raccomandata', kind: 'arte', pe: 10, pow: 1.55, range: 5, el: 'vento', cast: 5, fx: 'bolt', d: 'Arriva sempre. E bisogna anche firmare.' },
  espressoQ: { name: 'Espresso', kind: 'tec', ps: 35, pow: 2.1, range: 5, dash: 1, fx: 'slash', d: 'Corre dritto dal destinatario, ovunque sia.' },
  recapito: { name: 'Recapito a Mano', kind: 'ris', pow: 3.7, range: 4, area: 1, el: 'vento', delay: 25, fx: 'slash', d: 'Una borsa intera, tutta in una volta. Articolo sette compreso.' },
  palataQ: { name: 'Palata', kind: 'tec', ps: 20, pow: 1.3, range: 2, area: 1, fx: 'smash', d: 'Una pala piena di sale, con convinzione. Colpisce un\'area.' },
  saleferite: { name: 'Sale sulle Ferite', kind: 'arte', pe: 10, pow: 1.5, range: 4, el: 'terra', slow: 1, cast: 5, fx: 'smash', d: 'Brucia, però disinfetta. Rallenta il nemico.' },
  essicca: { name: 'Essiccare', kind: 'arte', pe: 16, pow: 1.6, range: 4, area: 1, el: 'fuoco', dot: 1, cast: 8, fx: 'fire', d: 'Sole, vento e pazienza, tutto in un momento. Danno anche nei turni dopo.' },
  montagnasale: { name: 'Montagna di Sale', kind: 'ris', target: 'foes', pow: 2.4, el: 'terra', delay: 15, fx: 'smash', d: 'Una stagione di lavoro addosso a tutti i nemici.' },
  paratiaQ: { name: 'Paratia', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si chiude e non fa passare niente. I nemici se la prendono con lui.' },
  tisanaQ: { name: 'Bicchierino', kind: 'arte', pe: 12, heal: 1.8, range: 4, area: 1, target: 'ally', cast: 6, fx: 'heal', d: 'Nessuno sa che cosa c\'è dentro. Cura i compagni in un\'area.' },
  chiaveQ: { name: 'Chiave da Chiusa', kind: 'tec', ps: 35, pow: 2.2, range: 1, delay: 20, fx: 'smash', d: 'Pesa come una porta. Serve ad aprirne una.' },
  chiudetutto: { name: 'Chiudete Tutto', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Le paratie scendono. Cura tutti e rialza chi è a terra.' },
  // nemici
  urticaQ: { name: 'Tentacolo Salato', kind: 'tec', ps: 0, pow: 1.3, range: 2, fx: 'slash' }, spruzzoQ: { name: 'Spruzzo', kind: 'arte', pe: 0, pow: 1.3, range: 4, cast: 7, el: 'acqua', fx: 'bolt' },
  ondaQ: { name: 'Onda di Piena', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 14, warn: 1, el: 'acqua', fx: 'smash' }, risaccaQ: { name: 'Risacca', kind: 'tec', ps: 0, pow: 1.4, range: 3, delay: 12, fx: 'slash' },
  mareaFx: { name: 'La Trentennale', kind: 'arte', pe: 0, pow: 1.85, range: 9, area: 2, cast: 18, warn: 1, el: 'acqua', delay: 8, fx: 'smash' },
});
Object.assign(ITEMS, {
  paneQ: { ...ITEMS.pozione, name: 'Pane in Più', d: (ITEMS.pozione.d || '') + ' Ersilia ne fa sempre uno di troppo.' },
  gancioQ: { name: 'Coltello dei Due Fratelli', slot: 'acc', mod: { atk: 5, vel: 1 }, price: 0, d: 'Attacco +5, Velocità +1. Ha tagliato una cosa sola, trent\'anni fa. Quella giusta.' },
  retinoQ: { name: 'Stivali da Salina', slot: 'acc', mod: { pv: 30, dif: 3 }, price: 0, d: 'PV massimi +30, Difesa +3. Dentro c\'è ancora un po\' di spiaggia.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  medQ: E({ name: 'Medusa di Sale', spr: 'eco', fly: 1, lv: 2, pv: 54, atk: 17, dif: 8, mag: 17, res: 9, vel: 11, rng: 2, xp: 24, gold: 5, sk: [['urticaQ', .3]], weak: 'terra', drop: ['pozione', .4], nota: 'Viene su con la luna. Il sale la tiene in piedi, e la tiene di cattivo umore.' }),
  angQ: E({ name: 'Anguilla dei Canali', spr: 'anguilla', nuota: 1, fly: 1, lv: 4, pv: 92, atk: 22, dif: 11, mag: 18, res: 11, vel: 13, rng: 2, xp: 36, gold: 7, sk: [['spruzzoQ', .35]], weak: 'terra', drop: ['tisana', .3] }),
  manQ: E({ name: 'Manta di Salina', spr: 'manta', fly: 1, lv: 5, pv: 138, atk: 26, dif: 13, mag: 16, res: 12, vel: 12, mov: 5, rng: 2, xp: 46, gold: 9, sk: [['urticaQ', .35]], weak: 'fuoco', drop: ['pozione', .45] }),
  mareaE: E({ name: 'La Trentennale', spr: 'medusa', nuota: 1, big: 1, boss: 1, fly: 1, lv: 8, pv: 1180, atk: 33, dif: 18, mag: 31, res: 17, vel: 12, mov: 2, rng: 4, magA: 1, xp: 300, gold: 0, sk: [['ondaQ', .32], ['risaccaQ', .3]], weak: 'terra', nota: 'Dorme trent\'anni. Quando si gira nel letto, il mare si sposta.' }),
});
Object.assign(FIGHTS, {
  salQ: { arena: 'salinaQ', lieve: .8, foes: [['medQ', 6, 2], ['medQ', 7, 4]], noflee: 1 },
  salQ1: { arena: 'salinaQ', foes: [['medQ', 6, 2], ['medQ', 7, 4]] }, salQ2: { arena: 'salinaQ', foes: [['manQ', 6, 3]] },
  mareaQ: { arena: 'chiuseQ', marea: { alt: ['011222110', '112222211', '122222221', '122222221', '112222211', '011222110'], ciclo: [0, 1, 2, 1], ogni: 6 }, clemente: 1.18, foes: [['mareaE', 6, 2]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'quake', dice: [['quirino', 'Trent\'anni fa ci ha preso qui. Dal posto vuoto!'], ['tore', 'Non c\'è nessun posto vuoto.']], buff: 'furia' },
    { at: .33, sfx: 'quake', dice: [['marisol', 'Si sta stancando!'], ['quirino', 'No. Sta tornando indietro. È la parte difficile.']], sk: [['mareaFx', .32], ['ondaQ', .3], ['risaccaQ', .3]], foes: [['angQ', 8, 1]] }] },
});
