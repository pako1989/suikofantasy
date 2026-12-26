// La pesca: una prova facoltativa della storia principale. In tre luoghi c'è una canna sulla riva; quattro prede per luogo, segnate nel Bestiario del Diario.
// S.pesci tiene la misura migliore in centimetri: { id: cm }. Le prede si pagano solo la prima volta: dopo si ributtano, così non è un modo per fare corone.
// Per aggiungere un luogo: una voce in LUOGHI e quattro prede. Il gioco vero e proprio (schermo e regole) sta in src/pesca.js.
import { S } from '../state.js';
import { STORY, D, F } from './story.js';
import { ITEMS } from './chars.js';
import { Audio } from '../audio.js';
import { pesca } from '../pesca.js';
import '../art/propsPesca.js';

Object.assign(ITEMS, { amoF: { name: 'Amo Fortunato', slot: 'acc', mod: { vel: 6, dif: 4 }, price: 0, d: 'Velocità +6, Difesa +4. Non ha mai preso niente. Per questo è rimasto.' } });
export const LUOGHI = {
  ponteluce: { nome: 'Il fiume di Ponteluce', x: 22.4, y: 22, dir: 'right', premio: ['tisana', 3], aperto: () => F('villaggioVisto') && !F('sera') && !F('fuoco') && !F('cap5') },
  portoventa: { nome: 'I canali di Portoventa', x: 13, y: 25, dir: 'right', premio: ['pozione2', 3], aperto: () => true },
  altariva: { nome: 'Il canale grande di Altariva', x: 20, y: 25.4, dir: 'down', premio: ['tisana3', 1], aperto: () => F('amalia') },
};
// cm: misura minima e massima · peso: quanto è frequente · tiri: quanti strattoni servono · zona: larghezza della parte buona · vel: velocità del segno
export const PESCI = [
  { id: 'alborella', luogo: 'ponteluce', n: 'Alborella', cm: [8, 14], peso: 5, tiri: 2, zona: .34, vel: 2.3, oro: 8, d: 'Piccola, argentata, sempre in ritardo per qualcosa.' },
  { id: 'cavedano', luogo: 'ponteluce', n: 'Cavedano', cm: [25, 48], peso: 4, tiri: 3, zona: .3, vel: 2.7, oro: 14, d: 'Vive sotto il ponte e ha un\'opinione su chiunque ci passi sopra.' },
  { id: 'stivale', luogo: 'ponteluce', n: 'Stivale spaiato', cm: [27, 29], peso: 2, tiri: 2, zona: .4, vel: 1.8, oro: 5, d: 'Sinistro. In paese c\'è di sicuro qualcuno che cammina storto.' },
  { id: 'trota', luogo: 'ponteluce', n: 'Trota lunatica', cm: [38, 62], peso: 1.4, tiri: 4, zona: .22, vel: 3.3, oro: 40, d: 'Abbocca solo quando ha deciso lei. Poi cambia idea.' },
  { id: 'cefalo', luogo: 'portoventa', n: 'Cefalo di canale', cm: [28, 55], peso: 5, tiri: 3, zona: .3, vel: 2.6, oro: 25, d: 'Conosce i canali meglio dei gondolieri e, a differenza loro, non canta.' },
  { id: 'granchio', luogo: 'portoventa', n: 'Granchio', cm: [6, 11], peso: 4, tiri: 2, zona: .3, vel: 3, oro: 20, d: 'Ha tenuto l\'amo con una chela sola, per far vedere che poteva.' },
  { id: 'bolletta', luogo: 'portoventa', n: 'Bottiglia con ricevuta', cm: [22, 24], peso: 2, tiri: 2, zona: .38, vel: 2, oro: 10, d: 'Dentro non c\'è una mappa. C\'è una ricevuta, pagata due volte.' },
  { id: 'orata', luogo: 'portoventa', n: 'Orata del doge', cm: [35, 58], peso: 1.4, tiri: 4, zona: .22, vel: 3.4, oro: 80, d: 'Ha una striscia d\'oro sulla fronte, e la porta come una carica pubblica.' },
  { id: 'carpa', luogo: 'altariva', n: 'Carpa di palazzo', cm: [40, 75], peso: 5, tiri: 3, zona: .28, vel: 2.7, oro: 40, d: 'È abituata al pane bianco. L\'esca l\'ha accettata per educazione.' },
  { id: 'rosso', luogo: 'altariva', n: 'Pesce rosso', cm: [5, 31], peso: 4, tiri: 2, zona: .28, vel: 3.1, oro: 30, d: 'Qualcuno l\'ha liberato da una boccia. Da allora non ha mai smesso di crescere.' },
  { id: 'guanto', luogo: 'altariva', n: 'Guanto da sera', cm: [30, 32], peso: 2, tiri: 2, zona: .36, vel: 2.1, oro: 20, d: 'Di seta, lungo fino al gomito. Saluta ancora con una certa classe.' },
  { id: 'storione', luogo: 'altariva', n: 'Storione anziano', cm: [95, 160], peso: 1.4, tiri: 5, zona: .22, vel: 3.3, oro: 150, d: 'Era già qui quando la città aveva solo due ponti. Li preferiva.' },
];
export const presi = l => PESCI.filter(q => (!l || q.luogo === l) && S.pesci?.[q.id]).length;
// Chi manca all'appello abbocca un po' più volentieri
export const abbocca = (l, r = Math.random()) => { const L = PESCI.filter(q => q.luogo === l), w = q => q.peso * (S.pesci?.[q.id] ? 1 : 1.8); let k = r * L.reduce((a, q) => a + w(q), 0); return L.find(q => (k -= w(q)) <= 0) || L[0]; };

