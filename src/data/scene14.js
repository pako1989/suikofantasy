// Sette giorni a Borgo Sale: dove e quando succedono le scene di story14.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp, stats } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { T } from '../util.js';
import { STORY, D, F, turns } from './story.js';
import './scene13.js';
import { palco } from './scene3.js';
import './looks14.js';
import './chars14.js';
import '../coreo14.js';
import './maps14.js';
import * as R from './story14.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { MAPS } from './maps.js';
const { PALCHI14, NOMI14, so, oggi, giorno, sett, fatte } = R;
Object.assign(STORY.names, NOMI14);
const qui = () => S.storia === 'borgo';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => ({ ...o }), B = 'borgoQ', S1 = { pose: 'sit' };
// Il cast può dipendere da quello che è già successo in settimana
const pronto = o => async C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: C => { nascondi(C.W); o.prima?.(C); } })(C);
const Q = {
  molo: P({ map: B, x: 9, y: 25, dir: 'up', cam: [10, 21.6], cast: [['pepaQ', 9.4, 19.8, 'down']] }),
  posta: P({ map: 'postaQ', x: 6.6, y: 7.8, cam: [7, 6] }),
  salina: P({ map: 'salinaQ', x: 13.6, y: 11.4, dir: 'right', cam: [14.7, 10.4], cast: [['marisol', 15.8, 11.2, 'left']] }),
  forno: P({ map: 'fornoQ', x: 6, y: 8, dir: 'up', cam: [7, 6], cast: () => [['ersiliaQ', 7.6, 6.6, 'down'], ...(oggi('marisol') ? [['marisol', 9.4, 8.4, 'left']] : [])] }),
  baldo: P({ map: B, x: 31.4, y: 24, dir: 'right', cam: [32.6, 23.4], cast: [['baldoQ', 33, 25, 'left']] }),
  nestore: P({ map: B, x: 41.6, y: 21.8, dir: 'right', cam: [42, 20], cast: () => [['nestoreQ', 43.4, 21.8, 'left'], ...(oggi('baldo') ? [['baldoQ', 39.4, 21.8, 'right']] : [])] }),
  quirino: P({ map: 'chiuseQ', x: 14, y: 13.4, cam: [14, 10.6], cast: [['quirino', 14.2, 9.4, 'down']] }),
  olimpia: P({ map: 'comuneQ', x: 6, y: 8.6, cam: [7.4, 6.4], cast: () => [['olimpiaQ', 6, 5, 'down'], ...(oggi('quirino') ? [['quirino', 8, 8.6, 'up']] : [])] }),
  sagra: P({ map: B, env: 'festa', x: 22, y: 19.4, dir: 'down', cam: [23, 19], cast: () => so('marea') ? [['pepaQ', 24, 19.6, 'left']] : [['pepaQ', 24, 19.6, 'left'], ['olimpiaQ', 25.4, 18.4, 'left'], ['quirino', 25.2, 21, 'left'], ['ersiliaQ', 20.4, 18.2, 'right'], ['anziano', 20.2, 20.6, 'right'], ['donna', 22.4, 21.4, 'up']], prima: C => { for (const x of [16, 20.4, 26, 30]) { C.prop('corda', x, 17.4, { nofoot: 1 }); C.prop('lanterna', x + 1.4, 21.6); } } }),
  manopole: P({ map: 'chiuseQ', x: 18, y: 9.2, dir: 'left', cam: [16.8, 7.6], cast: [['quirino', 18.1, 7, 'down'], ['marisol', 14.3, 7, 'right'], ['ersiliaQ', 15.7, 7.2, 'right'], ['baldoQ', 14.4, 9, 'right'], ['nestoreQ', 15.6, 9.4, 'right'], ['olimpiaQ', 16.9, 8, 'right'], ['pepaQ', 19.4, 9.4, 'left']], prima: C => { const st = C.W.stage, p = st.prop('grataQ'); st.foot(p, 0); st.props.splice(st.props.indexOf(p), 1); } }),
  alba: P({ map: 'postaQ', x: 5, y: 6.8, dir: 'down', cam: [6.6, 6.2], cast: [['pepaQ', 7.4, 8.4, 'left']] }),
  addio: P({ map: B, env: 'mattina', x: 9, y: 22.4, dir: 'down', cam: [9.6, 21.6], cast: [['marisol', 9.4, 25, 'up'], ['ersiliaQ', 11, 23, 'down'], ['quirino', 7, 22.8, 'down'], ['pepaQ', 12.4, 22, 'down'], ['olimpiaQ', 13.4, 21.4, 'left'], ['baldoQ', 5.4, 21.6, 'right'], ['nestoreQ', 4, 22.2, 'right']] }),
};
for (const k in Q) PALCHI14[k] = pronto(Q[k]);

