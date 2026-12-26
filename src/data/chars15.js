// Il torneo delle lame spuntate: protagonisti, nemici, scontri e duelli. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
import { DUELS } from '../duel.js';
Object.assign(CHARS, {
  bruna: { name: 'Bruna', full: 'Bruna Tacchi', role: 'Arrotina', st: { pv: [128, 15], pe: [56, 5], atk: [25, 3.3], dif: [14, 1.9], mag: [15, 2], res: [13, 1.8], vel: [15, .8] }, mov: 4, rng: 1, sk: [['contropelo', 1], ['ilfiloJ', 1], ['scintilleJ', 5]], ris: 'ultimapassata', bio: 'Riconosce una lama dal suono. Era venuta per affilare; le hanno dato un numero e una data per perdere.' },
  osvaldo: { name: 'Osvaldo', full: 'Osvaldo Ferri', role: 'Eterno eliminato', st: { pv: [118, 14], pe: [62, 6], atk: [27, 3.5], dif: [13, 1.8], mag: [17, 2.2], res: [14, 1.9], vel: [14, .8] }, mov: 4, rng: 2, sk: [['affondoJ', 1], ['giavista', 1], ['grandineJ', 5]], ris: 'finaledovuta', bio: 'Undici tornei, undici eliminazioni al primo turno. Dice che è per il pranzo.' },
  dodo: { name: 'Dodo', full: 'Teodoro Grandi', role: 'Pastore', st: { pv: [178, 21], pe: [58, 5], atk: [23, 3], dif: [19, 2.6], mag: [16, 2], res: [15, 2], vel: [9, .5] }, mov: 3, rng: 1, sk: [['stallaJ', 1], ['caciottaJ', 1], ['spostatiJ', 5]], ris: 'greggeJ', bio: 'Grande come una porta e gentile come chi la tiene aperta. Quando ha paura conta le pecore.' },
});
COMBOS.push(
  { id: 'gregJ', pair: ['bruna', 'dodo'], name: 'Mola e Mulo', pow: 2.7, area: 1, delay: 18, d: 'Lui la solleva. Lei affila scendendo.' },
  { id: 'filoJ', pair: ['bruna', 'osvaldo'], name: 'Rimettere il Filo', pow: 2.7, area: 0, el: 'fuoco', d: 'Una passata, una scintilla, un affondo dritto. Come vent\'anni fa, ma onesto.' },
  { id: 'muroJ', pair: ['osvaldo', 'dodo'], name: 'Resta una Stalla', heal: .4, buff: 'scudo', all: 1, d: 'Uno sa dove arriverà il colpo. L\'altro ci si mette davanti. Cura e protegge il gruppo.' });
