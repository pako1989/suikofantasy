// Capitolo 4: Ricordi di vetro. ATTENZIONE: contiene tutta la trama del capitolo.
// Come story3.js: qui testi, scelte, scontri e conseguenze. Posizioni e inneschi stanno in scene4.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { G } from './story2.js';
import { CHARS } from './chars.js';
import './duels4.js';

export const PALCHI4 = {};
const palco = async (C, id) => { C.scene(); await PALCHI4[id]?.(C); };
const lvl = () => Math.max(19, S.roster.aren.lv), kas = () => dentro('kasimir'), sel = () => dentro('selene'), cel = () => dentro('celeste');
const unisci = async (C, id) => { if (!dentro(id)) await C.join(id, lvl()); };
const ancora = async (C, id, txt) => { let r; do { r = await C.duel(id); if (r === 'lose') { await C.fade(0, 200); await D(C, txt); } } while (r === 'lose'); return r; };
// Mette in squadra chi serve allo scontro, senza togliere gli altri se c'è posto
const schiera = (C, ...k) => { for (const id of k) if (dentro(id) && !S.party.includes(id)) { if (S.party.length >= 4) S.party.splice(S.party.findLastIndex(q => q !== 'aren' && !k.includes(q)), 1); S.party.push(id); } C.W.followers(); };
// Compagni che se ne vanno per un tratto: restano nel salvataggio, con livello ed equipaggiamento
const parte = (C, L) => { const via = S.flags.via ||= {}; for (const id of L) if (S.roster[id]) { via[id] = S.roster[id]; delete S.roster[id]; } S.party = S.party.filter(k => S.roster[k]); for (const id in S.roster) if (S.party.length < 4 && !S.party.includes(id)) S.party.push(id); C.W.followers(); };
const torna = C => { const via = S.flags.via || {}, L = Object.keys(via); for (const id of L) { const m = via[id]; S.roster[id] = m; m.lv = Math.max(m.lv, S.roster.aren.lv - 1); } S.flags.via = {}; if (L.length) { C.heal(); C.sfx('join'); } return L; };

Object.assign(STORY.names, { voce: 'Una voce', voci: 'Voci', leandro: 'Leandro', commissario: 'Commissario', recluta: 'Recluta', recluta2: 'Recluta', pastora: 'Pastora', assistente: 'Assistente', coro: 'Il Coro', telaio: '???', corvoS: 'Corvo', fratello: 'Voce di ragazzo', padre: 'Una voce' });