// Esegue una scena; poi, se ci siamo ancora, il gruppo riprende da «dopo»: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; },
    // Chi è già stato nel gruppo in un'altra settimana torna con quello che aveva imparato
    join: async (id, lv) => { const e = C.W.get(id), x = e.x / T - .5, y = e.y / T - .8, m = S.roster[id]; C.remove(id); if (m) { m.lv = Math.max(m.lv, lv); if (!S.party.includes(id)) S.party.push(id); m.pv = stats(id).pv; m.pe = stats(id).pe; C.W.followers(); C.sfx('join'); ui.toast(`<b>${CHARS[id].name}</b> si unisce a te`); } else await C.join(id, lv); nascondi(C.W); C.spawn(id, x, y, 'left', { solid: 0 }); } });
  C.scene(); muto = true; try { await run(Z); if (S.flags.finita) return; dopo = typeof dopo === 'function' ? await dopo(Z) : dopo; } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 450); C.goto(...dopo); C.obj(scopo()); C.save(); C.end(); await C.fade(0, 500);
};
const scopo = () => fatte() === 6 ? `${R.GIORNI[giorno()]}. Le lettere sono consegnate: domenica, tutti alle chiuse` : `${R.GIORNI[giorno()]}. Lettere consegnate: ${fatte()} su 6`;
const MOLO = [B, 9, 20.6, 'up'], LETTO = ['postaQ', 6, 7.4, 'down'];
// Passa la notte. Dopo il sabato c'è la domenica, e dopo la domenica, se va male, di nuovo lunedì
const domani = async (Z, fino = giorno() + 1) => {
  S.flags.giorno = fino; if (fino < 7) { healAll(); await Z.fade(1, 400); await Z.card(R.GIORNI[fino], fatte() ? `Lettere consegnate: ${fatte()} su 6` : '', 1500); return LETTO; }
  await R.domenica(Z); if (S.flags.finita) return; await R.lunedi(Z); return MOLO;
};
// Quello che si sa già del destinatario: se non è cambiato niente, tornarci non fa perdere un giorno
const STATO = { marisol: () => so('biglietto'), ersilia: () => oggi('marisol'), baldo: () => so('barca'), nestore: () => oggi('baldo') ? 'b' : giorno() >= 4, quirino: () => `${so('marea')}${so('marea') && so('turni')}`, olimpia: () => oggi('quirino') };
const visita = k => async C => {
  C.scene(); const st = String(STATO[k]()), v = S.flags.vis ||= {}; if (v[k] === st) return D(C, ANCORA[k]);
  await D(C, SALUTO[k]); if (!await R.consegna(C, k)) return; v[k] = st; const n = fatte();
  return scena(async Z => { await R[k](Z); if (fatte() > n) { v[k] = null; for (const u of gainXp(90, S.roster.tore.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); } }, Z => domani(Z))(C);
};
const SALUTO = { marisol: `marisol n| Attento dove metti i piedi. È sale, non è neve. Me lo chiedono tutti.`, ersilia: `ersiliaQ n| Buongiorno. Il pane è di là, i pettegolezzi sono di qua. Tu che cosa vuoi?`, baldo: `baldoQ n| Occhio alla cima. No, l'altra.`, nestore: `nestoreQ n| Se non hai legno, hai sbagliato posto.`, quirino: `| Dietro la grata qualcuno strofina qualcosa. Si ferma. Poi ricomincia.`, olimpia: `olimpiaQ n| Ha un appuntamento? Nemmeno io. Prego.` };
const ANCORA = {
  marisol: `marisol n| La lettera è nello stivale. Ci sta benissimo.\n| Finché Tore non sa che cosa nasconde, lei non la apre. Qualcuno, in paese, deve saperlo.`, ersilia: `ersiliaQ n| Se riguarda mia figlia, me lo dice mia figlia.\n| Prima bisogna passare dalle saline.`,
  baldo: `baldoQ n| La posta portala a chi parla.\n| Serve qualcosa che Baldo non sa. E la sa una persona sola.`, nestore: `nestoreQ n| ${'Ne abbiamo già parlato. Anzi, ne ho parlato io.'}\n| Quello che manca, qui, è suo fratello.`,
  quirino: `quirino n| Ancora tu? Torna quando hai qualcosa da dire.\n| Forse in Comune, tra le carte, o forse solo il tempo.`, olimpia: `olimpiaQ n| Le ho detto: una prova. O una persona.\n| Ci vorrebbe qualcuno che c'era, trent'anni fa.`,
};
const entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const GENTE = {
  borgoQ(N) {
    N('pepaQ', 20.6, 17.6, 'down', sett() > 1 ? turns('qPepa2', `pepaQ n| Il lunedì arriva il traghetto. Il martedì no. Il mercoledì no. Il giovedì Baldo parte e Nestore beve.\ntore n| Lo so.\npepaQ s| Ma sei appena arrivato!`, `pepaQ n| Se una cosa la sai già, devi fare finta di no. Dina faceva così. Diceva «ma davvero?».\ntore f| Ma davvero?\npepaQ r| UGUALE!`, `pepaQ n| Le cartoline di Dina sono in giro. Le scriveva e poi le perdeva. Secondo me le perdeva apposta.`) : turns('qPepa', `pepaQ n| Le saline sono a destra, in fondo. Il forno è quello che fa odore. Le chiuse sono quelle che fanno paura.`, `pepaQ n| Il giovedì Baldo parte e Nestore beve. Mamma dice che è una coincidenza. Tutti i giovedì.`, `pepaQ n| Domenica c'è la Sagra! Ci sono le sardine, la banda e una lotteria. L'anno scorso ho vinto una sardina.`));
    N('anziano', 19, 14.6, 'down', turns('qAnz', `anziano n| Qui non succede mai niente. Una volta sì. Ma non ne parliamo.`, `anziano n| E non ne parliamo da trent'anni. Siamo bravissimi.`), S1);
    N('donna', 28.4, 14.4, 'left', turns('qDon', `donna n| Io a Ersilia non rivolgo la parola. Suo marito quella notte cantava, e il mio no. Fate voi i conti.`, `donna n| Il pane però lo compro. Lo indico col dito.`)); N('contadino', 5, 18, 'right', turns('qCon', `contadino n| Il mio gatto è suo. Cioè, era mio, poi è andato dal vicino. Non ci parliamo più. Il gatto fa da tramite.`, `contadino n| Se vedete il gatto, ditegli che la cena è alle sette.`));
    if (oggi('baldo') || giorno() < 4) N('baldoQ', 33, 25, 'left', oggi('baldo') ? turns('qBal', `baldoQ n| Non parto. Ho gettato l'ancora. Adesso devo trovare il coraggio, e quello non so dove l'ho messo.`, `baldoQ n| Oggi ho calzini nuovi. Per vedere bene il segno.`) : visita('baldo'));
    N('nestoreQ', 43, 21.8, 'up', oggi('nestore') ? turns('qNes', `nestoreQ n| Tira a destra. Dice che è colpa mia. Tra un'ora gli passa, tra due gli do ragione.`, `nestoreQ f| La nuova la chiamiamo Dina. Così, se non parte, almeno ci sgrida.`) : visita('nestore'), { still: 1 });
  },
  salinaQ(N) { if (!oggi('marisol')) N('marisol', 18, 11.4, 'down', visita('marisol')); },
  fornoQ(N) { N('ersiliaQ', 7.6, 6.6, 'down', oggi('ersilia') ? turns('qErs', `ersiliaQ n| Per la valigia, dici corda o cinghia? No, non dirmelo. Faccio tutte e due.`, `ersiliaQ n| Ventidue anni a rifarle il letto. Mi restano le lenzuola. Le tengo pronte.`) : visita('ersilia')); },
  comuneQ(N) { N('olimpiaQ', 6, 7.4, 'down', oggi('olimpia') ? turns('qOli', `olimpiaQ n| Ho scritto ai forestieri: «Si consiglia di portare un cuscino, si cena sui tetti.» Hanno prenotato in venti in più.`, `olimpiaQ n| Il secondo cassetto adesso è vuoto. Fa un rumore diverso.`) : visita('olimpia')); },
  chiuseQ(N) { if (!oggi('quirino')) N('quirino', 14.2, 9.4, 'down', null, { solid: 0 }); },
};
const CART = { borgoQ: ['cartMolo', 'molo'], salinaQ: ['cartSale', 'salina'], postaQ: ['cartPosta', 'posta'], comuneQ: ['cartComune', 'comune'], chiuseQ: ['cartChiuse', 'chiuse'] };
const VESTE = {
  postaQ(st, act) {
    act(st.prop('lettoQ'), 'Riposa', async C => { const g = giorno(), L = [g < 6 ? 'Dormire fino a domani' : 'Dormire fino a domenica', ...(g < 6 ? ['Dormire fino a domenica'] : []), 'Non ancora'], n = await C.choose(`Oggi è ${R.GIORNI[g].toLowerCase()}.`, L); if (n === L.length - 1) return; return scena(async () => {}, Z => domani(Z, L[n].endsWith('domenica') ? 7 : g + 1))(C); });
    act(st.prop('regola'), 'Leggi il regolamento', async C => { C.scene(); await D(C, sett() > 1 ? `| «Articolo sette. In caso di mancato recapito, si ripete il giro.»\ntore n| Potevano scriverlo più in grande.` : `| «Articolo uno. La posta si consegna. Articolo due. Vedi articolo uno.»\n| «Articolo sette. In caso di mancato recapito, si ripete il giro.»`); });
  },
  chiuseQ(st, act) { const p = st.prop('grataQ'); if (muto || !p) return; if (oggi('quirino')) { st.foot(p, 0); st.props.splice(st.props.indexOf(p), 1); } else act(p, 'Bussa', visita('quirino')); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => !qui() ? una.env?.(m) : m === B ? ['', 'giorno', 'giorno', 'giorno', 'tramonto', 'giorno', 'piovaP', 'festa'][giorno()] : null; STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W); const st = W.stage, act = (p, l, run) => { if (p) p.act = { l, run }; }; VESTE[m]?.(st, act, W); const c = CART[m]; if (c && !muto) { const p = st.prop(c[0]); if (R.cartolina(c[1])) st.props.splice(st.props.indexOf(p), 1); else act(p, 'Raccogli', async C => { C.scene(); await R.prendi(C, c[1]); st.props.splice(st.props.indexOf(p), 1); C.save(); }); }
  if (m === B && giorno() >= 4 && !oggi('baldo')) { const p = st.prop('barcaB'); if (p) st.props.splice(st.props.indexOf(p), 1); } una.dress(m, W);
};
STORY.shop = async (act, C) => { if (!qui()) return una.shop(act, C); const d = MAPS[act]?.exits[0]; if (d) return entra(C, act, d.x + 1, d.y - 1.6, 'up'); };
Object.assign(CARTELLI, { borgoQ: [`| «Borgo Sale. Abitanti: sessanta.» Sotto, a matita: «che non si parlano».`] });
Object.assign(OSSERVA, {
  borgoQ: { fontana: [`| Una riga incisa nella pietra, all'altezza del petto. Accanto c'è una data, di trent'anni fa. Qualcuno ha provato a grattarla via.`] },
  salinaQ: { carroG: [`| Un carro di sale. Chi lo tira cammina all'indietro, così il vento lo spinge.`] },
  postaQ: { cassetti: [`| Settanta caselle, una per famiglia. Dina le aveva messe vicine a coppie: chi non si parlava stava accanto.`], stufa: [`| La stufa è ancora calda. Strano, per un ufficio chiuso da marzo.`] },
  fornoQ: { fornace: [`| Il forno di Ersilia. Sulla pala c'è scritto «Vito», inciso col coltello.`] },
  comuneQ: { libreria: [`| «Reclami tra vicini.» Otto volumi.`, `| «Riconciliazioni.» È un foglio.`, `| «Sagra del Sale, conti.» Alla voce sardine qualcuno ha pianto.`], cassetti: [`| Il primo cassetto si apre. Il secondo è chiuso a chiave, e la chiave è nella serratura.`] },
  chiuseQ: { barile: [`| Lucido per ottone. È il ventottesimo barile, dice l'etichetta.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.borgo = async W => { addMember('tore', 3); healAll(); S.flags.sett = S.flags.giorno = 1; W.enter(B, 9, 24, 'up', true); return W.run(scena(R.arrivo, ['postaQ', 6, 7.4, 'down'])); };
