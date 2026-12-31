// Ferro dolce: dialoghi, lavori e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Ponteluce, diciotto anni prima della storia principale: il primo inverno in cui la fucina è solo di Mina. Suo padre è morto a settembre.
// In dicembre a tutti, uno al giorno, si rompe qualcosa. A cedere è sempre un ribattino di ferro dolce: li ha messi suo padre ad agosto, girando casa per casa, perché lei avesse lavoro e compagnia per tutto l'inverno.
// Ha chiesto a ognuno la stessa cosa: «Quando si rompe, portaglielo. Non dirle niente. E resta un po'.» Undici ribattini stanno in paese, il dodicesimo sotto la griglia della forgia.
// Quando cede quello, il fuoco cade e si spegne, per la prima volta in tre generazioni. Tutti le hanno insegnato a tenerlo acceso, nessuno ad accenderlo. Nella nicchia sotto la griglia c'è l'acciarino, con un biglietto.
// Fatti da rispettare: case.js («Una volta, sì, dieci minuti»), story52.js (i due candelieri «Per quando ceniamo», il guanto destro bruciato in una riga, il vestito mai messo), occhi.js: il nome di suo padre nel registro è bianco, quindi qui nessuno lo dice.
// A che punto si è in S.flags.attoFd (0-3), cose viste in visFd (t<atto><chi>: con chi si è parlato), lavori al fuoco in ferriFd (0-2 ciascuno), che cosa si è detto a Tobia in dettoFd (0-2), finale in finFd.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { ui } from '../ui.js';
import { governo } from '../governo.js';
import { discorso } from '../discorso.js';

export const PALCHI74 = {};
const palco = async (C, id, ms = 500) => { await PALCHI74[id](C); await C.fade(0, ms); };
export const NOMI74 = { minaFd: 'Mina', tobiaFd: 'Tobia', nilloFd: 'Nillo', gualtieroFd: 'Gualtiero', adaFd: 'Ada', ugoFd: 'Ugo', celesteFd: 'Celeste', quinziaFd: 'Signora Quinzia', garzoneFd: 'Garzone' };
const F = k => S.flags?.[k];
export const attoFd = () => F('attoFd') || 0, vistoFd = k => !!F('visFd')?.[k];
export const OBIETTIVI74 = ['Mettiti al banco, quando hai guardato in giro per la fucina', 'Vai alla stufa in piazza, quando vuoi vedere la dimostrazione', 'Siediti vicino a Tobia, quando te la senti', 'Torna alla forgia, quando sai da dove prendere il fuoco'];
// La terza strada vuole tre cose: aver messo in fila i ribattini, aver guardato i candelieri, aver parlato con Tobia al buio
export const TRE74 = ['perni', 'candelieri', 't3tobiaFd'], saTre74 = () => TRE74.every(vistoFd);
const lotta = async (C, id, chi) => { S.party = [...chi]; healAll(); await C.battle(id); S.party = ['minaFd']; healAll(); };

// ---------------------------------------------------------------- Il ferro nel fuoco: si legge dal colore e dalle scintille
const COL = ['#ffd35a', '#f08a34', '#a83428', '#5c5a64'];
export function ferro({ p, v }) {
  const c = COL[p], s = v ? Array.from({ length: v * 7 }, (_, i) => `<circle cx="${50 + (i * 47) % 165}" cy="${96 - (i * 29) % (30 + v * 24)}" r="${1.4 + i % 3 * .6}" fill="#ffd98a"/>`).join('') : '';
  return `<svg viewBox="0 0 260 200" role="img" aria-label="Il ferro è ${['giallo', 'arancione', 'rosso scuro', 'grigio'][p]}, ${['niente scintille', 'qualche scintilla', 'molte scintille'][v]}"><defs><radialGradient id="fdB"><stop offset="0" stop-color="${c}" stop-opacity="${[.6, .42, .2, 0][p]}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="124" cy="112" rx="124" ry="70" fill="url(#fdB)"/><path d="M30 134H232L214 152H158L164 176H188V190H84V176H108L112 152H70C46 152 32 146 30 134Z" fill="#3e4250" stroke="#1c1c26" stroke-width="3"/><path d="M32 134H230" stroke="#7d8496" stroke-width="4"/>
    <path d="M34 122L172 122C190 122 200 112 200 98 200 88 192 82 184 86" fill="none" stroke="#1c1218" stroke-width="22" stroke-linecap="round"/><path d="M34 122L172 122C190 122 200 112 200 98 200 88 192 82 184 86" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round"/>${p < 2 ? '<path d="M40 118H170" stroke="#fff4c8" stroke-width="3" opacity=".7"/>' : ''}
    <path d="M2 128L42 122" stroke="#2a2a34" stroke-width="13" stroke-linecap="round"/><g class="coda v${v}">${s}</g></svg>`;
}
const LAV = o => ({ figura: ferro, scena: 'forgia', gesti: { passo: 'Un colpo', fermo: 'Rimettilo sui carboni', secchio: 'Nillo, soffia!', spalle: 'Lascialo fare' }, tempo: ['di caldo', 'Si è raffreddato. Adesso si finisce a freddo, o lo si lascia così.'], conta: ['Manca un colpo', 'colpi'], legge: 'Guarda il colore. Guarda le scintille.', altre: ['Finiscilo a freddo', 'Lascialo com\'è'],
  frasi: { scatta: 'Un rumore secco, da piatto. Era freddo: si è aperta una crepa.', tocca: 'Un colpo pieno. Il ferro ci si appoggia, e resta lì.', resta: 'Un colpo buono. Il colore scende.', calma: 'I carboni respirano. Il colore torna su.', noia: 'Caldo di più non serve. Si sta consumando.', annusa: 'Il mantice sbuffa. Anche Nillo.', viene: 'Non lo tocchi. Il ferro si stende da solo, come uno che si siede.', guarda: 'Mani ferme. Una scintilla sale, poi un\'altra.' }, ...o });
