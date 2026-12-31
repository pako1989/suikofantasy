// Cose spaiate, capitolo 5: Appaiato. ATTENZIONE: chiude «Cose spaiate», viene dopo «Il mondo dopo» e i capitoli 1-4, e ne contiene la fine.
// Una giornata sola, da Brando, fino alle otto di sera. Si guida Teo. Le sere si raccontano in due (appaia.js), e ogni sera raccontata riaccende una lampadina.
// Fermi: in story37.js la prima sera («Non che ti importi», «Ho risposto, non è uscito niente»), il fanale e le polpette, il dito sul naso, la pioggia e il braccio storto, la giacca, Briciola. In finali.js (Silenzio) «Hai già cenato?» e la risposta di Teo, che non era vera. In story55.js la busta, le due Dore, chi timbra. In story52.js la scarpa di Zaira e la scala.
// Nel mondo «venti» Latta c'è; nel mondo «silenzio» è spento, seduto vicino alla finestra, e non torna.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';
import { appaia } from '../appaia.js';

export const PALCHI56 = {};
const palco = (C, id) => PALCHI56[id](C), V = () => S.flags.mondo === 'venti', scelta = k => visti().spaiate?.[k];
export const NOMI56 = { teoPa: 'Teo', sinPa: 'Sinistra' };
export const atto = () => S.flags?.attoPa || 0, visto = k => !!S.flags?.visPa?.[k], visteDi = a => Object.keys(COSE56).filter(k => COSE56[k].a === a), quante = a => visteDi(a).filter(visto).length;
export const votoPa = k => S.flags?.serePa?.[k] ?? 0, somma = () => Object.keys(SERE56).reduce((n, k) => n + votoPa(k), 0), ferme = () => somma() >= 3;
export const LUCI = [9, 16, 23, 29, 30], luci = () => LUCI[S.flags?.lucPa || 0];
// Chi timbra: una battuta per mondo. E Latta di oggi, che nel mondo «silenzio» non può rispondere
const chi = (u, f, latta, teo) => V() ? `lattaUf ${u}| ${latta}` : `teoUf ${f}| ${teo}`, se = (a, b = '') => V() ? a : b;

// ================================================================ Le sere, raccontate in due
export const SERE56 = {
  strada: { titolo: 'Sere sulla strada', na: 'Zaira', nb: 'Brando', dice: 'Tocca un ricordo di Zaira e uno di Brando della *stessa sera*. Che fosse bella o brutta non conta: contano i fatti.',
    A: { stivali: { t: '«Ho messo gli stivali ad asciugare sulla stufa. Uno si è ristretto. Una serata *perfetta*.»', k: { tempo: 'pioveva', dove: 'si stava al coperto' } },
      stelle: { t: '«Sdraiata nell\'erba, ho contato le stelle fino a duecento. Poi ne ho rubata una.»', k: { tempo: 'il cielo era sereno', dove: 'si dormiva fuori', freddo: 'si stava bene' } },
      carte: { t: '«Ho perso a carte apposta, tre volte, con le dita gelate. Ma almeno c\'era un tetto.»', k: { dove: 'si stava al coperto', freddo: 'faceva freddo' } },
      neve: { t: '«Mi sono svegliata con la neve sul naso. Qualcuno mi aveva messo addosso la *sua* coperta.»', k: { tempo: 'nevicava', dove: 'si dormiva fuori' } } },
    B: { padella: { t: '«Ho cucinato su un sasso. Nella padella si vedeva la luna. L\'ho girata, per sicurezza.»', k: { tempo: 'il cielo era sereno', dove: 'si dormiva fuori' } },
      guanti: { t: '«Minestra coi guanti, sotto i pini bianchi. Una notte *orribile*. Avevo una coperta, e poi non più.»', k: { tempo: 'nevicava', dove: 'si dormiva fuori' } },
      tetto: { t: '«L\'acqua entrava dal tetto, dritta nella pentola. La minestra è venuta lunghissima.»', k: { tempo: 'pioveva', dove: 'si stava al coperto' } },
      pane: { t: '«Ad agosto, nel mio forno, ho bruciato il pane. Dalla finestra si vedeva la luna. Rideva.»', k: { tempo: 'il cielo era sereno', dove: 'si stava al coperto', freddo: 'faceva caldo' } },
      vinto: { t: '«Sul davanzale c\'era un palmo di neve, e io ho vinto tre mani di fila! Io non vinco *mai*.»', k: { tempo: 'nevicava', dove: 'si stava al coperto' } } },
    va: { stivali: 'tetto', stelle: 'padella', carte: 'vinto', neve: 'guanti' }, forse: 'Potrebbe anche essere. Ma se quella sera è questa, un\'altra resta senza compagna.',
    aiuto: 'Alla fine le mettono in ordine loro due, litigando. Ci vuole un\'ora. È un\'altra bella sera.', fatto: 'Quattro sere. Adesso le sanno in tre.' },
  volo: { titolo: 'Sere sulla Malanotte', na: 'Dragan', nb: 'Vera', dice: 'Il capitano esagera e la dottoressa misura. Le sere sono le stesse.',
    A: { canto: { t: '«Ho cantato la *Vedova*, tutte le strofe. Lassù i motori facevano il coro.»', k: { dove: 'si volava', motore: 'i motori andavano' } },
      aquila: { t: '«In un prato, sotto le stelle, ho raccontato dell\'aquila. Sette metri d\'ala. *Sette*.»', k: { dove: 'si era a terra', luce: 'era notte', tempo: 'si vedevano le stelle' } },
      naso: { t: '«Ho messo fuori il naso, e non vedevo più il naso.»', k: { tempo: 'c\'era la nebbia' } },
      previsto: { t: '«A mezz\'aria è calato un gran silenzio. Ho detto: tranquilli, è previsto. *Non era previsto.*»', k: { dove: 'si volava', motore: 'i motori si erano fermati' } } },
    B: { cappotto: { t: '«Visibilità: un metro. A terra ho preso il tè con il capitano. Era un cappotto.»', k: { dove: 'si era a terra', tempo: 'c\'era la nebbia' } },
      calcolo: { t: '«Ho calcolato quanto ci mancava a toccare terra. Poi ho finito il tè, perché c\'era il tempo.»', k: { dove: 'si volava', motore: 'i motori si erano fermati' } },
      undici: { t: '«Rumore dei motori: regolare. Rumore del capitano: no. Ho dormito undici minuti. Un record.»', k: { dove: 'si volava', motore: 'i motori andavano' } },
      russa: { t: '«Ho misurato un prato in pieno sole. Il capitano russava. Vento da ovest, leggero.»', k: { dove: 'si era a terra', luce: 'era giorno', tempo: 'c\'era il sole' } },
      quattro: { t: '«La prima volta l\'ala era di quattro metri. Avevo una lanterna, e i piedi nell\'erba.»', k: { dove: 'si era a terra', luce: 'era notte' } } },
    va: { canto: 'undici', aquila: 'quattro', naso: 'cappotto', previsto: 'calcolo' }, forse: 'Potrebbe anche essere. Ma se quella sera è questa, un\'altra resta senza compagna.',
    aiuto: 'La dottoressa tira fuori il taccuino. C\'erano le date. Il capitano dice che le date hanno torto.', fatto: 'Quattro sere. Una aveva sette metri d\'ala.' },
  latta: { titolo: 'Sere di latta', na: 'Teo', nb: 'Genoveffa', dice: 'Teo era lì, con un cacciavite. Genoveffa era alla finestra. Nessuno dei due lo sapeva.',
    A: { fanale: { t: '«Gli ho messo un fanale al posto dell\'occhio. Il cane aveva le polpette. *Le polpette!*»', k: { piatto: 'c\'erano le polpette', braccia: 'aveva un braccio solo' } },
      dito: { t: '«Gli sistemavo la mano, l\'unica che aveva. Mi ha fatto *din* sul naso.»', k: { braccia: 'aveva un braccio solo', tempo: 'era asciutto' } },
      storto: { t: '«Gli ho montato il secondo braccio. È venuto storto. Avevo un ombrello solo.»', k: { braccia: 'aveva due braccia', tempo: 'pioveva' } },
      giacca: { t: '«Ho provato la corrente: niente. Eravamo soli, faceva fresco. Gli ho lasciato la giacca.»', k: { braccia: 'aveva due braccia', tempo: 'era asciutto', gente: 'erano soli' } } },
    B: { finestra: { t: '«Un ombrello aperto sopra una macchina. E un ragazzo fuori, che si faceva il bagno.»', k: { tempo: 'pioveva' } },
      auguri: { t: '«Con quella luna ti ho fritto le polpette. E tu hai fatto i complimenti a una cuccia.»', k: { piatto: 'c\'erano le polpette', tempo: 'era asciutto' } },
      carro: { t: '«Stufato. C\'era quello col cappotto pulito, che comprava le pietre. Ho preso il mestolo.»', k: { piatto: 'c\'era lo stufato', braccia: 'aveva due braccia', tempo: 'era asciutto', gente: 'c\'era un altro uomo' } },
      freddo: { t: '«Lui aveva una mano per parte. Tu sei tornato a casa in maniche di camicia, e asciutto.»', k: { braccia: 'aveva due braccia', tempo: 'era asciutto' } },
      grugnito: { t: '«Minestra. Quel poveretto, con una mano sola. E poi qualcuno ha *riso*. Con un grugnito.»', k: { piatto: 'c\'era la minestra', braccia: 'aveva un braccio solo' } } },
    va: { fanale: 'auguri', dito: 'grugnito', storto: 'finestra', giacca: 'freddo' }, forse: 'Potrebbe anche essere. Ma se quella sera è questa, un\'altra resta senza compagna.',
    aiuto: 'Genoveffa le mette in ordine con i piatti. Se li ricorda tutti, i piatti.', fatto: 'Quattro sere. Non era solo. Non lo era mai stato.' },
};
async function racconta(C, k) { const r = await appaia(SERE56[k]); (S.flags.serePa ||= {})[k] = r.v; S.flags.lucPa = Object.keys(S.flags.serePa).length; C.sfx('bell'); return r.v; }

