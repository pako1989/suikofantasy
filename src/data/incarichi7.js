// Incarico facoltativo del capitolo 4, all'osservatorio di Monte Lume: un cassetto che trattiene il fiato. ATTENZIONE: parla di quello che si scopre nel capitolo 4. Le regole comuni sono in incarichi.js, gli specchi in src/specchi.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { Audio } from '../audio.js';
import { specchi } from '../specchi.js';
import { INCARICHI, VESTI, affida, corso, fatto, stato, rifai } from './incarichi.js';
const aperto = () => F('voci') && !F('vertice') && !F('fronte');
INCARICHI.push({ id: 'conta', t: 'Chi trattiene il fiato', cap: 4, dove: 'Monte Lume', premio: 'uno specchio da tasca', aperto,
  ora: () => F('s_nonna') ? 'Uno sta nascosto, l\'altra lo cerca, e sono nella stessa stanza. Serve un raggio solo per tutti e due: chiedere all\'assistente, all\'osservatorio.' : F('s_bimbo') ? 'Nel cassetto con la coperta c\'è un bambino che si è nascosto, e chiede se hanno finito di contare. Fra i cassetti dal novecento al milleuno, quelli che litigano, qualcuno conta.' : 'All\'osservatorio di Monte Lume un cassetto trattiene il fiato: quello con la coperta, dal milledue in poi. Alle tre e dieci entra il sole, e con gli specchi ci si può arrivare.',
  poi: () => F('s_giro') ? 'Adesso conta lui. Ogni sera l\'assistente sposta una pietra in un cassetto a caso, e la mattina la ritrovano. Nei cassetti dal novecento al milleuno non litiga più nessuno: tifano.' : 'Due pietre, lo stesso cassetto, la stessa coperta. Dal novecento al milleuno adesso dormono tutti.' });
Object.assign(STORY.names, { bimboC: 'Voce di bambino', nonnaC: 'Voce di donna', litiC: 'Una voce', litiC2: 'Un\'altra voce' });
ITEMS.specchioC = { name: 'Specchio da Tasca', slot: 'acc', mod: { res: 18, vel: 5 }, price: 0, d: 'Resistenza +18, Velocità +5. Serve a guardare dietro gli armadi senza farsi vedere.' };
// Gli schemi: uno per passaggio. Che si possano risolvere lo controlla test/specchi.cjs
export const RAGGI = {
  uno: { titolo: 'Il sole delle tre e dieci', righe: ['.o./.', '.#...', '..../', '..\\./', '.#/\\.'], da: [0, 2, 0], fatto: 'La luce è sulla coperta.' },
  due: { titolo: 'Dal novecento al milleuno', righe: ['.\\.\\..', '.\\....', '/\\.\\#.', '#//.#.', '\\..\\.\\', '.o\\.#.'], da: [0, 1, 0], oro: [0], fatto: 'Il novecentoquattro. È quello che conta.' },
  tre: { titolo: 'Un raggio per due', righe: ['.#/\\..', '#///./', '....o\\', './Y\\.o', './/...', '#/...#'], da: [0, 3, 0], oro: [0], fatto: 'Accesi. Tutti e due, insieme.' },
};
const gira = async (C, k) => { C.end(); const n = await specchi(RAGGI[k]); C.scene(); if (n !== null) S.flags.s_n = (S.flags.s_n || 0) + n; return n; }, segna = (C, k) => { set(k); C.save(); rifai(C); };

