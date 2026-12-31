// Quarto incarico del capitolo 5: una sera di teatro alla Rocca. Le regole comuni sono in incarichi.js, l'appello in ../appello.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: alla Rocca si ripetono i nomi (GENTE5 in story5.js), erano in cinquantatré e uno non è mai stato; Corvo manda rapporti a due capitali e non lascia pagine bianche;
// il vero nome di Corvo lo tiene Aren (`corvoNome`), qui non si dice. Goran e Mina: lui risponde sempre «dopo». Selene può non esserci.
// Quello che dicono i tre primi attori lo sceglie chi gioca (np_oste, np_mina, np_teo: 1 o 2). Il sipario resta alla Rocca (teloNp).
import { S } from '../state.js';
import { STORY, D, F, set, dentro } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { appello } from '../appello.js';
import { palco, regia } from './scene3.js';
import { INCARICHI, accetta, chiudi, corso, fatto, stato, rifai, VESTI } from './incarichi.js';

const ci = () => dentro('amalia') && dentro('corvo'), aperto = () => F('cap5') && !F('soglia1') && ci();
const ATTORI = { oste: ['np_oste', 'Gualtiero'], fabbro: ['np_mina', 'Mina'], teo: ['np_teo', 'Teo'] }, pronti = () => Object.values(ATTORI).filter(([k]) => S.flags[k]).length;
INCARICHI.push({ id: 'teatro', t: 'Nessuna parte piccola', cap: 5, dove: 'Rocca Sommersa', premio: 'un libretto', aperto,
  ora: () => pronti() === 3 ? 'Gualtiero, Mina e Teo hanno la loro battuta. Il sipario è pronto, vicino alla mappa: si può cominciare.' : `Alla Rocca tutti ripetono il proprio nome, ognuno per conto suo. Amalia vuole che lo dicano a qualcuno: una sera di teatro, una battuta a testa. Servono i primi tre attori: ${Object.values(ATTORI).map(([k, n]) => n + (S.flags[k] ? ' (pronto)' : '')).join(', ').replace('Mina (pronto)', 'Mina (pronta)')}.`,
  poi: () => S.flags.np_corvo === 1 ? 'Alla Rocca c\'è un sipario fatto di coperte. Il suggeritore, una sera, è uscito a prendersi l\'applauso.' : 'Alla Rocca c\'è un sipario fatto di coperte. Il suggeritore non si vede, e tutti sanno chi è.' });
ITEMS.librettoC = { name: 'Libretto di Corvo', slot: 'acc', mod: { dif: 10, res: 12, vel: 5 }, price: 0, d: 'Difesa +10, Resistenza +12, Velocità +5. Sulla copertina c\'è scritto «Varie». Dentro ci sono tutti.' };

const V = (id, n, nota, suo, sente, r) => ({ id, n, nota, suo, sente, r });
export const PROVA = { titolo: 'Dietro il telo', dice: 'Amalia chiama i nomi. È buio, e si sentono solo le voci. Una ha risposto anche per qualcun altro.', fatto: 'Lina. Ha risposto Pico, con la voce da capitano. Lei non ha detto niente.', nomi: [
  V('oste', 'Gualtiero', 'Ride prima di aver finito di parlare', 'ride', 'ride', '«Eccomi! Ah ah! ...Eccomi.»'),
  V('fabbro', 'Mina', 'Una parola sola, come un colpo di martello', 'colpo', 'colpo', '«Qui.»'),
  V('bimba', 'Lina', 'Dice tutto tre volte, piano', 'tre', 'capitano', '«Ci sono, ci sono, ci sono!» Tre volte. Con un vocione.'),
  V('bimbo', 'Pico', 'Fa il vocione, da capitano', 'capitano', 'capitano', '«PRESENTE! Cioè, a bordo!» Con un vocione.'),
  V('teo', 'Teo', 'Parla in fretta e aggiunge sempre una cosa', 'fretta', 'fretta', '«Presente, e il telo pende a sinistra, comunque.»')] };

