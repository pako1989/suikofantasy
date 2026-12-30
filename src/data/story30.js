// Due fratelli, due bandiere: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Si guidano i due fratelli a turno (il gruppo che non si guida resta in S.flags.altri) e quello che fa uno cambia la parte dell'altro.
// Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene30.js.
import { S } from '../state.js';
import { D, F, set, turns } from './story.js';
import { CHATS } from './chats.js';
import { FIGHTS } from './chars.js';
import { chiudi, storia } from './storie.js';

export const PALCHI30 = {};
const palco = (C, id) => PALCHI30[id](C);
export const NOMI30 = { martinoFb: 'Martino', nelloFb: 'Nello', inesFb: 'Ines', lauroFb: 'Dottor Lauro', zelindaFb: 'Zelinda', brascoFb: 'Brasco', sibillaFb: 'Sibilla', redaFb: 'Colonnella Reda', delmaFb: 'Delma', tullioFb: 'Tullio', pulceFb: 'Pulce', ansaldoFb: 'Ansaldo', nellinoFb: 'Nello', martinGFb: 'Martino', regioFb: 'Soldato Fiore', vallivoFb: 'Vasco' };

// ---------------------------------------------------------------- Le scelte
// campana (Martino): 0 fusa, 1 lasciata al suo posto, 2 messa al sicuro. lauro (Nello): 1 liberato, 0 trattenuto. rapporto (Martino): 1 mandato al fratello.
// verita (Martino): 1 detta. polvere (Nello): 1 tolta. opere: i lavori scelti da Nello, che poi Martino si trova davanti
export const scelta = k => S.flags['s_' + k], opere = () => S.flags.opereFb || [], quante = () => scelta('lauro') === 0 ? 3 : 2;
export const OPERE = {
  barricata: { n: 'La barricata', d: 'Macine e carri rovesciati in mezzo al passo. Chi attacca deve girarci intorno.', l: 'Costruisci la barricata' },
  arcieri: { n: 'Gli arcieri sulla collina', d: 'Due persone in alto, che non si muovono. Da lassù si tira più forte.', l: 'Manda due arcieri quassù' },
  falso: { n: 'Il falso campo', d: 'Fuochi accesi dove non c\'è nessuno. Chi attacca si divide.', l: 'Accendi i fuochi finti' },
  guado: { n: 'Il guado scavato', d: 'Il letto del torrente più profondo. Nell\'acqua si cammina a metà.', l: 'Fai scavare il guado' },
};
// Il campo che Martino deve prendere nasce dalle opere di Nello
export const preparaMacina = () => {
  const o = k => opere().includes(k), f = FIGHTS.macinaFb, V = 'vallivoFb', foes = [['mugnaioFb', 11, 2, { boss: 1 }], [V, 8, 4], [V, 9, 1]]; f.campo = { w: 14, muri: [], alto: [[8, 0], [9, 0], [8, 1], [9, 1], [12, 4], [12, 5], [13, 4], [13, 5]] };
  if (o('barricata')) f.campo.muri = [[5, 1], [5, 2], [5, 3], [5, 4]]; if (o('arcieri')) foes.push(['arciereFb', 8, 0, { fisso: 1 }], ['arciereFb', 12, 5, { fisso: 1 }]); else foes.push([V, 12, 5]);
  if (o('falso')) f.campo.pos = [[2, 0], [1, 5], [0, 4], [0, 1]]; else delete f.campo.pos;
  if (o('guado')) f.marea = { alt: Array(6).fill('99900999999999'), ciclo: [1, 1], ogni: 99 }; else delete f.marea; f.foes = foes;
};
export const finale = () => { const v = scelta('verita') === 1, d = scelta('rapporto') === 1, e = scelta('polvere') === 1; return v && d && e ? 2 : !v && !(d && e) ? 0 : 1; };

// ---------------------------------------------------------------- Prologo
export async function prologo(C) {
  await palco(C, 'corda'); C.music('triste'); await C.fade(0, 1200); await C.wait(400);
  await D(C, `| La notte della piena il fiume Velo salì di sei metri in quattro ore.
    | Al traghetto di Guado c'erano un traghettatore, i suoi due figli e la corda che teneva la barca.
    @sfx quake ; shake .6
    ansaldoFb d| Martino! Lega il capo al palo! Nello, sta' dietro tuo fratello!
    nellinoFb s| Papà, lascia stare la barca!
    ansaldoFb n| Dall'altra parte c'è gente sui tetti. Un traghettatore non ha sponde.
    | Lo diceva sempre. Lo diceva anche quando c'era il sole.
    @sfx wind
    martinGFb a| Tira! Nello, *tira!*
    nellinoFb a| Sto tirando!`);
  await C.fade(1, 300); C.sfx('crollo'); await C.wait(1300); await palco(C, 'cordaVuota'); await C.fade(0, 900);
  await D(C, `| Poi, di colpo, la corda era leggera. All'altro capo non c'era più nessuno.
    @wait 700
    nellinoFb t| ...
    nellinoFb a| L'hai lasciata.
    martinGFb s| Nello...
    nellinoFb a| Eri tu davanti. L'hai lasciata *tu*.
    @wait 600
    | Martino guarda le mani di suo fratello. Poi guarda le proprie. Ci mette molto tempo.
    martinGFb c| Sì.`);
  await C.fade(1, 1400); await C.card('Due fratelli, due bandiere', 'Otto anni dopo', 3400);
}