// ================================================================ Le cose da guardare. a: 0 mattina, 1 pomeriggio, 2 sera
export const COSE56 = {
  porta: { a: 0, l: 'Guarda', t: `| Una porta azzurra, fra i barattoli e la libreria. Ieri lì c'era un muro. È chiusa. C'è scritto «Spingere».
    | Teo spinge. Non succede niente. Tira. Non succede niente. Le dà un'occhiata professionale ai cardini.
    teoPa n| Non è chiusa a chiave. Non c'è neanche la serratura. È chiusa e basta.
    vera n| Si apre alle otto, credo. Fra trentatré anni sono molto puntuali.` },
  quadro: { a: 0, l: 'Guarda', t: `| Accanto alla porta c'è un pannello con trenta lampadine piccole come ceci. Nove sono accese.
    teoPa n| Chi l'ha cablato? È fatto benissimo. No, aspetta. È fatto *come lo farei io*. Quindi è fatto male, però regge.
    vera n| Ogni lampadina è una sera. Le hanno accese per far luce agli altri, e si sono spente. Tornano se qualcuno ne racconta una nuova. Non a me. A qualcuno che la sappia a *metà*.
    teoPa n| Trenta sere.
    @wait 600
    teoPa n| ...È un numero come un altro.` },
  cartellini: { a: 0, l: 'Leggi', t: () => `| Ventuno cartellini azzurri, appuntati al muro. Ognuno dice che cosa manca a qualcuno. Certi sono girati: dietro c'è scritto «Appaiato. Grazie».
    | ${['Quello di Brando non è girato, ma qualcuno ci ha appeso un pane, piccolo, con tre tagli.', 'Quello di Brando è girato. C\'è una ditata di farina.', 'Quello di Brando è girato. C\'è una ditata di farina, e sotto un disegno: un mestolo coi capelli.'][scelta('c2') ?? 1]} ${['Quello del capitano dice ancora «Manca il nord». Accanto, una mano precisa ha scritto: «Torna a settembre».', 'Quello del capitano è girato. Sa di formaggio.', 'Quello del capitano è girato. Sopra ci sono tre stelline, a matita.'][scelta('c3') ?? 1]}
    | C'è un chiodo senza niente. Sotto, la parete è più chiara.
    brando n| Quello è il tuo.
    teoPa n| L'ho perso.
    | Ce l'ha in tasca. Brando lo sa. Guarda i barattoli.` },
  finestra: { a: 0, l: 'Guarda', t: () => se(`| Alla finestra Latta sta raddrizzando le tende. Una è più lunga dell'altra. Lo è da sempre.
    teoPa n| Latta. Tu lo sai che cosa c'è, in quella busta?
    latta n| SÌ.
    teoPa s| E non me lo dici?
    latta n| NON ME LO HAI CHIESTO.
    @wait 700
    teoPa n| Te l'ho chiesto *adesso*.
    latta n| MI HAI CHIESTO SE LO SO.
    | Teo apre la bocca. Poi si ricorda che ha una cosa urgentissima da fare sotto un tavolo.`, `| La sedia vicino alla finestra. Latta è lì, con la coperta sulle spalle e il sole sulle ginocchia. Non si muove da quella sera.
    teoPa n| Oggi abbiamo ospiti. Tanti. Poi ti racconto che cosa ho mangiato.
    @wait 700
    | Gli raddrizza la coperta. Lo fa tutte le sere, e anche qualche mattina.
    teoPa t| Le mie sere non le racconto a nessun altro. Tanto le sa già.`) },
  tavolo: { a: 1, l: 'Conta', t: `| Quattro tavoli in fila, e quello storto in fondo. Brando ha contato i coperti. Poi li ha ricontati Dora. Poi Vera.
    brando n| Diciotto.
    doraX n| *Ventuno!*
    vera n| Hanno ragione tutti e due. Lei conta chi è stato invitato. La bambina conta chi viene.` },
  busta: { a: 1, l: 'Guarda', t: () => `| La busta azzurra è sulla mensola, appoggiata al sale. «${V() ? 'Latta. Manca Teo' : 'Teo. Manca Latta'}.» Il fiocco ha un'orecchia sola.
    | Pesa come una busta vuota. Teo la mette controluce, e poi si vergogna, e poi la rimette controluce.
    teoPa n| (La prima sera ho detto: «Non che ti importi». L'ho detto a una stufa con le spalle. Non era neanche una domanda.)
    @wait 600
    teoPa t| (È che se uno non fa la domanda, nessuno gli può rispondere di no.)` },
  cesta: { a: 1, l: 'Guarda', t: `| Una cesta piena di calzini. Uno per tipo. Quelli di stamattina si sono calmati, ma ogni tanto la cesta si gira nel sonno.
    zaira n| Li ho divisi per colore. Non ce n'è uno uguale a un altro. Quarantatré piedi, tesoro.
    teoPa n| E gli altri quarantatré?
    zaira n| In giro. È l'idea che mi preoccupa.` },
};
export const GIA = { porta: () => 'È chiusa e basta. Non c\'è neanche la serratura.', quadro: () => `Trenta lampadine. Accese: ${luci()}.${atto() && !ferme() && (S.flags.lucPa || 0) > 1 ? ' Qualcuna trema un po\'.' : ''}`, cartellini: () => 'Ventuno cartellini, e un chiodo vuoto.', finestra: () => V() ? 'La tenda è dritta. Adesso è l\'altra che è storta.' : 'Latta è seduto al sole. La coperta è dritta.', tavolo: () => 'Quattro tavoli in fila. Brando dice diciotto. Dora dice ventuno.', busta: () => `La busta è appoggiata al sale. ${V() ? '«Latta. Manca Teo.»' : '«Teo. Manca Latta.»'}`, cesta: () => 'Quarantatré calzini, uno per tipo. Dormono.' };
export const meta = () => atto() === 0 ? quante(0) < 3 ? `Guardati intorno nella locanda\nCose viste: ${quante(0)} su ${visteDi(0).length}` : 'Quando vuoi, di\' a Zaira che si può cominciare' : atto() === 1 ? quante(1) < 2 ? `Aiuta ad apparecchiare\nCose viste: ${quante(1)} su ${visteDi(1).length}` : 'Quando vuoi, parla con il capitano' : ['Genoveffa è arrivata. Parla con lei', 'Sono quasi le otto. Vai alla porta azzurra', 'La cena è pronta. Siediti a tavola'][atto() - 2];