export const FERRI = [
  LAV({ titolo: 'Il manico del paiolo', dice: 'Un gancio da rifare. Suo padre diceva: da caldo ti ascolta, da freddo si ricorda.', d: 2, p: 2, v: 0, mosse: 7, secchi: 2 }),
  LAV({ titolo: 'La cerniera di Ada', dice: 'Una spina lunga, da fare dritta. Ada la vuole dritta. Con Ada non si discute.', d: 3, p: 2, v: 0, mosse: 9, secchi: 2 }),
  LAV({ titolo: 'La griglia', dice: 'Il primo ferro nel fuoco nuovo. Pesa più degli altri, e non è il ferro.', d: 3, p: 3, v: 0, mosse: 10, secchi: 2 }),
];
async function lavora(C, n) { ui.endSay(); const r = await governo(FERRI[n]), v = { mano: 2, corda: 1, libero: 0 }[r]; (S.flags.ferriFd ||= [])[n] = v; return v; }

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE74 = [
  { scatola: ['Il ribattino rotto del paiolo è di ferro dolce: lucido, tenero, nuovo.', `| Una scatola di latta, per i pezzi che si cambiano. Dentro c'è il ribattino del paiolo, spezzato in due.
      | Mina lo piega con le dita. Con le *dita*.
      minaFd n| Ferro dolce. Sul manico di un paiolo. Ma chi ce lo mette, il ferro dolce su un...
      | Lo sa, chi. Lo rimette nella scatola.`],
    quaderno: ['Ad agosto suo padre ha aggiustato undici cose in una settimana. Il prezzo non l\'ha scritto.', `| Il quaderno dei conti di suo padre. L'ultima pagina è di agosto: undici lavori in una settimana. Lui di solito ne faceva quattro.
      | «Gualtiero, paiolo. Ada, cerniera. Ugo, zappa. Pozzo, catena...» Accanto, la colonna dei prezzi è vuota.
      minaFd t| (Tossiva. Gli dicevo di riposarsi. Diceva: dopo.)`],
    fuoco: ['Il fuoco della fucina è acceso da tre generazioni. La sera si copre, la mattina si scopre.', `| Il fuoco. L'ha acceso suo nonno, e nessuno l'ha più spento. La sera lo si copre di cenere, la mattina lo si scopre e gli si dà da mangiare.
      | Mina lo sa fare da quando aveva cinque anni. È la prima cosa che ha imparato, prima di leggere.
      minaFd n| Buongiorno.
      | Il fuoco fa un rumore piccolo. Di mattina è di poche parole anche lui.`],
    insegna: ['Sull\'insegna c\'è scritto «Fabbro». Nessuno ha il coraggio di dirlo.', `| L'insegna è dentro, contro il muro: il vento l'ha tirata giù la settimana scorsa. C'è scritto «Fabbro», con le lettere di suo nonno.
      nilloFd n| Per me ci sta anche una A. Se la *o* la fai un po' storta.
      minaFd n| Si appende com'è.
      nilloFd n| Certo. Io dicevo per dire. Però ci sta.`] },
  { catena: ['Anche alla catena del pozzo ha ceduto un ribattino solo, dello stesso ferro.', `| La catena del pozzo è a terra da stamattina. Mina la passa fra le dita, maglia per maglia. Sono tutte buone.
      | Ha ceduto un ribattino solo, in cima. Lucido. Tenero.
      minaFd n| (E quattro. Cinque, con la campanella di Celeste.)
      | Se lo mette in tasca. Tintinna con gli altri.`],
    listino: ['Le Ferriere vendono ghisa: costa meno, e non si aggiusta.', `| Un cartello stampato, coi fiori intorno. «FERRIERE RIUNITE DI ALTARIVA. Stufa Primavera, modello quattro. Paioli, cerniere, zappe. In vera ghisa.»
      | I prezzi sono la metà dei suoi. Sotto, in piccolo: «In caso di rottura non si ripara. Se ne compra un'altra.»
      minaFd n| (Almeno lo dicono.)`],
    ponte: ['I cardini del mulino li ha fatti suo nonno. Girano ancora senza rumore.', `| Dal ponte si sente la ruota del mulino. Fra le pale c'è già il ghiaccio, sottile, come una pelle.
      | I ferri della ruota li ha fatti suo nonno. Quando era piccola suo padre la portava qui a sentirli.
      minaFd t| «Che cosa senti?» «Niente.» «Brava. È quello, il rumore giusto.»`] },
  { perni: ['Undici ribattini, tagliati dalla stessa barra. In fila, la fila non è finita: ne manca uno.', `| Mina rovescia la scatola sul banco. Undici ribattini, da undici case. Li mette in fila, senza un motivo.
      | Poi il motivo lo vede. I tagli combaciano. Uno finisce dove comincia l'altro: vengono tutti dalla stessa barra.
      minaFd n| (Papà. In trent'anni non hai sbagliato un ribattino. E in una settimana ne sbagli undici.)
      | Prova la barra vecchia, quella appoggiata alla forgia. Fra l'ultimo ribattino e la barra c'è uno spazio, largo un dito.
      minaFd s| (*Dodici*. Dov'è, il dodicesimo?)`],
    candelieri: ['Due candelieri d\'ottone, uguali. Sotto c\'è inciso: «Per quando ceniamo».', `| I candelieri di Tobia. Sono sul banco da nove giorni, ancora nella paglia. Lui l'ottone lo gira così sottile che suona.
      | Li capovolge, per vedere il punzone. Non c'è il punzone. C'è una scritta: «Per quando ceniamo».
      | «Quando», non «se». Mina rimane un po' a guardare quella parola.`],
    contratto: ['Le Ferriere comprano la fucina e danno a Mina un posto da capofucina, ad Altariva.', `| Il contratto della signora Quinzia. Mina lo legge due volte, cercando la fregatura.
      | Non c'è. La paga è il triplo. C'è una casa con due finestre. C'è scritto «capofucina», al femminile, con la *a* in fondo.
      minaFd t| (Era più facile se era una fregatura.)`],
    vestito: ['Il vestito chiaro è pronto da ottobre. È ancora piegato.', `| La cassapanca. Lenzuola buone, due tovaglioli, un vestito chiaro. Era per ottobre.
      | A settembre avevano detto: aspettiamo un po'. A ottobre non l'aveva detto nessuno.
      | Richiude piano, perché non cigoli. Non cigola mai: i cardini li ha fatti lei.`] },
  { griglia: ['Il dodicesimo ribattino era sotto la griglia.', `| La griglia pende da una parte, come una mascella. Dove si attaccava al muro c'è un ribattino spezzato: lucido, tenero.
      | Mina lo raccoglie. Scotta ancora. Non lo molla.
      minaFd n| Dodici.`],
    nicchia: ['Nella nicchia c\'era l\'acciarino, col biglietto di suo padre.', `| La nicchia sotto la griglia. Senza la griglia rotta non l'avrebbe vista nessuno. L'acciarino è nuovo, il segno del pollice no.
      | Rilegge il biglietto, quello lungo. «Sei giorni ci ho messo. Tua madre avrebbe riso per tutti e sei.»
      minaFd t| (Me l'avevi detto, di agosto, che uscivi a fare due passi.)`],
    cenere: ['Sotto la cenere non c\'è rimasto niente. Nemmeno una brace.', `| Mina passa la mano sulla cenere, piano, come si fa la mattina. Aspetta di sentire il caldo da qualche parte.
      | È tiepida. Poi è cenere.
      minaFd c| ...`] },
];
// ---------------------------------------------------------------- Chi c'è, e che cosa dice. a: la prima volta; b: dopo
export const GENTE74 = [
  { nilloFd: { a: `nilloFd n| Ho contato i mantici di stamattina. Trecentododici. Dopo i trecento il braccio diventa di un altro.
      minaFd n| Puoi riposarti.
      nilloFd s| E il fuoco?
      | Nillo ha nove anni. A settembre è entrato, ha preso il mantice e non ha chiesto niente. Mina lo paga in pane, chiodi storti e verità.`, b: `nilloFd n| Trecentotredici.` },
    adaFd: { a: `adaFd n| Non ho fretta. La bottega senza cerniera non si chiude, ma tanto con questa neve chi vuoi che rubi.
      minaFd n| Allora potevi venire domani.
      adaFd n| Domani? E se domani nevica?
      | Fuori nevica da quattro giorni. Ada si siede sulla cassa, tira fuori un sacchetto di castagne e lo mette in mezzo.`, b: `adaFd n| Mangia. Sono di quelle che non pesano.\n| Quello che Ada dice sul peso, in paese, non lo prende sul serio nessuno.` },
    ugoFd: { a: `ugoFd n| Mi si è rotta la zappa.
      minaFd n| Ugo, è dicembre. Che cosa stavi zappando?
      | Ugo guarda la neve, fuori. La neve non lo aiuta.
      ugoFd n| ...Provavo.`, b: `ugoFd n| Si sta bene, qui. Col caldo. Aspetto ancora un po', se non do noia.` } },
  { gualtieroFd: { a: `gualtieroFd n| Il paiolo va che è una meraviglia! Ci ho fatto la zuppa per dodici.
      minaFd n| Ne hai tre, di clienti.
      gualtieroFd n| Appunto. Ne avanza. Stasera te ne porto una scodella. Anzi due. Anzi vieni tu, che il tavolo è lungo e a me rimbomba.`, b: `gualtieroFd n| Alle sette. O alle otto. O quando vuoi. Tanto sono lì.` },
    celesteFd: { a: `celesteFd n| Hai il passo di chi porta del ferro in tasca. Dalla parte destra.
      minaFd n| Cinque ribattini. Uno è della tua campanella.
      celesteFd n| Tuo padre è passato anche da me, ad agosto. Ha girato tutto il paese in una settimana, e tossiva. Gli ho detto: riposati.
      minaFd t| E lui: dopo.
      celesteFd n| E lui: dopo.
      | Celeste apre la bocca per dire un'altra cosa. Poi la richiude. Si vede che le costa.`, b: `celesteFd n| No, no. Niente. Non ho detto niente. L'avevo promesso. Cioè: niente.` },
    quinziaFd: { a: `quinziaFd n| Lei mi guarda le mani.
      minaFd n| Sono mani da fabbra.
      quinziaFd n| Ventidue anni, all'incudine di mio marito. Poi le spalle. Un giorno alzo il martello, e il martello resta giù.
      | Lo dice come si dice che ore sono.
      quinziaFd n| Io non vendo stufe perché odio il ferro, signorina. Le vendo perché una stufa di ghisa non ha bisogno delle spalle di nessuno.`, b: `quinziaFd n| Il contratto è sul suo banco. Io parto lunedì, con o senza. Con, sarei più contenta.` },
    tobiaFd: { a: `tobiaFd n| Domenica. Ho parlato con Gualtiero, mi presta la stanza di sopra. Cucino io.
      minaFd s| Tu?
      tobiaFd n| Ho detto cucino, non ho detto bene.
      minaFd f| ...Domenica finisco la catena del pozzo. Dopo.
      tobiaFd n| Dopo.
      | Sorride. Ce l'ha pronto, quel sorriso. Lo tira fuori ogni volta che lei dice quella parola.`, b: `tobiaFd n| Va bene anche tardi. Va bene anche freddo. Io lo dico, poi vedi tu.` } },
  { nilloFd: { a: `nilloFd n| La signora ha detto che ad Altariva i mantici vanno ad acqua. Da soli. Giorno e notte.
      minaFd n| Comodo.
      nilloFd t| Sì. E quelli che prima soffiavano, dove li mettono?
      | Mina non lo sa. Gli passa un chiodo storto, dei più belli.`, b: `nilloFd n| Comunque io ci verrei. Se vai. Porto poca roba.` },
    adaFd: { a: `adaFd n| La cerniera va benissimo. Mai andata così bene.
      minaFd n| Allora perché sei qui?
      | Ada guarda le castagne. Guarda il soffitto. Ha la faccia di una che pesa le parole, e una volta tanto le pesa giuste.
      adaFd n| Per la cerniera.`, b: `adaFd n| Va via a mezzanotte, il freddo grosso, dicono. O viene. Uno dei due.` } },
  { gualtieroFd: { a: `gualtieroFd t| È venuto ad agosto. Ha preso il mio paiolo, che era sanissimo, e gli ha messo quel ribattino. Mi ha detto: «Quando si rompe, portaglielo. Non dirle niente. E resta un po'.»
      minaFd n| ...E tu sei rimasto due ore.
      gualtieroFd n| Ero venuto per dieci minuti. Poi si stava bene.`, b: `gualtieroFd n| La zuppa la porto lo stesso, sai. Anche se non si rompe più niente.` },
    adaFd: { a: `adaFd t| Anche a me. «E resta un po'.» Gli ho chiesto quanto. «Quanto costa?», mi ha detto. Gli ho detto: niente. L'unica volta nella vita.
      minaFd n| E le castagne?
      adaFd n| Quelle erano mie.`, b: `adaFd n| Cento volte ero lì lì per dirtelo. Non si dovrebbe dare un segreto a una che vende.` },
    ugoFd: { a: `ugoFd n| La zappa non si rompeva. Ho aspettato fino a dicembre, poi ho provato a zappare la neve. Me l'aveva detto lui, che dovevo venire.
      | Si tormenta il cappello.
      ugoFd n| Ho avuto paura che non toccasse mai a me.`, b: `ugoFd n| Sono restato poco. Non sapevo se potevo di più.` },
    celesteFd: { a: `celesteFd c| L'ho sentito, sai, quando si è spento. C'è sempre stato un rumore piccolo, sotto a tutti gli altri. Da quando sono nata.
      minaFd t| È colpa mia. Quella griglia dovevo guardarla.
      celesteFd n| Tuo padre l'ha guardata per te. Ha scelto lui quando.`, b: `celesteFd n| Il fuoco si può prendere in tanti posti. Bisogna solo sapere chi ce l'ha.` },
    tobiaFd: { a: () => `tobiaFd n| Se cerchi una fiamma, io una ce l'ho.
      minaFd n| Dove?
      | Non risponde subito.
      tobiaFd t| Su, da Gualtiero. Domenica ho apparecchiato lo stesso. Ho acceso la candela al tuo fuoco, passando, che tu eri di spalle. L'ho rifatto ogni sera.
      minaFd s| Ogni sera?
      tobiaFd n| Una candela dura cinque ore. Bastava arrivare alla mattina, e avere un po' di fede.`, b: `tobiaFd n| È ancora accesa. Ma quella non te la porto io. Quella, bisogna venirci.` },
    quinziaFd: { a: `quinziaFd n| In ghisa non sarebbe successo.
      | Poi guarda il ribattino, sul palmo di Mina. Lo prende. Lo piega con le dita.
      quinziaFd t| No. In ghisa si sarebbe rotto tutto il resto. ...Mio marito li metteva sulle falci. Me n'ero dimenticata.`, b: `quinziaFd n| Una fucina spenta vale meno, signorina. Lo dico contro il mio interesse: non me la venda stasera.` } },
];
export const genteFd = n => Object.keys(GENTE74[n]);