// ---------------------------------------------------------------- 1. Martino
export async function ordine(C) {
  await palco(C, 'ordine'); C.music('forte'); await C.card('Martino', 'Capitolo primo. La sponda dei registri', 3000); await C.fade(0, 900);
  await D(C, `| Martino è capitano del Regno di Arvenna. Il Regno ha chiuso il Velo con una diga alta quaranta metri: sei anni di lavoro e un'imposta sul sale.
    redaFb n| Capitano Barcaro. Quanti nomi ci sono in quel registro?
    martinoFb n| Duecentododici, colonnella. I morti della piena. Li ho scritti io.
    redaFb n| Il centoquarantesimo?
    martinoFb n| ...Livia Reda. Anni nove.
    redaFb n| Bene. Così sappiamo tutti e due perché siamo qui.
    @wait 300
    redaFb n| La diga è finita. Fra cinque giorni si chiudono le paratoie, e da quel momento il Velo non ucciderà più nessuno. A valle ci sono undicimila persone che non lo sanno ancora.
    inesFb n| E a monte c'è Guado.
    redaFb n| A monte, dietro la diga, ci sarà un lago. Guado resterà sul fondo.
    martinoFb n| Ci abitano sessanta persone.
    redaFb n| Lei ci è nato. Per questo mando lei: magari ad ascoltarla ci mettono meno. Entro domani voglio case vuote e tutto il metallo sul carro. L'ultima paratoia ha bisogno di bronzo.
    martinoFb n| L'unico bronzo che c'è a Guado è una campana.
    redaFb n| Allora sa già dov'è. E attento ai Vallivi: stanno sull'altra riva, non riconoscono il re, e la diga non la vogliono.`);
  C.obj('Raggiungi Guado, a est del campo');
}
const v = (k, ...L) => turns('fb' + k, ...L);
export const VOCI30 = {
  reda: () => v('reda', `redaFb n| Le case si ricostruiscono, capitano. Ci ho pensato molto. È l'unica cosa che si ricostruisce.`, `redaFb n| Non mi serve che mi vogliano bene. Mi serve che siano all'asciutto.`),
  fiore: () => v('fiore', `regioFb n| È vero che i Vallivi non scrivono niente?\nmartinoFb n| Dicono che un nome scritto è del re.\nregioFb n| E come fanno la lista della spesa?`, `regioFb n| Io ho paura dei tuoni. Non lo dica alla colonnella.`, `regioFb n| Mia madre abita a Foce Bassa. Proprio sul fiume. Ha già comprato i gerani, per quando ci sarà la diga.`),
  delma: () => v('delma', `delmaFb n| Un forno non si sposta, Martino. Si può farne un altro. Ma il pane viene diverso, e la gente se ne accorge.\nmartinoFb n| La colonnella paga le case.\ndelmaFb n| E chi paga che da quella finestra vedevo mia sorella?`, `delmaFb n| Tuo fratello è passato la settimana scorsa. Ha preso sei pagnotte e ne ha pagate otto. Uguale a tuo padre: i conti, mai.`),
  tullio: () => v('tullio', `tullioFb n| Io da qui non mi muovo. Ho ottantun anni. L'acqua ci mette dieci giorni ad arrivare alla mia porta: è più veloce di me, ma non di molto.`, `tullioFb n| La campana la suonava tuo padre. Un tocco: arrivo. Due tocchi: aspettatemi. Tre tocchi non li ha mai suonati.\nmartinoFb n| Tre che cosa voleva dire?\ntullioFb n| *Scappate.*`),
  pulce: () => v('pulce', `pulceFb n| Se ci fanno il lago, i pesci entrano in casa mia?\nmartinoFb n| ...Sì.\npulceFb f| E posso lasciargli il letto?`, `pulceFb n| Ho messo un biglietto sul letto. C'è scritto: «per i pesci».`),
  zelinda: () => v('zelinda', `zelindaFb n| Quarant'anni di contrabbando, e adesso presiedo un'assemblea. Era più onesto prima: almeno si sapeva chi rubava che cosa.`, `zelindaFb n| Noi votiamo tutto. Ieri abbiamo votato se votare. È passata per due voti.`),
  brasco: () => v('brasco', `brascoFb n| Da quando hanno messo la prima pietra, il torrente è secco. Undici mesi. Un mulino fermo fa un rumore, sai? Lo sento solo io.`, `brascoFb n| Io non ce l'ho con loro. Ce l'ho col silenzio.`),
  sibilla: () => v('sibilla', `sibillaFb n| Sono la Contanomi. La sera li canto tutti e duecentotredici. Se ne salto uno, ricomincio.\nnelloFb n| Ti è mai successo?\nsibillaFb n| Una volta. Era quasi mattina.`, `sibillaFb n| Voi dite che scrivere serve a ricordare. A noi sembra il contrario: quando una cosa è scritta, si smette di ripeterla.`),
  vasco: () => v('vasco', `vallivoFb n| Prima facevo il pastore. Adesso faccio la guardia. È uguale, ma le pecore erano più puntuali.`, `vallivoFb n| Dicono che di là ci sia un capitano che conosce tutti i sentieri. Dev'essere uno di qui.\nnelloFb c| ...Dev'essere.`),
};
export async function picchetti(C) {
  await palco(C, 'picchetti'); C.music('bosco'); await C.fade(0, 600);
  await D(C, `inesFb n| Ultimo picchetto. Da qui in giù, fra un mese, ci vorrà la barca.
    martinoFb n| Un metro più a destra.
    inesFb g| Il capitano misura anche il suo dispiacere, avete notato? Al centimetro.
    lauroFb n| Lo lasci stare, Ines. Ognuno ha il suo modo. Io, per esempio, brontolo.
    @wait 300
    @sfx quake ; shake .5
    lauroFb s| È normale che l'acqua giri in tondo?
    martinoFb d| No. Il fiume, da quando lo stringiamo, fa cose nuove.
    inesFb n| Belle?
    martinoFb d| Indietro!`);
  await C.battle('gorghiFb', { story: 1 });
  await D(C, `inesFb n| Erano *fatti d'acqua*. Con la faccia.
    lauroFb n| Mia nonna diceva che un fiume legato si arrabbia. Mia nonna diceva anche che il pesce fa diventare intelligenti.
    martinoFb n| Lo scrivo nel rapporto.
    inesFb n| Che cosa? «Il fiume ci odia»?
    martinoFb n| «Comportamento anomalo della corrente.» È la stessa cosa, ma si può archiviare.`);
  C.obj('Entra a Guado e parla con la gente, poi vai alla campana');
}
export async function campana(C) {
  await palco(C, 'campana'); C.music('legame'); await C.fade(0, 600);
  await D(C, `| La campana del traghetto è appesa dove l'aveva appesa suo padre. Sul bordo c'è una tacca: Nello, a cinque anni, con un martello.
    tullioFb n| Sei venuto a prenderla.
    martinoFb n| Sono venuto a dirvi che avete un giorno.
    delmaFb a| *Un giorno!* Per una vita ci danno un giorno!
    martinoFb n| Ho chiesto un mese. Ho chiesto due settimane. Ho il carteggio, se volete.
    delmaFb n| Che cosa ce ne facciamo del carteggio, Martino? Ci accendiamo il forno?
    @arriva nelloFb 27.6 15 left ; walk nelloFb 22.6 16.4 80
    nelloFb n| Lascialo stare, Delma. È bravo a contare quello che manca.
    @wait 500
    martinoFb s| ...Nello.
    nelloFb n| Capitano.
    martinoFb n| Sei cresciuto.
    nelloFb a| Succede, in otto anni. Se uno resta, lo vede.
    inesFb s| Aspettate. *Fratelli?* Il capo delle guide dei Vallivi e il mio capitano sono... E nessuno me l'aveva detto?
    martinoFb n| È nel mio fascicolo.
    inesFb n| Chi legge i fascicoli!
    nelloFb n| Toccala, quella campana. Avanti. Hai già lasciato andare il resto.`);
  const r = await C.choose('Sul registro c\'è una riga vuota: «Guado, bronzo, una campana».', ['«Un ordine è un ordine. Caricatela sul carro.»', '«La campana resta appesa finché c\'è qualcuno che può sentirla.»', '«La smonto io. E la segno a nome mio, non del Regno.»']); S.flags.s_campana = r;
  await D(C, r === 0 ? `| Ci vogliono quattro uomini. Quando la calano, la campana fa un rumore basso, come qualcuno che si sveglia.
      nelloFb c| ...
      nelloFb n| Grazie. Per un momento avevo avuto un dubbio.
      martinoFb t| Con quel bronzo si chiude la paratoia, Nello. Salva undicimila persone.
      nelloFb n| Papà ne voleva salvare sei. Ma andava a prenderle.`
    : r === 1 ? `inesFb n| La colonnella chiederà.
      martinoFb n| Le dirò che pesava meno del previsto.
      tullioFb f| Ha detto una bugia! Il figlio di Ansaldo ha detto una bugia! Delma, porta il vino!
      nelloFb n| ...
      | Nello guarda la campana, poi la tacca sul bordo. Sembra sul punto di dire una cosa. Ne dice un'altra.
      nelloFb n| Domani, comunque, noi saremo sul passo. Non venirci.`
    : `| La smonta da solo, con le sue mani. Ci mette un'ora. La avvolge nella giacca dell'uniforme.
      inesFb n| E quando ci chiedono il bronzo?
      martinoFb n| Fonderanno i miei bottoni. Le medaglie. Trovano loro.
      nelloFb n| Che te ne fai?
      martinoFb n| La tengo finché non c'è di nuovo un posto dove appenderla.
      nelloFb c| Un posto ce l'aveva.`);
  await D(C, `@wait 300
    nelloFb n| Di là dal passo ci sono trecento persone che non sanno scrivere il proprio nome, e che lo cantano. Dillo alla tua colonnella. Se vuole il fiume, deve passare da noi.
    @walk nelloFb 30 15 90
    lauroFb n| Che cosa è successo, fra voi due?
    martinoFb n| Una corda. All'altro capo c'era nostro padre.
    lauroFb n| Fa ancora male?
    martinoFb n| Solo quando piove.
    | Sulla cima delle montagne, a nord, si vede la prima nuvola.`);
  await C.fade(1, 1200);
}