const posto = (C, k, x, y, d) => { if (S.party.includes(k)) C.place(k, x, y, d); }, se = (k, t) => dentro(k) ? '\n' + t : '';
const scenario = (map, o, L) => palco({ map, ...o, altri: L, prima: C => { for (const q of L) posto(C, ...q); o.poi?.(C); } });
const TELO = [['amalia', 16.8, 19.2, 'down'], ['corvo', 15, 18.4, 'right'], ['selene', 18.8, 18.2, 'left']], SERA = [['nives', 23.6, 20, 'up'], ['amalia', 18.9, 16.4, 'right'], ['corvo', 23.9, 15.7, 'left'], ['selene', 18, 17.4, 'right'], ['goran', 24.6, 18.7, 'up']];
const via = C => { C.W.stage.props = C.W.stage.props.filter(p => p.o?.id !== 'teloNp'); };
const PALCO = {
  telo: scenario('rocca', { x: 19, y: 20.4, dir: 'left', buio: 1, cam: [17, 18.4], poi: C => { via(C); C.prop('rotoloNp', 16.6, 20.6); } }, TELO),
  sera: scenario('rocca', { x: 21, y: 19.4, dir: 'up', buio: 1, env: 'roccaN', cam: [21, 16.6], cast: [['bimba', 19.4, 18.4, 'up'], ['donna', 23, 18.9, 'up'], ['sergente', 17.9, 19.4, 'up']], poi: C => { via(C); C.prop('teloNp', 21, 14.2); } }, SERA),
};
const esce = async (C, k) => { C.spawn(k, 21, 13.8, 'down'); await C.walk(k, 21, 16.2, 60); C.face(k, 'down'); }, rientra = async (C, k) => { C.sfx('applausi'); await C.walk(k, 21, 13.8, 70); C.remove(k); };
const SCENE = [
  { id: 'telo', run: async C => {
    await PALCO.telo(C); C.music('memoria'); await C.fade(0, 500);
    await D(C, `| Due coperte, una tovaglia, mezza vela della Malanotte. Amalia le sta cucendo insieme, coi punti larghi di chi ha imparato da poco.
amalia n| Non guardi, è una sorpresa. Cioè, lo sarà.
aren n| Che cos'è?
amalia f| Un sipario. Si comincia sempre da lì. Dopo, la gente è convinta che dietro ci sia qualcosa.
@wait 400
amalia t| Li sente?
| In tutta la grotta la gente ripete il proprio nome. Piano, camminando, lavando le ciotole. Cinquantadue voci, e nessuna ascolta le altre.
amalia t| Lo dicono al muro. Una battuta detta al muro si perde. Lo so: ne ho perse tante.
amalia d| Un nome va detto a qualcuno. Quindi stasera si recita. Una battuta a testa: come ti chiami, e una cosa vera.`);
    await D(C, `aren n| E il copione?
| Amalia non alza la testa. Indica con l'ago, oltre la propria spalla.
corvo n| Non so di che cosa parla.
amalia g| Da quando è qui prende appunti. Su tutti.
corvo n| È un vizio del mestiere.
aren n| E a chi li manda?
@wait 600
corvo c| A nessuno. È il primo rapporto che scrivo senza sapere chi lo deve leggere.
| Tira fuori un libretto consumato agli angoli. Sulla copertina c'è scritto «Varie».${se('selene', `selene n| Lo scrivevano sempre, quelli che arrestavo.
corvo n| Per questo l'ho scelto. Nessuno apre mai «Varie».`)}
corvo n| La Rocca. Cinquantatré pagine, una per persona. Chi ride troppo presto, chi conta le scarpe, chi parla nel sonno.
corvo t| Una è bianca. Non lascio mai pagine bianche.
@wait 600
amalia n| Vede? Il copione c'è. Mancano gli attori.`);
    if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) return D(C, `amalia n| Allora mi tenga il filo. No, l'altro. Ecco: ha già recitato.`);
    accetta(C, 'teatro'); await D(C, `amalia f| Me ne servono tre, per cominciare. Gli altri verranno dietro: nessuno vuole salire per primo, e nessuno vuole restare fuori.
corvo n| L'oste, la fabbra, il ragazzo con gli occhiali. Diranno di no. Poi le chiederanno che cosa c'è scritto sulla loro pagina.`);
  } },
  { id: 'sera', run: async C => {
    await PALCO.sera(C); C.music('ninna'); C.W.get('bimba').hidden = true; await C.fade(0, 800);
    await D(C, `| Il sipario pende da una fune, un po' a sinistra. Davanti, seduta per terra, c'è tutta la Rocca.
amalia n| Prova delle voci. Io chiamo, voi rispondete da dietro il telo. Così la paura la fate al buio, dove non rovina il vestito.`);
    ui.endSay?.(); const v = S.flags.np_voci = (await appello(PROVA)).v;
    await D(C, `amalia n| Fermi tutti. ${v === 2 ? 'Aren, ha sentito anche lei.' : 'Questa voce l\'ho già sentita.'}`); C.spawn('bimbo', 21, 13.8, 'down'); await C.walk('bimbo', 21, 16.2, 60); C.face('bimbo', 'down');
    await D(C, `| Pico esce da sotto il telo. Il vocione non ce l'ha più.
bimbo t| Si era fermata un momento. Solo un momento. Allora l'ho detto io per lei.`);
    C.W.get('bimba').hidden = false; C.place('bimba', 19.4, 17.4, 'down'); C.place('aren', 20.6, 18, 'left'); await C.cam(20.4, 16.4, 700);
    await D(C, `| Lina è lì davanti, con le mani bianche di gesso. Muove le labbra, e non esce niente.
@wait 600
bimba t| Avevo detto che se smettevo, poi me lo dicevi tu.`);
    const r = await C.choose('Lina aspetta.', ['«Lina.»', 'Ridarle il suo gesso']); C.face('bimba', 'right');
    await D(C, r ? `| Lei lo guarda, lo gira. La mano si muove da sola e fa un quadrato per terra. Dentro il quadrato, storte, quattro lettere.
bimba n| Elle. I. Enne. A.
@wait 700
bimba s| ...Ah. Sono io.
| Gli rimette il gesso in mano e gli chiude le dita sopra.
bimba d| Tienilo tu. Però quel quadratino lì non si colora. Ci abito.` : `aren n| Lina.
bimba n| Ancora.
aren n| Lina. Sei anni e tre quarti.
bimba n| Quasi sette. Un quarto l'ho perso per strada.
@wait 600
bimba f| Ecco. Adesso me lo ricordo da sola.
bimbo d| Io comunque me lo ricordavo.`);
    await C.fade(1, 500); C.remove('bimbo'); C.place('bimba', 19.4, 18.4, 'up'); C.place('aren', 21, 19.4, 'up'); C.spawn('bimbo', 20.2, 18.5, 'up'); C.music('festa'); await C.cam(21, 16.6, 0); await C.fade(0, 500);
    await D(C, `amalia d| Signore e signori! Stasera non c'è una trama. C'è l'elenco dei personaggi.`); await esce(C, 'oste');
    await D(C, `oste n| Gualtiero. Oste.
${S.flags.np_oste === 1 ? `oste d| Il ponte è dritto. È la mia locanda che pende. Ecco, l'ho detto.
| Dal fondo qualcuno grida: «Lo sapevamo!»` : `oste n| Ho riaperto con un telo, due casse e una promessa. La promessa ve la dico: al ritorno offro io.
| Dal fondo qualcuno grida: «Anche a Dragan?» Gualtiero ci pensa. Impallidisce. Annuisce.`}
oste f| E poi so una barzelletta. C'è un orso che entra in una locanda...
@wait 700
oste t| ...E poi non lo so più. Ride, l'orso. O rido io.
| Nessuno si muove. Dal bordo del telo arriva una voce bassa, che non è di nessuno.
corvo n| «Io? Io sono qui solo per il miele.»
@wait 500
| La risata parte da Gualtiero, e fa il giro della grotta due volte.`); await rientra(C, 'oste'); await esce(C, 'fabbro');
    await D(C, `fabbro n| Mina. Fabbra.
${S.flags.np_mina === 1 ? `@wait 400
| Guarda dritto davanti a sé, verso ${dentro('goran') ? 'un uomo grande con il grembiule' : 'la fornace'}.
fabbro d| E ho un padre in prestito. Lui dice «dopo». Io lo dico adesso.${dentro('goran') ? `
| Goran apre la bocca. Tutti sanno che cosa sta per dire. La richiude.
goran t| ...
| Poi batte le mani. Una volta sola. Si sente fino alla cascata.` : ''}` : `fabbro n| I secchi li aggiustavo io, di notte. Quello di Sara, quello del pozzo, quello col manico.
donna s| Eri tu?
fabbro n| Gocciolavano. Con quel rumore non si dorme.
donna f| ...Nessuno, qui, dorme. Però adesso si sta svegli meglio.`}`); await rientra(C, 'fabbro'); await esce(C, 'teo');
    await D(C, `teo n| Teo Quill. Quattordici anni. Inventore.
${S.flags.np_teo === 1 ? `teo n| Do la buonanotte alle macchine. A una. Le altre non rispondono.
| Aspetta che qualcuno rida. Non ride nessuno. Qualcuno, in terza fila, si soffia il naso.` : `teo d| La luce, qui, l'ho fatta io. Una ruota, un filo d'acqua, tre notti. Nives dice una. Erano tre.
nives n| Lo sapevo.
teo s| Lo sapeva?!`}`); await rientra(C, 'teo');
    await D(C, `| Dopo, non c'è più bisogno di chiamarli. Si alzano da soli, spingono, si mettono in fila.
sergente d| Holt. Sergente. Ho paura delle galline. Sono sette, e si coprono a vicenda.
donna n| Sara. Conto le scarpe dei bambini, la sera. Ci sono sempre tutte.
bimbo d| Pico! Ho un cacciavite! È un cucchiaio!${se('selene', `selene n| Selene Vohl. Stasera vi ho contati tre volte.
@wait 400
selene c| Non era per servizio.`)}
| Cinquantadue nomi. Ognuno detto forte, e ognuno sentito da qualcuno.`);
    await D(C, `corvo n| Ne manca uno.
amalia s| Chi?
corvo n| Pagina quarantuno. «Fa dire il nome a tutti. Il suo lo fa annunciare.»
@wait 500
| Amalia ride. Poi vede che nessuno sta scherzando.`); await C.walk('amalia', 21, 16.2, 55); C.face('amalia', 'down');
    await D(C, `amalia n| Sua Altezza Serenissima, erede di Valmora, custode dei tre...
@wait 900
amalia t| Amalia.
@wait 600
amalia f| Ho cucito il sipario. È venuto malissimo.
| È l'applauso più lungo della serata. Lei non fa l'inchino. Si dimentica proprio di farlo.`);
    await D(C, `amalia g| E adesso il suggeritore. Quello che sa le battute di tutti e non si vede mai.
| Il bordo del telo si muove appena, come se ci fosse vento. Nella grotta non c'è vento.`);
    const c = await C.choose('Tutti guardano il telo. Corvo non esce.', ['Fargli posto davanti', 'Applaudire verso il buio, e lasciarlo lì']); set('np_corvo', c + 1);
    if (!c) { C.place('amalia', 19.4, 16.4, 'right'); await C.walk('corvo', 21.6, 16.3, 34); C.face('corvo', 'down'); await D(C, `| Esce di lato, un passo alla volta, come si cammina su un tetto.
corvo n| Corvo.
${['| Guarda Aren. Aren non aggiunge niente.', '| La maschera è storta. La lascia storta.', 'corvo n| Dipendente dell\'isola.'][S.flags.corvoNome ?? 1]}
corvo t| Una cosa vera. ...Non mi viene. Ne scrivo tante.
@wait 600
bimba n| Mi hai detto dov'era finito il gesso. Due volte.
corvo s| ...
corvo f| È vero. Lo confermo.`); }
    else { await D(C, `| Aren batte le mani verso il buio. Dopo un po' lo fanno tutti, piano, per non spaventarlo.
@wait 900
corvo c| ...È la prima volta che mi scoprono e non devo scappare.
| Il telo si ferma.
corvo n| Continuate, se volete. Prendo nota.`); }
    C.music(null); await D(C, `@wait 500
corvo n| Resta quella pagina. La bianca.
| Nessuno chiede di chi sia. Lo sanno tutti che non lo sanno.
amalia n| Allora si fa una pausa. Lunga quanto un nome.`); await C.wait(2200);
    await D(C, `| È il primo silenzio da quando ha suonato la campana.
@wait 900
donna t| ${S.flags.salvata === 'celeste' ? 'Non so chi era. Però mi teneva il posto, da qualche parte.' : 'Non so chi era. Però russava.'}
| Qualcuno ride piano. Qualcuno no. Corvo scrive una riga, e la pagina non è più bianca.`); C.music('ninna');
    await C.fade(1, 900); C.W.get('corvo').hidden = false; await C.card('Più tardi', 'A luci spente', 1800); for (const k of ['bimba', 'bimbo', 'donna', 'sergente']) C.remove(k); C.place('corvo', 22.4, 17.2, 'left'); C.place('amalia', 19.4, 17.2, 'right'); C.place('aren', 21, 18.4, 'up'); await C.fade(0, 700);
    await D(C, `| Adesso, nella grotta, la gente si parla. «Sara?» «Dimmi, Ugo.» «Niente. Controllavo.»
amalia f| Domani si replica.
aren n| Domani c'è?
amalia n| In teatro si dice sempre di sì.
@wait 500
| Corvo porge ad Aren il libretto. Lo tiene un momento di più, prima di lasciarlo.
corvo n| Rapporto finale. Ho trovato a chi mandarlo.
corvo n| Se là dentro si dimentica qualcuno, legga ad alta voce. Io suggerisco piano.`);
  } },
];
const scena = regia(SCENE), LUOGO = { telo: ['rocca', 18.6, 21, 'left'], sera: ['rocca', 18.6, 21, 'left'] };
const telo = async C => {
  C.scene(); if (!aperto() || fatto('teatro')) return D(C, turnoTelo());
  if (!stato('teatro')) return scena('telo', ...LUOGO.telo)(C);
  if (pronti() < 3) return D(C, `| Il sipario è quasi finito. Mancano ${['tre attori', 'due attori', 'un attore'][pronti()].replace(/^un /, 'solo un ')}: ${Object.values(ATTORI).filter(([k]) => !S.flags[k]).map(([, n]) => n).join(', ')}.`);
  if (await C.choose('Il sipario è pronto. Chiamare tutti?', ['Si comincia', 'Fra un momento'])) return;
  await scena('sera', ...LUOGO.sera)(C); C.scene(); C.give('librettoC', 1); if (S.flags.np_voci === 2) C.give('tisana5', 2); chiudi(C, 'teatro'); rifai(C);
};
let giro = 0; const TURNI = [`| Dietro il telo qualcuno prova. «Ugo. Contadino. La zucca era una sola.» Una pausa. «No. Più forte.»`, `| Su un lembo del sipario c'è uno strappo, ricucito con lo spago. Dallo strappo spunta un occhio. Poi l'occhio ride e scappa.`, `| Per terra, col gesso, c'è scritto dove si devono mettere gli attori. C'è una croce per ognuno. Sono cinquantatré.`];
const turnoTelo = () => fatto('teatro') ? TURNI[giro++ % TURNI.length] : `| Un sipario arrotolato, cucito a metà. L'ago è ancora infilato nella stoffa.`;
const PARLA = {
  oste: { a: `oste s| Io, su un palco? E che dico?
aren n| Come si chiama. E una cosa vera.
oste n| Gualtiero. E fin qui ci arrivo.
oste t| La cosa vera... Io una volta facevo ridere la gente. Avevo una barzelletta con un orso. Mi è rimasto l'orso.
@wait 400
oste n| Quel signore con la maschera scrive di tutti, dicono. Di me che cosa ha scritto?`, t: 'Sulla pagina di Gualtiero ci sono due righe.', o: ['«Difende un ponte dritto. È la locanda che pende.»', '«Ha riaperto con un telo, due casse e una promessa.»'],
    r: [`oste a| Pende?! Pende di un dito!
@wait 500
oste n| ...Due.
oste f| Va bene. Lo dico io, prima che lo dicano gli altri.`, `oste n| Le casse erano due, sì. Una era di Ada. Non glielo dica.
oste f| La promessa invece era mia. Mi piacerebbe dirla ad alta voce. Così poi mi tocca.`] },
  fabbro: { a: `fabbro n| No.
aren n| Non ha ancora sentito che cosa...
fabbro n| Devo salire su qualcosa e parlare. Lo dicevano al calderone. No.
fabbro n| E poi che dico. «Mina, fabbra.» Lo vedono.
@wait 500
fabbro n| ...Che cosa c'è scritto, su di me?`, t: 'Sulla pagina di Mina ci sono due righe.', o: ['«Chiama padre un uomo che le risponde: dopo.»', '«Di notte aggiusta i secchi degli altri. Crede che nessuno lo sappia.»'],
    r: [`fabbro s| Questo l'ha scritto?
@wait 600
fabbro t| E lui lo sa, che è scritto?
aren n| Credo di no.
fabbro d| Allora glielo dico io. Davanti a tutti. Così non può far finta di avere il martello in mano.`, `fabbro s| Chi mi ha vista?
aren n| Uno che non dorme nemmeno lui.
fabbro n| Gocciolavano.
fabbro g| ...Quattro li ho rifatti da capo. Questo non c'è scritto, vero? Bene. Lo aggiungo io.`] },
  teo: { a: `teo n| Teo Quill, quattordici anni, inventore. Fatto. È facile. Posso andare?
aren n| Manca una cosa vera.
teo n| Era tutto vero.
aren n| Una che non si vede.
@wait 500
| Teo si toglie gli occhiali. Li pulisce. Se li rimette, e sono sporchi come prima.
teo n| Che cosa ha scritto quello lì?`, t: 'Sulla pagina di Teo ci sono due righe.', o: ['«Dice che è solo una macchina. Le dà la buonanotte.»', '«La luce della Rocca è sua. Nessuno gli ha mai detto grazie.»'],
    r: [`teo a| Non è vero!
@wait 700
teo n| ...Alle altre no. Le altre non rispondono.
teo f| Va bene. Però lo dico in fretta.`, `teo n| Ma no. Me l'hanno detto. Cioè. L'hanno acceso, il lampione. È uguale.
@wait 500
teo t| Tre notti ci ho messo. Avevo le dita così.
teo d| Questo lo dico. Tre. Non una.`] },
};
const chiede = k => async C => { const q = PARLA[k], [f, n] = ATTORI[k]; C.scene(); await D(C, q.a); const r = await C.choose(q.t + ' Quale leggere?', q.o); await D(C, q.r[r]); set(f, r + 1); Audio.sfx('ok'); ui.toast(`${n}: <b>${pronti()} su 3</b>`); C.save(); rifai(C); };