// ================================================================ 1. Mattina
export async function inizio(C) {
  await C.card('Cose spaiate', 'Capitolo cinque: Appaiato', 3600); set('doraUf'); await palco(C, 'mattina'); C.music('villaggio'); await C.fade(0, 1200); const w = visti();
  await D(C, `| Ponteluce, da Brando. Dodici tavoli, uno storto. Sotto quello storto ci sono due piedi, e una scarpa è più grande dell'altra.
    | ${w.spaiate ? 'Da mesi il mondo perde le metà delle cose. Più avanti, fra trentatré anni, un ufficio azzurro le rimette insieme. Ieri notte Vera ci è entrata.' : 'Da mesi il mondo perde le metà delle cose, e a chi le perde arriva un cartellino azzurro. Zaira ha ritrovato una scarpa, Brando una voce oltre un muro, il capitano il suo equipaggio. Ieri notte Vera ha trovato chi li scrive: un ufficio dietro una porta azzurra, fra trentatré anni.'}
    brando n| Teo. Esci di lì. Quel tavolo è storto dal giorno che l'ho comprato.
    teoPa n| Ho un'idea. È una zeppa.
    brando a| Una zeppa! Se lo raddrizzi, dove li metto i cucchiai che scivolano?
    @sfx bell
    @emote brando !
    | La porta si apre. Entra una visiera verde. Sotto c'è la dottoressa Lumen, con una scarpa di tè ghiacciato e la faccia di chi ha dormito undici minuti.`);
  C.spawn('vera', 11.4, 12, 'up'); await D(C, `@walk vera 11.4 9.4 60
    vera n| Buongiorno. Mi servono ventuno persone, una tavola lunga e molte sere. Entro le otto.
    brando n| Minestra o stufato?
    vera n| Entrambi. È un'emergenza.
    @wait 500
    | Poi si china, e guarda sotto il tavolo.
    vera n| Teo. Questa è per te.
    @sfx passo ; wait 300
    | È una busta azzurra. Il fiocco ha un'orecchia sola. C'è scritto: «*${V() ? 'Latta. Manca Teo' : 'Teo. Manca Latta'}*».
    teoPa n| ...È la mia scrittura?
    vera n| ${V() ? 'No. È di uno che preme sempre uguale.' : 'Fra trentatré anni, sì.'}
    teoPa n| E che cosa c'è dentro?
    vera n| Una risposta. L'hanno data la prima sera, in una discarica, a uno che aveva detto: «Non che ti importi». È uscita adesso.
    @wait 1200
    | Teo si toglie gli occhiali e li pulisce. Se li rimette. Ha il naso sporco come prima, e gli occhi un po' di più.
    teoPa n| Io quella sera parlavo con una stufa.
    ${se(`latta n| UNA STUFA CON LE SPALLE.
    teoPa s| Tu zitto!
    latta n| È QUELLO CHE HO FATTO.`, `| Alla finestra, sulla sua sedia, Latta ha il sole sulle ginocchia. Teo gli dà un'occhiata veloce, come si guarda uno che dorme quando si è fatto rumore.`)}
    teoPa n| Dopo. La apro dopo. Adesso ho una zeppa.
    vera n| All'ora di cena. Prima non c'è abbastanza luce: è l'unica sera che è rimasta a metà. ${scelta('c4') === 2 ? 'Le altre sere tornano, a raccontarle. L\'ho visto. Ne ho riaccesa una io.' : 'Le altre sere tornano, a raccontarle. Me l\'hanno detto stamattina, dalla fessura: di notte Dora ne ha raccontate a sua zia, e stamattina sono nove.'}
    doraX s| *Io?*
    @emote brando !
    | Da un barile spunta una bambina con un coperchio in testa.
    vera n| Non ancora, cara. Fra un po'.`);
  C.obj(meta());
}
export const zairaVia = async C => { if (quante(0) < 3) return D(C, `zaira n| Finisci il giro, tesoro. Io intanto scelgo quali sere posso raccontare davanti a una bambina.\n@wait 400\nzaira n| Sono quattro.`); if (await C.choose('Si comincia a raccontare?', ['Sì', 'Ancora un momento']) === 0) return 'uno'; };
export async function uno(C) {
  await palco(C, 'primo'); C.music('ninna'); await C.fade(0, 600); await D(C, `vera n| Il procedimento è semplice. La stessa sera, raccontata da due che c'erano. Se combacia, fa luce.
    zaira n| Io e Brando. Quando si dormiva per strada.
    brando f| Notti terribili!
    zaira f| *Bellissime.*
    brando n| Ecco. Cominciamo bene.`);
  const v = await racconta(C, 'strada'); await D(C, `@flash
    | Sul pannello, sette lampadine si accendono una dopo l'altra, come i lampioni quando passa quello con la scala. Non sono azzurre. Sono del colore del tè.
    ${['brando n| Su metà di quelle sere non eravamo d\'accordo.\n    vera n| Fanno luce lo stesso. Tremano un po\'.', 'vera f| Funziona. Con qualche correzione. Come tutto.', 'vera s| Al primo colpo. Voi due ricordate *insieme*.\n    zaira n| Lui ricorda che cosa ha cucinato. Io quando è caduto.'][v]}
    @wait 600
    brando n| Quindi la coperta. Quella notte, nella neve.
    zaira n| L'avevo capito, che era la tua. Sapeva di cipolla.
    brando n| Non me l'hai mai detto.
    zaira c| Neanche tu.
    @wait 900
    doraX n| Sedici! E con che cosa si *mangia?*
    @sfx wind ; shake .4
    | Qualcosa gratta alla porta. Non a quella azzurra. A quella di tutti i giorni, in basso, dove grattano i gatti.
    teoPa n| Aspettiamo qualcuno di molto piccolo?
    zaira n| No. Però mi manca un calzino.
    @sfx door
    | Entrano in fila. Uno a righe, uno rosso, uno da neve. Uno per tipo. Hanno sentito che qui si rimettono insieme le cose, e sono venuti in anticipo. Arrabbiati.`);
  await C.battle('calziniPa'); C.music('villaggio'); await palco(C, 'primoB'); await C.fade(0, 500); await D(C, `| L'ultimo calzino si arrende dentro la cesta, e si addormenta. Era solo molto stanco.
    doraX f| Possiamo tenerlo?
    brando n| Sono *quarantatré*.
    doraX f| Possiamo tenerli?
    teoPa n| Vengono dalla porta. Se di là c'è una luce che cerca le cose spaiate, tutte le cose spaiate cercano la luce. È logico. È un disastro, ma è logico.
    vera n| E stasera di luce ce ne sarà molta.
    @wait 500
    brando d| Allora ci vuole una tavola più lunga.`);
  S.flags.attoPa = 1; C.obj(meta());
}

