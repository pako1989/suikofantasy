// Secondo incarico del capitolo 4, finché Mela è solo un'eco: la porta del maestro. Le regole comuni sono in incarichi.js, l'ascolto in ../melodia.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: Goran fa cardini e non più spade; Jun non ricorda Saya, le mani invece ricordano; a scuola vivevano in due (story49.js). La porta resta alla Rocca (portaJ).
// `VERSO` è come canta aprendosi; chiudendosi è lo stesso, al contrario: lo deve capire chi gioca.
import { S } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { melodia, NOTE } from '../melodia.js';
import { palco, regia } from './scene3.js';
import { INCARICHI, affida, corso, fatto, stato, rifai, VESTI } from './incarichi.js';

const c4 = () => F('cap4') && F('jun') && F('goran') && F('saya'), aperto = () => c4() && !F('melaSalva') && !F('cento');
const NOTTI = { dp_brande: 'Conta le brande dei soldati.', dp_ciotole: 'Mette in fila le ciotole.', dp_scarpe: 'Raddrizza le scarpe dei bambini.' }, sentiti = () => Object.keys(NOTTI).filter(F).length;
export const VERSO = [2, 3, 4, 0], CHIUDE = [...VERSO].reverse();
INCARICHI.push({ id: 'porta', t: 'Una porta che canta', cap: 4, dove: 'Rocca Sommersa', premio: 'una serratura', aperto,
  ora: () => F('dp_porta') ? 'La porta è in piedi, contro la roccia a est della Rocca, vicino alla strada per la Selva. Manca solo il maestro Jun: bisogna dirglielo.' : sentiti() === 3 ? `Di notte il maestro Jun fa sempre lo stesso giro. ${Object.values(NOTTI).join(' ')} Tornare all'incudine, da Goran.` : F('dp_fucina') ? `Goran prepara i cardini, e vuole sapere dove va il maestro, di notte. Chiedere a chi è sveglio: il sergente Holt, l'oste, Sara. ${Object.keys(NOTTI).filter(F).map(k => NOTTI[k]).join(' ')}`.trim() : 'Di notte il maestro Jun si perde fra le tende. Vorrebbe una porta sua, da riconoscere. Di porte se ne intende Goran: all\'incudine, a ovest della Rocca.',
  poi: () => S.flags.dp_scelta === 2 ? 'Il maestro Jun ha una porta che canta. La sera conta fino a due, e poi la accosta.' : 'Il maestro Jun ha una porta che canta. Saya rientra ogni sera, e ogni sera lui dice che è un bel nome.' });
ITEMS.serraG = { name: 'Serratura di Goran', slot: 'acc', mod: { dif: 14, pv: 40 }, price: 0, d: 'Difesa +14, PV massimi +40. Lucida, pesante, perfetta. Il buco per la chiave non c\'è.' };