const bimbo = async C => {
  C.scene(); await D(C, `| «Dal milledue in poi.» Qualcuno ci ha messo sopra una coperta. L'assistente guarda l'orologio, e conta sulle dita.\nassistente n| Tre e nove. ...Tre e dieci. Ecco.\n| Dalla cupola scende una lama di sole. Attraversa la stanza, sfiora la stufa e si ferma nel posto sbagliato.\nassistente n| Specchi da orologiaio. La dottoressa li usa per vedere se ha ancora le orecchie. Avete dieci minuti.`);
  if (await gira(C, 'uno') === null) return D(C, `assistente n| Il sole torna anche domani. È una delle poche cose puntuali, qui.`);
  await D(C, `| La luce arriva sulla coperta. Da sotto, piano, qualcosa risponde. È un chiarore verde, grande come una noce.\naren n| Ciao.\n@wait 500\nbimboC n| *Sst!*\naren s| ...Scusa.\nbimboC n| Se parli forte mi trova.\n| Aren si siede per terra, accanto al cassetto. Abbassa la voce.\naren n| Chi ti trova?\nbimboC n| Mia sorella. Lei conta e io mi nascondo. Sono bravissimo. Sto fermo e non respiro.`);
  await D(C, `aren n| Da quanto stai fermo?\nbimboC n| Da un po'. Prima era un armadio. Poi ha suonato una campana, e l'armadio è diventato più stretto.\n@wait 600\n| L'assistente si è tolto gli occhiali. Li pulisce, e li pulisce ancora.\nbimboC n| Ha finito di contare?\naren n| Vado a sentire.\nbimboC n| Però non glielo dici, dove sono. Giura.\naren n| Giuro.`); segna(C, 's_bimbo');
};
const nonna = async C => {
  C.scene(); await D(C, `| «Dal novecento al milleuno. Stanno litigando. NON toccare.» Il cassetto trema da solo.\nlitiC a| Basta! Tutte le notti! Uno si riposa mille anni e gli tocca questa!\nlitiC2 a| E sbaglia pure! Ieri è passata dal cinquantanove al sessantuno!\nlitiC a| Che ti importa, se sbaglia?\nlitiC2 a| Mi importa! Facevo il ragioniere!\nassistente n| Sono centodue, là dentro. Una conta. Le altre cento si lamentano. Più una che ride.\naren n| Quale conta?\nassistente n| Non lo dicono. Hanno un loro senso dell'onore.`);
  if (await gira(C, 'due') === null) return D(C, `litiC2 a| Ecco! Se ne va anche lui! Quarantuno, quarantadue, e uno se ne va!`);
  await D(C, `| La luce si ferma sul novecentoquattro. Il cassetto, all'improvviso, tace. Resta una voce sola. Non è una voce di bambina.\nnonnaC n| ...novantotto. Novantanove. Cento.\n@wait 500\nnonnaC n| Arrivo.\n@wait 700\nnonnaC t| ...Uno. Due. Tre.\naren s| Signora. Chi sta cercando?\nnonnaC n| Nessuno, giovanotto. Conto. Mi concilia il sonno.\naren n| Ma ha detto «arrivo».`);
  await D(C, `nonnaC n| Davvero?\n@wait 400\nnonnaC n| Lo diceva anche mio marito. Tutte le sere contavo fino a cento, poi mi alzavo e guardavo dietro l'armadio. E lui: «Rina, ma che cerchi?» E io: «Niente». Ed era vero. Non c'era mai niente.\naren n| Da quando lo fa?\nnonnaC n| Da bambina. Avevo nove anni. Un pomeriggio mi sono trovata con la faccia contro il muro, a dire cento, in una casa vuota. Non mi ricordavo a che gioco giocavo. Non si gioca a nascondino da soli.\n@wait 600\nnonnaC n| Ho settantuno anni, giovanotto. O li avevo. E mi dà fastidio ancora adesso.`);
  await D(C, `| Aren guarda in fondo alla stanza. La coperta è ferma. Molto, molto ferma.\naren t| ...Ho giurato.\nassistente n| Come?\naren n| Che non lo dicevo a nessuno. Però di uno specchio non abbiamo parlato.`); segna(C, 's_nonna');
};
const fine = async C => {
  await D(C, `assistente n| Il raggio è uno solo, e loro sono ai due capi della stanza. Ho smontato il vetro del microscopio. Lascia passare metà della luce, e l'altra metà la manda di lato.\nassistente n| La dottoressa se ne accorgerà. Fra un paio d'anni.`);
  if (await gira(C, 'tre') === null) { await D(C, `assistente n| Domani, alle tre e dieci. Loro non hanno fretta. È che ce l'ho io.`); return false; }
  await D(C, `| La lama di sole si divide. Una metà va a sinistra, l'altra a destra. Una noce verde, una noce d'oro. Per la prima volta la stanza dei quattromila cassetti non fa nessun rumore.\nnonnaC s| ...Chi c'è?\nbimboC n| Nessuno.\n@wait 700\nnonnaC n| Dietro l'armadio grande. Quello con il piede rotto.\nbimboC s| Non vale! Hai guardato!\nnonnaC t| No. Me lo sono ricordato adesso.`);
  await D(C, `bimboC n| Hai la voce strana.\nnonnaC n| Ho contato tanto.\nbimboC n| Fino a quanto?\n@wait 500\nnonnaC n| Fino a settantuno.\nbimboC a| Si diceva cento!\nnonnaC c| Lo so. Sono arrivata prima.\n@wait 700\n| La luce d'oro trema. Poi dice una parola che nessuno diceva da sessantadue anni. La prova piano, per vedere se regge.\nnonnaC n| ...Tana per Duccio.`); Audio.sfx('bell');
  await D(C, `bimboC f| Allora posso respirare?\nnonnaC f| Respira, amore.\n| Dal cassetto sotto la coperta esce un sospiro lunghissimo. Durava da sessantadue anni.\nlitiC n| ...Io non sto piangendo.\nlitiC2 n| Neanch'io. Facevo il ragioniere.`);
  const r = await C.choose('L\'assistente ha già in mano la coperta. Guarda Aren.', ['Metterli nello stesso cassetto', 'Chiedere a loro']);
  if (r) { set('s_giro'); await D(C, `aren n| Volete stare vicini?\nbimboC n| Vicini? E come facciamo a giocare?\nnonnaC r| Ha ragione lui.\nbimboC f| Adesso conto io. Tu ti nascondi. Però ti nascondi bene, che tu lasci sempre fuori i piedi.\n| L'assistente guarda la parete. Quattromila cassetti. Poi si rimbocca le maniche.\nassistente f| Signora Rina, preferisce in alto o in basso?`); }
  else await D(C, `| Le pietre stanno una accanto all'altra, sotto la coperta. Il verde e l'oro si mescolano. Si sente ridacchiare, e poi qualcuno che dice «piano», e poi ridacchiare in due.\nassistente n| Sul cartellino che cosa scrivo? Non hanno più lo stesso numero.\naren n| Scriva «trovati».`);
  const ben = (S.flags.s_n || 0) <= 40; await D(C, `assistente n| Questo è l'ultimo specchio. Tenetelo voi. Io domani leggo il giornale a due persone in più, e devo trovare le pagine a colori.${ben ? '\nassistente n| E qui c\'è lo stipendio di marzo. La dottoressa mi ha pagato due volte. Lo fa sempre, quando pensa ad altro.' : ''}`); C.give('specchioC', 1); C.gold(ben ? 180 : 90); return true;
};
const affido = sempre => affida('conta', `assistente n| Posso chiedervi una cosa? Non da scienziato. Da uno che legge il giornale alle pietre.\nassistente n| Commentano tutte. Protestano, russano, chiedono il meteo. Ma nell'ultimo cassetto, dal milledue in poi, ce n'è una che non ha mai detto una parola.\naren n| Forse dorme.\nassistente n| Chi dorme, respira. Quella trattiene il fiato. Ci ho messo una coperta. Ho pensato che avesse paura.\nassistente n| La luce le sveglia, di solito. E alle tre e dieci dalla cupola entra il sole. Da solo, però, non ci arrivo: il sole va dritto, e il cassetto è dietro l'angolo.`,
  `assistente f| Gli specchi sono già in giro per la stanza. Venite al cassetto con la coperta, quello in basso a sinistra. E parlate piano.`, `assistente n| Capisco. Stasera le leggo la pagina delle barzellette. Magari ride.`,
  () => F('s_bimbo') ? `assistente n| Qualcuno conta... Dal novecento al milleuno, in alto a destra. La dottoressa ha scritto di non toccare. Io non la sento, da qui.` : `assistente n| Il cassetto con la coperta è in basso a sinistra. Il sole arriva alle tre e dieci. Qui sono sempre le tre e nove.`,
  () => F('s_nonna'), fine, C => fatto('conta') ? turns('assC' + (F('s_giro') || 0), ...(F('s_giro') ? [`assistente f| Ieri l'ho messa nel tremilasettecento. Lui ha contato fino a cento, e l'ha trovata in mezz'ora. Dice che si sentiva ridere.`, `assistente n| Ho scritto alla dottoressa: «Esperimento sulla memoria delle ecoliti.» È vero. È solo che lo facciamo a nascondino.`] : [`assistente f| La notte parlano. Lui vuole sapere com'è andata tutto il resto. Lei comincia sempre dal dolce del matrimonio.`, `assistente n| Il ragioniere si è offerto di tenere il conto delle ore che gli restano da recuperare. Dice che sono tante. Lo dice contento.`]))(C) : sempre(C));

VESTI.push((m, W) => {
  if (m !== 'studio' || S.storia) return; const L = W.stage.props.filter(p => p.k === 'cassetti');
  for (const [i, serve, run] of [[4, corso('conta') && aperto() && !F('s_bimbo'), bimbo], [3, corso('conta') && aperto() && F('s_bimbo') && !F('s_nonna'), nonna]]) { const p = L[i]; if (!p) continue; if (serve && !p.segno) { p.prima = p.act; p.act = { l: 'Ascolta', run }; p.segno = 1; } else if (!serve && p.segno) { p.act = p.prima || null; p.segno = 0; } }
});
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'studio' || S.storia || !F('voci')) return L; const n = L.find(q => q.look === 'assistente'); if (!n) return L;
  n.segno = aperto() && (!stato('conta') || corso('conta') && F('s_nonna')); n.talk = affido(n.talk); return L;
};
