// Incarico facoltativo del capitolo 5, alla Rocca: i disegni di Lina perdono i pezzi. ATTENZIONE: parla di quello che succede nel capitolo 5. Le regole comuni sono in incarichi.js, il foglio in src/disegno.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { manca } from '../disegno.js';
import { INCARICHI, affida, corso, fatto, stato, rifai } from './incarichi.js';
const aperto = () => F('cap5') && !F('soglia1'), DETTI = ['l_martello', 'l_mina', 'l_gallina', 'l_holt'], passo = () => { const i = DETTI.findIndex(k => !F(k)); return i < 0 ? 4 : i; };
INCARICHI.push({ id: 'fogli', t: 'I fogli di Lina', cap: 5, dove: 'Rocca Sommersa', premio: 'un disegno', aperto,
  ora: () => [`Lina ha disegnato tutto quello che c'è alla Rocca, e adesso i fogli perdono i pezzi. Servono occhi buoni: guardare il primo con lei.`, `Dal foglio della fucina è sparito il martello. Bisogna dirlo a Mina: lei non sa di averlo avuto.`, `Il martello è tornato al suo posto. Lina ha un secondo foglio: quello delle galline.`, `Manca una gallina, quella con la sciarpa. Holt tiene il conto, alla Rocca.`, `Le galline sono di nuovo sette. Resta l'ultimo foglio di Lina, quello con tutti.`][passo()],
  poi: () => F('l_tutti') ? 'Sull\'ultimo foglio adesso c\'è anche Lina. L\'hanno disegnata in tanti, un tratto a testa. Ha sei mani, e le tiene qualcuno.' : 'Sull\'ultimo foglio adesso c\'è anche Lina. L\'ha disegnata Aren. Somiglia a una rapa, ma a una rapa precisa.' });
ITEMS.disegnoL = { name: 'Disegno di Lina', slot: 'acc', mod: { res: 16, vel: 6, pv: 90 }, price: 0, d: 'Resistenza +16, Velocità +6, PV massimi +90. C\'è Aren, con la spada dalla parte sbagliata. Dietro c\'è scritto: «Torna.»' };

// ---------------------------------------------------------------- I pastelli
const N = '#4a3a5a', l = (d, c = N, w = 3, f = 'none') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`, c = (x, y, r, f, s = N, w = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`, g = (x, y, s, t) => `<g transform="translate(${x} ${y}) scale(${s})">${t}</g>`;
const scarabocchio = (x, y, w, h, q) => { let d = `M${x} ${y}`; for (let i = 1; i <= 9; i++) d += `L${x + (i % 2 ? w : 0)} ${(y + h * i / 9).toFixed(1)}`; return l(d, q, 5); };
// Una persona come la disegna Lina, piedi in (0, 0): v vestito, k capelli, x quello che la distingue
const persona = (x, y, nome, v, k, extra = '', s = 1) => g(x, y, s, l('M-5 -18L-7 0M5 -18L7 0') + l('M-10 -40L-20 -26M10 -40L20 -26') + l('M-8 -44H8L13 -16H-13Z', v, 3, v) + c(0, -56, 11, '#f7d9ba') + l('M-10 -60Q0 -76 10 -60', k, 5) + `<circle cx="-4" cy="-57" r="1.6" fill="${N}"/><circle cx="4" cy="-57" r="1.6" fill="${N}"/>` + l('M-4 -51Q0 -47 4 -51', '#b8434a', 1.8) + extra) + `<text x="${x}" y="${y + 14}">${nome}</text>`;
const gallina = (x, y, q, extra = '', s = 1) => g(x, y, s, l('M-4 0V9M4 0V9', '#d98a2c', 2.4) + l('M-18 -14Q-16 2 0 2Q16 2 15 -12L18 -24Q10 -30 7 -18Q-4 -8 -18 -14Z', N, 2.4, q) + l('M18 -22L25 -19L18 -17', '#d98a2c', 2.4, '#d98a2c') + l('M9 -26L11 -33L14 -27L18 -32L18 -25', '#c8433a', 2.4) + `<circle cx="13" cy="-21" r="1.7" fill="${N}"/>` + extra);
const FUCINA = dopo => l('M0 192Q150 186 300 194', '#8a7a6a', 4) + l('M18 190V96Q50 58 84 96V190Z', N, 3, '#b6aeb8') + l('M34 188V130Q51 108 68 130V188Z', N, 2.4, '#3a3040') + scarabocchio(41, 146, 20, 36, '#e8842c') + scarabocchio(46, 162, 10, 22, '#f2c43a')
  + l('M196 190L202 170H190L184 156H246L236 170H226L232 190Z', N, 3, '#8f94a4') + l('M96 40H214', '#9a6a3e', 5) + l('M112 42L104 88M112 42L122 88M107 64H118', '#6f7686', 3.6) + l('M146 42V54M136 76Q132 54 146 54Q160 54 156 76', '#6f7686', 4.4)
  + (dopo ? '' : l('M188 42V88', '#c8433a', 5) + l('M174 86H202V100H174Z', N, 2.6, '#6f7686')) + l('M100 188L96 162H124L120 188Z', N, 2.6, '#6fa8dc') + l('M97 162Q110 142 123 162', N, 2) + c(262, 52, 12, '#f2c43a') + l('M262 28V40M250 66H274', N, 2.6) + persona(158, 188, 'Mina', '#8a5a3a', '#2f2830', c(0, -72, 5, '#2f2830', '#2f2830'), 1.05);
