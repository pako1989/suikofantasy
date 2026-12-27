// Le storie a parte: elenco, sblocco e avvio, dalla voce «Altre storie» del titolo. Qui niente trama.
// Ogni storia ha i suoi salvataggi (vedi posto() in state.js; le schermate sono in src/salvataggi.js) e non tocca la partita principale.
import { S, newGame, DIFF, conserva } from '../state.js';
import { ui } from '../ui.js';
import { visti, scrivi } from './finali.js';
import { wait } from '../util.js';
import { STORY } from './story.js';

export const unFinale = () => Object.keys(visti().f || {}).length > 0;
// Il seguito della storia principale: solo dopo un finale in cui il tempo va avanti
const DOPO = ['venti', 'silenzio'], mondi = () => DOPO.filter(k => visti().f?.[k]);
// id: anche il prefisso dei salvataggi e la funzione d'avvio in STORY. items e gold: con che cosa si comincia
export const STORIE = [
  { id: 'zaira', nome: 'Il colpo di Zaira', eroe: 'zaira', aperta: () => true, d: 'Un furto, quattro complici, un piano perfetto. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 3, tisana: 1 }, gold: 12 },
  { id: 'nord', nome: 'L\'ultimo treno per il Nord', eroe: 'emma', aperta: () => true, d: 'Un treno fermo nella neve, una notte sola, e tutti i passeggeri che dicono bugie. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 3, tisana: 2 }, gold: 9 },
  { id: 'rotta', nome: 'Rotta Malanotte', eroe: 'dragan', aperta: () => true, d: 'Una nave rattoppata, una tempesta che ha un nome, e un capitano che non racconta mai due volte la stessa storia. La rotta la scegli tu. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 4, tisana: 2 }, gold: 8 },
  { id: 'corone', nome: 'Il Crepuscolo delle Corone', eroe: 'aethel', aperta: () => true, d: 'L\'ultima notte di un impero. Tutti scappano dalla capitale; uno solo ci entra, per leggere un elenco prima che lo brucino. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 4, tisana: 2 }, gold: 11 },
  { id: 'borgo', nome: 'Sette giorni a Borgo Sale', eroe: 'tore', aperta: () => true, d: 'Un postino supplente, sei lettere in ritardo e un paese dove nessuno si parla. La settimana finisce male, e poi ricomincia. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 4, tisana: 2 }, gold: 7 },
  { id: 'torneo', nome: 'Il torneo delle lame spuntate', eroe: 'bruna', aperta: () => true, d: 'Un\'arrotina, un eterno perdente e un pastore che ha paura della folla finiscono per sbaglio nel torneo più famoso del regno. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 4, tisana: 2 }, gold: 9 },
  { id: 'mostro', nome: 'Il mostro di Nives', eroe: 'nivesG', aperta: () => true, d: 'Doveva solo consegnare delle bende. Un paese malato, un mostro che urla di notte, e una ragazza di sedici anni che dice di essere un medico. Viene prima della storia principale e non ne anticipa la trama.', items: { pozione: 4, tisana: 2 }, gold: 6 },
  { id: 'fantasmi', nome: 'La banda dei fantasmi', eroe: 'ademaro', aperta: () => true, d: 'Una ditta di cacciatori di fantasmi piena di debiti, un caso alla volta. Uno di loro i fantasmi li vede davvero. Fin troppo bene. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 4, tisana: 2 }, gold: 3 },
  { id: 'ricordi', nome: 'Ladri di ricordi', eroe: 'tilla', aperta: () => true, d: 'Di giorno vendono materassi. Di notte entrano nei sogni della gente, per restituire quello che ha dimenticato. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 4, tisana: 2 }, gold: 8 },
  { id: 'giallo', nome: 'Consegnare a mezzanotte', eroe: 'ragazzaX', aperta: () => true, d: 'Una villa sopra le nuvole, una cena, un uomo che si ferma. Tre ospiti, tre versioni, e una corriera che voleva solo una firma. Si può accusare la persona sbagliata. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 5, tisana: 3 }, gold: 5 },
  { id: 'posta', nome: 'Posta d\'inverno', eroe: 'lidiaPo', aperta: () => true, d: 'Una borsa di lettere trovata dietro un mobile, quattro giorni prima che la neve chiuda il passo. Ogni giorno si sceglie la strada sulla carta, e luce e calore non bastano per tutto. Si può giocare anche senza conoscere il gioco: non anticipa nulla.', items: { pozione: 5, tisana: 3 }, gold: 14 },
  { id: 'dopo1', nome: 'Il mondo dopo, capitolo 1', eroe: 'aren', aperta: () => mondi().length > 0, chiusa: 'Il seguito della storia principale. Si apre da solo quando arrivi a un finale in cui il tempo va avanti.', d: 'Quello che porta il fiume. Il seguito della storia principale: tiene conto del finale che hai visto.', items: { pozione3: 4, tisana3: 2 }, gold: 60 },
  { id: 'dopo2', nome: 'Il mondo dopo, capitolo 2', eroe: 'aren', aperta: () => mondi().length > 0, chiusa: 'Il seguito della storia principale. Si apre da solo quando arrivi a un finale in cui il tempo va avanti.', d: 'Le due sponde. Due gruppi da guidare, uno per riva: quello che fa uno cambia le cose all\'altro. Meglio dopo il capitolo 1.', items: { pozione3: 6, tisana3: 4 }, gold: 60 },
  { id: 'dopo3', nome: 'Il mondo dopo, capitolo 3', eroe: 'aren', aperta: () => mondi().length > 0, chiusa: 'Il seguito della storia principale. Si apre da solo quando arrivi a un finale in cui il tempo va avanti.', d: 'Il numero. Un\'udienza dove i testimoni non raccontano: si entra nei loro ricordi, e si decide che cosa far vedere. Meglio dopo i capitoli 1 e 2.', items: { pozione3: 7, tisana3: 5 }, gold: 60 },
  { id: 'dopo4', nome: 'Il mondo dopo, capitolo 4', eroe: 'aren', aperta: () => mondi().length > 0, chiusa: 'Il seguito della storia principale. Si apre da solo quando arrivi a un finale in cui il tempo va avanti.', d: 'Tana. Lo stesso posto visto in piedi e in ginocchio: da grandi è una cantina, da bambini è un mare. Meglio dopo i capitoli 1, 2 e 3.', items: { pozione3: 8, tisana3: 5 }, gold: 60 },
  { id: 'dopo5', nome: 'Il mondo dopo, capitolo 5', eroe: 'aren', aperta: () => mondi().length > 0, chiusa: 'Il seguito della storia principale. Si apre da solo quando arrivi a un finale in cui il tempo va avanti.', d: 'Dodicimila posti. L\'ultimo capitolo: una mappa da disegnare, e quello che disegni resta. Tiene conto delle scelte dei capitoli 1, 2, 3 e 4: meglio giocarli prima.', items: { pozione3: 10, tisana3: 6 }, gold: 60 },
  { id: 'capitana', nome: 'La Capitana', eroe: 'ilaria', aperta: unFinale, d: 'Quello che la storia principale non racconta. Da leggere dopo.', items: {}, gold: 0 },
  { id: 'primo', nome: 'Il primo rintocco', eroe: 'arenG', aperta: unFinale, d: 'La storia che viene prima di tutte le altre. Da leggere dopo.', items: { pozione: 4, tisana: 2 }, gold: 12 },
];
export const storia = id => STORIE.find(s => s.id === id);
export const finita = id => !!visti()[id];
export const chiudi = id => { const v = visti(); v[id] = 1; scrivi(v); };
export async function inizio(g, id) {
  const s = storia(id); g.mode = 'world'; ui.log.length = ui.vicini.length = 0; conserva(id); newGame(); S.storia = id; S.eroe = s.eroe; S.items = { ...s.items }; S.gold = s.gold; await wait(0);
  S.diff = await ui.choose('Scegli la difficoltà. Potrai cambiarla quando vuoi dal menu, alla voce Opzioni.', DIFF.map(d => `${d.n}. ${d.d}`));
  if (/^dopo\d$/.test(id)) { const m = mondi(), gia = id !== 'dopo1' && visti().seguito?.mondo; S.flags.mondo = m.includes(gia) ? gia : m[m.length > 1 ? await ui.choose('Hai visto due finali in cui il tempo va avanti. Da quale mattina vuoi ripartire?', ['Venti fili', 'Silenzio']) : 0]; }
  return STORY[id](g.world);
}
