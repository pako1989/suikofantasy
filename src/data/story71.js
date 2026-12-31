// Sette giorni di polvere: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Otto carri attraversano la Marca in sette giorni. Odilia Bellandi, ruotaia, corre al posto di suo padre, che in diciannove corse è arrivato diciannove volte penultimo: se vince la borsa, salva la bottega.
// Che cos'è davvero la corsa: una semina. I sacchi della zavorra hanno un buco cucito apposta, e dentro c'è grano. La Compagnia dei Grani vieta di seminare dove non vuole lei; la strada, però, non è di nessuno.
// Chi arriva ultimo non è lento: passa per ultimo, con le ruote rigate, e copre i semi prima che li mangino i corvi. Vespina lo fa da ventidue anni. Arduino, penultimo, le rompeva la terra davanti.
// Quest'anno Vespina si fa male alla quinta tappa. O qualcuno arriva ultimo al posto suo, o fino al traguardo non crescerà niente. E la borsa la prende chi arriva primo.
// A che punto si è in S.flags.attoSg (0-3), cose viste in visSg (t<atto><chi>: con chi si è parlato), i posti delle corse in postiSg, i pezzi montati in montaSg, finale in finSg. La corsa è src/corsa.js.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { corsa } from '../corsa.js';

export const PALCHI71 = {};
const palco = async (C, id, ms = 500) => { await PALCHI71[id](C); await C.fade(0, ms); };
export const NOMI71 = { odiliaSg: 'Odilia', arduinoSg: 'Arduino', morenoSg: 'Moreno', amnerisSg: 'Amneris', vespinaSg: 'Vespina', orsolanSg: 'Cavalier Orsolan', renierSg: 'Ispettore Renier', baioccoSg: 'Sor Baiocco', zannoneSg: 'Zannone', zannettoSg: 'Zannetto', bimboSg: 'Bambino', guardiaSg: 'Uomo della Compagnia', bandito71Sg: 'Bandito' };
const F = k => S.flags?.[k];
export const attoSg = () => F('attoSg') || 0, vistoSg = k => !!F('visSg')?.[k], postiSg = () => F('postiSg') || [];
export const OBIETTIVI71 = ['Vai al tuo carro, quando sei pronta per la partenza', 'Vai al tuo carro, quando sei pronta per la tappa del fango', 'Vai al tuo carro, quando sei pronta per la salita', 'Vai al fuoco, quando hai deciso come correre domani'];
// La terza strada vuole sapere tre cose: che cosa dice la regola, che cosa c'è nel sacco, e che cosa pensa Amneris del vincere
export const TRE71 = ['regola', 'sacco', 't3amnerisSg'], saTre71 = () => TRE71.every(vistoSg);
const TRE = ['odiliaSg', 'morenoSg', 'amnerisSg'], lotta = async (C, id, chi = TRE) => { S.party = [...chi]; healAll(); await C.battle(id); S.party = ['odiliaSg']; healAll(); };