const riva = m => async C => {
  const L = LUOGHI[m]; C.scene(); C.face(S.party[0], L.dir); if (!presi()) await D(C, `| Una canna da pesca appoggiata alla riva, con un secchio. Sul secchio c'è scritto: «Usatela pure. Poi rimettetela dritta.»`);
  let r = await C.choose(`${L.nome}. Prese diverse: ${presi(m)} su 4.`, ['Pescare', 'Come si fa', 'Lasciare la canna']);
  if (r === 1) { await D(C, `| Quando il galleggiante va giù, si tira. Non prima: i pesci se ne accorgono.\n| Poi comincia il braccio di ferro. Si dà uno strattone quando il segno passa nella parte verde. Al terzo errore il filo si allenta e la preda saluta.`); r = await C.choose('Provare?', ['Pescare', 'Lasciare la canna']) ? 2 : 0; }
  while (r === 0) {
    C.end(); const q = abbocca(m), esito = await pesca(q, L.nome, C); if (esito === 'smetti') break;
    if (esito !== 'preso') await D(C, esito === 'presto' ? `| L'acqua si increspa. Sotto, qualcuno ha visto tutto e se n'è andato.` : esito === 'tardi' ? `| Il galleggiante torna su da solo. L'esca non c'è più. Era buona, a quanto pare.` : `| Il filo si allenta di colpo. Resta un cerchio nell'acqua, che si allarga con molta calma.`);
    else {
      const cm = Math.round(q.cm[0] + Math.random() ** 1.6 * (q.cm[1] - q.cm[0])), era = S.pesci?.[q.id] || 0; S.pesci = { ...S.pesci, [q.id]: Math.max(era, cm) }; Audio.sfx('chest');
      await D(C, `| ${q.n}, ${cm} centimetri. ${era ? cm > era ? `La migliore finora era di ${era}.` : 'Già vista: torna in acqua, con l\'aria di chi l\'ha scampata.' : q.d}`);
      if (!era) { C.gold(q.oro); if (presi(m) === 4) { await D(C, `| Nel secchio, sotto a tutto, c'è un pacchetto con un biglietto. «A chi ha avuto pazienza.»`); C.give(...L.premio); } if (presi() === PESCI.length) { await D(C, `| Legato alla canna c'è un amo d'argento, consumato e lucido. Non era lì, prima. O forse bisognava prendere tutto il resto per vederlo.`); C.give('amoF', 1); } }
      C.save(); const p = C.W.stage.prop('canna'); if (p) p.segno = 0;
    }
    r = await C.choose(`Prese diverse: ${presi(m)} su 4.`, ['Ancora una', 'Basta così']);
  }
};
const una = STORY.dress;
STORY.dress = (m, W) => { una(m, W); const L = LUOGHI[m]; if (S.storia || !L || !L.aperto()) return; const p = W.stage.addProp('canna', L.x, L.y, { id: 'canna' }); p.act = { l: 'Pesca', run: riva(m) }; p.segno = presi() ? 0 : 1; };