// ================================================================ 2. Pomeriggio
export const capitano = async C => { if (quante(1) < 2) return D(C, `dragan n| Un momento, ragazzo. Prima si apparecchia. Un capitano sa sempre quando è ora di comandare e quando è ora dei tovaglioli.`); if (await C.choose('Si va avanti con le sere?', ['Sì', 'Ancora un momento']) === 0) return 'due'; };
export async function due(C) {
  await palco(C, 'secondo'); C.music('malanotte'); await C.fade(0, 600); await D(C, `dragan f| Tocca alla marina! Allora. Era una notte di tempesta, onde alte come...
    vera n| Volavamo.
    dragan n| ...*nuvole* alte come campanili.
    bice n| Scrivo?
    dragan n| Scriva la versione della dottoressa. La mia se la ricordano da soli.`);
  const v = await racconta(C, 'volo'); await D(C, `@flash
    | Altre sette. Ventitré. ${['Qualcuna trema, come una lanterna in coperta.', 'Una fa l\'occhiolino, poi si decide.', 'Tutte ferme, in riga, come un equipaggio il giorno di paga.'][v]}
    vera n| Capitano. La notte che si sono fermati i motori. Lei ha detto «è previsto», e io le ho creduto. Ho finito il tè.
    dragan t| Avevo le ginocchia che facevano rumore.
    vera f| Lo so. Ho una misura. ${['È per questo che ho deciso di fidarmi.\n    bice n| «Torna a settembre.» Siamo in anticipo, capitano. Lo metto agli atti?\n    dragan n| Passavo di qui.', 'È per questo che ho deciso di fidarmi.', 'Uno che ha paura e finge bene lo fa per gli altri.\n    dragan n| Adesso non fingo più. Bice mi corregge.\n    bice n| Le sette. È migliorato, con le sette.'][scelta('c3') ?? 1]}
    @wait 700
    | Zaira non ascolta. È tutto il pomeriggio che guarda la finestra alta, quella che Brando dimentica sempre aperta.
    brando n| Le avevi detto alle otto?
    zaira n| Le ho detto «quando vuoi». Se le dici un'ora, pensa che sia una trappola. Io farei così.
    @wait 800
    zaira t| L'ho trovata al terzo piano. Insegna alle piccole a camminare senza rumore. Vent'anni, Brando. È rimasta per tenere la scala a tutte.
    zaira t| Mi ha guardata, ha guardato la scarpa, e ha detto: «Sei in ritardo». Poi doveva fare lezione.
    @sfx passo
    @emote zaira !`);
  C.spawn('sinPa', 17.4, 4.8, 'down', { z: 40 }); C.sfx('hit'); await C.wait(200); const e = C.W.get('sinPa'); if (e) for (let z = 40; z >= 0; z -= 8) { e.z = z; await C.wait(26); } C.sfx('passo');
  await D(C, `| Nessuno ha sentito niente. C'è solo una donna in più, in piedi sotto la finestra alta, con i capelli corti e un mazzo di chiavi alla cintura. In mano ha una scarpa. Da bambina. La sinistra.
    brando n| C'è una *porta*.
    sinPa n| Ce ne sono due. Una è azzurra. Non mi convincono, le porte.
    @walk zaira 15.4 6.8 60
    | Zaira tira fuori la sua. Le avvicinano. Sulla suola c'è mezza tacca, e mezza tacca.
    @wait 1000
    sinPa n| Hai corso?
    zaira t| Fino al fiume.
    sinPa n| Si sentiva. Eri rumorosissima.
    @wait 700
    zaira t| Dovevo tornare a tenertela io, la scala. L'avevo detto.
    sinPa n| Se scendevo, chi la teneva alle altre? Ne sono scese quaranta. Ho il conto.
    @wait 900
    zaira t| ...Quaranta.
    sinPa f| Quarantuno. Stasera ho lasciato la scala appoggiata al muro. Ho scoperto che sta su anche da sola.
    @wait 1100
    | Zaira ride. Poi smette, e le prende il braccio, come si fa quando si ha un paio di scarpe in due.
    zaira n| Come ti chiami?
    sinPa n| Avevo un nome, sul registro. Non mi stava bene. Quello che mi hai dato tu è comodo.
    zaira f| Sinistra.
    sinPa n| Destra.
    doraX f| *Ventidue!* Lo sapevo che mancava una sedia!`);
  C.music('villaggio'); await D(C, `@wait 500
    brando n| Teo. Che ore sono?
    teoPa n| Le sei e mezza. Perché?
    brando n| Perché sul pannello ne mancano sette. E non le ha nessuno di noi.
    @wait 700
    | Lo guardano tutti, senza guardarlo. È una cosa che sanno fare solo gli amici, e la fanno malissimo.
    teoPa n| Le mie non valgono. Ero solo. Ci vogliono due che c'erano.
    ${se('latta n| IO C\'ERO.\n    teoPa a| Tu eri *spento!*\n    latta n| NON HO VOCE IN CAPITOLO, ALLORA. ASPETTO UN TESTIMONE.', '| Nessuno risponde. Alla finestra il sole è sceso fino alle scarpe di Latta.')}
    @sfx door
    genoLt n| Permesso. C'è un gradino, qui, che non mi piace.`);
  S.flags.attoPa = 2; C.obj(meta());
}

