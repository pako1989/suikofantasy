// Un coperto in più: dialoghi, piatti, registro e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene27.js.
import { S } from '../state.js';
import { D, F, set, turns } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { cucina, COSE } from '../cucina.js';
import { chiudi, storia } from './storie.js';

export const PALCHI27 = {};
const palco = (C, id) => PALCHI27[id](C);
export const NOMI27 = { tessaCu: 'Tessa', corradoCu: 'Corrado', tappoCu: 'Tappo', olindoCu: 'Olindo, il fornaio', zaffiraCu: 'Zaffira, la sarta', learcoCu: 'Learco, il maestro', adeleCu: 'Adele', egidioCu: 'Egidio', foscaCu: 'Fosca', olgaCu: 'Olga' };
export const giorno = () => S.flags.giornoCu || 1;

// ---------------------------------------------------------------- La dispensa: quello che c'è in casa, e quello che si trova in giro
const CASA = ['pane', 'polenta', 'latte', 'cipolla', 'aceto', 'formaggio', 'pepe'];
export const ho = k => CASA.includes(k) || !!S.flags.dispCu?.[k], dispensa = () => Object.keys(COSE).filter(ho);
export const nomeCosa = k => COSE[k][0].toLowerCase();
export const prendi = (C, k) => { if (ho(k)) return; (S.flags.dispCu ||= {})[k] = 1; C.sfx('chest'); ui.toast(`In dispensa: <b>${COSE[k][0]}</b>`); };

// ---------------------------------------------------------------- I clienti: che cosa dicono, che cosa vogliono, la loro cosa
export const CLIENTI = {
  corrado: { titolo: 'Per Corrado', dice: '«Qualcosa di salato. Tanto. Con un pizzico che si sente. E del pane, che senza pane non è pranzo.»', voglio: { d: 1, s: 4, f: 1 }, suo: 'pane' },
  orso: { titolo: 'Per l\'Orso', dice: '«Dolce e amaro, pari. Come quando uno ti vuole bene e intanto ti sgrida.»', voglio: { d: 3, a: 3 }, suo: 'crosta' },
  volpe: { titolo: 'Per la Volpe', dice: '«Dolce. Molto. Nient\'altro. Una cosa da signora, naturalmente. ...Naturalmente.»', voglio: { d: 4 }, suo: 'castagna' },
  civetta: { titolo: 'Per la Civetta', dice: '«Salato come il vento. Che pizzichi. E in fondo un po\' amaro, perché è lontano.»', voglio: { s: 4, a: 2, f: 2 }, suo: 'acciuga' },
  istrici: { titolo: 'Per gli Istrici', dice: '«Aspro.» «Forte!» «Però dolce, se uno si avvicina.» «E chi si avvicina?»', voglio: { d: 3, a: 1, c: 2, f: 2 }, suo: 'cotogna' },
  bestia: { titolo: 'Per Corrado', dice: 'Non dice niente. Guarda il pane. Poi guarda la treccia appesa al muro, e subito da un\'altra parte.', voglio: { d: 2, s: 1, f: 3 }, suo: 'cipolla' },
};
export const voto = k => S.flags['voto_' + k] ?? -1;
export const servi = async (C, k) => { ui.endSay(); const r = await cucina({ ...CLIENTI[k], ho: dispensa() }); S.flags['voto_' + k] = r.voto; return r.voto; };

// ---------------------------------------------------------------- Il registro: chi è chi. Si può cambiare idea fino all'ultima sera
export const PAGINE = {
  orso: ['L\'Orso', 'Grande come un armadio, si scusa con le sedie. Sul pavimento lascia impronte bianche. Cucina per tutti, dice, e a tavola non sa dove mettere le mani.', 'olindo'],
  volpe: ['La Volpe', 'Si dà delle arie e corregge le posate. Ha perso un filo blu. Quando ha assaggiato ha smesso di parlare in punta di lingua.', 'zaffira'],
  civetta: ['La Civetta', 'Non dorme mai. Sul bicchiere ha lasciato polvere di gesso. Guarda sempre la finestra a ovest.', 'learco'],
  istrici: ['Gli Istrici', 'Due, a due tavoli. Hanno ordinato la stessa cosa senza saperlo. Nessuno dei due ha voluto sedersi vicino all\'altro. Nessuno dei due è andato via per primo.', 'sposi'],
};
export const GENTE27 = { olindo: 'Olindo, il fornaio', zaffira: 'Zaffira, la sarta', learco: 'Learco, il maestro', sposi: 'Adele ed Egidio', fosca: 'Fosca, la locandiera' };
export const visto = k => !!S.flags['visto_' + k], scritto = k => S.flags.regCu?.[k], esatti = () => Object.keys(PAGINE).filter(k => scritto(k) === PAGINE[k][2]).length;
export async function registro(C) {
  const K = Object.keys(PAGINE).filter(visto);
  if (!K.length) return D(C, `| Il registro della zia Olga. Quarant'anni di mezzanotti, in una scrittura fitta. Mai un nome. «L'Orso: contento.» «La Volpe: contenta.» «L'Orso: contento.»\n| Accanto ai clienti c'è una colonna vuota, con l'intestazione: *Chi è?* Non l'ha mai riempita.`);
  for (;;) {
    const r = await C.choose('La colonna «Chi è?», nel registro della zia. Di chi vuoi scrivere?', [...K.map(k => `${PAGINE[k][0]}: ${scritto(k) ? GENTE27[scritto(k)] : '...'}`), 'Chiudi il registro']); if (r >= K.length || r < 0) return C.save(); const k = K[r], G = Object.keys(GENTE27);
    await D(C, `| ${PAGINE[k][0]}. ${PAGINE[k][1]}`); const n = await C.choose(`Chi è, di giorno, ${PAGINE[k][0].replace(/^(L|G)/, z => z.toLowerCase())}?`, [...G.map(g => GENTE27[g]), 'Non lo so ancora']); if (n < G.length && n >= 0) { (S.flags.regCu ||= {})[k] = G[n]; C.sfx('knock'); }
  }
}

