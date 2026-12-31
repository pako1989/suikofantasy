// Fuori programma: dove e quando succedono le scene di story73.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene72.js';
import { palco } from './scene3.js';
import './looks73.js';
import './chars73.js';
import './maps73.js';
import * as R from './story73.js';
const { PALCHI73, NOMI73, OBIETTIVI73, COSE73, GENTE73, attoFp, vistoFp, genteFp } = R;
Object.assign(STORY.names, NOMI73);
const qui = () => S.storia === 'programma', TUTTI = ['melaFp', 'gemelliFp', 'olimpiaFp', 'braceFp', 'ubaldoFp'], SED = { pose: 'sit' }; let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'up', ...o }), PUB = [['rimborsoFp', 10.2, 15, 'up', SED], ['bambinaFp', 11.6, 15, 'up', { ...SED, id: 'pb1' }], ['donna', 15.4, 15, 'up', { ...SED, id: 'pb2' }], ['contadino', 16.8, 15, 'up', { ...SED, id: 'pb3' }]];
Object.assign(PALCHI73, {
  inizio: pal({ map: 'pistaFp', x: 14.8, y: 12.4, cam: [13.5, 10.8], cast: [['ubaldoFp', 13, 10, 'down'], ['miloFp', 16.4, 11.4, 'left'], ['olimpiaFp', 10, 11.6, 'right'], ['timoteoFp', 17.4, 9.6, 'left'], ['braceFp', 8.8, 9.6, 'right'], ['pinoFp', 11, 13.6, 'right'], ['ginoFp', 9.2, 13.6, 'right']] }),
  pista: pal({ map: 'pistaFp', x: 16.6, y: 12.6, cam: [13.2, 11.6], cast: [['ubaldoFp', 14.2, 10.4, 'down'], ['olimpiaFp', 16.4, 10, 'left'], ['miloFp', 18.2, 11.4, 'left'], ['braceFp', 11, 9.8, 'down'], ...PUB] }),
  pista2: pal({ map: 'pistaPFp', x: 16.8, y: 11.4, dir: 'left', cam: [13, 11.8], cast: [['timoteoFp', 12.4, 12.4, 'down'], ['ubaldoFp', 14.8, 10, 'down'], ['bambinaFp', 10.6, 13.6, 'right'], ['bimba', 15.4, 15, 'up', { ...SED, id: 'pb1' }], ['bimba', 10.2, 15, 'up', { ...SED, id: 'pb4' }], ['donna', 16.8, 15, 'up', { ...SED, id: 'pb2' }]] }),
  pista3: pal({ map: 'discesa73Fp', x: 27.4, y: 18.6, dir: 'left', cam: [23.6, 17.2], cast: [['ubaldoFp', 25.4, 17, 'left'], ['pinoFp', 22.6, 17.2, 'down'], ['ginoFp', 20, 17.2, 'down'], ['miloFp', 25.8, 20.2, 'left']] }),
  mattina1: pal({ map: 'montepicchioFp', x: 25.4, y: 19.4, dir: 'left', cam: [23, 17.4], cast: [['olimpiaFp', 21.8, 17.8, 'right'], ['ubaldoFp', 24.8, 16.6, 'left'], ['miloFp', 23.2, 20, 'up'], ['contadino', 20, 17.6, 'right', { id: 'fornaio' }], ['timoteoFp', 27.2, 17.4, 'left']] }),
  mattina2: pal({ map: 'treFontaneFp', x: 25.4, y: 19.4, dir: 'left', cam: [23.4, 17.4], cast: [['timoteoFp', 22.4, 17.4, 'right'], ['ubaldoFp', 24.8, 16.6, 'left'], ['miloFp', 23.2, 20.2, 'up'], ['doreFp', 28, 17.8, 'left'], ['bambinaFp', 20.4, 18.4, 'right']] }),
  mattina3: pal({ map: 'scarpataFp', x: 17, y: 15.4, cam: [17, 12.8], cast: [['pinoFp', 14.8, 12.6, 'right', SED], ['ginoFp', 19.2, 12.6, 'left', SED], ['miloFp', 14.6, 15.6, 'up'], ['ubaldoFp', 19.6, 15.4, 'up']] }),
  dore: pal({ map: 'altariva73Fp', x: 11.2, y: 13.4, dir: 'right', cam: [13.6, 12], cast: [['ubaldoFp', 13.4, 12, 'right'], ['doreFp', 16.8, 12.2, 'left', SED], ['miloFp', 11.4, 10.6, 'right']] }),
  ultima: pal({ map: 'ultimaFp', x: 14.8, y: 12.6, cam: [13.5, 11.2], cast: [['ubaldoFp', 13.4, 10.8, 'down'], ['braceFp', 10.8, 11.4, 'right'], ['miloFp', 16.6, 11.4, 'left']] }),
  ultimo: pal({ map: 'ultimaFp', x: 16.6, y: 10.8, dir: 'left', cam: [13.5, 11.2], cast: [['ubaldoFp', 13.5, 13.2, 'up'], ['miloFp', 10.4, 10.8, 'right'], ['signoraFp', 16.1, 15, 'up', SED]] }),
  tutti: pal({ map: 'ultimaFp', x: 13.5, y: 13.4, cam: [13.5, 11.6], cast: [['olimpiaFp', 11.4, 11.4, 'right'], ['timoteoFp', 13.6, 10.2, 'down'], ['pinoFp', 14.8, 11.2, 'down'], ['ginoFp', 16, 11.2, 'left'], ['braceFp', 11, 13.6, 'right'], ['ubaldoFp', 16, 13.6, 'left'], ['miloFp', 12.2, 10, 'down']] }),
  fuori: pal({ map: 'fuoriFp', x: 22, y: 18.4, dir: 'up', cam: [21.6, 16], cast: [['miloFp', 20.2, 18.8, 'left']] }),
  coda: pal({ map: 'codaFp', x: 14.6, y: 11, dir: 'down', cam: [13.5, 12.4], cast: [['miloFp', 12.4, 11, 'down'], ['nives', 12.6, 15.6, 'up'], ['aren', 14.2, 16, 'up'], ['brando', 16, 15.4, 'up'], ['runa', 11.2, 14.6, 'up'], ['latta', 16.4, 13.4, 'left']] }),
});
const DOVE = [['montepicchioFp', 23, 18, 'up'], ['treFontaneFp', 23, 18, 'up'], ['salitaFp', 23, 18, 'up'], ['altariva73Fp', 13.5, 13.2, 'up']];
const CHE = [['gong', 'Suona', 'Milo ti guarda, con la mazza in mano. Si comincia?'], ['gong', 'Suona', 'Milo ti guarda, con la mazza in mano. Si comincia?'], ['gong', 'Suona', 'Milo ti guarda, con la mazza in mano. Si comincia?'], ['panche', 'Aspetta', 'Aspettare qui il Cavalier Dorè?']];
const scena = (run, passo = 1) => async C => {
  C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (passo) S.flags.attoFp = attoFp() + 1; S.party = ['melaFp']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoFp()]); S.obj = OBIETTIVI73[attoFp()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura, 0), PASSI = R.sere73.map(r => scena(r));
