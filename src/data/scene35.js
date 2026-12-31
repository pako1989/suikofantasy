// Prima mangiano le bestie: dove e quando succedono le scene di story35.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F } from './story.js';
import './scene34.js';
import { palco } from './scene3.js';
import './looks35.js';
import './chars35.js';
import '../coreo35.js';
import './maps35.js';
import * as R from './story35.js';
const { PALCHI35, NOMI35, VOCI35, COSE35, stagione } = R;
Object.assign(STORY.names, NOMI35);
const qui = () => S.storia === 'drago', inverno = () => stagione() === 1;
const cortile = () => inverno() ? 'cambiataNDr' : 'cambiataDr', stalla = () => inverno() ? 'stallaNDr' : 'stallaDr', collina = () => inverno() ? 'collinaNDr' : 'collinaDr';

let muto = false; // durante una scena la gente la sceglie il palco
// Chi combatte cambia con le stagioni; chi non c'è ancora si aggiunge al livello di Gelsa
const squadra = (...L) => { S.party = S.party.filter(k => S.roster[k]); for (const k of L) addMember(k, S.roster.gelsaDr?.lv || 8); S.party = L; };
const pal = (o, L) => async C => { if (L) { squadra(...L); healAll(); } return palco({ ...o, buio: 1, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C); };
const cosa = (Z, k, x, y) => Z.W.stage.addProp(k, x, y, { id: 's_' + k + x });
const TRE = ['gelsaDr', 'santeDr', 'manlioDr', 'pastinaDr'], fila = (Z, look, id, L, d) => L.forEach(([x, y], i) => Z.spawn(look, x, y, d, { id: id + i }));
const pentole = Z => { cosa(Z, 'pentolaDr', 17, 13.4); cosa(Z, 'pentolaDr', 21, 13.4); };
Object.assign(PALCHI35, {
  stalla: pal({ map: 'stallaDr', x: 8.6, y: 9.6, dir: 'up', cam: [10, 7.6], cast: [['cencioDr', 11.4, 10, 'left'], ['santeDr', 13, 7.8, 'left']] }),
  mangiatoia: pal({ map: 'stallaDr', x: 10, y: 8.6, dir: 'up', cam: [11, 7], cast: [['cencioDr', 13.6, 9.4, 'up'], ['santeDr', 4, 9.4, 'right']] }, ['gelsaDr', 'santeDr']),
  cortileSera: pal({ map: 'cambiataDr', env: 'notte', x: 18, y: 16.6, dir: 'right', cam: [19.4, 14.8], cast: [['santeDr', 21.4, 16.2, 'left'], ['cencioDr', 19.8, 18, 'up'], ['pastinaDr', 17.2, 17.6, 'right']] }),
  trave: pal({ map: 'stallaNDr', x: 5, y: 10.6, dir: 'up', cam: [6, 8], cast: [['cencioDr', 7.4, 10.2, 'left'], ['pastinaDr', 4, 8.2, 'right']] }),
  manlio: pal({ map: 'stallaNDr', x: 14, y: 9.4, dir: 'right', cam: [15.4, 7.4], cast: [['manlioDr', 17.4, 9, 'left', { solid: 0 }], ['santeDr', 14.6, 7.6, 'right'], ['cencioDr', 12.4, 10.4, 'right']] }),
  rea: pal({ map: 'cambiataNDr', x: 18.4, y: 17, dir: 'right', cam: [19.8, 15], cast: [['reaDr', 21.6, 16.8, 'left'], ['cencioDr', 17, 18.2, 'right'], ['soldatoDr', 23, 18.2, 'left', { id: 'so0' }]] }),
  razzia: pal({ map: 'cambiataNDr', env: 'neveT', x: 17.6, y: 16.6, dir: 'right', cam: [19.4, 14.8], cast: [['manlioDr', 16.4, 18, 'right'], ['santeDr', 16, 15.4, 'right'], ['zaveriaDr', 18.4, 14.6, 'right'], ['pastinaDr', 14, 13.8, 'right'], ['sgherroDr', 22, 16.6, 'left', { id: 'sg0' }], ['sgherroDr', 23, 18, 'left', { id: 'sg1' }], ['sgherroDr', 23.2, 15.2, 'left', { id: 'sg2' }]] }, TRE),
  neveDopo: pal({ map: 'cambiataNDr', env: 'neveT', x: 18, y: 16.6, dir: 'right', cam: [19.4, 14.8], cast: [['manlioDr', 20.8, 16.4, 'left'], ['santeDr', 21.4, 18, 'left'], ['pastinaDr', 17, 17.6, 'right']] }),
  massi: pal({ map: 'collinaDr', x: 15, y: 12, dir: 'up', cam: [16.4, 10], cast: [['santeDr', 13, 11.4, 'right'], ['pastinaDr', 18.2, 9.8, 'left', { solid: 0 }], ['cencioDr', 17, 17.4, 'up']] }),
  brace: pal({ map: 'cambiataDr', env: 'giorno', x: 18, y: 17, dir: 'right', cam: [19.6, 15], cast: [['braceDr', 21.4, 16.8, 'left'], ['santeDr', 16.4, 15.8, 'right'], ['manlioDr', 17, 18.4, 'right'], ['cencioDr', 19.4, 18.6, 'up']] }),
  selleria: pal({ map: 'selleriaInDr', x: 7, y: 9, dir: 'right', cam: [8.6, 7], cast: [['pastinaDr', 9.6, 7.6, 'left'], ['braceDr', 11.6, 8.8, 'left'], ['manlioDr', 5.6, 10, 'right'], ['santeDr', 5.4, 8, 'right']] }, TRE),
  verita: pal({ map: 'selleriaInDr', x: 7.4, y: 9, dir: 'right', cam: [8.6, 7], cast: [['pastinaDr', 9.4, 7.4, 'down'], ['braceDr', 11.6, 10.8, 'left'], ['manlioDr', 6.2, 10.6, 'right'], ['santeDr', 10.4, 9.8, 'left'], ['cencioDr', 5.8, 8.6, 'right']] }),
  sera: pal({ map: 'collinaDr', env: 'notte', x: 15, y: 12, dir: 'up', cam: [16.4, 10], cast: [['santeDr', 13, 11.4, 'right'], ['manlioDr', 13.6, 13.2, 'up'], ['pastinaDr', 18.4, 10.6, 'left', { solid: 0 }]] }),
  campo: pal({ map: 'campoDr', x: 16.8, y: 15, dir: 'up', cam: [18, 13], cast: [['santeDr', 15.2, 16, 'right'], ['manlioDr', 17.8, 17, 'up'], ['pastinaDr', 19.8, 14, 'left', { solid: 0 }], ['reaDr', 15, 13.2, 'right'], ['tancrediDr', 20.6, 16.6, 'left'], ['braceDr', 16.4, 11, 'down'], ['soldatoDr', 13.6, 14.4, 'right', { id: 'so0' }], ['sgherroDr', 22.4, 17.2, 'left', { id: 'sg0' }]], prima: Z => { fila(Z, 'soldatoDr', 'sa', [[12, 12.6], [12.4, 15.8]], 'right'); fila(Z, 'sgherroDr', 'sb', [[24, 15.6], [24.2, 18]], 'left'); } }, TRE),
  scelta: pal({ map: 'campoDr', x: 16.8, y: 15, dir: 'right', cam: [18, 13], cast: [['santeDr', 15.2, 16.4, 'right'], ['manlioDr', 17.8, 17, 'up'], ['pastinaDr', 19.8, 14, 'left', { solid: 0 }], ['reaDr', 15, 13.2, 'right'], ['tancrediDr', 20.6, 16.6, 'left'], ['braceDr', 16.4, 11, 'down'], ['zaveriaDr', 16.2, 18, 'up'], ['soldatoDr', 13.6, 14.4, 'right', { id: 'so0' }], ['sgherroDr', 22.4, 17.2, 'left', { id: 'sg0' }]] }),
  finPietra: pal({ map: 'collinaDr', env: 'alba', x: 15, y: 11.6, dir: 'up', cam: [16.4, 9.6], cast: [['santeDr', 13, 11.4, 'right'], ['cencioDr', 14, 13.2, 'up']], prima: Z => Z.spawn('pastinaDr', 19, 10.4, 'left', { cre: 'pietraDr', id: 'pietra', solid: 0 }) }),
  finCielo: pal({ map: 'collinaDr', env: 'tramonto', x: 15, y: 12, dir: 'up', cam: [16.4, 10], cast: [['cencioDr', 16.8, 12.6, 'up'], ['manlioDr', 13, 12.6, 'up']] }),
  finRancio: pal({ map: 'campoDr', env: 'giorno', x: 17, y: 16, dir: 'up', cam: [18.6, 13.6], cast: [['zaveriaDr', 19, 14.6, 'down'], ['cencioDr', 15.4, 15.4, 'right'], ['manlioDr', 16.2, 17.4, 'up'], ['tancrediDr', 21, 16, 'left'], ['reaDr', 14.2, 13.6, 'right'], ['braceDr', 22.4, 14.4, 'left'], ['pastinaDr', 21.6, 12.6, 'left', { solid: 0 }]], prima: Z => { pentole(Z); fila(Z, 'soldatoDr', 'sa', [[13, 16.4], [12, 17.4]], 'right'); fila(Z, 'sgherroDr', 'sb', [[23.4, 17.2], [24.6, 16.4]], 'left'); } }),
  finNomi: pal({ map: 'collinaDr', env: 'notte', x: 15, y: 11.6, dir: 'up', cam: [16.4, 9.6], cast: [['santeDr', 17.4, 10.6, 'up'], ['cencioDr', 13.4, 12.4, 'up'], ['zaveriaDr', 18.6, 13.4, 'up'], ['manlioDr', 12, 11.2, 'right'], ['pastinaDr', 20.6, 10.4, 'left', { solid: 0 }]], prima: Z => cosa(Z, 'falo', 16.4, 13.4) }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: () => [mappa, x, y, direzione]
const scena = (run, dopo, L) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (L) { squadra(...L); healAll(); } await C.fade(1, 450); C.goto(...dopo()); C.save(); C.end(); await C.fade(0, 500);
};
const CORTILE = () => [cortile(), 20, 17, 'down'];
const giroA = scena(R.uovo, () => ['cambiataNDr', 20, 17, 'down'], ['gelsaDr', 'santeDr']), giroI = scena(R.trave, CORTILE, ['gelsaDr', 'pastinaDr']), giroP = scena(R.massi, CORTILE, ['gelsaDr']), giroB = scena(R.brace, CORTILE, ['gelsaDr']), giroE = scena(R.ultimaSera, CORTILE);
const chiedi = (domanda, si, run) => async C => await C.choose(domanda, [si, 'Non ancora']) === 0 && run(C);

// ---------------------------------------------------------------- Mappe: persone, cose e inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const verde = () => S.flags.verdeDr && stagione() === 2; // il dottore è in cortile e aspetta
const voce = k => () => verde() ? R.VERDE35[k] : VOCI35[k][stagione()]();
const GENTE = N => m => {
  const s = stagione();
  if (m === cortile()) {
    N('zaveriaDr', 29.6, 12, 'down', () => S.met.zavDr && !S.flags.nomiDr?.mezzanotte ? VOCI35.canzone() : (S.met.zavDr = 1, voce('zaveria')())); N('cencioDr', 16, 18.4, 'down', voce('cencio'));
    if (s < 3) N('santeDr', 15.6, 13.4, 'down', voce('sante')); if (s > 1) N('manlioDr', 25, 14, 'left', voce('manlio'));
    if (verde()) N('braceDr', 24, 18.6, 'left', null, { talk: giroB });
    if (s === 3) { N('reaDr', 24, 20.4, 'up', VOCI35.rea); N('tancrediDr', 31, 16, 'left', VOCI35.tancredi); }
  }
  if (m === 'collinaDr' && s === 3) { N('santeDr', 14.2, 9, 'right', voce('sante')); N('braceDr', 9.6, 10.6, 'up', VOCI35.brace); N('pastinaDr', 18.6, 10.6, 'left', VOCI35.pastina); }
};
const mangiatoia = C => stagione() ? D(C, stagione() === 1 ? `| La mangiatoia vecchia è vuota. Il legno, in fondo, è ancora tiepido.` : `| Sante ci mette il fieno lo stesso. L'abitudine, dice.`) : chiedi('Mettere il fieno nella mangiatoia vecchia?', 'Sì', giroA)(C);
const suTrave = C => inverno() ? D(C, COSE35.trave()).then(() => chiedi('Pastina è lassù e ti guarda. Provare a farlo scendere?', 'Sì', giroI)(C)) : D(C, COSE35.trave());
const perla = C => stagione() === 2 && !verde() ? D(C, COSE35.perla()).then(() => chiedi('Lasciar correre Pastina quassù?', 'Sì', giroP)(C)) : D(C, COSE35.perla());
const secchio = C => stagione() === 3 ? chiedi('Domattina arriveranno. Restare con Pastina, stasera?', 'Sì, è ora', giroE)(C) : D(C, `| Il secchio di Sante. C'è un dito d'acqua, e nemmeno una pianta.`);
const T = k => C => D(C, COSE35[k]()), massi = Object.fromEntries([1, 2, 3, 4, 5, 6].map(i => ['masso' + i, T('masso')]));
const COR = { insegna: T('insegna'), abbeveratoio: T('abbeveratoio'), campanaccio: T('campanaccio') }, STA = { ganci: T('ganci'), selleria: T('selleria'), secchi: T('secchi'), mangiatoia, trave: suTrave }, COL = { perla, secchio, ...massi };
const NOTE = { cambiataDr: COR, cambiataNDr: COR, stallaDr: STA, stallaNDr: STA, collinaDr: COL, collinaNDr: COL };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE((look, x, y, dir, talk, o = {}) => L.push({ look, x, y, dir, talk: C => D(C, talk()), ...o }))(m); return L; };
STORY.music = m => qui() ? stagione() === 3 && m === 'cambiataDr' ? 'consiglio' : null : una.music?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.env = m => qui() ? { cambiataDr: [null, null, 'mattina', 'tramonto'], collinaDr: [null, null, 'giorno', 'tramonto'] }[m]?.[stagione()] || null : una.env?.(m);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (!muto) for (const [id, run] of Object.entries(NOTE[m] || {})) { const p = W.stage.prop(id); if (p) p.act = { l: id === 'secchio' && stagione() === 3 ? 'Resta' : 'Guarda', run }; }
  if (m === 'cambiataDr' && stagione() === 3) for (const [x, y] of [[4, 19], [33.4, 18], [33, 14]]) W.stage.addProp('tendaDr', x, y);
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.drago = async W => { for (const k of ['gelsaDr', 'santeDr']) addMember(k, 8); S.party = ['gelsaDr', 'santeDr']; healAll(); W.enter('stallaDr', 8.6, 9.6, 'up', true); return W.run(scena(R.prologo, () => ['stallaDr', 8.6, 9.6, 'down'], ['gelsaDr'])); };
