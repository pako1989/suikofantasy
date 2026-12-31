// Incarichi facoltativi dei capitoli 4 e 5. Le regole comuni (chi affida, Diario, «!») sono in incarichi.js.
//   gregge: tre pecore da ritrovare, e una da proteggere · atto: due vicini, una pietra tonda e un notaio che non si spegne · piatto: chi manca a tavola
import { S } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { ITEMS, FIGHTS } from './chars.js';
import { LOOKS } from './looks.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { INCARICHI, TOGLI, VESTI, affida, corso, fatto, stato, rifai } from './incarichi.js';
import { zitti } from './scene3.js';
import '../art/propsI.js';
const PECORE = { g_mar: 'Martedì, vicino a un orto', g_con: 'Contralto, allo stagno', g_bad: 'la Badessa, nella Vetraia' }, pecore = () => Object.keys(PECORE).filter(F).length;
const TRACCE = { t_holt: 'Nel registro di Holt c\'è una riga bianca, ma la penna ha lasciato il segno sul foglio sotto: «conta sempre i suoi».', t_picco: 'Undici picconi in fila, undici tacche di gesso, e un manico in più.', t_boc: 'Un boccale senza padrone, con il manico consumato dalla parte sinistra.' }, tracce = () => Object.keys(TRACCE).filter(F).length;
const con = k => dentro(k) && !S.flags.via?.[k];
INCARICHI.push(
  { id: 'gregge', t: 'Le tre assenti', cap: 4, dove: 'Bivio di Sant\'Orso', premio: 'una campanella', aperto: () => F('oreste') && !F('vertice') && !F('fronte'), ora: () => pecore() === 3 ? 'Le pecore ci sono tutte: tornare dalla pastora, al Bivio.' : `I carri dei soldati hanno spaventato il gregge. Mancano tre pecore. ${Object.entries(PECORE).filter(([k]) => !F(k)).map(q => q[1]).join('; ').replace(/^./, c => c.toUpperCase())}.`, poi: 'Il gregge è al completo. La Badessa ha ripreso il comando, e lo fa notare.' },
  { id: 'atto', t: 'Una pratica in sospeso', cap: 4, dove: 'Rocca Sommersa', premio: 'una penna', aperto: () => F('lumi') && !F('vertice') && !F('fronte'), ora: () => F('a_firma') ? 'Il pozzo ha due firme. Portare la notizia a Pico, alla Rocca.' : F('a_carr') && F('a_rem') ? 'I due vicini litigano su chi firma per primo. Accanto al pozzo del Bivio c\'è una pietra tonda, sotto il muschio.' : 'Un notaio, dentro una lanterna, non trova pace: al Bivio di Sant\'Orso un pozzo non ha mai avuto un padrone scritto. Sentire il carrettiere e il suo vicino.', poi: () => F('a_resta') ? 'La pratica è chiusa. Il notaio è rimasto acceso, e corregge i compiti di Pico.' : 'La pratica è chiusa. Il notaio ha detto buonanotte, e per la prima volta l\'ha detto senza aggiungere altro.' },
  { id: 'piatto', t: 'Un piatto di troppo', cap: 5, dove: 'Rocca Sommersa', premio: 'un cucchiaio', aperto: () => F('cap5') && !F('soglia1'), ora: () => `Sara apparecchia per due e non sa per chi. ${Object.keys(TRACCE).filter(F).map(k => TRACCE[k]).join(' ') || 'Alla Rocca qualcuno deve avere lasciato un segno: chiedere a Holt, a Gualtiero, e guardare dove si tengono gli attrezzi.'}${tracce() === 3 ? ' Basta per tornare da Sara.' : ''}`, poi: () => F('t_riga') ? 'Nel registro la riga non è più bianca. Non c\'è un nome. C\'è tutto il resto.' : 'Il piatto resta a tavola, tutte le sere. Chi arriva lo troverà caldo.' },
);
LOOKS.remigioB = { skin: '#f0cba8', hair: '#c2beb8', style: 'slick', baffi: '#c2beb8', coat: '#5a6a9a', scarf: '#cfa046', pants: '#3e4258', eye: '#7a8088', old: 1 };
Object.assign(STORY.names, { remigioB: 'Remigio' });
Object.assign(ITEMS, {
  campanaB: { name: 'Campanella della Badessa', slot: 'acc', mod: { dif: 12, res: 14, pv: 60 }, price: 0, d: 'Difesa +12, Resistenza +14, PV massimi +60. Chi la porta viene seguito. Anche quando non vorrebbe.' },
  pennaN: { name: 'Penna del Notaio', slot: 'acc', mod: { mag: 15, vel: 4 }, price: 0, d: 'Magia +15, Velocità +4. Scrive solo la verità, e la scrive in tre copie.' },
  cucchiaioD: { name: 'Cucchiaio di Troppo', slot: 'acc', mod: { pv: 220, dif: 14, res: 8 }, price: 0, d: 'PV massimi +220, Difesa +14, Resistenza +8. È di qualcuno. Si restituisce al ritorno.' },
});
FIGHTS.greggeB = { arena: 'vetro', lieve: .6, foes: [['cervoV', 6, 1], ['ecoV', 7, 3], ['cervoV', 6, 5]], meta: { k: 'proteggi', titolo: 'Proteggi la Badessa', chi: 'badessa', spr: 'pecoraB', nome: 'La Badessa', x: 0, y: 1, pv: .9, perso: 'La Badessa è caduta. Si rialza, offesa, e torna al suo cristallo.', spiega: 'La Badessa non ha nessuna intenzione di spostarsi, e <b>non deve cadere</b>. Chi si difende accanto a lei la ripara. Le cure funzionano anche su di lei.' } };
const segna = (C, k, t) => { set(k); Audio.sfx('chest'); ui.toast(t); C.save(); rifai(C); };