const mancano = n => Object.keys(COSE73[n]).filter(k => !vistoFp(k)).length;
const parte = async C => { const n = attoFp(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare. ${q}` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE73[attoFp()][k][1]); (S.flags.visFp ||= {})[k] = 1; };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE73[n][k]; await D(C, vistoFp(v) ? q.b : q.a); (S.flags.visFp ||= {})[v] = 1; };
const POSTI = [
  { olimpiaFp: [12.4, 15.8, 'left'], braceFp: [30.4, 20.4, 'down'], timoteoFp: [34, 16.4, 'right'], pinoFp: [6.4, 20.6, 'right'], miloFp: [25.6, 16.4, 'down'] },
  { ubaldoFp: [20.8, 19.6, 'down'], braceFp: [30.4, 20.4, 'down'], timoteoFp: [35.2, 20.4, 'right'], doreFp: [12.6, 16.8, 'right'], miloFp: [25.6, 16.4, 'down'] },
  { ubaldoFp: [25.8, 20.8, 'left'], braceFp: [30.4, 20.4, 'down'], pinoFp: [7, 20, 'right'], miloFp: [25.6, 16.4, 'down'] },
  { ubaldoFp: [19, 11.6, 'left'], braceFp: [6.4, 12.8, 'right'], miloFp: [11, 10.4, 'down'] },
];
// Chi sta accanto a un altro, e dice una riga sola
const ACC = { 0: [['ginoFp', 9, 20.6, 'left', 'ginoFp n| Di\' a Pino che la coda è un mestiere. Il più difficile. Nessuno la applaude mai.']], 1: [['pinoFp', 6.4, 20.6, 'right', 'pinoFp n| Di\' a Gino che le sue gambe sono zuppe. Le mie no: io guardo dove le metto.'], ['ginoFp', 9, 20.6, 'left', 'ginoFp n| Di\' a Pino che la pioggia entra da davanti. E scende *indietro*.']], 2: [['ginoFp', 10.4, 20, 'left', 'ginoFp n| Di\' a Pino che davanti ci si annoia. Non c\'è nessuno da ascoltare.']] };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoFp()][0];
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoFp();
  return [...genteFp(n).map(k => { const [x, y, dir, o] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...o, talk: parla(n, k) }; }), ...(ACC[n] || []).map(([k, x, y, dir, t]) => ({ look: k, id: k, x, y, dir, talk: C => D(C, t) }))];
};
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoFp(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI73[n]; if (n === 2) P('carro', 'Guarda', guarda('porta73')); for (const k in COSE73[n]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.programma = async W => { for (const k of TUTTI) addMember(k, 9); S.party = ['melaFp']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