const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (S.storia || m !== 'rocca' || !corso('teatro') || !aperto()) return L;
  for (const k in ATTORI) if (!S.flags[ATTORI[k][0]]) { const n = L.find(q => (q.id || q.look) === k); if (n && !n.segno) { n.talk = chiede(k); n.segno = 1; delete n.verb; } }
  return L;
};
VESTI.push((m, W) => {
  if (m !== 'rocca' || S.storia || !F('cap5')) return; const st = W.stage; if (!aperto() && !stato('teatro')) return;
  const k = fatto('teatro') ? 'teloNp' : 'rotoloNp', p = st.prop('teloNp') || st.addProp(k, 16.6, 20.6, { id: 'teloNp' });
  p.k = k; p.act = { l: 'Guarda', run: telo }; p.segno = aperto() && (!stato('teatro') || corso('teatro') && pronti() === 3) ? 1 : 0;
});

// Più avanti, al falò: chi suggerisce e chi dimentica
CHATS.push({ id: 'dSuggeritore', t: 'Quattro secondi', who: ['amalia', 'corvo'], if: () => fatto('teatro') && F('cap5'), con: { i_teatro: 2, cap5: true }, txt: `amalia n| Il suggeritore, di solito, sta in una buca.
corvo n| Ho abitato in posti peggiori.
@wait 300
amalia n| L'altra sera mi si è fermata la voce. A metà dei titoli.
corvo n| Lo so. Avevo la battuta pronta.
amalia s| E non me l'ha data?!
corvo n| Ho aspettato quattro secondi. Volevo vedere se ne arrivava una sua.
@wait 600
amalia t| ...È arrivata.
corvo f| Era più corta. E migliore. L'ho segnata.
amalia n| Dove?
corvo n| In fondo. Nella pagina dove di solito scrivo quanto mi devono.` });
