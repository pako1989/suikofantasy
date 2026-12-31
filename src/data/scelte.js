// Mappa delle scelte: i bivi della storia, per il Diario. Ogni voce: [capitolo, chi o cosa, valore scelto adesso, strade possibili, conta (1 = cambia il seguito)].
// Le strade percorse in altre partite restano sul dispositivo insieme ai finali; le altre non svelano nulla.
import { S } from '../state.js';
import { visti, scrivi, FINALI } from './finali.js';
const f = k => () => S.flags[k], di = (k, L) => () => { const i = L.indexOf(S.flags[k]); return i < 0 ? undefined : i; }, si = k => () => S.flags[k] === undefined ? undefined : S.flags[k] ? 0 : 1;
const quante = () => S.flags.soglia3 ? Math.min(3, Object.keys(S.flags.tenuti || {}).filter(k => k !== 'ione').length) : undefined;
export const SCELTE = [
  [1, 'La domanda del sogno', f('sogno'), ['Salvare quella persona', 'Non a quel prezzo', 'Prima dimmi chi sei'], 1],
  [1, 'La promessa a Ilaria', f('promessa'), ['Promesso', 'Più o meno intero', 'E tu mangia qualcosa']],
  [1, 'La borsa rubata', () => S.flags.zairaPersa !== undefined ? 1 : S.flags.zairaFine ? 0 : undefined, ['Fidarsi di Zaira', 'Chiamare le guardie'], 1],
  [1, 'La vecchia e i biscotti', f('biscotti'), ['Chi troverò?', 'Tornerò con dei biscotti']],
  [1, 'La sera della festa, con Nives', di('nivesBallo', [2, 1]), ['Ballare', 'Domani chiediamo spiegazioni']],
  [1, 'Sul ponte, con Ione', f('ioneScelta'), ['Prenderle la mano', 'Qualunque cosa sia, la cambiamo', 'Mi nascondi qualcosa']],
  [1, 'La notte del fuoco', di('salvata', ['celeste', 'minatori']), ['La casa di Celeste', 'Il mulino dei minatori'], 1],
  [1, 'L\'ufficiale ferito', si('kasimir'), ['Combattere al suo fianco', 'Proteggere i nostri'], 1],
  [2, 'La frase sulla pietra', si('detto'), ['Leggerla a tutti', 'Tenerla per sé'], 1],
  [2, 'Le trappole nella selva', f('trappole'), ['Toglierle e basta', 'In cambio di una lezione']],
  [2, 'Il fabbro del Varco', f('goranScelta'), ['Il silenzio', 'Ci sono porte da montare']],
  [2, 'La luce della Rocca', di('linea', ['apri', 'chiudi']), ['Accendere la luce', 'Tenerla spenta'], 1],
  [2, 'Al valico, davanti a Ilaria', f('valicoIlaria'), ['Torna con noi', 'Dimmi la verità', 'Il silenzio']],
  [3, 'L\'inverno di Ione', f('ioneInverno'), ['Imparare a ballare', 'Resta, se hai paura', 'Cosa succede dopo la musica?']],
  [3, 'Il prezzo di un passaggio', f('draganScelta'), ['Un ballo', 'Quanto vuoi?', 'Perché non te ne sei andato?']],
  [3, 'La domanda di Saya', f('sayaScelta'), ['La campana', 'E se non volesse?', 'Hai mangiato?']],
  [3, 'La diffidenza di Selene', f('seleneScelta'), ['Gli abbiamo aperto una porta', 'Venga a controllare']],
  [3, 'La voce sul trono', si('voce'), ['Portarla via', 'Lasciarla riposare'], 1],
  [3, 'L\'attrice allo specchio', f('amaliaScelta'), ['Cambia il finale', 'Venga da attrice', 'Lei cosa vorrebbe?']],
  [3, 'La lista di Saya', f('junScelta'), ['La pagherà', 'Adesso tocca a te']],
  [3, 'Il settimo rintocco', f('melaScelta'), ['Dalle la mano', 'Dille il suo nome', 'Tendere la mano a Mela']],
  [3, 'A chi dire la verità', di('verita', ['sarn', 'livia', 'nessuno']), ['Al tribuno Sarn', 'A Livia Corsaro', 'A nessuno'], 1],
  [4, 'L\'uomo sulla trave', f('corvoScelta'), ['Da che parte stai?', 'Cosa ci costa?', 'Perché la maschera?']],
  [4, 'L\'albero e il cavaliere', f('leandroScelta'), ['Il silenzio', 'Scrivere il nome', 'Presentarsi all\'albero']],
  [4, 'Le lanterne della Rocca', di('luci', ['spegni', 'usa']), ['Spegnere le pietre', 'Tenerle fino a primavera'], 1],
  [4, 'La veglia con Ione', f('ioneVeglia'), ['Il piede pestato', 'Lo scopriamo insieme', 'Un capo della sciarpa']],
  [4, 'Dopo il canto', f('padreScelta'), ['La sciarpa', 'Un saluto', 'Non più da sola']],
  [5, 'Una persona sulla soglia', () => S.flags.vigilia ? S.flags.ilariaNo ? 1 : S.flags.ilaria5 ? 0 : undefined : undefined, ['Viene con noi', 'Torna indietro'], 1],
  [5, 'La casa vicino al mulino', f('casaScelta'), ['Il disegno', 'La tazza', 'Tutto com\'è'], 1],
  [5, 'L\'ultima lanterna', f('vigiliaIone'), ['La inventiamo', 'La canzone', 'Il gesso']],
  [5, 'Le tre porte', () => { const n = quante(); return n === undefined ? n : n ? n > 2 ? 2 : 1 : 0; }, ['Tutti insieme', 'Qualcuno resta', 'Restano in tre'], 1],
];
// Che cosa ne è venuto: si legge solo quando è già successo in questa partita. Per ogni bivio, dal valore scelto alla riga (o a una funzione che la dà quando è il momento)
const F = k => S.flags[k], c2 = k => S.roster[k] || S.flags.tenuti?.[k];
export const ESITI = {
  'La domanda del sogno': () => F('vettaScelta') !== undefined && 'In cima alla torre qualcuno si ricordava la tua risposta, parola per parola.',
  'La borsa rubata': x => x ? !F('zairaPersa') && c2('zaira') && 'La notte del fuoco Zaira ha portato via quattro bambini dai tetti. Poi, quando le hai chiesto scusa, è venuta con voi.' : F('fine') && c2('zaira') && 'Zaira è rimasta. Dice che è per la cucina.',
  'La notte del fuoco': x => F('fine') && (x ? 'I minatori sono arrivati alla Rocca, e Berto con loro. Di Celeste vi resta il medaglione.' : 'Celeste è arrivata alla Rocca. Berto non è uscito dal mulino.'),
  'L\'ufficiale ferito': x => x ? F('kasimirCella') && 'L\'hai ritrovato in una cella, a Portoventa. Non ti ha chiesto niente, ed è venuto con voi.' : F('fine') && c2('kasimir') && 'Kasimir ha lasciato l\'esercito ed è venuto con voi.',
  'La frase sulla pietra': x => F('aperta') !== undefined && (x ? 'L\'ha letta Latta ad alta voce, la sera del voto, davanti a tutti.' : 'La sera del voto lo sapevano già tutti, perché gliel\'avevi detto tu.'),
  'La luce della Rocca': () => F('aperta') === undefined ? 0 : F('aperta') ? 'La Rocca ha votato per accenderla. Sono arrivati in trecentododici.' + (F('fine2') ? ' Al valico eravate in centodieci.' : '') : 'La Rocca ha votato per tenerla spenta. Holt ha lasciato quattro sacchi sul sentiero, senza dire chi siete.' + (F('fine2') ? ' Al valico eravate in trenta.' : ''),
  'A chi dire la verità': x => F('fronte') && ['Al tavolo della tregua Sarn vi ha ascoltato seduto.', 'Al tavolo della tregua Livia vi ha lasciato parlare.', 'Al tavolo della tregua nessuno dei due sapeva se fidarsi di voi.'][x],
  'Le lanterne della Rocca': x => F('fine4') && (x ? 'Latta ogni sera chiede il nome a una.' : 'Undici sono rimaste accese. Latta gliel\'ha chiesto, e hanno detto di sì.'),
  'Una persona sulla soglia': x => F('vetta') && (x ? 'In cima alla torre si è parlato di lei, e lei non c\'era.' : 'È salita fino in cima, e ha detto lei quello che doveva dire.'),
  'La casa vicino al mulino': x => F('vetta') && ['Il disegno è tornato in tasca a chi l\'aveva perso.', 'La tazza ha ritrovato chi ci beveva.', 'La candela è rimasta accesa, per chi arriva.'][x],
};
const esito = (t, x) => x === undefined ? '' : ESITI[t]?.(+x) || '';
export const raccogli = () => { const v = visti(), s = v.s ||= {}; let nuovo = 0; SCELTE.forEach(([c, t, val]) => { const x = val(); if (x === undefined) return; const k = c + t; s[k] ||= []; if (!s[k].includes(+x)) { s[k].push(+x); nuovo = 1; } }); if (nuovo) scrivi(v); return s; };
// Il riquadro per il Diario
export function mappaScelte(esc) {
  const s = raccogli(), v = visti().f || {}; let h = '', cap = 0, fatte = 0, tot = 0;
  for (const [c, t, val, L, conta] of SCELTE) { const x = val(), p = s[c + t] || []; fatte += p.length; tot += L.length; if (x === undefined && !p.length) continue; if (c !== cap) { cap = c; h += `<h4>Capitolo ${c}</h4>`; } h += `<div class="bivio${conta ? ' conta' : ''}"><p>${esc(t)}${conta ? ' <small>cambia il seguito</small>' : ''}</p><div>${L.map((n, i) => x !== undefined && +x === i ? `<span class="ora">${esc(n)}</span>` : p.includes(i) ? `<span class="gia">${esc(n)}</span>` : '<span class="no">strada non percorsa</span>').join('')}</div>${esito(t, x) ? `<p class="esito">${esc(esito(t, x))}</p>` : ''}</div>`; }
  const fin = Object.keys(FINALI); if (Object.keys(v).length) h += `<h4>Finali</h4><div class="bivio"><div>${fin.map(k => v[k] ? `<span class="gia">${esc(FINALI[k])}</span>` : '<span class="no">finale non visto</span>').join('')}</div></div>`;
  return h ? `<p>In oro la strada di questa partita, in chiaro quelle percorse in altre. Strade scoperte: ${fatte} di ${tot}.</p>${h}` : '<p>Nessun bivio, per ora.</p>';
}
