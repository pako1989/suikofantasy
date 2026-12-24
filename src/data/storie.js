// Le storie a parte: elenco, sblocco e avvio, dalla voce «Altre storie» del titolo. Qui niente trama.
// Ogni storia ha i suoi salvataggi (vedi posto() in state.js) e non tocca la partita principale.
import { S, newGame, DIFF, peek } from '../state.js';
import { ui } from '../ui.js';
import { visti, scrivi } from './finali.js';
import { wait } from '../util.js';
import { STORY } from './story.js';
export const unFinale = () => Object.keys(visti().f || {}).length > 0;
// id: anche il prefisso dei salvataggi e la funzione d'avvio in STORY. items e gold: con che cosa si comincia
export const STORIE = [
  { id: 'zaira', nome: 'Il colpo di Zaira', eroe: 'zaira', aperta: () => true, d: 'Un furto, quattro complici, un piano perfetto. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 3, tisana: 1 }, gold: 12 },
  { id: 'nord', nome: 'L\'ultimo treno per il Nord', eroe: 'emma', aperta: () => true, d: 'Un treno fermo nella neve, una notte sola, e tutti i passeggeri che dicono bugie. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 3, tisana: 2 }, gold: 9 },
  { id: 'capitana', nome: 'La Capitana', eroe: 'ilaria', aperta: unFinale, d: 'Quello che la storia principale non racconta. Da leggere dopo.', items: {}, gold: 0 },
  { id: 'primo', nome: 'Il primo rintocco', eroe: 'arenG', aperta: unFinale, d: 'La storia che viene prima di tutte le altre. Da leggere dopo.', items: { pozione: 4, tisana: 2 }, gold: 12 },
];
export const storia = id => STORIE.find(s => s.id === id);
export const finita = id => !!visti()[id];
export const chiudi = id => { const v = visti(); v[id] = 1; scrivi(v); };
export async function inizio(g, id) {
  const s = storia(id); g.mode = 'world'; ui.log.length = ui.vicini.length = 0; newGame(); S.storia = id; S.eroe = s.eroe; S.items = { ...s.items }; S.gold = s.gold; await wait(0);
  S.diff = await ui.choose('Scegli la difficoltà. Potrai cambiarla quando vuoi dal menu, alla voce Opzioni.', DIFF.map(d => `${d.n}. ${d.d}`));
  return STORY[id](g.world);
}
// go(f): lascia il titolo ed esegue f; resume(posto): riprende un salvataggio
export async function altreStorie(g, go, resume) {
  for (;;) {
    const n = await ui.choose('Storie più brevi, ognuna con il suo salvataggio: la partita principale non si tocca.', [...STORIE.map(s => `${s.nome}${finita(s.id) ? ' (finita)' : ''}${s.aperta() ? '' : ' (si apre dopo aver finito il gioco)'}`), 'Indietro']); const s = STORIE[n]; if (!s) return;
    if (!s.aperta()) { await ui.choose(`«${s.nome}» racconta cose che il gioco vuole dirti per primo. Si apre da sola quando arrivi a un finale, uno qualsiasi.`, ['Va bene']); continue; }
    const c = peek(s.id + '.auto'), p = peek(s.id + '.1'), L = []; if (c) L.push(['Continua', () => resume(s.id + '.auto')]); if (p) L.push(['Carica l\'ultimo riposo', () => resume(s.id + '.1')]);
    L.push([c ? 'Ricomincia dall\'inizio' : 'Comincia', () => go(() => inizio(g, s.id))]); const r = await ui.choose(s.d, [...L.map(q => q[0]), 'Indietro']); if (L[r]) return L[r][1]();
  }
}