// ---------------------------------------------------------------- 1. Le tre assenti
const trovata = (C, k) => segna(C, k, `Pecore ritrovate: <b>${pecore() + 1} su 3</b>`);
const PEC = {
  g_mar: async C => {
    C.scene(); await D(C, `| Una pecora in mezzo a un orto. Ha finito le carote, e sta affrontando i cavoli con metodo.\naren n| Martedì?\n| La pecora alza la testa. È Martedì, senza dubbio. Ha la faccia di chi deve ancora arrivare a venerdì.`);
    const r = await C.choose('Martedì guarda il cavolo. Poi guarda voi. Poi il cavolo.', ['Spingerla', 'Prendere il cavolo e incamminarsi', 'Aspettare che finisca']);
    if (r !== 1) return D(C, r ? `| Passa mezz'ora. Martedì finisce il cavolo e ne comincia un altro. L'orto è grande.\naren n| Non funziona.` : `| Aren spinge. Martedì non si muove. Aren spinge di più. Si muove Aren, all'indietro.\naren t| È fatta di pietra. Pietra e cavoli.`);
    await D(C, `| Aren raccoglie il cavolo più bello e se ne va, con l'aria di uno che ha di meglio da fare.\n| Dietro di lui, dopo un po', si sente trottare.\n| Accanto al solco Aren lascia due monete. L'orto è di qualcuno.`); if (S.gold >= 2) C.gold(-2); await C.walk('pMar', 37.4, 16.4, 130); trovata(C, 'g_mar');
  },
  g_con: async C => {
    C.scene(); await D(C, `| Una pecora sulla riva dello stagno. Guarda la pecora che c'è nell'acqua, e le canta. Una nota sola, bassa, lunghissima.\n@wait 300\n| La pecora nell'acqua non risponde. Contralto prende fiato e ricomincia.`);
    const r = await C.choose('Contralto tiene la nota. Vi aspetta, si direbbe.', ['Fischiare', 'Belare', 'Applaudire']);
    if (r !== 1) return D(C, r ? `| Aren applaude. Contralto fa un inchino, o forse ha visto dell'erba. Poi attacca il bis.` : `| Aren fischia. Contralto lo guarda come si guarda uno che tossisce a teatro.`);
    await D(C, `| Aren si guarda intorno. Non c'è nessuno${con('nives') ? ', a parte Nives' : ''}.\naren c| ...Beee.\n@wait 500\n| Contralto smette di cantare. Gira la testa. In vita sua non le aveva mai risposto nessuno.${con('nives') ? `\nnives r| Rifallo.\naren n| No.\nnives r| Ti prego.` : ''}\n| Contralto lascia lo stagno e gli si mette accanto. Per tutta la strada continuano in due.`); await C.walk('pCon', 22, 19.6, 130); trovata(C, 'g_con');
  },
  g_bad: async C => {
    C.scene(); await D(C, `| Una pecora con la campanella al collo, seduta davanti agli alberi di vetro. Non sembra persa. Sembra che siate in ritardo voi.\naren n| Lei deve essere la Badessa.\n| Un cristallo, lì vicino, vibra piano. La campanella vibra con lui. Si stanno facendo compagnia.\n@wait 300\n| Poi, fra i tronchi, qualcos'altro sente la campanella.`);
    if (await C.choose('Dal bosco di vetro arrivano dei passi.', ['Mettersi davanti alla Badessa', 'Tornare più tardi'])) return;
    const e = await C.battle('greggeB'); await C.fade(0, 300); if (e !== 'win') return D(C, `| La Badessa vi guarda ansimare. Non commenta. È peggio.`);
    await D(C, `| Il silenzio torna, un pezzo alla volta. La Badessa si alza, annusa le mani di Aren e si avvia verso il Bivio senza voltarsi.\naren n| Ci sta riportando indietro lei?\n| Pare di sì.`); await C.walk('pBad', 12, 19, 120); trovata(C, 'g_bad');
  },
};
const pastora = sempre => affida('gregge', `pastora t| Ne ho trentotto. Stamattina erano quarantuno. I carri passano, le ruote gridano, e loro scappano. Mica sono stupide.\npastora n| Martedì, Contralto e la Badessa. Martedì mangia, Contralto canta. La Badessa fa quello che vuole, ed è l'unica che le altre ascoltano.`,
  `pastora f| Martedì sarà dove c'è da mangiare. Contralto vicino all'acqua: le piace come suona. E la Badessa... l'ho vista andare a est, verso il vetro. Non correva. Lei non corre mai.`, `pastora n| Capisco. Avete il mondo da sistemare. Io ho tre pecore.`,
  () => pecore() ? `pastora n| ${41 - 3 + pecore()} su quarantuno. Le conto ogni volta che respiro.` : `pastora n| Dove si mangia, dove si beve, e a est. Se sentite una campanella, è la Badessa che vi giudica.`, () => pecore() === 3,
  async C => { await D(C, `| La pastora conta. Arriva a quarantuno, si ferma, e riconta da capo per il piacere di farlo.\npastora f| Quarantuno. Tutte.\n| La Badessa passa in mezzo al gregge. Le altre si spostano, si mettono in fila e smettono di avere paura dei carri.\npastora n| Sapete perché le do un nome a ognuna? Perché se dico «ne mancano tre» uno mi risponde «ne hai trentotto». Se dico «manca Martedì», mi aiutano a cercarla.\n@wait 400\naren n| ...Sì. Funziona così anche con noi.\npastora f| Questa è la campanella vecchia della Badessa. Lei ne voleva una più grande.`); C.give('campanaB', 1); C.give('pozione5', 2); }, sempre);