// ---------------------------------------------------------------- 2. Nello
export async function assemblea(C) {
  await palco(C, 'assemblea'); C.music('mietitore'); await C.card('Nello', 'Capitolo secondo. La sponda delle voci', 3000); await C.fade(0, 900);
  await D(C, `| Passo della Macina, la sera stessa. Nello guida la gente dei Vallivi sui sentieri. La loro assemblea dura da nove ore.
    zelindaFb n| Allora: siamo d'accordo sul non essere d'accordo. Brasco?
    brascoFb n| La diga ci ha tolto il torrente. Senza torrente non c'è farina. Senza farina non c'è inverno. Io non so parlare più di così.
    vallivoFb a| Buttiamola giù!
    zelindaFb n| Con che cosa, Vasco? Con le pecore?
    sibillaFb n| Prima si cantano i nomi. Poi si decide. È sempre stato così.
    | Sibilla ha ventiquattro anni e una voce da cento. Canta i morti della piena, uno dopo l'altro, senza un foglio. Ci mette quasi un'ora. Nessuno si alza.
    sibillaFb c| «...*Ansaldo, che teneva il fiume per la corda. Livia, che aveva nove anni. Il figlio di Ansaldo...*»
    nelloFb c| ...
    brascoFb n| Tu a quel punto guardi sempre per terra.
    nelloFb n| Mi si slaccia una scarpa.
    | È una strofa che ha dettato lui, otto anni fa. Da allora ha avuto una scarpa slacciata tutte le sere.
    @wait 300
    @sfx passo
    vallivoFb a| Zelinda! Abbiamo preso una spia! Era giù al torrente, con una borsa!
    @arriva lauroFb 27 20 left ; walk lauroFb 22.4 17.6 55
    lauroFb n| Sono un medico, giovanotto. La borsa è la parte che lo fa capire.
    zelindaFb n| Un medico del re che viene quassù da solo?
    lauroFb n| Ieri uno dei vostri è caduto dalla scarpata. Ha una gamba rotta in due punti. L'ho visto col cannocchiale. *Zoppicava male.* Non ci ho dormito.
    sibillaFb n| È il figlio di mia sorella. Gliel'ha già steccata, Zelinda. L'ho vista: è fatta bene.
    zelindaFb n| Nello, le guide sono tue. Il prigioniero pure. Decidi tu.`);
  const r = await C.choose('Il dottore aspetta seduto sulla sua borsa, come alla stazione di posta.', ['«Uno che sale fin qui per una gamba non è un prigioniero. Vada, dottore.»', '«Resta con noi. Finché ce l\'abbiamo, ci penseranno due volte.»']); S.flags.s_lauro = r === 0 ? 1 : 0; S.flags.opereFb = [];
  await D(C, r === 0 ? `lauroFb n| Posso prima finire il giro? Quella signora ha una tosse che non mi piace.
      zelindaFb n| La mia tosse ha trent'anni.
      lauroFb n| Appunto.
      brascoFb n| Se torna indietro, dirà quanti siamo.
      nelloFb n| Lo so. Avremo meno tempo.
      lauroFb n| Dirò che siete malnutriti e testardi. Il resto non è di competenza medica.
      @wait 300
      lauroFb n| Lei ha le mani di suo fratello, sa? Anche lui le tiene chiuse quando pensa.`
    : `lauroFb n| Mi sembra ragionevole. Sbagliato, ma ragionevole. Posso avere una coperta?
      sibillaFb n| Nello. Ha salvato il ragazzo.
      nelloFb n| E noi gli diamo da mangiare. Ma finché è qui, loro aspettano. È il tempo per un lavoro in più.
      lauroFb n| Lei ha le mani di suo fratello, sa? Anche lui le tiene chiuse quando pensa.
      nelloFb a| Non mi interessa come tiene le mani mio fratello.`);
  await D(C, `zelindaFb n| Domani saranno al passo. Che cosa facciamo?
    nelloFb n| Quello che sappiamo fare. Conosciamo ogni sasso.
    zelindaFb n| Abbiamo braccia per ${r === 0 ? 'due lavori' : 'tre lavori'}, non di più.`);
  C.obj(`Scegli ${r === 0 ? 'due lavori' : 'tre lavori'} per difendere il passo`);
}
export const opera = k => async C => {
  if (opere().includes(k)) return D(C, `nelloFb n| ${OPERE[k].n}: fatto.`); if (opere().length >= quante()) return D(C, `nelloFb n| Non ci sono più braccia. Andiamo da Zelinda.`);
  if (await C.choose(`${OPERE[k].n}. ${OPERE[k].d}`, ['Sì, questo serve', 'Ci penso'])) return; S.flags.opereFb = [...opere(), k]; C.sfx('knock');
  await D(C, { barricata: `brascoFb n| Le mie macine. Undici mesi che non girano. Almeno stanno ferme per un motivo.\nnelloFb n| Le rimettiamo a posto, dopo.\nbrascoFb n| Dopo.`, arcieri: `vallivoFb n| Quassù ci venivo con le pecore. Si vede tutto, anche il campo loro. Hanno steso il bucato.\nnelloFb n| Di che colore?\nvallivoFb n| Come il nostro, più o meno.`, falso: `sibillaFb n| Un campo vuoto, con i fuochi accesi. È una storia, praticamente.\nnelloFb n| Basta che ci credano una volta.\nsibillaFb n| Le storie funzionano così.`, guado: `brascoFb n| Scavare il letto di un fiume che non c'è. Mio padre riderebbe.\nnelloFb n| Quando rompiamo il fosso, l'acqua torna. Poca. Ma basta a bagnarsi le ginocchia.` }[k]);
  C.obj(opere().length >= quante() ? 'Parla con Zelinda: il passo è pronto' : `Scegli ancora ${quante() - opere().length === 1 ? 'un lavoro' : 'due lavori'} per difendere il passo`);
};
export async function agguato(C) {
  await palco(C, 'agguato'); C.music('lama'); await C.fade(0, 700);
  await D(C, `zelindaFb n| Il messo della colonnella passa di qui a mezzogiorno. Nella borsa ha gli ordini. Tuo fratello li aspetta.
    nelloFb n| Non facciamogli male. Ci serve la borsa.
    brascoFb n| E se non ce la vuole dare?
    nelloFb n| Allora gliela chiedi tu. Tu chiedi sempre gentilmente.
    @sfx passo
    sibillaFb n| Arrivano. Quattro, e uno corre più degli altri.`);
  const r = await C.battle('convoglioFb', { story: 1 });
  await D(C, `| Nella borsa ci sono due fogli. Nello legge piano, col dito sotto le righe. Glielo ha insegnato Martino, a sei anni, sul tavolo della cucina.
    nelloFb n| «La chiusura della diga è anticipata: fra *tre notti*, non più cinque. Guado sarà sgomberato con la forza.»
    zelindaFb a| Tre notti! Non ci sono i carri. Non ci sono nemmeno le strade!
    nelloFb n| Aspetta. Il secondo è una lettera. «Colonnella: chiedo per la nona volta un rinvio. Le case non sono il punto. Il punto è che ci sono persone dentro. Capitano M. Barcaro.»
    @wait 500
    sibillaFb n| La nona volta.
    nelloFb c| ...
    brascoFb n| Bella scrittura.
    nelloFb a| È sempre stato bravo a *scrivere*. Andiamo al passo.
    | Piega la lettera in quattro e la mette in tasca. Poi, dopo dieci passi, controlla che ci sia.`);
  await C.fade(1, 1000);
}