// ---------------------------------------------------------------- Le corse
export const HO = [['strette', 'larghe', 'rinforzato', 'balestra', 'cavalli', 'muli'], ['strette', 'larghe', 'rinforzato', 'balestra', 'leggero', 'cavalli', 'muli'], ['strette', 'larghe', 'ferrate', 'rinforzato', 'balestra', 'leggero', 'cavalli', 'muli']];
// Chi corre: quanto ci vede, e quanto sa scegliere i pezzi (0 = sempre quelli giusti)
export const RIVALI71 = [{ n: 'Amneris', occhio: .85, sa: 1, col: '#b03a4a' }, { n: 'I fratelli Zanni', occhio: .6, sa: 3, col: '#d87a2a' }, { n: 'Il numero due', occhio: .7, sa: 4, col: '#3f7a5a' }, { n: 'Il numero tre', occhio: .6, sa: 6, col: '#4a6a9a' }, { n: 'Il numero cinque', occhio: .5, sa: 8, col: '#7a5a8a' }, { n: 'Il numero sei', occhio: .45, sa: 10, col: '#8a8a8a' }, { n: 'Vespina', occhio: .3, monta: ['rigate', 'rinforzato', 'muli'], col: '#e8e0cc' }];
export const TAPPE71 = [
  { titolo: 'Prima tappa: la Piana', dice: 'Da Borgo Ruota ad Acquatorta. Quasi tutta terra battuta, con qualche sassata. Che cosa monti?', seme: 712, mix: { '.': 7, s: 2, b: .15 } },
  { titolo: 'Terza tappa: le Risaie', dice: 'Piove da due giorni, e la strada passa in mezzo all\'acqua. Che cosa monti?', seme: 721, mix: { '.': 2.6, f: 6, g: 1, b: .15 } },
  { titolo: 'Quinta tappa: la Sella dei Corvi', dice: 'Su per i tornanti, fra i sassi caduti. Che cosa monti?', seme: 733, mix: { '.': 3, s: 5, '^': .45, b: .25 } },
];
export const FINALE71 = { seme: 747, mix: { '.': 5, r: 4, s: .6, b: .25 } }, SCOPA71 = 4;
const RV = () => RIVALI71.map(r => ({ ...r, rango: r.sa }));
const gara = async (C, i) => { const q = { ...TAPPE71[i], n: 230, ho: HO[i], monta: F('montaSg') || ['larghe', 'rinforzato', 'muli'], rivali: RV(), col: '#c8a03a' }, r = await corsa(q); S.flags.montaSg = r.monta; (S.flags.postiSg ||= [])[i] = r.posto; return r.posto; };
const ultimaGara = async (ultimo) => { const q = { titolo: ultimo ? 'Settima tappa: da ultima' : 'Settima tappa: il rettilineo', dice: ultimo ? 'Le ruote di tuo padre, i muli di Moreno, e nessuna fretta. Bisogna passare dopo tutti gli altri, ma prima del Cavaliere, che chiude la corsa col bastone rosso.' : 'Terra battuta e sabbia di fiume, fino a Portachiara. Chi arriva primo prende la borsa. Che cosa monti?', ...FINALE71, n: 230, ho: ultimo ? ['rigate', 'rinforzato', 'muli'] : HO[2], monta: ultimo ? ['rigate', 'rinforzato', 'muli'] : F('montaSg') || ['larghe', 'rinforzato', 'muli'], rivali: RV().slice(0, 6), col: '#c8a03a', ...(ultimo ? { ultimo: 1, scopa: SCOPA71 } : {}) }; return (await corsa(q)).posto; };
const ORD = ['', 'prima', 'seconda', 'terza', 'quarta', 'quinta', 'sesta', 'settima', 'ottava'];

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE71 = [
  { ruote: ['Nella bottega di suo padre ci sono due ruote larghe con delle righe scavate. Lui dice che è un esperimento venuto male.', `| Appese al muro ci sono due ruote larghe, vecchissime. Sul cerchio qualcuno ha scavato delle righe profonde, come denti di pettine.
      odiliaSg n| (Dieci anni che le vedo lì. Un esperimento venuto male, dice lui.)
      | Ci passa il pollice. Le righe sono lucide. Per essere venuto male, l'ha usato parecchio.`],
    zavorra: ['Ogni carro porta cento chili di zavorra, in un sacco sigillato dal Cavaliere. È vietato aprirlo.', `| Il sacco della zavorra, uguale per tutti: cento chili, col sigillo del Cavaliere.
      | «Articolo 4. Chi apre il sacco è squalificato. Chi chiede che cosa c'è dentro riceve una risposta evasiva.»
      odiliaSg n| (Mio padre diceva sabbia.)
      | Lo scuote. La sabbia, di solito, non fa quel rumore.`],
    albo: ['L\'albo della corsa. Arduino Bellandi: diciannove corse, diciannove volte penultimo. Vespina: ventidue corse, ventidue volte ultima.', `| L'albo della corsa, inchiodato alla porta della stalla. Quaranta edizioni.
      | «Amneris Sauro, prima. Amneris Sauro, prima. Amneris Sauro, prima.» E così per sette righe.
      | Il nome di suo padre bisogna cercarlo in basso. «Bellandi A., penultimo.» Diciannove volte.
      odiliaSg t| (A scuola mi chiamavano così. *La Penultima.*)
      | Sotto di lui, sempre, c'è un'altra riga. «Vespina, ultima.»`] },
  { pane: ['Ad Acquatorta, per la corsa, fanno il «pane della strada»: con il grano che cresce lungo il fosso, e che nessuno ha seminato.', `| Un banco di pagnotte scure, con una ruota incisa sulla crosta. Si mangiano solo nella settimana della corsa.
      bimboSg n| È il pane della strada! Il grano cresce da solo, nel fosso. Lo raccogliamo noi piccoli.
      odiliaSg n| Da solo?
      bimboSg n| Ogni anno. La nonna dice che è la polvere dei carri che porta fortuna.`],
    bilancia: ['Il sacco della zavorra pesava cento chili. Dopo tre tappe ne pesa ottantuno. Sotto c\'è un buco grande come un\'unghia, orlato con cura.', `| La pesa pubblica. Odilia ci mette sopra il sacco, per vedere se il carico è ben diviso.
      | Ottantuno.
      odiliaSg s| (Era *cento*.)
      | Lo rovescia. Sotto, nella cucitura, c'è un buco grande come un'unghia. Non è uno strappo. Ha l'orlo.
      odiliaSg n| (Qualcuno ha cucito un buco.)`],
    fosso: ['Lungo la strada vecchia c\'è una striscia di grano dell\'anno scorso, dritta, larga esattamente come un carro.', `| Di là dal fosso passa la strada vecchia, quella di prima che la corsa cambiasse giro.
      | In mezzo c'è una striscia di stoppie. Va dritta fino all'orizzonte, e poi curva quando curva la strada.
      | Odilia ci si mette a gambe larghe e misura coi passi. Uno e sessanta. È la larghezza di un carro.`] },
  { corvi: ['I corvi vanno dietro alla corsa e beccano la strada. Dietro al carro di Vespina, però, non si ferma nessuno.', `| Sulla strada appena fatta ci sono centinaia di corvi. Camminano nelle tracce dei carri, e beccano.
      odiliaSg n| (Polvere? I corvi mangiano *polvere*?)
      | Più in basso, dove è appena passato il carro numero otto, la terra è pettinata in righe sottili. Lì non c'è un corvo.`],
    otto: ['Il carro di Vespina ha le ruote larghe e rigate, come quelle appese al muro in bottega. Le ha fatte Arduino.', `| Il carro numero otto. Ha una tenda di merletto, una caffettiera e le ruote coperte di terra fresca.
      | Odilia gratta via il fango da un cerchio. Sotto ci sono delle righe. Profonde, come denti di pettine.
      odiliaSg s| (Queste le ha fatte *lui*.)
      | Sul mozzo c'è il marchio della bottega, e un numero. «19 di 19».`],
    divieto: ['Un cartello della Compagnia dei Grani: «Vietato seminare. Terra di proprietà». È piantato di qua e di là dalla strada, ma non sulla strada.', `| Un cartello nuovo, ogni cento passi. «Compagnia dei Grani. Vietato seminare. Terra di proprietà.»
      | Ce n'è uno a destra della strada e uno a sinistra. In mezzo passa la corsa.
      odiliaSg n| (Sulla strada niente. Chi vuoi che semini una *strada*?)`] },
  { regola: ['Articolo 31: se più carri tagliano il traguardo insieme, la borsa si divide in parti uguali. Non è mai successo.', `| Il regolamento della corsa, quaranta pagine. Il Cavaliere lo fa appendere a ogni tappa, e non lo legge mai nessuno.
      | «Articolo 12. Nessuna autorità può fermare un carro in gara.»
      | «Articolo 31. Se più carri tagliano il traguardo insieme, la borsa si divide in parti uguali.»
      | Accanto al 31, a matita, una mano ha scritto: «Magari!». È la calligrafia di suo padre.`],
    sacco: ['Nella zavorra c\'è grano da semina. La corsa lo sparge, e l\'ultimo carro lo copre.', `| Odilia rompe il sigillo del suo sacco. Articolo 4, squalificata. Ci infila la mano.
      | È grano. Piccolo, scuro, di quello vecchio che non si vede più da nessuna parte. Le scorre fra le dita, e fa il rumore di quando era bambina.
      odiliaSg s| (Quaranta corse. Otto carri. Cento chili.)
      | Le viene da fare il conto, e poi non lo finisce.`],
    lettera: ['Arduino le ha mandato una lettera alla sesta tappa: «Se la vecchia sta bene, corri per vincere. Se no, guarda sul fondo del carro».', `| Una lettera, arrivata prima di loro. La calligrafia pende da una parte, come tutto quello che fa suo padre.
      | «Odilia. Se la vecchia sta bene, corri per vincere, che sei più brava di me. Se no, guarda sul fondo del carro.»
      | Sul fondo del carro, sotto la coperta, ci sono le due ruote appese al muro. Lui le ha caricate la notte della partenza. Con una gamba rotta.`],
    stivali: ['I banditi della Sella portavano stivali nuovi, tutti uguali, col marchio della Compagnia dei Grani. E non volevano i soldi: volevano un sacco.', `| Uno dei banditi, scappando, ha perso uno stivale. È nuovo, e ben ingrassato.
      | Dentro c'è un timbro. «Compagnia dei Grani. Taglia 43.»
      odiliaSg n| (Banditi in uniforme. E hanno lasciato la cassa, per prendere la zavorra.)`] },
];
// ---------------------------------------------------------------- Chi c'è in giro: a la prima volta, b le altre
export const GENTE71 = [
  { arduinoSg: { a: `| Suo padre è seduto su una botte, con la gamba steccata su un'altra botte.
      arduinoSg n| Le briglie corte in curva. E se vedi la Vespina che resta indietro, tu lasciala indietro.
      odiliaSg n| Papà. Io voglio *vincere*.
      arduinoSg n| Lo so. È una cosa bella, vincere. Me l'hanno raccontata.
      odiliaSg a| Se arrivo penultima ci portano via la bottega.
      | Lui apre la bocca, poi si gratta il gesso.
      arduinoSg n| Corri come sai tu.`, b: `arduinoSg n| Le briglie corte. Il resto te lo dico quando torni.` },
    baioccoSg: { a: `baioccoSg n| Quattromila corone, signorina Bellandi. Fra sette giorni. O la bottega.
      odiliaSg n| La borsa della corsa è di quattromila.
      baioccoSg n| Che combinazione.
      | Guarda le ruote appese al muro come se avessero già il cartellino.
      baioccoSg n| Suo padre mi ha sempre pagato con un anno di ritardo. Arriva tardi dappertutto, quell'uomo.`, b: `baioccoSg n| Io porto la cassa e la bilancia. Lei porti le corone.` },
    amnerisSg: { a: `| Amneris Sauro, sette vittorie di fila. Sta controllando i finimenti col fiato, come si pulisce uno specchio.
      amnerisSg n| Bellandi. Come *quel* Bellandi?
      odiliaSg n| Sua figlia.
      amnerisSg n| Una volta mi si ruppe un mozzo, sulla Sella. Si fermò, me lo rifece in un quarto d'ora e mi disse: «Vada, vada». Vinsi per un quarto d'ora.
      amnerisSg n| Non ho mai capito se era molto buono o molto scemo.`, b: `amnerisSg n| Cerca di starmi dietro. Vedrai un sacco di polvere.` },
    vespinaSg: { a: `| La concorrente numero otto ha settantun anni e sta facendo il caffè.
      vespinaSg f| Tu sei l'Odilia! Ti ho vista alta così. Lo vuoi un caffè?
      odiliaSg n| Partiamo fra poco. Lei non prepara il carro?
      vespinaSg n| A fare che? Il segreto per arrivare ultimi è non agitarsi.
      odiliaSg n| ...È lei, quella che arriva sempre ultima.
      vespinaSg r| Ventidue volte! Ci vuole *costanza*.`, b: `vespinaSg f| All'arrivo il caffè lo trovi pronto. Freddo, ma pronto. No, aspetta: arrivo dopo io.` } },
  { amnerisSg: { a: () => `amnerisSg n| ${postiSg()[0] === 1 ? 'Mi sei arrivata davanti. Non succedeva da sette anni. Mi hai fatto dormire malissimo, grazie.' : 'Non guidi male. Guidi come una che pensa alle ruote. Bisogna pensare alla strada.'}
      odiliaSg n| Che cosa ci fai, con tutte le borse che hai vinto?
      amnerisSg n| La prima la mandai a casa. La seconda pure. Alla terza mi scrissero che stavano bene così.
      | Alza le spalle. Il fango, su di lei, sembra scelto.
      amnerisSg n| Da allora le conto. Basta che non smetto.`, b: `amnerisSg n| Domani acqua fino al mozzo. Dormi.` },
    morenoSg: { a: `| Il cugino Moreno parla con i muli. Con le persone, quando finiscono i muli.
      morenoSg n| Gina dice che sei nervosa.
      odiliaSg n| Gina è un mulo.
      morenoSg n| Infatti non ha usato la parola «nervosa».`, b: `morenoSg n| Gina e Pina ringraziano per la biada. Gina ha detto altro, ma lo traduco male.` },
    zannoneSg: { a: `zannoneSg n| Noi Zanni giochiamo pulito. Chi dice che stanotte eravamo intorno alle tue ruote con una lima, mente.
      odiliaSg n| Nessuno ha detto niente.
      zannettoSg s| Ha parlato di una lima!
      zannoneSg n| Hai parlato *tu* di una lima.
      zannettoSg n| No, tu. Io ho la sega.`, b: `zannettoSg n| Volevo chiedere: se uno trovasse una sega, è sua?` },
    vespinaSg: { a: `| Vespina è arrivata col buio, quando gli altri dormivano. Ha già il caffè sul fuoco.
      vespinaSg n| È bella Acquatorta, eh? Ventidue anni fa qui mangiavano ghiande. Adesso senti che profumo.
      odiliaSg n| Che cos'è cambiato?
      vespinaSg n| Mah. Passa la corsa.`, b: `vespinaSg f| Vai a dormire, figlia. Io resto a guardare il fuoco. Ho tutta la strada davanti.` } },
  { orsolanSg: { a: `| Il Cavalier Orsolan ha fondato la corsa quarant'anni fa. Porta ancora la fascia della prima edizione, e ci sta dentro a fatica.
      orsolanSg n| Signorina Bellandi. Una gara onesta, la sua. Suo padre lo sa?
      odiliaSg n| Perché proprio questa strada, Cavaliere? È la più lunga.
      orsolanSg n| Perché le altre erano di qualcuno.
      | Sorride, e se ne va prima della domanda dopo.`, b: `orsolanSg n| Articolo 4, signorina. Glielo dico perché la vedo guardare il sacco.` },
    renierSg: { a: `| Un uomo in grigio prende appunti accanto alla strada. Ha un cappello buono e gli stivali nuovi.
      renierSg n| Renier, Compagnia dei Grani. Sono un appassionato.
      odiliaSg n| Di corse?
      renierSg n| Di *grano*. Lo sa che nella Marca si può seminare solo quello che vendiamo noi, dove diciamo noi? È per il bene di tutti. Eppure, lungo questa strada, qualcuno...
      | Chiude il taccuino.
      renierSg n| Se le capitasse di vedere qualcosa, la Compagnia è generosa. Quattromila corone, per esempio.`, b: `renierSg n| Quattromila. È una cifra che le dice qualcosa, mi pare.` },
    vespinaSg: { a: `vespinaSg n| Domani si sale. Le mie ginocchia lo sanno da ieri.
      odiliaSg n| Vespina, perché non molla? Potrebbe stare a casa.
      vespinaSg n| A casa c'è la sedia. La sedia è una gran brutta strada: non arriva da nessuna parte.
      | Butta i fondi del caffè nella polvere, e li copre col piede. Lo fa senza guardare.`, b: `vespinaSg n| Tuo padre, sulla Sella, mi stava sempre davanti di cento passi. Così, diceva, la terra la trovavo già smossa.` },
    morenoSg: { a: `morenoSg n| Per la salita ti ho messo da parte i cerchi di ferro. E Pina si è offerta volontaria.
      odiliaSg n| Davvero?
      morenoSg n| No.`, b: `morenoSg n| Se senti fischiare in cima, non è il vento. Lassù ci sono i banditi, dicono.` } },
  { vespinaSg: { a: `| Vespina è stesa sul suo carro, con un braccio al collo. Il caffè lo fa Moreno, e lei soffre anche per quello.
      vespinaSg t| Il braccio guarisce. È che senza braccio non si tengono i muli. E senza i muli domani dietro non passa nessuno.
      odiliaSg n| Dietro a che cosa?
      vespinaSg n| ...Tuo padre non te l'ha detto. Quel benedetto uomo.
      odiliaSg n| Me lo dica lei.
      vespinaSg n| Apri il sacco, figlia. Io ho giurato di non dirlo. Mica di non fartelo *vedere*.`, b: `vespinaSg n| Ventidue anni. Non ho mai saltato neanche un metro.` },
    amnerisSg: { a: `amnerisSg n| Domani ti batto, lo sai.
      odiliaSg n| E dopo?
      | Amneris ci mette un po'.
      amnerisSg n| Dopo c'è un signore con la fascia che mi dà una coppa. In casa ne ho sette. Ci tengo le cipolle.
      amnerisSg t| Sulla Sella, quando sono scesa ad aiutarvi, ho perso venti minuti. Sono stati i venti minuti migliori della corsa. Non dirlo in giro.`, b: `amnerisSg n| Se hai un'idea più divertente di vincere, sono tutta orecchie. Dico davvero.` },
    zannoneSg: { a: `zannoneSg n| Noi Zanni abbiamo votato. Due a zero. Domani si gioca pulito.
      odiliaSg n| Che cosa vi ha convinti?
      zannoneSg n| La vecchia ci ha dato il caffè. Dopo la lima, la sega e tutto quanto.
      zannettoSg t| E la torta.`, b: `zannettoSg n| Se servono due che non sanno guidare, noi ci siamo.` },
    renierSg: { a: `renierSg n| Domattina, prima della partenza, apro un sacco. Ho il mandato della Compagnia.
      odiliaSg n| Articolo 12. Nessuna autorità ferma un carro in gara.
      renierSg n| In gara. Ma alle sei di mattina, signorina, la gara è *ferma*.
      | Le porge un biglietto. Quattromila corone, già firmate.
      renierSg n| Oppure me lo dà lei, e io mi alzo più tardi.`, b: `renierSg n| Il biglietto lo tenga. Non scade.` } },
];
export const genteSg = n => Object.keys(GENTE71[n]);

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'bottega', 800);
  await D(C, `
    | La notte prima della Corsa della Polvere, Arduino Bellandi cade da una scala alta quattro gradini, e si rompe una gamba in due punti.
    arduinoSg n| Ritirati. Scrivi al Cavaliere che quest'anno il numero sette non parte.
    odiliaSg n| Il numero sette parte. Lo guido io.
    arduinoSg s| Tu le ruote le *fai*.
    odiliaSg n| Allora saprò dove sono.
    | Sul tavolo c'è una cambiale da quattromila corone. Stanno tutti e due attenti a non guardarla.`);
}
// ---------------------------------------------------------------- Le tappe
const posto = p => p === 1 ? 'Prima. Il nome Bellandi, scritto in cima, sembra un errore di stampa.' : p < 4 ? `${ORD[p][0].toUpperCase() + ORD[p].slice(1)}. In diciannove corse, suo padre così in alto non c'era mai stato.` : p < 7 ? `${ORD[p][0].toUpperCase() + ORD[p].slice(1)}. C'è ancora strada, dice Moreno. Lo dice ai muli.` : 'Penultima. Un signore anziano, all\'arrivo, si toglie il cappello: «Tale e quale a suo padre».';
export async function tappa1(C) {
  await palco(C, 'partenza');
  await D(C, `
    orsolanSg n| Concorrenti! Sette giorni, sette tappe, otto carri! Vi ricordo il regolamento!
    zannettoSg n| *Di nuovo?*
    orsolanSg n| Non si bara, non si apre il sacco, e nessuno si ferma se non per aiutare! *Pronti?*
    vespinaSg f| Andate pure avanti, cari.`);
  const p = await gara(C, 0);
  await palco(C, 'campo1', 700);
  await D(C, `
    | ${posto(p)}
    | La seconda tappa è una strada dritta sotto la pioggia, e non la ricorderà nessuno. La sera si accampano ad Acquatorta.
    @sfx scricchiolio
    | Verso le due di notte, qualcuno lima qualcosa.
    zannoneSg n| Piano! Sveglierai i muli.
    zannettoSg n| Sto facendo piano. È la *lima* che è rumorosa.
    odiliaSg n| Buonasera.
    zannoneSg s| ...Stavamo controllando che nessuno ti limasse le ruote.
    odiliaSg n| Con una lima.
    zannettoSg d| Fratello, ci ha scoperti. Piano B!
    zannoneSg n| Qual era il piano B?
    zannettoSg n| *Botte.*
    amnerisSg a| È mezz'ora che sento limare. Io, senza dormire, divento una brutta persona.`);
  await lotta(C, 'zanniSg');
  await palco(C, 'campo1');
  await D(C, `
    | Quando finisce, sono quasi tutti svegli. Vespina arriva solo adesso, col suo carro, e mette su il caffè anche per gli Zanni.
    zannettoSg t| Perché è gentile con noi?
    vespinaSg f| Perché siete tutti storti, poverini. Zucchero?`);
}
export async function tappa2(C) {
  const p = await gara(C, 1);
  await palco(C, 'arrivo2', 600);
  await D(C, `
    | ${posto(p)}
    | Sono coperti di fango fino alle ciglia. Amneris scende dal carro e le guarda le ruote, invece della faccia.
    amnerisSg n| Chi ti ha insegnato a montarle così?
    odiliaSg n| Il penultimo.
    | La quarta tappa sono otto ore di vento. La sera si dorme ai piedi della Sella dei Corvi.`);
}
export async function tappa3(C) {
  const p = await gara(C, 2);
  await palco(C, 'sella', 600);
  await D(C, `
    | ${posto(p)} Ma in cima non c'è nessuno a segnarlo.
    @sfx fischio
    morenoSg s| Dietro! Hanno fermato la Vespina!
    | Più in basso, sull'ultimo tornante, quattro uomini col fazzoletto sul viso sono intorno al carro numero otto. La cassa dei soldi l'hanno spostata per far posto. Stanno tirando giù la *zavorra*.
    vespinaSg a| Giù le mani! È regolamentare!
    @sfx smash
    | Il sacco cade. Vespina gli va dietro.
    odiliaSg s| *Vespina!*
    amnerisSg a| Reggetemi i cavalli. No. Reggeteveli da soli, i cavalli!`);
  await lotta(C, 'sellaSg');
  await palco(C, 'sellaG');
  await D(C, `
    | I banditi scappano a piedi, a mani vuote. Uno ha uno stivale solo.
    vespinaSg t| È il braccio. Non ditelo al Cavaliere, che mi manda a casa.
    amnerisSg n| È rotto.
    vespinaSg n| È *appoggiato male*.
    | Odilia le lega il braccio con la cinghia di un mulo. Poi si accorge che la vecchia non guarda il braccio. Guarda la strada, dietro. I corvi stanno già scendendo.
    vespinaSg t| Ventidue anni. Mancava così poco.`);
}
// ---------------------------------------------------------------- L'ultima notte, e l'ultima tappa
export async function tappa4(C) {
  await palco(C, 'fuoco');
  await D(C, `
    ${vistoSg('sacco') ? `| Odilia apre la mano sul fuoco acceso. Sul palmo ci sono sette chicchi di grano.
    odiliaSg n| La corsa è una semina.` : `vespinaSg n| Allora non l'hai aperto. Vieni qua, testarda. Dammi la mano.
    | Le mette sul palmo sette chicchi di grano.
    odiliaSg s| ...La corsa è una *semina*.`}
    orsolanSg n| Quarant'anni fa la Compagnia comprò tutti i campi, e disse chi poteva seminare. Ma le strade non le aveva comprate. Le strade non sono di nessuno.
    orsolanSg n| Otto carri, un sacco col buco, e tanta polvere, che non si vede cadere niente. Il resto è folclore.
    vespinaSg n| Però il seme, se resta sopra, se lo mangiano i corvi. Ci vuole uno che passi per ultimo, piano, e lo copra.
    odiliaSg s| Lei non arriva ultima. Lei passa *dopo*.
    vespinaSg f| Eh! Lo dicevo, io, che eri sveglia.
    odiliaSg t| E mio padre?
    vespinaSg n| Lui mi rompeva la terra davanti. Penultimo. Diciannove volte. Una volta poteva vincere: ce l'aveva lì, il traguardo. Si fermò a guardare un fiore finché non passarono tutti.
    @wait 700
    odiliaSg t| Me lo ricordo, quel giorno. Non gli ho parlato per una settimana.`);
  await palco(C, 'sei', 600);
  await D(C, `
    | Alle sei meno dieci, l'ispettore Renier arriva con la carta bollata e cinque uomini. Uno zoppica: ha uno stivale solo.
    renierSg n| Quel sacco, per favore.
    orsolanSg n| La corsa parte alle sei!
    renierSg n| E sono le sei meno dieci. Il suo articolo 12 dorme ancora, Cavaliere.
    amnerisSg n| Quanto ci vuole per arrivare alle sei?
    morenoSg n| Gina dice: dieci minuti.
    amnerisSg d| Ho fatto cose più lunghe.
    vespinaSg f| Aspettate, che ho il caffè bollente. E un braccio buono.`);
  await lotta(C, 'renierSg', [...TRE, 'vespinaSg']);
  await palco(C, 'seiG');
  await D(C, `
    @sfx bell
    | Suona la campana di Fontasecca. Sei colpi.
    orsolanSg d| *La corsa è in corso!* Articolo 12! Ispettore, lei è sulla carreggiata!
    renierSg a| Io vi aspetto al traguardo. Apro il primo sacco che arriva. Vedremo che cosa c'è dentro.
    odiliaSg n| (Il primo che arriva è *vuoto*. È l'ultimo, che ha visto tutto.)
    | Restano quaranta chilometri. La borsa è in fondo. Il numero otto è fermo, con i muli attaccati e nessuno a cassetta.
    vespinaSg n| Nessuno ti chiede niente, figlia. La bottega è la tua.`);
  const op = ['Correre per vincere', 'Montare le ruote di suo padre, e passare per ultima'], tre = saTre71(); if (tre) op.push('Andare a parlare con gli altri sei');
  const f = S.flags.finSg = await C.choose('Come corre Odilia l\'ultima tappa?', op); await FINALI[f](C);
}
// ---------------------------------------------------------------- I tre finali
const fine = async (C, n, righe) => { await C.wait(500); await D(C, righe.map(r => '| ' + r).join('\n')); chiudi('polvere', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500); await C.card('Fine', storia('polvere').fini[n]); await C.theEnd(); };
const FINALI = [async C => {
  const p = (S.flags.postiSg ||= [])[3] = await ultimaGara(false);
  await palco(C, 'traguardo', 700);
  await D(C, `
    ${p === 1 ? `| Prima. Portachiara grida il suo nome, e il nome è *Bellandi*.
    orsolanSg n| La borsa è sua, signorina. Quattromila.
    amnerisSg n| Bella gara. ...Ora sai com'è.` : `| ${ORD[p][0].toUpperCase() + ORD[p].slice(1)}. La borsa va ad Amneris, che la guarda e poi gliela mette in mano.
    amnerisSg n| È un prestito. Così ho una scusa per farti correre ancora. E una coppa in meno da spolverare.`}
    | L'ispettore apre il sacco. Ci trova un pugno di polvere, e una cucitura fatta bene.
    | Vespina arriva la sera, su un carretto preso a prestito. Non c'era nessuno dietro, stavolta. Ha guardato i corvi per tutta la strada.
    vespinaSg f| Hai corso proprio bene. Tuo padre sarà contento.
    odiliaSg t| Lei che cosa gli dirà?
    vespinaSg n| Che la terra era dura.`);
  await fine(C, 0, ['La bottega è ancora lì, e sull\'insegna adesso c\'è anche il nome di Odilia.', 'In primavera il grano è cresciuto fino alla Sella, e poi basta. Gli ultimi due paesi hanno comprato la farina dalla Compagnia.', 'L\'anno dopo, alla partenza, Odilia ha regalato a tutti un paio di ruote rigate. Il numero otto l\'ha preso lei.']);
}, async C => {
  await ultimaGara(true); (S.flags.postiSg ||= [])[3] = 7;
  await palco(C, 'ultima', 700);
  await D(C, `
    | Passa il traguardo al tramonto, davanti al Cavaliere e dietro a tutti. Le bandierine le stanno già togliendo.
    orsolanSg n| Ultima! *Bellandi, ultima!*
    | Un uomo anziano, sul ciglio, sta per dire qualcosa su suo padre. Poi guarda la strada dietro di lei. È pettinata, riga per riga, fino all'orizzonte. Si toglie il cappello, e non dice niente.
    vespinaSg t| Neanche un corvo.
    odiliaSg f| Neanche uno.
    baioccoSg n| Signorina. Le quattromila?
    | Odilia gli dà le chiavi della bottega. Le ha già in mano, non le deve cercare.`);
  await palco(C, 'casa', 800);
  await D(C, `
    arduinoSg n| Allora? A che posto?
    odiliaSg n| Ultima.
    | Suo padre non dice niente. Si toglie gli occhiali e li pulisce. Ci mette tanto.
    arduinoSg t| Io ero solo penultimo.
    odiliaSg f| Lo so. Io ho più talento.`);
  await fine(C, 1, ['In aprile, da Fontasecca a Portachiara, è spuntata una striscia verde larga un metro e sessanta, lunga quaranta chilometri.', 'A luglio i paesi della strada hanno portato a sor Baiocco quattromila corone. In pagnotte. Ci ha messo due anni a mangiarle.', 'La bottega l\'hanno riaperta sul carro. Ha le ruote, dice Odilia: era ora.']);
}, async C => {
  await palco(C, 'patto', 600);
  await D(C, `
    odiliaSg n| Articolo 31. Se arriviamo insieme, la borsa si divide.
    zannoneSg n| Per otto? Fa... fa... meno.
    odiliaSg n| Cinquecento a testa. E se andiamo in fila larga, piano, con le ruote sporche, copriamo tutta la strada. Non una striscia: *tutta*.
    | Nessuno parla. Guardano Amneris. Sette vittorie di fila, e oggi sarebbe l'ottava.
    amnerisSg n| Mi stai chiedendo di arrivare *pari* con due che si sono limati le ruote da soli.
    zannettoSg n| È successo una volta!
    amnerisSg f| ...Mi servirà un posto per le cipolle nuove. Va bene. Chi porta il numero otto?
    vespinaSg f| Lo porta il mio braccio buono. Moreno, tu fai l'altro.`);
  (S.flags.postiSg ||= [])[3] = 1;
  await palco(C, 'insieme', 900);
  await D(C, `
    | Otto carri, uno accanto all'altro, da un fosso all'altro. Vanno al passo. A mezzogiorno Vespina passa il caffè da un carro all'altro senza scendere.
    | A Portachiara la gente aspetta un vincitore. Arriva un muro di polvere, e dentro qualcuno canta malissimo.
    morenoSg n| È Gina.
    @sfx bell
    orsolanSg s| Insieme... *Insieme!* Articolo 31! In quarant'anni... scusate. Mi è entrata la polvere negli occhi.
    renierSg a| Il primo che arriva! Apro il sacco del *primo* che arriva!
    amnerisSg n| Prego. Quale?
    | L'ispettore guarda gli otto carri. Poi guarda la gente, che si è avvicinata un poco. Otto sacchi, otto cuciture, e tutta Portachiara che mangia pane della strada da quando è nata.
    renierSg n| ...Sono un appassionato di corse. L'ho già detto?`);
  await palco(C, 'casa', 800);
  await D(C, `
    arduinoSg n| Allora? A che posto?
    odiliaSg f| Prima. Penultima. Ultima. Dipende da come la leggi.
    | Gli racconta dell'articolo 31. Lui ride così forte che si fa male alla gamba.
    arduinoSg r| *Magari!* L'avevo scritto a matita, guarda te.`);
  await fine(C, 2, ['Cinquecento corone non bastavano. Sor Baiocco ne voleva altre tremilacinquecento. Glieli ha messi Amneris: aveva sette borse, e non sapeva che farsene.', 'In primavera la strada di Portachiara non si vedeva più. Hanno dovuto farne una nuova, accanto.', 'Quella vecchia la chiamano ancora la Corsa. Si miete a luglio, tutti in fila, e non vince nessuno.']);
}];
export const passi71 = [tappa1, tappa2, tappa3, tappa4];