// ================================================================ 1. L'eredità
export async function arrivo(C) {
  await C.card('Un coperto in più', 'Passo Tardivo, ottobre. Una valigia, un mattarello, una lettera', 3800); await palco(C, 'arrivo'); C.music('villaggio'); await C.fade(0, 1200);
  await D(C, `| Tessa Moriglio ha ventidue anni e tre lettere di licenziamento. L'ultima dice: «Il signore aveva ordinato la bistecca».
    tessaCu a| *Voleva* il pesce. L'ho visto da come guardava la finestra. Gli ho portato il pesce, ha pianto, ha mangiato anche la lisca.
    @wait 400
    tessaCu n| Poi ha chiamato il direttore.
    | La quarta lettera, invece, è di una zia mai conosciuta. Olga Moriglio, cuoca. C'è una chiave, e ci sono tre righe.
    | «Tieni aperto quattro notti. Dopo, la trattoria è tua, o la bruci. Si apre a mezzanotte. Dai da mangiare a chi viene. *Non chiedere niente.*»
    foscaCu f| Eccola, la nipote! Magra, per essere una cuoca. Fosca, della locanda di sotto. Le mie condoglianze.
    tessaCu s| È morta?
    foscaCu n| È sparita. Un mese fa. A quell'età, in montagna, è un modo di dire. Senta, facciamola breve: duecento corone per i muri.
    tessaCu n| Non l'ho ancora vista.
    foscaCu n| Appunto. Dopo costa meno.
    corradoCu f| Lasciala entrare, Fosca. Ha la faccia di una che ha viaggiato in terza.
    | L'uomo ha una roncola alla cintura, le scarpe infangate e un sorriso largo. Le prende la valigia come se non pesasse niente.
    corradoCu n| Corrado Ferla. Caccio. Cioè, provo. C'è una bestia, sul passo: grossa. Gira di notte, da anni, e non l'ho mai vista. Solo le orme.
    tessaCu n| Ha fame.
    corradoCu s| La bestia?
    tessaCu n| Tu. Da un pezzo. Vieni, ti faccio il pranzo.`);
  await palco(C, 'cucina'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Sei coperti, una tavola in fondo con una lampada sempre accesa. I fornelli sono freddi, ma puliti. Qualcuno ha dato la cera al pavimento.
    corradoCu n| Va bene qualunque cosa. Salata, magari. Tanto salata. Con un pizzico che si sente.
    tessaCu g| E del pane.
    corradoCu f| E del pane! Come lo sai?
    | Tessa stacca una cipolla dalla treccia. Corrado si alza a metà dalla sedia.
    corradoCu n| No, quella no. ...Mi fa lacrimare.
    tessaCu n| A crudo fa lacrimare tutti.
    corradoCu n| A me anche solo a guardarla.`);
  C.obj('Cucina per Corrado: fino a tre ingredienti e una cottura'); const v = await servi(C, 'corrado');
  await D(C, v === 2 ? `corradoCu s| ...È *esattamente* quello che volevo. Non lo sapevo nemmeno io.\ntessaCu n| Me lo dicono spesso. Subito prima di licenziarmi.` : v === 1 ? `corradoCu f| Buono! C'è quasi.\ntessaCu a| Quasi *cosa*?\ncorradoCu n| Niente, niente. Buono.` : `corradoCu n| È... caldo.\ntessaCu a| Caldo.\ncorradoCu n| Molto caldo. Bravissima.`);
  await D(C, `| Mangia chino, veloce, con un braccio intorno al piatto. Come chi teme che glielo portino via.
    corradoCu n| Domani vado a castagne. Se vuoi roba buona per la dispensa, il bosco è il posto. Ma non da sola: con quella cosa in giro...
    tessaCu n| Stasera apro. Cena anche tu?
    corradoCu n| No, io la sera crollo. Alle dieci dormo come un sasso. Mi sveglio che ho ancora più fame. Sarà l'aria.`);
  set('arrivataCu'); C.obj('Gira per il paese: chi abita qui ha dei gusti. Quando sei pronta, accendi il lume in trattoria');
}

// ================================================================ 2. Prima notte
export async function notte1(C) {
  await palco(C, 'notte1'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Mezzanotte. Il lume fa una luce color burro, e fuori non passa nessuno.
    tessaCu n| Ecco. Quattro notti così, e poi vendo a quella là.
    @sfx door ; wait 500
    tappoCu n| Tavolo tre, un coperto. Tavolo in fondo, il solito. Sei tu la nuova? Il grembiule ti sta storto.
    tessaCu s| E tu chi sei?
    tappoCu n| Tappo. Servo ai tavoli. La zia non chiedeva, comunque.
    | È un bambino coi capelli bianchi e neri, una mano fasciata, e un modo di annusare l'aria prima di entrare in una stanza.
    @sfx knock ; wait 600
    | La porta si apre. Deve abbassarsi, per passare. Poi deve mettersi di traverso.`);
  C.spawn('olindoCu', 11, 11.6, 'up', { cre: 'orsoCu', id: 'orso', solid: 0 }); await D(C, `@emote tessaCu ! ; sfx passo ; wait 500
    tessaCu s| È un orso.
    tappoCu n| È un *cliente*.
    | L'orso sposta una sedia con due unghie. La sedia scricchiola. L'orso le dice scusa.
    | «Se non è un disturbo. Se avanza qualcosa. Io di solito cucino per gli altri, non so bene come ci si siede.»
    tessaCu s| Parla.
    tappoCu n| Se tu avessi aspettato tutto il giorno, parleresti anche tu.
    | «Dolce e amaro», dice l'orso alla tovaglia. «Pari. Come quando uno ti vuole bene e intanto ti sgrida.»
    | Ed eccola lì. Quella cosa che a Tessa succede sempre: sente che cosa *manca*. Più chiaro che mai.`);
  const v = await servi(C, 'orso'); set('visto_orso');
  await D(C, v === 2 ? `| L'orso mastica una crosta nera intinta nel latte. Si ferma. Ha gli occhi lucidi, piccolissimi in tutta quella faccia.
    | «Mia madre le bruciava sempre. Poi diceva: mangia, che ti fa la voce bella.»
    | «Era tanto che nessuno...» Non finisce la frase. Finisce il piatto.` : v === 1 ? `| L'orso mangia con educazione. Lascia un angolo, il più buono, come si fa con le cose che non sono proprio tue.\n| «Grazie. Ci è andata vicino. Di solito non ci va vicino nessuno.»` : `| L'orso ringrazia tre volte. Ripiega il tovagliolo in quattro. Ha ancora fame, e si vergogna di averla.`);
  await D(C, `| Quando si alza, sul pavimento restano due impronte. Sono bianche.
    @wait 400 ; cam 17.6 9
    | In fondo, alla tavola con la lampada, c'è un airone. Tessa non l'ha sentito entrare. Porta un grembiule.
    tappoCu n| Quello è il solito. Prende quello che avanza. Non parla mai.
    tessaCu n| E che cosa vuole?
    tappoCu n| Quello che avanza.
    tessaCu n| No. Che cosa vuole *davvero*? Non lo sento. Li sento tutti, e lui no.
    | L'airone gira la testa e la guarda. Per un secondo Tessa ha l'impressione, assurda, di essere stata bocciata a un esame.
    tappoCu n| La zia ha una colonna, nel registro, per le domande così. È vuota da quarant'anni. Io ci scriverei dentro.
    | All'alba Tappo non c'è più. In cortile un tasso ribalta la ciotola degli avanzi.`);
  C.heal(); S.flags.giornoCu = 2; C.obj('Di giorno: scopri chi era l\'Orso (registro sul bancone) e vai nel bosco con Corrado. Poi accendi il lume');
}

// ================================================================ 3. Il secondo giorno
export async function mattina2(C) {
  await palco(C, 'mattina'); C.music('villaggio'); await C.fade(0, 700);
  await D(C, `corradoCu f| Buongiorno! Hai la faccia di una che ha visto un orso.
    @emote tessaCu …
    tessaCu n| Dormito bene?
    corradoCu n| Dieci ore. E guarda qua: fango fino al ginocchio. Avevo pulito le scarpe ieri sera, te lo giuro.
    tessaCu n| Hai fame?
    corradoCu r| Come un lupo.
    | Lo dice ridendo. Mangia mezza pagnotta in piedi, e l'altra metà se la mette in tasca.
    corradoCu n| Andiamo a riempirti la dispensa. Il bosco è a est, passata la sartoria.`);
  await C.join('corradoCu', S.roster.tessaCu.lv); C.obj('Bosco a est: castagne, funghi, erbe e miele. In paese: chi era l\'Orso? Poi accendi il lume');
}
export async function castagne(C) { await D(C, `| Un castagno enorme. Sotto è pieno di ricci, e di buchi dove qualcuno ne ha già presi. Piccoli, ordinati, a mani nude.
    corradoCu n| Qui viene Zaffira, all'alba. Con il cappuccio. Fa finta di passeggiare.
    tessaCu n| La sarta? Ieri mi ha detto che le castagne sono roba da poveri.
    corradoCu n| Infatti. È nata alle Baite, lei. In otto in una stanza. Qui lo sanno tutti, ma nessuno glielo dice.
    tessaCu n| Perché?
    corradoCu n| Perché lei crede che non lo sappiamo.`); prendi(C, 'castagna'); }
export async function funghi(C) { await D(C, `corradoCu n| Porcini. Belli. Uno così grosso non l'ho mai...\n| Il porcino apre un occhio.\ntessaCu n| Corrado.\ncorradoCu n| Sì.\ntessaCu n| Il fungo ci guarda.`); await C.battle('funghiCu'); await D(C, `tessaCu n| Quelli piccoli, però, sembrano normali.\ncorradoCu n| Li prendo io. Li prendo *piano*.`); prendi(C, 'fungo'); }
export async function miele(C) { await D(C, `corradoCu n| L'arnia è mia. Le api sono brave.\n| Sul tetto dell'arnia ci sono tre vespe grosse come galline. Hanno l'aria di chi è venuto a controllare i conti.\ncorradoCu n| Quelle no.`); await C.battle('vespeCu'); await D(C, `| Le api escono, guardano il disastro, e rientrano. Una lascia sul bordo una goccia di miele. È una mancia.`); prendi(C, 'miele'); }
export async function erbe(C) { await D(C, `| Tarassaco, cicoria, una foglia che morde un po' la lingua.\ntessaCu n| Amaro pulito. Mi serve.\ncorradoCu n| Da piccolo le raccoglievo con mio fratello. Lui le mangiava e faceva le facce.\ntessaCu n| Hai un fratello?\n@wait 500\ncorradoCu n| Avevo. Guarda, lì ce n'è ancora.`); prendi(C, 'erbe'); set('fratelloCu'); }

// ================================================================ 4. Seconda notte
export async function notte2(C) {
  await palco(C, 'notte2'); C.music('memoria'); await C.fade(0, 900); C.spawn('zaffiraCu', 11, 11.6, 'up', { cre: 'volpeCu', id: 'volpe', solid: 0 });
  await D(C, `tappoCu n| Stasera due. E pulisciti il naso, hai della farina.
    tessaCu n| Tappo, di giorno dove vai?
    tappoCu n| E tu di notte dove vai?
    tessaCu n| Sono *qui*.
    tappoCu n| Ecco. Io di giorno pure.
    @sfx door ; wait 400
    | La volpe entra come se ci fosse un tappeto. Guarda le posate. Ne raddrizza una.
    | «Un tavolo discreto. Un piatto... raffinato. Dolce. Una cosa a cui sono abituata, si capisce.»
    tessaCu n| Si capisce.
    | «Che cosa vorrebbe dire?»
    tessaCu n| Che si capisce.`);
  const v = await servi(C, 'volpe'); set('visto_volpe');
  await D(C, v === 2 ? `| La volpe assaggia. La coda, che stava composta, cade per terra.
    | «Sono castagne», dice. La voce è un'altra: più bassa, con le vocali larghe delle Baite. «Mia nonna ne metteva nove a testa. Le contava. Io dicevo che ne avevo avute nove, e ne avevo avute sei. Le altre le davo al piccolo.»
    | Poi si ricorda di essere una signora, ma tardi. Ha le dita appiccicose.` : v === 1 ? `| «Squisito», dice la volpe, troppo in fretta. Annusa il piatto vuoto un momento in più di quanto farebbe una signora.` : `| «Interessante», dice la volpe. È la parola che usa chi si è cucito la bocca da solo.`);
  await D(C, `| Se ne va a testa alta. Sotto la sedia è rimasto un filo blu.
    @sfx wind ; wait 500
    tappoCu s| Chiudi la porta. *Chiudi la porta!*
    tessaCu s| Che c'è?
    tappoCu a| Le fami piccole. Sentono l'odore. Quando uno si alza che ne voleva ancora, quella che avanza resta fuori, e gira.`);
  C.remove('volpe'); C.spawn('learcoCu', 13, 10.4, 'down', { cre: 'civettaCu', id: 'civetta', solid: 0 }); await D(C, `| Dalla finestra entra una civetta con la cravatta. Atterra sul tavolo due, si scusa, chiede se è un brutto momento.
    | Dietro di lei la porta si spalanca. Sono bocche, più che altro. Bocche con le gambe.
    tappoCu d| Io sto davanti. Tu picchia. Sai picchiare?
    tessaCu d| Ho un mattarello e tre licenziamenti.`);
  await C.join('tappoCu', S.roster.tessaCu.lv); S.party = ['tessaCu', 'tappoCu']; await C.battle('famiCu'); C.music('memoria');
  await D(C, `| Le Famette si sgonfiano come soufflé. Sul pavimento resta solo un cucchiaio che nessuno ricordava di avere.
    | «Capita spesso?» chiede la civetta, molto educata, da sopra la credenza.
    tessaCu n| È la mia seconda sera. Che cosa le porto?
    | «Io non dormo», dice la civetta. «È un problema di finestre. Guardo quella a ovest. Vorrei qualcosa di salato come il vento. Che pizzichi. E in fondo un po' amaro, perché è lontano.»`);
  const w = await servi(C, 'civetta'); set('visto_civetta');
  await D(C, w === 2 ? `| La civetta chiude gli occhi. È la prima volta, dice Tappo, in undici anni.
    | «Avevo un biglietto. Ventun anni, e un biglietto per una nave. Poi il maestro vecchio si è ammalato, e mi hanno detto: solo per l'inverno.»
    | «Quanti inverni sono?»
    | Tessa non glielo chiede. *Non chiedere niente.* Le porta altro pane.` : w === 1 ? `| «Quasi», dice la civetta. «Si sente l'acqua. Non si sente l'altra riva.»` : `| La civetta ringrazia e continua a guardare la finestra. A ovest c'è un muro.`);
  await D(C, `| Sul bicchiere, dove ha appoggiato la zampa, c'è un'impronta di polvere bianca. Non è farina.
    @cam 17.6 9
    | L'airone, in fondo, ha mangiato quello che avanzava. Prima di uscire si è fermato davanti ai fornelli. Ha rimesso a posto un mestolo.
    tessaCu n| Sapeva dove andava.
    tappoCu n| È il solito, te l'ho detto.
    @wait 500
    tessaCu n| Tappo. La zia li faceva contenti tutti?
    tappoCu n| Tutti. Sempre. Mai sbagliato un piatto.
    tessaCu n| E tornavano?
    tappoCu n| Tutte le notti. Perché?
    | Tessa non lo sa, perché. Ma le resta lì, come una lisca.`);
  C.heal(); S.party = ['tessaCu', 'corradoCu']; S.flags.giornoCu = 3; C.obj('Terzo giorno. Riempi il registro, guarda che cosa manca in dispensa, poi accendi il lume');
}

// ================================================================ 5. Il terzo giorno
export async function mattina3(C) {
  await palco(C, 'mattina3'); C.music('triste'); await C.fade(0, 700);
  await D(C, `corradoCu d| Stanotte ha preso due galline di Egidio. E stavolta le orme sono fresche. La prendo, Tessa. Stanotte la prendo.
    foscaCu a| Era ora! Una bestia sul passo e una trattoria che apre a mezzanotte. Vi sembra un caso? A me no.
    tessaCu n| Le galline le ha mangiate?
    corradoCu n| No. È questo che non... Le ha portate davanti alla porta di Adele. Vive. Con un nastro di paglia intorno, come un regalo.
    foscaCu n| Una bestia che fa i *regali*.
    tessaCu n| Corrado, da quanto la cerchi?
    corradoCu n| Undici anni. Da quando Dario non è tornato.
    | Si sposta il fazzoletto rosso sul collo. Sotto c'è un graffio, lungo. Lui lo guarda come se fosse di un altro.
    corradoCu n| I rovi. Credo.
    @emote tessaCu …`);
  set('grafCu'); C.obj('Segui le orme nel bosco. In paese: Adele ed Egidio, e il banco di Fosca. Poi accendi il lume');
}
export async function orme(C) { set('ormeCu'); await D(C, `| Orme larghe come piatti. Quattro dita, unghie lunghe. Vengono dal passo, attraversano il bosco.
    corradoCu d| Qui si è fermata. Qui ha bevuto. Vedi? Zoppica un po' a sinistra.
    | Anche Corrado zoppica un po' a sinistra. Da sempre, probabilmente. Non ci si fa caso.
    tessaCu n| E dove vanno?
    corradoCu n| Verso il paese. Passano dietro il forno, girano intorno al pozzo...
    @wait 500
    corradoCu s| ...e finiscono davanti alla tua porta.
    tessaCu n| Davanti alla porta.
    corradoCu n| C'è lo zerbino graffiato. Tessa. Si è pulita le *zampe*.
    | Lui è spaventato per lei. Lei, chissà perché, è spaventata per lui.`); }
export async function cotogno(C) {
  if (ho('cotogna')) return D(C, `| Il cotogno è esattamente a metà. Da una parte ha un nastro rosso, dall'altra anche. Li hanno messi in due giorni diversi.`);
  if (giorno() < 3) return D(C, `| Un cotogno, proprio sul confine fra due orti. Le mele gialle sono tante, e per terra ne marciscono altrettante.\n| Sul tronco, a sinistra: «MIO». A destra: «MIO».`);
  if (!F('adeleSi') || !F('egidioSi')) return D(C, `| Le mele sono mature. Ma il tronco ha due padroni, e due padroni ti stanno guardando dalle finestre.\ntessaCu n| Meglio chiedere. A tutti e due.`);
  await D(C, `| Tessa coglie una mela dal ramo di Adele e una dal ramo di Egidio. Sono identiche. Non lo dice a nessuno dei due.\ntessaCu n| Aspre da non credere. A crudo non si possono neanche guardare. Però con il fuoco...\n| Dalle due finestre, nello stesso momento, si chiudono due imposte.`); prendi(C, 'cotogna');
}

// ================================================================ 6. Terza notte
export async function notte3(C) {
  await palco(C, 'notte3'); C.music('memoria'); await C.fade(0, 900); S.party = ['tessaCu', 'tappoCu'];
  C.spawn('adeleCu', 8.6, 11.4, 'left', { cre: 'istriceCu', id: 'istrice1', solid: 0 }); C.spawn('egidioCu', 15.4, 8, 'left', { cre: 'istriceCu', id: 'istrice2', solid: 0 });
  await D(C, `tappoCu n| Tavolo due e tavolo tre. Non metterli vicini. Si pungono.
    | Due istrici. Uno di qua, uno di là. Si danno le spalle con molta attenzione, controllando ogni tanto che l'altro lo noti.
    | «Per me qualcosa di aspro», dice il primo.
    | «Forte!», dice il secondo, che non stava ascoltando.
    | «Però dolce, se uno si avvicina.»
    | «E chi si avvicina?»
    tessaCu n| Ma vogliono la stessa cosa.
    tappoCu n| Sì. È quello il problema.`);
  const v = await servi(C, 'istrici'); set('visto_istrici');
  await D(C, v === 2 ? `| Tessa ha una sola pentola calda. Porta un piatto solo. Lo mette sul tavolo in mezzo, con due cucchiai.
    | Passa molto tempo. Poi il primo istrice si avvicina di una spanna. Il secondo di mezza.
    | «Queste sono le mele del...» «Lo so.» «Le facevi tu.» «No, le facevi *tu*.»
    | Mangiano dallo stesso piatto, allungando il collo, gli aculei indietro. Fa male a tutti e due. Nessuno smette.` : v === 1 ? `| Mangiano ognuno al suo tavolo. Buono, dicono. Si guardano nel cucchiaio, che riflette al contrario.` : `| Assaggiano. Posano il cucchiaio. Per una volta sono d'accordo, e non è un bel momento.`);
  await D(C, `@sfx wind ; wait 700
    | Poi il lume si abbassa da solo. Gli istrici si chiudono a palla. Tappo smette di respirare.
    tappoCu t| È lei. Non è mai entrata. Sta sempre fuori, a guardare dal vetro.
    tessaCu n| Perché non entra?
    tappoCu n| Perché la zia le ha detto che per lei non aveva niente.
    @sfx knock ; wait 900
    | Qualcosa si pulisce le zampe sullo zerbino. Con cura. Una, due, tre, quattro.`);
  C.remove('istrice1'); C.remove('istrice2'); C.spawn('corradoCu', 11, 11, 'up', { cre: 'bestiaCu', id: 'bestia', solid: 0 }); C.sfx('door'); C.music('boss');
  await D(C, `@shake .5 ; sfx quake
    | Riempie la porta. Riempie la stanza. Ha il pelo pieno di foglie, il fiato di chi non mangia da undici anni, e intorno al collo uno straccio rosso.
    tessaCu s| ...Il fazzoletto.
    | Gli occhi gialli guardano il pane. Poi lei. Poi la fame gli passa sulla faccia come un'onda, e la bestia salta.`);
  await C.battle('bestiaCu'); C.music('triste');
  await D(C, `| La bestia cade contro i fornelli. Potrebbe rialzarsi. Resta lì, con la testa fra le zampe, e fa un rumore piccolo.
    tappoCu t| Io mi chiamo Tappo perché tappavo la porta. Ogni notte, contro di lui. La zia non lo sapeva fare, il suo piatto. È l'unico che non ha mai indovinato.
    tessaCu n| Io sì.
    | È chiarissimo. È stato chiaro dal primo pranzo: l'unica cosa che non voleva nemmeno guardare.`);
  const w = await servi(C, 'bestia');
  await D(C, w === 2 ? `| Pane e cipolla. Solo quello, con la crosticina.
    | La bestia annusa. Trema tutta, dalle orecchie alla coda. Mangia un boccone solo, e lo tiene in bocca come una cosa che scotta.` : `| La bestia annusa il piatto. Non è quello giusto, ma sul bordo Tessa ha messo una fetta di cipolla, e un pezzo di pane.\n| Gli occhi gialli si fermano lì. Non si spostano più.`);
  await D(C, `tessaCu n| Pane e cipolla. Perché, Corrado?
    @wait 600
    tappoCu s| *Tessa!* Non si chiede! La regola!
    tessaCu d| La regola è di una che ha quarant'anni di clienti e nessuno guarito. *Che cosa vuoi, Corrado?*
    @flash ; sfx bell ; wait 700`);
  C.remove('bestia'); C.spawn('corradoCu', 8, 6.6, 'down', { id: 'corradoN' }); C.env('internoN');
  await D(C, `corradoCu t| Era febbraio. C'era neve al tetto. In casa restavano un pane e una cipolla, per due.
    corradoCu t| Avevo quindici anni. Ho detto: ho ancora fame. L'ho detto e basta. Dario si è messo il cappotto ed è uscito a cercarmi qualcosa.
    @wait 700
    corradoCu c| Io l'ho detta, la mia fame. E lui è morto. Allora non l'ho detta più.
    | Si guarda le mani. Sono mani. Ha del pelo sui polsini, e del fango fino al ginocchio.
    corradoCu t| Undici anni che la cerco, Tessa. La bestia. Dormivo come un sasso.
    tappoCu n| Mica tanto.`);
  C.spawn('olgaCu', 17, 9.4, 'left', { cre: 'aironeCu', id: 'airone', solid: 0 });
  await D(C, `@cam 15.4 8.8
    | Un rumore di ali, piano. L'airone si è alzato dalla tavola in fondo. Non guarda Corrado. Guarda la nipote, e il becco gli trema.
    tessaCu n| Quel mestolo l'hai rimesso al suo posto. Hai un grembiule. Non ti sentivo, e adesso so perché: la mia, di fame, non la sento mai nemmeno io.
    tessaCu d| Zia Olga. *E tu, che cosa vuoi?*
    @flash ; sfx bell ; wait 600`);
  C.remove('airone'); C.spawn('olgaCu', 16.4, 9.4, 'left', { id: 'olgaV' });
  await D(C, `olgaCu s| ...Che qualcuno me lo chiedesse.
    | È una donna piccola, dritta, con le mani rovinate. Si siede, perché le gambe da persona non se le ricorda.
    olgaCu n| Quassù nessuno chiede niente. Sembra buona educazione. E chi ha una fame che non dice, a mezzanotte *diventa* quella. L'ho capito il primo inverno, quando ho aperto la porta a un orso.
    olgaCu n| Io ho il dono, come te. Indovino. Allora li ho serviti. Quarant'anni, e non ho mai sbagliato un piatto.
    tessaCu n| E non è guarito nessuno.
    olgaCu t| No.
    tessaCu n| Perché li hai *azzeccati* tutti.
    @wait 900
    olgaCu c| Se te lo portano senza che tu apra bocca, non la apri più. Io li ho tenuti sazi. E zitti.
    tessaCu t| È quello che faccio io. Da sempre. È il mio *talento*.
    olgaCu n| Un mese fa ho capito, e quella notte ho trovato le piume. Allora ti ho scritto. Con la regola sbagliata, perché avevo paura di quella giusta.`);
  C.heal(); set('veritaCu'); set('vegliaCu'); S.party = ['tessaCu', 'corradoCu', 'tappoCu']; C.obj('Manca poco all\'alba. Parla con chi è rimasto, poi spegni il lume');
}

// ================================================================ 7. Ultimo giorno
export async function mattina4(C) {
  delete S.flags.vegliaCu; S.flags.giornoCu = 4; S.party = ['tessaCu', 'corradoCu']; await palco(C, 'mattina4'); C.music('speranza'); await C.fade(0, 700);
  await D(C, `olgaCu n| Stanotte verranno tutti. E verrà anche lei.
    corradoCu n| Lei chi? La bestia ero io.
    olgaCu n| Tu eri un ragazzo che aveva fame. Parlo della *Fame*. Quella che ho messo via, un piatto alla volta. Quarant'anni di «no grazie, sto bene così». Finché tu stavi fuori dal vetro, la tenevi lontana. Aveva paura di te.
    corradoCu s| Facevo qualcosa di *utile*?
    olgaCu n| Facevi la guardia. Io ti ho detto che per te non avevo niente, ed era la cosa più crudele che ho detto in vita mia. Non sapevo il piatto. Mi vergognavo. Bastava chiedertelo.
    @wait 500
    corradoCu n| ...Me lo può chiedere adesso.
    olgaCu n| Che cosa vuoi, Corrado?
    corradoCu f| Un altro pane e cipolla. E una sedia dentro.
    tessaCu n| Io intanto finisco il registro. La colonna vuota.
    olgaCu n| Non l'ho mai riempita, perché lo sapevo. Da come entravano. E me ne sono stata zitta anch'io. Se di giorno li chiami per nome, e di notte pure...
    tessaCu n| Non possono più fare finta di essere due.`);
  C.obj('Finisci il registro: chi sono, di giorno, i clienti di mezzanotte? Poi accendi il lume per l\'ultima notte');
}

// ================================================================ 8. L'ultima notte
export async function notte4(C) {
  await palco(C, 'notte4'); C.music('memoria'); await C.fade(0, 900); S.party = ['tessaCu', 'corradoCu', 'tappoCu'];
  await D(C, `| Mezzanotte. I tavoli sono pieni. L'orso ha portato una sedia da casa, per non rompere quelle degli altri.
    corradoCu s| ...Ho ancora le mani.
    tappoCu n| Tieni il vassoio, allora.
    tessaCu n| Buonasera a tutti. Stasera il menù è...
    @sfx quake ; shake .7 ; wait 500
    | Il lume si spegne. Poi si riaccende da solo, più in alto di prima. Non è il lume. È un occhio.
    olgaCu t| È arrivata.
    | Sale dal pavimento, da sotto le assi, da quarant'anni di briciole. Ha una tovaglia al collo e quattro forchette. Ha la voce di tutti quanti.
    | «No grazie», dice la Fame. «Sto bene così. No grazie. Non ti disturbare. NO GRAZIE.»
    tessaCu d| Siediti.
    | «STO BENE COSÌ.»
    tessaCu a| Ho detto: *siediti*!`);
  await C.battle('fameCu'); C.music('speranza');
  await D(C, `| La Fame si affloscia su sei sedie. È ancora grande, ma ha smesso di urlare. Respira come un bambino dopo che ha pianto.
    | Nella stanza ci sono un orso, una volpe, una civetta, due istrici. E una cosa enorme con la bocca aperta. Tutti guardano la cuoca.
    | Tessa li sente. Tutti insieme, chiarissimi, uno per uno. Sa *esattamente* che cosa portare a ciascuno. Non è mai stata così brava.`);
  const n = esatti(), tutti = n >= 4, L = ['«Seduti. Ci penso io.»', '«Che cosa volete? Ditelo. Ad alta voce.»']; if (tutti) L.push('«Olindo. Zaffira. Learco. Adele, Egidio. Domani a mezzogiorno.»');
  const r = await C.choose('Sono tutti lì, e aspettano.', L); await [penso, chiedo, tavolata][r](C); await fine(C, r, n);
}
async function penso(C) {
  await D(C, `tessaCu f| Seduti. Ci penso io.
    olgaCu s| Tessa...
    tessaCu n| Lo so, zia. Ma guardali. Hanno fame *adesso*. Uno a parlare ci mette anni. Una zuppa, venti minuti.
    | Cucina fino all'alba. Non sbaglia niente. L'orso piange, la volpe si lecca le dita, la civetta dorme. La Fame ha una sedia sua, rinforzata, e prende il bis.
    | È la notte più bella che quella trattoria abbia mai visto. E anche quella dopo. E quella dopo ancora.
    corradoCu n| Tessa, e tu? Non mangi mai.
    tessaCu n| No grazie. Sto bene così.
    @wait 1200
    | L'ha detto senza pensarci. Il mestolo le è scivolato di mano. Non riesce a riprenderlo.`);
  C.sfx('wind'); await C.fade(1, 900); await palco(C, 'penna'); await C.fade(0, 1100);
  await D(C, `| L'inverno dopo, alla tavola in fondo, quella con la lampada, c'è un uccello rosso che nessuno ha mai visto da queste parti. Un gambo di cannella nel becco. Il grembiule storto.
    tappoCu t| Quello è il solito. Prende quello che avanza.
    olgaCu c| ...
    | Olga si toglie il cappotto. Si lega il grembiule. Poi attraversa la stanza, scosta la sedia di fronte, e si siede.
    olgaCu n| Adesso basta. Io ho tutta la notte, sai? *Che cosa vuoi, Tessa?*
    | L'uccello apre il becco. Ci mette un po'.`);
}
async function chiedo(C) {
  await D(C, `tessaCu n| Io lo so, che cosa volete. Lo so così bene che mi fa male la testa.
    tessaCu d| Ma non ve lo porto. Che cosa volete? *Ditelo*. Ad alta voce.
    @wait 1000
    | Silenzio. Si sente la stufa. È il silenzio più maleducato della storia del Passo.
    | «Io», dice l'orso. Si ferma. «Io vorrei che ogni tanto qualcuno cucinasse *per me*. Anche male.»
    @flash ; sfx bell ; wait 400`);
  C.remove('orsoN'); C.spawn('olindoCu', 6, 8.8, 'up', { id: 'olindoN' });
  await D(C, `olindoCu s| ...L'ho detto.
    zaffiraCu n| Io vengo dalle Baite! Eravamo in otto! E le castagne mi piacciono *da morire*!
    @sfx bell ; wait 300`); C.remove('volpeN'); C.spawn('zaffiraCu', 13.4, 8.4, 'left', { id: 'zaffiraN' });
  await D(C, `corradoCu n| Lo sapevamo, Zaffira.
    zaffiraCu s| *Tutti*?
    olindoCu n| Dal primo giorno. Hai detto «polenta» come si dice alle Baite.
    | La civetta sta zitta. Guarda la finestra. Poi si alza e vola via, senza dire niente. Qualcuno ci mette di più.
    | Gli istrici cominciano nello stesso momento, si interrompono, si danno la precedenza, litigano su chi deve cominciare. È un inizio.
    | E la Fame, pian piano, si fa piccola. Un armadio. Un vitello. Un gatto. Si arrotola vicino alla stufa e resta lì: una fame normale, di quelle che vengono verso mezzogiorno.`);
  await domanda(C);
}
async function tavolata(C) {
  await D(C, `tessaCu n| Olindo.
    @wait 500
    | L'orso alza la testa.
    tessaCu n| Zaffira. Learco. Adele. Egidio.
    | Nessuno li aveva mai chiamati così, a quell'ora. Si guardano, da un tavolo all'altro. Una volpe guarda un orso e pensa: *il fornaio?*
    tessaCu d| Domani apro a mezzogiorno. Una tavola sola, con la porta aperta. Non indovino niente. Chi vuole qualcosa lo chiede, davanti agli altri. E ognuno porta la sua cosa.
    | «A *mezzogiorno*?» dice la volpe. «Ma ci *vedranno*.»
    tessaCu f| È quello, il piatto.`);
  C.music(null); await C.fade(1, 1200); await palco(C, 'tavola'); C.music('festa'); await C.fade(0, 1300);
  await D(C, `| Mezzogiorno. Quattro tavoli messi in fila, davanti alla trattoria, con le tovaglie che non vanno d'accordo.
    olindoCu n| Io... le croste. Le ho bruciate apposta. Vorrei che qualcuno mi dicesse se sono venute bene.
    zaffiraCu f| Sono *orrende*. Me ne dai un'altra? Io ho portato le castagne. Nove a testa. Le ho contate.
    learcoCu n| Io ho una cosa da dire alla classe. Cioè, a voi. Parto. A marzo. C'è una nave.
    @wait 500
    adeleCu s| E i bambini?
    learcoCu n| Ho chiesto a Fosca. Sa leggere benissimo. Non l'ha mai detto a nessuno.
    foscaCu a| *Learco!*
    egidioCu n| Adele, mi passi il...
    adeleCu n| Che cosa? Dillo.
    egidioCu t| ...Mi passi la tua sedia? Più vicino.
    | Fa male a tutti e due. Nessuno smette.`);
  C.spawn('tappoCu', 14.2, 14.4, 'right', { cre: 'tassoCu', id: 'tasso', solid: 0 });
  await D(C, `| C'è un tasso, sulla quarta sedia. Ha un tovagliolo al collo. Nessuno l'ha invitato, nessuno lo manda via. Ha una zampa fasciata.
    corradoCu s| È quello che ribalta la ciotola.
    tessaCu s| La mano. ...*Tappo?*
    olgaCu n| Lui è al contrario. Non è una persona che di notte diventa una fame. È un tasso che ne aveva una così grande, di sedersi a tavola con qualcuno, che di notte diventava una persona.
    tessaCu n| Tappo. Che cosa vuoi?
    @flash ; sfx bell ; wait 400`); C.remove('tasso'); C.spawn('tappoCu', 14.2, 14.4, 'right', { id: 'tappoN' });
  await D(C, `tappoCu f| Questo.
    | È la prima volta che ha un'ombra. La guarda, sul lastricato, e la saluta con la mano.
    | Sotto la tavola una Fame grande come un gatto dorme sui piedi di tutti.`);
  await domanda(C);
}
// Chi ha chiesto a tutti non sa rispondere
async function domanda(C) {
  await D(C, `olgaCu n| E tu?
    tessaCu n| Io cosa?
    olgaCu n| Che cosa vuoi, Tessa?
    @wait 1200
    | Tessa apre la bocca. Lei che lo sa sempre, di tutti, da come guardano la finestra.
    tessaCu s| ...Non lo so.
    tessaCu t| Non me l'ha mai chiesto nessuno.
    olgaCu f| Bene. Siediti. Ho tempo.
    | E Olga Moriglio, dopo quarant'anni, si mette ai fornelli senza avere la minima idea di che cosa cucinare.`);
}
async function fine(C, r, n) {
  C.music(null); await C.fade(1, 1400);
  if (r) { await palco(C, 'bussa'); C.music('ninna'); await C.fade(0, 1000); await D(C, `| Quella notte, per la prima volta, il lume è spento. Tessa sta girando la chiave.
    @sfx knock ; wait 900
    | Fuori c'è un uomo in cappotto, bagnato, con un cappello in mano. Non piove da giorni.
    | «Scusi. So che è chiuso. Mi hanno detto che qui si può *dirlo*.»
    tessaCu n| Dire che cosa?
    | L'uomo entra nella luce. È un uomo solo. Sul muro, alle sue spalle, le ombre sono sette, e hanno tutte la bocca aperta.
    | «Vengo da una città dove nessuno ha più fame», dice. «Nessuno. Da un anno. L'hanno *tolta*. E io so dove la tengono.»
    @wait 900
    tessaCu n| Tappo. Un coperto in più.`); await C.fade(1, 1500); }
  C.music(null); C.sfx('door'); await C.wait(900); await C.card('Un coperto in più', `Fine: ${storia('coperto').fini[r]}. Nomi nel registro: ${n} su 4`, 5200); chiudi('coperto', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ La gente del paese: ognuno ha una cosa che non dice
const G = giorno;
export const VOCI27 = {
  olindoCu: () => G() === 4 ? turns('cuOli4', `olindoCu n| Stanotte ho sognato che dicevo una cosa davanti a tutti. Mi sono svegliato sudato. E anche un po' contento.`) : G() > 1 ? turns('cuOli2', `olindoCu n| Dorme male, stamattina, il paese. Io ho i piedi bianchi di farina e non mi ricordo di avere impastato.
    tessaCu n| Lei che cosa mangia, a colazione?
    olindoCu s| Io? No, io... la colazione la *faccio*.`, `olindoCu n| Mia madre bruciava tutto. Diceva che la crosta nera fa la voce bella. Non era vero. Però cantavo.`) : turns('cuOli', `olindoCu n| Benvenuta! Pane, focaccia, dolci? I dolci io non li tocco. Li faccio e basta.
    tessaCu n| E quella cesta?
    olindoCu s| Le croste bruciate. Le butto. Cioè, poi le butto.
    | È magrissimo. Parla con le mani, e quando non ha niente da impastare non sa dove metterle.`, `olindoCu n| Le croste? Le prenda pure, tanto le butto. ...Tutte? No, no. Prego. Tutte.`),
  zaffiraCu: () => G() === 4 ? turns('cuZaf4', `zaffiraCu n| Mi è caduta una castagna dalla tasca, stamattina. In piazza. L'ho guardata. Mi hanno guardata. L'ho raccolta.`) : G() > 2 ? turns('cuZaf3', `zaffiraCu n| Ha trovato per caso un filo blu? Mi manca. È un blu che faccio venire da fuori.
    tessaCu n| Dove l'ha perso?
    zaffiraCu s| ...Non saprei. Io la sera non esco mai.`) : turns('cuZaf', `zaffiraCu n| Una cuoca. Che cosa pittoresca. Io vengo da una famiglia di *città*, sa. A tavola avevamo undici posate.
    tessaCu n| E che cosa ci mangiava?
    zaffiraCu n| Cose... con undici posate.`, `zaffiraCu n| Castagne? Per carità. Roba da poveri. Io non le riconoscerei nemmeno.\n| Ha un po' di buccia marrone sotto un'unghia. Una sola. Le altre sono perfette.`),
  learcoCu: () => G() === 4 ? turns('cuLea4', `learcoCu n| Ho dormito tre ore. Di fila. Ho sognato l'acqua. Non era nemmeno blu, era grigia. Bellissima.`) : G() > 2 ? turns('cuLea3', `learcoCu n| Ho gesso dappertutto. Anche stamattina sul cuscino. Che poi, dormire... guardo la finestra.
    tessaCu n| Quale?
    learcoCu n| Quella a ovest. Perché?`) : turns('cuLea', `learcoCu n| Learco, il maestro. Sono qui solo per l'inverno.
    tessaCu n| Da quando?
    learcoCu n| ...Diciannove anni.`, `learcoCu n| Il mare non l'ho mai visto. Lo insegno molto bene. Ho le lavagne piene.
    | Compra acciughe da Fosca, una volta al mese. Non le mangia. Apre il barattolo e lo annusa.`),
  adeleCu: () => G() === 4 ? turns('cuAde4', `adeleCu n| Mi fa male il collo, stamattina. Come se mi fossi allungata tutta la notte verso qualcosa.`) : G() === 3 ? async C => { if (F('adeleSi')) return D(C, `adeleCu n| Le mele se le prenda. Ma dica a *quello* che gliele do io.`); set('adeleSi'); C.save(); await D(C, `tessaCu n| Mi servirebbero due mele cotogne.
    adeleCu a| Mie! Per me va bene, purché non sia un favore a *lui*. Quindici anni di matrimonio, quattro di staccionata.
    tessaCu n| Litigate molto?
    adeleCu n| No. Magari. Non ci diciamo niente.
    | Sulla sua porta ci sono due galline, con un nastro di paglia al collo. Le sta accarezzando.`); } : turns('cuAde', `adeleCu n| Di là c'è mio marito. Di qua ci sono io. In mezzo c'è l'albero, e l'albero è mio.`, `adeleCu t| La marmellata di cotogne la facevamo insieme. Io tagliavo, lui girava. Adesso marciscono. Lui non chiede. Io nemmeno.`),
  egidioCu: () => G() === 4 ? turns('cuEgi4', `egidioCu n| Ho tolto un'asse dalla staccionata. Una sola. Si era rotta. ...L'ho rotta io.`) : G() === 3 ? async C => { if (F('egidioSi')) return D(C, `egidioCu n| Le prenda, le mele. Tanto per una persona sola è inutile.`); set('egidioSi'); C.save(); await D(C, `tessaCu n| Mi servirebbero due mele cotogne.
    egidioCu a| Sono mie! ...Cioè, sì. Le prenda. Lei che cosa ha detto?
    tessaCu n| Chi?
    egidioCu n| Nessuno. *Lei*. Quella di là.
    tessaCu n| Ha detto di sì.
    egidioCu t| Ah. E ha detto altro?`); } : turns('cuEgi', `egidioCu n| Di là c'è mia moglie. L'albero è mio. L'ho piantato io. Cioè, lei teneva il palo.`, `egidioCu n| Pungo, dicono. Io non pungo. Sono gli altri che si avvicinano dalla parte sbagliata.`),
  foscaCu: () => async C => {
    if (G() > 1 && !ho('acciuga')) { if (S.gold < 2) return D(C, `foscaCu n| Acciughe, due corone. Quando le ha, torni.`); const r = await C.choose('Fosca ha un barattolo di acciughe. Due corone.', ['Compra', 'No, grazie']); if (r) return D(C, `foscaCu n| Come vuole. Il maestro me le chiede sempre, e poi non le mangia. Gente strana.`); S.gold -= 2; await D(C, `foscaCu n| Il maestro ne prende un barattolo al mese. Per *annusarlo*. Io non chiedo. Quassù non si chiede.`); return prendi(C, 'acciuga'); }
    return turns('cuFos' + (G() > 3 ? 4 : 1), ...(G() > 3 ? [`foscaCu n| La mia offerta resta. Centottanta. ...E se mai restasse aperta, a mezzogiorno, io un tavolo lo prenderei. Per controllare.`] : [`foscaCu n| Io di notte dormo benissimo. Otto ore, porta chiusa, coscienza a posto. Che cosa sono, quelle facce?`, `foscaCu n| Una trattoria che apre a mezzanotte ruba i clienti a una locanda che chiude alle nove. È matematica.`]))(C);
  },
  corradoCu: () => turns('cuCor', `corradoCu t| Undici anni di trappole. Ne ho messa una anche davanti a casa mia. Ci sono caduto due volte. Pensavo: furba, la bestia.`),
  tappoCu: () => turns('cuTap', `tappoCu n| Fra poco è chiaro. Io a quell'ora ho un impegno.\ntessaCu n| Che impegno?\ntappoCu n| Basso. Con la coda.`),
  olgaCu: () => turns('cuOlg', `olgaCu n| Il dono lo aveva anche mia madre. In paese dicevano: che brava, capisce tutto. Nessuno ha mai detto: che sola.`, `olgaCu n| Se scrivi un nome sbagliato, nel registro, non succede niente. Solo che quello resta un orso.`),
};
export const COSE27 = {
  manichinoCu: `| Un manichino con un vestito blu elegantissimo. Nella tasca c'è un cucchiaio di legno, di quelli delle Baite, con il manico rosicchiato.`,
  mappaCu: `| Una carta del mare, su un cavalletto. Una rotta tratteggiata in rosso parte da un porto e si ferma a metà. Accanto, a gesso: «continua dopo le vacanze».`,
  orticaCu: `| La legna è accatastata bene. Sotto c'è una tana, con dentro un tovagliolo piegato in quattro.`,
};
export const ciotola = C => D(C, F('veritaCu') ? `| La ciotola è vuota e lavata. Accanto c'è una forchetta. Ha dei piccoli segni di denti.` : G() > 1 ? `| La ciotola degli avanzi, ribaltata. Un tasso ti guarda da dietro il barile. Ha una zampa fasciata, e la fasciatura è fatta *bene*.\ntessaCu n| Chi te l'ha messa?\n| Il tasso guarda da un'altra parte, come uno che ha promesso di non dirlo.` : `| Una ciotola sbeccata, accanto alla porta. Dentro ci sono avanzi disposti con cura: qui il dolce, qui il salato.`);
export const croste = async C => { if (ho('crosta')) return D(C, `| La cesta è vuota. Qualcuno ha leccato il fondo.`); await D(C, `| Croste di pane bruciate, nere come il carbone. Per essere roba da buttare, sono tenute molto bene: c'è sopra un tovagliolo.\n| Una ha un morso. Piccolo, di nascosto, dal lato che non si vede.`); prendi(C, 'crosta'); };

CHATS.push(
  { id: 'cuBosco', storia: 'coperto', t: 'Terza classe', who: ['tessaCu', 'corradoCu'], bond: 'spiedoCu', if: () => S.party.includes('corradoCu') && G() < 4, txt: `corradoCu n| Ma come fai? A sapere che cosa vogliono.
tessaCu n| Guardano le cose. Tutti guardano quello che vogliono. Un secondo, poi si vergognano.
corradoCu n| E io che cosa guardo?
tessaCu n| Il piatto degli altri. Per vedere se basta.
@wait 400
corradoCu n| ...Raccogliamo le castagne, va'.` },
  { id: 'cuTappo', storia: 'coperto', t: 'Il galateo', who: ['tessaCu', 'tappoCu'], bond: 'comandaCu', if: () => F('vegliaCu'), txt: `tessaCu n| Tappo, chi ti ha insegnato a servire?
tappoCu n| Ho guardato dal cortile. Per anni. Si serve da sinistra e si toglie da destra.
tessaCu n| E la forchetta?
tappoCu n| La forchetta è difficile. Con i pollici viene meglio.
tessaCu s| In che senso, *con* i pollici?
tappoCu n| Niente. Bel tempo.\ntessaCu n| È notte.` },
  { id: 'cuPorta', storia: 'coperto', t: 'La porta', who: ['corradoCu', 'tappoCu'], bond: 'tavolataCu', if: () => F('vegliaCu'), txt: `corradoCu t| Quindi eri tu, a spingere la porta. Ogni notte.
tappoCu n| Pesavi.
corradoCu t| Ti ho fatto male? La mano...
tappoCu n| Quella è una padella. Corri a piangere da un'altra parte.
corradoCu f| ...Grazie, Tappo.
tappoCu n| Domani mi porti le castagne. *Sbucciate*.` },
);
