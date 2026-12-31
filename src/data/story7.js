// Il colpo di Zaira: dialoghi, scelte e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Posizioni, inneschi e abitanti stanno in scene7.js. Formato delle battute: vedi story.js.
// Si gioca anche senza conoscere il gioco: qui non deve comparire niente che ne anticipi la trama.
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi } from './storie.js';

export const PALCHI7 = {};
const palco = (C, id) => PALCHI7[id](C);
export const NOMI7 = { conteZ: 'Conte Bragadin', geremia: 'Geremia', vanni: 'Il Grande Vanni', gildano: 'Socio della Gilda', gildana: 'Socia anziana', guardiaZ: 'Guardia del Monte', contabile: 'Contabile', nonna: 'Nonna Pina', esattoreL: 'Esattore', fermo: 'Fermo', clelia: 'Donna Clelia', maggiordomo: 'Maggiordomo' };
export const BANDA = ['ortensia', 'nino', 'pia', 'anselmo'];
export const quantiDiNoi = () => BANDA.filter(k => S.roster[k]).length;
// Gli assi nella manica: uno per ogni sera di preparativi. Restano nel Taccuino e aprono risposte in più quando serve
export const ASSI = {
  voce: ['La voce del Direttore', 'Bassa, lenta, finta. Respira dopo le frasi, non prima. E mastica qualcosa all\'anice.'],
  acqua: ['Un piede in acqua', 'Quello di Nino. Il sinistro. È durato undici secondi. Li ha contati ad alta voce.'],
  botti: ['La castagnola muta', 'Fa solo luce. Pia dice che è il fuoco più triste che abbia mai inventato.'],
  conti: ['Il sette tagliato', 'Chi firma le carte del Monte scrive i sette con un taglietto in mezzo. Tutti, da nove anni.'],
  forno: ['Il secondo pane', '«È di ieri», ha detto. Scottava.'],
  bianco: ['Un cartello bianco', 'Fermo ha un cartello per ogni cosa. Per questa no.'],
};
export const asso = k => !!S.flags.assi?.[k], quantiAssi = () => Object.keys(S.flags.assi || {}).length;
const prendi = (C, k) => { (S.flags.assi ||= {})[k] = 1; C.sfx('level'); ui.toast(`Un asso nella manica: <b>${ASSI[k][0]}</b>`); };
export const legame = (C, k) => { const b = S.bond ||= {}; b[k] = Math.min(3, (b[k] || 0) + 1); };
// Una scelta con risposte che compaiono solo se si ha l'asso giusto: [testo, asso o null]. Restituisce l'indice nell'elenco completo
const scegli = async (C, q, L) => { const V = L.filter(l => !l[1] || asso(l[1])), i = await C.choose(q, V.map(l => l[1] ? `${l[0]} (asso)` : l[0])); return L.indexOf(V[i]); };
export const allarme = n => { S.flags.allarme = (S.flags.allarme || 0) + n; };

// ================================================================ Prologo. Casa Bragadin
export async function finestra(C) {
  await C.card('Altariva', 'Sei notti alla fine del Carnevale', 3600); await palco(C, 'finestra'); C.music('lama'); await C.fade(0, 1200);
  await D(C, `| Le finestre dei ricchi, di notte, sono chiuse. Quelle dei ricchissimi hanno anche le sbarre. Questa era aperta.
    zaira n| Palazzo Bragadin. Quattro piani, undici camini, tre leoni sullo stemma.
    zaira g| E nessuno che chiuda la finestra. Grazie, leoni.
    @cam 16 10 1500
    | In corridoio passeggia un maggiordomo con la lanterna. Avanti, indietro, avanti. Ha l'aria di uno che non viene pagato da un pezzo.
    zaira n| Una lanterna illumina quello che hai davanti. E ti acceca su tutto il resto.
    zaira n| Quindi: mai davanti. E se passi dietro, senza correre, puoi anche salutare.
    @indietro 900`); C.obj('Raggiungi lo studio in fondo al corridoio. Il maggiordomo vede solo davanti a sé');
}
export async function maggiordomo(C) {
  await D(C, F('beccata') ? `maggiordomo n| Signorina. Di nuovo.\nzaira n| Cercavo il bagno.\nmaggiordomo n| L'abbiamo impegnato.` : `maggiordomo s| Signorina. L'ingresso dei fornitori è dabbasso.\nzaira n| Ho sbagliato piano.\nmaggiordomo n| Capita. L'accompagno alla finestra.`); set('beccata');
}
export async function scrigno(C) {
  await D(C, `| Tre giri a destra, uno a sinistra, un clic. Il quinto giro è solo per bellezza.
    @sfx chest
    | Dentro lo scrigno c'è un biglietto. «Vuoto dal dodici marzo. Mi scuso per il disturbo. A. Bragadin, conte.»
    zaira s| ...Come, scusi?
    conteZ n| C'è scritto qualcosa anche dietro.
    @arriva conteZ 30.4 9.6 left ; pose conteZ sit ; emote zaira ! ; face zaira right ; cam 29.2 8.6 900
    | In un angolo c'è un vecchio seduto per terra, con il cappotto addosso. Non è seduto per terra per umiltà. È che non ci sono sedie.
    conteZ n| La prego, si accomodi. È un modo di dire.
    zaira n| Il conte è lei.
    conteZ n| Sono quello che ne resta. Il resto sta al Monte della Pazienza. Le sedie, i quadri, le posate, il letto. Il letto mi è dispiaciuto.
    zaira n| E la finestra aperta?
    conteZ f| Lei è il terzo ladro del mese. Il primo ha rotto il vetro. I vetri costano.
    | Zaira guarda la stanza. Ci sono i segni chiari dei mobili sul muro, come le ombre di gente appena uscita.
    conteZ n| Continui pure a cercare. Se trova qualcosa facciamo a metà.`);
  const r = await C.choose('Cosa fa una ladra in una casa dove non c\'è niente?', ['Tirare fuori il proprio pane', 'Richiudere lo scrigno per bene', 'Lasciare l\'ultima corona sul davanzale']); set('conte', r);
  await D(C, [`| Mezza pagnotta, di due giorni. La spezza. La parte grande scivola dalla parte del conte. Un errore di mano.\nconteZ s| Signorina, lei sta derubando sé stessa.\nzaira n| Qualcuno dovrà pure cominciare.`,
    `| Rimette il biglietto, chiude, fa scattare la serratura. Poi la stringe di mezzo giro.\nconteZ n| Cosa ha fatto?\nzaira n| Era allentata. Adesso il quarto ladro ci mette il doppio. Così avete il tempo di fare conversazione.\nconteZ f| È la cosa più gentile che mi abbiano rubato.`,
    `| La posa piano. Il conte, che non vede bene, ha ancora ottime orecchie.\nconteZ n| Una corona. Signorina, è sicura di aver capito il mestiere?\nzaira n| L'ho lasciata cadere. Non mi abbasso a raccoglierla. È una questione di stile.`][r]); if (r === 2) S.gold = Math.max(0, S.gold - 1);
  await D(C, `zaira n| Regola numero uno, conte. Mai rubare a chi ha meno di te.
    conteZ n| Bella regola. Chi gliel'ha insegnata?
    zaira n| La fame. Insegna bene, ma urla.
    | Il vecchio si tasta la fodera del cappotto. Ci mette un po'. Poi tira fuori una moneta.
    conteZ n| Metà della serata è sua. Tenga. È di una zecca che non esiste più, non la prendono da nessuna parte. Non l'ha voluta nemmeno il Monte.
    | Zaira la fa girare in aria. Testa. La rigira. Dall'altra parte, testa.
    zaira r| Conte, è sbagliata! È uguale di qua e di là!
    conteZ f| Lo so. Ci ho preso tutte le decisioni importanti della mia vita. Sembrava sempre che il destino fosse d'accordo.
    conteZ t| Martedì a mezzanotte il Monte perde la pazienza. Quello che non è stato riscattato, lo vendono. Millecento pegni e qualcosa. C'è gente che ha impegnato la dentiera.
    zaira n| Non è affar mio, conte.
    conteZ n| No. Certo. Chiuda bene la finestra, uscendo. Cioè, la lasci aperta.`);
  await cartelli(C);
}
async function cartelli(C) {
  await palco(C, 'calle'); C.music('teatro'); await C.fade(0, 900);
  await D(C, `| Fuori è Carnevale. Lo è da tre settimane. Dopo tre settimane anche le maschere hanno le occhiaie.
    @emote zaira !
    | In mezzo alla calle c'è un uomo in nero, molto alto, molto dritto. Tiene in mano un cartello.
    fermo n| «BUONASERA.»
    zaira n| Buonasera. È muto?
    | L'uomo sfila il cartello. Sotto ce n'è un altro.
    fermo n| «NO.»
    zaira n| E allora perché...
    fermo n| «RISPARMIO.»
    | I cartelli sono già scritti. Tutti, nell'ordine giusto. È questo che mette i brividi, non i due con il coltello dietro di lui.
    gildano n| Zaira Nott. Lei ruba ad Altariva da tre anni senza la tessera della Gilda. Quota arretrata, più mora, più la mora sulla mora.
    zaira g| E se dicessi che sono in vacanza?
    fermo n| «LO DICONO TUTTI.»
    gildano a| Articolo undici! Recupero crediti!`);
  await C.battle('gildaZ1'); C.remove('gildano'); C.remove('g2');
  await D(C, `| Fermo guarda i suoi due soci che si allontanano zoppicando. Sospira. È il primo suono che fa.
    fermo n| «BEL LAVORO.»
    zaira n| Avevi un cartello anche per quello?
    fermo n| «NE HO DUECENTO.»
    | Ci pensa, poi ne cerca uno in fondo al mazzo.
    fermo n| «DONNA CLELIA OFFRE IL TÈ.»
    zaira n| Non ho sete.
    fermo n| «CI SONO I BISCOTTI.»
    zaira n| ...Che biscotti?`);
  await gilda(C);
}