// ---------------------------------------------------------------- 3. Martino
export async function passo(C) {
  await palco(C, 'passo'); C.music('guerra'); await C.card('Martino', 'Capitolo terzo. Il Passo della Macina', 3000); await C.fade(0, 900); const L = scelta('lauro') === 1, n = opere();
  await D(C, `| L'alba al passo ha il colore della cenere. Martino attacca, Nello difende. Tutti e due conoscono ogni sasso.
    redaFb n| Tre bandiere, capitano. Prese quelle, il passo è nostro. Niente inseguimenti. Niente eroi.
    martinoFb n| Colonnella, le ho scritto nove volte.
    redaFb n| E io nove volte ho pensato che lei scrive molto bene.
    @wait 300`);
  await D(C, L ? `lauroFb n| Mi hanno lasciato andare. Mi hanno anche dato del formaggio. Capitano, suo fratello ha fatto *${n.length === 2 ? `due cose: ${OPERE[n[0]].n.toLowerCase()} e ${OPERE[n[1]].n.toLowerCase()}` : 'quello che poteva'}*. Glielo dico da medico: prevenire è meglio.`
    : `inesFb a| Hanno ancora il dottore?\n@arriva lauroFb 9 19 right ; walk lauroFb 13.4 18 55\nlauroFb n| Avevano. All'alba uno di loro ha aperto la porta e si è voltato dall'altra parte. Un mugnaio grande così. Mi ha detto: «Io non ho visto niente, e non vedo niente nemmeno adesso».\nmartinoFb n| Che cosa hanno preparato?\nlauroFb n| Tutto, direi. Hanno avuto tempo.`);
  await D(C, `${n.includes('barricata') ? 'inesFb n| Hanno buttato delle macine in mezzo alla strada. Macine *da mulino*.\n' : ''}${n.includes('falso') ? 'inesFb n| E ci sono fuochi a sinistra e fuochi a destra. Dove sono, davvero?\nmartinoFb n| Una volta giocavamo così. Lui accendeva due candele, e io dovevo indovinare in che stanza era. Dobbiamo dividerci.\n' : ''}${n.includes('guado') ? 'lauroFb n| Quel torrente era secco. Lo era anche ieri.\nmartinoFb n| Hanno rotto il fosso. Bravo.\n' : ''}${n.includes('arcieri') ? 'inesFb n| Due in alto. Non si muoveranno: sono pastori. Un pastore non lascia mai il posto.\n' : ''}martinoFb d| Le bandiere, e basta. Chi butta l'arma va lasciato passare.`);
  preparaMacina(); await C.battle('macinaFb', { story: 1 }); C.music('triste');
  await palco(C, 'dopoPasso'); await C.fade(0, 900);
  await D(C, `brascoFb c| Avete vinto. Posso sedermi?
    lauroFb n| Si sieda. Mi dia il braccio. L'altro.
    brascoFb n| Il capitano. Sei tu il fratello.
    martinoFb n| Dov'è lui?
    brascoFb n| Sta portando giù i feriti. Anche due dei vostri: erano più vicini a noi. Ha detto che al dottore non piace quando zoppicano.
    @wait 400
    | Martino apre il registro. È il suo lavoro: scrivere chi è caduto. Oggi ci sono sette righe.
    martinoFb n| Come si chiamavano i vostri?
    brascoFb n| Noi i nomi non li scriviamo.
    martinoFb n| Lo so. Dimmeli lo stesso. Non li scrivo. Li tengo a mente.
    brascoFb n| ...Quattro. Oreste della Fonte. Le due Marie, quella alta e quella bassa. E Tonio, che aveva diciannove anni e rideva come una porta.
    martinoFb c| Oreste della Fonte. Le due Marie. Tonio.
    inesFb t| Capitano. *Tonio* giocava a dadi con Fiore, il giovedì. Al confine. Lo sapevano tutti.`);
  await C.fade(1, 900); await palco(C, 'galleria'); C.music('cella'); await C.fade(0, 800);
  await D(C, `| Quella sera, dentro la diga.
    inesFb n| La galleria d'ispezione. Quaranta metri di pietra sopra la testa. Mi piace: è l'unico posto dove nessuno mi chiede se sono la figlia di qualcuno.
    martinoFb n| I vetrini li hai messi?
    inesFb n| Tre, a cavallo delle fughe. Se la pietra si muove di un capello, il vetro si spezza. Li ho messi per scrupolo. Tanto non si rompono mai.`);
  C.obj('Controlla i tre vetrini nella galleria');
}
export const vetrino = i => async C => {
  if (F('vet' + i)) return D(C, [`inesFb n| Intero. Il primo della classe.`, `inesFb n| Spezzato. Continuo a guardarlo sperando di sbagliarmi.`, `| L'acqua scende lungo la crepa. È tiepida.`][i]); set('vet' + i); const n = [0, 1, 2].filter(k => F('vet' + k)).length;
  await D(C, [`| Il vetrino è intero. Ines gli dà un colpetto con l'unghia, soddisfatta.\ninesFb n| Uno.`, `| Una riga sottile, da un angolo all'altro.\ninesFb s| No. No, no, no. L'ho messo storto. L'avrò messo storto.\nmartinoFb n| Tu non metti niente storto.\ninesFb t| Per una volta potrei.`, `| Il vetrino non c'è più. C'è la crepa, larga come una moneta. Dentro, l'acqua gira in tondo.\nmartinoFb n| ...\n| Dalla fessura viene un suono basso. Se uno volesse, potrebbe dire che sono voci.`][i]);
  if (n === 3) { C.obj('Decidi che cosa fare del rapporto'); await rapporto(C); }
};
async function rapporto(C) {
  await palco(C, 'rapporto'); C.music('consiglio'); await C.fade(0, 500);
  await D(C, `inesFb d| Se riempiamo il bacino, regge un mese. Forse due. Poi viene giù tutto insieme, e sotto c'è Foce Bassa.
    martinoFb n| Undicimila persone.
    inesFb n| Peggio della piena. Molto peggio. Avremmo costruito la piena più grande di tutte, *con le nostre mani*, e con un nastro da tagliare.
    @arriva redaFb 27 9.4 left ; walk redaFb 20.8 9.6 60
    redaFb n| Me lo dica in una riga.
    martinoFb n| La diga è crepata. Bisogna abbassarla di metà.
    redaFb c| ...
    redaFb n| A nord sta già piovendo. Se lascio aperta la diga, Foce Bassa va sotto *adesso*. Se la chiudo, forse fra due mesi. Lei che cosa sceglierebbe?
    martinoFb n| Di dirlo a tutti.
    redaFb a| A tutti chi? Ai Vallivi? Sa che cosa fa un ribelle, quando gli racconta che la diga ha un punto debole?
    @walk redaFb 28 9.4 80
    @wait 300
    inesFb n| Ha ragione anche lei. È questo che mi fa rabbia.
    | Il rapporto è lungo due pagine. In fondo c'è un disegno della crepa, con le misure.`);
  const r = await C.choose('A chi va il rapporto?', ['A Nello. «Sa leggere. Gliel\'ho insegnato io.»', 'Alla colonnella, con tutti i timbri. Che non possa dire di non averlo avuto.', 'Resta in tasca. Prima di dirlo devo essere sicuro.']); S.flags.s_rapporto = r === 0 ? 1 : r === 1 ? 2 : 0;
  await D(C, r === 0 ? `inesFb s| È tradimento. Lo sa, vero? Glielo dico per completezza.
      martinoFb n| Se la usano per farla saltare, sarà colpa mia.
      lauroFb n| E se la usano per salvarsi?
      martinoFb n| Allora sarà merito loro.
      lauroFb n| Me lo dia. Di là ho un paziente con la tosse. E poi ormai mi conoscono: mi danno il formaggio.`
    : r === 1 ? `| Sette timbri. Martino li mette uno per uno, dritti.
      inesFb n| E se lo chiude in un cassetto?
      martinoFb n| Allora ci sarà un cassetto con sopra il suo nome.
      inesFb n| Capitano, un cassetto non galleggia.`
    : `inesFb n| Sicuro di che cosa? Ci entra una *moneta*.
      martinoFb n| Se mi sbaglio, faccio perdere la testa a undicimila persone.
      inesFb t| E se non si sbaglia?
      | Martino non risponde. Chiude la mano sul foglio. Lo fa sempre, quando pensa.`);
  await D(C, `@sfx passo
    @arriva regioFb 27 9.6 left ; walk regioFb 20.4 9.6 95
    regioFb n| Capitano! Hanno mandato un segnale dal fiume. I Vallivi chiedono una tregua. Domani, a metà del Velo, sulla zattera del traghetto.
    martinoFb n| Chi viene per loro?
    regioFb n| Una vecchia, una ragazza che canta. E una guida.`);
  await C.fade(1, 1200);
}