// ================================================================ 3. Genoveffa
export const genoSi = async C => { if (await C.choose('Genoveffa ha un piatto coperto in mano. Sono quasi le sette.', ['Farla sedere, e parlare', 'Ancora un momento']) === 0) return 'tre'; };
export async function tre(C) {
  await palco(C, 'terzo'); C.music('ninna'); await C.fade(0, 700); await D(C, `| Genoveffa ha un vestito buono, un bastone, e un piatto con sopra un altro piatto rovesciato.
    teoPa n| Signora Genoveffa. Chi l'ha invitata?
    genoLt n| Una dottoressa con una scarpa. Mi ha detto: «Porti le sere». Io ho portato lo stufato.
    @wait 600
    genoLt n| Mi ha chiesto se c'ero. Certo che c'ero. Quarantadue passi, avanti e indietro, tutte le sere. Dove volevi che fossi?
    teoPa n| Alla finestra. A mettere il piatto per...
    | Si ferma.
    genoLt n| Eh.
    @wait 900
    genoLt n| La luce la tenevo spenta. Se vedevi che ti guardavo, la smettevi. Parlavi così bene.
    teoPa s| Lei *sentiva?*
    genoLt n| Le parole no. La voce sì. Siediti, che tremi.`);
  const v = await racconta(C, 'latta'); await D(C, `@flash
    | Ventiquattro. Venticinque. Si accendono piano, una per ogni piatto. Ventinove. Poi più niente.
    ${['genoLt n| Hai fatto un po\' di confusione.\n    teoPa n| Ero occupato.', 'genoLt n| Vedi? Te le ricordi. E io so che cosa avevi mangiato.', 'genoLt f| Tutte giuste. E io che credevo di averle guardate da sola.'][v]}
    vera n| Ventinove. ${ferme() ? 'E sono ferme. Non ne trema una.' : 'Qualcuna trema. Ma ci sono.'}
    teoPa n| Ne manca una.
    genoLt n| Quella la so per metà anch'io. La prima. Eri appena arrivato, e avevi dato un calcio a una lavatrice.
    @wait 700
    genoLt n| A un certo punto gli hai voltato la schiena. E sul petto di quell'affare si è accesa una luce. Piccola. *Così.* Poi si è spenta. Ho pensato: povero Cristo. Ha risposto.
    @wait 1500
    ${se('| Teo si gira verso Latta. Latta guarda le tende.\n    teoPa t| Avevi risposto?\n    latta n| TUTTE LE SERE.', '| Teo non si gira verso la finestra. Si vede che gli costa.\n    teoPa t| Tutte le sere?\n    genoLt t| Tutte.')}
    @wait 900
    teoPa t| E lei non me l'ha mai *detto?*
    genoLt n| Non me l'hai mai chiesto. E io avevo paura di farti vergogna. Siamo tre belle teste.
    @sfx quake ; shake .7
    @emote brando !
    brando s| Chi ha messo i piatti sulla...
    @sfx quake ; shake 1 ; wait 400
    zaira d| Non sono i piatti.
    | I calzini, nella cesta, si sono svegliati. Tutti. Guardano la porta della strada come guardano i cani, quando torna il padrone.`);
  await C.fade(1, 400); await palco(C, 'assedio'); C.music('lama'); await C.fade(0, 500); await D(C, `| Sono arrivati gli altri. Cucchiai senza forchette. Guanti. Orecchini. Un remo, mezzo carillon, un'anta di armadio che cerca la sua. Tutto quello che nel mondo è rimasto uno solo ha visto la luce, si è messo in cammino, e per strada si è tenuto per mano.
    | Adesso è alto come la casa.
    doraX s| *È il Mucchio!*
    vera n| Interessante. Ha un nome.
    doraX n| Gliel'ho dato adesso. Che cosa vuole?
    teoPa n| Quello che vogliono tutti. Entrare.
    ${se('latta d| IO TENGO LA TAVOLA.\n    brando n| Bravo. E la pentola?\n    latta d| ANCHE LA PENTOLA.', 'brando d| Genoveffa! La pentola!\n    genoLt n| Quarant\'anni di discarica, bello mio. Io quello lo divido per *metalli*.')}`);
  await C.battle('mucchioPa'); C.music('villaggio'); await palco(C, 'sparso'); await C.fade(0, 700); await D(C, `| Il Mucchio si siede. Fa un rumore di cassetto rovesciato, lunghissimo. E poi è solo una montagna di cose, in mezzo a una locanda.
    teoPa n| Non voleva farci male. Non sapeva come si *bussa*.
    @wait 600
    | Dora ha già le mani dentro fino ai gomiti. Tira fuori un guanto. Poi un altro.
    doraX n| Questo è uguale a questo!
    @wait 800
    | Si guardano. Si inginocchiano. Per mezz'ora nella locanda non parla nessuno, tranne quelli che trovano qualcosa. «Il mio orecchino.» «Chi ha una sinistra verde?» «*Questo* dov'era?»
    bice n| Quarantatré paia. Lo metto agli atti.
    brando n| E il remo?
    dragan f| È nostro! Anzi, no. Però adesso sì.`);
  S.flags.attoPa = 3; C.obj(meta());
}