// ================================================================ 1. La Gilda
async function gilda(C) {
  await palco(C, 'gilda'); C.music('consiglio'); await C.fade(0, 900); C.area('La Gilda dei Ladri', 'Sede centrale');
  await D(C, `| La Gilda dei Ladri della Marca sembra lo studio di un notaio. Timbri, schedari, il calendario delle ferie.
    clelia f| Zaira cara! Vieni, siediti. Sei magra. Fermo, non è magra?
    fermo n| «SÌ.»
    clelia n| Prendi un biscotto. Sono all'anice. Li faccio io.
    | Una signora con i capelli bianchi e lo scialle. Sembra la nonna di qualcuno. Ha una penna infilata nella crocchia, e sulla scrivania un libro grosso come un mattone.
    clelia n| Quarant'anni fa i ladri si rubavano tra loro. Un disordine. Allora ho scritto il Regolamento. Duecentoundici articoli.
    clelia n| Adesso si ruba dal lunedì al sabato, si paga la quota, e c'è la cassa comune. Per le vedove, gli orfani, i soci che cadono dai cornicioni.
    @cam 20 8 900 ; wait 500
    | Accanto al muro c'è una cassa verde con le fasce d'oro. Ha l'aria di pesare parecchio.
    @indietro 700
    zaira n| E io quanto vi devo?
    clelia n| Trecentododici corone. Con la mora, novemila.
    zaira s| È una mora ambiziosa.
    clelia f| Ma io sono vecchia, cara, e ai giovani voglio bene. Fammi un lavoro e siamo pari.
    | Gira verso di lei un foglio. C'è disegnato un palazzo con le colonne.
    clelia n| Il Monte della Pazienza. Un posto orribile. Prestano due soldi ai poveri e si tengono le loro cose. Martedì è l'ultima notte di Carnevale: le guardie guarderanno i fuochi.
    zaira n| E perché non ci manda i suoi?
    clelia n| I miei hanno famiglia, cara. Tu non hai nessuno.
    | Lo dice con dolcezza. Come si dice a qualcuno che ha i capelli in ordine.
    clelia n| Articolo quaranta: mai in meno di quattro, mai in più di sei. Ti ho preparato un elenco.
    | Quattro nomi, quattro indirizzi. Bella calligrafia. I sette hanno un taglietto in mezzo.
    zaira n| Una suggeritrice. Un gondoliere. Una che fa i fuochi. Un contabile.
    zaira n| Questi non sono ladri.
    clelia f| Appunto. Chi mai penserebbe a loro?
    zaira n| No, grazie. Preferisco dovervi novemila corone. Mi ci stavo affezionando.
    clelia n| Peccato. Portati almeno il catalogo dei pegni, è un bel catalogo. Pagina ventitré è commovente.
    | Zaira sfoglia per educazione. Pagina ventitré.
    | «N. 1107. Pala da forno, legno di faggio, manico bruciato. Prestito: quaranta corone. Depositante: Geremia, fornaio, calle dei Due Pani.»
    @music ninna ; wait 700
    | Legge la riga. Poi la rilegge, piano, come se potesse cambiare.
    clelia n| Qualcosa non va, cara?`);
  const r = await C.choose('La moneta del conte è già tra le dita.', ['«Quando si comincia?»', '«È una trappola?»', 'Lanciare la moneta']); C.music('consiglio');
  await D(C, [`clelia f| Vedi? Anche i gatti entrano, se si apre la scatola giusta.`, `clelia f| È un caveau, cara. Sono tutte trappole. È il loro mestiere.\nzaira n| Almeno è sincera.\nclelia n| Sempre. Articolo due.`, `| La moneta gira, sale, ricade sul dorso della mano. Zaira la guarda come se non sapesse già cosa c'è scritto.\nzaira n| Testa. Che peccato. Accetto.`][r]);
  await D(C, `zaira n| Regola numero due: i debiti si pagano. Lo faccio e siamo pari.
    clelia n| Certo, cara. Pari.
    | Sulla porta Fermo le tiene aperto il battente. Ha già il cartello in mano.
    fermo n| «IN BOCCA AL LUPO.»
    | Poi esita. Ne tira fuori un secondo, lo guarda, e lo rimette via prima che lei possa leggerlo.
    | In cambio le dà un paio di suole di feltro. Nuove. Numero giusto.`);
  C.give('scarpeZ'); set('gilda'); C.obj('Trova i quattro nomi dell\'elenco: al teatro; accanto al canale, a ovest; vicino al tendone, a est; davanti al Monte');
}