// ---------------------------------------------------------------- 1. L'osservatorio di Monte Lume
async function pietra(C) {
  await palco(C, 'pietra'); await C.racconto('dopo3'); await C.card('Ricordi di vetro', 'Capitolo 4 · Tre settimane alla primavera', 3800); C.music('lume'); await C.fade(0, 1200);
  await D(C, `| Osservatorio di Monte Lume, di notte. Quattromila pietre in quattromila cassetti. Una donna in camice parla da sola, o quasi.
    vera n| Diciannovesima ora. Ecolite quattromilacentodiciassette. Peso a freddo: un'oncia. La scaldo. La uso. La peso di nuovo.
    | Posa la pietra sulla bilancia. Il piatto non scende.
    vera n| Niente. Pesa niente. Quindi qualcosa, prima, c'era. E adesso non c'è. E io non so dove l'ho messo.
    vera c| Io so sempre dove metto le cose. Il tè è nella scarpa sinistra. Le scarpe sono nel forno.
    | Accosta alla pietra dopo, quella nuova, una tromba di ottone montata su un cassetto. Gira una manovella. Il vetro comincia a tremare.
    voce c| ...c'è qualcuno?
    | La manovella si ferma. La donna no. Lei trema.
    vera s| ...`);
  C.sfx('door'); await D(C, `commissario d| Dottoressa Lumen! Commissione per il Riscaldamento! Kharsa e Valmora, per una volta insieme! Sappiamo che ha trovato il giacimento!
    vera s| Un momento! Sto... sto parlando con qualcuno!
    commissario n| Con chi?
    | Lei guarda la tromba. Guarda la porta. Guarda la finestra, da dove, a quell'altezza, non può entrare nessuno.
    | Sul davanzale c'è un uomo con una maschera da uccello. Si pulisce le scarpe prima di scendere.
    corvo n| Le conviene darmi quel taccuino, dottoressa. Loro lo useranno. Io lo vendo soltanto. È molto più innocuo.
    vera n| ...Lei è un sogno da poco sonno?
    corvo n| Me lo chiedono spesso.`); await C.fade(1, 900);
}
// ---------------------------------------------------------------- 2. Il disgelo
async function disgelo(C) {
  set('cap4'); S.foes = {}; C.heal(); await palco(C, 'disgelo'); C.music('rocca'); await C.fade(0, 1000);
  await G(C, `| Alla Rocca la cascata ha ripreso a parlare. Sul muro, Lina ha disegnato ventuno quadratini. Ogni mattina ne colora uno.
    bimba n| Quando finiscono è primavera, e c'è la pace, e io metto il vestito giallo.
    sergente n| Ventuno giorni di turno, allora. Poi mi annoierò. Non vedo l'ora di annoiarmi.
    fosco n| Il primo giorno di primavera farò una torta. La signorina Runa ha promesso di non portare cavoli.
    runa n| Ho promesso di non portarne uno. Ne porterò due.`);
  C.pose('milo', 'sit'); C.cam(21, 11, 900); await D(C, `| Milo è seduto sotto la stele. Tiene la pietra tra le mani a coppa, come si tiene un uccellino. La crepa ieri era lunga un'unghia. Oggi ne sono due.
    milo n| Se la tengo al caldo va meglio. Se non la guardo va meglio. Se non dormo va meglio.
    mela n| Milo. Vai a dormire.
    milo n| Lo vedi? Sta meglio.
    | Lei ride. Per un momento attraverso la risata si legge la scritta sulla pietra dietro.
    @pose milo -
    nives t| Aren. Io cucio persone. Non so cucire il vetro. Mi serve qualcuno che ne capisca più di me, e non credevo che avrei mai detto questa frase.`);
  await C.emote('aren', '!'); C.sfx('door'); await D(C, `corvo n| Allora sono in orario. Mi capita, quando sono pagato.
    | È seduto su una trave, dove un momento fa non c'era. Mantello nero, maschera col becco. Sotto di lui, Grigio dorme beato.
    runa s| Grigio non l'ha sentito.
    corvo n| Il lupo mi ha sentito benissimo. Gli ho portato un osso tre notti di fila. È una spesa che mette in conto a qualcuno, di solito.
    ottavia d| Corvo. Lo conosco. Lavora per Valmora.
    ${sel() || kas() ? `${sel() ? 'selene d' : 'kasimir s'}| Impossibile. Lavora per Kharsa.` : 'sergente s| Un momento. A Forte Falco dicevano che lavorava per Kharsa.'}
    corvo n| Kharsa mi paga per sapere cosa fa Valmora. Valmora mi paga per sapere cosa fa Kharsa. Voi non mi pagate affatto: è molto riposante.`);
  const r = await C.choose('Corvo si dondola sulla trave. Aspetta la domanda giusta, o forse una domanda qualsiasi.', ['«Da che parte stai?»', '«Cosa ci costa?»', '«Perché la maschera?»']); set('corvoScelta', r);
  await D(C, [`corvo n| Sopra. Si vede meglio.\naren n| Non è una risposta.\ncorvo n| È la più lunga che abbia dato quest'anno.`, `corvo n| Una zuppa. Quella del signore coi baffi. Ne parlano in due capitali.\nfosco s| ...In due?\ncorvo n| Il rapporto segreto numero duecentosei è interamente sulla sua zuppa. A Kharsa hanno pensato che fosse un codice.`, `corvo n| Senza, la gente mi parla. Con, mi racconta.\n| Si tocca il becco, come si controlla una serratura.\ncorvo n| E poi ho una faccia che non aiuta.`][r]);
  await D(C, `corvo n| La vostra amica trasparente ha bisogno della dottoressa Vera Lumen. Osservatorio di Monte Lume. L'unica persona viva che le ecoliti le ascolta, invece di accenderle.
    corvo n| Ma dovete correre. Ha scoperto dove ce n'è un'intera foresta. E lo ha scoperto la gente sbagliata. Tutta quanta.
    aren n| Tutta quanta chi?
    corvo n| La Commissione per il Riscaldamento. Kharsa e Valmora. È il primo ufficio che hanno aperto insieme. Commovente. Ha già i cannoni.
    | Lina ha ancora il gessetto in mano.
    bimba t| ...Ma non siamo ancora in primavera.`);
  if (cel()) await D(C, `celeste c| Vetro, ragazzo. Ci siamo arrivati, allora. Io a questo punto di solito non ci sono più, e mi sono sempre chiesta come continuasse.`);
  C.obj('Con la Malanotte raggiungi Monte Lume'); C.save();
}
// ---------------------------------------------------------------- 3. Vera
async function vera(C) {
  await palco(C, 'vera'); C.music('lume');
  await D(C, `| La porta dell'osservatorio è barricata con un armadio, due telescopi e un materasso. Da dentro arriva una voce molto educata.
    vera a| Avviso che ho una pentola di acido e nessuna pazienza! Anzi, ho due pentole! Una è minestra! Non mi ricordo quale!
    commissario a| Sfondate!
    aren d| Scusate. C'era una fila?`); await C.battle('lume1'); await D(C, `commissario a| Tornerò con un modulo! In due lingue!
    | L'armadio si sposta di un palmo. Nella fessura compare un paio di occhiali, con dietro due occhi che non dormono da giorni.
    vera n| Siete della Commissione?
    aren n| No.
    vera n| Siete un sogno da poco sonno?
    aren n| Credo di no.
    vera n| È quello che direbbe un sogno. Entrate. Non toccate i cassetti dal novecento al milleuno. Stanno litigando.`);
  await palco(C, 'vera2'); await G(C, `| Dentro è tutto pietre. Pietre in cassetti, in tazze, in un cappello. Ognuna ha un cartellino e, stranamente, un cuscinetto.
    teo s| Quattromila ecoliti! Si potrebbe illuminare una città per dieci anni!
    vera a| Si potrebbe anche NON farlo!
    vera n| Scusa. Bambino. Ho alzato la voce. Non parlo con le persone da... che mese è?
    nives n| Quando ha mangiato l'ultima volta?
    vera n| Definisca «mangiato».
    fosco d| Signora. Si sieda.`, { vera: {} });
  await D(C, `| Poi vede Mela. Si toglie gli occhiali. Li pulisce. Se li rimette. Mela è ancora lì.
    vera s| Tu sei... intera. Nessuna è intera. Io sento mezze frasi, un colpo di tosse, un pezzo di canzone. Tu sei tutta.
    mela n| Quasi tutta.
    milo d| Lei può ripararla?
    | La dottoressa guarda la crepa con una lente. Poi con due. Le mani, che fino a un attimo fa tremavano, diventano ferme come quelle di Nives.
    vera n| Posso fasciarla. Un filo di rame, un filo di seta, e nessuna magia vicino. Regge qualche settimana. Per guarirla mi serve altro vetro uguale. Dello stesso strato. Dello stesso... posto da cui viene.
    milo n| Che posto?
    vera c| È quello che sto cercando di scoprire. C'è un dato che non mi piace. Lo so che i dati non devono piacere. Questo mi guarda.`);
  const r = await C.choose('Vera stringe al petto un taccuino pieno di numeri. L\'ultima pagina è bianca, tranne una parola.', ['«Che cosa c\'è scritto?»', '«Venga con noi. La cerchi insieme a noi.»', '«Ha paura di quello che ha trovato.»']); set('veraScelta', r);
  await D(C, [`vera n| «Chi.»\naren n| Chi cosa?\nvera t| Appunto. In trent'anni di appunti ho sempre scritto «cosa». L'altra notte la mano ha scritto «chi». Non le ho detto io di farlo.`, `vera s| Insieme? Cioè più persone, nella stessa stanza, che pensano alla stessa cosa?\nottavia n| Di solito litighiamo.\nvera f| È quello che ho detto.`, `vera n| Uno scienziato non ha paura. Ha ipotesi.\n| Pausa.\nvera t| La mia ipotesi è che non riuscirò più a dormire.\nnives n| Benvenuta. Il turno di notte è affollato.`][r]);
  await D(C, `| Srotola una mappa sul pavimento. In mezzo alla Marca, dove tutte le carte mettono una palude, lei ha disegnato degli alberi. Li ha colorati di azzurro.
    vera n| La Vetraia. Una foresta di ecolite. Alberi, foglie, tutto. Nessuno ci entra perché di notte si sente parlare. I pastori dicono fantasmi. Io dico campioni.
    vera n| La Commissione la vuole bruciare nelle stufe. Dureranno mille anni, dicono. Io voglio solo appoggiarci l'orecchio prima.
    latta t| DOTTORESSA. IL CASSETTO DUEMILASEI È VUOTO. DOV'È DUEMILASEI?
    vera t| L'ho consumato in ottobre. Avevo freddo. Perché?
    latta t| CANTAVA.`);
  set('vera'); await unisci(C, 'vera'); C.obj('Attraversa il Bivio di Sant\'Orso per raggiungere la Vetraia'); C.save();
}
// ---------------------------------------------------------------- 4. Oreste
async function oreste(C) {
  await palco(C, 'oreste'); C.music('lama');
  await D(C, `| Un incrocio tra i campi. L'erba sta tornando. Sotto un pero secco c'è una tomba curata meglio di un giardino, e davanti alla tomba un vecchio in armatura, sull'attenti.
    oreste d| Alt! Chi passa per questa strada dica il nome di chi vi riposa!
    | Sulla lapide non c'è scritto niente. È stata scolpita, levigata, lucidata. Ma il nome non c'è.
    aren n| Non c'è un nome, signore.
    oreste n| Lo so bene. Lo sto aspettando.
    pastora n| Lasciatelo stare, è buono. Ser Oreste. Sta lì da quarant'anni. Dice che ci ha seppellito il suo migliore amico. Solo che...
    pastora t| Solo che il suo amico non l'ha mai visto nessuno. Neanche una volta. L'hanno anche scavata, la tomba. È vuota.`);
  await D(C, `oreste n| Si chiamava Leandro. Scudiero con me a undici anni, cavaliere a venti. Era bravo in tutto quello in cui sono scarso, quindi era molto bravo.
    oreste n| A Colle Ferro si è messo davanti a me, e ha preso la mia freccia. Io sono svenuto. Quando mi sono svegliato ho chiesto di lui. E mi hanno detto: «Chi?»
    oreste t| Nei registri non c'era. In camerata il suo letto era un armadio. Sua madre mi ha offerto il tè, e mi ha detto che non aveva mai avuto figli. Aveva apparecchiato per due.
    | Aren pensa a una sala piena di vetri rotti. A Sarn che dice: «Lui chi?»
    aren t| Ser Oreste. Io le credo.
    oreste d| Lo dicono tutti, giovanotto. Col tono con cui lo si dice ai cavalli. Se mi credete, dimostratelo. In guardia!
    pastora n| Fa così con tutti. Di solito vince.`);
  await ancora(C, 'oreste', `oreste n| In piedi, giovanotto. Leandro ci metteva sei tentativi. Ma lui si sistemava i capelli.`);
  await D(C, `| La spada del vecchio si ferma a un dito dalla sciarpa di Aren. Quella di Aren, a un dito dal suo elmo. Il vecchio sorride sotto i baffi.
    oreste f| Il piede sinistro. Lo tenete come lo teneva lui.
    vera n| Mi scusi. Domanda tecnica. Il suo amico... mentre lei era svenuto, ha sentito un suono? Tipo una campana?
    oreste s| ...Come lo sapete? Non l'ho mai detto a nessuno. Mi credevano già matto così.
    | Vera scrive. Scrive a lungo. Poi strappa la pagina, la guarda, la rimette nel taccuino.
    vera t| Signor Oreste. Forse lei è l'unico sano di tutta la Marca.`);
  const r = await C.choose('Oreste guarda la lapide liscia. Poi la strada. Non lascia quel posto da quarant\'anni.', ['«Venga a cercarlo.»', '«Che tipo era, Leandro?»']); set('oresteScelta', r);
  await D(C, r ? `oreste f| Rideva ai funerali. Non per cattiveria. Diceva che qualcuno doveva pur fare buona impressione.\noreste n| Mi doveva undici monete e un cavallo. Non me li ha mai restituiti. È così che so che era vero. Uno, gli amici inventati, li inventa puntuali.` : `oreste n| E se mentre sono via torna?\naren n| Gli lasciamo un biglietto.\n| Il vecchio cavaliere ci pensa. Poi si toglie un guanto e lo posa sulla tomba, con le dita verso la strada.\noreste f| Ecco. Capirà. Mi rubava sempre i guanti.`);
  await D(C, `oreste d| Ser Oreste di Valdombra, per servirvi! Ho settantun anni, un ginocchio che prevede la pioggia e una spada che non ha mai chiesto scusa!
    saya n| La mia lo fa sempre.
    oreste s| ...Dovremmo farle parlare, signorina.`.split('\n').filter(l => dentro('saya') || !/saya n|Dovremmo/.test(l)).join('\n')); set('oreste'); await unisci(C, 'oreste'); C.obj('Prosegui a est, verso la Vetraia'); C.save();
}
// ---------------------------------------------------------------- 5. Il grammofono
async function voci(C) {
  await palco(C, 'voci'); C.music('vetro');
  await G(C, `| Alberi di vetro, alti come torri. Quando c'è vento le foglie si toccano, e il suono sembra una cena in un'altra stanza.
    dragan n| Io dico di parlare piano.
    brando s| Tu? Piano?
    dragan t| Non lo so perché. È come quando entri in una casa e qualcuno dorme.
    vera n| Tronco centrale. Lo strato più vecchio. Teo, la manovella. Piano. Un giro ogni due secondi.
    @sfx vetro
    | La tromba di ottone si appoggia alla corteccia. Il vetro trema. Poi trema tutto il bosco.`);
  C.post('wave', .5); C.sfx('time'); await D(C, `voce n| ...diglielo tu, che ho lasciato la porta aperta...
    voce r| ...no, no, aspetta, la racconto meglio...
    voce t| ...mamma, qui è buio...
    | Nessuno si muove. Una voce si sovrappone all'altra, dieci, cento, come gente sulle scale.
    vera c| Non sono ricordi di pietra. Le pietre non hanno ricordi. Sono... hanno... Teo, gira. Gira!
    voce n| ...allora, minestra per quaranta, e guai a chi dice che è salata...
    | Il mestolo di Brando cade nell'erba di vetro.
    brando s| Quella è la mia voce.`);
  await D(C, `brando n| Io non l'ho mai detto. Quaranta? Io non ho mai... è la mia voce, ragazzo. Più vecchia. Ma è la mia.
    nives c| Dice «è salata» come lo dici tu.
    | Vera non scrive più. Ha il lapis in mano, e il lapis non scrive.
    vera t| Quando una persona muore in guerra, il corpo resta. E quando il mondo in cui è morta viene... tolto... resta questo. Quello che ricordava. Si raffredda e diventa vetro.
    vera t| Le ecoliti non sono un minerale. Sono gente.`);
  C.music(null); await C.wait(1200); await G(C, `| La foresta tintinna.
    teo t| No. No, perché... la lampada della mia stanza. La caldaia. I razzi. No.
    nives t| Quando curo qualcuno con la pietra... la pietra si spegne. Io la cambio. Ne ho cambiate...
    | Conta sulle dita. A un certo punto le dita non bastano, e le chiude.
    dragan c| La nave ne brucia sei al giorno.
    goran t| Ventidue anni di forgia.
    ${kas() ? 'kasimir c| Un\'unghia a famiglia, per una notte. In fila, con il numero sul polso.' : 'ottavia c| Un\'unghia a famiglia, a Vostrad. In fila, con il numero sul polso.'}
    aren t| «La sua pietra canticchiava. Una ninna nanna.»
    vera t| Duemilasei cantava. Io avevo freddo.`);
  await C.wait(500); C.music('memoria'); await D(C, `| Mela è l'unica che non è sorpresa. Va in mezzo a loro, un po' trasparente, con le mani dietro la schiena.
    mela n| Io mi ricordo il tendone, e la corda, e poi un pozzo. In mezzo non mi ricordo niente. Non fa male. È come aspettare in quinta.
    mela n| Quando una pietra si accende... non è dolore. È che qualcuno ti chiama in scena. E tu corri. E poi la luce finisce.
    mela f| Io sono stata fortunata. Chi mi ha chiamata, poi, mi ha tenuta per mano.
    | Milo le si mette davanti, come se tutta la foresta potesse portargliela via.`);
  await D(C, `| In quel momento, da un albero giovane sul bordo della radura, una voce ride.
    leandro r| ...e non fare quella faccia, Oreste. Qualcuno deve pur fare buona impressione...
    | Il vecchio cavaliere non fa rumore. L'armatura sì. Un tintinnio leggero, come le foglie.
    oreste t| ...
    oreste t| Undici monete. E un cavallo.
    leandro n| ...il cavallo te lo rendo a primavera. Lo giuro. Tu, intanto, smettila di stare sull'attenti...
    @pose oreste sit
    | Ser Oreste di Valdombra, dopo quarant'anni, si mette a sedere.
    oreste t| Lo sapevo, io. Lo sapevo che c'eri.`);
  const r = await C.choose('Oreste è seduto con la schiena contro l\'albero. Gli altri non sanno se avvicinarsi.', ['Sedersi accanto a lui, in silenzio', '«Il nome, adesso, sulla lapide si può scrivere.»', 'Presentarsi all\'albero']); set('leandroScelta', r);
  await D(C, [`@pose aren sit\n| Aren si siede. Dopo un po' si siede anche Brando. Poi Nives. Poi tutti.\n@pose brando sit ; pose nives sit\n| L'albero racconta una barzelletta sconcia su un vescovo. È molto lunga. Nessuno si alza prima della fine.`, `oreste f| Sì. In grande. Lui lo vorrebbe in grande.\ngoran n| Lo incido io.\noreste n| Potete farlo un po' storto? Si arrabbierebbe tantissimo.`, `aren n| Aren Solvane, signore. Piacere.\n| Un momento di vento. Poi, dall'albero:\nleandro r| ...piacere mio, chiunque siate. Tenetemelo d'occhio. Non mangia le verdure...\noreste s| ...Non è vero!`][r]);
  for (const k of ['aren', 'brando', 'nives', 'oreste']) C.pose(k, null);
  C.post('wave', 0); await D(C, `latta t| AREN. TRONCO CENTRALE, SOTTO LA RADICE. C'È UN POZZO.
    vera n| Gli strati. Ma certo. Se scendiamo possiamo contarli. Come gli anelli di un albero.
    ione c| Non contateli.
    | Tutti si voltano. Ione è rimasta al bordo della radura da quando sono arrivati. Ha le mani sulle orecchie, e piange senza accorgersene.
    ione t| Vi prego. Li ho già contati io.`); set('voci'); C.obj('Scendi nel pozzo sotto il tronco centrale'); C.save();
}
// ---------------------------------------------------------------- 6. Il Pozzo degli Anni
async function pozzo(C) {
  await palco(C, 'pozzo'); C.music('rovine');
  await G(C, `| Il pozzo scende a gradini. Ogni gradino è uno strato di vetro, e ogni strato ha dentro delle cose. Un cucchiaio. Una scarpa da bambino. Un'insegna.
    vera n| Settantaquattro. Settantacinque. Curioso. Lo stesso spessore, ogni volta. Vent'anni l'uno, più o meno.
    ottavia s| Fermatevi. Quell'insegna. «Locanda del Ponte.»
    ottavia n| È anche nello strato sotto. E in quello sotto ancora.
    brando n| Gualtiero ne avrà cambiate un po'.
    ottavia c| Hanno tutte la stessa macchia di vino.`);
  await D(C, `| Il fondo del pozzo è una stanza rotonda. Qualcuno ci ha messo in ordine degli oggetti, contro la parete. In fila, con cura, come si appendono gli attrezzi.
    | Sono martelli da guerra. Dello stesso modello. Con lo stesso manico rifatto, la stessa fasciatura di cuoio, la stessa tacca sul lato destro.
    | Brando porta la mano alla schiena. Il suo è ancora lì.
    goran c| Questa saldatura è mia. L'ho fatta a novembre.
    goran c| È mia anche quella. E quella. Sono tutte mie.
    latta t| MARTELLI: NOVANTANOVE.`);
  C.music('memoria'); await D(C, `| Nessuno parla per un pezzo. È Vera a cominciare, e lo fa sottovoce, come si parla a chi cammina su un cornicione.
    vera n| Ipotesi. C'è una guerra. Finisce male. Suona una campana. Il mondo viene... riavvolto. Come un filo.
    vera n| E si ricomincia: stesso ponte, stessa locanda, stessa macchia di vino. Ma quelli che sono morti restano sotto. In uno strato.
    vera n| E noi, sopra, troviamo delle belle pietre calde. E ci facciamo la guerra.
    nives c| Quante volte?
    ione t| Novantanove.
    ione t| Con questa, cento.`);
  await G(C, `brando t| Quindi io sono già morto. Novantanove volte.
    ione t| Una volta sei morto vecchio. Avevi una locanda. Te lo volevo dire da tanto.
    @pose brando sit
    | Brando si siede sul gradino. Pensa. Poi, contro ogni previsione, si mette a ridere piano.
    brando f| Una locanda. Era buona, la minestra?
    ione f| Era salata.
    ${cel() ? 'celeste c| Io li conto da sempre. Pensavo di essere solo una vecchia che sbaglia i conti. È un sollievo terribile, aver ragione.' : 'aren t| Nonna Celeste. Le tacche sul medaglione. A gruppi di nove. Lei lo sapeva.'}
    aren n| La torre. La campana. L'uomo con la maschera. «Sei cresciuto poco, questa volta.»
    @pose brando -
    aren t| Non è lui che comincia la guerra. È lui che la fa ricominciare.
    ottavia d| E ogni volta che la fa ricominciare, sotto c'è più vetro. E col vetro si combatte meglio. È un cerchio perfetto. Io odio i cerchi perfetti.`);
  await D(C, `| Mela si è fermata davanti a uno strato sottile, ad altezza d'uomo. Dentro, piccola come una nocciola, c'è una pietra verde. Pulsa. Quella al collo di Milo le risponde.
    fratello d| ...Mela! La mano! Mela, dammi la mano...
    mela s| ...Oh.
    milo s| Quello... sono io?
    mela t| No. Quello è lui. È quello della corda. È mio fratello.
    fratello t| ...non ci arrivo... non ci arrivo...
    milo t| Sta ancora allungando il braccio. È qui sotto da... sta ancora allungando il braccio.`);
  const r = await C.choose('Milo guarda la pietra verde. Poi Mela. Poi, senza sapere bene perché, Aren.', ['«Aiutalo ad arrivarci.»', '«È lui a dover decidere? O lei?»']); set('fratelloScelta', r);
  await D(C, `${r ? 'mela n| Decido io.\nmela f| Voi due, nel dubbio, vi buttate sempre.\n' : ''}| Milo si toglie il cordino dal collo. Per la prima volta in dieci anni la pietra non tocca la sua pelle. Mela diventa sottile come un respiro.
    milo d| Ehi. Tu. Quello bravo. Sono io, quello scarso. Te la passo. Non guardare il pubblico.
    | Avvicina una pietra all'altra. Un tintinnio.
    fratello s| ...
    fratello f| ...Presa.`); C.flash(); C.sfx('heal'); C.shake(.4); await D(C, `| La crepa si riempie di verde, come una fessura quando sotto passa l'acqua. Quando la luce si abbassa c'è una pietra sola. Calda. Intera.
    | E Mela è lì, con i piedi per terra e l'ombra. Un'ombra piccola, un po' verde. Ma un'ombra.
    vera s| Non è magia. Nessuno l'ha consumata. Si sono... tenuti.
    vera s| Una pietra costretta si brucia. Una pietra che vuole, no. Aren! Una pietra che VUOLE, no!
    milo t| Mela.
    mela f| Sì, sì. Ti tengo.`); set('melaSalva');
  C.music('rovine'); C.shake(.9); await D(C, `@sfx vetro\n| In alto, un colpo. Poi un altro. Dal bordo del pozzo cade una pioggia di schegge.
    commissario a| Eccoli! Scendete con le ceste! Prendete tutto quello che luccica!
    latta a| CORREZIONE: QUALCOSA, QUI SOTTO, SI È SVEGLIATO. NON GRADISCE LE CESTE.`); await C.battle('pozzo1');
  await D(C, `| Il commissario scappa su per i gradini senza cappello. Aren è rimasto indietro. Davanti ai martelli.
    | Accanto all'ultimo, sul pavimento, c'è un filo di lana rossa. Lui si tocca la sciarpa. Poi raccoglie il filo, e se lo mette in tasca, e non lo dice a nessuno.`); set('cento'); C.obj('Torna alla Rocca e racconta quello che avete scoperto'); C.save();
}
// ---------------------------------------------------------------- 7. Le luci della Rocca
const PRO = { goran: 'usa', ottavia: 'usa', fosco: 'usa', runa: 'spegni', saya: 'spegni', milo: 'spegni' };
const SENTI = {
  goran: `goran n| Se spegni la forgia, le porte restano come sono. Una è storta. Se arrivano, entrano da quella.\ngoran t| Non mi piace. Ma i morti li ho già sulla schiena. I vivi li ho davanti.\naren n| Se decido il contrario?\ngoran n| Allora me lo avrai chiesto guardandomi. Non lo fa mai nessuno.`,
  ottavia: `ottavia n| Sedici giorni. Quaranta bambini con la tosse. Non sto dicendo che è giusto. Sto dicendo che il conto lo pagherebbero loro.\nottavia c| Mi odio mentre lo dico. Ti prego di notarlo.\naren n| L'ho notato.\nottavia t| ...Bene. Di solito a questo punto la gente se n'è già andata.`,
  fosco: `fosco n| Nelle cucine dell'Imperatore c'era una stufa a ecolite. Ci ho lavorato ventidue anni, non sempre da cuoco. Ogni mattina mi sembrava che canticchiasse.\nfosco t| Io dico di tenerla accesa, giovane Aren. Ma di dirle buongiorno. È poco. È quello che so fare.\naren n| Non è poco.`,
  runa: `runa n| Il branco non mangia i suoi morti. Neanche d'inverno. Neanche quando è l'unica cosa che c'è.\nruna t| Grigio ha fame, a volte. Però non lo fa.\naren n| E se qualcuno, qui, non regge il freddo?\nruna n| Allora si dorme più vicini. Il pelo serve a quello.`,
  saya: `saya n| Ho chiesto scusa a molte persone prima di colpirle. A una lampada, mai.\nsaya t| Ieri notte ho provato. Mi sono sentita meglio. Poi la lampada si è spenta, e mi sono sentita peggio.\naren n| Lei cosa farebbe?\nsaya n| Avrei freddo. È una cosa che so fare.`,
  milo: `milo d| Se Mela si fosse accesa sei al giorno per scaldare una zuppa... tu la zuppa la mangiavi?\nmela n| Milo. Così non è giusto.\nmilo t| Lo so che non è giusto. È per questo che lo dico.\n| Aren non ha una risposta. Milo si aspettava una bugia, e per un attimo sembra più calmo.`,
};
const VIA = {
  goran: 'goran n| Vado al Varco. C\'è una fucina a legna. Le porte le finisco lì. Se ti servono, sai dove sono.\n| Non sbatte niente, uscendo. È peggio.', ottavia: 'ottavia c| Porto i più piccoli ad Altariva, al caldo. Quello vero, di legna. Non è una ripicca. ...È anche una ripicca.', fosco: 'fosco c| Le ho lasciato le ricette sul tavolo, signor Brando. Vado con i bambini. Qualcuno dovrà pur scaldargli il latte.',
  runa: 'runa n| Torniamo nella Selva. Là le pietre stanno sotto la neve, e nessuno le sveglia.\n| Grigio si ferma sulla soglia. Guarda Aren a lungo, poi la segue.', saya: 'saya n| Le chiedo scusa.\naren n| Prima di cosa?\nsaya t| Prima di andarmene. È la prima volta che non mi basta.', milo: 'milo t| Non ce l\'ho con te. È che qui, ogni volta che si accende una luce, lei si volta.\nmela n| Torniamo. Aren, torniamo. È solo che lui deve sbattere una porta, e qui le porte le aggiustano tutte.',
};
async function lumi(C) {
  await palco(C, 'lumi'); C.music('memoria');
  await D(C, `| Hanno raccontato tutto. Ci è voluta una notte. Adesso trecento occhi guardano le lanterne, e le lanterne fanno quello che hanno sempre fatto: luce.`.replace('trecento', F('aperta') ? 'settecento' : 'cento'));
  await G(C, `bimba t| La mia lanterna quadrata. Dentro c'è qualcuno?
    @passo vera bimba 1.1 ; pose vera sit
    | Nives apre la bocca. È Vera a inginocchiarsi, con gli occhiali storti.
    vera n| Sì. Ho controllato. È un signore che faceva il pescatore. È molto contento della forma.
    bimba s| Davvero?
    vera n| Io non so dire le bugie. È un difetto documentato.
    @pose vera -
    sergente n| Allora. Mancano sedici giorni alla primavera. Di notte fa meno nove. Abbiamo legna per quattro giorni e pietre per quaranta. Qualcuno deve dirlo, quindi lo dico io: cosa facciamo?`);
  await D(C, `vera n| Le pietre che vogliono, non si consumano. Bisogna chiedere. Una per una. Ma ne risponde una su dieci. Le altre hanno paura, o dormono, o non parlano la nostra lingua.
    latta n| CHIEDO LA PAROLA.
    latta n| ANCHE IO HO UNA PIETRA. SE SI SPENGONO TUTTE, SPEGNETE ANCHE ME. È COERENTE.
    teo a| NO!
    latta n| TEO.
    teo a| No, no, no! Tu non sei... tu sei Latta! Dentro di te non c'è nessuno! C'è una bobina! L'ho montata io!`);
  C.music('ninna'); await D(C, `latta t| TEO. QUANDO HAI ACCESO LA BOBINA HO DETTO: «BENTORNATO, AREN.» NON LO AVEVO MAI VISTO. IO, NO.
    latta t| LA PIETRA NEL MIO PETTO ERA UN UOMO. COSTRUIVA MACCHINE. AVEVA I CAPELLI ROSSI E GLI MANCAVA SEMPRE IL CACCIAVITE CHE AVEVA IN MANO.
    | Teo smette di gridare.
    latta t| È MORTO A CINQUANTADUE ANNI, IN UN ALTRO MONDO. L'ULTIMA COSA CHE HA PENSATO È STATA: «QUEL BAMBINO NELLA MINIERA AVRÀ FREDDO.»
    teo t| ...Che bambino?
    latta t| TEMPERATURA: UNA COPERTA.
    | Il ragazzo appoggia la fronte sul metallo ammaccato. La luce nel petto dell'automa non brucia. Non ha mai bruciato. Batte.
    vera f| Quella non si spegne. Quella vuole.`);
  C.music('consiglio'); await C.narr('Prima di decidere Aren può fermarsi ad ascoltare tre persone. Decidere tocca a lui. Capire, un po\' a tutti.');
  const sentiti = [], chi = Object.keys(PRO).filter(dentro); while (sentiti.length < 3) { const L = chi.filter(k => !sentiti.includes(k)), r = await C.choose(`Chi ascolti? (${sentiti.length + 1} di 3)`, L.map(k => `${CHARS[k].name}: ${PRO[k] === 'usa' ? 'tenerle accese' : 'spegnerle'}`)); sentiti.push(L[r]); await D(C, SENTI[L[r]]); }
  const r = await C.choose('Tutta la Rocca aspetta. Le lanterne, anche.', ['Spegnere le pietre. Resta accesa solo chi vuole', 'Tenerle accese fino a primavera, e poi mai più']), l = r ? 'usa' : 'spegni'; set('luci', l); set('sentiti4', sentiti);
  await D(C, r ? `aren n| Fino a primavera. Per i bambini. A ognuna, prima di accenderla, si dice grazie e si chiede il nome. Li scriviamo.\naren t| Non è giusto. Lo so. È quello che riesco a portare.\nsergente n| Un registro?\naren n| Uno grosso.\n| Quella notte alla Rocca fa caldo. Nessuno dorme bene.` : `aren n| Si spengono. Chi vuole restare acceso resta. Agli altri diciamo buonanotte.\n| Le lanterne si spengono una alla volta. Qualcuno, spegnendo la sua, sussurra qualcosa. Alla fine ne restano accese undici. Una è quadrata.\nbimba f| Il pescatore ha detto sì.\n| Quella notte alla Rocca fa meno nove. Si dorme tutti nella stessa stanza, come i lupi.`);
  const contro = chi.filter(k => PRO[k] !== l), via = contro.filter(k => !sentiti.includes(k)), resta = contro.filter(k => sentiti.includes(k)); set('restati', resta);
  if (resta.length) await D(C, `| ${resta.map(k => CHARS[k].name).join(', ')}: la decisione è l'opposto di quello che ${resta.length > 1 ? 'volevano' : 'voleva'}. ${resta.length > 1 ? 'Restano' : 'Resta'} lo stesso. Aren ${resta.length > 1 ? 'li' : resta[0] === 'saya' || resta[0] === 'runa' || resta[0] === 'ottavia' ? 'la' : 'lo'} aveva ascoltat${resta.length > 1 ? 'i' : resta[0] === 'saya' || resta[0] === 'runa' || resta[0] === 'ottavia' ? 'a' : 'o'}, prima.`);
  if (via.length) { await D(C, `| La mattina dopo, ${via.length > 1 ? 'dei fagotti sono pronti' : 'un fagotto è pronto'} vicino all'ingresso.`); for (const k of via) await D(C, VIA[k]); parte(C, via); await C.narr(`${via.map(k => CHARS[k].name).join(', ').replace(/, ([^,]+)$/, ' e $1')} ${via.length > 1 ? 'lasciano' : 'lascia'} la Rocca. Il livello e l'equipaggiamento restano come sono.`); await D(C, `aren t| Holt. Li cancelli dal registro?\nsergente n| No. Scrivo «in giro».`); }
  await D(C, `| E sul tavolo, dove un attimo fa non c'era niente, c'è una piuma nera. Sotto la piuma, un biglietto.
    aren n| «Sarn e Livia si incontrano domani alla Vetraia. Hanno la mappa. Tutti e due. Portate la dottoressa. C.»
    brando g| E chi gliel'ha data, la mappa?`); set('lumi'); C.obj('Raggiungi la Vetraia: Sarn e Livia sono già là'); C.save();
}
// ---------------------------------------------------------------- 8. L'incontro
async function vertice(C) {
  await palco(C, 'vertice'); C.music('consiglio'); const v = S.flags.verita;
  await D(C, `| Al margine della foresta due tende, una rossa e una verde. In mezzo, un tavolo. Dietro ogni tenda, a perdita d'occhio, carri vuoti. E dietro i carri, i cannoni.
    tribuno n| ${v === 'sarn' ? 'Ragazzo. Dopo il ballo ho riletto il mio taccuino ogni notte. La mia scrittura che parla di un uomo che non conosco. Se avete altro del genere, vi ascolto seduto.' : 'Voi. Quelli del palazzo. Non so perché, ma quando vi vedo mi viene da controllare le tasche.'}
    banchiera n| ${v === 'livia' ? 'Ha gradito il mio grano? Bene. Allora sa che pago gli acconti. Dica quello che deve.' : 'Che sia breve, caro. Ho seicento carri affittati a giornata.'}
    amalia d| Avevate dato la parola. Primavera. Mancano quindici giorni.
    tribuno n| Non siamo in guerra, Altezza. Siamo in fila.`);
  await D(C, `| Vera non sa fare discorsi. Posa la tromba di ottone sul tavolo, ci appoggia un ramo, e gira la manovella.
    voce n| ...se torno, il campo lo dividiamo. Metà a grano, metà a niente. Che si riposi...
    voce t| ...padre? Ho fatto come avete detto. Ho tenuto la posizione. Padre? Potete venirmi a prendere...
    | Il tribuno Sarn si alza in piedi così in fretta che la sedia cade.
    tribuno c| Quello è mio figlio.
    banchiera s| Lei non ha figli, tribuno.
    tribuno c| No. Infatti. Non ne ho mai avuti.
    | Si guarda le mani. Sono due mani grandi, che non sanno cosa fare.
    tribuno t| E allora perché so come si chiama?`);
  await D(C, `vera t| Sono persone. Tutte. Ogni foglia. Venivano da una guerra come questa. Ci abbiamo acceso le stufe.
    | Per un lungo momento sembra che possa bastare. Livia Corsaro ha posato il ventaglio. Un soldato in verde e uno in rosso si sono tolti l'elmo, e nessuno gliel'ha ordinato.
    | Poi il tribuno rimette in piedi la sedia. La spolvera. Non si siede.
    tribuno n| Dottoressa. A Vostrad ho ottantamila persone al freddo. Stanotte ne muoiono quaranta. Domani altre quaranta. Io so tutti i numeri.
    tribuno t| Quelli lì dentro sono morti. I miei, ancora no.
    aren s| Tribuno... suo figlio...
    tribuno c| Non ho figli. L'avete sentito.`);
  await G(C, `amalia t| No. No, il finale non è questo. Avete ascoltato! Vi ho visti ascoltare!
    ottavia c| È quello che pensavo anch'io, da piccola. Che bastasse far sapere le cose alla gente.
    banchiera n| Se Kharsa ha la foresta, avrà mille anni di fuoco. Per le stufe, dice oggi. Per i cannoni, dirà in autunno. Non posso permetterlo. Mi dispiace sinceramente. È un sentimento nuovo, e molto costoso.
    ${v === 'nessuno' ? 'ione c| Glielo avevamo nascosto, al palazzo. Di lui. Forse, se lo avessero saputo...\nottavia t| Forse. È una parola che pesa come una porta.' : `aren d| ${v === 'sarn' ? 'Tribuno, lei sa che qualcuno vi spinge! Lei lo sa!' : 'Signora, lei sa che qualcuno vi spinge! Lei lo sa!'}\n${v === 'sarn' ? 'tribuno t| Sì. E stavolta non mi spinge nessuno. È questo che mi fa paura.' : 'banchiera t| Sì, caro. E ho cercato tutta la notte la sua firma, su questo conto. C\'è solo la mia.'}`}`);
  await D(C, `| Tirano fuori la mappa. Tutti e due. È la stessa: stesso inchiostro, stessa calligrafia, stessa piuma disegnata nell'angolo.
    banchiera s| ...Me l'ha venduta il Corvo. In esclusiva.
    tribuno s| Anche a me.
    brando a| Traditore di un uccellaccio! Lo sapevo! Zuppa, gli ho dato! Con il pane!
    tribuno d| Terza Lancia! Ai carri!
    banchiera d| Capitani! Alla foresta! Prima di loro!
    | In mezzo al tavolo la tregua resta aperta alla pagina delle firme. Il vento la gira. Dietro è bianca.`);
  C.shake(.7); await C.fade(1, 500); await corvo(C);
}
async function corvo(C) {
  await palco(C, 'corvo'); C.music('sogno'); await C.fade(0, 500);
  await D(C, `| Lo trovano seduto sul ramo più basso di un albero di vetro. Non sta scappando. Sta contando sottovoce.
    brando a| Scendi! Scendi, che ti spiumo!
    corvo n| Centodieci. Centoundici. Un momento, per cortesia. Centododici.
    | In lontananza un rumore strano. Migliaia di uomini che dicono, tutti insieme, la stessa parolaccia in due lingue.
    corvo n| Ecco. Le mappe sono sbagliate.
    aren s| ...Cosa?
    corvo n| La strada segnata porta dritta nella palude. Tutte e due le strade. I carri sono dentro fino all'asse.
    corvo n| Per tirarli fuori ci metteranno un giorno. Prima litigheranno su chi è rimasto bloccato per primo. Diciamo un giorno e mezzo.`);
  await G(C, `ottavia s| Un momento. Undici anni di rapporti del Corvo. Io li ho letti. La battaglia di Guado Secco: due eserciti arrivati in due guadi diversi. L'assedio di Torre Lana: la torre era vuota. Pietra Bassa, i rifornimenti finiti a...
    ottavia s| ...Tu non hai mai venduto un segreto. Tu hai fatto perdere la strada a tutti.
    corvo n| Undici battaglie. Ne ho mancate due. Quelle due le so a memoria.
    zaira s| E ti facevi pagare?
    corvo n| Certo. La gente non crede alle cose gratis.
    brando t| ...Mi rimangio la zuppa. Cioè. Te la ridò.`, { corvo: {} });
  await D(C, `| L'uomo salta giù. Senza rumore. Poi, dopo averci pensato un po', si slaccia la maschera.
    | Sotto non c'è una cicatrice. Non c'è un re scomparso. C'è un uomo sui quarant'anni, con una faccia che si dimentica mentre la si guarda. La faccia di uno che ti chiede l'ora.
    corvoS n| Ve l'avevo detto che non aiuta.
    corvoS n| Mia madre era di Kharsa. Mio padre di Valmora. Avevamo un mulino in mezzo al fiume, su un'isola larga come questa radura. Ogni guerra cambiava bandiera. Un giorno ne sono arrivate due insieme.
    corvoS t| Adesso è solo un fiume. Ho pensato: qualcuno dovrà pur lavorare per l'isola.`);
  const r = await C.choose('L\'uomo che nessuno ricorda aspetta, con la maschera in mano.', ['«Come ti chiami davvero?»', '«Rimettitela, se ti serve. Noi sappiamo chi sei.»', '«L\'isola assume?»']); set('corvoNome', r);
  await D(C, [`corvoS n| Tobia.\n| Lo dice piano, come si prova un gradino vecchio.\ncorvoS f| Tobia. Regge ancora. Che strano.\naren n| Lo scriviamo sul registro?\ncorvoS n| Scrivete «Corvo». Tobia lo tenete voi.`, `| Lui la guarda. La gira tra le dita. Se la rimette, ma storta, con un occhio fuori.\ncorvo f| Nessuno mi aveva mai lasciato scegliere. Di solito me la strappano, o me la comprano.`, `corvoS s| ...Prego?\naren n| Lavori per l'isola. Noi stiamo dietro una cascata, non abbiamo bandiera, e ci sparano da tutte e due le parti.\ncorvoS f| Tecnicamente siete un'isola.\nbrando n| E abbiamo la zuppa.`][r]);
  await D(C, `corvo n| Domani all'alba tireranno fuori i cannoni. Non posso far sbagliare strada a un cannone. Per quello mi servite voi.
    vera n| Se sparano in mezzo al vetro... tutte quelle pietre. Tutte insieme. Costrette.
    latta a| CALCOLO IN CORSO. CALCOLO INTERROTTO. NON VOLEVO FINIRLO.`); set('vertice'); await unisci(C, 'corvo'); C.obj('Accampatevi al margine della foresta: domani si combatte');
}
// ---------------------------------------------------------------- 9. La veglia
const VEGLIE = {
  vera: ['Vera, che rilegge il taccuino', `vera n| Trentuno anni di ricerca. Quattromila pietre. Ne ho consumate duecentodue. Le ho numerate tutte. Sono stata molto precisa.
    vera t| La numero dodici mi aveva fatto compagnia un inverno intero. Avevo la febbre. Era tiepida. Le parlavo. Pensavo di essere io, quella strana, a parlare con un sasso.
    aren n| Lei ascoltava prima di sapere.
    vera n| Non è un dato.
    aren n| No. È una persona.
    | Vera si toglie gli occhiali. Per una volta non li pulisce.
    vera t| Vorrei che la dodici avesse avuto un nome. La chiamavo «Dodici». Ma lo dicevo gentilmente.
    vera f| ...Lo scriva. Che lo dicevo gentilmente.`],
  oreste: ['Oreste, che lucida l\'armatura', `oreste n| Domani voglio essere presentabile. Leandro guarda.
    aren n| Ha paura?
    oreste n| Alla mia età la paura è un'inquilina. Paga poco, ma tiene compagnia.
    oreste n| Sapete la cosa più difficile? Non era che gli altri lo avessero dimenticato. Era il quinto anno, quando ho cominciato a dubitare io. Mi svegliavo e pensavo: e se hanno ragione?
    oreste t| Allora mi raccontavo la barzelletta del vescovo. È orribile. Io non avrei mai potuto inventarla.
    aren f| È così che si sa che uno è vero?
    oreste f| È così, giovanotto. Le persone vere ti lasciano addosso qualcosa che non avresti scelto.`],
  corvo: ['Corvo, sul suo ramo', `corvo n| Guado Secco. Trecento uomini per parte. Arrivano a due guadi diversi, si aspettano tre ore, tornano a casa. In taverna mi hanno chiamato incapace. È stata la sera più bella della mia vita.
    aren n| E le due che hai mancato?
    | Il becco si volta verso il fuoco.
    corvo t| Una è Colle Ferro. La seconda, non quella dei libri. Avevo un raffreddore. Un raffreddore, Solvane. Mi sono addormentato.
    corvo t| L'altra è Ponteluce. Avevo saputo tutto, tre giorni prima. Ho mandato una mappa sbagliata alla Compagnia. Loro hanno seguito quella giusta. Qualcuno la conosceva già a memoria, la strada.
    aren c| Ilaria.
    corvo n| Non sbagliava una svolta. Come chi l'ha già fatta. Allora non capivo. Adesso, dopo quel pozzo, sì.`],
  milo: ['Milo e Mela, che giocano con le ombre', `| Alla luce del fuoco Mela fa un coniglio con le mani. Sul telo della tenda, per la prima volta, il coniglio c'è.
    mela r| Guarda! Guarda, ha le orecchie!
    milo r| È un coniglio bruttissimo.
    mela n| È il mio primo coniglio. Ho diciassette anni e un coniglio.
    aren f| Come stai?
    mela n| Pesante! È stupendo! Ho mal di piedi!
    mela n| ...Ogni tanto lo sento, quell'altro. Mio fratello. Non parla. È come quando sai che qualcuno sta tenendo la corda, dietro le quinte.
    milo n| Io e lui abbiamo fatto un patto. Lui la notte, io il giorno.`],
  nives: ['Nives, che conta le bende', `nives n| Niente pietre, domani. Bende, ago, acqua bollente. Come mi ha insegnato mia nonna.
    aren n| Basteranno?
    nives n| No. Non bastavano neanche prima. Solo che prima non lo vedevo, perché mi si illuminavano le mani.
    nives t| Ho chiesto a una pietra, oggi. Le ho detto: devo curare un uomo, ti va? È rimasta zitta. Poi si è scaldata. E dopo era ancora lì.
    nives f| Mi ha fatto più impressione di tutte le altre messe insieme. Qualcuno, là dentro, ha detto «va bene». A me.
    aren n| Ti fidi di loro?
    nives n| Di loro sì. Sei tu, che domani non ti devi buttare sotto niente. Siamo d'accordo?
    aren g| Definisci «niente».`],
};
async function veglia(C) {
  await palco(C, 'veglia'); C.music('legame'); await C.fade(0, 900);
  await D(C, `| Un fuoco di legna vera, che scoppietta e puzza e fa fumo. Nessuno si lamenta. Oltre la palude, centinaia di fuochi uguali. Rossi da una parte, verdi dall'altra. Da qui sembrano tutti gialli.`);
  const L = Object.keys(VEGLIE).filter(dentro); for (let i = 0; i < 2; i++) { const r = await C.choose(i ? 'C\'è tempo per un\'altra persona, prima di dormire.' : 'La notte prima. Con chi ti siedi?', L.map(k => VEGLIE[k][0])); const k = L.splice(r, 1)[0]; set('veglia_' + k); await D(C, VEGLIE[k][1]); }
  await C.fade(1, 500); for (const e of C.W.ents) if (!e.hidden && !e.pose && !e.cre) C.pose(e.id, 'sit'); C.place('ione', 27.8, 34.4, 'left'); C.pose('ione', 'sit'); C.pose('aren', 'sit'); await C.cam(26, 34, 0); await C.fade(0, 600); await D(C, `| Quando il fuoco è basso resta sveglia solo Ione. È seduta con le ginocchia contro il petto, e la foresta le luccica nei capelli.
    ione n| Aren. Brando ha sentito la sua voce. Anche Nives, oggi, da un ramo. Anche tu, credo. Hai fatto quella faccia.
    aren n| Dicevo una cosa stupida su una galleria.
    ione n| Io ho ascoltato tutto il giorno. Tutti gli alberi. C'è Lina. C'è la signora del banco dei formaggi. C'è un cane.
    ione c| Io non ci sono.
    aren s| Forse vuol dire che non sei mai morta.
    ione t| Runa dice che non ho odore. La Rocca mi apre le porte. E là sotto, in novantanove strati, neanche un mio nastro.
    ione t| Se le pietre sono persone... allora io cosa sono?`);
  const r = await C.choose('Il fuoco fa un ultimo schiocco. Ione aspetta.', ['«Sei quella a cui ho pestato un piede.»', '«Non lo so. Ma lo scopriamo insieme.»', 'Darle un capo della sciarpa']); set('ioneVeglia', r);
  await D(C, [`ione s| ...Era il destro.\naren n| Era il destro.\n| Lei ci pensa. Si guarda la scarpa. C'è ancora il segno.\nione f| Allora ci sono stata. Almeno io. Almeno lì.`, `ione n| E se è una cosa brutta?\naren n| Allora la scopriamo brutta. Insieme.\nione f| Non era così, di solito. Di solito a questo punto mi dicevi che andava tutto bene.\naren n| E andava?\nione n| No. Mi piace di più questa.`, `| La sciarpa è lunga abbastanza per due, se ci si siede vicini. Ione se la gira intorno al collo una volta, poi un'altra, con molta attenzione, come se la lana potesse accorgersi di lei.\nione f| È calda.\naren n| È lana.\nione n| No. È che ci sei stato dentro tu.`][r]);
  if (r === 0) S.flags.piede = 1; await C.fade(1, 900); await fronte(C);
}
// ---------------------------------------------------------------- 10. In mezzo a due eserciti
const RITORNO = {
  goran: ['goran n| Le porte sono finite. Le ho portate.', '| Dietro di lui, sei carri carichi di quercia e ferro. Li pianta in terra uno accanto all\'altro. È un muro. È anche una porta.'], ottavia: 'ottavia d| I bambini stanno bene, il latte è caldo, ho dormito due ore e ho un piano! Avete già cominciato senza piano? Naturalmente avete cominciato senza piano!', fosco: 'fosco n| Mi scuso per il ritardo. Il più piccolo non voleva il latte con la pelle.\n| Si sfila il grembiule. Lo piega. Estrae due coltelli.\nfosco n| Dunque. Chi stava sparando ai miei commensali?',
  runa: '| Un ululato. Poi due. Poi tutta la Selva.\nruna d| Il branco non lascia i suoi. Me ne sono andata e il branco sembrava sbagliato. Eravate voi, il pezzo che mancava. Grigio dice: finalmente.', saya: 'saya n| Avevo chiesto scusa troppo presto. Riprendo la scusa.\naren s| Si può?\nsaya d| Non lo so. È la prima volta. In guardia.', milo: 'milo d| Ho sbattuto la porta! Era bellissima! Poi non sapevo dove andare!\nmela f| Gli ho detto: fuori ci sono solo altri posti senza di loro.',
};
// Chi era partito rientra dal sentiero alle spalle della linea, uno alla volta
const rientra = async (C, k, i) => {
  const [x, y] = [[24.4, 30], [27.7, 30], [22.6, 30.6], [29.5, 30.6], [21, 31.4], [31.1, 31.4]][i % 6]; C.spawn(k, 26 + (x - 26) * .3, 26.6, 'down', { solid: 0 }); C.cam(26, 30.4, 700); await C.walk(k, x, y, 84); C.face(k, 'down');
  if (k !== 'goran') return D(C, RITORNO[k]); const [porte, muro] = RITORNO.goran; await D(C, porte); for (const q of [26, 23, 29, 20, 32]) { C.prop('porteQ', q, 36.6); C.shake(.3); C.sfx('smash'); await C.wait(170); } await D(C, muro);
};
async function fronte(C) {
  await palco(C, 'fronte'); C.music('guerra'); await C.fade(0, 700); const via = Object.keys(S.flags.via || {});
  await G(C, `| Alba. A ovest le lance di Kharsa. A est le balestre di Valmora. In mezzo la foresta, che trema. E davanti alla foresta, una fila di persone che si potrebbe contare senza respirare due volte.
    tribuno d| Spostatevi! Non ho ordini contro di voi!
    banchiera d| Spostatevi, caro! Non è un buon investimento!
    aren d| Ci sono delle persone, qui dentro!
    dragan n| Figliolo, te lo dico da esperto di pessime idee: questa è la migliore che abbia mai visto.
    oreste d| Ser Oreste di Valdombra! E Leandro di Valdombra! Dietro di me, e non sto parlando a voi!`);
  await ancora(C, 'vetraia', `sergente a| In piedi! In piedi, Rocca! Hanno spostato i carri, non noi! Si ricomincia!`);
  if (via.length) { C.sfx('incontro'); await D(C, `| La linea regge. Poi si piega. Poi, quando sta per rompersi, da dietro arriva un rumore.`); for (const e of C.W.ents) if (e.compagno || e.fol || e.hero || e.id === 'sergente') e.setDir('up'); for (const [i, k] of via.entries()) await rientra(C, k, i); torna(C); await D(C, `sergente f| Lo sapevo che faceva bene a scrivere «in giro».\n| ${via.map(k => CHARS[k].name).join(', ').replace(/, ([^,]+)$/, ' e $1')} ${via.length > 1 ? 'tornano' : 'torna'} con voi.`); }
  else await G(C, `| La linea si piega. Non si rompe. Nessuno, della Rocca, ha fatto un passo indietro. Neanche quelli che non erano d'accordo.\nottavia n| Per la cronaca, continuo a pensare che tu abbia torto.\naren n| Lo so.\nottavia f| E continuo a stare qui. È irritante.`);
  set('tornati'); C.heal(); await D(C, `| Poi qualcuno, nella nebbia, perde la testa. Un cannone spara. Non si saprà mai di che colore fosse.
    | La palla entra nella foresta. E cento alberi si rompono tutti insieme.`); C.shake(1.4); C.flash(); C.sfx('smash'); C.music(null); await C.wait(900);
  await D(C, `voci t| ...mamma... ...tienimi il posto... ...ho lasciato il pane nel forno... ...non ci arrivo... ...ancora un giorno... ...chi c'è?...
    | Su tutto il campo di battaglia, i soldati abbassano le armi. Non per un ordine. Un lanciere di Kharsa si toglie l'elmo, e sta parlando con l'aria.
    recluta t| ...Nonno?
    | Dura un minuto. Un minuto intero, senza guerra. Poi dal cuore della foresta sale un filo di fumo nero.
    corvo c| Quello non è un cannone. Quello è olio.
    nives c| Conosco quell'odore.
    aren c| Ponteluce.`); set('fronte'); C.obj('Corri al cuore della foresta'); C.save();
}
// ---------------------------------------------------------------- 11. Ilaria
async function ilaria4(C) {
  await palco(C, 'ilaria'); C.music('fuoco');
  await D(C, `| Il cuore della foresta è un albero solo, più grande di una cattedrale. Intorno, barili. Ventitré. In mezzo ai barili, una donna in blu con una torcia.
    ilaria n| Hai fatto presto. Avevo calcolato altri sei minuti.
    aren d| Metta giù la torcia, Capitana.
    ilaria n| Si combattono per questo. Se questo non c'è più, stanotte tornano a casa. Un rogo solo, Aren. Trecentomila vivi.
    vera a| Sono persone! Lei lo sa che sono persone?!
    ilaria t| Dottoressa. Le conosco per nome.
    | La torcia le illumina la cicatrice. Non sembra arrabbiata. Sembra che non dorma da molto più tempo di Vera.
    ilaria t| Il terzo ramo è Nives. Aveva quarant'anni e un ambulatorio. Quello sottile è Teo. Lì in basso c'è un Aren che ha vissuto fino a trentuno anni. È il più vecchio che ci sia. Vengo a trovarlo, quando posso.
    ilaria c| Voi li avete scoperti da una settimana. Io ci parlo da una vita. E sto per bruciarli tutti. Quindi non mi si dica che non lo so.`);
  await D(C, `nives a| Come a Ponteluce!
    ilaria n| Come a Ponteluce.
    nives a| Perché?! Quarantuno persone! Mi dica PERCHÉ!
    | Per la prima volta la capitana di Forte Falco non ha la risposta pronta. Guarda Aren. Guarda Ione. Poi, in fretta, guarda altrove.
    ilaria d| Perché nei mondi in cui Ponteluce si salva, voi due restate lì. Prendete la casa vicino al mulino. Siete felici.
    ilaria t| Dura tre mesi. Poi arriva la guerra, e vi trova in casa. E dopo di voi muoiono tutti.
    ilaria t| L'ho salvata undici volte, quella casa.
    aren s| Voi due... chi?`);
  const r = await C.choose('La torcia trema. Solo un po\'. Lei non trema mai.', ['«Chi è lei, Capitana?»', '«Undici volte. Da sola?»', 'Fare un passo avanti']); set('ilariaScelta', r);
  await D(C, [`ilaria c| La persona che ti ha insegnato a tenere la spada. Fatti bastare questo. Ti prego.`, `| È la domanda sbagliata. O quella giusta. Qualcosa, nel viso della donna, cede come cede il ghiaccio: prima il suono.\nilaria t| ...Non farlo. Non essere gentile. Non adesso.`, `ilaria d| Fermo.\n| Aren fa un altro passo.\nilaria d| Fermo! Ho detto... perché non ti fermi mai?`][r]);
  await D(C, `ilaria d| In guardia. Un'ultima lezione. Se vinci tu, la torcia è tua. Se vinco io, domani mi odierai, e sarai vivo. Mi va bene. Mi è sempre andato bene.
    nives d| Aren. Non da solo, questa volta.`); schiera(C, 'nives'); C.heal(); await C.battle('ilaria4'); await figlia(C);
}
async function figlia(C) {
  await palco(C, 'figlia'); C.music(null); await C.fade(0, 700);
  await D(C, `| La torcia è a terra. Brando ci mette sopra lo stivale. La capitana è in ginocchio, con la mano al collo.
    | Il colpo ha spezzato una catenina. Una pietra piccola, blu scuro, rotola sull'erba di vetro e si ferma contro la scarpa di Ione.
    ilaria a| Non la toccate!
    | È la prima volta che la sentono gridare.
    vera c| È... è molto vecchia. È il primo strato. È più in basso di tutti i martelli.
    ilaria t| Vi prego. Ne resta pochissima. La ascolto una volta all'anno. Pochissimo, ogni volta. Se si accende ancora, finisce.
    | Ma Ione l'ha già raccolta. E la pietra, nelle sue mani, si accende da sola.`);
  C.post('wave', .4); C.music('ninna'); await C.wait(900); await D(C, `padre f| ...no, tienila così, con la testa sul braccio. Così. Guarda che non si rompe...
    | È la voce di Aren. Più vecchia. Più stanca. Felice.
    padre r| ...ha il tuo naso. Poverina. No, ahi! È un bel naso! Ho detto che è un bel naso!
    | Aren non respira. La pietra gira piano nella mano di Ione, come una stella in una boccia.
    padre n| ...e il nome? Quello di tua nonna no, ti prego...
    | Una pausa. Un fruscio di coperte. Fuori, in quel mondo di tanto tempo fa, sta nevicando.
    padre f| ...Ilaria. Sì. Ilaria. Mi piace. Ciao, Ilaria.`);
  await C.wait(1000); await D(C, `| Nessuno dice niente. L'albero grande tintinna, molto in alto.
    padre n| ...fa freddo, fuori. Aspetta. Prendi la mia. Ecco. Due giri. Stringi la sciarpa, Ilaria...
    | E poi la voce di una ragazza che canta. Tre note che salgono, due che scendono. L'ultima, scende.
    | La pietra si spegne. Era l'ultima volta.
    ilaria t| ...`);
  C.post('wave', 0); await D(C, `aren t| La sciarpa. Lei me lo diceva... ogni volta. Ogni mattina.
    ilaria t| Era tua. Me l'avevi messa tu. Avevo sei anni. Poi ha suonato la campana, e voi due... non c'eravate più. Tutto il mondo è tornato indietro. Io no.
    ilaria t| Io sono nata dopo il punto in cui ricomincia. Non avevo un posto dove tornare. Sono rimasta in piedi in mezzo alla neve, con una sciarpa troppo lunga.
    ilaria t| Ho camminato fino a un forte. Dopo un po' ho capito che eravate vivi, da qualche parte. Più giovani di me. E che non mi conoscevate.`);
  await D(C, `ilaria t| La prima volta te l'ho detto. Mi hai creduto. Sei morto per proteggermi. La seconda pure. La terza ho pensato: se mi odia, forse mi lascia fare.
    aren s| Non sei cambiata di un giorno, da quando avevo quattro anni. Pensavo di ricordare male.
    ilaria c| Ti ho trovato orfano in tutti i mondi. E in tutti ti ho dato un letto, una spada e quella sciarpa, e ti ho detto di guardare dove metti il piede sinistro. È una cosa molto stupida, insegnare a camminare a proprio padre.
    | Brando si volta dall'altra parte. Oreste si toglie l'elmo. Dragan non ha nemmeno una bugia.
    ilaria t| Adesso lo sai. E adesso, come sempre, farai qualcosa di gentile. E io ti perderò.`);
  C.music('memoria'); await D(C, `@passo ione ilaria 9 ; pose ione sit
    | È Ione a muoversi. Attraversa la radura, si inginocchia nel vetro, e resta a guardare la donna in blu, che ha dieci anni più di lei. Forse mille.
    ione n| Hai la treccia storta.
    ilaria s| ...Cosa?
    ione n| Qui. Hai saltato un passaggio.
    | Scioglie il nastro rosso. Le sue dita sanno cosa fare; lei, evidentemente, no. Dividono, incrociano, tirano. Con pazienza.
    ione t| Io non me lo ricordo. Non mi ricordo di te. Mi dispiace tanto. Ma le mani sì.
    | La Capitana Ilaria, che ha seppellito novantanove mondi, resta immobile come una bambina a cui stanno facendo i capelli. Poi non è più immobile.`);
  const r = await C.choose('Aren ha una sciarpa rossa al collo. È sempre stata un po\' troppo lunga.', ['Mettergliela al collo. Due giri', '«Ciao, Ilaria.»', '«Non ti perdono Ponteluce. Ma non te ne vai più da sola.»']); set('padreScelta', r);
  await D(C, [`| Un giro. Due giri. Lana vecchia, rammendata tante volte. I primi rammendi, si accorge adesso, non li ha fatti lui.\naren t| Stringila. Fa freddo.\nilaria t| ...Ricevuto, esploratore.`, `| Due parole. Le stesse di una pietra spenta.\n| Lei si copre il viso con le mani. Sono mani da soldato, piene di tagli. Ci vuole parecchio prima che riesca a rispondere.\nilaria t| Ciao, papà.`, `ilaria t| È giusto. È quello che speravo che diventassi.\naren t| È quello che mi hai insegnato tu.\n| Le tende la mano. Quella con il segno. Lei la guarda come si guarda una porta che si è sempre trovata chiusa.`][r]);
  await G(C, `nives t| Io non la perdono. Voglio che si sappia. Io i nomi di quei quarantuno me li ricordo.
    ilaria n| Anch'io. Tutti.
    nives t| ...Lo so. È questo che mi fa più rabbia.
    @passo nives ilaria 1.2 ; pose nives sit
    | Nives prende una benda. Poi si inginocchia, e comincia dalla spalla.`); set('figlia4'); C.obj('Quando sei pronto, avvicinati al grande albero');
}
// ---------------------------------------------------------------- 12. Il Coro
async function coro(C) {
  await palco(C, 'coro'); C.inArrivo('nomi'); C.shake(1); C.music(null); C.sfx('quake'); await D(C, `| Il vetro, sotto di loro, canta. Non una voce. Tutte.
    vera a| Le pietre rotte! Quelle del cannone! Sono state chiamate tutte insieme, e non c'è nessuno a rispondere! Stanno... si stanno prendendo per mano!
    | Schegge e foglie si alzano da terra e girano intorno al grande albero. Diventano un braccio. Dieci. Un volto fatto di volti.
    coro t| ...ANCORA... ...ANCORA UNA VOLTA... ...FATECI RICOMINCIARE...
    ione a| No! Non siete arrabbiati! Avete solo paura del buio!
    oreste d| Leandro è là dentro. Bene! È quarant'anni che gli devo una lezione di scherma!
    ilaria d| Non lo distruggete. Rompete la forma. Chi c'è dentro uscirà da solo. E quando il pavimento diventa rosso, via dai segni. Io tengo la radice.
    aren n| Insieme?
    | Lei stringe la sciarpa, o il ricordo di una sciarpa.
    ilaria f| ...Ricevuto.`); schiera(C, 'oreste', 'vera'); C.heal(); await C.battle('coro'); C.post('wave', 0);
  await palco(C, 'dopocoro'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `| La forma si rompe. Non cade. Resta sospesa: diecimila schegge ferme nell'aria, come neve che ci ha ripensato.
    aren n| Diciamo i nomi.
    vera s| Quali? Sono diecimila!
    aren n| Quelli che sappiamo.
    brando n| Brando Tarsk. Oste.
    oreste t| Leandro di Valdombra. Cavaliere. Mi deve un cavallo.
    ilaria t| Nives Kosel. Medico. Teo Quill. Inventore. Lina. Tommaso Venn. Agata Venn. Il vecchio Piero della chiusa.
    | Lei ne sa più di tutti. Li dice da sempre, ogni sera. Questa volta qualcuno risponde.`); await C.filmato('nomi'); C.music('ninna');
  await D(C, `| Le schegge si accendono, una per ogni nome. Salgono. Dalla radura, poi dalla foresta intera, poi oltre gli alberi.
    | Sul campo di battaglia quattromila uomini guardano in su. Un vecchio lanciere comincia: dice il nome di suo fratello.
    | Una balestriera dice quello di sua madre. Poi non si distingue più chi parla da una parte e chi dall'altra.
    leandro r| ...Oreste! Il cavallo! Ti ho legato il cavallo al pero!...
    oreste f| ...Bugiardo.
    oreste t| Buon viaggio, amico mio.
    | Va avanti fino al mattino. Quando finisce, la foresta è ancora lì. Ma è solo vetro. Bello, trasparente, muto. Nessuno potrà più scaldarcisi. E nessuno, in tutta la Marca, si lamenta di avere freddo, per quella notte.`);
  set('coro4'); C.obj('Lascia la foresta: è ora di tornare a casa');
}
// ---------------------------------------------------------------- 13. Il primo giorno di primavera
async function finale4(C) {
  await palco(C, 'finale4'); C.heal(); C.music('legame'); await C.fade(0, 1200);
  await G(C, `| Alla Rocca, Lina colora l'ultimo quadratino. Ha il vestito giallo.${F('aperta') ? '\n    | Le tende dei profughi non ci sono più. Con il disgelo sono tornati a casa, un carro alla volta. Alla Rocca sono di nuovo in cinquantatré.' : ''}
    bimba n| È primavera. C'è la pace?
    | Holt guarda Ottavia. Ottavia guarda la lettera che ha in mano. È arrivata all'alba. Due sigilli, uno rosso e uno verde.
    ottavia c| Sarn e Livia hanno rotto la tregua. Insieme, almeno in questo. Senza la foresta hanno tutti e due troppo poco, e tutti e due hanno contato quanto ha l'altro.
    ottavia t| Hanno visto le luci salire. Hanno pianto. Li ho visti piangere. E stamattina hanno firmato la guerra.
    amalia t| Non è colpa del finale. È che nessuno gliene ha mai insegnato un altro.
    aren n| Lina. No. Non ancora.
    | La bambina guarda il muro. Ventuno quadratini. Poi prende il gesso e, in fondo alla fila, ne disegna un altro.
    bimba d| Allora questo.
    fosco n| ...La torta, comunque, è pronta.`);
  await D(C, `| In fondo alla grotta c'è una stanza con una porta. La porta è aperta. Dentro, su una sedia, c'è la Capitana Ilaria.
    sergente n| Non l'ho chiusa io, la cella. Ci si è messa da sola. Le ho detto che la porta non ha neanche la serratura.
    ilaria n| È giusto così, sergente. Finché non decidono loro.
    | Fuori dalla porta qualcuno ha lasciato una fetta di torta. Nessuno dice chi. Nives ha le mani sporche di zucchero.
    | Alla stele, tre nomi nuovi. Aren li legge a voce alta.
    aren n| Vera Lumen. Oreste di Valdombra. Corvo.
    corvo n| Bene. Con la C grande.
    | E più in basso quel nome che non si era mai acceso. «Ilaria.» È ancora spento. Ma adesso, a toccarlo, è tiepido.`);
  await C.wait(600); C.music(null); C.sfx('bell'); C.post('wave', 1.6); C.shake(.8); await C.wait(1400); await D(C, `| Una campana.
    | Non da lontano, come le altre volte. Da sotto. Dal pavimento, dalle pareti, dai denti.
    ilaria s| No. È presto. Mancano anni. Non può suonare adesso!
    latta a| ORIGINE DEL SUONO: LA MARCA. TUTTA.
    | Sulla mano di Aren il segno si accende così forte che si vedono le ossa. Le novantanove righe della stele si accendono insieme.
    | E sotto l'acqua, sotto la roccia, qualcosa di immenso comincia a girare, come una ruota che si ricorda di essere una ruota.
    telaio c| ............
    | Ione è in piedi, immobile. Ha la testa inclinata, come chi sente chiamare da un'altra stanza.
    aren d| Ione? Ione, cosa dice?
    ione t| Mi ha chiamata per nome.
    ione c| Aren... non ha detto «Ione».`);
  C.post('wave', 0); await C.fade(1, 1600); await palco(C, 'corda'); C.music('sogno'); C.post('wave', .5); await C.fade(0, 1400);
  await D(C, `| Una torre. Una campana che ancora trema. Un uomo con la maschera, in piedi accanto alla corda.
    | La corda dondola da sola. Lui la guarda. Poi si guarda le mani. Sono pulite, asciutte, ferme. Sono rimaste ferme tutto il tempo.
    campanaro c| ...
    campanaro c| Non l'ho suonata io.`); C.sfx('bell'); await C.fade(1, 1600); C.post('wave', 0); await C.card('Fine del capitolo 4', 'Capitolo 5 · La centesima campana', 4600); set('fine4'); C.save();
}
// ---------------------------------------------------------------- Ordine delle scene. need: fatto richiesto; fatto: quello che la scena lascia
export const SCENE4 = [
  { id: 'pietra', run: pietra, need: 'fine3' }, { id: 'disgelo', run: disgelo, need: 'fine3', fatto: 'cap4' }, { id: 'vera', run: vera, need: 'cap4', fatto: 'vera' }, { id: 'oreste', run: oreste, need: 'vera', fatto: 'oreste' },
  { id: 'voci', run: voci, need: 'oreste', fatto: 'voci' }, { id: 'pozzo', run: pozzo, need: 'voci', fatto: 'cento' }, { id: 'lumi', run: lumi, need: 'cento', fatto: 'lumi' },
  { id: 'vertice', run: vertice, need: 'lumi', fatto: 'vertice' }, { id: 'veglia', run: veglia, need: 'vertice', fatto: 'fronte' }, { id: 'ilaria', run: ilaria4, need: 'fronte', fatto: 'figlia4' },
  { id: 'coro', run: coro, need: 'figlia4', fatto: 'coro4' }, { id: 'finale4', run: finale4, need: 'coro4', fatto: 'fine4' },
];
// ---------------------------------------------------------------- Voci da ascoltare: nove pietre sparse per la Marca, dopo la scoperta. Facoltative.
export const VOCI4 = [
  { id: 'v1', map: 'rocca', x: 34.4, y: 17, txt: `voce n| ...e allora il sergente dice: porte quarantuno, finestre nessuna. E io: sergente, è una grotta. E lui: appunto...\n| Si sente ridere in tanti. Poi, sotto, una cascata.\naren n| È la Rocca. Un'altra volta. C'eravamo già tutti.` },
  { id: 'v2', map: 'brina', x: 30.2, y: 26.2, txt: `voce n| ...il lupo non se ne va. Gli ho detto vai, e non se ne va. Stupido. Stupido Grigio. Mettiti qui, allora. Fa freddo, fai la coperta...\n| Poi solo un respiro. Poi due. Poi, per molto tempo, uno.` },
  { id: 'v3', map: 'vostrad', x: 10.6, y: 32.6, txt: `voce f| ...Selene, guarda, ha fatto un uovo sul mio berretto. No, non ridere. Stai ridendo. Papà, Selene sta ridendo!...\n| Dopo, un uomo tossisce, imbarazzato. E poi ride anche lui.` },
  { id: 'v4', map: 'altariva', x: 24.4, y: 36.6, txt: `voce d| ...signore e signori, stasera la principessa non recita. Stasera la principessa apre i granai. Uscite a destra, prendete un sacco, e fate piano, che i ricchi dormono...\n@sfx applausi\n| Un applauso lunghissimo.` },
  { id: 'v5', map: 'lume', x: 6.4, y: 23.4, txt: `voce n| ...ecolite numero uno. L'ho trovata nel prato. È tiepida. Mamma dice di buttarla. Io le ho messo un cuscino...\n| È una voce di bambina. Precisa già allora.` },
  { id: 'v6', map: 'bivio', x: 40.6, y: 8, txt: `voce n| ...se mi prendo la freccia io, lui si arrabbia. Se la prende lui, mi arrabbio io. Quindi. Undici monete, un cavallo... facciamo pari, va bene?...` },
  { id: 'v7', map: 'vetraia', x: 6.4, y: 12.6, txt: `voce r| ...Mina, se apro una locanda la chiamo «Da Brando». No, è troppo. «Da Brando e basta»...\n| Un cucchiaio batte sul bordo di una pentola. Tre colpi. È pronto.` },
  { id: 'v8', map: 'vetraia', x: 41.6, y: 26.6, txt: `voce n| ...tenga la mano ferma, signorina Nives. Io reggo la lampada. Quanti ne mancano? Va bene. Reggo la lampada...\n| La luce, in quella pietra, non ha mai tremato.` },
  { id: 'v9', map: 'pozzo', x: 5.6, y: 9.6, txt: `voce n| ...stringi la sciarpa. Ecco. Se ti perdi, conta le campane, e quando non ne senti più, sei a casa...\n| È una voce d'uomo. È molto stanca. Assomiglia a una che Aren sente ogni giorno, e non riesce a dire quale.` },
];
export async function ascolta(C, v) {
  const L = S.flags.voci4 ||= []; C.sfx('time'); C.post('wave', .3); await D(C, v.txt); C.post('wave', 0); if (L.includes(v.id)) return; L.push(v.id); for (const id in S.roster) S.roster[id].ps = Math.min(100, S.roster[id].ps + 25);
  if (L.length < VOCI4.length) await C.narr(`Voci ascoltate: ${L.length} di ${VOCI4.length}. La Risonanza di tutti aumenta.`); else { await D(C, `| Nove voci. Quando si spegne l'ultima, le altre otto rispondono, ognuna da dove sta. Per un momento, in tutta la Marca, si sente cantare.\nvera t| Ci hanno ringraziati. Non è un dato. Lo scrivo lo stesso.`); C.give('piccoloCoro'); } C.save();
}
// ---------------------------------------------------------------- Chi si incontra in giro
// Nei momenti liberi fra una parte e l'altra: l'accampamento, la radura prima del Coro, la radura all'alba
export const SOSTE4 = {
  campo: {
    corvo: [30.4, 31.6, 'left', `corvo n| Un giorno e mezzo. Forse uno. Dormite, finché è gratis.`], ottavia: [22.4, 32.6, 'right', `ottavia n| Centododici, ha detto. Ho ricontato io: centododici. Comincio a fidarmi, ed è una sensazione scomoda.`], latta: [29.4, 35.6, 'left', `latta n| CALCOLO ANCORA INTERROTTO. LO LASCIO COSÌ.`],
    dragan: [35, 34.4, 'left', `dragan n| La Malanotte è nascosta dietro la palude. Le ho detto di stare zitta. È la prima volta che mi ubbidisce.`], goran: [16.4, 33.4, 'right', `goran n| Legna asciutta. Poca. Basta.`],
  },
  figlia: {
    ilaria: [16, 12.6, 'down', `ilaria t| Guarda dove metti il piede sinistro. ...Scusa. Mi ci vorrà un po'.`], ione: [17.6, 13.4, 'left', `ione t| Dopo questa treccia, le mie mani ne sanno fare un'altra. Me ne accorgo adesso.`], nives: [14.4, 12.8, 'right', `nives n| Non parlarmi. Sto fasciando. Se mi fermo, mi arrabbio di nuovo.`],
    brando: [20, 16.8, 'up', `brando t| La torcia è spenta. L'ho controllata quattro volte. Vado per la quinta.`], vera: [12.4, 17.6, 'up', `vera t| Le pietre qui intorno stanno zitte, tutte. Non è un dato. È educazione.`], oreste: [10.6, 16.6, 'right', `oreste n| Mi sono rimesso l'elmo. Un cavaliere piange meglio, con l'elmo.`], latta: [21.6, 17.8, 'left', `latta n| CERCO UNA PAROLA ADATTA. NON È IN ARCHIVIO. RESTO QUI VICINO.`],
    corvo: [19, 19, 'up', `corvo n| Era lei, che sapeva la strada a memoria. E io cercavo una spia.`],
  },
  coro: {
    ilaria: [18, 13.4, 'up', `ilaria t| Li dicevo da sola, ogni sera. In tanti si fa prima.`], ione: [18.9, 18.4, 'up', `ione n| È tutto zitto. Però non è un silenzio di gente che manca. È un silenzio di gente che è arrivata.`], nives: [12.4, 16.2, 'up', `nives n| Quarantuno. Li ho contati mentre salivano. C'erano tutti.`], brando: [19.9, 16.4, 'up', `brando n| Tre colpi sul bordo della pentola. Li ho sentiti anch'io, lassù. Vuol dire che è pronto.`],
    vera: [13.4, 18.2, 'up', `vera t| Tutte quelle voci, e adesso si sente il vento. Lo scriverò bene. Domani.`], oreste: [11, 18, 'up', `oreste f| Al pero! Quarant'anni che cerco quel cavallo, e non ho mai guardato al pero!`], latta: [21.6, 17.8, 'left', `latta n| FORESTA SPENTA. NESSUN GUASTO.`], corvo: [16.8, 20.4, 'up', `corvo n| Ho detto i nomi di chi stava sull'isola. Era tanto che non li dicevo forte.`],
  },
};
export const GENTE4 = {
  rocca: {
    sergente: turns('holt4', `sergente n| Una pietra mi ha chiesto che ore erano. Le ho detto: ora di guardia. Ha risposto: «Allora buon turno.» È il collega più educato che abbia mai avuto.`, `sergente t| Novantanove volte, dicono. Spero di avere tenuto bene il registro, tutte e novantanove.`),
    bimba: turns('lina4', `bimba n| Il pescatore nella lanterna mi ha insegnato un nodo. Me l'ha fatto vedere facendo un po' più luce qui e un po' meno lì.`, `bimba n| Se una volta sono stata grande, spero di essere stata alta.`),
    oste: turns('oste4', `oste n| Novantanove insegne, e sempre la stessa macchia di vino. Mia moglie aveva ragione: non imparo mai.`, `oste f| Però pensaci: novantanove volte ho aperto una locanda. Vuol dire che era una buona idea.`),
    fabbro: turns('mina5', `fabbro n| Prima di accendere la forgia adesso chiedo permesso. Goran dice che le lame vengono meglio. Lo dice con mezza parola, ma l'ho visto annuire.`),
    bimbo: turns('pico4', `bimbo n| Ho chiesto a una pietra se era un pirata. Ha detto di no. Era un notaio. Che fregatura.\nbimbo f| Però conosceva un pirata!`),
    ilaria: turns('ila4', `ilaria n| Il corridoio nord ha una corrente d'aria. L'ho segnalato a Holt. Sono prigioniera, non cieca.`, `ilaria t| Ione viene ogni sera e mi rifà la treccia. Non dice niente. Neanch'io. È la cosa più lunga che abbia mai fatto senza un piano.`, `ilaria f| La sciarpa, Aren. ...Scusa. Abitudine.`),
  },
  lume: {
    assistente: turns('assist4', `assistente n| La dottoressa mi ha assunto sei anni fa. Credo non se ne sia mai accorta. Le lascio il tè nella scarpa.`, `assistente n| Do io da mangiare alle pietre, mentre lei è via. Cioè, leggo loro il giornale. Preferiscono la cronaca.`),
    recluta: turns('reclK4', `recluta n| Prima ci dicono: sparate a quelli in verde. Poi: fate un ufficio con quelli in verde. Il mio collega in verde si chiama Beppe. Ha una bambina. Adesso cosa ci dicono?`),
  },
  bivio: {
    pastora: turns('past4', `pastora n| Quarant'anni che gli porto il formaggio. Se quel Leandro esisteva davvero, devo delle scuse a un matto e a un morto.`, `pastora f| C'è un cavallo legato al pero. Non è mio. Non l'ha portato nessuno. Mangia di gusto.`),
    carrettiereB: turns('contB4', `carrettiereB n| Da una parte passano i carri rossi, dall'altra i verdi. Chiedono tutti la stessa cosa: la strada per la Vetraia. Li mando tutti dal mio vicino. Mi sta antipatico.`),
    viandanteB: turns('donnaB4', `viandanteB n| Andate alla foresta che parla? Mia sorella ci è entrata, da ragazza. È uscita e ha detto solo: «Mi hanno chiesto come sto.»`),
  },
};