// ---------------------------------------------------------------- L'apertura
export async function apertura(C) {
  await palco(C, 'inizio', 900);
  await D(C, `
    | A Ponteluce il fuoco della fucina è acceso da tre generazioni. Suo nonno l'ha passato a suo padre. Suo padre, a settembre, l'ha passato a lei, e poi è andato a stendersi un momento.
    | Adesso è dicembre. Mina ha ventidue anni e un grembiule troppo largo.
    nilloFd n| C'è Gualtiero col paiolo. C'è Ada con una cerniera. C'è Ugo con la zappa. E non sono le otto.
    minaFd s| Tutti oggi?
    nilloFd n| È il freddo. Col freddo il ferro si rompe.
    @wait 300
    gualtieroFd n| Mi è caduto il manico. Dentro. Era una zuppa di *ceci*.
    minaFd n| Te l'aveva aggiustato mio padre, ad agosto.
    | Gualtiero tossisce. Guarda il soffitto. È un soffitto normale.
    gualtieroFd n| Eh. Il freddo.
    minaFd n| Lascialo lì. Lo faccio subito.
    gualtieroFd n| Senza fretta! Aspetto. Mi siedo un attimo. Non ti accorgi nemmeno che ci sono.`);
  const v = await lavora(C, 0);
  await D(C, [`minaFd t| È venuto male.\ngualtieroFd f| Tiene! È il manico di uno che ha avuto una vita. Mi piace.\n| Lo prende come se fosse d'argento.`,
    `minaFd n| Finito a freddo. Si vede.\ngualtieroFd n| Io vedo un manico. Ci si può appendere un vitello.`,
    `| Il ferro si chiude da solo, in un ricciolo. Mina lo guarda. È il ricciolo di suo padre. Le è venuto senza pensarci.\ngualtieroFd t| ...È il suo.\nminaFd n| È un manico, Gualtiero.`][v] + `
    | Il manico è finito da un pezzo. Gualtiero resta seduto altre due ore, e racconta di un oste che apre una locanda. Era una storia sua.`);
}