// ---------------------------------------------------------------- 2. Una pratica in sospeso
const pico = sempre => affida('atto', `bimbo n| Ti ricordi il notaio? Quello nella pietra? Non si spegne.\nbimbo n| Non è che non può. Non vuole. Dice che ha una pratica in sospeso.\nvoce n| Registro ventidue, foglio nove. Un pozzo, al Bivio di Sant'Orso. Due vicini, un atto, nessuna firma. È una vergogna professionale.\naren n| Da quanto aspetta?\nvoce n| Preferisco non fare il conto. Lo farei giusto.`,
  `voce n| Il carrettiere, da una parte della strada. Il vicino, dall'altra. Li ascolti tutti e due. È la cosa che non fa mai nessuno.\nbimbo f| Ti ha dato un incarico un notaio! È quasi come un pirata!`, `voce n| Capisco. Aspetto. È la parte del mestiere che mi riesce meglio.`,
  () => F('a_carr') && F('a_rem') ? `voce n| Litigano su chi firma per primo? Tipico. Guardi le pietre, giovanotto. Le pietre di confine le mettevano persone più serie di noi.` : `bimbo n| Il notaio dice: il pozzo, al Bivio. Il carrettiere e il suo vicino. Dice anche «sollecitamente». Non so cosa vuol dire, ma mi piace.`, () => F('a_firma'),
  async C => {
    await D(C, `| Pico regge la lanterna con tutte e due le mani. Aren racconta del pozzo, della pietra e delle due firme in tondo.\n@wait 400\nvoce s| In tondo.\nvoce f| In tondo! Nessuna sopra, nessuna sotto. È irregolare. È irregolarissimo. È l'atto più bello che abbia mai visto.\n| La luce trema. È il rumore che fa un timbro, quando ne è rimasto uno solo.\nvoce n| Pratica chiusa. Ecco. Adesso non so bene cosa si fa, dopo.`);
    const r = await C.choose('Pico guarda la lanterna. Poi guarda Aren.', ['«Adesso si riposa, signor notaio.»', '«A Pico serve qualcuno che gli corregga i compiti.»']);
    if (r) { set('a_resta'); await D(C, `voce s| Compiti?\nbimbo a| Ehi!\nvoce n| Mi faccia vedere. ...«Il pirata a trovato il tesoro.» Giovanotto. Senza acca.\nbimbo t| È un pirata. Non ha tempo per le acca.\nvoce f| Resto. Qui c'è lavoro per anni.`); }
    else await D(C, `voce n| Riposo. Che parola senza articoli.\nbimbo t| Però io ti stavo simpatico?\nvoce f| Moltissimo. Lo metta a verbale.\n| La luce si abbassa piano, come quando si esce da una stanza senza voler svegliare nessuno. Pico tiene la lanterna ancora un po'.\nbimbo n| Gli ho detto buonanotte. Ha detto «altrettanto». E basta.`);
    C.give('pennaN', 1); C.gold(300);
  }, sempre);