// ================================================================ 4. Le otto
export async function otto(C) {
  await palco(C, 'otto'); C.music('memoria'); await C.fade(0, 900); await D(C, `@sfx bell ; wait 500
    | Ottava campana. La porta azzurra è lì. È chiusa.
    vera n| Doveva aprirsi.
    teoPa n| Ho spinto. Ho tirato. Ho guardato i cardini.
    @walk doraX 17 5.4 50
    | La bambina ci si mette davanti, con le mani sui fianchi. Poi fa quello che si fa con le porte.
    @sfx hit ; wait 250 ; sfx hit
    doraX n| *Permesso?*
    @sfx door ; flash
    | Si apre subito. Non era chiusa. Aspettava che qualcuno chiedesse.`);
  C.spawn('doraUf', 17.2, 4.6, 'down'); await D(C, `@walk doraUf 15.6 6.4 50
    doraUf s| Oh. C'è *gente*.
    | È una donna con i guanti bianchi. Uno, anzi. Ha una matita fra i capelli. Guarda la locanda come si guarda una stanza che si ricordava più grande.
    doraUf t| Il tavolo storto. Mi ero dimenticata che scivolavano i cucchiai.
    doraX n| Tu chi sei?
    doraUf n| L'impiegata. Mi chiamo Dora.
    doraX f| Anch'io! E lei?`); C.spawn('vecUf', 17.2, 4.6, 'down'); await D(C, `@walk vecUf 17.8 6.4 45
    | Sulla soglia c'è una signora anziana, con la sciarpa rossa e l'altro guanto. Tiene una mano dietro la schiena, come i bambini quando hanno nascosto qualcosa.
    vecUf n| Pure io.
    doraX n| Siamo *tante*.
    @wait 700
    | Le studia. Una, l'altra. Guarda i gomiti. Tutte e tre hanno la stessa cicatrice, di quando il ponte.
    doraX n| Acqua. Fuochino.
    @wait 500
    doraX r| FUOCO! Siete *io!* Vi ho trovate!
    brando s| ...Diciotto coperti, avevo detto.`);
  C.spawn(V() ? 'lattaUf' : 'teoUf', 17.2, 4.6, 'down'); await D(C, `@walk ${V() ? 'lattaUf' : 'teoUf'} 16.6 7.6 40
    ${se(`| L'ultimo a uscire deve chinarsi. Ha un papillon blu, un occhio da bicicletta, e trent'anni di ruggine sulle spalle.
    lattaUf n| BUONASERA. SIAMO IN RITARDO DI UN MINUTO. C'ERA UN SIGNORE SEDUTO.
    @emote latta !
    latta n| SEI ARRUGGINITO.
    lattaUf n| SEI LUCIDO. PASSA.
    teoPa s| Sono *due*. Brando, sono due. Perché sono due?
    lattaUf f| CIAO, TEO. HAI IL NASO SPORCO. È UNA COSTANTE.`, `| L'ultimo è un uomo con gli occhiali sulla fronte e il naso sporco. Ha i capelli arancioni mezzi grigi. Sotto il braccio ne porta un altro, di latta, storto.
    @emote teoPa !
    teoUf n| Permesso.
    @wait 1000
    teoPa n| Divento alto.
    teoUf f| Abbastanza.
    teoPa n| E il naso?
    teoUf n| Quello resta.
    @wait 700
    | Poi l'uomo vede la sedia alla finestra, e non dice più niente per un po'. Va a posare il braccio lì accanto. Raddrizza la coperta. Era già dritta.`)}`);
  await domanda(C); S.flags.attoPa = 4; C.obj(meta());
}
async function domanda(C) {
  await D(C, `@wait 600
    doraX n| Perché piangi?
    | L'ha chiesto alla vecchia. I bambini certe cose le chiedono a voce alta.
    vecUf t| Non piango. Conto. Ventinove. Quando sono finite, ${V() ? 'lui si spegne' : 'lui resta senza niente'}.
    doraX n| E lui vuole?
    vecUf t| ...Non lo so.
    doraX n| Non gliel'hai *chiesto?*
    @wait 1200
    | Quarant'anni di porte, di guanti persi, di metà nascoste nei muri. La signora guarda la bambina. Poi si toglie la mano da dietro la schiena. Dentro c'è la chiavetta di una lampada.
    vecUf t| Se ti chiedo una cosa. Mi rispondi?
    ${chi('n', 'n', 'SEMPRE.', 'Come no.')}
    vecUf t| Vuoi che si chiuda?
    @wait 1700
    ${chi('n', 't', 'SÌ.', 'Sì.')}
    @wait 1100
    ${chi('n', 'n', 'SONO STANCO DEL TIMBRO. NON DI VOI.', 'Sono stanco del timbro. Di voi no. Vorrei cenare alle sette e mezza, una volta. Come uno che non ha un orario.')}
    vecUf s| E le sere?
    ${chi('f', 'f', 'GUARDA QUANTE PERSONE LE SANNO. NON MI SERVE PIÙ TENERLE. MI BASTA VENIRE A SENTIRLE.', 'Guarda quanta gente le sa. Io le tenevo perché credevo di essere l\'unico.')}
    @wait 900
    | La vecchia Dora fa una cosa che non faceva da quarant'anni. Si siede. Prima ancora che qualcuno dica che è pronto.
    doraX f| Visto? Bastava *dirlo*.`);
}

// ================================================================ 5. A tavola
export const bussaSi = async C => { if (await C.choose('Mancano pochi secondi alle otto.', ['Chiamare tutti alla porta', 'Ancora un momento']) === 0) return 'otto'; };
export const siediSi = async C => { if (await C.choose('Manca solo Teo. Il piatto è già pieno.', ['Sedersi a tavola', 'Ancora un momento']) === 0) return 'cena'; };
export async function cena(C) {
  await C.fade(1, 800); await palco(C, 'cena'); C.music('festa'); await C.fade(0, 1000); await D(C, `| Si mangia. Lo stufato di Genoveffa non è della casa, e Brando ne prende tre volte per capire dove ha sbagliato.
    aren n| È vero che questa sera ce la ricorderemo in due modi diversi?
    nives n| In ventiquattro. Io mi ricorderò che ti sei macchiato.
    ${se('ione f| Io mi ricorderò che ho mangiato due volte.\n    aren n| Tre.\n    ione n| Visto? Già non combacia.', 'aren n| Una sedia in più c\'è?\n    nives n| C\'è sempre.\n    | Vicino ad Aren c\'è un piatto che nessuno sposta. Ogni tanto lui ci mette un pezzo di pane.')}
    sinPa n| Quella saliera è d'argento.
    zaira n| Sinistra.
    sinPa n| La *guardavo*.
    dragan f| ...otto metri d'ala!
    vera n| Erano sette alle quattro del pomeriggio.
    @wait 800
    | Poi, un po' alla volta, il rumore si abbassa. Succede, nelle tavolate, più o meno a quest'ora. Teo ha la busta davanti, fra il bicchiere e il pane. Il fiocco ha un'orecchia sola: l'altra è di chi lo apre.
    vera n| La luce c'è. Ventinove.
    ${chi('n', 'n', 'NON SEI OBBLIGATO. HA ASPETTATO ALTRE VOLTE.', 'Non sei obbligato. Io ci ho messo trentatré anni, e l\'ho mandata a te.')}
    @wait 700
    teoPa n| (Non che ti importi. L'ho detto a una stufa. L'ho detto perché avevo paura della risposta.)`);
  const L = [['Aprirla da solo, alla finestra', 0], ['Leggerla a voce alta, qui', 1], ...(ferme() ? [['Lasciarla chiusa. E fare la domanda', 2]] : [])], v = L[await C.choose('Una busta azzurra, e ventiquattro persone che fanno finta di niente.', L.map(q => q[0]))][1];
  set('finalePa', v); await C.fade(1, 900); await [solo, forte, chiede][v](C); await chiusura(C, v);
}

