// Il viaggio raccontato alla fine della storia principale: chi c'era e com'è andata questa partita, compagno per compagno. ATTENZIONE: contiene la trama.
// Si scrive quando si arriva a un finale (`segna()` in finali.js) e resta sul dispositivo (visti().viaggi): si rilegge con il finale. Niente sul futuro di nessuno: quello lo raccontano il finale e i seguiti.
// Non importa incarichi.js: caricato troppo presto cambia l'ordine in cui i luoghi si riempiono.
// Per ogni compagno una frase (BASE), poi al massimo due cose che dipendono da come si è giocato (`fatti()`). Prova: test/ricordo.cjs. Un compagno nuovo vuole la sua frase.
import { S } from '../state.js';
import { SKILLS, CHARS } from './chars.js';
import { VENTI, NOMI } from './story5.js';
const F = k => S.flags[k], nome = k => NOMI[k] || CHARS[k].name.split(' ')[0];
export const BASE = {
  nives: () => 'Ha ricucito tutti, insultandoli uno per uno.',
  brando: () => 'È partito con i creditori alle spalle, ed è rimasto per la cucina.',
  latta: () => 'Teo dava la buonanotte a bassa voce. Latta rispondeva a voce alta.',
  ione: () => 'Ha detto «sei in ritardo» appena sveglia. Poi ha ballato, una volta, e si è tenuta il piede pestato.',
  zaira: () => F('zairaPersa') ? 'Aren aveva chiamato le guardie. Lei è tornata lo stesso, la notte del fuoco, e le sue ragioni se l\'è tenute.' : 'Ha rubato mezza borsa e ha viaggiato con loro finché non erano pari. Il conto lo teneva lei.',
  kasimir: () => F('kasimir') === true ? 'Una notte Aren gli ha coperto il fianco sinistro. Lui ha detto che era la sua guardia.' : 'È andato da solo dentro il fumo, salutando con due dita. L\'hanno ritrovato in una cella, educatissimo.',
  celeste: () => 'Novantanove volte ha sentito i passi andare dall\'altra parte. Questa volta no.',
  ottavia: () => 'L\'avevano chiusa in cella per una domanda. Ha continuato a farla.',
  goran: () => 'Da undici anni non faceva più spade. Ha ripreso in mano il martello, e nessuno ha detto niente.',
  fosco: () => 'A tavola ha sempre contato un piatto in più.',
  runa: () => 'Riconosceva tutti dall\'odore. Grigio ha deciso ogni sera accanto a chi dormire.',
  dragan: () => 'Ha raccontato tante volte come ha perso l\'occhio, e mai nello stesso modo.',
  amalia: () => 'Di giorno faceva la principessa, di sera la recitava. Per strada ha smesso di contare le repliche.',
  milo: () => 'Prima di ogni salto lui e Mela contavano fino a tre. Insieme.',
  saya: () => 'Cercava il suo maestro. L\'ha trovato, e si è presentata da capo.',
  selene: () => 'Controllava che non mancasse nessuno. Tutte le sere, senza dirlo.',
  vera: () => 'Ha ascoltato le pietre con l\'orecchio a terra e una scarpa sola.',
  oreste: () => 'Settantun anni, e il piede sempre nel posto sbagliato. Era una scuola.',
  corvo: () => 'Faceva la spia per tutti. Qui non glielo ha chiesto nessuno, ed è rimasto.',
  ilaria: () => 'È arrivata per ultima, dopo averli seguiti da lontano per tutto il tempo.',
};
// Come si apre la pagina, finale per finale
export const APRE = {
  campana: ['Quello che è successo stavolta', 'La campana ha riportato tutti al primo giorno, e nessuno se lo ricorda. È rimasto scritto qui.'],
  silenzio: ['Il viaggio, come è andato', 'Le luci si sono spente. Quello che hanno fatto insieme, no.'],
  maschera: ['Quelli che c\'erano', 'L\'uomo con la maschera non sa più dire i loro nomi. Qui ce ne sono ancora, quasi tutti.'],
  venti: ['Quello che hanno regalato', 'Loro non se lo ricordano più. È scritto qui, così qualcuno lo sa.'],
};
export const MANCA = 'Qui c\'era un nome.';
const primo = (o, id, sep) => Object.entries(o || {}).filter(([k]) => k.split(sep)[0] === id).sort((a, b) => b[1] - a[1])[0];
function fatti(id, ci) {
  const L = S.legami || {}, m = S.roster[id] || S.flags.tenuti?.[id] || {}, r = [], N = k => ci.has(k) ? nome(k) : null;
  const c = primo(L.copre, id, ':'); if (c && N(c[0].split(':')[1])) r.push(`Ha preso un colpo al posto di ${N(c[0].split(':')[1])}.`);
  if (L.parla?.[id]) r.push('Ha provato a parlare anche con chi alzava la spada.');
  const s = primo(L.salva, id, ':'); if (s && N(s[0].split(':')[1])) r.push(`Ha rimesso in piedi ${N(s[0].split(':')[1])}${s[1] > 4 ? ', tante volte' : s[1] > 1 ? ', più di una volta' : ''}.`);
  const f = Object.entries(L.fianco || {}).map(([k, n]) => [k.split('+'), n]).filter(([k, n]) => n >= 10 && k.includes(id) && N(k.find(q => q !== id))).sort((a, b) => b[1] - a[1])[0]; if (f) r.push(`Quasi sempre accanto a ${N(f[0].find(q => q !== id))}.`);
  const e = Object.entries(m.evo || {})[0]; if (e) r.push(`Per strada ha imparato «${SKILLS[`${e[0]}_${e[1]}`].name}».`);
  return r.slice(0, 2);
}
// { t, d, n: riga dei conti, L: [[id, nome, testo]] }
export function ricordo(fine) {
  const persi = fine === 'maschera' ? Object.keys(S.flags.tenuti || {}).filter(k => k !== 'ione') : [], c = VENTI.filter(k => S.roster[k] || S.flags.tenuti?.[k] || k === 'ione'), ci = new Set(['aren', ...c.filter(k => !persi.includes(k))]);
  const q = (n, a, b) => n > 1 ? `${n} ${b}` : n ? `${n} ${a}` : '', L = c.map(k => persi.includes(k) ? ['', '', MANCA] : [k, nome(k), [BASE[k](), ...fatti(k, ci)].join(' ')]);
  return { t: APRE[fine][0], d: APRE[fine][1], n: [q(ci.size - 1, 'compagno', 'compagni'), q(Object.keys(S.flags).filter(k => k.startsWith('i_') && S.flags[k] === 2).length, 'favore finito', 'favori finiti'), q((S.flags.opere || []).length, 'opera alla Rocca', 'opere alla Rocca'), q(S.flags.arresi || 0, 'nemico lasciato andare', 'nemici lasciati andare')].filter(Boolean).join(' · '), L };
}