// ---------------------------------------------------------------- Il primo giorno: la cerniera, i candelieri, la slitta
async function giorno1(C) {
  await palco(C, 'banco', 600); await D(C, `adaFd n| La voglio dritta.\nminaFd n| È una cerniera, Ada. Se non è dritta non gira.\nadaFd n| Appunto. Io te lo dico.`);
  const v = await lavora(C, 1);
  await D(C, [`adaFd n| Gratta un po', in fondo.\nminaFd t| La rifaccio.\nadaFd n| Guai a te. Così sento quando entra qualcuno.`, `adaFd n| Quasi dritta. Il quasi te lo pago uguale.`, `adaFd n| Dritta. Dritta! La appendo in vetrina, altro che porta.`][v]);
  await palco(C, 'tobia', 600);
  await D(C, `
    | Verso sera, sulla porta c'è uno coperto di neve fino alle sopracciglia. Ha tre mesi di Altariva addosso e una cassetta sotto il braccio.
    tobiaFd f| Buonasera. Cercavo la fabbra più brava di Ponteluce.
    minaFd s| Tobia! È l'unica.
    tobiaFd n| Allora ho fatto bene a non chiedere in giro.
    | Tobia lavora l'ottone. A ottobre dovevano sposarsi. Poi c'è stato settembre.
    | Apre la cassetta. Nella paglia ci sono due candelieri.
    tobiaFd n| Li ho torniti io. Domenica ceniamo? Io, te, due candele. Nessuno che bussa.
    @sfx knock
    @wait 400
    ugoFd s| Mina! La slitta del ferro si è piantata al valico! E intorno ci sono i *lupi*!
    minaFd n| È il mio ferro.
    | Guarda Tobia. Ha già rimesso il cappello.
    tobiaFd n| Dopo.
    minaFd f| Dopo.`);
  await palco(C, 'slitta', 700);
  await D(C, `
    | La slitta è inclinata nella neve alta. In cima al carico, seduta dritta con le mani in grembo, c'è una signora col cappello.
    quinziaFd n| Finalmente. Buonasera. Quello più magro mi ha già assaggiato la valigia.
    nilloFd s| Sono *tanti*!
    minaFd d| Nillo, dietro di me. Tobia, quello che hai in mano è un candeliere.
    tobiaFd n| È quello che avevo in mano.`);
  await lotta(C, 'lupiFd', ['minaFd', 'tobiaFd', 'nilloFd']);
  await D(C, `
    | I lupi se ne vanno in fila, offesi. Uno si porta via un guanto della signora.
    quinziaFd n| Quinzia, Ferriere Riunite di Altariva. Cercavo il fabbro di Ponteluce.
    minaFd n| Sono io.
    quinziaFd n| Cercavo quello grande.
    @wait 500
    minaFd t| ...Sono io.
    | La signora la guarda meglio. Poi scende dalla slitta, e le dà la mano senza guanto.
    quinziaFd n| Allora è con lei che devo parlare.`);
}
// ---------------------------------------------------------------- La stufa Primavera
async function giorno2(C) {
  await palco(C, 'stufa', 700);
  await D(C, `
    | In piazza c'è mezza Ponteluce. In mezzo, su quattro zampe da leone, la Stufa Primavera modello quattro. Ha uno sportello col sorriso.
    quinziaFd n| Un solo pezzo di ghisa. Niente chiodi, niente ribattini, niente fabbro. Garzone, un po' di carbone.
    garzoneFd n| Quanto?
    quinziaFd n| Un po'.
    | Il garzone è nuovo, e la gente guarda. Ne mette un sacco. *Un* sacco.
    nilloFd n| Mina. Quel rumore lo faceva la nostra pentola, prima che la nonna perdesse le sopracciglia.
    minaFd s| Dov'è la valvola di sfogo?
    quinziaFd n| C'è scritto sul manuale. Il manuale è... Garzone, con che cosa ha acceso?
    | Il garzone guarda la stufa. La stufa gli sorride, tutta rossa. Poi alza una zampa.
    minaFd d| *Via tutti!*`);
  await lotta(C, 'stufaFd', ['minaFd', 'tobiaFd', 'nilloFd']);
  await palco(C, 'stufaRotta', 600);
  await D(C, `
    | La Primavera si ferma contro il pozzo, fa un sospiro e si apre in quattro, come una mela.
    minaFd n| Non c'era niente che potesse cedere.
    quinziaFd n| È il suo pregio.
    minaFd n| È il motivo. Se non cede niente, cede tutto.
    | Lo ha detto con una voce che non è la sua. È quella di suo padre, e parlava di falci. «Un punto debole ci vuole, Mina. Uno piccolo, dove dici tu. Così il resto si salva.»
    | Si mette una mano in tasca. I ribattini tintinnano.
    quinziaFd n| Signorina, sarò franca. Le stufe si vendono anche così. Fra dieci anni una fucina in un paese come questo non ci sarà più. Io le offro di comprarla adesso, e un posto ad Altariva. *Capofucina*.
    minaFd n| Ho il fuoco acceso.
    quinziaFd n| Lo so. Lo avevo anch'io.`);
  await palco(C, 'giorni', 800);
  await D(C, `
    | Nove giorni. La campanella di Celeste, il chiavistello del mulino, la culla della figlia del carradore. Ogni mattina qualcuno bussa, posa una cosa rotta sul banco e poi si siede.
    | La cena di domenica è diventata la cena di domenica prossima.`);
}
// ---------------------------------------------------------------- Che cosa si dice a Tobia
export const FRASI74 = {
  fuoco: { t: 'Il fuoco non posso lasciarlo. Neanche per una sera.', v: 0, r: `tobiaFd n| Lo so. Ti ho visto coprirlo, la sera. Lo fai come si rimbocca un letto.` },
  paura: { t: 'Se mi fermo, mi accorgo che lui non c\'è.', v: 1, r: `| Tobia posa quello che ha in mano.\ntobiaFd t| Potevi dirmelo a ottobre.\nminaFd t| A ottobre non lo sapevo.` },
  resta: { t: 'Potresti restare tu.', v: 0, r: `tobiaFd n| A fare l'ottone per chi? Qui i candelieri li comprano una volta nella vita. E ne usano uno.` },
  voglio: { t: 'Ci volevo venire, a quella cena. Tutte e due le volte.', v: 1, r: `| Lui guarda la cassetta con la paglia.\ntobiaFd f| Anch'io volevo che venissi. Tutte e due le volte.` },
  dopo: { t: 'Dopo l\'inverno è diverso. Dopo.', v: 0, r: `tobiaFd c| Dopo è un bel posto, Mina. Ma non ci abita nessuno.` },
  grazie: { t: 'Hai aspettato più di quello che ti avevo chiesto.', v: 1, r: `tobiaFd n| Non era aspettare. Era venire qui, ogni volta.` },
};
async function notte(C) {
  await palco(C, 'sera', 700);
  await D(C, `
    | Tobia è seduto sulla cassa, vicino al fuoco. Ha il cappello in mano. Ha già salutato Nillo, e Nillo ha fatto finta di niente.
    tobiaFd n| Ho preso il posto alle Ferriere. Parto domattina, con la slitta della signora. C'è posto anche per te. Non te lo chiedo per farti decidere. Te lo dico perché c'è.`);
  ui.endSay(); const fila = await discorso({ titolo: 'Che cosa gli dice Mina?', dice: 'Il fuoco è basso. Fra poco bussa qualcuno: ci stanno tre frasi.', max: 3, tasto: 'Digliele', visto: [vistoFd('candelieri') ? 'Sotto i candelieri c\'è scritto «quando», non «se».' : 'I candelieri sono ancora nella paglia.', vistoFd('vestito') ? 'Il vestito è pronto da ottobre.' : 'Lui non ha mai chiesto perché.'], voci: Object.fromEntries(Object.entries(FRASI74).map(([k, q]) => [k, { t: q.t }])) });
  const v = fila.reduce((n, k) => n + FRASI74[k].v, 0); S.flags.dettoFd = v === 3 ? 2 : v ? 1 : 0;
  for (const k of fila) await D(C, `minaFd n| ${FRASI74[k].t}\n${FRASI74[k].r}`);
  await D(C, ['| Restano zitti. È un silenzio educato, di quelli che si usano coi clienti.', '| Restano zitti. Lui si rimette il cappello, poi se lo toglie di nuovo.', '| Restano zitti. Ma è un silenzio più comodo di prima, e nessuno dei due ha fretta di uscirne.'][S.flags.dettoFd]);
  await palco(C, 'gelo', 700);
  await D(C, `
    @sfx knock
    | È Gualtiero. Gli si è gelato il vino. Dietro c'è Ada, con una coperta. Dietro Ada c'è Ugo, con Celeste a braccetto. Dietro c'è tutta la strada.
    gualtieroFd n| È la notte più fredda da quarant'anni. Le stufe non tirano. Tu tiri?
    minaFd n| Io tiro. Entrate, e chiudete.
    | Si mettono intorno alla forgia, stretti. La signora Quinzia si siede fra Ugo e un sacco di carbone. Qualcuno fa girare le castagne.
    nilloFd n| Trecento e uno. Trecento e due...
    @wait 500
    @sfx knock
    | Un rumore piccolo, secco. Mina lo conosce. L'ha sentito undici volte, quest'inverno, nelle mani degli altri.
    minaFd s| No.
    @shake 1.4 ; sfx smash
    | La griglia si piega da un lato. Il fuoco scivola giù, tutto insieme, nella vasca dell'acqua.
    @sfx ice
    @wait 900`);
  await palco(C, 'spento', 1200);
  await D(C, `
    | Il buio, in una fucina, nessuno di loro l'aveva mai visto. E il silenzio: mancava un rumore che non sapevano di sentire.
    nilloFd s| Riaccendilo.
    @wait 500
    nilloFd n| Mina? Riaccendilo.
    minaFd t| ...Non so come si fa.
    | Tre generazioni le hanno insegnato a tenerlo acceso. A coprirlo, a scoprirlo, a dargli da mangiare. Ad *accenderlo*, nessuno. Non era mai servito.
    | Tasta il muro sotto la griglia. Dove c'era il ferro c'è una nicchia. Dentro c'è qualcosa, avvolto in una pezza.
    | Un acciarino. E un foglio, con la scrittura di suo padre, quella grossa, da conti.
    nilloFd n| Leggi. Ti faccio luce io. Cioè, no. Leggi alla finestra.
    | «Mina. Questo non te l'ho insegnato, perché non lo sapevo neanch'io. L'ho imparato ad agosto. Sei giorni ci ho messo.»
    | «Il fuoco era di mio padre, e poi mio, e a te l'abbiamo dato già acceso. Non è giusto. Almeno una volta uno lo deve accendere lui.»
    | «Gli altri undici erano per farti compagnia. Questo è perché tu smetta di aver paura che si spenga. Vedi? Si è spento. Che ore sono?»
    @wait 700
    minaFd t| ...
    | Nella fucina nessuno si muove. Undici persone guardano per terra, tutte insieme.
    minaFd s| *Farmi compagnia?*`);
}
// ---------------------------------------------------------------- Da dove si prende il fuoco
async function fuoco(C) {
  await palco(C, 'scelta', 600);
  await D(C, `
    nilloFd n| Sono passati otto minuti. Li ho contati.
    gualtieroFd n| In casa mia la stufa è ancora calda. L'ho accesa da te, a ottobre dell'anno scorso.
    ugoFd n| Anche la mia. Con la paletta.
    adaFd n| Tutte. Tutte quelle di Ponteluce. Da sempre.
    | Mina ha l'acciarino in una mano, e il dodicesimo ribattino nell'altra. La guardano tutti. Aspettano che dica lei.`);
  const op = ['Dall\'acciarino. Il primo colpo, storto, lo dà lei.', 'Dalle case. Una paletta di brace per ogni porta.']; if (saTre74()) op.push('Da una candela accesa, sopra la locanda. Ci va lei.');
  const f = S.flags.finFd = await C.choose('Da dove prende il fuoco Mina?', op); await FINALI[f](C);
}
const fine = async (C, n, prima, righe) => {
  await C.fade(1, 500); const v = (await palco(C, 'nuovo', 700), await D(C, prima), await lavora(C, 2));
  await D(C, `| La griglia nuova è ${['storta, e tiene', 'un po\' storta, e tiene', 'dritta, e tiene'][v]}. In un angolo Mina ci mette un ribattino di ferro dolce. Uno solo, dove dice lei.\nnilloFd n| Così si rompe.\nminaFd f| Così si rompe *lì*.`);
  await palco(C, 'mattina', 900); await D(C, righe);
  await palco(C, 'coda', 1000);
  await D(C, `
    | Diciotto anni dopo, un uomo grande come una porta si ferma davanti all'incudine. È il fabbro più bravo che Mina abbia mai visto. È lì da mezz'ora, e non ha ancora parlato.
    | Guarda la griglia. Si china. Con un dito tocca un ribattino, in un angolo. È lucido, tenero. Lo cambia ogni dicembre.
    goran n| Ah.
    fabbro n| È ferro dolce.
    goran n| Sì.
    @wait 600
    goran n| Chi ti ha insegnato?
    fabbro f| Mio padre. Fino a dicembre.
    | Goran ci pensa. Poi prende la sedia vicino al fuoco, quella che c'è sempre in più, e si siede un po'.`);
  chiudi('ferro', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500); await C.card('Fine', storia('ferro').fini[n]); await C.theEnd();
};
const VIA = () => ['tobiaFd n| Se passi da Altariva.\nminaFd n| Se passi da Ponteluce.\n| Tutti e due annuiscono. Tutti e due sanno che è lontano.', 'tobiaFd n| I candelieri tienili tu. Sono pesanti da portare.\nminaFd n| Sono d\'ottone sottile, Tobia.\ntobiaFd n| Appunto.', 'tobiaFd f| Non è andata male, sai.\nminaFd f| No. È andata tardi.\n| Si abbracciano a lungo. Ha ricominciato a nevicare, e nessuno dei due lo dice.'][F('dettoFd') || 0];
const FINALI = [C => fine(C, 0, `
    | Il primo colpo viene storto. L'aveva detto. Il secondo le scortica un dito. Al nono salta una scintilla, e cade nella paglia dei candelieri.
    nilloFd s| Fuma. *Fuma!*
    | Mina ci soffia sopra, piano, con le mani intorno. Undici persone trattengono il fiato per non spegnerla.
    @wait 500 ; sfx heal
    | È una fiamma piccola, un po' storta. Suo nonno non l'ha mai vista. Suo padre nemmeno.
    minaFd f| ...Buonasera.
    nilloFd n| Dieci minuti giusti.`, `
    | La mattina la slitta è pronta. La signora Quinzia ha strappato il contratto in due: una metà l'ha tenuta. «Per le mie spalle», ha detto.
    ${VIA()}
    | Un candeliere Mina lo mette sulla mensola. L'altro nella cassapanca, sotto il vestito chiaro.
    | Poi appende l'insegna. La *o* di «Fabbro» l'ha fatta un po' storta. A guardarla bene, adesso è una *a*.
    nilloFd f| L'avevo detto, che ci stava.`),
  C => fine(C, 1, `
    | Escono tutti insieme, nella neve. Tornano uno alla volta, con le mani intorno a qualcosa: una paletta, un coccio, una pentola senza manico. Dentro c'è un pezzo rosso.
    gualtieroFd n| Questa è tua. Cioè, di tuo nonno. L'ha data a mia madre.
    adaFd n| Peso garantito. Stavolta davvero.
    | Undici mucchietti di brace, uno sull'altro. Da soli sono quasi niente. Mina ci soffia sopra.
    @wait 500 ; sfx heal
    | Il fuoco si alza, uguale a prima. È sempre stato lì, in tutte le case. Lo tenevano loro.
    nilloFd n| Dieci minuti giusti.`, `
    | La mattina la slitta è pronta. La signora Quinzia lascia il contratto sul banco, senza firma. Dietro ha scritto: «Mandi qualcuno a insegnarci i ribattini. Pago bene.»
    ${VIA()}
    | Un candeliere Mina lo mette sulla mensola. L'altro nella cassapanca, sotto il vestito chiaro.
    | In paese per un po' non si rompe più niente. Alle otto bussano lo stesso.
    gualtieroFd n| Non si è rotto niente. Posso stare?
    minaFd f| La sedia è quella.`),
  C => (async () => {
    await palco(C, 'cena', 900);
    await D(C, `
      | Sopra la locanda c'è una stanza piccola, col soffitto basso. Una tovaglia, due piatti, due bicchieri. In mezzo c'è una candela corta un dito.
      | La fiamma è la sua. La riconosce: tira un po' a sinistra, come tutto quello che esce dalla fucina.
      tobiaFd n| Puoi prenderla e andare. Ti aspettano al freddo.
      | Mina guarda la candela. Guarda la sedia. Fuori c'è un paese intero che batte i denti.
      minaFd n| Che cosa c'è da mangiare?
      tobiaFd s| ...Zuppa di ceci. È di due ore fa. È fredda.
      minaFd f| Allora ceniamo.
      @wait 700
      | La zuppa è salata. Parlano di ottobre, senza mai dire ottobre. Lui le racconta un tornio, lei un ricciolo. Ridono una volta sola, ma bene.
      minaFd t| Domani parti lo stesso.
      tobiaFd n| Domani sì.
      | È la cena più corta del mondo. Poi lei prende la candela, ci mette la mano davanti, e scende le scale piano piano.`);
    await fine(C, 2, `
      nilloFd a| Dieci minuti! Avevi detto *vado e torno*!
      minaFd f| Sono andata. E sono tornata.
      | Ada le guarda la bocca. C'è una briciola. Ada, per la seconda volta in vita sua, non dice niente.
      @wait 500 ; sfx heal
      | La candela tocca la paglia, la paglia il carbone. È lo stesso fuoco di prima. Ha solo cenato fuori.`, `
      | La mattina la slitta è pronta. La signora Quinzia ha chiesto a Mina un sacchetto di ribattini. Li ha pagati il doppio, contandoli davanti a tutti.
      ${VIA()}
      | Un candeliere Mina lo mette sulla mensola. L'altro nella cassapanca, sotto il vestito chiaro. Adesso «quando» è stato una volta. Non tutti possono dirlo.
      | In paese parlano ancora di quei dieci minuti. Perché proprio dieci non l'ha mai chiesto nessuno. Ada lo sa, e non lo dice.`);
  })()];
export const giorni74 = [giorno1, giorno2, notte, fuoco];
