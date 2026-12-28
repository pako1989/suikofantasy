// Il conto, per favore: la squadra della locanda, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  brandoBu: { ...CHARS.brando, role: 'Oste', bio: 'Ha dodici tavoli, tre mestoli e nove famiglie a cui non ha mai detto il suo nome.' },
  nellaBu: { name: 'Nella', full: 'Nella', role: 'Cameriera in prova', st: { pv: [124, 16], pe: [62, 6], atk: [21, 2.8], dif: [14, 1.9], mag: [19, 2.5], res: [16, 2.1], vel: [17, 1.1] }, mov: 4, rng: 3, sk: [['padellaBu', 1], ['piattiBu', 1], ['brodoBu', 1], ['comandaBu', 8]], ris: 'servizioBu', bio: 'In prova da quattro giorni. Conta tutto: i piatti, i soldi, i silenzi.' },
  darioBu: { name: 'Dario', full: 'Dario', role: 'Vassoi', st: { pv: [148, 18], pe: [40, 4], atk: [25, 3.3], dif: [17, 2.2], mag: [10, 1.3], res: [13, 1.7], vel: [13, .9] }, mov: 4, rng: 1, sk: [['paloBu', 1], ['vassoioBu', 1], ['chiceBu', 8]], ris: 'dentroBu', bio: 'Aveva la borsa pronta. Adesso ha un vassoio per mano e una domanda in più.' },
});
COMBOS.push({ id: 'cucinaBu', pair: ['brandoBu', 'nellaBu'], name: 'Il Piatto del Giorno', pow: 2.9, area: 1, el: 'fuoco', delay: 12, d: 'Uno lo cucina, l\'altra lo lancia. Colpisce un\'area.' }, { id: 'martelliBu', pair: ['brandoBu', 'darioBu'], name: 'Altezza Giusta', pow: 3, area: 0, delay: 20, d: 'Allo stomaco, non alla testa. Fa perdere molto tempo.' });
Object.assign(SKILLS, {
  padellaBu: { name: 'Padella in Saldo', kind: 'tec', ps: 15, pow: 1.65, range: 4, delay: 8, fx: 'smash', d: 'Vola, colpisce, e a volte torna. Fa perdere tempo.' },
  piattiBu: { name: 'Pila di Piatti', kind: 'tec', ps: 20, pow: 1.5, range: 4, area: 1, fx: 'shot', d: 'Dal decimo in poi non si contano più. Colpisce un\'area.' },
  brodoBu: { name: 'Brodo Bollente', kind: 'arte', pe: 13, target: 'ally', area: 1, range: 3, heal: 1.7, cast: 4, fx: 'heal', d: 'Soffiarci sopra. Cura chi sta nell\'area.' },
  comandaBu: { name: 'Comanda Urgente', kind: 'arte', pe: 14, target: 'ally', range: 4, buff: 'furia', haste: 16, cast: 3, fx: 'buff', d: '«Il tavolo sette aspetta!» Chi la sente attacca più forte e agisce prima.' },
  servizioBu: { name: 'Servizio Completo', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Primo, secondo e coraggio. Cura tutti e rialza chi è a terra.' },
  paloBu: { name: 'Sempre alla Stessa Altezza', kind: 'tec', ps: 15, pow: 1.75, range: 1, delay: 8, fx: 'smash', d: 'Un po\' più in basso di prima. Fa perdere tempo.' },
  vassoioBu: { name: 'Due Vassoi', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Si riparano bene in due. I nemici attaccano lui, che è protetto.' },
  chiceBu: { name: 'Chi C\'è Dentro?', kind: 'tec', ps: 26, pow: 2.1, range: 1, area: 1, spinge: 1, fx: 'smash', d: 'Prima chiede, poi bussa forte. Colpisce un\'area e allontana.' },
  dentroBu: { name: 'Borsa Disfatta', kind: 'ris', pow: 4.4, range: 2, delay: 20, fx: 'smash', d: 'Tutto quello che non gli serve più, in un colpo solo.' },
  // nemici
  spillaBu: { name: 'Colpo di Spilla', kind: 'tec', ps: 0, pow: 1.3, range: 1, fx: 'slash' }, sediaBu: { name: 'Sedia Prestata', kind: 'tec', ps: 0, pow: 1.2, range: 3, delay: 6, fx: 'smash' },
  pennaBu: { name: 'Penna Rossa', kind: 'tec', ps: 0, pow: 1.35, range: 4, delay: 6, fx: 'slash' }, moraBu: { name: 'Mora', kind: 'arte', pe: 0, pow: 1.3, range: 6, slow: 1, cast: 4, el: 'terra', fx: 'time' }, interessiBu: { name: 'Interessi Composti', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 10, warn: 1, el: 'terra', fx: 'time' }, sfrattoBu: { name: 'Sfratto', kind: 'tec', ps: 0, pow: 1.35, range: 2, spinge: 2, fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  spillaBu: E({ name: 'Bandito con la Spilla', look: 'ba1Bu', lv: 8, pv: 165, atk: 42, dif: 13, mag: 26, res: 11, vel: 15, xp: 80, sk: [['spillaBu', .3], ['sediaBu', .2]], weak: 'terra', drop: ['pozione', .4], nota: 'La divisa è solo la spilla. Se la sono pagata a rate.' }),
  uscBu: E({ name: 'Usciere', look: 'ba2Bu', lv: 9, pv: 140, atk: 40, dif: 15, mag: 28, res: 12, vel: 14, xp: 90, sk: [['spillaBu', .3], ['sediaBu', .2]], weak: 'terra', drop: ['pozione', .4], nota: 'Porta via i mobili degli altri. A casa sua siede per terra.' }),
  fulviaBu: E({ name: 'Donna Fulvia', look: 'fulviaBu', boss: 1, gd: 6, lv: 11, pv: 760, atk: 54, dif: 20, mag: 50, res: 20, vel: 16, rng: 3, xp: 400, sk: [['pennaBu', .26], ['moraBu', .2], ['interessiBu', .22], ['sfrattoBu', .2]], weak: 'fuoco', nota: 'Compra quello che gli altri hanno smesso di aspettare. Non l\'ha mai invitata nessuno.' }),
});
const fulvia = (o, altri) => ({ ...(altri.length > 1 ? { lieve: .94, clemente: .87 } : { lieve: .84, clemente: .84 }), arena: 'locBu', noflee: 1, music: 'boss', foes: [['fulviaBu', 6, 3, o], ...altri], fasi: [
  { at: .66, sfx: 'quake', dice: [['nellaBu', 'Non sul tavolo sette! L\'ho appena apparecchiato!'], ['fulviaBu', 'Lo metto in conto, cara.']] },
  { at: .33, sfx: 'smash', dice: [['fulviaBu', 'Perché non *cedete*? Cedono tutti, dopo un po\'!'], ['brandoBu', 'Signora, il tavolo è storto da quando è nato. È l\'unico che non è mai caduto.']] }] });
Object.assign(FIGHTS, { banditiBu: { arena: 'stradaBu', noflee: 1, foes: [['spillaBu', 5, 2], ['spillaBu', 5, 4]] }, fulvia2Bu: fulvia({ pv: 700 }, [['uscBu', 5, 1]]), fulvia3Bu: fulvia({ pv: 980 }, [['uscBu', 5, 1], ['uscBu', 5, 5]]) }); // la seconda: con Dario
