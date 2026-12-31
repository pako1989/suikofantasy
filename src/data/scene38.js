// L'ultimo giro di luce: dove e quando succedono le scene di story38.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene37.js';
import { palco } from './scene3.js';
import './looks38.js';
import './chars38.js';
import '../coreo38.js';
import './maps38.js';
import * as R from './story38.js';
const { PALCHI38, NOMI38, COSE38, PARLA38, OBIETTIVI, arenata } = R;
Object.assign(STORY.names, NOMI38);
const qui = () => S.storia === 'faro';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ ...o, buio: 1, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
// Chi si è incagliato sta in cucina; gli altri no
const seVero = L => L.filter(([k, , , , nave]) => !nave || arenata(nave)).map(([k, x, y, d]) => [k, x, y, d]);
const CUCINA = { map: 'cucinaFa', x: 8.4, y: 9.4, dir: 'up', cam: [8.6, 7.4] }, DUE = [['nicoFa', 11, 8.8, 'left'], ['uldFa', 5.4, 8.4, 'right']];
const PRIMI = [['primoFa', 5.4, 6.4, 'right', 'fratelli'], ['secFa', 5.6, 10.2, 'right', 'fratelli'], ['irideFa', 11.8, 6.6, 'left', 'posta']];
const SECONDI = [...PRIMI, ['bettaFa', 11.6, 10.2, 'left', 'sposa'], ['tullioFa', 6.8, 5.2, 'down', 'zattera']];
const TERZI = [...SECONDI, ['signFa', 8.4, 5.4, 'down']];
const cucina = L => C => pal({ ...CUCINA, env: 'internoN', cast: [...DUE, ...seVero(L)] })(C), LAMPADA = { map: 'lampadaFa', x: 8, y: 9, dir: 'up', cam: [8, 7.6], cast: [['nicoFa', 10.4, 8.8, 'left'], ['uldFa', 5.6, 9.2, 'right']] };
Object.assign(PALCHI38, {
  cucina: pal({ ...CUCINA, cast: DUE }), cucina2: cucina(PRIMI), cucina3: C => pal({ ...CUCINA, env: 'internoN', cast: [...DUE, ...seVero(TERZI)] })(C),
  lampada: pal(LAMPADA), lampadaN: pal({ ...LAMPADA, env: 'grigio' }),
  punta: pal({ map: 'puntaFa', x: 13, y: 12.4, dir: 'up', cam: [13, 10], cast: [['nicoFa', 14.8, 12.6, 'up'], ['uldFa', 11.2, 12.6, 'up'], ['comareFa', 13, 9.6, 'down'], ['raccFa', 10.6, 8.6, 'down', { id: 'r1' }], ['raccFa', 15.4, 8.6, 'down', { id: 'r2' }]] }),
  alba: pal({ map: 'capoFa', env: 'alba', x: 21, y: 13.4, dir: 'right', cam: [21.6, 13], cast: [['nicoFa', 19.2, 12.6, 'right'], ['uldFa', 19.6, 14.8, 'right'], ['signFa', 23.2, 13.2, 'left'], ['irideFa', 24.4, 11.8, 'left'], ['bettaFa', 24.6, 14.6, 'left'], ['tullioFa', 18.6, 11, 'right'], ['primoFa', 22.6, 15.6, 'up'], ['secFa', 20.8, 16.2, 'up']] }),
  dopo: pal({ ...LAMPADA, cast: [['nicoFa', 10.4, 8.8, 'left']] }),
  scoglio: pal({ map: 'scoglioFa', x: 13.4, y: 11.4, dir: 'up', cam: [13, 10], cast: [['elmoFa', 12.4, 9.4, 'down'], ['uldFa', 11.4, 12.8, 'up'], ['nicoFa', 15.2, 12.4, 'up']] }),
  riva: pal({ map: 'capoFa', env: 'alba', x: 16, y: 18.6, dir: 'left', cam: [15.4, 18], cast: [['elmoFa', 13.8, 18.8, 'right'], ['nicoFa', 17.6, 17.4, 'left'], ['uldFa', 18, 19.2, 'left']] }),
  fine: pal({ ...CUCINA, env: 'internoN', cast: [...DUE, ['elmoFa', 8.4, 5.4, 'down']] }),
});
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...LIBERO); C.save(); C.end(); await C.fade(0, 500);
};
const LIBERO = ['cucinaFa', 8.5, 10, 'down'];
const apri = scena(R.tramonto, () => { S.obj = OBIETTIVI.sera; }), prima = scena(R.primaOra, () => { S.flags.oraFa = 1; S.obj = OBIETTIVI.notte; });
// La notte in tre parti (S.flags.oraFa): fra l'una e l'altra si torna in cucina, e si può parlare con chi c'è
const parte = (run, n) => scena(run, () => { S.flags.oraFa = n; S.obj = OBIETTIVI.notte; });
const NOTTE = { 1: ['Arriva la nebbia. Salire?', parte(R.nebbia, 2)], 2: ['La nebbia è passata, la notte no. Tornare alla lampada?', parte(R.fuoco, 3)], 3: ['Sono quasi le cinque. Da qui la notte va dritta fino all\'alba. Salire?', scena(async C => { await R.falena(C); healAll(); await R.alba(C); })] };
const scala = async C => {
  if (!S.flags.stopFa) return D(C, 'elviraFa n| Senza stoppino di sopra c\'è solo un bel panorama. Il nido è fuori, a levante.');
  if (!S.flags.oraFa) { if (await C.choose('È quasi buio. Salire e accendere?', ['Sì', 'Non ancora']) === 0) return prima(C); return; }
  const [q, via] = NOTTE[S.flags.oraFa]; if (await C.choose(q, ['Sì, saliamo', 'Non ancora']) === 0) return via(C);
};
const TOCCA = { registro: 'Leggi', carta: 'Guarda', finestra: 'Guarda', orologio: 'Guarda', stivali: 'Guarda', stufa: 'Guarda', pentola: 'Guarda', muretto: 'Guarda', latta: 'Guarda' };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => qui() ? muto || m !== 'cucinaFa' || !S.flags.oraFa ? [] : seVero(S.flags.oraFa > 1 ? TERZI : PRIMI).map(([look, x, y, dir]) => ({ look, x, y, dir, talk: PARLA38[look] })) : una.npcs(m);
STORY.music = m => qui() ? S.flags.oraFa ? 'lume' : 'porto' : una.music?.(m); STORY.env = m => qui() ? S.flags.oraFa ? { capoFa: 'notte', cucinaFa: 'internoN' }[m] || null : null : una.env?.(m);
STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto) {
    for (const [id, l] of Object.entries(TOCCA)) { const p = W.stage.prop(id); if (p) p.act = { l, run: COSE38[id] }; }
    const s = W.stage.prop('scala'), n = W.stage.prop('nido'); if (s) s.act = { l: 'Sali', run: scala };
    if (n) n.act = { l: 'Guarda', run: C => S.flags.stopFa ? D(C, '| Il nido. Adesso c\'è un paio di guanti. I proprietari fingono di non conoscervi.') : R.nido(C) };
    if (S.flags.oraFa && m === 'capoFa') { const f = W.stage.prop('faro'); if (f) f.k = 'faroD1'; }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.faro = async W => { for (const k of ['elviraFa', 'nicoFa', 'uldFa']) addMember(k, 8); S.party = ['elviraFa', 'nicoFa', 'uldFa']; healAll(); W.enter(...LIBERO, true); return W.run(apri); };