// ---------------------------------------------------------------- 4. Nello
export async function vigilia(C) {
  await palco(C, 'vigilia'); C.music('sogno'); await C.card('Nello', 'Capitolo quarto. A metà del Velo', 3000); await C.fade(0, 900);
  await D(C, `| Guado, la sera prima della tregua. Nello è sceso con i suoi. Le case sono quasi vuote. Qualcuno ha spazzato i pavimenti prima di andarsene.
    zelindaFb n| La tregua l'ho chiesta io. Dopo il passo abbiamo da mangiare per quattro giorni e da combattere per mezzo.
    nelloFb n| E se è una trappola?
    zelindaFb n| Ho fatto la contrabbandiera, Nello. *Tutto* è una trappola. Si guarda solo se vale la pena.${scelta('rapporto') === 1 ? `
    @wait 300
    nelloFb n| Il dottore mi ha portato questo. È di mio fratello. Dice che la diga è crepata.
    brascoFb s| E te lo scrive?
    nelloFb n| Con le misure. E in fondo c'è scritto: «Se decidi di farla saltare, avvisa prima Foce Bassa. Abita lì la madre di un soldato. Ha i gerani».
    zelindaFb n| O è molto furbo o è molto onesto.
    nelloFb n| È Martino. Non è mai stato furbo.` : ''}
    brascoFb n| Il dottore, al passo, mi ha rimesso a posto il braccio. E il capitano si è imparato a memoria i nomi dei nostri quattro morti. Li ripeteva sottovoce.
    nelloFb n| Non è venuto qui per imparare nomi.
    sibillaFb n| Domani porto la mia lista. Loro la loro. Vediamo chi ne ha di più.
    brascoFb n| Bella gara.`);
  C.obj('Raggiungi la zattera del traghetto');
}
export async function zattera(C) {
  await palco(C, 'zattera'); C.music('consiglio'); await C.fade(0, 1000);
  await D(C, `| La zattera è quella di Ansaldo. In otto anni nessuno l'ha usata, e nessuno l'ha bruciata.
    redaFb n| Ho dieci minuti.
    zelindaFb n| Io ho sessant'anni. Sediamoci.
    sibillaFb n| Prima si dicono i nomi.
    redaFb n| Se è una cerimonia...
    sibillaFb n| È un conto. A lei piacciono i conti.
    @wait 300
    sibillaFb c| «*Ada del pozzo, che cantava stonata.*»
    | Ines apre il registro. Cerca con il dito.
    inesFb n| ...Ada Pozzi. Numero uno.
    sibillaFb c| «*Berto e il suo cane.*»
    inesFb n| Alberto Neri. Numero due. Il cane non c'è.
    sibillaFb n| Si chiamava Fumo.
    inesFb n| ...Un momento. Lo aggiungo.
    | Vanno avanti così. Una canta, una legge. Dopo un po' la zattera non ondeggia più.
    sibillaFb c| «*Livia, che aveva nove anni.*»
    inesFb t| Livia Reda. Numero centoquaranta.
    @wait 600
    redaFb s| Voi... la cantate?
    sibillaFb n| Tutte le sere. L'hanno trovata i nostri, a valle. Aveva un nastro giallo. Non sapevamo il cognome.
    redaFb c| ...Giallo. Sì.
    | La colonnella si volta verso l'acqua. I dieci minuti sono passati da un pezzo.
    @wait 400
    inesFb n| Duecentododici. Sono gli stessi. Sono *esattamente gli stessi*.
    sibillaFb n| Duecentotredici.
    inesFb n| No, l'ho ricontato: duecentododici.
    sibillaFb n| «*Il figlio di Ansaldo, Martino, che lasciò la corda e andò col fiume.*» Duecentotredici.
    @wait 800
    martinoFb s| ...
    martinoFb t| Hai detto a tutti che ero morto.
    nelloFb n| Ho detto quello che avevo visto.`);
  await palco(C, 'zatteraDue'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Gli altri si spostano a prua. È una zattera di sei metri. Fanno quello che possono.
    nelloFb n| Otto anni, Martino. Non una visita. Una lettera all'anno, con i soldi dentro.
    martinoFb n| Le leggevi?
    nelloFb n| Contavo i soldi.
    martinoFb g| ...Quanti erano?
    nelloFb a| *Non farmi ridere.* Non oggi.
    @wait 400
    nelloFb n| Te lo chiedo una volta sola. Eri il più forte. Eri davanti. Perché l'hai lasciata?`);
  const r = await C.choose('Nello aspetta. Tocca a Martino rispondere.', ['«Non l\'ho lasciata io.»', '«Ero stanco. Pioveva. Non ce l\'ho fatta.»', '«Chiedimi un\'altra cosa. Qualunque altra cosa.»']); S.flags.s_verita = r === 0 ? 1 : 0;
  if (r === 0) {
    await D(C, `nelloFb a| Me l'hai detto tu! Quella notte! Ti ho chiesto e mi hai detto *sì!*
      martinoFb n| Avevi quattordici anni.
      nelloFb n| Che c'entra?
      martinoFb t| Eri dietro di me. La corda passava dalle tue mani prima che dal palo. Io ero davanti, e tiravo. Poi, dietro, non c'era più niente che tenesse.
      nelloFb n| ...
      martinoFb t| Avevi le mani aperte. Le guardavi. Non capivi.
      nelloFb s| No.
      martinoFb n| Se te lo dicevo, ti perdevo. Se dicevo che ero stato io, mi perdevi tu. Mi è sembrato il conto giusto.`);
    return 'ricordo';
  }
  await D(C, r === 1 ? `| È una bugia molto ben fatta. Ci lavora da otto anni.
      nelloFb c| Stanco.
      martinoFb n| Sì.
      nelloFb n| Papà aveva tenuto il fiume per *quattro ore*, e tu eri stanco.
      martinoFb c| Sì.
      nelloFb a| Grazie. Adesso è più facile.`
    : `nelloFb a| Non c'è un'altra cosa! C'è solo questa! Ogni mattina, per otto anni, c'è stata *solo questa!*
      martinoFb t| Lo so.
      nelloFb n| Allora parla.
      martinoFb c| Non posso, Nello. Non per me.
      | Nello sente quel «non per me». Non sa dove metterlo. Lo lascia cadere nell'acqua.`);
}
// Il ricordo: si guida Nello a quattordici anni, e la corda la tiene chi gioca
export const RICORDO = [
  `nellinoFb d| La tengo! La tengo, Martino!\n| La corda è bagnata. È più grossa delle sue mani.`,
  `@sfx quake ; shake .7\nansaldoFb d| Ancora un poco! Ne ho presi tre! *Ancora un poco!*\nnellinoFb t| Mi brucia...\nmartinGFb a| Non guardare le mani! Guarda me!`,
  `@sfx crollo ; shake 1\n| Un tronco. Non l'ha visto nessuno. Arriva dal buio e prende la barca di fianco.\nansaldoFb n| Nello.\n| Non lo grida. Lo dice. Con la voce di quando lo svegliava la mattina.\nansaldoFb f| Va bene così.\n@wait 700\n| Le mani si aprono da sole. Nessuno le ha mai aperte. Si sono aperte, e basta.`,
];
export async function dopoRicordo(C) {
  await palco(C, 'zatteraDue'); C.music('triste'); await C.fade(0, 1200);
  await D(C, `nelloFb t| Ha detto «va bene così».
    martinoFb s| ...Che cosa?
    nelloFb t| Papà. L'ha detto a me. Me l'ero... non me lo ricordavo. Come ho fatto a non ricordarmelo?
    martinoFb c| Io non l'ho sentito. In otto anni non ho mai saputo che avesse detto qualcosa.
    @wait 600
    nelloFb a| Potevi dirmelo. *Potevi dirmelo!* Otto anni che ti odio per una cosa che ho fatto io!
    martinoFb n| Non l'hai fatta. Ti è successa.
    nelloFb a| Non tocca a te decidere che cosa so di me!
    martinoFb t| ...No. Hai ragione. Non toccava a me.
    | È la prima volta che si danno ragione da quando sono uomini.`);
}
export async function sparo(C) {
  const L = scelta('lauro') === 1; await palco(C, 'sparo'); C.music('guerra'); await C.fade(0, 700);
  await D(C, `| Sulla riva del Regno il soldato Fiore ha il fucile carico, le mani fredde e paura di una cosa sola.
    @flash
    @sfx tuono ; shake .8
    @wait 250
    @sfx shot
    @wait 500
    regioFb s| No. No, io non... *è stato il tuono!*
    zelindaFb s| ...Oh.
    | Zelinda si guarda la giacca. Poi si siede, con calma, come se avesse trovato finalmente una sedia comoda.
    nelloFb a| ZELINDA!
    redaFb a| Chi ha sparato? *Cessate il fuoco!* Cessate...
    | Ma dalla riva dei Vallivi hanno visto solo una donna cadere. E dalla riva del Regno vedono solo archi che si alzano.`);
  await D(C, L ? `lauroFb d| Fatemi passare. *Fatemi passare*, ho detto, ho settant'anni e so nuotare!
      | Il dottore era sulla riva dei Vallivi. Ci era tornato per una tosse. Arriva sulla zattera fradicio, con la borsa fra i denti.
      lauroFb n| È passata sotto la spalla. Signora, lei ha una fortuna sfacciata.
      zelindaFb n| È la tosse. Mi stavo piegando.
      lauroFb n| Vivrà. Portatela via. *Adesso.*`
    : `sibillaFb a| Un medico! Dov'è il medico?
      nelloFb s| ...
      | Il medico è dall'altra parte del fiume. Non è più tornato quassù. Nessuno, al suo posto, ci sarebbe tornato.
      zelindaFb n| Nello. L'assemblea... la chiudi tu. Mettila ai voti. Votano sempre, se glielo chiedi.
      nelloFb t| Zelinda, sta' zitta, risparmia il fiato.
      zelindaFb g| Per che cosa?
      @wait 900
      | Sibilla le chiude gli occhi. Poi, sottovoce, comincia una strofa che ieri non c'era.`); if (!L) set('zelindaVia');
  await D(C, `martinoFb a| Nello! Porta via i tuoi! Io fermo i miei!
    nelloFb a| Li hai fermati benissimo, finora!
    @wait 200
    redaFb d| Alla riva! Coprite la zattera! Non devono prendere il molo!
    brascoFb n| Vengono qui. Se prendono il molo, quelli di Guado non passano più.
    nelloFb d| Allora il molo non lo prendono.`);
  await C.battle('redaFb', { story: 1 }); C.music('triste'); await palco(C, 'dopoReda'); await C.fade(0, 900);
  await D(C, `redaFb n| ...Basta. Basta così. Ritirata.
    nelloFb a| Avevate chiesto fiducia!
    redaFb n| L'avevate chiesta voi. E io ve l'avevo data. È stato un ragazzo che ha paura dei tuoni.
    nelloFb n| E io che cosa dovrei cantare, stasera? «Uccisi da un tuono»?
    redaFb t| ${L ? 'La vecchia...?\n    nelloFb n| Viva. Grazie al *vostro* medico.\n    redaFb c| Bene. Bene.' : 'La vecchia...?\n    | Nello non risponde. La colonnella si toglie il cappello. Sotto la pioggia sembra molto più anziana.'}
    redaFb n| Mia figlia aveva un nastro giallo. Non lo sapeva più nessuno, a parte me. E invece lo sapevate in trecento.
    | Se ne va senza rimettersi il cappello.`);
  await C.fade(1, 900); await palco(C, 'polvere'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| Di notte, sotto la diga, dal lato dei Vallivi.
    brascoFb n| Ti devo far vedere una cosa. Non l'abbiamo messa ai voti.
    | Dodici barili, sotto l'ultima paratoia. La miccia è già tagliata.
    nelloFb s| Quanta è?
    brascoFb n| Abbastanza. Con il bacino mezzo pieno, viene giù tutto. Il torrente torna. Il mulino gira.
    nelloFb n| E a valle?
    brascoFb c| ...A valle ci pensavo stanotte. È per questo che te la faccio vedere.
    sibillaFb n| Quanti nomi, Brasco?
    brascoFb n| Eh?
    sibillaFb n| Se la accendi. Quanti nomi devo imparare?`);
  const r = await C.choose('La miccia è lunga due metri. Si potrebbe accenderla adesso, o fra un\'ora, o mai.', ['«Portatela via. Tutta. Non facciamo una piena per vendicarci di una piena.»', '«Lasciatela lì, con qualcuno di guardia. Se non resta altro.»']); S.flags.s_polvere = r === 0 ? 1 : 0;
  await D(C, r === 0 ? `| Dodici barili, uno alla volta, su per la scarpata. Brasco ne porta due per viaggio.
      brascoFb n| Sai che pesa meno, a portarla via?
      sibillaFb n| Non è vero.
      brascoFb n| No. Però mi sembrava.`
    : `sibillaFb n| Una cosa che non useresti mai non le metti la guardia.
      nelloFb n| E una cosa che forse ti serve non la butti.
      brascoFb n| Io non ci resto, qui sotto. Mettici un altro.
      | Ci resta Vasco. Ha una lanterna, e l'ordine di tenerla lontana.`);
  await D(C, `@sfx tuono ; flash
    @wait 300
    | Una goccia. Poi un'altra. A nord ha smesso di piovere piano.`);
  await C.fade(1, 1300);
}

// ---------------------------------------------------------------- 5. La notte della diga
export async function notte(C) {
  await palco(C, 'notte'); C.music('varco'); await C.card('Martino e Nello', 'Capitolo quinto. La notte della diga', 3200); await C.fade(0, 900); const r = scelta('rapporto'), c = scelta('campana');
  await D(C, `| Il Velo sale di un metro all'ora. La diga trattiene tutto quello che può, e un po' di quello che non può.
    inesFb a| La crepa è larga una spanna! Se non togliamo peso dalle due parti *insieme*, si apre come un libro!
    martinoFb d| Due paratoie. Una da questa riva, una dall'altra. Chi c'è di là?
    @sfx crollo ; shake 1
    | Il camminamento cede. Venti metri di pietra, nel mezzo, non ci sono più. Dall'altra parte, sotto la pioggia, c'è qualcuno con una lanterna.
    nelloFb n| ${r === 1 ? 'Ho letto il tuo rapporto! La scrittura è peggiorata!' : 'Che cosa sta succedendo alla vostra diga?'}
    martinoFb ${r === 1 ? 'g| Scrivevo al buio!' : 't| È crepata! Da tre giorni! Avrei dovuto dirtelo!'}
    nelloFb ${r === 1 ? 'd| La ruota l\'abbiamo già sbloccata. Dimmi quando!' : 'a| *Avresti dovuto dirmelo!* È la tua frase preferita, questa!'}${r === 2 ? `
    @arriva redaFb 3 9.6 right ; walk redaFb 6 10 80
    redaFb d| Capitano. Ho aperto il cassetto. Sette timbri. Ho portato quaranta uomini e tutte le corde che avevo.` : ''}`);
  await D(C, c === 1 ? `@sfx bell\n@wait 350\n@sfx bell\n@wait 350\n@sfx bell\n| Tre tocchi, da Guado. In quella campana c'è una tacca, e il suono viene un po' storto.\nmartinoFb s| È Tullio.\nnelloFb n| Tre tocchi. *Scappate.* Li ha suonati davvero.\n| Sulle due strade, dalle due parti, si accendono le lanterne. Tutta Guado sta salendo.`
    : c === 2 ? `@sfx bell\n@wait 350\n@sfx bell\n@wait 350\n@sfx bell\n| Tre tocchi, dal campo del Regno. Qualcuno ha appeso la campana a una gru.\npulceFb n| (da lontano) SI È ROTTO TUTTO! VENITE SU! HO TROVATO LA CORDA GIUSTA!\nnelloFb s| È la *nostra* campana?\nmartinoFb n| Ti avevo detto che l'avrei tenuta.`
      : `| Non suona niente. La campana di Guado è nella paratoia: un pezzo di bronzo come un altro.\nnelloFb a| Chi li avvisa, quelli di Guado?\nmartinoFb t| ...Fiore! Corri!\n| Fiore corre. Arriva quasi in tempo. Tullio aveva detto che da lì non si muoveva.`); if (c === 0) set('tullioVia');
  await D(C, `inesFb n| L'asta che dice quanti giri servono sta sempre sulla riva *opposta*. Chi l'ha progettata non pensava che si dovesse gridare.
    martinoFb d| Nello! Io leggo il tuo numero, tu leggi il mio!
    nelloFb d| E se leggi male?
    martinoFb n| Quando mai ho letto male?`);
  C.obj('Leggi l\'indice per Nello');
}
// Tre manovre: si legge su una riva e si gira sull'altra. All'ultima il numero non si vede più
export const GIRI = [3, 2, 1];
export const indice = async C => {
  const g = S.flags.giroFb || 0, m = S.eroe === 'martinoFb'; if (g === 0 && !m || g === 1 && m) return D(C, `${m ? 'martinoFb' : 'nelloFb'} n| L'ho già detto. Adesso tocca alla ruota.`);
  if (g === 2) { await D(C, `| L'asta è spezzata. Il numero è sott'acqua.\nmartinoFb a| Non si legge! Nello, *non si legge!*\nnelloFb n| Quanti ne servono, secondo te?\nmartinoFb n| Secondo me due!\n@wait 300\nnelloFb n| Ti ricordi che cosa diceva papà, quando il fiume era gonfio?\nmartinoFb n| ...\n| «Quando hai paura, un giro in meno di quello che ti sembra. La paura tira sempre troppo.»`); return 'cambia'; }
  await D(C, g === 0 ? `| L'asta segna tre tacche.\nmartinoFb d| TRE GIRI! NELLO, TRE!` : `| L'asta segna due tacche.\nnelloFb d| Due! Martino, due giri! *Due!*`); return 'cambia';
};
export const ruota = async C => {
  const g = S.flags.giroFb || 0, m = S.eroe === 'martinoFb'; if (!F('lettoFb') || (g === 1) !== m) return D(C, `${m ? 'martinoFb' : 'nelloFb'} n| Prima il numero. Alla cieca si fa peggio.`);
  const r = await C.choose(g === 2 ? 'L\'ultima manovra. Il numero non c\'è. C\'è solo quello che ti ricordi.' : 'La ruota è fredda e gira male. Quanti giri?', ['Un giro', 'Due giri', 'Tre giri']) + 1; C.sfx('door'); await C.wait(300); const ok = r === GIRI[g];
  if (ok) await D(C, [`@sfx quake\nnelloFb d| Fatto! Scende! Martino, sta scendendo!`, `@sfx quake\nmartinoFb d| Fatto! Reggi il tuo lato!\nnelloFb n| Reggo! Da sempre!`, `@sfx quake\nnelloFb n| Uno. Uno solo.\n| La ruota si ferma da sola, come se non aspettasse altro.\nmartinoFb f| Uno in meno!\nnelloFb f| Uno in meno!`][g]); else { set('sbagliFb', (S.flags.sbagliFb || 0) + 1); await D(C, `@sfx crollo ; shake 1\n| Qualcosa, là sotto, si strappa.\n${m ? 'nelloFb a| Avevo detto un altro numero!\nmartinoFb d| Lo so! Lo so! Correggo!' : g === 2 ? 'martinoFb a| Troppo! Era la paura!\nnelloFb d| Lo so! Torno indietro!' : 'martinoFb a| TRE! Avevo detto tre!\nnelloFb d| C\'è vento! Correggo!'}`); }
  S.flags.giroFb = g + 1; delete S.flags.lettoFb; return g === 2 ? 'fine' : 'resta';
};
export const obiettivoGiro = () => ['Leggi l\'indice per Nello', 'Leggi l\'indice per Martino', 'Leggi l\'indice per Nello'][S.flags.giroFb || 0];
export async function piena(C) {
  await palco(C, 'piena'); C.music('varco'); await C.fade(0, 700); const v = scelta('verita') === 1;
  await D(C, `| L'acqua scende. Per un momento, da una riva all'altra, si sente soltanto la pioggia.
    @wait 500
    @sfx quake ; shake 1
    lauroFb s| Perché adesso *sale* di nuovo?
    | Non sale. Si alza. Dal bacino viene su qualcosa di alto come un campanile, fatto di fiume, di tetti e di corde. Ha una voce sola, e dentro ce ne sono troppe.
    sibillaFb s| Sono loro. Sono... Nello, *conosco queste voci*.
    martinoFb n| La Piena.
    nelloFb d| È tornata a prendere il resto.
    martinoFb d| Ognuno dalla sua riva. Come sempre.
    nelloFb ${v ? 'd| Non come sempre.' : 'n| Come sempre.'}`);
  FIGHTS.pienaFb.lieve = S.flags.sbagliFb ? 1.15 : 1.12; // una manovra sbagliata la rende un poco più forte
  await C.battle('pienaFb', { story: 1 }); C.music('coro'); await palco(C, 'nomi'); await C.fade(0, 900);
  await D(C, `| La Piena non cade. Si ferma, e aspetta. Come chi ha dimenticato perché è venuto.
    sibillaFb n| Vogliono solo sentirsi chiamare. Dottore, il registro.
    lauroFb n| Senza occhiali leggo malissimo.
    sibillaFb n| Allora cominci. Io le vado dietro.
    lauroFb n| Ada Pozzi. Numero uno.
    sibillaFb c| «*Ada del pozzo, che cantava stonata.*»
    lauroFb n| Alberto Neri. Numero due. E Fumo, il cane.
    | Un nome, una strofa. Un nome, una strofa. A ogni nome un po' d'acqua torna a essere acqua.
    | Duecentododici sono tanti. Ma stanotte non ha fretta nessuno.
    @wait 600
    sibillaFb c| «*Ansaldo, che teneva il fiume per la corda.*»
    @wait 700
    @sfx crollo ; shake 1.2
    inesFb a| CAPITANO! Il camminamento!`);
  C.sfx('crollo'); await C.fade(1, 250); await C.wait(700); await palco(C, 'corda2'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Quando Nello arriva sul bordo, Martino è appeso. Sotto c'è il Velo. Fra loro due c'è una corda.
    martinoFb n| Nello.
    nelloFb a| Sta' zitto. Non dire niente. *Non dire quella cosa.*
    martinoFb n| Quale?
    nelloFb a| Quella che dicono tutti quando stanno per lasciarsi andare!`);
}

// ---------------------------------------------------------------- I tre finali
export async function finali(C) { const r = finale(); await [due, meta, traghetto][r](C); chiudi('fratelli', r); set('finita'); C.save(); await C.fade(1, 1600); await C.theEnd(storia('fratelli').fini[r]); }
async function due(C) {
  await D(C, `martinoFb n| La ruota è ancora aperta. Se nessuno la chiude, il peso torna tutto di qua. Sulla tua riva.
    nelloFb a| Vieni su!
    martinoFb n| Da qui ci arrivo, con un piede. Ma non con la corda addosso.
    nelloFb s| Che cosa fai? Martino, *che cosa fai?*
    martinoFb f| Un traghettatore non ha sponde.
    @wait 500
    | La corda, questa volta, la scioglie lui.
    @sfx crollo ; shake 1
    @wait 900
    nelloFb a| MARTINO!`);
  await C.fade(1, 1400); await palco(C, 'finDue'); C.music('triste'); await C.fade(0, 1400);
  await D(C, `| La diga ha tenuto da una parte sola. Quella dei Vallivi. Foce Bassa si è svegliata con i piedi bagnati, e viva.
    | Il Regno ha la sua riva. I Vallivi hanno la loro. In mezzo c'è un fiume che nessuno attraversa.
    @wait 400
    inesFb t| È suo. Voglio dire: era suo. Adesso è tuo. C'è una pagina con un segno.
    | Nello apre il registro. Legge piano, col dito sotto le righe.
    nelloFb n| «Numero centoquarantuno. Ansaldo Barcaro, traghettatore. Causa: la corda.» Sotto c'è una nota. È cancellata.
    inesFb n| Si legge in controluce.
    @wait 700
    nelloFb c| «*Non sono stato io. Erano le mani di Nello, aveva quattordici anni. Non scriverlo. Non dirlo mai.*»
    @wait 1200
    nelloFb t| ...
    inesFb t| Io non lo sapevo. Se l'avessi saputo...
    nelloFb t| «Non per me», mi diceva. «Non per me.»
    @wait 700
    | La sera Sibilla canta. Quando arriva in fondo si ferma e guarda Nello.
    sibillaFb n| Duecentotredici. La sua strofa c'è già. Vuoi cambiarla?
    @wait 600
    nelloFb n| Sì.
    nelloFb c| «*Il figlio di Ansaldo, Martino. Che la corda non l'ha lasciata mai.*»
    | Quella sera, per la prima volta, Nello non guarda per terra.`);
}
async function meta(C) {
  const v = scelta('verita') === 1, d = scelta('rapporto') === 1;
  await D(C, `martinoFb n| ${v ? 'Se ti stanchi...' : 'Non è colpa tua, se...'}
    nelloFb d| Non mi stanco. Ho avuto otto anni per riposarmi.
    | Tira. La corda è bagnata, ed è più grossa di come la ricordava. O forse sono le mani, che sono cresciute.
    @arriva inesFb 7 11.6 right ; arriva brascoFb 21 11.6 left ; wait 300
    brascoFb d| Fai posto.
    inesFb d| Anche a me!
    @wait 300
    | Dietro Brasco c'è Fiore. Dietro Fiore c'è Vasco. Non hanno la stessa giacca. La corda non se ne accorge.
    @sfx smash
    @wait 500
    martinoFb c| ...Sono su?
    nelloFb n| Sei su.
    ${v ? 'martinoFb n| Mi perdoni?\n    nelloFb n| No. Ma ti ho tirato su. Fattelo bastare.' : 'nelloFb n| Adesso me lo dici. Che cosa voleva dire, «non per me»?\n    martinoFb t| ...Le mani, Nello. Erano le tue.\n    | Glielo dice così, fradicio, sdraiato sulla pietra. Nello resta zitto a lungo.\n    nelloFb t| Dovevi dirmelo sulla zattera.'}`);
  await C.fade(1, 1200); await palco(C, 'finMeta'); C.music('legame'); await C.fade(0, 1400);
  await D(C, `| La primavera dopo, la diga è alta la metà. ${d ? 'L\'hanno abbassata in due: chi sapeva scrivere e chi sapeva dove picchiare.' : 'L\'hanno abbassata a turni, senza parlarsi molto.'}
    | Sopra il Velo c'è un ponte. Lo costruiscono da tutte e due le rive. Ogni riva a modo suo.
    inesFb n| Mancano tre metri.
    brascoFb n| Mancavano tre metri anche il mese scorso.
    inesFb n| È che loro mettono un'asse, e noi aspettiamo la loro. Poi noi ne mettiamo una, e loro aspettano la nostra.
    @wait 400
    martinoFb n| Buongiorno.
    nelloFb n| Buongiorno.
    @wait 500
    martinoFb n| Hai dormito?
    nelloFb n| Abbastanza. ${v ? 'Ho sognato papà. Era di buonumore.' : 'Tu scrivi ancora tutto?'}
    martinoFb n| ${v ? 'Che cosa diceva?\n    nelloFb n| Che le assi le stai mettendo storte.' : 'Quasi. Certe cose le dico, adesso. Mi vengono male.\n    nelloFb n| Si sente.'}
    | Nello prende un'asse. La posa. È larga una spanna.
    martinoFb n| Domani tocca a me.
    nelloFb n| Domani tocca a te.
    | A questo ritmo ci vorranno undici giorni. Nessuno dei due, per ora, li ha contati ad alta voce.${F('zelindaVia') ? '\n    | La sera, a metà del ponte, Sibilla canta. La strofa di Zelinda fa ridere tutti. L\'ha votata l\'assemblea.' : ''}`);
}
async function traghetto(C) {
  await D(C, `martinoFb n| Tienila con le gambe. Non con le mani.
    nelloFb a| Lo so come si tiene!
    martinoFb n| Lo so che lo sai.
    @wait 400
    | Le mani bruciano. È lo stesso identico male. Nello lo riconosce, come si riconosce una stanza.
    nelloFb t| Mi si aprono, Martino. *Mi si stanno aprendo.*
    martinoFb n| Guarda me. Non le mani. Me.
    @wait 500
    nelloFb d| ...
    | Le guarda, invece. Le guarda bene. E si accorge che sono grandi.
    nelloFb d| No. Stavolta decido io.
    @sfx smash ; shake .6
    @arriva inesFb 7 11.6 right ; arriva brascoFb 21 11.6 left ; wait 300
    brascoFb d| Ci siamo anche noi.
    regioFb d| E io! Io ho *smesso* di avere paura dei tuoni! Più o meno!
    | Lo tirano su in cinque. L'ultimo pezzo lo fa Nello da solo, prendendolo per il colletto dell'uniforme.
    @wait 500
    martinoFb c| Hai la presa di papà.
    nelloFb t| ...Lascia stare. Sta' lì e respira.`);
  await C.fade(1, 1300); await palco(C, 'finTraghetto'); C.music('speranza'); await C.fade(0, 1500);
  await D(C, `| Un anno dopo la diga arriva alle ginocchia di com'era. Ferma le piene, e lascia passare il fiume. L'hanno disegnata in due, litigando su ogni pietra.
    ${F('tullioVia') ? '| A Guado, sulla casa di Tullio, c\'è una panca. Guarda l\'acqua. Non ci si siede mai nessuno prima delle cinque, perché alle cinque ci si sedeva lui.' : 'tullioFb n| L\'acqua è arrivata alla mia porta. Ha bussato. Non le ho aperto, e se n\'è andata.'}
    delmaFb n| Il forno l'ho rifatto più su. Il pane viene diverso.
    pulceFb f| Viene più buono!
    delmaFb n| Diverso.
    @wait 300
    | Sulla riva c'è una pietra con duecentododici nomi, scritti. E ogni sera qualcuno li canta. Dove manca il cognome c'è la strofa. Dove manca la strofa c'è il cognome. In fondo c'è anche Fumo.
    sibillaFb n| Duecentododici. Una strofa l'ho dovuta togliere: era di uno che stava lì ad ascoltare.
    inesFb n| E come si toglie una strofa?
    sibillaFb n| Si smette. Fa uno strano effetto. Come un gradino che non c'è.
    ${F('zelindaVia') ? 'brascoFb n| Una però l\'hai aggiunta.\n    sibillaFb n| Quella di Zelinda. L\'assemblea ci ha messo nove ore.' : 'zelindaFb n| Ci abbiamo messo nove ore a votarla. *Per togliere.* Io vi adoro, ma siete una malattia.'}
    @wait 400
    martinoFb n| La corda è nuova.
    nelloFb n| Ti pareva che usassi quella vecchia.
    martinoFb n| L'hai controllata?
    nelloFb n| *Martino.*
    martinoFb n| Va bene.
    @wait 500
    nelloFb n| Non è passata. Lo sai, vero? Certe mattine mi sveglio e sono ancora arrabbiato. Poi mi ricordo che non so più con chi.
    martinoFb n| Puoi esserlo con me. Ci sono abituato.
    nelloFb n| Ci ho messo otto anni a odiarti. Dammi un po' di tempo.
    martinoFb f| Quanto?
    nelloFb g| Scrivilo sul registro: «a data da destinarsi».
    @wait 600
    @sfx bell
    | Un tocco, dall'altra riva. C'è qualcuno che vuole passare.
    @wait 400
    | I due fratelli si guardano. Poi prendono la corda, uno davanti e uno dietro. Questa volta, davanti, c'è Nello.
    @sfx bell
    | *Arriviamo.*`);
}

// ---------------------------------------------------------------- Chiacchiere al falò
CHATS.push(
  { id: 'fbVetrini', storia: 'fratelli', t: 'La figlia di qualcuno', who: ['martinoFb', 'inesFb'], bond: 'minaFb', if: () => S.eroe === 'martinoFb', txt: `inesFb n| Mio padre è il conte Corsi. Mia madre dice che è una fase.
martinoFb n| Che cosa, tuo padre?
inesFb g| La polvere da mina.
martinoFb n| Ti piace?
inesFb n| Mi piace quando una cosa è *calcolata bene*. Fa un botto solo, e resta in piedi tutto quello che doveva restare. Alla gente non riesce quasi mai.` },
  { id: 'fbCurare', storia: 'fratelli', t: 'La borsa del dottore', who: ['martinoFb', 'lauroFb'], bond: 'campoFb', if: () => S.eroe === 'martinoFb', txt: `martinoFb n| Lei cura anche loro. Lo sanno tutti.
lauroFb n| Anche lei lo sa, e non l'ha scritto da nessuna parte. Lo trovo interessante.
martinoFb n| Non ho visto niente.
lauroFb n| Capitano, lei non vede un sacco di cose. Fra tutti i miei pazienti è quello che dorme peggio. E gli altri hanno le ferite.
martinoFb c| ...Buonanotte, dottore.
lauroFb n| Ecco. Appunto.` },
  { id: 'fbMulino', storia: 'fratelli', t: 'Il rumore del mulino', who: ['nelloFb', 'brascoFb'], bond: 'macineFb', if: () => S.eroe === 'nelloFb', txt: `brascoFb n| Quando la macina gira, uno non pensa. È quello il bello. Tu a che cosa pensi, tutto il giorno?
nelloFb n| A niente.
brascoFb n| Con quella faccia?
nelloFb n| ...Mio padre fischiava, mentre traghettava. Cerco di ricordarmi che cosa.
brascoFb n| Fischia un pezzo. Magari il resto viene.
| Nello fischia quattro note. La quinta non viene.` },
  { id: 'fbStrofa', storia: 'fratelli', t: 'Una strofa per volta', who: ['nelloFb', 'sibillaFb'], bond: 'strofaFb', if: () => S.eroe === 'nelloFb', txt: `nelloFb n| Se uno ti detta una strofa sbagliata, tu te ne accorgi?
sibillaFb n| Sempre.
nelloFb s| ...E che cosa fai?
sibillaFb n| La canto come me l'hanno data. Poi aspetto. Prima o poi chi l'ha dettata torna a correggerla.
nelloFb n| E se non torna?
sibillaFb n| La canto ogni sera, Nello. Ho pazienza.` });
