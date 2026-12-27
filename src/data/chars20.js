// Il mondo dopo, capitolo 2: chi si guida sull'altra sponda, nemici e scontri. ATTENZIONE: contiene la trama del seguito.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  arenX2: { name: 'L\'altro Aren', full: 'Aren Solvane, l\'altro', role: 'Tana', st: { pv: [126, 16.4], pe: [54, 5.4], atk: [23, 3.1], dif: [14, 2.1], mag: [15, 1.9], res: [13, 1.8], vel: [14, .7] }, mov: 4, rng: 1, sk: [['lungoH', 1], ['tanaH', 1], ['centoH', 1], ['liberaH', 1]], ris: 'tuttiH', bio: 'Viene da un mondo che è finito. Ha affidato al fiume l\'unica cosa che gli restava, e poi è rimasto seduto ad aspettare il numero cento.' },
  barcaiolaX: { name: 'Loredana', full: 'Loredana Sartor', role: 'Traghettatrice', st: { pv: [160, 20], pe: [50, 4.6], atk: [26, 3.4], dif: [17, 2.3], mag: [14, 1.8], res: [13, 1.9], vel: [11, .6] }, mov: 4, rng: 2, sk: [['remoH', 1], ['cimaH', 1], ['sorsoH', 1], ['pienaH', 1]], ris: 'riportoH', bio: 'Traghetta gente da vent\'anni. Il dente l\'ha perso in una discussione sul prezzo. La discussione l\'ha vinta.' },
});
COMBOS.push(
  { id: 'cordaH', pair: ['arenX2', 'barcaiolaX'], name: 'Corda Doppia', pow: 2.9, area: 1, el: 'acqua', delay: 20, d: 'Lei lancia la cima. Lui, di solito, è legato all\'altro capo. Colpisce un\'area.' },
  { id: 'dueH', pair: ['aren', 'arenX2'], name: 'Presente Due Volte', pow: 3.6, area: 0, el: 'vento', delay: 30, d: 'Lo stesso passo, lo stesso colpo, lo stesso inciampo. Il nemico non sa quale guardare.' });