// ================================================================ I tre finali
async function solo(C) {
  await palco(C, 'finestra'); C.music('ninna'); await C.fade(0, 1100); await D(C, `| Alla finestra c'è un po' di luna. ${se('Latta si è alzato da tavola un minuto dopo di lui. Un minuto esatto.', 'Latta è seduto al suo posto. Teo gli si mette vicino, per terra, con la schiena contro le sue gambe.')}
    | Tira il fiocco. Dentro c'è una scheda azzurra. C'è scritta una parola sola, tutta in maiuscolo.
    @wait 1300
    teoPa t| ...
    | La legge una volta. La piega. La mette nella tasca di dentro, quella con il bottone, dove tiene il cacciavite buono.
    ${se(`latta n| È UN ERRORE DI STAMPA?
    teoPa n| No. È giusta.
    @wait 700
    latta n| POTREI AVER PREMUTO TROPPO.
    teoPa f| No, no. Si legge bene.
    @wait 900
    | Restano lì. Dalla tavola arriva una risata, poi un piatto che cade.
    teoPa n| Latta.
    latta n| SÌ.
    teoPa n| Anche a me.
    @wait 1000
    latta f| REGISTRATO.`, `teoPa n| Me lo potevi dire.
    @wait 800
    teoPa t| Me l'hai detto. Ho capito. Ero girato.
    @wait 1000
    teoPa t| Senti. Quella sera, l'ultima. Mi hai chiesto se avevo cenato. Ho detto di sì.
    @wait 900
    teoPa t| Non era vero.
    @wait 1200
    | Tira su col naso. Poi si gira, e gli raddrizza la coperta.
    teoPa n| Stasera sì, però. Stufato. Due piatti. C'era un sacco di gente. Aspetta, che ti racconto.`)}
    | Quando torna a tavola nessuno gli chiede niente. Genoveffa gli spinge vicino il piatto. È ancora caldo.`);
}
async function forte(C) {
  await palco(C, 'forte'); C.music('speranza'); await C.fade(0, 1000); await D(C, `| Teo sale sulla sedia. Poi si accorge che è salito su una sedia, ma ormai è lì.
    teoPa n| Allora. La prima sera, in discarica, ho detto a uno: «Non che ti importi». E lui mi ha risposto. La risposta è...
    | Tira il fiocco. Legge. Chiude la bocca.
    @wait 1500
    genoLt n| Forte, ragazzo. Che da qui non si sente.
    teoPa t| «IMPORTA.»
    @wait 1300
    | Non è una parola lunga. Resta in giro per la stanza per un bel po'.
    ${se(`latta n| CONFERMO.
    @wait 600
    lattaUf n| CONFERMO ANCH'IO. DOPO TRENTATRÉ ANNI. È STABILE.
    teoPa t| Tutti e due contemporaneamente *no*, per favore.`, `teoUf t| L'ho letta anch'io, tanto tempo fa. Da solo. Non c'era nessuno a cui dirla.
    teoPa n| E adesso?
    teoUf f| Adesso la sanno in ventiquattro. È molto meglio così.
    @wait 700
    teoPa t| Latta. Quella sera non avevo cenato. Ti ho detto una bugia.
    | Lo dice verso la finestra, forte, davanti a tutti. Non cambia niente. Però il braccio storto, appoggiato alla sedia, scivola di un dito e si ferma contro la mano di Latta.`)}
    @wait 900
    brando n| Anche a me.
    zaira n| E a me.
    dragan f| A me *moltissimo!*
    doraX n| Che cosa?
    genoLt n| Come ha mangiato oggi. Che cosa pensa. Se si è messo la sciarpa.
    doraX n| Ah. Ma quello è ovvio.
    @wait 800
    | Teo si siede. Ha il naso sporco, gli occhiali appannati, e ventiquattro persone che gli passano il pane tutte insieme.`);
}
async function chiede(C) {
  await palco(C, 'chiede'); C.music('memoria'); await C.fade(0, 1000); await D(C, `| Teo mette la mano sulla busta. Non la apre. ${se('Si volta verso Latta, quello di oggi, che sta contando i cucchiai.', 'Si alza, attraversa la locanda, e si ferma davanti alla sedia vicino alla finestra.')}
    teoPa n| La domanda non l'ho mai fatta. Ho fatto finta che fosse un'altra cosa. Adesso la faccio.
    @wait 900
    teoPa t| Quando venivo la sera, e parlavo. *Ti importava?*
    @wait 1500
    @sfx bolt ; flash
    | La trentesima lampadina non è come le altre. Fa luce come la fa un fanale di bicicletta, in una discarica, di notte.`); S.flags.lucPa = 4;
  await C.fade(1, 700); await palco(C, 'prima'); await C.fade(0, 1200); await D(C, `| È sera. È la prima. C'è un automa seduto fra i rottami, senza un braccio, con un nido di topi nella bobina. C'è un ragazzo più basso, coi capelli arancioni.
    teo n| Be', io sono Teo. Non che ti importi.
    @wait 800
    | Il ragazzo si volta, per cercare il cacciavite. Ce l'ha in mano. Dietro la sua schiena, nel petto dell'automa, si accende una luce. Piccola. *Così.*
    @wait 1000
    latta n| IMPORTA.
    @emote teo ! ; wait 900
    | Quella volta non si era voltato. Questa volta sì. È la stessa sera, solo che adesso la guardano in due.
    @wait 700
    teo s| ...
    teo n| Hai detto qualcosa?
    latta f| IMPORTA. LO DICO DA STAMATTINA. NON AVEVO ANCORA UNA BOCCA.`);
  await C.fade(1, 900); await palco(C, 'chiedeB'); C.music('speranza'); await C.fade(0, 1100); await D(C, `| La locanda è tornata com'era. Sulla tavola la busta è aperta, e non l'ha toccata nessuno. Sulla scheda c'è la stessa parola.
    ${se(`teoPa t| Tutte le sere.
    latta n| TRENTA SU TRENTA. ANCHE LA SETTE, QUANDO HAI PARLATO SOLO DI BULLONI.
    teoPa r| Quella era *interessante!*
    | Ride. Con il grugnito in mezzo.
    latta f| DODICIMILA E UNO.
    lattaUf f| GODITELE. DOPO SONO DI PIÙ.`, `teoPa t| Tutte le sere.
    @wait 900
    teoPa t| Allora adesso tocca a me. Quella sera non avevo cenato, Latta. Ti ho detto di sì perché volevo che stessi tranquillo.
    @wait 1100
    | Latta è seduto vicino alla finestra, con il suo sole di domani già pronto. Non dice niente. Non c'è bisogno: è già scritto.
    teoUf t| Io questa cosa non gliel'ho mai detta.
    teoPa n| Adesso sì.
    | L'uomo ci pensa. Poi ride, con un grugnito in mezzo. È la prima volta che il ragazzo lo sente da fuori. È una risata bellissima, e non lo sapeva.`)}`);
}
async function chiusura(C, v) {
  await C.fade(1, 900); await palco(C, 'saluti'); C.music('ninna'); await C.fade(0, 1100); S.flags.lucPa = 4;
  await D(C, `| ${v === 2 ? 'Trenta.' : 'Quando qualcuno alza gli occhi, le lampadine sono trenta. Nessuno ha visto accendersi l\'ultima.'} Dora, quella di mezzo, le conta. Poi va dalla parte sua della porta, e gira un cartello.
    | «*${['Si riceve il giovedì', 'Chiuso. Siamo a cena', 'Tutto appaiato. Grazie'][v]}*.»
    doraUf ${v === 2 ? 't' : 'f'}| ${['Una volta alla settimana. Le altre sere le passiamo a casa. L\'ho *chiesto*, e ha detto che va bene.', 'Se qualcuno bussa, gli diamo un piatto. Poi si vede.', 'Non c\'è più nessuno seduto. È la prima volta. Non so che cosa si fa, dopo.\n    vera n| Si va a casa. Statisticamente, il mattino dopo c\'è qualcos\'altro.'][v]}
    @wait 700
    | La signora anziana si toglie il guanto. ${v === 2 ? 'L\'altra si toglie il suo. Li mettono vicini, sul tavolo storto. Sono uguali. Uno ha una bruciatura sul pollice, e l\'altro da stasera non se la farà.' : 'Lo appoggia sul tavolo storto. Non scivola.'}
    vecUf n| Io quaranta anni fa... no. Fra. Insomma. Vi avrei risparmiato un sacco di calzini.
    doraX n| Torni a giocare?
    vecUf f| Conta tu. Fino a cento. Senza guardare.
    @wait 500
    doraX c| Uno. Due. Tre...`);
  C.vanish('vecUf'); await C.wait(500); C.vanish('doraUf'); await C.wait(500); C.vanish(V() ? 'lattaUf' : 'teoUf'); C.sfx('door'); await C.wait(700); for (const id of ['porta', 'quadro']) { const p = C.W.stage.prop(id); if (p) C.W.stage.props = C.W.stage.props.filter(q => q !== p); }
  await D(C, `| Quando arriva a cento, fra i barattoli e la libreria c'è un muro.
    @wait 600
    doraX n| Si nascondono *benissimo*.
    @wait 900
    doraX f| Ma so quanto ci metto. Trentatré anni.`);
  await C.fade(1, 900); await palco(C, 'fine'); await C.fade(0, 1200); await D(C, `| È tardi. I piatti sono lavati, meno uno, che è quello di Genoveffa e va riportato. ${v ? 'Sul chiodo vuoto, fra i cartellini, adesso ce n\'è uno.' : 'Sul muro il chiodo di Teo è ancora vuoto. Lui sa perché, e basta.'}
    ${v ? '| C\'è una parola cancellata tante volte. Sotto, con la matita da falegname, qualcuno l\'ha riscritta: «*Importa*».' : ''}
    ${se(`latta n| HAI GIÀ CENATO?
    teoPa r| Eri *lì!*
    latta n| LO SO. MI PIACE CHIEDERLO.
    @wait 800
    teoPa n| Sì. Ho cenato.
    @wait 600
    teoPa n| E tu, com'è andata oggi?
    @emote latta !
    @wait 1200
    | Latta ci mette un po'. È una domanda che non gli aveva mai fatto nessuno.
    latta f| SIEDITI. È UNA COSA LUNGA.`, `| Teo prende una sedia, e la mette vicino a quella della finestra.
    teoPa n| Allora. Sì, ho cenato. Stufato. Poi c'era un mucchio alto come la casa, e il capitano si è tenuto un remo.
    @wait 700
    teoPa n| E ho conosciuto uno. Ha il naso come il mio. Sta bene. Mi pareva che ci tenessi a saperlo.
    @wait 1000
    | Racconta fino a tardi. A un certo punto si addormenta, con la testa contro un braccio di latta venuto storto. Qualcuno, passando, gli mette addosso una coperta. Brando dice che non è stato lui.`)}`.replace(/\n\s*\n/g, '\n'));
  await C.fade(1, 1200); await C.card('Cose spaiate', `Fine: ${storia('spai5').fini[v]}`, 4800);
  const w = visti(); w.spaiate = { ...w.spaiate, mondo: S.flags.mondo, c5: v }; scrivi(w); chiudi('spai5', v); set('finita'); S.obj = ''; C.save(); C.theEnd();
}
// ================================================================ Chiacchiere
export const brandoN = () => [[`brando n| Il tavolo resta storto. Ho deciso.`, `brando n| Una volta avevo paura delle tavole lunghe. Pensavo sempre a chi mancava. ${scelta('c2') === 0 ? 'Adesso ogni tanto arriva un pane.' : 'Adesso so che uno, almeno, ha una figlia che si chiama come un mestolo.'}`], [`brando n| Dora ha ragione, sulle sedie. Dora ha *sempre* ragione. È faticosissimo.`], [`brando n| Lo stufato non è mio. L'ho assaggiato. Devo stare un momento da solo.`], [`brando n| Se la porta non si apre, si cena lo stesso. Se si apre, si cena in di più.`], [`brando n| Diciotto coperti. Ventiquattro persone. Ho smesso di contare e ho tagliato altro pane.`]][atto()];
export const veraN = () => [[`vera n| Trentatré anni. Mi hanno trovata uguale. Ho sbagliato qualcosa, oppure ho fatto benissimo.`], [`vera n| Le sere brutte non fanno meno luce di quelle belle. Ho controllato. Conta solo che fossero in due.`], [`vera n| Ventitré. Ne mancano sette. Non dico niente. Sto dicendo un numero.`], [`vera n| Ventinove. La trentesima è nella tua tasca. La busta, intendo.`], [`vera f| Mi hanno chiesto se si può cenare tutti insieme senza modulo. Ho detto di sì. Mi sono sentita *potente*.`]][atto()];
export const doraN = () => [[`doraX n| Io da grande vinco sempre a nascondino. Me l'ha detto la dottoressa. Però ha fatto una faccia strana.`], [`doraX n| Al calzino a righe ho detto che l'altro arriva. Non lo so se è vero. Però adesso dorme.`], [`doraX n| La signora col piatto mi ha chiesto se avevo mangiato. Mi piace.`], [`doraX n| Il Mucchio non era cattivo. Era tanti.`], [`doraX f| Quella vecchia sa tutti i miei nascondigli. Non vale. Però sono buoni.`]][atto()];
export const lattaN = () => [[`latta n| HO PREVISTO CHE LA APRIRAI ALLE OTTO E QUARANTA. PRIMA AGGIUSTERAI SEI COSE CHE FUNZIONANO.`], [`latta n| LE POSATE SONO DRITTE. BRANDO LE STORCE. IO LE RADDRIZZO. È UNA CONVERSAZIONE.`], [`latta n| CONOSCO QUEI PASSI. QUARANTADUE. ZOPPICA DAL SESSANTESIMO, QUINDI MAI.`], [`latta n| MANCANO CENTODIECI SECONDI ALLE OTTO. CENTONOVE.`], [`latta n| HO CONOSCIUTO ME STESSO. ABBIAMO DISCUSSO DI VITI.`]][atto()];
export const biceN = [`bice n| Il capitano è arrivato in orario. L'ho segnato con la penna rossa.`]; export const nivesN = [`nives n| Sette calzini mi hanno morsa. Non so come si scrive, sulla scheda. «Lana», ho messo.`]; export const sinN = [`sinPa n| Bella finestra. Cigola a sette dita dalla fine. No, non l'aggiusti: è utile.`];

// Chi è venuto dalla porta: si può parlare con loro prima di mettersi a tavola
export const doraUfN = [`doraUf n| Di là è sempre giovedì. Qui che giorno è?\nteoPa n| Giovedì.\ndoraUf t| ...Ah. Allora si somiglia.`]; export const vecUfN = [`vecUf n| Sto seduta. Sto *imparando*. Non mi parlare, che perdo il conto di quanto è bello.`];
export const capoN = () => V() ? [`lattaUf n| HAI ANCORA LA BUSTA CHIUSA. È COMPRENSIBILE. PESA COME UNA BUSTA VUOTA.`] : [`teoUf n| Non ti dico che cosa c'è scritto.\nteoPa n| Non te l'ho chiesto.\nteoUf f| Lo so. Per trentatré anni non l'ho chiesto neanch'io.`];