const vicini = {
  carrettiere: async C => { C.scene(); await D(C, `carrettiereB a| Il pozzo? Il pozzo è mio! L'ha scavato mio nonno, con una pala e una sorella. Undici giorni. La pala c'è ancora.\naren n| E il vicino?\ncarrettiereB n| Quello? Suo nonno guardava. Con le mani in tasca. In famiglia guardano tutti benissimo.\ncarrettiereB n| Per carità, che beva. Ma la firma la metto io. Sopra. Lui, se vuole, sotto.`); segna(C, 'a_carr', 'Sentito: <b>il carrettiere</b>'); },
  remigioB: async C => { C.scene(); await D(C, `remigioB n| Il pozzo è nostro, signore. Mia nonna pagò le pietre, la corda e il secchio. Ho la ricevuta. Ho sempre la ricevuta.\naren n| Il carrettiere dice che l'ha scavato suo nonno.\nremigioB n| E chi gli portava il pranzo? Undici giorni. Undici pranzi. Ho il conto anche di quelli.\nremigioB t| È da quando ero bambino che mi manda la gente a chiedere la strada. Non gli ho mai detto che la compagnia mi fa piacere.\nremigioB n| La firma la metto volentieri. Sopra, s'intende.`); segna(C, 'a_rem', 'Sentito: <b>Remigio</b>'); },
};
const cippo = async C => {
  C.scene(); if (!corso('atto') || !INCARICHI.find(q => q.id === 'atto').aperto()) return D(C, fatto('atto') ? `| La pietra è pulita. Intorno alla scritta qualcuno ha appeso due tazze, una rossa e una blu. Sono piene tutte e due.` : `| Una pietra tonda, accanto al pozzo. Sotto il muschio c'è una scritta, ma non si legge.`);
  if (F('a_firma')) return D(C, `| Due firme, in tondo. Bisogna camminare intorno alla pietra per leggerle, e si finisce sempre dove si era cominciato.`);
  if (!F('a_carr') || !F('a_rem')) return D(C, `| Una pietra tonda, coperta di muschio. Un confine, forse. Prima di toccarla conviene sentire i due vicini.`);
  await D(C, `| Aren gratta via il muschio. La scritta gira tutto intorno alla pietra, senza un inizio e senza un punto.\n| «...chi scavò non pagò, chi pagò non scavò, chi ha sete beva, chi scavò non pagò...»\naren n| Non dice da dove si comincia a leggere.`);
  await C.fade(1, 350); C.place('carrettiere', 30.6, 21.4, 'right'); C.place('remigioB', 34.4, 22.2, 'left'); C.W.hero.setDir('down'); await C.fade(0, 350);
  await D(C, `| Li ha chiamati tutti e due. Sono venuti, a patto di non guardarsi.\ncarrettiereB n| Io firmo. Sopra.\nremigioB n| Sopra firmo io. Ho portato la penna.\ncarrettiereB a| E io il pugno!`);
  const r = await C.choose('Chi firma per primo?', ['Il carrettiere: suo nonno ha scavato', 'Remigio: sua nonna ha pagato', 'Tutti e due, in tondo, come sulla pietra', 'Nessuno: il pozzo è di chi ha sete']);
  if (r === 2) {
    await D(C, `aren n| Leggete la pietra.\ncarrettiereB n| L'ho letta. Comincia con «chi scavò».\nremigioB n| Comincia con «chi pagò».\naren n| Appunto. Dipende da dove uno sta.\n@wait 500\n| I due girano intorno alla pietra. Uno da una parte, uno dall'altra. A metà strada, per forza, si incontrano.\ncarrettiereB s| ...Tuo nonno portava il pranzo al mio?\nremigioB n| Undici volte. Pane e frittata. Ho il conto.\ncarrettiereB t| Mio nonno, quella frittata, l'ha raccontata finché è morto.\n| Firmano in tondo, tutti e due insieme. Nessuno è sopra. A guardarla bene, sembra una firma sola.`); set('a_firma'); Audio.sfx('join'); ui.toast('L\'atto è firmato');
  } else await D(C, [`remigioB n| Ah. Allora buona giornata.\n| Remigio rimette il tappo alla penna. Lo fa molto lentamente, così che si senta.`, `carrettiereB a| Con la ricevuta! Voglio vedere se scava, la ricevuta!\n| Il carrettiere se ne va. Torna indietro, beve un bicchiere d'acqua, e se ne va di nuovo.`, , `remigioB n| Bellissimo. E sull'atto, al posto della firma, cosa metto? Una bocca?\ncarrettiereB n| Per una volta ha ragione lui. Non ditegli che l'ho detto.`][r] + `\naren n| Forse la risposta è nella pietra.`);
  await C.fade(1, 350); C.place('carrettiere', 14.6, 21.4, 'down'); C.place('remigioB', 36.4, 14.2, 'down'); await C.fade(0, 350); C.save(); rifai(C);
};