const GALLINE = dopo => l('M0 200Q150 194 300 202', '#7f9a5a', 4) + l('M10 84H290M10 104H290', '#b08a58', 4) + [24, 88, 152, 216, 278].map(x => l(`M${x} 70V122`, '#b08a58', 5)).join('') + gallina(46, 64, '#f4f0e6', '', .95) + gallina(128, 62, '#4a4452', '', .9) + gallina(212, 64, '#e2a05a', '', .72) + gallina(52, 172, '#e2a05a', '', 1.45)
  + (dopo ? '' : gallina(122, 170, '#f4f0e6', l('M4 -14Q12 -8 19 -14M8 -12L4 2M12 -11L11 3', '#d2404a', 4.4), 1.12)) + gallina(190, 176, '#f4f0e6', [[-8, -8], [0, -4], [7, -8], [-1, -11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${N}"/>`).join(''), 1.1) + gallina(254, 172, '#b8a4cc', '', 1.05) + [[84, 196], [96, 200], [156, 198], [222, 198], [234, 202]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#d9a92c"/>`).join('');
const spada = l('M-20 -26L-32 -50', '#8f94a4', 3.4) + l('M-24 -28L-17 -32', '#d9a92c', 3);
const TUTTI = dopo => l('M0 95Q150 91 300 96M0 187Q150 183 300 188', '#c9b48e', 3) + persona(40, 94, 'Holt', '#3f6a9a', '#9a9aa2', l('M-1 -61H9V-54H1Z', N, 2, N) + l('M-6 -48Q0 -40 6 -48', '#9a9aa2', 4)) + persona(98, 94, 'Mina', '#8a5a3a', '#2f2830', c(0, -72, 5, '#2f2830', '#2f2830')) + persona(156, 94, 'Oste', '#b8603a', '#f7d9ba', l('M-7 -49Q0 -36 7 -49', '#a8703c', 5), 1) + persona(214, 94, 'Ada', '#4f8a52', '#4a3040', c(-4, -57, 4, 'none', '#d9a92c', 1.8) + c(4, -57, 4, 'none', '#d9a92c', 1.8)) + persona(268, 94, 'Jun', '#6a5aa0', '#2f2830')
  + persona(34, 186, 'Pico', '#4a9a86', '#4a3428', '', .74) + persona(90, 186, 'Sara', '#c98a4c', '#a84e34', l('M9 -62Q17 -48 12 -36', '#a84e34', 4.6)) + persona(206, 186, 'Aren', '#3a6aa8', '#7b4a2c', spada + l('M-8 -44H8', '#c8433a', 5)) + persona(262, 186, 'Nives', '#8ac0c8', '#ecc860', l('M-10 -58V-46M10 -58V-46', '#ecc860', 4.6));
const guarda = async (C, d) => { C.end(); const e = await manca(d); C.scene(); if (e !== null) S.flags.l_e = (S.flags.l_e || 0) + e; return e; }, segna = (C, k) => { set(k); C.save(); rifai(C); };
export const FOGLI = {
  mina: { titolo: 'La fucina', svg: FUCINA, opz: ['Il martello', 'La scala', 'Il secchio', 'La finestra'], no: ['', 'Una scala non c\'era. Mi pare.', 'Il secchio c\'è ancora. È blu.', 'Nella grotta non ci sono finestre.'], si: 'Il martello. Quello col manico rosso.', qui: [188, 72, 32], aiuto: 'Era qui, vicino al ferro di cavallo.' },
  holt: { titolo: 'Le galline', svg: GALLINE, opz: ['Quella con la sciarpa', 'Quella col cappello', 'Quella a pallini', 'Quella verde'], no: ['', 'Col cappello? Magari.', 'I pallini ci sono ancora.', 'Verde non ce l\'ho, il pastello.'], si: 'Quella con la sciarpa.', qui: [124, 158, 34], aiuto: 'Era qui, davanti a tutte.' },
  tutti: { titolo: 'Tutti', svg: TUTTI, domanda: 'Sembra uguale a prima. Chi manca?', opz: ['Tu, Lina', 'Nessuno', 'Quello del posto vuoto', 'Nives'], no: ['', 'Lo dicevo anch\'io. Però non è vero.', 'Lui lo so. Il posto gliel\'ho lasciato apposta. Ne manca un altro.', 'Nives è lì, coi capelli gialli.'], si: 'Io?', aiuto: 'Pensa a chi c\'era quando l\'ho fatto. Proprio a tutti.' },
};
const boh = C => D(C, `bimba n| Va bene. Il foglio lo tengo io. Lo tengo forte.`);
const foglio1 = async C => {
  await D(C, `bimba n| Questo è la fucina. Tu guardi forte. Poi sbatti le palpebre, perché tanto prima o poi le sbatti. E lui si porta via una cosa.\naren n| Lui chi?\nbimba n| Non lo so. Non si fa vedere, sennò lo disegnavo.`); if (await guarda(C, FOGLI.mina) === null) { await boh(C); return false; }
  await D(C, `bimba s| Il martello! È vero!\n| Lina riprende il pastello rosso e lo rifà, più grosso di prima. Questa volta la riga rimane.\nbimba n| Però devi dirlo a Mina. Se lo sappiamo solo noi, è solo un disegno.`); segna(C, 'l_martello'); return false;
}, foglio2 = async C => {
  await D(C, `bimba f| Mina batte! Si sente fin qui!\nbimba n| Adesso le galline. Sono difficili, perché si muovono anche ferme.`); if (await guarda(C, FOGLI.holt) === null) { await boh(C); return false; }
  await D(C, `bimba n| Quella con la sciarpa. Era la mia preferita, e me l'ero scordata. Come si fa a scordarsi la preferita?\naren t| Non sei tu che dimentichi, Lina.\nbimba n| Lo so. Però succede nella mia testa.\nbimba n| Le galline le conta Holt.`); segna(C, 'l_gallina'); return false;
};
const mina = async C => {
  C.scene(); await D(C, `| Mina batte il ferro con una pietra. Ha le nocche sbucciate.\nfabbro n| Che c'è? Si è sempre fatto così.\naren n| No. Lei ha un martello.\nfabbro n| Un mar... e a che serve?\naren n| Manico corto, dipinto di rosso. Sta appeso accanto al ferro di cavallo.\n@wait 500\nfabbro s| Non è dipinto. È il fazzoletto. Ci ho fasciato il manico io, perché mi scivolava. Avevo le mani piccole.`); Audio.sfx('knock');
  await D(C, `| Si gira. Il martello è appeso al chiodo. Forse c'è sempre stato. Forse da adesso.\nfabbro t| Tutta la mattina con un sasso. E mi pareva normale.\naren n| È questo che fa più paura.\nfabbro d| No. Quello che fa paura è se nessuno viene a dirtelo.`); ui.toast('Tornato: <b>il martello di Mina</b>'); segna(C, 'l_mina');
}, holt = async C => {
  C.scene(); await D(C, `aren n| Sergente, quante galline abbiamo?\nsergente n| Sei. È scritto. L'ho scritto io.\naren n| E in mano quanti chicchi ha?\n| Holt apre la mano. Un chicco per gallina, tutte le mattine, prima di chiunque altro. Li conta. Li riconta.\nsergente s| ...Sette.\naren n| Una ha la sciarpa. Rossa.\nsergente n| Figliolo, una gallina con la sciarpa è una cosa che uno si ricorda.\n@wait 600\nsergente c| ...Gliel'ho fatta io. Aveva freddo.`); Audio.sfx('ok');
  await D(C, `| Da dietro una cassa arriva un coccodè offeso, di chi aspetta la colazione da un'ora.\nsergente n| Che resti fra noi, la sciarpa.\naren f| Lina l'ha disegnata.\nsergente n| Allora è un documento.`); ui.toast('Tornata: <b>la settima gallina</b>'); segna(C, 'l_holt');
};
const fine = async C => {
  await D(C, `bimba f| Sette! Le ho sentite!\nbimba n| Questo è l'ultimo. Ci sono tutti. Vicino a Sara c'è un posto vuoto: lì ci va uno grande. La faccia non me la ricordo, però il posto glielo tengo.\nbimba n| Guarda forte. Questo è quello importante.`); if (await guarda(C, FOGLI.tutti) === null) { await boh(C); return false; }
  await D(C, `bimba s| Io?\n| Lina cerca con il dito. Una faccia alla volta, tutta la fila di sopra, tutta la fila di sotto.\nbimba t| Io non ci sono.\naren s| Quando sei sparita? Adesso?\n@wait 600\nbimba n| ...No. Non mi sono mai fatta.\n@wait 400\nbimba n| Ero di qua dal foglio. Quando uno disegna tutti, gliene manca sempre uno.`);
  await D(C, `bimba t| Stamattina Holt mi ha chiamata «la bimba». Ho pensato: ecco, tocca a me. E mi dicevo il nome da sola, piano, per non disturbare.\naren n| Dammi il pastello.\nbimba s| Tu sai disegnare?\naren n| No.`);
  const r = await C.choose('Accanto al posto vuoto c\'è ancora un po\' di carta.', ['Disegnarla da solo, come viene', 'Chiamare tutti: un tratto a testa']);
  if (r) { set('l_tutti'); await D(C, `| Holt fa le scarpe, con le stringhe annodate due volte. Mina fa le braccia. Sara fa la treccia, e ci mette un'eternità. Pico fa una mano. Poi un'altra. Poi ne fa una anche chi non sapeva dove mettere la sua.\nbimba r| Ho sei mani!\nsergente n| Regolare. Una per ognuno che ti tiene.\n| Il posto vuoto e Lina adesso sono vicini. Una delle sei mani è finita proprio lì.`); }
  else await D(C, `| Aren si impegna. Tiene la lingua fra i denti. Fa la testa, poi si accorge che non c'è più spazio per il resto.\nbimba n| È una rapa.\naren n| È il tuo vestito.\nbimba r| È una rapa con le trecce!\n| Ride così forte che dal fondo della grotta qualcuno si affaccia a vedere. E tutti, vedendola, dicono la stessa cosa. Dicono: «Lina».`);
  await D(C, `| Sotto, lei scrive il nome. Quattro lettere, grandi. La N viene al contrario, e nessuno la corregge.\nbimba f| Così se smetto di dirlo, è scritto.\nbimba n| Questo è per te. Ci sei tu da solo, ma dietro c'è scritta una cosa. Leggila quando sei là.`); C.give('disegnoL', 1); if ((S.flags.l_e || 0) < 2) C.give('tisana5', 2); return true;
};
const chiede = `bimba n| Mi chiamo Lina. Mi chiamo Lina. Aspetta, che adesso posso smettere un momento: ci sei tu.\nbimba n| Tu hai gli occhi buoni?\naren n| Abbastanza.\nbimba n| Ho disegnato tutto quello che c'è qui. Tutto. Ieri, prima del rintocco. E adesso i fogli perdono i pezzi. Io li guardo e mi sembrano giusti. Ma non sono giusti. Lo sento qui.\n| Si tocca la pancia.`;
const lina = sempre => { const t = affida('fogli', chiede, `bimba f| Allora guardi tu e io disegno. Sono tre fogli. Quando sei pronto, dimmelo.`, `bimba n| Va bene. Allora ricomincio. Mi chiamo Lina. Mi chiamo Lina.`,
  () => F('l_gallina') ? `bimba n| Holt è laggiù, vicino alla stele. Digli della sciarpa.` : `bimba n| Mina sta dove c'è la forgia. Digli... dille del martello.`, () => passo() === 4, fine, C => fatto('fogli') ? turns('lina5b' + (F('l_tutti') || 0), ...(F('l_tutti') ? [`bimba f| Pico dice che la mano più bella è la sua. È quella con sette dita.`] : [`bimba r| Mi chiamano tutti «Rapa». Però prima dicono Lina, e poi Rapa.`]), `bimba n| Il posto vuoto è ancora vuoto. Io ogni tanto gli dico ciao.`)(C) : sempre(C));
  // I primi due fogli si guardano quando tocca a loro: poi bisogna andarlo a dire a qualcuno
  return async C => { if (corso('fogli') && aperto() && (passo() === 0 || passo() === 2)) { C.scene(); return passo() ? foglio2(C) : foglio1(C); } return t(C); }; };

const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'rocca' || S.storia || !F('cap5')) return L; const co = corso('fogli') && aperto(), di = (k, f) => { const n = L.find(q => (q.id || q.look) === k); if (n) f(n); };
  di('bimba', n => { n.segno = aperto() && !stato('fogli') || co && passo() % 2 === 0; n.talk = lina(n.talk); });
  if (co && passo() === 1) di('fabbro', n => { n.talk = mina; n.segno = 1; delete n.verb; });
  // Holt può avere da dire anche per un altro incarico: quello viene prima
  if (co && passo() === 3) di('sergente', n => { if (!n.segno) { n.talk = holt; n.segno = 1; } });
  return L;
};
