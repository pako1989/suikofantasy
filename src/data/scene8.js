// L'ultimo treno per il Nord: dove e quando succedono le scene di story8.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { T } from '../util.js';
import { CHARS } from './chars.js';
import { STORY, D, F, set, turns, talk } from './story.js';
import './scene7.js';
import { palco } from './scene3.js';
import './looks8.js';
import './chars8.js';
import '../coreo8.js';
import * as R from './story8.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { alleSpalle } from '../ronda.js';
import { VAGONI } from './maps8.js';
import { MAPS } from './maps.js';
const { PALCHI8, NOMI8, SALUTI, BUGIE } = R;
Object.assign(STORY.names, NOMI8);
const qui = () => S.storia === 'nord';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const S1 = { pose: 'sit' }, T3 = 'trenoT';
// Attorno alla stufa di terza classe: gli stessi posti in tutte le scene della notte
const STUFA = [['pace', 74.4, 5.6, 'right', S1], ['zoppi', 72.6, 7.8, 'right'], ['duilio', 75.6, 7.8, 'up'], ['agataT', 71, 5.8, 'right', S1], ['isabo', 72.4, 5.6, 'right'], ['corradi', 70.6, 7.6, 'right'], ['berta', 77, 6.4, 'left']];
const senza = (L, ...k) => L.filter(q => !k.includes(q[0]));
const cassa3 = C => C.prop('bauleT', 67, 5);
Object.assign(PALCHI8, {
  banchina: P({ map: 'stazioneT', x: 24, y: 12.6, dir: 'right', cam: [25.6, 11], cast: [['aurelio', 27.4, 12.6, 'left'], ['berta', 33, 11.6, 'left']] }),
  cabina: P({ map: T3, x: 84, y: 7, dir: 'right', cam: [85.6, 6], cast: [['aurelio', 86, 6.6, 'left'], ['berta', 88.4, 6.6, 'up']] }),
  sonno: P({ map: T3, x: 70.4, y: 6.8, dir: 'left', cam: [69, 6], cast: [['pace', 66.4, 5.6, 'down', S1], ['duilio', 62, 5.6, 'down', S1], ['corradi', 74, 7.6, 'up', S1]], prima: C => { C.W.stage.corre = .8; } }),
  cabina2: P({ map: T3, x: 84, y: 7, dir: 'right', cam: [85.6, 6], cast: [['berta', 87, 6.8, 'left']] }),
  neve: P({ map: 'neveT', x: 18, y: 11.8, dir: 'right', cam: [20, 10.4], cast: [['berta', 16.6, 12, 'right']], prima: C => { C.spawn('lupoB', 28, 11.6, 'left', { cre: 'lupoB', id: 'lupoF', solid: 0 }); } }),
  riunione: P({ map: T3, x: 49, y: 7.2, dir: 'down', cam: [49, 6.6], cast: [['zoppi', 46.4, 6, 'right'], ['pace', 44.8, 7, 'right'], ['corradi', 51.4, 7.2, 'left'], ['duilio', 53.4, 6.4, 'left'], ['isabo', 47, 8, 'right'], ['agataT', 45.6, 8, 'right'], ['berta', 55, 7.4, 'left']] }),
  freddo1: P({ map: T3, x: 68.6, y: 6.8, dir: 'right', cam: [71, 6], cast: STUFA, prima: cassa3 }),
  freddo2: P({ map: T3, x: 69.6, y: 6.2, dir: 'right', cam: [72, 6.2], cast: STUFA.map(q => q[0] === 'isabo' ? ['isabo', 74, 7, 'right'] : q), prima: C => { cassa3(C); } }),
  baule: P({ map: T3, x: 67.2, y: 6.6, dir: 'up', cam: [68.6, 5.8], cast: STUFA, prima: cassa3 }),
  bivio: P({ map: T3, x: 84.6, y: 7, dir: 'up', cam: [85, 6], cast: [['berta', 87.6, 6.8, 'left'], ['corradi', 82.4, 7, 'right'], ['duilio', 81.4, 8, 'right'], ['isabo', 83, 8.4, 'up'], ['pace', 80.4, 6.8, 'right']] }),
  casello: P({ map: 'caselloT', x: 8, y: 7.4, dir: 'right', cam: [9, 6.4], cast: [['aurelioB', 11, 7.6, 'left', { ...S1, id: 'aurelio' }], ['duilio', 6.6, 8.2, 'right'], ['isabo', 9.6, 8.9, 'right']] }),
  tutti: P({ map: T3, x: 69, y: 6.9, dir: 'down', cam: [69.4, 6.4], cast: [['aurelioB', 71.6, 5.8, 'left', { ...S1, id: 'aurelio' }], ['tino', 73, 6.4, 'left'], ['berta', 72.8, 7.6, 'left'], ['pace', 66, 5.8, 'right', S1], ['zoppi', 64.4, 7, 'right'], ['duilio', 66.4, 8, 'right'], ['isabo', 70.6, 8, 'left'], ['agataT', 72, 8.2, 'left'], ['corradi', 62.6, 6.6, 'right']] }),
  fuga: P({ map: T3, x: 67, y: 6.9, dir: 'left', cam: [66, 6.4], cast: [['aurelio', 71.6, 5.8, 'left', S1], ['tino', 65, 7.8, 'left'], ['berta', 68.6, 7.6, 'left'], ['pace', 69.6, 5.8, 'left', S1], ['zoppi', 64.4, 6.6, 'left'], ['duilio', 66.4, 8, 'left'], ['isabo', 70.6, 8, 'left'], ['agataT', 72, 8.2, 'left']] }),
  talpa: P({ map: T3, x: 14, y: 6.9, dir: 'left', cam: [10.4, 6.4], cast: [['corradi', 7.6, 7.6, 'right'], ['berta', 15.2, 7.6, 'left'], ['duilio', 15.4, 6, 'left'], ['isabo', 16.6, 6.8, 'left']], prima: C => { C.prop('scavaT', 5, 7); } }),
  ponte: P({ map: 'ponteT', x: 17, y: 12.6, dir: 'right', cam: [18, 10.6], cast: [['corradi', 24.6, 10, 'left'], ['berta', 14.4, 12.4, 'right'], ['duilio', 16, 13.6, 'right'], ['zoppi', 12.6, 13.2, 'right'], ['pace', 11.4, 12.4, 'right'], ['isabo', 13.6, 13.8, 'right'], ['agataT', 10.6, 13.6, 'right'], ['tino', 9.6, 12.6, 'right'], ['aurelio', 8.4, 13.4, 'right', S1]] }),
  crollo: P({ map: 'ponteT2', x: 16.6, y: 12.6, dir: 'right', cam: [20, 10], cast: [['corradi', 18, 13.4, 'right', S1], ['berta', 14.4, 12.4, 'right'], ['duilio', 16.4, 13.9, 'right'], ['zoppi', 12.6, 13.2, 'right'], ['pace', 11.4, 12.4, 'right'], ['isabo', 13.6, 13.8, 'right'], ['agataT', 10.6, 13.6, 'right'], ['tino', 15.4, 12.8, 'right'], ['aurelio', 15, 14.6, 'right', S1]] }),
  testimoni: P({ map: 'ponteT2', x: 11.6, y: 12.8, dir: 'right', cam: [12.4, 11.6], cast: [['corradi', 16.6, 13, 'left', S1], ['duilio', 13.4, 12.6, 'left'], ['zoppi', 9.4, 12.6, 'right'], ['berta', 8, 12.8, 'right'], ['pace', 14.8, 12.6, 'left'], ['isabo', 10.4, 13.6, 'right'], ['agataT', 7, 13.4, 'right'], ['tino', 14.2, 13.6, 'left'], ['aurelio', 15.4, 13.7, 'left', S1]] }),
  cabina3: P({ map: T3, env: 'albaT', x: 84.8, y: 6.6, dir: 'up', cam: [85.6, 6], cast: [['berta', 87.6, 6.8, 'left'], ['zoppi', 82.4, 7.4, 'right']] }),
  dopo: P({ map: 'stazioneT2', x: 19.6, y: 14.6, dir: 'right', cam: [20.4, 12.8], cast: [['aurelio', 17.6, 14.6, 'right', S1]] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const poi = f => async (...a) => { const r = await f(...a); nascondi(C.W); return r; };
  const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; }, join: poi(async (id, lv) => { C.remove(id); await C.join(id, lv); C.spawn(id, C.W.hero.x / T + .5, C.W.hero.y / T - .4, 'left', { solid: 0 }); }), leave: poi(async id => C.leave(id)) });
  C.scene(); muto = true; try { await run(Q); } finally { muto = false; C.post('wave', 0); }
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const IN_TERZA = [T3, 69, 6.9, 'left'];
// Dopo ogni confessione si guarda se è ora di far avanzare la notte
async function avanti(C) {
  C.music(MAPS.trenoT.music); C.save();
  if (!F('freddo1') && R.rotte(1) === 3) return scena(R.freddo1, IN_TERZA)(C);
  if (F('freddo1') && !F('freddo2') && R.rotte(2) === 2) return scena(R.freddo2, IN_TERZA)(C);
}
const accusa = id => async C => { if (R.rotta(id)) return; const prima = !!S.roster.duilio; await R.contesta(C, id); if (!prima && S.roster.duilio) { C.W.ents = C.W.ents.filter(e => e.id !== 'duilio' || e.fol); } if (R.rotta(id)) { veste(C.W); await avanti(C); } else C.save(); };
const guarda = (k, dopo) => async C => { await D(C, R.VISTE[k]); R.impara(C, k); dopo?.(C); veste(C.W); C.save(); };

// ---------------------------------------------------------------- Gli operai a molla di ronda, nell'ultima corsa verso la coda
const RONDE = [['o1', [[43, 6.8], [55, 6.8]], 'operaiT'], ['o2', [[23, 6.8], [35, 6.8]], 'operaiT2']];
function guardie(W) {
  for (const [k, giro, scontro] of RONDE) {
    const stato = S.foes?.['trenoT_' + k]; if (stato === 1) continue; const e = W.add({ look: 'operaioT', id: k, x: giro[0][0], y: giro[0][1], dir: 'right', solid: 0 });
    if (stato === 2) { e.fuori = 1; e.pose = 'sit'; continue; }
    Object.assign(e, { ronda: giro, tappa: 1, passo: 34, still: 1, quando: alleSpalle, verb: 'Sfila la chiavetta' });
    e.talk = async C => { e.fuori = 1; e.mv = false; e.pose = 'sit'; e.quando = () => false; (S.foes ||= {})['trenoT_' + k] = 2; await D(C, `| Cric. La chiavetta sulla schiena viene via in mano. L'operaio finisce il passo, ci ripensa e si siede.\noperaioT n| FINE. TURNO.`); for (const u of gainXp(90, S.roster.emma.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); C.save(); };
    e.scoperto = async w => { const C = w.C; C.scene(); e.face(w.hero.x - e.x, w.hero.y - e.y); await C.emote(k, '!'); await D(C, `operaioT n| ${k === 'o1' ? 'SCAVARE. SCAVARE. SCAVARE.\nemma n| Qui non c\'è niente da scavare!\noperaioT n| ...SCAVARE. VOI.' : 'LAVORO. NON. AUTORIZZATO.\nberta n| Vale anche per te.'}`); await C.battle(scontro); C.music('lama'); (S.foes ||= {})['trenoT_' + k] = 1; C.remove(k); w.grace = w.t + 2.5; C.save(); };
  }
}

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const biglietto = (id, dopo) => async C => { if (S.flags.forati?.[id]) return dopo(C); C.scene(); await SALUTI[id](C); if (R.forati() === 5) C.obj('Tutti i biglietti sono forati. Raggiungi il capotreno, in testa al treno'); C.save(); };
const GENTE = {
  ponteT2(N) {
    if (!F('divisi')) return;
    N('zoppi', 8.4, 12.6, 'right', async C => { if (await C.choose('L\'ispettore soffia sulla penna, per scaldare l\'inchiostro. «Signorina Traversi, il servizio non è finito.»', ['Un ultimo giro, allora', 'Non ancora'])) return; return scena(R.testimoni)(C); });
    N('corradi', 17, 13.6, 'right', turns('tCorr10', `corradi t| L'ho guardato cadere. Pensavo che avrei sentito qualcosa di grande. Ho sentito freddo ai piedi.\nemma n| Quello è un buon segno.\ncorradi n| Sì?\nemma n| Vuol dire che sono ancora qui.`), S1);
    N('pace', 14.8, 12.4, 'left', turns('tPace10', `pace f| Il Generale ha avuto più coraggio di tutti. Ha dormito per tutta la discesa.`));
    N('agataT', 7, 14, 'right', turns('tAgata10', `agataT n| Ho tirato un freno. Con le mani. Guardi: una vescica.\n| La mostra come si mostra un anello.`));
    N('tino', 13.4, 14.2, 'up', turns('tTino10', `tino n| Papà avrà sentito il botto. Si sarà spaventato.\nemma n| Quando arrivi gli dici che eri dalla parte giusta.\ntino f| Glielo dico io per primo!`));
    N('aurelio', 15.6, 14.4, 'left', turns('tAur10', `aurelio n| Quarant'anni di questa linea, e l'alba dal ponte non l'avevo mai vista. A quest'ora ero sempre in orario da un'altra parte.`), S1);
  },
  stazioneT(N) {
    N('nonna', 20, 14.6, 'up', turns('tNonna', `nonna n| Sono venuta a salutare il treno. Mio marito l'ho conosciuto qui. Io salivo, lui scendeva. Abbiamo perso la coincidenza tutti e due.`, `nonna n| Domani che cosa saluto?`));
    N('contadino', 15.6, 13, 'right', turns('tCont', `contadino n| Io devo spedire un maiale a Cima Brina. Mi hanno detto domani.\nemma n| Domani non c'è il treno.\ncontadino n| Il maiale non lo sa.`, `contadino n| Lo porto a piedi. Ci conosceremo meglio.`));
    N('bimbo', 30, 13.4, 'left', turns('tBimbo', `bimbo n| Fischi tu? Il fischio, lo fai tu?\nemma n| Non lo so. Spero.\nbimbo n| Se non sai fischiare non sei una vera controllora.`, `bimbo n| Il treno passa sul ponte e poi dietro la montagna. Dopo non si vede più. Secondo me finisce lì.`), { wander: 1.4 });
    N('mercante', 37, 13.4, 'left', turns('tMerc', `mercante n| Castagne! Le ultime della linea! ...Lo dico tutti gli anni, ma stavolta è vero, e non le compra nessuno.`, `mercante n| Un sacchetto per Berta. Glielo dica che è da parte di nessuno.`));
  },
  trenoT(N) {
    if (F('fuga') || F('chiave')) { if (F('fuga')) { N('aurelio', 71.6, 5.8, 'left', talk(`aurelio n| Io sorveglio la stufa. Dà meno ordini della gamba.`), S1); N('pace', 69.6, 5.8, 'left', talk(`pace n| Vada, vada. Il Generale tiene la posizione.`), S1); N('tino', 64.9, 5.4, 'down', talk(`tino n| Il dottore mi aveva dato una mentina. Gliela posso ridare?`)); N('zoppi', 63.6, 5.6, 'down', talk(`zoppi n| Per la Talpa a bordo ci vuole il modulo undici. Lui non l'ha compilato. Glielo dica.`)); } else if (F('casello')) {
      N('aurelio', 71.6, 5.8, 'left', async C => { if (await C.choose('Aurelio si calca il berretto. «Ci sono tutti, Rossetti. Quando vuole.»', ['«Signori, un momento di attenzione.»', 'Non ancora'])) return; return scena(R.domande, [T3, 66, 7, 'left'])(C); }, S1);
      N('tino', 73, 6.4, 'left', turns('tTino9', `tino n| Gliel'ho custodita bene, la chiave?\naurelio n| Benissimo. Fin troppo.`, `tino n| Non mi mandate a letto, vero? Io servo.`)); N('berta', 74.6, 7.8, 'left', turns('tBerta9', `berta n| Il fuoco tiene. Poco, ma tiene.\nemma n| E lei?\nberta n| Anche.`)); N('pace', 66, 5.8, 'right', turns('tPace9', `pace n| Ha la faccia di una che ha finito di fare i conti, cara. Il Generale la riconosce subito, quella faccia.`), S1);
      N('zoppi', 64.4, 5.6, 'down', turns('tZoppi9', `zoppi n| Un capotreno che abbandona il treno. Ci vorrebbe un verbale.\nemma n| È andato a guardare una lampada.\nzoppi n| Allora ci vuole un verbale di ringraziamento. Non so se esiste il modulo.`)); N('agataT', 72, 8.2, 'left', turns('tAgata9', `agataT n| Isabò è uscita con la neve e io no. Le ho tenuto caldo il posto. Ci ho messo la tazza.`)); N('corradi', 62.6, 6.6, 'right', turns('tCorradi9', `corradi f| Il signor Aurelio, che sollievo. Allora possiamo ripartire.\nemma n| Fra poco.\ncorradi n| Fra poco. Certo.\n| Guarda fuori dal finestrino, dalla parte del ponte.`));
    } return; }
    if (!F('fermo8')) {
      N('pace', 66.4, 5.6, 'down', biglietto('pace', talk(`pace n| Il Generale ha detto che lei farà strada. Anzi, binario.`)), S1); N('duilio', 62, 5.6, 'down', biglietto('duilio', talk(`duilio n| Quanto manca?\nemma n| Non siamo ancora partiti.\nduilio n| Ah. Meglio.`)), S1); N('corradi', 74, 7.6, 'left', biglietto('corradi', talk(`corradi f| Si parte in orario, spero. Io sono un uomo puntuale.`)));
      N('zoppi', 47, 6, 'down', biglietto('zoppi', talk(`zoppi n| Il lampadario oscilla di due gradi. A treno fermo.`))); N('isabo', 26.6, 6, 'down', biglietto('isabo', talk(`isabo n| La contessa gradirebbe un tè. Anche la cameriera.`))); N('agataT', 24, 5.8, 'down', biglietto('isabo', talk(`agataT n| Questi vestiti pizzicano! ...Dice la contessa. Dei miei.`)), S1);
      N('aurelio', 86, 6.6, 'left', async C => { if (R.forati() < 5) return D(C, `aurelio n| Ne mancano ${5 - R.forati()}. Con calma. Un biglietto è una promessa: non si promette di corsa.`); return scena(async Q => { await R.partenza(Q); }, [T3, 52, 7, 'left'])(C); }); N('berta', 88.4, 6.6, 'up', turns('tBerta', `berta n| Non toccare la valvola rossa.\nemma n| E quella verde?\nberta n| È rossa anche quella. È vecchia.`, `berta n| Buonasera, Gino.\n| Lo dice a un pezzo di carbone. Poi lo mette nel fuoco.`)); return;
    }
    const f1 = F('freddo1'), f2 = F('freddo2'), x = (a, b) => f1 ? b : a;
    if (!S.roster.duilio) N('duilio', 62, 5.6, 'down', accusa('duilio'), S1);
    N('pace', ...(f1 ? [74.4, 5.6] : [66.4, 5.6]), 'down', turns('tPace' + (f2 ? 2 : f1 ? 1 : 0), ...(f2 ? [`pace n| Quel povero baule. Ha fame, si sente.`] : f1 ? [`pace n| Il Generale ha cantato mezzanotte quando l'orologio diceva altro. Io l'ho detto. Ma quando parlo io, tutti ascoltano la gallina, e quando canta la gallina, tutti guardano l'orologio.`, `pace n| La Berta ha pianto, stasera. Diceva che era il fumo. Il fumo va dall'altra parte.`] : [`pace n| Il soldatino ha la sacca pesante, per uno che torna in caserma. Lassù gli danno tutto. Che cosa si porterà?`, `pace n| La contessa ha le mani rovinate. La cameriera le ha lisce come il burro. Io lo dico, poi veda lei.`, `pace n| Ho chiesto al dottore qualcosa per il ginocchio. Mi ha dato una mentina e mi ha detto che ho le caviglie in bolla.`])), S1);
    N('zoppi', ...(f1 ? [72.2, 8] : [47, 6]), 'down', f1 ? C => R.rotta('zoppi') ? talk(`zoppi n| Ho rimesso a posto tutti gli orologi. Adesso siamo in ritardo ufficialmente.`)(C) : accusa('zoppi')(C) : talk(BUGIE.zoppi.dice));
    N('isabo', ...x([26.6, 6], [72.4, 5.6]), 'down', C => R.rotta('isabo') ? turns('tIsa', `isabo n| Quindici anni in piedi, e il primo giorno che mi siedo si ferma il treno.`, `isabo n| Se le serve qualcuno che sappia fare le cose, signorina, io le so fare quasi tutte.`)(C) : accusa('isabo')(C)); N('agataT', ...x([24, 5.8], [71, 5.8]), 'down', C => R.rotta('isabo') ? talk(`agataT f| Ho lavato una tazza! Da sola! Il manico c'era già staccato.`)(C) : accusa('isabo')(C), S1);
  },
  neveT() {}, caselloT() {},
};
function veste(W) {
  if (W.map !== 'trenoT') return; const st = W.stage, act = (p, l, run) => { if (p) p.act = { l, run }; }, p = id => st.prop(id), indaga = F('fermo8') && !F('chiave'), f1 = F('freddo1'), f2 = F('freddo2');
  for (const id of ['retina', 'te', 'panca3', 'orologio', 'carbone', 'caldaia', 'baule', 'casse', 'divano1']) if (p(id)) p(id).act = null;
  if (muto) return;
  if (!F('fermo8')) return act(p('baule'), 'Guarda', C => SALUTI.tino(C));
  if (F('fuga')) return;
  if (!indaga) return;
  const berta = async C => { if (R.rotta('berta')) return D(C, `berta n| Gino numero due. Salutalo.`); return f1 ? accusa('berta')(C) : D(C, BUGIE.berta.dice); };
  if (!S.party.includes('berta')) { if (!W.ents.some(e => e.id === 'berta')) W.add({ look: 'berta', x: 87, y: 6.8, dir: 'up', talk: berta }); } else act(p('caldaia'), 'Parla con Berta', berta);
  if (f2) return act(p('bauleN'), 'Ascolta', scena(R.baule, ['neveT', 16, 13.2, 'right']));
  if (!R.sa('valigia')) act(p('retina'), 'Guarda i bagagli', guarda('valigia'));
  if (!R.sa('borsa')) act(p('panca3'), 'Guarda sotto la panca', guarda('borsa')); else if (!R.rotta('corradi')) act(p('panca3'), 'Parla con il dottore', accusa('corradi'));
  if (!f1) {
    if (!R.sa('tazza')) act(p('te'), 'Guarda il servizio da tè', async C => { C.scene(); await R.valletti(C); const tolto = !S.party.includes('berta') && S.party.length < 4; if (tolto) S.party.push('berta'); await C.battle('vallettiT'); if (tolto) S.party = S.party.filter(k => k !== 'berta'); C.music('lume'); await D(C, R.VALLETTI2); R.impara(C, 'tazza'); veste(C.W); C.save(); });
    act(p('casse'), 'Guarda le casse', C => D(C, `| «Compagnia delle Strade Ferrate. Macchinari in restituzione.» Sei casse alte come un uomo.\n| Da una fessura si vede un piede di ferro. Un altro. E qualcosa con un muso d'acciaio, a spirale.\nemma n| Che cos'è?\ncorradi n| Ah... non saprei. Roba da ingegneri.`));
    act(p('orologio'), 'Guarda l\'orologio', C => D(C, `| Mezzanotte meno dieci. Il Generale ha cantato la mezzanotte mezz'ora fa.\n| Una gallina può sbagliare. Emma scrive lo stesso: «Gallina?»`));
    act(p('carbone'), 'Guarda il carbone', C => D(C, `| Sacchi di carbone, in fila. Sul registro c'è scritto quanti ne servono per ogni chilometro. Emma lo mette da parte: adesso c'è troppo da fare.`));
  } else {
    if (!R.sa('orologio')) act(p('orologio'), 'Guarda l\'orologio', guarda('orologio')); if (!R.sa('sacchi')) act(p('carbone'), 'Conta i sacchi', guarda('sacchi'));
  }
}
const VESTE = {
  trenoT(st, act, W) {
    if (F('freddo1') && !F('fuga')) { const x = F('freddo2') ? 58 : 38; st.addProp('portaT', x, 6); st.addProp('portaT', x, 7); if (!muto) { const b = st.prop('baule'); if (b) b.act = null; st.addProp('bauleT', 67, 5, { id: 'bauleN' }); } }
    if (F('fuga') && !muto) { st.addProp('portaT', 18, 6, { id: 'coda' }); st.addProp('portaT', 18, 7, { id: 'coda2' }); for (const id of ['coda', 'coda2']) act(st.prop(id), 'Entra nel bagagliaio', async C => { if (await C.choose('Dall\'altra parte, qualcosa di grosso gira. Quando si entra non si torna indietro.', ['Biglietto, prego', 'Non ancora'])) return; return scena(R.talpa, ['ponteT2', 11.6, 12.8, 'right'])(C); }); guardie(W); }
    veste(W);
  },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? (m === 'trenoT' && F('fuga') ? 'lama' : null) : una.music?.(m); STORY.env = m => qui() ? (m === 'trenoT' && F('freddo1') ? 'freddoT' : null) : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); R.nomi(); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C);
  if (act === 'sali') { await C.fade(1, 260); C.sfx('door'); C.goto(T3, 61, 7, 'right'); C.save(); return C.fade(0, 300); }
  if (act === 'casello') return scena(R.casello, IN_TERZA)(C);
};
Object.assign(CARTELLI, {
  stazioneT: [`| «Valfredda. Partenze: una. Arrivi: si vedrà.» Sotto, una striscia di carta incollata: «Da domani: nessuna.» La colla è ancora fresca.`],
  stazioneT2: [`| «Valfredda.» Il resto della scritta è stato tolto, con cura, e messo via.`],
  neveT: [`| «Casello Nove. Fermata a richiesta. Richiedere con garbo.»`],
});
Object.assign(OSSERVA, {
  stazioneT: { panca: [`| Una targhetta: «Dono di chi ha aspettato.»`], bracere: [`| Un braciere acceso. Qualcuno ci ha messo a scaldare un paio di guanti. Spaiati.`], carrelloT: [`| Un carrello a mano, di quelli che corrono sui binari se si spinge in due. Se si spinge da soli, gira in tondo.`] },
  trenoT: { letto: [`| Una cuccetta di prima classe. Il cuscino ha ricamato sopra «Riposi». Ha il tono di un ordine.`], divanoT: [`| Velluto rosso. Chi ci si siede si sente subito più importante e un po' più scomodo.`, `| Sul bracciolo, una fila di spilli messi in ordine di altezza. Lavoro di qualcuno che non sa stare senza far niente.`], stufa: [`| La stufa del ristorante. Un cartello: «Non alimentare con i menù».`, `| La stufa di terza classe. È grande come un secchio e si dà un sacco di arie.`], bancone: [`| Il menù del giorno: minestra. Il menù di domani: qualcuno ha cancellato «domani».`], caldaiaT1: [`| L'Ostinata. Sulla targa, sotto il numero di matricola, qualcuno ha inciso con un chiodo: «Brava».`], leveT: [`| Quattro leve e un buco per la chiave. Ogni leva è consumata nella forma della stessa mano.`] },
  neveT: { lanterna: [`| Una lanterna di linea. Dentro resta un dito d'olio. Qualcuno, stanotte, l'ha accesa passando.`, `| Un'altra lanterna accesa. Accanto, nella neve, una riga lunga, come di una gamba trascinata.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.nord = async W => { addMember('emma', 3); healAll(); W.enter('stazioneT', 24, 12.6, 'right', true); return W.run(scena(R.banchina, ['stazioneT', 25, 12.8, 'down'])); };
export { VAGONI };