// ---------------------------------------------------------------- 3. Un piatto di troppo
const sara = affida('piatto', `donna n| Ho apparecchiato. Due piatti. Due cucchiai.\ndonna s| Perché due?\n@wait 400\ndonna t| Stamattina ho scaldato l'acqua per qualcuno. Ho aspettato che qualcuno finisse di parlare per spegnere la candela. Non c'era nessuno. Ma io so quanto dura quel silenzio. Lo so a memoria.`,
  `donna n| Non voglio che me lo riportiate. Non so neanche se c'è, qualcuno da riportare. Voglio sapere per chi cucino.\naren n| Se è passato di qui, un segno l'ha lasciato.`, `donna n| No, certo. Andate. Tanto il piatto non si raffredda: è vuoto.`,
  () => `donna n| ${tracce() ? 'Uno che conta. Uno con le mani grandi. Continuate, vi prego. È come sentire i passi per le scale.' : 'Holt scrive tutto. Gualtiero conta tutto. E là in fondo, dove tengono gli attrezzi, c\'è un posto dove nessuno si mette. Nessuno sa perché.'}`, () => tracce() === 3,
  async C => {
    await D(C, `| Aren racconta. Una riga bianca, undici tacche, un boccale.\naren n| Conta gli altri prima di uscire. Tiene il boccale con la sinistra. Ha un manico tutto suo, e non lo mette in fila con gli altri, perché lui viene dopo.\n@wait 500\ndonna t| E a tavola parla troppo.\naren n| Questo dove l'ha trovato?\ndonna f| Qui. Adesso.\n| Si è messa una mano davanti alla bocca. Ride, e non sa di che cosa.`);
    const r = await C.choose('Il secondo piatto è ancora sul tavolo.', ['Lasciarlo dov\'è, ogni sera', 'Scrivere sul registro tutto quello che si sa']);
    if (r) { set('t_riga'); await D(C, `| Holt porta il registro. La riga bianca è lunga un palmo.\nsergente n| Il nome non ce l'ho. Non posso scrivere una riga senza nome.\ndonna d| Scriva: «Conta sempre i suoi. Beve con la sinistra. A tavola parla troppo. Lo aspettiamo per cena.»\n| Holt scrive. L'inchiostro comincia ad asciugarsi al contrario, dalla fine verso l'inizio. Arriva a «per cena». Si ferma.\nsergente s| ...Non se n'è andata. La riga. È rimasta.`); }
    else await D(C, `donna n| Allora resta. Un piatto, un cucchiaio, una sedia. Se mi chiedono per chi, dico: per lui. E se mi chiedono chi, dico: lo sa lui.\n| Quella sera, alla Rocca, qualcun altro apparecchia per uno in più. Poi un altro. Nessuno spiega niente a nessuno.\nsergente n| Cinquantadue persone, e sessanta piatti. Il conto non torna.\nsergente t| Meno male.`);
    await D(C, `donna n| Tenete questo. È il suo cucchiaio. Così, quando lo trovate, sa che è l'ora di tornare.`); C.give('cucchiaioD', 1); C.give('pozione6', 2);
  }, C => turns('sara5', ...(F('t_riga') ? [`donna n| Ogni tanto vado a rileggere quella riga. È ancora lì.`] : [`donna n| Il piatto è al suo posto. Io anche.`]))(C));