// ================================================================ 2. Quattro nomi
// Chi sta per entrare nella banda combatte già accanto a Zaira nello scontro della sua scena
const alFianco = id => { addMember(id, Math.max(3, S.roster.zaira.lv)); healAll(); };
const recluta = async (C, id, acc) => { const lv = Math.max(3, S.roster.zaira.lv); await C.join(id, lv); if (acc) S.roster[id].acc = acc; set('r_' + id); if (quantiDiNoi() === 4) { set('banda'); C.obj('La banda è al completo. Portala al magazzino delle maschere, a ovest, sotto le case rosa'); } else C.obj(`Trova chi manca sull'elenco: ${[['ortensia', 'al teatro'], ['nino', 'accanto al canale, a ovest'], ['pia', 'vicino al tendone, a est'], ['anselmo', 'davanti al Monte']].filter(([k]) => !S.roster[k]).map(q => q[1]).join('; ')}`); };
export async function ortensia(C) {
  await palco(C, 'teatro'); C.music('teatro'); await C.fade(0, 700);
  await D(C, `| Teatro delle Vanità. «La Principessa e il Mercante», terzo atto. Il Grande Vanni ha un mantello, una spada, e la faccia di uno che ha scordato tutto.
    vanni n| Addio, amata mia! Parto per... Per...
    | Silenzio. Qualcuno tossisce. Qualcun altro ne approfitta per uscire.
    vanni t| Parto per...
    ortensia n| La guerra, somaro.
    vanni n| La guerra, somaro!
    @sfx applausi
    | La platea applaude. Credono che sia moderno.
    zaira g| È lei che gli dice le battute?
    ortensia n| Da quarant'anni. Da quella buca lì davanti. Lunedì l'hanno chiusa con le assi. Dicono che oggi gli attori il testo lo «sentono».
    vanni n| E quando sarò lontano, ricordate... Ricordate...
    ortensia n| Questa la sa. La recita da undici stagioni.
    vanni t| Ricordate...
    ortensia c| Non la sa.
    | Si volta verso Zaira. Dietro gli occhiali ha due occhi molto più giovani del resto.
    ortensia f| Lei ha una bella voce da mascalzona. Vuole provare?`);
  const r = await C.choose('Il Grande Vanni guarda nel buio. Il buio può dirgli qualunque cosa.', ['«...che vi devo dei soldi.»', '«...di chiudere le galline.»', '«...che torno mercoledì.»']);
  await D(C, [`vanni n| Ricordate che vi devo dei soldi!\ndama s| ...Allora lo ammetti! Davanti a tutti!\n| È la prima battuta sincera della stagione. Il pubblico si alza in piedi.`,
    `vanni n| Ricordate di chiudere le galline!\n| Pausa. In terza fila un vecchio si asciuga gli occhi. «Che verità», mormora. «Che verità.»`,
    `vanni n| Ricordate che torno mercoledì!\ndama s| Mercoledì? E io fino a mercoledì cosa faccio?\n@sfx applausi\n| La sala esplode. La dama non stava recitando.`][r]);
  await D(C, `ortensia r| Quarant'anni che volevo farlo!
    | Zaira le mostra l'elenco. Lei legge il proprio nome due volte. Non è abituata a vederlo scritto.
    ortensia n| Il Monte. Ho un vestito, là dentro. Rosso. L'ho messo una sera sola.
    zaira n| Recitava?
    ortensia n| Una sostituzione. Una battuta. «La cena è servita.»
    ortensia f| L'ho detta benissimo.
    zaira n| A me serve qualcuno che sappia fare le voci.
    ortensia n| La voce, signorina, è una maschera che si porta dentro la bocca.
    | L'ha detto con la voce del Grande Vanni. Perfetta. Il Grande Vanni, sul palco, si guarda intorno spaventato.
    zaira r| E la mia?
    ortensia g| «E la mia?»
    zaira s| ...Quella era la mia voce.
    ortensia n| Era. Adesso ne abbiamo una a testa.`);
  await recluta(C, 'ortensia');
}
export async function nino(C) {
  await palco(C, 'gondola'); C.music('porto'); await C.fade(0, 700);
  await D(C, `| In mezzo alla calle, all'asciutto, c'è una gondola. Nella gondola c'è un gondoliere. Rema.
    nino n| E alla vostra sinistra, il Palazzo dei Trenta Balconi! Sono ventinove. Uno l'hanno contato due volte.
    zaira n| Siamo fermi.
    nino n| È un giro panoramico. Il panorama non si muove.
    zaira n| C'è un canale. È lì. A quattro passi.
    | Il gondoliere guarda il canale come si guarda un cane grosso.
    nino n| Lo so dov'è. Per questo sto qui.
    nino n| Nino Passalacqua. Mio padre gondoliere, mio nonno gondoliere. Io ho preso la licenza con il massimo dei voti. L'esame era scritto.
    @arriva esattoreL 24 24.8 left ; arriva gildano 25 25.4 left ; walk esattoreL 20.4 24.6 70 ; walk gildano 21.4 25.4 70
    esattoreL a| Passalacqua! Tre rate scadute. Il Monte ritira l'imbarcazione.
    nino n| Non è un'imbarcazione. Non è mai stata imbarcata.
    zaira n| Quanto deve?
    esattoreL n| Sessanta corone. Gliene abbiamo prestate venti. È matematica.`);
  const r = await C.choose('L\'esattore ha già messo un timbro sulla prua.', ['Mettersi in mezzo', '«Veramente, quella è casa mia.»', 'Alleggerirgli la borsa mentre parla']);
  await D(C, [`zaira n| Facciamo che ripassa mercoledì.\nesattoreL n| E lei chi sarebbe?\nzaira g| Quella che le sta suggerendo di ripassare mercoledì.`, `zaira n| Abito a poppa. A prua affitto.\nesattoreL n| Allora mi deve la tassa di soggiorno.\nzaira n| ...Ammetto che questa non l'avevo prevista.`, `esattoreL n| E inoltre la mora, il bollo, le spese di... di...\n| Si tasta il fianco. Si tasta l'altro.\nesattoreL a| La mia borsa!\nzaira n| La gente, al giorno d'oggi. Non ci si può fidare.`][r]); if (r === 2) C.gold(45);
  alFianco('nino'); await C.battle('esattoriZ'); C.remove('esattoreL'); C.remove('gildano'); C.sfx('ice');
  await D(C, `| Uno scappa verso il ponte. L'altro è finito in acqua, e se ne va a nuoto con molta dignità.
    zaira n| Ne hai buttato uno nel canale.
    nino s| Non l'ho fatto apposta! Quello sa nuotare, vero? Io non lo vado a prendere!
    | Zaira gli mostra l'elenco. Lui segue le righe con un dito grosso come un remo.
    nino n| Al Monte ho una medaglia. Regata Grande, primo premio, categoria «asciutti». Ero l'unico iscritto. L'ho data per il funerale di papà.
    nino n| E ti dico un'altra cosa. Le barche del Monte escono di notte. Cariche, basse sull'acqua. All'alba tornano vuote.
    zaira n| Cariche di cosa?
    nino n| Non ho guardato. Erano sull'acqua.`);
  await recluta(C, 'nino');
}
export async function pia(C) {
  await palco(C, 'botti'); C.music('festa'); await C.fade(0, 500); C.flash(); C.shake(.7);
  await D(C, `@sfx fire ; wait 500
    | Un botto. Poi una nuvola verde. Dalla nuvola esce una ragazza molto contenta, con un sopracciglio in meno.
    pia r| HA FUNZIONATO!
    zaira n| Stai bene?
    pia n| NO, SONO LE DIECI E MEZZA!
    zaira n| Ti ho chiesto se stai bene!
    pia f| VERDE, SÌ! È IL RAME!
    | Zaira le tocca una spalla e si indica l'orecchio. La ragazza si batte una mano sulla fronte. Le resta la fuliggine.
    pia n| AH! DEVI PARLARMI DAVANTI! LEGGO LE LABBRA! CON I BAFFI NON CI RIESCO, PER QUESTO NON MI SONO SPOSATA!
    @arriva guardiaZ 37 38.2 right ; arriva guardiaZ 36 38.6 right g2 ; walk guardiaZ 42.6 37.8 80 ; walk g2 41.4 38.4 80
    guardiaZ a| Ancora tu! Rumori molesti! È la terza multa oggi!
    pia f| RUMORI MODESTI? GRAZIE, MA È ANCORA UNA PROVA!
    guardiaZ a| MO-LE-STI!
    | La guardia ha i baffi. La conversazione non andrà da nessuna parte.`);
  alFianco('pia'); await C.battle('rumoreZ'); C.remove('guardiaZ'); C.remove('g2');
  await D(C, `zaira n| Mi serve una mano per entrare al Monte della Pazienza.
    pia s| AL PONTE DELLA SCIENZA?
    zaira n| Al. Mon. Te.
    pia n| Ah.
    | È la prima volta che abbassa la voce. Fa quasi più paura del botto.
    pia t| Lì c'è il mio cornetto. Per le orecchie. L'ho impegnato per comprare la polvere. Con la polvere ho fatto un fuoco bellissimo. L'hanno sentito fino a Portoventa.
    pia n| Io no.
    | Poi si scrolla la cenere dalle spalle, e con la cenere anche il resto.
    pia f| IL MONTE MI HA ORDINATO I FUOCHI DI MARTEDÌ! TRE CARRI INTERI! LI VOGLIONO BRUCIARE IN MARE, ALLA FINE! CHE SPRECO, EH?
    zaira n| Sai far saltare un muro senza fare rumore?
    pia r| CERTO!
    | Pausa.
    pia n| COS'HAI DETTO?`);
  await recluta(C, 'pia');
}
export async function anselmo(C) {
  await palco(C, 'fila'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| Davanti al Monte c'è la fila. Sette persone, ognuna con qualcosa sotto il braccio che non vorrebbe dare.
    | Su un gradino un uomo in panciotto taglia una pagnotta. Con il righello.
    anselmo n| Sette persone, sette fette. Ventuno millimetri l'una. La crosta l'ho calcolata a parte.
    zaira n| E tu?
    anselmo n| Io ho già mangiato. Hic.
    zaira n| Hai il singhiozzo.
    anselmo n| È nervoso. Hic.
    nonna n| Gli viene quando dice le bugie. Trent'anni a fare i conti là dentro, mai un singhiozzo. Poi un giorno gli hanno chiesto di dire che tornavano.
    anselmo t| Non tornavano. Mancavano trecentomila corone. Ho fatto un errore, signorina: l'ho detto.
    zaira n| A chi?
    anselmo n| Al Direttore. In faccia non l'ha mai visto nessuno, parla da dietro un paravento. Il giorno dopo l'errore ero io.
    | Distribuisce le fette. Guarda le mani di chi le prende, non le facce. È una forma di educazione.
    zaira n| Mi serve uno che conosca quel palazzo. Per entrarci. Di notte.
    anselmo s| Rubare? No, guardi. Io sono una persona onesta.
    zaira n| Lo so. Me ne serve una. Il resto ce l'ho già.
    anselmo n| Allora una domanda. Quelle cose sono di gente che non ha altro. Lei, dopo, che ne fa?`);
  const r = await C.choose('Ha ancora il righello in mano. Sembra che misuri anche te.', ['«Le riporto a chi le ha date.»', '«Le vendo, tesoro. Sono una ladra.»', '«Non lo so ancora.»']); set('promessa', r);
  await D(C, [`| Lui aspetta un momento, con la testa un po' inclinata.\nanselmo n| Niente singhiozzo.\nzaira n| Io non ce l'ho mai, tesoro. È questo il problema, con me.`, `anselmo n| Curioso.\nzaira n| Cosa?\nanselmo n| Chi dice la verità, di solito, non guarda per terra.`, `anselmo n| È la prima risposta precisa che ricevo da un mese.`][r]);
  await D(C, `anselmo n| Anselmo Quarti. Vengo a una condizione: tengo io i conti.
    zaira g| E se poi non tornano?
    anselmo n| Li rifacciamo finché tornano.
    | Si incammina. Zaira abbassa gli occhi. In mano ha una fetta di pane. Ventuno millimetri.
    | La pagnotta è finita. Le fette erano sette. Lui non ne ha.`);
  await recluta(C, 'anselmo');
}

// ================================================================ 3. Il piano
export async function covo(C) {
  await palco(C, 'covo'); C.music('lama'); await C.fade(0, 800);
  await D(C, `| Il magazzino delle maschere. Ce ne sono duemila, appese al soffitto. Guardano tutte da un'altra parte, per discrezione.
    ortensia n| Conosco questa polvere. È la polvere del secondo atto.
    nino n| Io ho fame. Lo dico così lo sappiamo.
    | Anselmo ha già tirato fuori la pagnotta. E il righello.
    anselmo n| Cinque persone, cinque parti.
    nino n| La mia mi sembra più piccola.
    anselmo n| È più spessa. Può verificare.
    | Nino verifica. È vero. Resta un momento a guardarla, come se nessuno gliel'avesse mai dimostrato.
    pia n| PERCHÉ NESSUNO MANGIA?
    | Perché ognuno aspetta che cominci un altro. Succede solo quando le parti sono giuste.
    @cam 12.6 8 800
    anselmo n| Ho ricostruito il Monte in scala. Muri di pane, porte di biscotto. Tre porte, una dopo l'altra.
    anselmo n| La prima è la Voce. Vetro spesso. Dietro c'è un portiere che apre solo se sente parlare il Direttore.
    ortensia g| Una voce sola? Che pigri.
    anselmo n| La seconda è il Peso. Una grata sopra una bilancia. Passa solo quello che pesa quanto il turno di notte. Al chilo.
    nino n| Io il mio peso non lo dico.
    anselmo n| Centodue e quattro.
    nino s| Con il cappello?
    anselmo n| Senza.
    anselmo n| La terza è il Silenzio. La porta del caveau è appoggiata a un'ampolla di vetro sottile come un'unghia. Un rumore qualunque la rompe. Se si rompe, scendono le sbarre.
    pia r| AH, BELLO!
    | Duemila maschere tremano. Si voltano tutti verso Pia.
    pia n| COSA?
    zaira n| La terza la faccio io. Sono stata in una scuola dove insegnavano il silenzio. Avevo ottimi voti. Me ne sono andata per dispetto.
    anselmo n| ...Manca l'ala est.
    | Nino mastica. Poi smette, piano piano.
    nino n| Era un'ala molto buona.
    zaira n| Martedì notte. Abbiamo quattro sere per prepararci. Poi ognuno per la sua strada.
    ortensia n| E lei?
    zaira n| Io resto fino a mercoledì.
    ortensia n| Perché mercoledì?
    zaira g| Perché viene dopo.`);
  set('covo'); C.obj('Restano quattro sere. Decidi come usarle al tavolo del piano');
}
// Le sere: [voce del menu, sera da cui è disponibile, scena]
async function sVoce(C) {
  await palco(C, 'sportello'); C.music('consiglio'); await C.fade(0, 700);
  await D(C, `| Il Monte, di giorno. Marmo, candele, un contabile. In fondo un paravento. Da dietro il paravento arriva una voce bassa, che raschia.
    | «Trenta corone.»
    contabile n| Il Direttore offre trenta corone per il ventaglio.
    ortensia t| Trenta! Era di mia zia! Ci si è sventolata fino all'ultimo!
    zaira n| Non aveva detto che zia Ernestina era stata uccisa da una corrente d'aria?
    ortensia n| Per questo il ventaglio è come nuovo.
    | «Trentacinque», dice la voce. «Avanti il prossimo.»
    | Ortensia chiude gli occhi. Le sue labbra si muovono appena.
    ortensia n| Un'altra frase, la prego. Sono così confusa. Come si riscatta?
    | «Si paga entro la scadenza. Chi non paga ha perso la pazienza. La nostra.»
    @wait 500
    | Fuori, sulle scale, Ortensia si ferma sul terzo gradino.
    ortensia n| È finta.
    zaira n| Che cosa?
    ortensia n| La voce. Chi la fa grossa per sembrare grande respira prima di parlare. Quella persona respira dopo. È abituata a essere ascoltata senza sforzo.
    ortensia n| E mastica. Qualcosa di secco. Anice, direi.
    | «Trenta corone», dice poi. Ha la voce del Direttore. Un portiere, lì vicino, si mette sull'attenti.`);
  const r = await C.choose('Ortensia si rimette i guanti. Sembra dieci anni più giovane.', ['«Perché non ha mai fatto l\'attrice?»', '«Mi rifaccia la mia.»']);
  await D(C, [`ortensia n| Perché sapevo tutte le parti. Chi le sa tutte non serve a nessuno in particolare.\nzaira n| A me sì.\nortensia f| Lo so. È molto irritante, alla mia età.`, `ortensia g| «Lo faccio e siamo pari, tesoro.»\nzaira s| Io non parlo così.\nortensia n| Così come?\nzaira n| Come una che se ne sta già andando.\nortensia n| Ah. Quello non è nella voce, signorina.`][r]);
  legame(C, 'colpodiscena'); prendi(C, 'voce');
}
async function sAcqua(C) {
  await palco(C, 'riva'); C.music('porto'); await C.fade(0, 700);
  await D(C, `| Mezzanotte. Una gondola vera, su un canale vero. Nino la guarda da dietro un palo.
    nino n| È bagnata.
    zaira n| Sotto.
    nino n| Eh. È da lì che comincia.
    @pose zaira sit
    | Zaira si siede sul bordo della riva, con i piedi nel vuoto. Non dice niente. Funziona con i gatti.
    nino t| Avevo sei anni. Papà mi ha detto: siediti e non sporgerti. Io mi sono sporto. C'era la luna, sotto. Volevo vedere se era la stessa.
    zaira n| E lo era?
    nino n| No. Era più fredda.
    nino n| Mi ha tirato su lui. Rideva. Ha riso per anni. A cena, a Natale. Io gli ho detto che non mi piaceva il mestiere. Non che avevo paura.
    nino t| Non gliel'ho detto neanche all'ospedale. Volevo. Poi lui ha detto: chissà domani che acqua c'è.
    | Un remo batte contro la pietra, piano. L'acqua fa finta di niente.`);
  const r = await C.choose('Nino guarda la gondola. La gondola dondola.', ['«Un piede solo. L\'altro lo tengo io.»', '«Possiamo anche stare qui.»']);
  await D(C, [`| Le dà la mano. È una mano enorme, e trema tutta.\nnino n| Uno. Due. Tre.\n| Un piede. Il sinistro. La gondola lo sente e si sposta, gentile.\nnino s| ...Nove. Dieci. Undici. BASTA!`, `| Stanno lì. Dieci minuti, forse di più. Poi, senza che nessuno abbia detto niente, un piede si allunga. Il sinistro.\nnino n| Non mi guardare.\nzaira n| Guardo la luna.\nnino n| Undici. Ho contato undici. Basta così.`][r]);
  await D(C, `nino r| L'ho fatto! Hai visto? No, hai detto che guardavi la luna.
    zaira f| Quella sotto.
    @emote nino !
    | Dal fondo del canale scivolano tre barconi senza lanterne. Sono così carichi che l'acqua arriva al bordo.
    nino n| Eccoli. Quelli del Monte. Vanno al molo dei carri. Che ci portano, tutte le notti?
    | Nessuno dei due lo sa. Zaira se lo segna da qualche parte.`);
  legame(C, 'remoescasso'); prendi(C, 'acqua');
}
async function sBotti(C) {
  await palco(C, 'prova'); C.music('festa'); await C.fade(0, 700);
  await D(C, `pia n| QUESTA È LA NUMERO QUATTORDICI!
    zaira n| Piano. Dobbiamo farla piano.
    pia n| STO PARLANDO PIANO!
    | Accende. Zaira si tappa le orecchie. Una luce bianca apre in due la notte, enorme, e poi niente. Neanche un fischio.
    zaira s| ...Non ha fatto rumore.
    pia n| No?
    | Lo chiede sul serio. Guarda Zaira in faccia per avere la risposta.
    zaira n| No.
    pia t| Allora è venuta bene. Peccato. È bruttissima.
    @pose pia sit
    | Si siede su una cassa di polvere, che è il posto dove si siede di solito.
    pia n| Credono tutti che siano stati i botti. A farmi diventare sorda, dico. Invece è stata una febbre. Avevo sette anni. Una mattina gli uccelli non c'erano più.
    pia n| Il primo Carnevale dopo, papà mi porta in piazza. Fuochi. Io non volevo. Poi ne scoppia uno grosso, e lo sento QUI.
    | Si batte un pugno sullo sterno. Poi prende la mano di Zaira e gliela mette contro una cassa piena, mentre dietro di loro parte la numero quindici.
    @flash ; shake .5 ; sfx fire
    | Non è un rumore. È una porta che si apre nel petto.`);
  const r = await C.choose('Pia aspetta. Le cade cenere sul naso.', ['«L\'ho sentito.»', 'Batterti un pugno sullo sterno']);
  await D(C, [`pia r| VERO?!\n| È un urlo. Si accendono quattro finestre. Zaira non le dice di abbassare la voce.`, `| Due colpi. Pia risponde con due colpi. Poi tre.\npia f| Questo vuol dire «ancora».\nzaira n| E «basta» come si dice?\npia n| NON LO SO. NON MI È MAI SERVITO.`][r]);
  C.give('bomba', 2); legame(C, 'scintille'); prendi(C, 'botti');
}
async function sConti(C) {
  await palco(C, 'conti'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Le tre di notte. Gli altri dormono. Nino russa a tempo di barcarola. Anselmo ha sul tavolo nove anni di registri, copiati a mano.
    zaira n| Quelli non li hai rubati?
    anselmo n| Copiati. L'originale è rimasto al suo posto. Hic.
    zaira g| Anselmo.
    anselmo c| Al suo posto, tranne uno.
    | Le mostra una pagina. Poi un'altra. Le somme salgono da una parte e spariscono dall'altra.
    anselmo n| I pegni scaduti risultano venduti. Ma i soldi della vendita non entrano. Da nove anni. Io segnalavo, e il Direttore scriveva a margine: «Va bene così».
    anselmo n| Guardi i sette. Hanno un taglietto in mezzo. Da queste parti non li fa nessuno, così.
    | Zaira li guarda. Ha già visto un sette con il cappotto. Non ricorda dove.
    | Restano due fette di pane. Lui prende il righello. Lei gli ferma la mano.
    zaira n| Perché lo fai?
    anselmo n| Cosa?
    zaira n| Le parti uguali.`);
  await D(C, `anselmo t| Eravamo sei a tavola e le patate erano cinque. Mia madre serviva. Io guardavo i piatti e non capivo mai dov'era il trucco.
    anselmo t| Poi un giorno ho guardato il suo.
    | Il righello è di legno chiaro, consumato in un punto solo, dove si appoggia il pollice.
    anselmo n| Da allora divido io.`);
  const r = await C.choose('Fuori comincia a schiarire.', ['«Sono sempre giuste, le tue parti?»', 'Prendere la fetta e non dire niente']);
  await D(C, [`anselmo n| No. A volte sbaglio.\nzaira n| Non ti credo.\nanselmo n| Fa bene. Hic.\n| Zaira confronta le due fette. La sua è più larga di due millimetri.`, `| La mangia piano. Quando ha finito si accorge che era più larga di due millimetri. Lui sta già rimettendo a posto i registri.`][r]);
  C.give('pennaA'); legame(C, 'contipari'); prendi(C, 'conti');
}
async function sForno(C) {
  await palco(C, 'forno'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Calle dei Due Pani, le cinque del mattino. Il forno è l'unica finestra accesa.
    geremia n| Buongiorno.
    | Non alza gli occhi. Inforna con una vecchia anta di armadio, tenuta con le mani fasciate.
    zaira n| Un pane.
    geremia n| Uno.
    | Sul banco ne mette due.
    zaira n| Ne ho chiesto uno.
    geremia n| L'altro è di ieri.
    | Zaira lo tocca. Scotta.
    zaira n| ...E la pala?
    geremia n| Impegnata. Si inforna anche senza. Ci si brucia un po' di più.
    | Silenzio. Il fuoco fa il rumore di uno che sfoglia un giornale.
    geremia n| Una volta c'era un gatto, qui. Veniva sul davanzale, la mattina presto. Rubava.
    zaira n| I gatti rubano.
    geremia n| Questo no. Cioè, sì. Ma non ha mai toccato quello sotto. Solo quello sopra. Era un gatto educato.
    | Lo dice al muro. Il muro ascolta con molta attenzione.
    zaira n| E che fine ha fatto?
    geremia n| È cresciuto, credo. I gatti non scrivono.`);
  const r = await C.choose('Il fornaio pulisce un banco già pulito.', ['«Magari è solo che non sa scrivere.»', '«Magari passa ancora, ogni tanto.»', 'Pagare tutti e due i pani']);
  await D(C, [`geremia n| Può darsi. Non ce l'avevo con lui.\ngeremia f| Con i gatti non serve. Basta la finestra.`, `geremia n| Se passa, la finestra è sempre quella.\n| Zaira la conosce, quella finestra. Una volta era più alta.`, `| Conta le monete. Lui ne spinge indietro metà con un dito fasciato.\ngeremia n| Quello di ieri non si paga. È la regola.\nzaira n| Di chi?\ngeremia n| Del forno.`][r]);
  C.give('panettoZ', 2); prendi(C, 'forno');
}
async function sBianco(C) {
  await palco(C, 'tetti'); C.music('lama'); await C.fade(0, 700);
  await D(C, `| Dalla terrazza sopra il canale si vede tutta la città. È un buon posto per vedere se qualcuno ti segue.
    zaira n| Sono tre sere che mi segui. Vieni fuori, che prendi freddo.
    @arriva fermo 19 9.4 left ; walk fermo 14.6 7.6 50
    fermo n| «BUONASERA.»
    zaira n| Quello è lo stesso dell'altra volta.
    fermo n| «È ANCORA BUONO.»
    | Si siede accanto a lei. A un braccio di distanza, misurato. Non fa rumore. Neanche i vestiti.
    zaira n| Cammini sull'esterno del piede. Respiri dal naso e conti. Io quel passo lo conosco.
    | Lui sfoglia il mazzo a lungo. Tira fuori un cartello vecchio, con gli angoli consumati.
    fermo n| «TERZO PIANO.»
    zaira s| ...La Scuola di Vetro.
    fermo n| «UN ANNO DOPO DI TE.»
    zaira n| Terzo piano. Allora avevi la finestra! Quella che non chiudeva. Io sono uscita da lì.
    @music triste
    | Il cartello successivo è pronto. Era pronto da quindici anni.
    fermo n| «QUANDO SONO ARRIVATO L'AVEVANO AGGIUSTATA.»
    | Sotto passa una barca con sopra un'orchestrina. Suonano qualcosa di allegro. Non aiuta.`);
  const r = await C.choose('Fermo guarda la barca. Ha le mani in ordine sulle ginocchia.', ['«Mi dispiace.»', '«Puoi andartene adesso.»', 'Restare seduta lì']);
  await D(C, [`| Lui alza le spalle. Ha un cartello anche per questo, si vede da come lo cerca. Poi decide di non usarlo.`, `fermo n| «E DOVE?»\nzaira n| Non lo so. Io ho cominciato da «fuori».`, `| Restano lì finché la musica non gira l'angolo. Nessuno dei due conta i minuti. È già qualcosa.`][r]);
  await D(C, `zaira n| Senti. Martedì. C'è qualcosa che devo sapere?
    | Fermo cerca nel mazzo. Lo gira. Lo cerca da capo. Alla fine le mette in mano un cartello.
    zaira n| È bianco.
    | Lui annuisce. È la prima volta che non aveva niente di pronto.`);
  prendi(C, 'bianco');
}
export const SERE = {
  voce: ['Con Ortensia: sentire la voce del Direttore', 0, sVoce], acqua: ['Con Nino: la via d\'acqua, un piede alla volta', 0, sAcqua], botti: ['Con Pia: un botto che non faccia rumore', 0, sBotti],
  conti: ['Con Anselmo: rifare i conti del Monte', 0, sConti], forno: ['Da sola: comprare il pane', 0, sForno], bianco: ['Da sola: i tetti, e chi ti segue', 1, sBianco],
};
export async function sera(C, id) { (S.flags.sere ||= {})[id] = 1; await SERE[id][2](C); }
export async function sospetto(C) {
  await palco(C, 'covo'); C.music('triste'); await C.fade(0, 600); set('sospetto');
  await D(C, `| Al ritorno, sotto la porta del magazzino, c'è un biglietto. Stampatello, senza firma.
    zaira n| «Martedì vi aspettano.»
    ortensia n| Bella calligrafia. Brutta trama.
    nino s| Qualcuno ha parlato! Io no! Io ho parlato solo con mia madre!
    ortensia n| Nino.
    nino n| È morta! Le parlo lo stesso!
    pia n| IO L'HO DETTO SOLO SOTTOVOCE!
    | Tutti si voltano verso Pia. Poi, piano piano, verso Anselmo, che non ha ancora detto niente.
    anselmo n| Io non ho niente da nascondere. Hic.
    | È un singhiozzo piccolo. In quel silenzio sembra un piatto che cade.
    nino n| ...Anselmo?
    anselmo t| Non è quello che pensate. Questo lo posso dire. Il resto no.
    | Niente singhiozzo, stavolta. Ma ormai lo guardano tutti.`);
  const r = await C.choose('Aspettano te. È la parte del mestiere che nessuna scuola insegna.', ['«Mi basta così.»', '«Tieni i conti, ma dove li posso vedere.»', '«Cambio un pezzo del piano. Non vi dico quale.»']); S.flags.fiducia = r;
  await D(C, [`zaira n| Se voleva fregarci, sceglieva uno che sa mentire.\nanselmo s| ...Grazie. Credo.`, `anselmo n| Mi sembra corretto.\n| Sposta la sedia sotto la candela, senza che nessuno glielo chieda. È questo che fa sentire tutti un po' peggio.`, `ortensia n| E qual è, il pezzo?\nzaira n| Se ve lo dico, non è cambiato.\n| Non ha cambiato niente. Ma adesso ci crede anche lei.`][r]);
}
export async function vigilia(C) {
  await palco(C, 'covo'); C.music('lama'); await C.fade(0, 700);
  await D(C, `| Martedì. Fuori la città fa l'ultimo giro. Dentro, cinque fette di pane e nessuno che cominci.
    anselmo n| Resta da scegliere la strada.
    nino n| Il canale. C'è una chiusa che porta alle cantine, a ovest. Io vi ci porto. In qualche modo.
    pia n| O DAI TETTI! C'È IL LUCERNARIO, A EST! VI SPARO SU UNA CORDA!
    ortensia n| Oppure dalla porta. Stasera il Monte dà un ballo in maschera per i creditori. Si entra con un inchino.`);
  const r = await C.choose('Come entri in un posto dove, forse, ti aspettano?', ['Dall\'acqua, con Nino', 'Dai tetti, con Pia', 'Dalla porta, con Ortensia']); S.flags.strada = ['acqua', 'tetti', 'porta'][r];
  await D(C, `zaira n| ${['Dall\'acqua.', 'Dai tetti.', 'Dalla porta.'][r]} Chi viene con me lo sa già. Gli altri tengono pronta la via d'uscita.
    | Ortensia stacca una maschera dal soffitto e la porge a Zaira. È semplice, bianca, senza espressione.
    zaira n| No, grazie. Io la mia ce l'ho su da un pezzo.
    ortensia n| Lo so, cara. Era per farle vedere la differenza.
    | Poi mangiano. Comincia Zaira. Gli altri la seguono subito, come se avessero aspettato solo quello.`);
  set('notte');
}

// ================================================================ 4. Il colpo
export async function ingresso(C) {
  const s = S.flags.strada;
  if (s === 'acqua') {
    await palco(C, 'iacqua'); C.music('porto'); await C.fade(0, 800);
    if (asso('acqua')) await D(C, `| Nino sale. Con il piede sinistro. Poi, dopo un tempo lunghissimo, anche con l'altro.\nnino n| Non parlatemi. Non ditemi dove siamo. Se vedete un pesce, tenetevelo.\n| Rema a occhi chiusi, cantando piano. Rema benissimo. È la gondola più dritta di tutta Altariva.\nzaira n| Nino. Siamo arrivati.\nnino s| Di già?`);
    else { await D(C, `| Nino resta sulla riva. Tiene la gondola con una corda, e cammina.\nzaira n| Ci stai portando a spasso.\nnino n| È come avere un cane. Un cane molto lungo.\n@sfx hit\n| Alla chiusa la corda si impiglia. La gondola sbatte contro il muro. Da qualche parte si accende una luce.\nnino s| Non sono stato io! È stata l'acqua!`); allarme(1); }
  } else if (s === 'tetti') {
    await palco(C, 'itetti'); C.music('festa'); await C.fade(0, 800);
    if (asso('botti')) await D(C, `| Pia punta il tubo verso il cornicione. Zaira si tappa le orecchie per abitudine.\n@flash\n| Un lampo bianco. La corda sale, si aggancia, si tende. Non si è mossa nemmeno una tortora.\npia n| Com'era?\nzaira n| Muta.\npia t| Lo sapevo. Che tristezza.`);
    else { await D(C, `pia n| QUESTA È SILENZIOSA!\n@flash ; shake .8 ; sfx fire\n| Si alzano in volo tutte le tortore di Altariva. E anche un gatto, un po'.\npia f| VISTO?\n| In lontananza qualcuno grida «viva il Carnevale». Qualcun altro, più vicino, chiede chi va là.`); allarme(1); }
  } else {
    await palco(C, 'iporta'); C.music('valzer'); await C.fade(0, 800);
    await D(C, `| Il ballo dei creditori. Cento maschere, e sotto ognuna qualcuno che aspetta dei soldi.\nguardiaZ n| Nomi e titoli, prego.`);
    if (asso('voce')) { await D(C, `@passo ortensia guardiaZ -1.5\n| Ortensia fa un passo indietro, dietro una colonna. Dalla colonna esce una voce bassa, che raschia.\n| «Sono con me.»\nguardiaZ s| Direttore! Non sapevo che fosse... Certo. Subito.\n| «E mandi a casa due uomini. Li paghiamo a ore.»\nguardiaZ n| Sissignore!`); set('meno'); }
    else { await D(C, `ortensia n| La Baronessa di Sottoscala, con seguito.\nguardiaZ n| Non è sull'elenco.\nortensia a| Giovanotto. Io sono sull'elenco da prima dell'elenco.`); const r = await C.choose('La guardia sfoglia i fogli. Li sfoglia bene, purtroppo.', ['«È sotto la esse. Di Sottoscala.»', 'Inciampargli addosso', '«Il barone la saluta.»']); await D(C, [`guardiaZ n| Esse... Esse... Sì, c'è un Sottoscala. Ah, no. È il ripostiglio.\n| Troppo tardi. Sono già dentro il ripostiglio. E dal ripostiglio al corridoio.`, `| Zaira si rialza con molte scuse. In mano ha l'elenco, e una matita.\nzaira n| Eccoci qui. In fondo. Vede?\nguardiaZ n| ...L'inchiostro è fresco.\nzaira n| Anche noi, tesoro. Appena arrivati.`, `guardiaZ s| Quale barone?\nortensia c| Ecco. È quello che gli dico sempre anch'io.\n| La guardia ci pensa così a lungo che passano tutti e quattro.`][r]); if (r !== 1) allarme(1); }
  }
  await C.fade(1, 600); set('dentro');
}
export const PARTENZA = { acqua: [8, 39, 'right'], tetti: [41, 39, 'left'], porta: [24.5, 43, 'up'] };
// Una guardia di ronda che si accorge di Zaira. Restituisce lo scontro da fare
export async function visto(C, e) {
  const n = S.flags.viste7 || 0; S.flags.viste7 = n + 1; allarme(1); await C.emote(e.id, '!');
  await D(C, [`guardiaZ a| Ehi! Voi! Il caveau chiude alle otto!\nzaira n| Siamo in anticipo per domani.`, `guardiaZ a| Ladri! Al ladro!\nzaira n| Al plurale o al singolare? Si decida.`, `guardiaZ s| Altri?!\nzaira n| È una serata viva.`, `guardiaZ a| Fermi!\nzaira n| No, lui è vestito di nero.`][Math.min(n, 3)]);
}
export async function vistoMolo(C, e) { await C.emote(e.id, '!'); await D(C, `gildano a| Articolo novanta! Gli estranei non si avvicinano ai carri!\nzaira n| E gli estranei armati?\ngildano n| ...Articolo novantuno.`);
}
export async function lacci(C, e, n) {
  await D(C, [`| Due nodi, uno per scarpa. Poi un colpetto sulla spalla.\n@sfx hit\n| La guardia cade in avanti con molta grazia e resta lì, a chiedersi dove ha sbagliato.\nzaira n| Doppio nodo alla marinara. Me l'ha insegnato uno che ha paura dell'acqua.`, `| Stavolta li lega fra loro. Anche il fischietto. Con lo stesso laccio.\nzaira f| Buonanotte, tesoro.`, `@sfx hit\n| Un tonfo morbido. Il tappeto è di buona qualità.`][Math.min(n, 2)]);
}
export async function porta1(C) {
  await D(C, `| La prima porta è una lastra di vetro spessa un palmo. Dietro si intravede un portiere seduto, con un orecchio enorme. Forse è il vetro.
    | «Parola», dice il portiere. «Con la voce giusta.»`);
  const r = await scegli(C, 'Ortensia si schiarisce la gola.', [['La voce che mastica anice', 'voce'], ['«Aprite. È un ordine.»'], ['«Trenta corone.»'], ['«Per favore.»']]);
  if (r === 0) await D(C, `ortensia n| «Si apre entro la scadenza. Chi non apre ha perso la pazienza. La nostra.»\n| Poi, piano, il rumore di un biscotto secco.\n| La lastra scivola di lato così in fretta che quasi si scusa.`);
  else if (r === 2) await D(C, `ortensia n| «Trenta corone.»\n| Pausa.\n| «Ma il mio stipendio è di trentacinque!»\nortensia n| «Appunto.»\n| La lastra si apre. Il portiere non vuole altri problemi.`);
  else { await D(C, r === 1 ? `ortensia n| «Aprite. È un ordine.»\n| «Il Direttore non dà ordini», dice il portiere. «Sospira.»\n| La lastra si apre lo stesso. Con dietro il turno di notte.` : `ortensia n| «Per favore.»\n| Dall'altra parte, un lungo silenzio.\n| «In nove anni non l'ha mai detto.»\n| La lastra si apre. Con dietro il turno di notte.`); allarme(1); await C.battle('rondaZ'); }
  C.sfx('door'); C.swap('porta1', 'sbarreV1'); set('porta1');
}
export async function porta2(C) {
  await D(C, `| La seconda porta è una grata, e il pavimento davanti alla grata è una bilancia. Un quadrante d'ottone segna zero.
    zaira n| Qui serve il contabile.
    | Anselmo tiene gli appunti sul polsino. «Turno di notte: duecentosessanta chili.» Voi quattro, con le borse, siete duecentosessantanove.`);
  const r = await scegli(C, 'Nove chili di troppo. Cosa resta fuori?', [['Il conto l\'ha già fatto lui, tre sere fa', 'conti'], ['La borsa dei botti: nove chili giusti'], ['Il remo di Nino: tre chili'], ['La merenda di Nino: sei chili']]);
  if (r === 0) await D(C, `| Nella borsa ci sono quattro sacchetti di sabbia, già pesati, con un'etichetta a testa. Su quello di Nino c'è scritto: «Merenda. Non togliergliela.»\n| Li lasciano sulla soglia. Il quadrante sale, trema, si ferma sulla tacca. Precisa.\nzaira f| Grazie, Quarti.`);
  else if (r === 1) { await D(C, `| La borsa resta sulla soglia. Pia, ovunque sia, starnutisce.\n| Il quadrante sale, trema, si ferma sulla tacca. La grata si alza.\nzaira n| La riprendiamo uscendo. Se usciamo dalla parte giusta.`); }
  else { await D(C, `| ${r === 2 ? 'Il remo resta fuori. Nino lo saluta con la mano.' : 'Sei chili di merenda restano fuori. È una delle cose più tristi che si siano viste, al Monte.'}\n| Il quadrante sale. Supera la tacca. Di ${r === 2 ? 'sei' : 'tre'} chili.\n| La grata si alza lo stesso, ma si alza anche una campanella.`); allarme(1); await C.battle('rondaZ'); }
  C.sfx('door'); C.swap('porta2', 'grata1'); set('porta2');
}
export async function porta3(C) {
  await palco(C, 'silenzio'); C.music(null); await C.fade(0, 700);
  await D(C, `| La porta del caveau è tonda, alta due persone. Dietro il primo dente della serratura si vede brillare l'ampolla.
    | Pia e Anselmo sono rimasti alla grata: lei pensa all'uscita, lui tiene il conto delle guardie.
    | Zaira si toglie i guanti. Poi le scarpe. Poi smette di respirare, che è la prima cosa che insegnano.
    @wait 700
    | Primo perno. Secondo perno.
    @wait 700
    | Dietro di lei, qualcuno sta per starnutire.`);
  const r = await scegli(C, 'È uno starnuto grosso. Lo si sente arrivare come un temporale.', [['Una luce senza rumore: si dimentica lo starnuto', 'botti'], ['Un dito sotto il naso'], ['Aspettare i fuochi in piazza']]);
  await D(C, [`@flash\n| Un lampo bianco, muto. Tre bocche aperte. Lo starnuto, dalla sorpresa, torna indietro.`, `| Il dito arriva in tempo. Il naso non è contento. Passa un secondo lungo come una messa. Poi passa anche lo starnuto.`, `| Aspettano. Uno, due, tre. In piazza parte un razzo.\n@sfx fire\n| Lo starnuto e il botto arrivano insieme. L'ampolla trema, ci pensa, resta intera.`][r]);
  await D(C, `| Terzo perno. Zaira appoggia la fronte contro il ferro. Da bambina le dicevano: una serratura è una persona che ha paura. Non bisogna avere fretta.
    zaira n| ...
    @sfx door ; shake .3`); C.swap('porta3', 'caveau1'); await C.wait(900); await caveau(C);
}
async function caveau(C) {
  await palco(C, 'caveau'); C.music('brina'); await C.fade(0, 1100);
  await D(C, `| Gli scaffali arrivano al soffitto. Su ogni scaffale, in fila, cento cartellini.
    | Solo i cartellini.
    zaira s| ...È vuoto.
    @cam 11.6 7 1200 ; wait 600
    | No. In fondo, in mezzo alla sala, c'è una cassa. Verde, con le fasce d'oro.`); set('cavoAp'); C.obj('Il caveau è vuoto. In fondo c\'è una cassa verde: guardala da vicino');
}
export async function cassa(C) {
  await palco(C, 'caveau'); C.music('brina'); await C.fade(0, 500);
  await D(C, `zaira n| Quella l'ho già vista. Con sopra un vassoio di biscotti.
    | Prende un cartellino. «N. 1107. Pala da forno. Venduta.» La data è di tre mesi fa. Il sette ha un taglietto in mezzo.
    @arriva fermo 11.6 14.4 up ; walk fermo 11.6 12.8 60 ; emote zaira ! ; face zaira down
    @music lama
    fermo n| «MI DISPIACE.»
    | È sulla porta. Dietro di lui si vedono le lanterne delle guardie.
    zaira n| Per cosa?
    fermo n| «SIETE IN ARRESTO. ERAVATE IN ARRESTO DA GIOVEDÌ.»
    zaira c| Il Monte è già vuoto. Avete venduto tutto. E stanotte qualcuno doveva risultare il ladro.
    | Fermo non risponde. Non c'è un cartello. Non serve.
    @arriva anselmo 8 14 up ; walk anselmo 9 12.4 110
    nino a| Lo sapevano! Sapevano tutto! La strada, l'ora!
    | Nino guarda Anselmo. Anselmo è arrivato di corsa dall'ingresso, senza fiato. Apre la bocca.
    anselmo t| Io non... Hic.`);
  const r = await C.choose('Le lanterne si avvicinano. C\'è tempo per una frase sola.', ['«Anselmo, dietro di me.»', '«Dopo, me lo spieghi dopo.»', 'Guardarlo e basta']); set('fidata', r === 0);
  await D(C, [`| Anselmo la guarda come se gli avesse restituito trecentomila corone.\nanselmo n| ...Sì. Sì, signorina.`, `anselmo n| Dopo. Glielo giuro. Dopo.\n| Niente singhiozzo.`, `| Lui regge lo sguardo. È la cosa più difficile che abbia fatto in tutta la sera, e la fa.`][r]);
  if ((S.flags.allarme || 0) >= 3) await D(C, `fermo n| «AVETE FATTO UN PO' DI RUMORE.»\nzaira n| Avevi un cartello anche per questo.\nfermo n| «NE HO CINQUE.»`); else await D(C, `fermo n| «NON VI HA SENTITI NESSUNO.»\nfermo n| «COMPLIMENTI.»`);
  await C.battle('fermoZ1'); C.music('guerra');
  await D(C, `@passo fermo zaira -2
    | Fermo arretra di due passi. Si guarda la manica: c'è un taglio. Piccolo, pulito.
    fermo n| «SUL SERIO?»
    @sfx fischietto
    | Fischietti nel corridoio. Tanti.
    pia r| TUTTI GIÙ!
    @flash ; shake 1.2 ; sfx fire
    | Il muro in fondo al caveau, dove prima c'era un muro, adesso ha un'opinione diversa. Dal buco entrano fumo, stelle filanti e la testa di Pia.
    @arriva pia 15.6 6.4 down
    pia r| ERA SILENZIOSO?
    zaira r| MOLTO!
    | Fuori c'è il canale. Tre metri più in basso, e in mezzo ai tre metri niente.
    nino s| No. No no no.
    ortensia n| Nino caro. O l'acqua o la galera.
    nino t| ...In galera c'è l'acqua?
    | Le guardie sono sulla porta. Nino guarda giù. C'è la luna, sotto. Allarga le braccia e se li porta via tutti.
    @sfx ice ; shake .6`);
  await C.fade(1, 300); set('colpo'); await barca(C);
}

// ================================================================ 5. Sull'acqua
async function barca(C) {
  await C.wait(900); await palco(C, 'barca'); C.pose('zaira', 'sit'); C.music('triste'); await C.fade(0, 1600);
  await D(C, `| Le tre di notte. Una gondola in mezzo al canale grande, senza lanterne. Il magazzino delle maschere brucia, laggiù. L'hanno trovato in dieci minuti.
    | Per un pezzo si sente solo il remo.
    ortensia n| Nino.
    nino n| Eh.
    ortensia n| Stai remando.
    nino n| Eh, qualcuno deve...
    @emote nino !
    | Nino guarda il remo. Guarda in basso. Guarda tutti, uno per uno.
    nino s| Siamo sull'acqua.
    zaira n| Da un'ora.
    nino n| ...Non me lo dite più. Va bene così. Ma non me lo dite più.
    | Continua a remare. Rema bene. Da qualche parte, uno che rideva sempre smette un momento di ridere, e guarda.
    @wait 600
    ortensia n| E adesso, contabile, tocca a lei. Credo che ci debba un singhiozzo.
    anselmo t| Sì.
    | Si toglie gli occhiali. Senza sembra uno che si è appena svegliato.
    anselmo t| Io un segreto ce l'avevo. Per nove anni ho mandato delle lettere. «Il Monte le concede altri sei mesi.» Con il timbro e tutto.
    anselmo t| Il Monte non concedeva niente. Le scrivevo io, la sera. Milleduecento lettere false. Era un reato, e ne andavo molto fiero. Non sapevo come dirlo.
    nino s| Quella che è arrivata a papà...
    anselmo n| Marzo, mi pare. Calle del Remo.
    | Nino smette di remare. Solo un momento. La gondola va avanti da sola.
    zaira n| E stasera? Chi li ha avvisati?
    anselmo n| Non io.
    | Aspettano tutti. Si sente l'acqua, un cane, molto lontano una fanfara. Il singhiozzo non arriva.
    pia n| Allora chi?`);
  // La deduzione: chi è il Direttore
  const k = ['voce', 'conti'].filter(asso); await D(C, `zaira n| Qualcuno sapeva la strada perché ci ha dato lei la strada. La lista, il giorno, l'ora.
    zaira n| Quattro che col Monte ce l'avevano a morte. Una suggeritrice, un gondoliere, una fuochista, un contabile licenziato. Se foste una guardia, chi arrestereste?
    ortensia c| Noi. Subito. Che bella compagnia di colpevoli.${k.includes('voce') ? `\n    ortensia n| E poi c'è quella voce. Finta. Che respira dopo. Che mastica anice.` : ''}${k.includes('conti') ? `\n    anselmo n| E i sette. Con il taglietto in mezzo.` : `\n    | Zaira tira fuori il cartellino. Il sette ha un taglietto in mezzo. Lo ha già visto, su un elenco di quattro nomi.`}`);
  const r = await C.choose('Chi c\'è dietro il paravento del Monte?', ['Donna Clelia', 'Fermo', 'Il Grande Vanni']);
  await D(C, [`zaira c| La signora dei biscotti.`, `| Zaira ci pensa. Fermo i sette non li taglia. E se fosse stato lui, il Direttore avrebbe parlato molto meno.\nzaira c| No. La signora dei biscotti.`, `ortensia r| Vanni non sa nemmeno di che teatro è.\nzaira c| Era per esclusione. Allora resta la signora dei biscotti.`][r]);
  await D(C, `| Il quadro si compone da solo, e non è un bel quadro.
    zaira a| La Gilda ruba ai poveri, la notte. La mattina dopo i poveri vanno al Monte a impegnare quello che è rimasto. E il Monte è della Gilda.
    anselmo t| Rubavano da tutte e due le parti del conto.
    ortensia n| E adesso il caveau è vuoto, i colpevoli siamo noi, e il Banco di San Corsaro le paga pure l'assicurazione.
    nino n| E la roba? Millecento cose. Dove sono?`);
  await D(C, `| Silenzio. Poi Pia alza la testa. Ha letto le labbra di Nino.
    pia s| I CARRI.
    zaira n| Cosa?
    pia n| I TRE CARRI DI CARNEVALE! Li paga il Monte! Ho montato i fuochi ieri. Le ruote affondavano nella pietra. Il cartone non pesa così!
    nino n| ...E i barconi. Ogni notte, dal Monte al molo.
    anselmo n| All'alba i carri vanno in mare, a bruciare. Lo sanno tutti. Nessuno conta le barche che tornano.
    ortensia n| Solo che non bruciano. Girano dietro il faro e se ne vanno a farsi vendere altrove.
    @pose zaira - ; shake .3
    | Zaira si alza in piedi. La gondola protesta. Nino chiude gli occhi.
    zaira n| Quando esce il primo carro?
    pia n| Fra tre ore.`);
  await pane(C);
}
async function pane(C) {
  C.music('ninna'); C.pose('zaira', 'sit'); await D(C, `| Anselmo fruga nella borsa. È rimasto un pane solo, bagnato da una parte. Tira fuori il righello, poi guarda Zaira.
    anselmo n| Prima ci dica cosa c'è, là dentro, di suo.
    zaira n| Niente. Io non impegno niente.
    anselmo n| L'ho vista leggere quel cartellino.`);
  const L = [['«Un manico bruciato. Vale quaranta corone.»'], ['«Un debito.»'], ['«È di ieri», ha detto. Scottava.', 'forno']];
  const r = await scegli(C, 'La moneta gira fra le dita. Testa. Testa. Testa.', L);
  await D(C, [`zaira n| È di un fornaio. Non mi ha chiesto niente. Non sa neanche che lo faccio.\nortensia n| E perché lo fa?\nzaira t| Perché quando avevo otto anni mi ha vista rubare. E ha guardato dall'altra parte.`, `zaira n| Da bambina rubavo il pane, sempre dallo stesso davanzale. Un giorno mi hanno vista. Il giorno dopo i pani erano due.\nzaira t| Per un anno. Fanno settecento, più o meno. Con la mora, fate voi il conto.`, `zaira t| C'è uno che da quindici anni lascia aperta una finestra per un gatto. E inforna con le mani.\nzaira t| Io entro nelle case da una vita. Quella è l'unica dove mi avevano già aperto.`][r]);
  await D(C, `| Nessuno fa una battuta. Nemmeno Nino, che ne aveva una pronta.
    anselmo n| Cinque parti.
    @sfx scricchiolio
    | Il righello scricchiola sulla crosta. Cinque parti uguali, su una gondola, al buio. Al millimetro.
    | Zaira prende la sua. È la prima volta, da anni, che sa di preciso quanto le spetta. È una sensazione spaventosa.
    zaira n| Va bene. Il piano di Donna Clelia è finito. Adesso ne serve uno nostro.
    nino n| E ce l'abbiamo?
    zaira g| No. Ma è Carnevale, tesoro. Abbiamo una città intera in maschera e una che sa fare tutte le voci.
    ortensia f| ...Ah. Oh, mi piace.`);
  C.heal(); set('barca');
}

// ================================================================ 6. Il secondo colpo
export async function molo(C) {
  await palco(C, 'molo'); C.music('teatro'); await C.fade(0, 1200); C.area('Il molo dei carri', 'Mercoledì delle Ceneri, l\'alba');
  await D(C, `| L'alba. Tre carri di cartapesta enormi, in fila verso l'acqua. Intorno, i soci della Gilda vestiti da festaioli. Si divertono con molta disciplina.
    pia n| Sono legati. Una corda per carro. Se le tagliamo, non salgono sulle barche.
    zaira n| Allora: una corda per carro. In silenzio, finché dura.
    nino n| E quando non dura più?
    | In fondo alla banchina, dietro l'ultima casa, si sente un brusio. Come di molte persone che cercano di non farsi sentire.
    zaira g| Ortensia sa quando.`); C.obj('Taglia le corde dei tre carri. I soci di guardia vedono solo davanti a sé');
}
export async function carro(C, n) {
  const t = [`| La cornucopia. Zaira infila una mano tra la frutta di cartapesta. Sotto le pere c'è una sedia. Poi un'altra. Poi un letto intero, smontato, con tre leoni sulla testiera.\nzaira f| Buongiorno, conte.`,
    `| Il drago. Ha la pancia piena di scatole. In una, un vestito rosso. In un'altra, un cornetto d'ottone avvolto in un fazzoletto, e una medaglia ancora asciutta.\nzaira n| Il drago dormiva sul tesoro. Originale.`,
    `| L'ultimo carro. Dentiere, orologi, una culla. In fondo, tra due coperte, spunta un manico di faggio, bruciato a metà.\n| Zaira lo tocca con due dita. Poi rimette la coperta al suo posto, e la rimbocca.`][n];
  await D(C, t); if (n === 1) for (const k of ['cornettoP', 'medagliaN', 'ventaglioO']) C.give(k); C.sfx('slash'); (S.flags.corde ||= {})[n] = 1; const k = Object.keys(S.flags.corde).length; ui.toast(`Corde tagliate: ${k} di 3`); return k;
}
export async function parata(C) {
  await palco(C, 'parata'); C.music('festa'); await C.fade(0, 700);
  await D(C, `gildana a| Ehi! Le corde! Chi ha tagliato le corde?
    @arriva contabile 27 12.6 left ; emote gildana !
    zaira n| È stato il drago.
    gildana a| È quella Nott! Prendetela! Articolo...
    | Non fa in tempo a dire quale.`);
  await C.battle('banchinaZ');
  await D(C, `@arriva clelia 29.6 13.4 left ; arriva fermo 31 14.6 left
    clelia n| Zaira cara. Che delusione. Ti avevo dato una strada così comoda.
    zaira n| Portava in prigione.
    clelia n| Ti avrei mandato i biscotti.
    | Dalle calli arrivano altri soci. Dieci. Venti. Hanno tutti il Regolamento in tasca.
    clelia n| Voi siete in cinque, cara. Articolo quaranta: mai in più di sei. Non cresci mai, con i ladri.
    zaira n| Ha ragione. In cinque siamo pochi.
    zaira f| Ortensia? La battuta è tua.
    @cam 16 9 900
    | Ortensia sale su una cassa. È piccola, e sta in piedi come se avesse intorno un sipario. Quando parla non usa la voce di nessun altro.
    ortensia n| Signore e signori di Altariva! Quei carri sono pieni della vostra roba!
    @wait 700
    | Un silenzio. Quello bello, quello che in teatro arriva una volta ogni dieci anni.
    ortensia f| La cena è servita!
    @shake .6 ; sfx level
    | Dalle calli esce tutta la città. In maschera, assonnata, furibonda. In prima fila c'è una nonna con un mattarello.`);
  const w = await C.duel('carnevaleZ'); await D(C, w === 'win' ? `| I soci scappano in ordine alfabetico. Articolo centodue.` : `| È una mischia senza capo né coda. Alla fine restano in piedi solo quelli che cercavano qualcosa di loro. Sono molti di più.`); await palco(C, 'parata2'); C.music('duello'); await C.fade(0, 500);
  await D(C, `| Resta Fermo. In mezzo alla banchina, fra Zaira e Donna Clelia. Dritto come una porta.
    clelia n| Fermo. Il tuo lavoro, per favore.
    fermo n| «SPIACENTE.»
    zaira n| Con me o con lei?
    | Lui guarda il cartello, come se la domanda fosse sua.`);
  const v = await C.duel('fermoZ'); const r = await scegli(C, v === 'win' ? 'Fermo ha un ginocchio a terra. I cartelli sono sparsi ovunque, a faccia in su.' : 'Zaira ha un ginocchio a terra. Fermo si è fermato a un palmo da lei, e non finisce il colpo.', [['Restituirgli il cartello bianco', 'bianco'], ['«La finestra adesso è aperta.»'], ['Passargli accanto']]);
  await D(C, [`| Glielo mette in mano. Lui lo guarda a lungo. Poi prende la matita da dietro l'orecchio, e per la prima volta scrive qualcosa lì per lì. La calligrafia è storta.\nfermo n| «ME NE VADO.»\nclelia s| Fermo?\n| Gira il cartello.\nfermo f| «I BISCOTTI ERANO SECCHI.»`, `| Lui non cerca nel mazzo. Il mazzo è per terra.\nfermo n| ...Lo so.\n| È una voce normale, un po' arrugginita. Donna Clelia non l'aveva mai sentita. Fa un passo indietro.\n| Fermo si sposta di lato. Tanto quanto basta per far passare una persona.`, `| Gli passa accanto. Lui potrebbe allungare una mano. La mano resta dov'è.\n| Dietro di sé, Zaira sente un rumore di carta. Sta raccogliendo i cartelli. Uno lo lascia lì.\n| «BUONA FORTUNA.»`][r]); set('fermoVia', r); C.remove('fermo');
  await D(C, `clelia a| Ingrati! Tutti quanti! Quarant'anni di ordine!
    | Si sfila la penna dalla crocchia. Il Regolamento, a guardarlo bene, ha la copertina di ferro.
    clelia n| Articolo uno, cara. La Gilda non ruba. AMMINISTRA.`);
  await C.battle('cleliaZ'); await palco(C, 'fineC'); C.music('speranza'); await C.fade(0, 600);
  await D(C, `| Il Regolamento è aperto per terra. Il vento gira le pagine da solo, senza fermarsi su nessuna.
    clelia t| Senza di me tornerete a rubarvi fra voi.
    zaira n| Può darsi. Ma non due volte alle stesse persone.
    | La vecchia raccoglie lo scialle. Per un attimo sembra davvero la nonna di qualcuno.
    clelia n| Troveranno un altro capo. La Gilda c'è sempre, cara. E ha buona memoria. E io qui ho finito, ma la cassa comune l'avevo già fatta caricare.
    @cam 34 12.4 900
    | Dietro il terzo carro, su un carretto, c'è la cassa verde.
    clelia f| Articolo duecentoundici. Chi tocca la cassa, la Gilda lo segue. Ovunque. Per sempre. È l'unico articolo che abbiamo sempre rispettato.
    | Se ne va lungo la banchina, a passi piccoli. Nessuno la ferma. Nel punto dove stava è rimasto un biscotto.
    nino n| ...Lo mangia qualcuno?`);
  set('clelia');
}

// ================================================================ 7. I davanzali
export async function notteD(C) {
  await palco(C, 'ripartizione'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| Ci mettono tutto il giorno. Anselmo legge i numeri, Nino porta, Pia lega i pacchi con la miccia avanzata. Le cose tornano a casa una alla volta.
    anselmo n| Millecentosei. Ne manca uno.
    zaira n| Quello lo porto io.
    ortensia n| Potremmo bussare. Dire chi siamo. Ci farebbero un applauso.
    zaira n| Si lascia sul davanzale e si va via. Se uno ti vede, poi deve ringraziarti. È una fatica.
    | Ortensia la guarda. Non dice la sua battuta. È la prima volta che a qualcuno la lascia trovare da solo.`);
  set('davanzali'); C.obj('Lascia gli ultimi pacchi sui davanzali. Il forno per ultimo');
}
export const PACCHI = {
  conte: [`| Il letto con i leoni è già passato dalla porta: ci sono voluti Nino, un cavallo e tre bestemmie. Sul davanzale Zaira lascia solo la prima sedia.\n| Dentro si sente il conte che parla col maggiordomo. «Lasci aperto», dice. «Non si sa mai chi porta qualcosa.»`],
  nonna: [`| Un mattarello, una culla, due paia di occhiali. Al primo piano qualcuno sta già cantando per far dormire qualcun altro.`],
  vanni: [`| Un orologio d'oro. Dietro c'è inciso: «A Vanni, perché ricordi l'ora». Aveva impegnato anche quello.\n| Zaira aggiunge un biglietto con la battuta del terzo atto. Scritta grande.`],
};
export async function pacco(C, k) { await D(C, PACCHI[k][0]); C.sfx('ok'); (S.flags.pacchi ||= {})[k] = 1; ui.toast(`Pacchi consegnati: ${Object.keys(S.flags.pacchi).length} di 3`); if (Object.keys(S.flags.pacchi).length === 3) C.obj('Resta un pacco solo, lungo e stretto. Il forno è a est, vicino al canale'); }
export async function davanzale(C) {
  await palco(C, 'davanzale'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `| Calle dei Due Pani. È quasi l'alba. La finestra è aperta, il forno è acceso.
    | La pala è avvolta in un sacco di farina. Zaira la appoggia al davanzale, piano, e fa per andarsene.
    @arriva geremia 44 23 down ; wait 500
    | Lui è lì, sulla porta. Con le mani fasciate. L'ha vista.
    @emote zaira !
    | Zaira resta con un piede già voltato. Dieci anni di mestiere, e nemmeno una scusa pronta.
    @wait 800 ; face geremia right
    | Geremia guarda dall'altra parte.
    geremia n| Che bel cielo. Oggi non piove.
    | Lo dice al canale. Prende la pala, senza abbassare gli occhi, come se fosse sempre stata lì. Rientra.
    @via geremia ; wait 700
    | Un minuto dopo, sul davanzale, ci sono due pani.
    zaira t| ...È di ieri, eh?
    @wait 900
    | Scottano. Li prende tutti e due. Quella è una regola del forno.`);
  C.give('panettoZ', 1); await ultima(C);
}
async function ultima(C) {
  await palco(C, 'ultima'); C.music('lume'); await C.fade(0, 1000);
  await D(C, `| L'ultima notte dormono tutti sotto il tendone, su un mucchio di stelle filanti. Nino russa. Ortensia, nel sonno, suggerisce.
    | Accanto a loro c'è la cassa verde. Ci hanno contato dentro undicimila corone, e nessuno ha ancora deciso di chi sono.
    | Zaira è sveglia. Dalle calli arriva un passo. Poi un altro. Non sono festaioli. Vanno al passo.
    zaira n| Articolo duecentoundici.
    | Cercano una cassa verde. Dove c'è la cassa, cercheranno anche chi ci dorme accanto.
    | Li guarda. Uno per uno, come si controlla una stanza prima di uscire.`);
  const r = await C.choose('Se la cassa se ne va, la Gilda va dietro alla cassa. È aritmetica.', ['Rimboccare la coperta a Pia', 'Lasciare la moneta a Nino', 'Dire a Ortensia la sua battuta', 'Guardare Anselmo per ultimo']); set('addio', r);
  await D(C, [`| Pia non apre gli occhi. Ma allunga una mano, trova lo sterno di Zaira, e batte tre colpi. Ancora.\nzaira t| No, tesoro. Basta. Si dice così.`, `| Fa per posarla nella sua mano aperta. Poi vede che la mano stringe già qualcosa: una medaglia, categoria «asciutti».\n| Se la rimette in tasca. Le decisioni importanti, alla fine, tocca prenderle da soli.`, `zaira n| «La cena è servita.»\n| L'ha detta malissimo. Ortensia sorride, a occhi chiusi, e le corregge l'intonazione con un dito.`, `| Lui dorme seduto, con il righello nel taschino. Accanto a sé ha lasciato cinque fette di pane, già tagliate. Per domattina.\n| Zaira le conta. Le conta di nuovo. Non prende la sua.`][r]);
  await D(C, `| La cassa pesa come un'altra persona. Zaira se la carica in spalla.
    zaira n| Quando si svegliano penseranno che li ho fregati. Meglio. Uno arrabbiato non ti viene a cercare.
    @walk zaira 36.6 38 40
    | Va fino all'angolo. Poi fa apposta un gran rumore, e si mette a correre.
    @sfx smash ; shake .5
    gildano a| Eccola! È la Nott! HA LA CASSA!
    | E la Gilda le corre dietro. Tutta quanta. In ordine alfabetico.`);
  C.remove('zaira'); await C.fade(1, 900); await singhiozzo(C);
}
async function singhiozzo(C) {
  await palco(C, 'mattina'); C.music('speranza'); await C.fade(0, 1000);
  await D(C, `gildana a| Voi. La ladra con la cassa. Da che parte è andata?
    nino n| Quale ladra?
    pia n| QUALE CASSA?
    ortensia n| «Quale parte?» È una battuta di repertorio.
    gildana c| Lei. L'occhialuto. Lei non sa mentire, lo sanno tutti. L'ha vista andare via?
    | Anselmo si aggiusta gli occhiali. Accanto a lui ci sono cinque fette di pane, e una è intera.
    anselmo n| No.
    @wait 700
    anselmo n| Non ho visto nessuno. Hic.
    @wait 500
    anselmo f| Dormivo. Hic. Non so nemmeno come si chiama. Hic. Non ci mancherà per niente. Hic.
    | La socia anziana lo guarda. Guarda la quinta fetta. Ha una certa età anche lei, e qualcuno, una volta, se n'è andato anche a lei.
    gildana n| ...A nord, quindi.
    anselmo n| Hic.
    | È andata a sud.`);
  await C.fade(1, 1400); await strada(C);
}
// ================================================================ Epilogo
async function strada(C) {
  await palco(C, 'strada'); C.music('bosco'); await C.fade(0, 1600);
  await D(C, `| Tre giorni dopo. Una strada di campagna, una cassa, una ladra seduta sopra.
    zaira n| Undicimila corone. Mi ci compro un palazzo. Undici camini. Le finestre che si chiudono.
    | La Gilda è due colline indietro. C'è tempo per dare un'occhiata.
    @sfx chest ; wait 600
    | Dentro la cassa non ci sono undicimila corone.
    zaira s| ...
    | C'è un registro. Un conto, scritto piccolo, con la riga tirata dritta. «Fornaio Geremia, danni alle mani: trecento. Nonna Pina, interessi non dovuti: ottanta. Conte Bragadin...» Pagine e pagine. Era già tutto diviso. Dall'ultima sera, quando lei credeva che dormissero.
    | In fondo: «Restano mille corone. Diviso cinque.»
    | E un sacchetto. Duecento corone, al centesimo. E una fetta di pane. Ventuno millimetri. Con sopra un biglietto, quattro calligrafie.
    ortensia n| «Uscita a sinistra, passo leggero, senza voltarsi. L'ha fatta benissimo. L'avevo capita dal secondo atto.»
    nino n| «Sono andato fino al faro! In barca! Ho vomitato! Vieni a vedere!»
    pia n| «TI ABBIAMO SENTITA USCIRE. ANCHE IO.»
    anselmo n| «Le parti sono cinque. Se una non si presenta, resta comunque la sua. A.Q.»
    @music lume ; wait 900
    | Zaira chiude il coperchio. Lo riapre. Ci guarda dentro come si guarda un trucco di cui si è appena capito il segreto, troppo tardi.
    zaira t| Lo sapevano.
    zaira t| Lo sapevano, e mi hanno lasciato fare la mia uscita.`);
  const r = await C.choose('Il pane è un po\' secco. Tre giorni.', ['Mangiarlo tutto', 'Metterne via un pezzo', 'Tagliarlo in due, preciso']);
  await D(C, [`| Fino all'ultima briciola. Raccoglie anche quelle, con un dito, dal fondo della cassa.`, `| Un pezzo grande come un'unghia, nella tasca vera, quella dentro. Le altre dieci sono finte.`, `| Preciso. O quasi. Le viene male, e la parte più grande è l'altra. Di due millimetri.`][r]);
  await D(C, `zaira n| Regola numero tre.
    | La dice ad alta voce, alla strada, perché una regola vale solo se qualcuno la sente.
    zaira t| Non affezionarti a chi divide il pane in parti uguali.
    @wait 800
    | Poi si carica in spalla la cassa vuota, che pesa ancora parecchio, perché due colline più indietro c'è chi deve continuare a vederla.`);
  await C.fade(1, 1800); await C.card('Qualche settimana dopo', 'Ponteluce, giorno di fiera', 3800); await piazza(C);
}
async function piazza(C) {
  await palco(C, 'piazza'); C.pose('zaira', 'sit'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| Un paese piccolo, un ponte, una locanda storta. Un buon posto per starci fino a mercoledì.
    bimbo n| Zia, il pane?
    zaira n| Non chiamarmi zia. E aspetta. Si aspetta che ci siano tutti.
    | Sono quattro. Da quando è crollata la miniera li conta ogni mattina, senza farci caso. Tira fuori la pagnotta.
    | Non ha un righello. Usa la moneta: tre monete di crosta a testa. Le parti vengono uguali. Esageratamente uguali.
    bimbo n| Tu non mangi?
    zaira n| Ho già mangiato.
    @wait 600
    | Nessun singhiozzo. È questo il problema, con lei.
    bimbo n| E domani?
    | Domani il pane costa dodici corone. In tasca ne ha tre.
    @pose zaira -
    | Zaira si alza, si sgranchisce le dita, guarda la piazza come si guarda una vetrina.
    zaira n| Domani si trova. Il pane si trova sempre.
    @cam 25 19 2600 ; walk aren 23.6 18.4 34 ; walk contadino 21.6 17.8 34 ; walk donna 22.4 19 34
    | Dal ponte sta arrivando della gente. Un carrettiere, due comari, un soldatino con una sciarpa rossa, la faccia da bravo ragazzo e la borsa chiusa male.
    zaira g| Oh, tesoro.`);
  C.music('titolo'); await C.wait(700); await C.fade(1, 2400); chiudi('zaira', !(S.flags.allarme || 0)); set('finita'); S.obj = ''; C.save();
  await C.card('Il colpo di Zaira', (S.flags.allarme || 0) ? 'Fine' : 'Fine. E nessuno vi ha sentiti entrare', 4600); await C.card('Di quello che successe dopo in quella piazza', 'racconta «Suikofantasy: Il Centesimo Rintocco»', 5200); C.theEnd();
}

// ================================================================ Conversazioni facoltative ai cristalli
CHATS.push(
  { id: 'zVoci', storia: 'zaira', t: 'Una voce in prestito', who: ['ortensia'], bond: 'colpodiscena', if: () => F('covo'), txt: `zaira n| Quante voci sa fare?
ortensia n| Tutte quelle che ho sentito almeno due volte. Una non basta. Una volta sola, la gente finge.
zaira n| E la sua com'è?
| Ortensia apre la bocca. La richiude. È la prima volta che resta senza battuta.
ortensia c| Sa che non me lo ricordo? Devo averla prestata a qualcuno.` },
  { id: 'zRemo', storia: 'zaira', t: 'Le canzoni di Nino', who: ['nino'], bond: 'remoescasso', if: () => F('covo'), txt: `nino n| Le barcarole parlano tutte di acqua. Le ho riscritte.
zaira n| Fammi sentire.
nino f| «Vola la gondola sopra la ghiaia, solida, asciutta, che bella giornata...»
zaira n| Non fa rima.
nino n| È realistica.` },
  { id: 'zMiccia', storia: 'zaira', t: 'Parlare piano', who: ['pia'], bond: 'scintille', if: () => F('covo'), txt: `pia n| COME SI FA A PARLARE PIANO?
zaira n| Ci si immagina che qualcuno dorma.
pia n| Così?
| È un sussurro perfetto. Zaira la guarda a bocca aperta.
pia n| Solo che poi mi viene da immaginare chi è, che dorme. E mi viene voglia di SVEGLIARLO.` },
  { id: 'zRighello', storia: 'zaira', t: 'Ventuno millimetri', who: ['anselmo'], bond: 'contipari', if: () => F('covo'), txt: `zaira n| Perché ventuno?
anselmo n| Prego?
zaira n| Le fette. Ventuno millimetri.
anselmo n| Venti sembrano poche. Ventidue fanno sentire in debito.
zaira n| E tu ci hai pensato.
anselmo n| Tre settimane.` },
  { id: 'zBotte', storia: 'zaira', t: 'Botti e botti', who: ['nino', 'pia'], bond: 'spumante', if: () => F('covo'), txt: `nino n| Quante botti ti servono?
pia n| NESSUNA, I BOTTI LI FACCIO IO!
nino n| No, le botti. Quelle del vino.
pia s| CI METTI IL VINO, NEI BOTTI?
| Si guardano. Piano piano, sulla faccia di tutti e due, si accende la stessa idea.
zaira n| No.
nino n| Non abbiamo detto niente.
zaira n| No lo stesso.` },
  { id: 'zLettere', storia: 'zaira', t: 'Sotto dettatura', who: ['ortensia', 'anselmo'], bond: 'copialettera', if: () => F('sospetto'), txt: `ortensia n| Lei scrive bene, signor Quarti. Ha un tono così ufficiale. Fa quasi paura.
anselmo n| Ho avuto occasione di esercitarmi.
ortensia n| E a chi scriveva?
anselmo n| Ai clienti. Comunicazioni. Di servizio. Hic.
| Ortensia aspetta. Non chiede altro. In quarant'anni ha imparato a riconoscere una pausa che non va riempita.` },
);