Object.assign(SKILLS, {
  contropelo: { name: 'Contropelo', kind: 'tec', ps: 20, pow: 1.5, range: 1, delay: 10, fx: 'slash', d: 'Passa la lama dal verso sbagliato. Il nemico perde tempo a rimettersi in ordine.' },
  ilfiloJ: { name: 'Dare il Filo', kind: 'tec', ps: 20, target: 'ally', range: 4, area: 1, buff: 'furia', fx: 'buff', d: 'Due passate di pietra sulle armi degli amici. Aumenta l\'attacco in un\'area.' },
  scintilleJ: { name: 'Scintille', kind: 'arte', pe: 16, pow: 1.6, range: 4, area: 1, el: 'fuoco', dot: 1, cast: 7, fx: 'fire', d: 'La mola gira troppo in fretta. Di proposito.' },
  ultimapassata: { name: 'Ultima Passata', kind: 'ris', pow: 3.7, range: 3, area: 1, el: 'fuoco', delay: 25, fx: 'slash', d: 'Un colpetto indietro, leggero, come chiudere una porta senza svegliare nessuno.' },
  affondoJ: { name: 'Affondo da Campione', kind: 'tec', ps: 20, pow: 1.55, range: 2, fx: 'slash', d: 'Gli riesce benissimo. Poi si guarda intorno, sperando che non l\'abbia visto nessuno.' },
  giavista: { name: 'Già Vista', kind: 'arte', pe: 10, pow: 1.5, range: 4, el: 'tempo', slow: 1, cast: 4, fx: 'bolt', d: 'Undici tornei a guardare gli altri. Sa dove andranno, e ci arriva prima. Rallenta.' },
  grandineJ: { name: 'Grandinata', kind: 'tec', ps: 35, pow: 1.7, range: 2, area: 1, fx: 'smash', d: 'Come l\'anno della finale. Colpisce un\'area.' },
  finaledovuta: { name: 'La Finale Dovuta', kind: 'ris', target: 'foes', pow: 2.5, el: 'vento', delay: 18, fx: 'slash', d: 'Quella che la gente aspetta da vent\'anni. Colpisce tutti i nemici.' },
  stallaJ: { name: 'Fare la Stalla', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si mette davanti e resta lì. I nemici se la prendono con lui.' },
  caciottaJ: { name: 'Caciotta', kind: 'arte', pe: 12, heal: 1.8, range: 4, area: 1, target: 'ally', cast: 6, fx: 'heal', d: 'La divide sempre in parti uguali. Cura i compagni in un\'area.' },
  spostatiJ: { name: 'Permesso, Scusate', kind: 'tec', ps: 35, pow: 2.1, range: 1, delay: 22, fx: 'smash', d: 'Sposta il nemico con una mano. Chiede scusa prima, durante e dopo.' },
  greggeJ: { name: 'Nessuno Resta Indietro', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Li conta tutti, e finché non ci sono tutti non si parte. Cura e rialza chi è a terra.' },
  // nemici
  sabbiaJ: { name: 'Sabbia negli Occhi', kind: 'tec', ps: 0, pow: 1.2, range: 3, delay: 8, fx: 'poison' }, sgambettoJ: { name: 'Sgambetto', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 12, fx: 'slash' },
  manettaJ: { name: 'Ordine del Conte', kind: 'tec', ps: 0, pow: 1.35, range: 2, fx: 'slash' }, taglioJ: { name: 'Lama Affilata', kind: 'tec', ps: 0, pow: 1.55, range: 1, dot: 1, fx: 'slash' },
  mazzataJ: { name: 'Colpo di Portone', kind: 'arte', pe: 0, pow: 1.65, range: 8, area: 1, cast: 14, warn: 1, el: 'terra', fx: 'smash' }, caricaJ: { name: 'Non Iscritto', kind: 'tec', ps: 0, pow: 1.5, range: 4, dash: 1, fx: 'slash' },
  gridoJ: { name: 'Fuori dal Regolamento', kind: 'arte', pe: 0, pow: 1.85, range: 9, area: 2, cast: 18, warn: 1, el: 'fuoco', delay: 8, fx: 'fire' },
});
Object.assign(ITEMS, {
  pietraJ: { name: 'Pietra da Mola', slot: 'acc', mod: { atk: 5, vel: 1 }, price: 0, d: 'Attacco +5, Velocità +1. Ha un solco nel mezzo, della misura di un pollice.' },
  fasciaJ: { name: 'Fascia Numero Trentadue', slot: 'acc', mod: { pv: 30, dif: 3 }, price: 0, d: 'PV massimi +30, Difesa +3. Il numero di scorta. Portava sfortuna.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  tagJ: E({ name: 'Fratello Tagliola', look: 'tagliolaJ', lv: 3, pv: 84, atk: 21, dif: 10, mag: 9, res: 9, vel: 12, xp: 34, gold: 10, sk: [['sabbiaJ', .25], ['sgambettoJ', .25]], weak: 'terra', drop: ['pozione', .5] }),
  guarJ: E({ name: 'Guardia del Conte', look: 'guardiaJ', lv: 4, pv: 102, atk: 24, dif: 14, mag: 9, res: 10, vel: 11, rng: 2, xp: 40, gold: 14, sk: [['manettaJ', .35]], weak: 'fuoco', drop: ['pozione', .35] }),
  ratJ: E({ name: 'Pipistrello delle Fondamenta', spr: 'pipistrello', fly: 1, lv: 4, pv: 72, atk: 22, dif: 9, mag: 10, res: 9, vel: 16, mov: 5, xp: 30, gold: 5, sk: [['stridio', .3]], weak: 'fuoco', drop: ['tisana', .25] }),
  corJ: E({ name: 'Lama di Corte', look: 'corteJ', lv: 5, pv: 124, atk: 28, dif: 15, mag: 10, res: 11, vel: 13, xp: 60, gold: 18, sk: [['taglioJ', .4]], weak: 'terra', drop: ['pozione', .4] }),
  capJ: E({ name: 'Capitano delle Lame', look: 'corteJ', boss: 1, lv: 6, pv: 380, atk: 31, dif: 17, mag: 12, res: 13, vel: 14, xp: 140, gold: 30, sk: [['taglioJ', .45]], weak: 'terra', nota: 'La sua spada taglia davvero. Al terzo colpo di piatto si spezza.' }),
  nerJ: E({ name: 'Il Campione Nero', look: 'neroJ', boss: 1, lv: 8, pv: 1160, atk: 36, dif: 21, mag: 25, res: 17, vel: 12, xp: 300, gold: 0, sk: [['caricaJ', .32], ['mazzataJ', .3]], weak: 'terra', nota: 'Non è iscritto. Non è mai stato iscritto. È il motivo per cui certi tornei finivano presto.' }),
});
Object.assign(FIGHTS, {
  tagJ: { arena: 'arenaJ', lieve: .85, foes: [['tagJ', 6, 1], ['tagJ', 7, 3], ['tagJ', 6, 5]], noflee: 1 },
  sotJ1: { arena: 'sottoJ', foes: [['guarJ', 6, 2], ['ratJ', 7, 4]] }, sotJ2: { arena: 'sottoJ', foes: [['guarJ', 6, 2], ['guarJ', 7, 4]] },
  corteJ: { arena: 'arenaJ', foes: [['capJ', 6, 3], ['corJ', 7, 1], ['corJ', 7, 5]], music: 'duello', noflee: 1, fasi: [{ at: .5, sfx: 'smash', dice: [['bruna', 'Di piatto! Ancora uno!'], ['dodo', 'Scusate!']] }] },
  neroJ: { arena: 'arenaJ', foes: [['nerJ', 6, 3]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['neroJ', '...'], ['osvaldo', 'Parte col destro. Partono tutti col destro, quelli grossi.'], ['dodo', 'Io parto col sinistro.']], buff: 'furia' },
    { at: .33, sfx: 'quake', dice: [['bruna', 'Lo sentite?'], ['osvaldo', 'Che cosa?'], ['bruna', 'Stanno gridando il nostro nome.']], sk: [['gridoJ', .32], ['caricaJ', .3], ['mazzataJ', .28]], foes: [['guarJ', 8, 1]] }] },
});
Object.assign(DUELS, {
  mutaJ: { kind: 'duello', arena: 'arenaJ', music: 'duello', tip: 'La maschera non parla. Guarda le mani: dicono quasi tutto.', me: ['bruna', 'Bruna'], foe: ['mutaJ', 'La terza maschera'], pv: [95, 90], moves: [['Fendente', 'supera la Parata'], ['Parata', 'ferma la Finta'], ['Finta', 'inganna il Fendente']], order: [0, 1, 2],
    say: [['Si rimbocca le maniche, come prima di fare la sfoglia.', 'Indica te. Poi indica il pavimento. Il messaggio è chiaro.', 'Stringe il pugno. Lo stringe come chi ha chiuso tanti barattoli.'], ['Incrocia le braccia e aspetta. Batte anche un po\' il piede.', 'Si sistema lo scialle con molta calma.', 'Ti fa segno: prego, prego, prima i giovani.'], ['Ti indica un laccio della scarpa. È allacciato benissimo.', 'Si tocca la schiena, si piega, geme. Troppo bene.', 'Guarda qualcosa dietro di te. Con grandissimo interesse.']] },
  alaricoJ: { kind: 'duello', arena: 'arenaJ', music: 'lama', tip: 'Alarico combatte come parla: con sincerità. Ascoltalo.', me: ['bruna', 'Bruna'], foe: ['alaricoJ', 'Alarico'], pv: [105, 110], moves: [['Fendente', 'supera la Parata'], ['Parata', 'ferma la Stoccata'], ['Stoccata', 'precede il Fendente']], order: [0, 1, 2],
    say: [['«Questo è forte. Vi avverto perché mi hanno educato così.»', '«Spalla, braccio, tutto. Senza risparmio!»', '«Da bambino spaccavo la legna. Di nascosto, era vietato.»'], ['«Venite voi. Io vorrei guardare bene.»', '«Un momento. Sto imparando qualcosa.»', '«Il mio maestro diceva: chi ha fretta paga il conto.»'], ['«Ecco, lì. Un centimetro. Mi basta quello.»', '«Scusate, avete lasciato uno spiraglio.»', '«Dritto e piccolo. Come una lettera.»']] },
});