// Chi non accetta l'incarico, o lo lascia indietro, trova comunque Sara con parole adatte a quel momento
const TESTI = {
  sergente: ['t_holt', `sergente n| Il registro? Ecco. Riga per riga. Questa è... questa è bianca.\naren n| Prima non lo era.\nsergente n| Io non lascio righe bianche. Mai. Neanche per i cani.\n| Aren alza il foglio contro la torcia. L'inchiostro non c'è più, ma la penna di Holt è pesante. Sulla pagina sotto è rimasto il solco di quattro parole.\naren n| «Conta sempre i suoi.»\nsergente c| È la mia scrittura. La faccio così quando ho stima di uno.`],
  oste: ['t_boc', `oste n| Tutti i boccali hanno un padrone. Questo no. L'ho lavato tre volte, stamattina, e tre volte l'ho rimesso davanti a una sedia vuota.\n| Il manico è consumato da un lato solo. Quello sinistro.\noste t| Chi beve con la sinistra? Nessuno, qui. L'ho riempito lo stesso. Mi sembrava maleducato, sennò.`],
};
const picconi = async C => { C.scene(); if (!corso('piatto') || F('t_picco')) return D(C, `| Undici picconi in fila, puliti. In fondo c'è un manico in più, appoggiato di lato.`); await D(C, `| Undici picconi in fila. Sul legno, undici tacche di gesso, fresche di stamattina. Qualcuno li ha contati prima di uscire.\n| E un po' di lato, fuori dalla fila, un manico in più. Più lungo degli altri. Lucido, dove una mano grande lo stringeva.\naren n| Undici, e uno che li conta.\n| Intorno, per terra, c'è un cerchio senza polvere. Largo come due stivali.`); segna(C, 't_picco', `Tracce: <b>${tracce() + 1} su 3</b>`); };

