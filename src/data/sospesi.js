// Gli incarichi accettati e mai finiti: chi aspettava si è arrangiato, e più avanti lo racconta. Nessun rimprovero e nessun premio. ATTENZIONE: contiene la trama.
// Stesse voci di TRACCE (tracce.js), che valgono invece per gli incarichi conclusi: le due cose non capitano mai insieme, quindi i posti possono coincidere.
// dia: la riga che resta nel Diario dopo averli incontrati. Gli incarichi del capitolo 5 non ne hanno: dopo non c'è più un posto dove ritrovarsi.
import { S } from '../state.js';
import { F } from './story.js';
const cap = n => F('cap' + n);
export const SOSPESI = [
  { inc: 'gatto', id: 'prioreS', look: 'gatto', n: { cre: 'gatto' }, map: 'rocca', x: 13, y: 21, dir: 'left', se: () => F('consiglio1') && !cap(4), dia: 'Priore è arrivato alla Rocca da solo, con il gomitolo o quello che ne restava.',
    txt: () => S.flags.gattoN > 2 ? `| Un gatto arancione, su una cassa. Quando vede Aren si alza, e gli annusa la tasca.
aren s| ...Il gomitolo. Ce l'ho ancora io.
| Lo tira fuori. È rosso, è masticato, e ha fatto tutta la strada fin qui. Priore lo prende con molta delicatezza e lo porta a Nonna Zita, dall'altra parte della sala.
nives g| Adesso crederà che gliel'abbia trovato lui.
aren f| Un po' è vero.` : `| Un gatto arancione, su una cassa. Ha un filo rosso legato alla coda. Il filo attraversa la sala, esce dalla porta e non si vede dove finisce.
nives s| Priore? È venuto fin qui con il gomitolo?
aren n| Con quello che ne restava.
@wait 400
nives f| Nonna Zita dice che di notte ha seguito il filo, e l'ha trovato lei. Senza, avrebbe preso l'altra strada.
| Priore si lecca una zampa. Era il suo piano dall'inizio.`, poi: `| Priore dorme. Il filo rosso adesso è legato alla cassa, così la cassa non scappa.` },
  { inc: 'farina', id: 'ferrFs', look: 'cuoco', map: 'rocca', x: 28.4, y: 19.6, dir: 'down', se: () => cap(3) && !cap(4), dia: 'Il mezzo sacco di farina è tornato al suo posto. Ferrando dice che i sacchi sono strani.',
    txt: `| Ferrando pela rape accanto alla dispensa.
aren n| La farina. Non abbiamo mai scoperto chi...
cuoco n| No. È tornata.
aren s| Da sola?
cuoco n| I sacchi sono strani.
| Una rapa. Due rape. Ferrando guarda la cascata un momento di troppo.
cuoco n| Il lupo mi fissa.
aren f| Fissa tutti.
cuoco t| Me un po' di più.`, poi: `cuoco n| Rape anche domani. Non chiedetemi di dopodomani.` },
  { inc: 'visite', id: 'cavalloS', prop: 'cavalloEs', l: 'Guarda', seg: 1, map: 'rocca', x: 30.5, y: 22, se: () => F('consiglio1') && !cap(4), dia: 'Nives ha finito da sola il giro delle visite, di notte, lungo la strada. L\'ha accompagnata un cavallo.',
    txt: `| Un cavallo marrone, che non è legato a niente. Dalla sella pende un foglio con dei nomi, scritto da Gualtiero: «Da visitare». Sono tutti sbarrati, tranne l'ultimo.
aren t| Il giro. L'avevamo lasciato a metà.
nives n| L'ho finito io, sulla strada. Non dormiva nessuno, tanto.
aren n| E lui?
nives f| È il cavallo del dottore. Mi veniva dietro. A un certo punto ha cominciato a fermarsi prima che lo dicessi io.
@wait 400
aren n| E l'ultimo nome?
nives n| È il mio. Quello può aspettare.
| Il cavallo, piano, le appoggia il muso sulla spalla. Non sembra d'accordo.`, poi: `| Il cavallo ha finito il giro e ricomincia. Davanti a Nives si ferma sempre un po' di più.` },
  { inc: 'pesi', id: 'egistoS', look: 'egisto', map: 'rocca', x: 17, y: 18.4, dir: 'left', se: () => cap(3) && !cap(4), dia: 'Egisto non ha mai scritto il verbale. I pesi, dopo l\'incendio, erano l\'ultimo dei problemi.',
    txt: `egisto n| Voi. Quelli dei pesi.
aren t| Signor Egisto. Quella volta non siamo tornati.
egisto n| Era scoppiato il mondo. Come giustificazione l'ho già accettata per meno.
| Tira fuori il registro. Alla riga di Ponteluce non c'è scritto né giusto né falso. C'è scritto: «Verifica in corso».
egisto n| Una pratica aperta non si può chiudere, e una pesa sotto verifica non si può sequestrare. Così la signora Ada continua a vendere.
nives n| Da quando lo sapeva, che era falsa?
egisto f| Io non so niente, signorina. Ho perso gli occhiali.`, poi: `egisto n| «Verifica in corso.» È la frase più gentile che la legge mi permetta di scrivere.` },
  { inc: 'ruota', id: 'amedeoS', look: 'amedeoP', map: 'rocca', x: 9.4, y: 21.6, dir: 'left', se: () => F('consiglio1') && !cap(4), dia: 'Amedeo ha scoperto da solo chi fermava la ruota. Gli è bastata una candela.',
    txt: `amedeoP n| Voi. Poi l'ho trovato, quello che fermava la ruota.
aren t| Non siamo più passati. Mi dispiace.
amedeoP n| Ero io.
@wait 400
amedeoP n| L'ultima notte mi sono svegliato in fondo alla scala, con la candela in mano. Ho pensato: guarda che stupido. Poi ho sentito i cavalli sulla strada. Con la ruota accesa non li avrei sentiti.
nives s| È così che è uscito in tempo?
amedeoP f| Io, e chi dormiva lungo il fiume. Li ho chiamati uno per uno. Mia moglie diceva che un'ora di silenzio non ha mai fatto male a nessuno.`, poi: `amedeoP n| Questa l'ho fatta con un coperchio e sei cucchiai. Gira. Non serve a niente. Anche l'altra.` },
  { inc: 'lana', id: 'zitaS', look: 'zita', n: { name: 'Nonna Zita' }, map: 'rocca', x: 26, y: 22, dir: 'left', se: () => cap(4), dia: 'La coperta è cresciuta lo stesso: ognuno ci ha messo qualcosa di suo.',
    txt: () => `aren t| Nonna Zita. La lana. ${F('l_brina') || F('l_varco') || F('l_porto') ? 'Ne avevo trovata un po\'. Poi è successo tutto, e me la sono dimenticata nello zaino.' : 'Avevo detto che ci pensavo io.'}
zita n| E ci hai pensato. Adesso guarda.
| La coperta è lunga come prima. Ma lungo il bordo sono cuciti dei pezzi che non c'entrano niente: una manica, mezzo cappello, il sacco di un fornaio.
zita n| Una sola non bastava per tutti. Io non ho detto niente. La mattina dopo c'era una manica.
zita f| Era di Brando. Va in giro con un braccio scoperto, e dice che è per comodità.
@wait 400
| Aren si guarda il mantello. Prende le forbici dal cesto.
zita n| Piccolo, il pezzo. Che poi prendi freddo tu, e ricominciamo.`, poi: `zita n| La lana è più bella. Ma così, quando uno si sveglia, sa sotto chi ha dormito.` },
  { inc: 'fiori', id: 'tildeS', look: 'tilde', map: 'rocca', x: 18, y: 28, dir: 'up', arrivo: 1, dia: 'Tilde non ha mai saputo chi lasciasse i fiori alla porta del teatro. Ha smesso di volerlo sapere.',
    txt: `tilde n| Siete quelli dell'indagine! Quella dei fiori alla porta del teatro.
aren t| Non gliel'abbiamo mai detto, chi era.
tilde n| No. E per un mese ci ho pensato tutte le notti. Poi sono cominciate a sparire le cose, i nomi, la gente. I fiori alla porta, no. Quelli c'erano sempre.
@wait 400
tilde f| Così ho smesso di chiedermelo. Ho cominciato ad aspettarli. È molto più riposante.
nives n| E adesso che il teatro è lontano?
| Tilde indica il suo carretto. Sul manico, legato con lo spago da pacchi, c'è un mazzo di anemoni. Sono freschi.
tilde s| Stamattina non c'era. Quindi è qui anche lui. Non ditemelo.`, poi: `tilde n| Ho contato chi starnutisce vicino al carretto. Sono in quattro. Va benissimo così.` },
  { inc: 'pacco', id: 'ottokarS', look: 'ottokar', map: 'rocca', x: 13.4, y: 22, dir: 'right', arrivo: 1, dia: 'Ottokar e Mirta si sono trovati a metà strada, senza aspettare la posta.',
    txt: () => F('p_dato') ? `ottokar n| Aspettavo una risposta. Poi ho pensato: e se la risposta aspetta me?
aren t| Era con noi. Mirta ce l'aveva data. Non siamo più tornati a Vostrad.
mirta n| Tanto gliel'ho detta io! A voce viene meglio.
aren n| E che cosa diceva?
| Il vecchio si mette una mano sul panciotto, dove teneva la chiave.
ottokar f| Una parola. «Vieni.»` : `| Aren vede il vecchio giocattolaio, si ferma, e apre lo zaino. In fondo, sotto tutto il resto, c'è un pacco. Uno spigolo si è schiacciato.
aren t| Non gliel'ho mai portato. Mi dispiace.
ottokar n| L'ho capito quando non è arrivata risposta. Così ho chiuso bottega. È la prima volta in quarant'anni.
| Prende il pacco, si gira, e lo porge alla bambina seduta accanto a lui. Sono due passi in tutto.
ottokar f| Ecco. Consegnato.
mirta s| È per me? Da dove arriva?
ottokar n| Da lontanissimo.`, poi: `ottokar n| La posta non passa il confine. Io ero convinto di non passarlo neanch'io. Bastava non chiederlo.` },
  { inc: 'pacco', id: 'mirtaS', look: 'mirta', map: 'rocca', x: 14.8, y: 22, dir: 'left', arrivo: 1, muto: 1, txt: `mirta n| Il nonno dice che è venuto a piedi. Il signore con il registro dice che è impossibile. Lui ha detto: infatti ci ho messo un po'.`, poi: `mirta f| Dorme con le scarpe. Dice che così, se deve tornare da me, è già pronto. Ma io sono qui.` },
  { inc: 'stelle', id: 'vesnaS', look: 'vesna', map: 'rocca', x: 32, y: 13, dir: 'left', arrivo: 1, dia: 'Vesna ha avuto la sua risposta da sola, una notte che il fumo si è aperto.',
    txt: `aren t| Vesna. Le stelle. Dovevamo dirti se c'erano.
vesna n| Fa niente. Una notte hanno spento tutte le caldaie insieme, e il fumo si è aperto. Le ho viste da sola.
nives n| E c'erano? La Capra, la Porta?
@wait 500
vesna n| No. Neanche una. C'era un mucchio di roba bellissima, tutta nel posto sbagliato.
vesna f| Allora mi sono messa a piangere come una scema, e quando ho abbassato la testa le ho trovate. Erano le finestre. Lo erano sempre state.
| Ha steso la sua carta per terra. Ha segnato con un punto ogni finestra di Vostrad, e accanto ha lasciato lo spazio per un nome.
vesna n| Adesso qui dentro nessuno si ricorda più dove abita. Io sì.`, poi: `vesna n| Papà dice che l'ha sempre saputo che un giorno alzavo la testa. Era l'abbassarla, che non aveva previsto.` },
  { inc: 'fischio', id: 'bettinaS', look: 'bettina', map: 'rocca', x: 23, y: 27.6, dir: 'down', arrivo: 1, dia: 'Il fischio di Momolo è tornato a Bettina senza che nessuno glielo portasse.',
    txt: `| Una donna è seduta dove la cascata fa più rumore, e guarda la nebbia. Sulla spalla ha un merlo. Sembra che nessuno dei due lo trovi strano.
aren t| Signora Bettina. Il fischio di suo marito. Non siamo riusciti a...
bettina n| Sst. Ascolti.
@wait 400
| Il merlo si gonfia, e canta. Sono tre frasi, piano. Non è un verso da merlo.
bettina f| Due anni che gli tiravo le ciabatte dalla finestra. Una notte ho finito le ciabatte, e l'ho dovuto ascoltare.
| Dalla nebbia qualcuno prova a rispondere, e sbaglia l'ultima nota. Il merlo la rifà. Ha pazienza.`, poi: `bettina n| Di giorno insegna la strada a chi arriva. Alle due di notte canta per me. Ha tenuto l'orario.` },
  { inc: 'pegni', id: 'luciettaS', look: 'luciettaP', map: 'rocca', x: 22.6, y: 30, dir: 'up', arrivo: 1, dia: 'Il rio dei pegni è rimasto annodato, e per una volta è servito.',
    txt: `luciettaP a| Voi! La mia barca è ancora là in fondo!
aren t| Lo so. Mi dispiace.
luciettaP n| Meno male.
aren s| ...Come?
luciettaP n| È venuto il bianco, dal mare. La gente correva alla riva, e barche libere non ce n'erano. C'erano solo quelle dei pegni, tutte incastrate, da una sponda all'altra.
@wait 400
luciettaP f| Ci siamo passati sopra a piedi. Una dopo l'altra. Un ponte! Bepo stava in mezzo e diceva: attenti al nodo.
luciettaP n| La mia era l'ultima. L'ho toccata, scendendo. Le ho detto: poi torno.`, poi: `luciettaP n| Dodici timbri per una barca libera, e mi ha salvato perché era legata. Al Banco non lo dico, che me lo mettono in conto.` },
  { inc: 'gregge', id: 'pastoraS', look: 'pastora', map: 'rocca', x: 18, y: 21, dir: 'right', arrivo: 1, dia: 'La pastora conta ancora fino a quarantuno, anche quando non ci arriva.',
    txt: () => { const M = [['g_mar', 'Martedì'], ['g_con', 'Contralto'], ['g_bad', 'la Badessa']].filter(q => !F(q[0])).map(q => q[1]), n = M.length; return `pastora n| ...Trentanove, quaranta, quarantuno.
| Conta le pecore, sedute lungo il muro. Aren le conta con lei. Sono ${41 - n}.
aren t| ${n ? `Manca${n > 1 ? 'no' : ''} ${M.join(', ').replace(/, ([^,]+)$/, ' e $1')}.` : 'Ci sono tutte.'}
pastora n| ${n ? 'Lo so. Le conto lo stesso, al loro posto. Se salto un numero, le altre se ne accorgono.' : 'Me le avete mandate indietro voi, una per una, e poi non vi ho più visti. Contavo anche voi, sapete?'}
@wait 500
| Fuori, oltre la cascata, si sente ${n && !F('g_bad') ? 'una campanella. È lontana, ma non ha fretta' : n ? 'belare. È lontano, ma si avvicina' : 'il vento. Le pecore si stringono di più'}.
pastora f| ${n ? 'Ecco. Vedete? Basta tenere il posto.' : 'Quarantuno. E due, con voi.'}`; }, poi: `pastora n| Quarantuno. Il numero è quello. Sono le pecore, ogni tanto, che devono raggiungerlo.` },
  { inc: 'atto', id: 'remigioS', look: 'remigioB', map: 'rocca', x: 28, y: 15.4, dir: 'right', arrivo: 1, dia: 'Il pozzo del Bivio è rimasto senza firma. I due vicini ci bevono lo stesso.',
    txt: () => `remigioB n| È mio.
carrettiereB n| È mio.
| Fra i due c'è un secchio d'acqua. L'hanno portato insieme, un manico a testa, perché nessuno dei due si fidava a lasciarlo all'altro.
aren t| ${F('a_firma') ? 'L\'atto l\'avete firmato. Sono io che non l\'ho mai detto al notaio.' : 'L\'atto non è mai stato firmato.'}
remigioB n| ${F('a_firma') ? 'Un atto non registrato non vale. Quindi si può ancora discutere.' : 'No. Quindi si può ancora discutere.'}
carrettiereB f| Meno male. Là fuori la gente non si ricorda più nemmeno con chi ce l'aveva. Noi sì.
@wait 400
remigioB n| Undici giorni di pranzi.
carrettiereB n| Undici giorni di pala.
| Una bambina si avvicina, prende il mestolo e beve. Tutti e due, nello stesso momento, le tengono fermo il secchio.`, poi: `remigioB n| Finché lui dice che è suo, io mi ricordo che è mio. È un sistema.` },
  { inc: 'atto', id: 'carrettiereS', look: 'carrettiereB', map: 'rocca', x: 29.4, y: 15.4, dir: 'left', arrivo: 1, muto: 1, txt: `carrettiereB n| Mi sveglio la mattina e penso: di chi è il pozzo? E mi torna in mente tutto il resto. La casa, la strada, mia moglie.`, poi: `carrettiereB n| Se un giorno mi dà ragione, sono rovinato.` },
  { inc: 'conta', id: 'assistenteS', look: 'assistente', map: 'rocca', x: 33, y: 17, dir: 'left', arrivo: 1, dia: 'Chi tratteneva il fiato, alla Rocca, l\'hanno trovato dei bambini.',
    txt: () => `assistente n| La pietra che non parlava. Quella con la coperta. L'ho portata via in tasca, non mi andava di lasciarla.${F('s_nonna') ? ' E nell\'altra tasca ho quella che conta.' : ''}
aren t| ${F('s_nonna') ? 'Sapevo chi la cercava. Non sono tornato a dirlo.' : F('s_bimbo') ? 'Mi aveva chiesto di andare a sentire se avevano finito di contare.' : 'Dovevamo portarle il sole.'}
assistente n| Qui il sole non c'è. Ci sono dei bambini, però. Stamattina giocavano a nascondino. Uno contava, con la faccia contro il muro. «...Novantanove, cento. Arrivo!»
@wait 500
bimboC n| *Sst.*
| Intorno alla coperta ci sono dei bambini in ginocchio. Uno appoggia un dito sulla pietra verde, pianissimo.
| «Tana», dice.
bimboC f| ...Finalmente. Non ne potevo più.${F('s_nonna') ? '\nnonnaC n| Bravi. Io ci stavo mettendo un po\'.' : ''}`, poi: `assistente f| Da stamattina respira. Ho scritto l'ora. È il dato più bello che abbia mai preso.` },
  { inc: 'numero', id: 'cassaMS', prop: 'cassa', l: 'Guarda', seg: 1, map: 'rocca', x: 11.6, y: 19.6, se: () => F('lumi') && !cap(5), dia: 'Il numero dei gemelli, alla fine, l\'ha fatto Lina da sola. Tutte e due le parti.',
    txt: () => `| Sulla cassa c'è ancora il gesso. È consumato fino a metà.
aren t| ${F('nu_pace') ? 'Eravamo pronti. Mancava solo il pubblico.' : F('nu_prova') ? 'Avevano litigato. Dovevo andare a parlare con Milo.' : 'Lina ci aveva chiesto di passare di qui.'}
| Per terra ci sono due file di quadrati. Lina ha fatto tutto da sola: prima un salto nella parte di lui, poi un giro di corsa, e un salto nella parte di lei. Per gli applausi si è fermata, e ha battuto le mani.
nives f| Alla fine però ha fatto due inchini.
@wait 400
| Accanto all'ultimo quadrato c'è scritto: «Posto tenuto».`, poi: `| «Posto tenuto». Il gesso è fresco. Qualcuno lo ripassa tutte le mattine.` },
  { inc: 'porta', id: 'scarpeJS', prop: 'scarpeJ', l: 'Guarda', seg: 1, map: 'rocca', x: 31.8, y: 11.6, se: () => F('lumi') && !cap(5), dia: 'Per il maestro Jun qualcuno ha trovato un modo da sé. Adesso, la notte, torna.',
    txt: () => F('dp_porta') ? `| Davanti alla porta ci sono due paia di scarpe, una accanto all'altra. La terra della soglia è già consumata.
aren t| Dovevamo dirglielo noi, che era pronta.
nives n| L'avrà trovata da solo. Una notte, con la mano.
@wait 400
| Il cardine di sopra è lucido. Qualcuno, passando, lo tocca.` : `| Fra due picchetti è teso uno spago, all'altezza delle caviglie. Ci sono appesi ${F('dp_fucina') ? 'cinque cardini piccoli' : 'due cucchiai e un campanello'}. Accanto ci sono due paia di scarpe.
aren t| ${F('dp_fucina') ? 'Goran aspettava una risposta. Dovevamo chiedere in giro.' : 'Il maestro Jun ci aveva chiesto una porta.'}
nives n| Se lui esce, suona. E qualcuno si sveglia.
@wait 400
| Sotto le scarpe più piccole c'è un biglietto, piegato in tre. «Non è una porta, ma sa chi torna. Scusate il disturbo. S.»`, poi: `| Due paia di scarpe, con la punta verso fuori. Nessuno le sposta, neanche per spazzare.` },
  { inc: 'dove', id: 'lanternaVeS', prop: 'lanternaVe', l: 'Guarda', seg: 1, map: 'rocca', x: 32.6, y: 7.4, se: () => cap(5), dia: 'Le lanterne hanno trovato posto lo stesso. Ogni sera qualcuno le spostava un po\', e una sera hanno smesso di tremare.',
    txt: () => `| In cima alla scala c'è una lanterna. ${F('ve_buio') ? 'È quella che avevamo portato fin qui noi.' : 'Prima stava in un angolo buio, e tremava.'} Adesso fa una luce dritta.
aren t| ${!F('ve_buio') && !F('ve_cucina') ? 'Vera mi aveva chiesto una mano, per ascoltarle.' : F('ve_buio') && F('ve_cucina') ? 'Vera era ancora lì, alla sua cassa. Dovevo tornare.' : 'Ne avevamo sistemata una sola, delle due.'}
| Sul gancio c'è un biglietto. È la calligrafia di Vera, e accanto ce ne sono altre sei, di gente che ha appena imparato a scrivere.
| «Metodo alternativo. Non capendo la risposta, l'abbiamo spostata di un passo ogni sera. Alla ventesima ha smesso di tremare. Nota: bastava chiedere. Nota alla nota: anche così.»
@wait 400
aren f| Venti sere.`, poi: `| La luce si alza di un dito, e poi torna giù. Sta contando qualcuno.` },
  { inc: 'tazza', id: 'sgabelliClS', prop: 'sgabello', l: 'Guarda', seg: 1, map: 'rocca', x: 19.6, y: 15.6, se: () => cap(4) && !cap(5), dia: 'Una notte chi non bussava si è seduto. Non c\'è stato bisogno di chiedere.',
    txt: () => `| Gli sgabelli sono due. Su uno c'è il bastone di Celeste. Sull'altro uno scialle, piegato in quattro.
aren t| ${F('cl_notte') ? 'È lo scialle di Sara. Dovevamo andare da lei insieme, io e Celeste.' : 'Dovevo venire ad ascoltare, una notte.'}
nives n| ${F('cl_notte') ? 'Celeste ci è andata da sola. Ha seguito il rumore dell\'acqua.' : 'Celeste ha messo fuori un altro sgabello, e ha fatto finta di dormire. La decima notte Sara si è seduta.'}
@wait 500
| In mezzo ci sono due tazze. Una è ancora tiepida.`, poi: `| Due sgabelli, due tazze. Di notte qualcuno si ferma ancora qui. Adesso però si siede.` },
  { inc: 'mezze', id: 'spicciolaS', look: 'spicciolaMb', map: 'rocca', x: 17.6, y: 16.8, dir: 'down', se: () => cap(4) && !cap(5), dia: 'Chi rubava mezze borse ha smesso da sola. Aveva fatto male un conto, e se n\'è accorta.',
    txt: () => `| Una bambina con una lima dietro l'orecchio piega un lenzuolo. Lo piega a metà, poi ancora a metà.
spicciolaMb n| Lei è quello che viaggia con la signora delle mezze borse. Io sono Spicciola. ${S.flags.mb_scelta ? 'Le monete le ho riportate. Ho fatto senza di voi: avevo paura che mi passasse il coraggio.' : 'La copiavo.'}
aren s| ${S.flags.mb_scelta ? 'Dovevamo venire con te.' : 'Eri tu, ad Altariva!'}
spicciolaMb t| Poi ho rifatto il conto. A Nuccia avevo lasciato mezza settimana. E l'altra mezza come faceva?
@wait 400
spicciolaMb n| Gliel'ho riportata. Lei mi ha dato un angolo di lenzuolo, e non ha detto niente. È dura, quando non dicono niente.`, poi: `spicciolaMb n| La signora Zaira è passata di qua. Mi sono trovata undici corone nella giacca. Le ho contate due volte: erano tutte.` },
  { inc: 'domani', id: 'bancoTS', prop: 'bancoTq', l: 'Guarda', seg: 1, map: 'rocca', x: 12.6, y: 10.6, se: () => cap(4) && !cap(5), dia: 'Teo ha dormito. Ci ha pensato Nives, e lei non ruba: confisca.',
    txt: () => `| Il banco di Teo è chiuso. C'è un cartello di lamiera: «IL TITOLARE DORME».
aren t| ${F('tq_banco') ? 'C\'era un quaderno, vicino al sasso. Dovevamo leggerlo.' : F('tq_dorme') ? 'Avevamo detto che aprivamo noi.' : 'Latta mi aveva chiesto di rubare un cacciavite.'}
nives n| ${F('tq_dorme') ? 'Hanno aspettato fino a sera. Poi ognuno ha preso la cosa che gli sembrava sua. Ferrando macina il pepe con una sveglia.' : 'Gliel\'ho preso io. Non era un furto. Era una terapia.'}
@wait 400
| In basso, sul cartello, c'è una riga graffiata con un chiodo: «AVEVA PAURA CHE MI ROMPESSI. GLI HO SPIEGATO. L.»`, poi: `| Il cartello è ancora lì. Da sotto il banco arriva un piccolo fischio, regolare.` },
];