Object.assign(SKILLS, {
  lungoH: { name: 'Colpo a Memoria', kind: 'tec', ps: 18, pow: 1.6, range: 2, dash: 1, delay: 10, fx: 'slash', d: 'Lo ha già fatto, contro qualcuno che non c\'è più. Fa perdere tempo al bersaglio.' },
  tanaH: { name: 'Tana', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si ferma, e chi vuole passare passa da lui. I nemici se la prendono con lui.' },
  centoH: { name: 'Fino a Cento', kind: 'arte', pe: 20, pow: 1.75, range: 5, area: 1, slow: 1, el: 'tempo', cast: 8, fx: 'bolt', d: 'Conta piano. Anche i nemici, senza volerlo, si mettono ad aspettare. Colpisce e rallenta un\'area.' },
  liberaH: { name: 'Libera Tutti', kind: 'arte', pe: 22, heal: 1.5, range: 9, target: 'allies', cast: 8, fx: 'heal', d: 'L\'ultimo che arriva alla tana libera gli altri. Cura tutto il gruppo.' },
  tuttiH: { name: 'La Partita Grande', kind: 'ris', target: 'foes', pow: 2.6, el: 'tempo', delay: 20, fx: 'bolt', d: 'Tutti si nascondono, e i nemici restano soli. Colpisce tutti i nemici.' },
  remoH: { name: 'Remata', kind: 'tec', ps: 20, pow: 1.7, range: 2, delay: 14, fx: 'smash', d: 'Il remo è lungo due metri e mezzo. Lo sa usare da tutti e due i lati.' },
  cimaH: { name: 'Prendi la Cima', kind: 'tec', ps: 22, pow: 1.3, range: 5, slow: 1, fx: 'shot', d: 'Una corda alle caviglie, da lontano. Rallenta il bersaglio.' },
  sorsoH: { name: 'Sorso Buono', kind: 'arte', pe: 14, heal: 2.3, range: 4, target: 'ally', cast: 5, fx: 'heal', d: 'Dalla borraccia. Non dice che cos\'è, e dopo non si ha più voglia di chiederlo. Cura un compagno.' },
  pienaH: { name: 'Piena di Marzo', kind: 'arte', pe: 24, pow: 1.8, range: 5, area: 1, el: 'acqua', cast: 9, fx: 'ice', d: 'Il fiume le deve dei favori. Colpisce un\'area.' },
  riportoH: { name: 'Tutti a Riva', kind: 'ris', target: 'allies', healPct: .6, revive: 1, buff: 'scudo', fx: 'heal', d: 'In vent\'anni non ha mai lasciato nessuno in acqua. Cura e rialza chi è a terra.' },
  // nemici
  sbaffoH: { name: 'Sbaffo', kind: 'tec', ps: 0, pow: 1.35, range: 1, delay: 8, slow: 1, fx: 'slash' }, schizzoH: { name: 'Schizzo', kind: 'arte', pe: 0, pow: 1.35, range: 5, cast: 7, el: 'acqua', fx: 'bolt' },
  respintoH: { name: 'Respinto', kind: 'tec', ps: 0, pow: 1.5, range: 2, dash: 1, delay: 14, fx: 'smash' },
  appelloH: { name: 'Appello', kind: 'arte', pe: 0, pow: 1.5, range: 8, area: 1, cast: 12, warn: 1, el: 'tempo', fx: 'bolt' }, rigoH: { name: 'Riga Diritta', kind: 'tec', ps: 0, pow: 1.65, range: 5, delay: 14, fx: 'shot' },
  omissisH: { name: 'Omissis', kind: 'arte', pe: 0, pow: 1.9, range: 9, area: 2, cast: 18, warn: 1, el: 'tempo', delay: 8, fx: 'smash' },
});
Object.assign(ITEMS, { bussolaH: { name: 'Bussola Testarda', slot: 'acc', mod: { vel: 4, atk: 12, pv: 80 }, price: 0, d: 'Velocità +4, Attacco +12, PV +80. L\'ago non indica il nord. Indica da che parte si stava andando.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  macchiaH: E({ name: 'Macchia', spr: 'macchiaH', lv: 21, pv: 440, atk: 94, dif: 42, mag: 86, res: 38, vel: 16, xp: 250, gold: 0, sk: [['schizzoH', .3], ['sbaffoH', .3]], weak: 'fuoco', drop: ['pozione3', .4], nota: 'Inchiostro caduto prima di diventare un nome.' }),
  timbroH: E({ name: 'Timbro', spr: 'timbroH', lv: 21, pv: 600, atk: 102, dif: 56, mag: 48, res: 34, vel: 14, mov: 3, xp: 290, gold: 0, sk: [['respintoH', .4]], weak: 'acqua', drop: ['tisana3', .35] }),
  registroX: E({ name: 'Il Registro', look: 'registroX', boss: 1, gd: 9, lv: 24, pv: 5700, atk: 130, dif: 56, mag: 122, res: 60, vel: 25, rng: 3, xp: 1900, gold: 0, sk: [['appelloH', .3], ['rigoH', .3]], weak: 'fuoco', nota: 'Non alza mai la voce. Non gli serve: ha tutti i nomi.' }),
});
Object.assign(FIGHTS, {
  catenaAH: { arena: 'riveH', foes: [['timbroH', 6, 1], ['macchiaH', 7, 3], ['macchiaH', 6, 5]], noflee: 1, music: 'battaglia', meta: { k: 'resisti', titolo: 'Tieni la catena', turni: 14, almeno: 2, arrivi: [['macchiaH', 8, 1], ['macchiaH', 8, 4]], perso: 'La catena si è richiusa.', spiega: 'La catena va tenuta aperta finché il lucchetto non si raffredda. Continueranno ad arrivarne: basta che <b>qualcuno resti in piedi</b> finché il conto dei vostri turni arriva a zero.' } },
  catenaBH: { arena: 'nullaH', lieve: .9, foes: [['timbroH', 5, 2], ['macchiaH', 6, 4, { name: 'Macchia con la chiave', scappa: 1, sk: [], mov: 2, nota: '' }]], noflee: 1, music: 'brina', meta: { k: 'ferma', titolo: 'Riprendi la chiave', turni: 12, perso: 'La macchia si è buttata nel fiume con la chiave. Loredana la ripesca, e dice una parola da fiume.', spiega: 'Una macchia ha <b>inghiottito la chiave</b> e vuole buttarsi in acqua. Conta solo lei: va fermata prima che finiscano i vostri turni.' } },
  macchieH: { arena: 'nullaH', lieve: .85, foes: [['macchiaH', 6, 2], ['macchiaH', 7, 4]] },
  registroX: { arena: 'registroH', clemente: .86, foes: [['registroX', 6, 3], ['timbroH', 7, 1]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['registroX', 'Siete in due e colpite nello stesso punto. È una ripetizione. Le ripetizioni si tolgono.'], ['arenX2', 'Io ero qui prima.'], ['aren', 'Di poco.']], foes: [['macchiaH', 8, 5]] },
    { at: .33, sfx: 'quake', dice: [['registroX', 'Vi prego. È quasi sera. Non ho tempo per questo.'], ['nives', 'Perché, che cosa succede la sera?'], ['registroX', 'Si lavora.']], sk: [['omissisH', .3], ['appelloH', .25], ['rigoH', .25]] }] },
});