// ---------------------------------------------------------------- Chi c'è e che cosa si tocca
TOGLI.push('pMar', 'pCon', 'pBad');
const una = { npcs: STORY.npcs, dress: STORY.dress }, aperto = id => INCARICHI.find(q => q.id === id).aperto(), chiede = id => aperto(id) && !stato(id);
STORY.npcs = m => {
  let L = una.npcs(m); if (S.storia || zitti()) return L; const di = (k, f) => { const n = L.find(q => (q.id || q.look) === k); if (n) f(n); }, P = (id, cre, x, y, dir, o) => L.push({ look: 'pecora', cre, id, name: { pMar: 'Martedì', pCon: 'Contralto', pBad: 'La Badessa' }[id], x, y, dir, ...o });
  if (m === 'bivio') {
    di('pastora', n => { n.segno = chiede('gregge') || corso('gregge') && aperto('gregge') && pecore() === 3; n.talk = pastora(n.talk); });
    if (corso('gregge') && aperto('gregge')) { if (!F('g_mar')) P('pMar', 'pecora', 42.6, 14.4, 'left', { segno: 1, talk: PEC.g_mar }); if (!F('g_con')) P('pCon', 'pecora', 17.6, 23.6, 'left', { segno: 1, talk: PEC.g_con }); }
    const casa = { pMar: ['g_mar', 'pecora', 33.4, 13, 'left', `| Martedì mastica. Non si sa che cosa. È meglio non chiedere.`], pCon: ['g_con', 'pecora', 34.2, 14.6, 'right', `| Contralto vi riconosce e attacca una nota bassa. Aspetta la risposta.\naren c| ...Beee.`], pBad: ['g_bad', 'pecoraB', 32.6, 11.6, 'left', `| La Badessa vi concede uno sguardo. Uno.`] };
    for (const id in casa) { const [k, cre, x, y, d, t] = casa[id]; if (F(k)) P(id, cre, x, y, d, { talk: C => D(C, t) }); }
    L.push({ look: 'remigioB', x: 36.4, y: 14.2, dir: 'down', talk: turns('rem4', fatto('atto') ? `remigioB f| Stasera viene a cena il carrettiere. Porta l'acqua. Io la frittata.` : `remigioB n| Se cercate la Vetraia, è a est. Lo so che vi ha mandati lui. Manda tutti da me.`, `remigioB n| Ho una ricevuta per ogni cosa che ho comprato. E una per ogni cosa che ho perso. La seconda pila è più alta.`) });
    if (corso('atto') && aperto('atto')) for (const [k, f] of [['carrettiere', 'a_carr'], ['remigioB', 'a_rem']]) if (!F(f)) di(k, n => { n.talk = vicini[k]; n.segno = 1; delete n.verb; });
  }
  if (m === 'vetraia' && corso('gregge') && aperto('gregge') && !F('g_bad')) P('pBad', 'pecoraB', 9.2, 12, 'left', { segno: 1, talk: PEC.g_bad });
  if (m === 'rocca' && F('lumi') && !F('cap5')) di('bimbo', n => { n.segno = chiede('atto') || corso('atto') && aperto('atto') && F('a_firma'); n.talk = pico(n.talk); });
  if (m === 'rocca' && F('cap5')) {
    // Dopo il primo rintocco un nome è sparito: non può essere ancora lì a salutare
    L = L.filter(n => n.look !== 'minatore'); di('donna', n => { n.segno = chiede('piatto') || corso('piatto') && aperto('piatto') && tracce() === 3; n.talk = aperto('piatto') || fatto('piatto') ? sara : turns('sara5b', `donna n| Mi chiamo Sara. Apparecchio per due. Il resto me lo ricorderò.`); });
    if (corso('piatto') && aperto('piatto')) for (const k in TESTI) if (!F(TESTI[k][0])) di(k, n => { n.segno = 1; n.talk = async C => { C.scene(); await D(C, TESTI[k][1]); segna(C, TESTI[k][0], `Tracce: <b>${tracce() + 1} su 3</b>`); }; });
  }
  return L;
};
STORY.dress = (m, W) => {
  una.dress(m, W); if (S.storia) return;
  if (m === 'bivio') W.stage.addProp('cippoB', 32.2, 20.6, { id: 'cippo' }).act = { l: 'Guarda', run: cippo };
  if (m === 'rocca' && F('cap5')) W.stage.addProp('picconiB', 11.3, 13, { id: 'picconi' }).act = { l: 'Guarda', run: picconi };
  segni(m, W);
};
const segni = (m, W) => { const p = W.stage.prop(m === 'bivio' ? 'cippo' : 'picconi'); if (p) p.segno = m === 'bivio' ? corso('atto') && aperto('atto') && F('a_carr') && F('a_rem') && !F('a_firma') : corso('piatto') && aperto('piatto') && !F('t_picco'); };
VESTI.push(segni);