const canta = async (C, L) => { for (const i of L) { Audio.nota(NOTE[i]); await C.wait(380); } };
const ascolto = async (C, L, t, o) => { ui.endSay?.(); const e = await melodia(L, t, o); if (e !== null) S.flags.dpN = (S.flags.dpN || 0) + e; return e; };
// Goran e Saya possono essere in squadra o no
const posto = (k, x, y, d) => C => { if (S.party.includes(k)) C.place(k, x, y, d); }, due = (g, s) => C => { posto('goran', ...g)(C); posto('saya', ...s)(C); };
const via = C => { C.W.stage.props = C.W.stage.props.filter(p => !(p.k === 'barile' && Math.abs(p.x / T - 30.1) < 1) && !(p.k === 'sasso' && Math.abs(p.x / T - 30.5) < 1)); };
const G1 = [10.4, 17.6, 'right'], S1 = [14.4, 17.2, 'left'], G2 = [27.2, 12.4, 'right'], S2 = [28.8, 13.4, 'right'];
const PALCO = {
  fucina: palco({ map: 'rocca', x: 13.4, y: 19, dir: 'up', buio: 1, cam: [12.6, 17], altri: [['goran', ...G1], ['saya', ...S1]], prima: due(G1, S1) }),
  notte: palco({ map: 'rocca', x: 28, y: 15, dir: 'right', buio: 1, env: 'roccaN', cam: [29.8, 12.6], altri: [['goran', ...G2], ['saya', ...S2]], prima: C => { due(G2, S2)(C); via(C); } }),
};
const SCENE = [
  { id: 'fucina', run: async C => {
    await PALCO.fucina(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| Saya è in piedi davanti all'incudine, con le mani lungo i fianchi. Ha gli occhi di chi dorme a pezzi.
saya n| Mi scusi. Mi servirebbe una serratura. Piccola.
goran n| Per cosa.
saya n| Per una porta.
goran n| Che porta.
saya t| Non c'è ancora. Volevo cominciare dalla parte difficile.
@wait 300
goran n| Chiave dentro o chiave fuori.
| Saya guarda l'incudine per un tempo che sembra lunghissimo.
saya c| Fuori.
| Goran posa il martello. Lo posa piano, e di solito non lo fa.
goran n| No.`);
    await D(C, `saya t| Il maestro esce tutte le notti. Da nove notti. L'ho trovato in cucina, alla cascata, una volta sulla strada, senza scarpe.
saya t| Non lascia impronte. Se una notte mi sveglio tardi, non so nemmeno da che parte cominciare.
goran n| Chiusa da fuori ha un altro nome.
saya c| Lo so. Per questo l'ho chiesta piano.
@wait 500
aren n| Ce l'ha chiesta lui, una porta. Dice che le mani le riconoscono.
goran n| Quale.
aren n| Quale che cosa?
goran n| Quale porta. Riconoscono.
| Ci pensano in due. Poi Saya alza la testa.
saya s| Quella della scuola. Era vecchia, e faceva un verso. Tre note che salivano, e una bassa. Come se avesse cambiato idea.
saya n| Il maestro non l'ha mai oliata. Diceva: «Così so chi torna.»`);
    await D(C, `goran n| Fammela sentire.
saya s| Io? Io non canto. Le chiedo scusa in anticipo.
| Goran prende cinque cardini dal mucchio, li appende in fila a uno spago e le mette in mano un chiodo.
goran n| Batti.
| Saya prova un cardine. Scuote la testa. Ne prova un altro. Al quarto tentativo smette di chiedere scusa. Al settimo sorride.`);
    if (await ascolto(C, VERSO, 'La porta della scuola') === null) { await D(C, `saya n| Mi scusi. L'ho fatta confusa. Quando vuole, ricomincio.`); return false; }
    await D(C, `saya c| È lei.
saya c| È pomeriggio. C'è il riso sul fuoco, e io sono in ritardo.
@wait 700
goran n| Due giorni.
aren s| Per una porta sola?
goran n| Per sbagliarla giusta. I miei cardini non cantano.
| Riprende il martello. Poi si ferma, con il braccio a metà.
goran n| Di notte. Dove va.
saya n| Dappertutto.
goran n| Nessuno va dappertutto. Chiedete.`); set('dp_fucina');
  } },
  { id: 'cardini', run: async C => {
    await PALCO.fucina(C); C.prop('portaJ', 9, 19.2); C.music('memoria'); await C.fade(0, 500);
    await D(C, `| La porta è appoggiata accanto alla fornace. È di quercia, piccola, un po' storta. Goran ci gira intorno come si gira intorno a un cane che si è appena comprato.
goran n| Allora. Dove va.`);
    const r = await C.choose('Che cosa cerca il maestro Jun, di notte?', ['«Il suo letto. Le tende sono tutte uguali.»', '«Qualcuno che deve ancora rientrare.»', '«La campana. Quella che ha sentito solo lui.»']);
    await D(C, `${['goran n| Il letto non si conta.\naren n| ...No. Infatti lui conta.', 'goran n| Ah.\naren n| Fa la conta. Tutte le notti la stessa.', 'saya n| La campana era lontana. Lui guarda dentro le tende.\naren n| Dentro. È vero. Conta chi c\'è.'][r]}
aren n| Le brande, le ciotole, le scarpe. Poi si ferma e guarda la strada. Come se il numero non tornasse mai.
@wait 700
| Saya non chiede scusa. Si è messa una mano sulla manica, dove tiene la lista.
saya t| A scuola eravamo in due. La sera faceva la conta lo stesso. Diceva «uno», ad alta voce. Poi guardava la porta.
goran n| E tu.
saya c| Io ero in cortile, al buio. Provavo la mossa che non mi veniva. Rientravo quando pensavo che dormisse.
@wait 500
goran n| E adesso. Di notte. Tu dove sei.
saya n| Fuori. A cercare lui.
@wait 900
goran n| Ecco.
@emote saya !
saya s| ...Oh.`);
    await D(C, `| Per un po' si sente solo la fornace.
goran n| Aprendo va bene. Chiudendo non so.
saya n| Chiudendo era la stessa cosa, al contrario. Per questo non sono mai riuscita a uscire di nascosto.
| Goran porge ad Aren il chiodo.
goran n| Tu hai orecchio. Prova.`);
    const e = await ascolto(C, CHIUDE, 'La stessa, al contrario', { memoria: 1 }); if (e === null) { await D(C, `goran n| Dopo.\n| Rimette i cardini in fila. Non ha fretta. Non ne ha mai avuta.`); return false; }
    await D(C, `${e ? 'goran n| Una nota zoppica.\nsaya f| Zoppicava anche quella vera.\ngoran n| Allora la lascio.' : 'goran f| Stona giusto.'}
| Si carica la porta sulla schiena, con il telaio e tutto, e attraversa la Rocca. La gente si sposta. Un bambino bussa, mentre passa.
goran n| Avanti.
bimbo r| Ha detto «avanti»!`); set('dp_porta');
  } },
  { id: 'notte', run: async C => {
    await PALCO.notte(C); C.music('ninna'); await C.fade(0, 900);
    await D(C, `| È notte. La porta sta in piedi contro la roccia, dove comincia la strada della Selva. Dietro ci sono una nicchia, una stuoia e una coperta di troppo.
saya n| Non ha la serratura.
goran n| No.
saya t| E se stanotte esce?
goran n| Canta.`);
    C.spawn('jun', 33.6, 11.6, 'left'); await C.walk('jun', 30.8, 12.2, 42); C.face('jun', 'up');
    await D(C, `| Il maestro arriva senza rumore, con i piedi nudi. Guarda la porta. Non sembra sapere che cosa sia.
| Poi alza la mano, e la mano lo sa.`);
    await canta(C, VERSO); await C.wait(700);
    await D(C, `| Tre note che salgono, e una bassa. Le spalle del vecchio scendono di due dita.
jun f| Ah. Eccola.
| Non entra. Si gira verso il buio, e aspetta.
jun n| Uno.
@wait 1300
| Saya ha smesso di respirare. Guarda Aren. Non sa come si fa.`);
    const r = await C.choose('Il maestro tiene la porta aperta, e guarda la strada.', ['«Gli dica come si chiama.»', '«Non dica niente. Rientri.»']); set('dp_scelta', r + 1);
    if (!r) { await C.walk('saya', 29.4, 12.6, 55); C.face('saya', 'right'); C.face('jun', 'left'); await D(C, `saya n| Saya.
jun f| Che bel nome.
@wait 500
jun n| Sei in ritardo, Saya.
saya t| Sì, maestro.
| Lui le guarda i piedi. Poi il cortile che non c'è.
jun n| Hai il tallone sporco di terra. L'hai pestata ancora.
@wait 700
saya c| Mi scusi. Domani mi viene.
jun n| Lo dici sempre.
@emote saya !
| Nessuno gliel'ha mai raccontato. Non sa nemmeno di averlo detto.
jun f| Due.`); }
    else { await D(C, `| Saya si toglie le scarpe. Le posa accanto alla soglia, una vicina all'altra, con la punta verso la strada.`); await C.walk('saya', 29.8, 12.4, 45); C.face('saya', 'up'); C.prop('scarpeJ', 31.9, 11.5); await D(C, `| Gli passa davanti piano, con la testa bassa, come si passa a dodici anni quando si è fatto tardi.
@wait 600
| Il maestro guarda le scarpe. Ne raddrizza una, col piede. Poi annuisce, e per la prima volta da nove notti smette di guardare la strada.
jun f| Due.
@wait 700
saya c| ...Buonanotte, maestro.
jun n| Buonanotte. C'è del riso, se hai fame. Credo.`); }
    await C.fade(1, 500); C.W.get('jun').hidden = true; C.W.get('saya').hidden = true; await C.fade(0, 500); await canta(C, CHIUDE);
    await D(C, `| La porta si accosta. Una nota bassa, e tre che scendono.
@wait 700
aren n| Goran. La serratura che ti aveva chiesto...
goran n| Fatta.
| La tira fuori dal grembiule. È lucida, pesante, perfetta. Aren la gira da tutte le parti.
aren s| Non c'è il buco per la chiave.
goran f| No.`);
    await C.fade(1, 700); C.env(STORY.env('rocca') || 'rocca'); const g = C.W.get('goran'); if (g) g.hidden = true; if (!r) C.prop('scarpeJ', 31.9, 11.5); C.prop('scarpeJ', 33, 11.5); await C.wait(400); await C.fade(0, 800);
    await D(C, `| La mattina dopo, davanti alla porta, ci sono due paia di scarpe. Saya si sveglia a mezzogiorno. Nessuno l'ha chiamata: sapevano tutti dov'era.`);
  } },
];
const scena = regia(SCENE), LUOGO = { fucina: ['rocca', 13.4, 19, 'up'], notte: ['rocca', 24.8, 19.4, 'right'] };
const jun = sempre => affida('porta', `jun n| Buongiorno. Posso farle una domanda sciocca?
aren n| Certo.
jun n| Lei sa dove abito?
@wait 400
aren s| ...Qui. Alla Rocca.
jun f| Questo me l'hanno detto. Ma la notte esco, e le tende sono tutte uguali. Stamattina mi sono svegliato in mezzo alle rape. Sono state gentili.
jun t| C'è una signorina che viene sempre a cercarmi. Dice che passava di lì. Ha gli occhi molto stanchi.
jun n| Se ci fosse una porta, la riconoscerei. Credo. Le mani si ricordano delle porte.`, `jun f| Grazie. Il signore grande, quello col martello, secondo me se ne intende.`, `jun n| Non si preoccupi. Le rape hanno detto che posso tornare.`,
  () => F('dp_fucina') ? `jun n| Hanno preso le misure della mia mano. Per una maniglia. Non me l'aveva mai chiesto nessuno, che misura ho.` : `jun n| Il signore col martello è laggiù, a ovest. Io intanto spazzo. Così, se arriva una porta, è pulito.`,
  () => F('dp_porta'), async C => {
    if (!F('dp_scelta')) { await D(C, `jun n| Mi hanno detto che stasera provo una porta. Spero di farle una buona impressione.`); await scena('notte', ...LUOGO.notte)(C); C.scene(); }
    C.give('serraG', 1); if (!S.flags.dpN) C.give('pozione5', 1); return true;
  }, async C => { if (!fatto('porta') || F('dp_dopo') || F('cap5')) return sempre(C); C.scene(); await D(C, `jun f| Ho una porta. Canta. La sera entra una signorina con il tallone sporco di terra, e allora la chiudo.
jun n| Prima che arrivi non ho sonno. È strano. Dopo sì.`); set('dp_dopo'); C.save(); });
const TESTI = {
  sergente: ['dp_brande', `sergente n| Il maestro? Passa al secondo turno di guardia. Alza il telo dei soldati e conta le brande, col dito.
sergente n| «Quattordici», dice. Siamo quattordici. È esatto. Io ci metto il doppio.
sergente t| Poi però non se ne va. Guarda la strada, come se ne aspettasse un altro.`],
  oste: ['dp_ciotole', `oste n| Da me entra a locanda chiusa. Mette in fila le ciotole, una per una, senza fare rumore.
oste n| L'ultima se la tiene in mano. Gli ho chiesto: aspetta qualcuno? Mi ha detto: «È tardi. Di solito ha fame.»
oste t| Gliene ho lasciata una piena. La mattina era ancora piena, ma con un piatto sopra, per tenerla calda.`],
  donna: ['dp_scarpe', `donna n| Viene dove dormono i bambini. Non ne ha mai svegliato uno. Guarda le scarpe.
donna n| Le raddrizza tutte, in fila, con la punta verso fuori. Poi torna indietro e le riconta.
donna t| Le conto anch'io, la sera. So che faccia si fa quando ne manca un paio.`],
};

const una = { npcs: STORY.npcs };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia || m !== 'rocca' || !c4()) return L; const trova = k => L.find(q => (q.id || q.look) === k), j = trova('jun');
  if (j) { j.segno = aperto() && (!stato('porta') || corso('porta') && F('dp_porta')); j.talk = jun(j.talk); }
  if (aperto() && corso('porta') && F('dp_fucina') && !F('dp_porta')) for (const k in TESTI) { const n = trova(k), [f, t] = TESTI[k]; if (!n || F(f)) continue; n.segno = 1; n.talk = async C => { C.scene(); await D(C, t); set(f); Audio.sfx('ok'); ui.toast(`Di notte: <b>${NOTTI[f].replace(/\.$/, '')}</b>`); C.save(); rifai(C); }; }
  return L;
};
VESTI.push((m, W) => {
  if (m !== 'rocca') return; const st = W.stage, ora = c4() && aperto() && corso('porta') && !F('dp_porta') && (!F('dp_fucina') || sentiti() === 3), inc = st.prop('incudineJ') || st.props.find(p => p.k === 'incudine');
  if ((F('dp_porta') || fatto('porta')) && !st.prop('portaJ')) { const p = st.addProp('portaJ', 30.4, 10.6, { id: 'portaJ' }); p.act = { l: 'Bussa', run: async C => { C.scene(); await canta(C, VERSO); await D(C, F('dp_scelta') ? `| Tre note che salgono, e una bassa. Dentro c'è una stuoia, una coperta e una scodella pulita. La porta non ha serratura.` : `| Goran l'ha piantata dritta. Cioè, un po' storta: come doveva essere.`); } }; }
  if (!inc) return; if (ora) { if (!inc.primaJ) { inc.primaJ = [inc.act]; inc.act = { l: 'Goran', run: async C => scena(F('dp_fucina') ? 'cardini' : 'fucina', ...LUOGO.fucina)(C) }; } inc.segno = 1; } else if (inc.primaJ) { inc.act = inc.primaJ[0]; inc.primaJ = 0; inc.segno = 0; }
});

// Più avanti, al falò: due che dicono di passare di lì
CHATS.push({ id: 'dPorta', t: 'Passavo di lì', who: ['saya', 'goran'], if: () => fatto('porta') && !F('cap5'), con: { i_porta: 2, cap5: false }, txt: `goran n| Dorme?
saya f| Sei ore. Io sette. Mi sono scusata con il sole.
goran n| E la porta.
saya n| Canta.
goran n| Stona.
saya f| Sì. Grazie.
@wait 400
| Goran si alza per andare via. Fa due passi. Torna indietro.
goran n| Undici anni di cardini. Muti. Li provavo una volta, e poi più.
goran t| Non pensavo che qualcuno li ascoltasse.
saya n| Vuole sentirla? Rientro quando si spengono le torce. Il maestro dice «uno», e poi lei canta.
goran n| Magari passo di lì.
@wait 500
saya f| Anch'io dicevo sempre così.` });
