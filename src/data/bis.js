// Giochi nati in una storia che tornano in un'altra, dove ci stanno: uno per storia, breve, con uno schema suo. ATTENZIONE: contiene pezzi di trama di ognuna.
// Ogni funzione si chiama in mezzo a una scena della sua storia. Com'è andata si legge subito e basta: non cambia trama, finali né scontri, e chi sbaglia va avanti.
// SCHEMI sono qui perché la prova (test/bis.cjs) li risolva tutti. In S.flags.bis resta com'è andata, per id di storia.
import { S } from '../state.js';
import { D } from './story.js';
import { ui } from '../ui.js';
import { forma } from '../forma.js';
import { visita } from '../visita.js';
import { governo } from '../governo.js';
import { naso } from '../naso.js';
import { guardia } from '../guardia.js';
import { cordata } from '../cordata.js';
import { gemelli } from '../gemelli.js';
import { cucina } from '../cucina.js';
import { carta } from '../carta.js';
import { melodia } from '../melodia.js';

// Una cavalla grigia: le orecchie dicono la paura, la coda la voglia, come in governo.js
export function cavalla({ p, v }) {
  const c = '#b4b2b6', s = '#6e6c76', b = '#e6e3e0', o = '#26232b', or = [-4, 16, 50, 78][p], testa = p >= 2 ? -9 : v ? 10 : 2, coda = ['M206 88C224 100 222 138 214 168', 'M206 88C234 98 238 132 228 160', 'M206 86C236 72 250 98 246 136'][v];
  return `<svg viewBox="0 0 260 200" role="img" aria-label="Orecchie ${['dritte', 'a metà', 'indietro', 'schiacciate'][p]}, coda ${['ferma', 'che si muove', 'alta'][v]}"><g stroke="${o}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path class="coda v${v}" d="${coda}" fill="none" stroke="${o}" stroke-width="20"/><path class="coda v${v}" d="${coda}" fill="none" stroke="${s}" stroke-width="14"/>
    <path d="M118 120L122 188H133L134 124M182 116L192 150 187 188H198L204 148 198 108" fill="${s}"/>
    <path d="M96 92C104 76 132 80 156 80 182 74 210 78 212 102 212 122 190 132 160 130 126 134 98 126 94 108Z" fill="${c}"/><path d="M112 122C132 134 168 134 194 122 176 138 130 140 112 122Z" fill="${b}" stroke="none"/>
    <path d="M98 114L101 188H113L118 124M176 122L172 152 170 188H182L187 152 196 118" fill="${c}"/><path d="M100 176h13v12h-13ZM170 176h13v12h-13ZM122 178h11v10h-11ZM187 178h11v10h-11Z" fill="${b}" stroke-width="2"/>
    <g transform="rotate(${testa} 116 94)"><path d="M94 112C88 86 78 62 76 42L98 32C116 48 134 70 142 88Z" fill="${c}"/><path d="M92 26C112 30 132 54 146 84 134 82 118 66 106 52 98 44 92 36 92 26Z" fill="${s}"/>
      <g transform="rotate(${or} 90 28)"><path d="M85 31C82 22 85 14 90 9 95 15 96 23 94 31Z" fill="${s}"/></g>
      <path d="M97 32C88 22 74 24 66 34L34 72C27 81 30 91 40 92 48 93 56 88 64 80L90 62C102 54 104 42 97 32Z" fill="${c}"/><path d="M34 72C27 81 30 91 40 92 48 93 53 90 58 85 52 80 47 74 46 58Z" fill="${b}"/><path d="M80 24C70 26 66 34 66 42 74 40 80 34 84 27Z" fill="${s}" stroke-width="2"/><circle cx="38" cy="79" r="2.300" fill="${o}"/><path d="M38 88C44 87 48 85 52 81" fill="none" stroke-width="2"/>
      <g transform="rotate(${or * .8} 78 27)"><path d="M73 30C70 21 74 12 79 7 85 13 86 22 83 30Z" fill="${c}"/></g>
      <ellipse cx="72" cy="47" rx="4.600" ry="${p >= 2 ? 6 : 4.4}" fill="${o}" stroke="none"/><circle cx="70.500" cy="45" r="1.600" fill="#fff" stroke="none"/></g></g></svg>`;
}

const G5 = { passo: 'Un passo', giro: 'La mezza piroetta', fianco: 'Lo scarto', uncino: 'L\'uncino' };
export const SCHEMI = {
  torneo: { titolo: 'I passi sulla sabbia', dice: 'La sabbia è rastrellata di fresco, e qualcuno ci si è già scaldato sopra. Quattro mosse, ognuna una volta: in che ordine?', w: 5, h: 4, da: [2, 3, 0], usura: ['.....', '....1', '..112', '.....'], n: 4, prove: 5, gesti: Object.fromEntries(Object.entries({ passo: 'A', giro: 'GA', fianco: 'DA', uncino: 'ASA' }).map(([k, m]) => [k, [G5[k], m, 1]])) },
  mostro: { titolo: 'Ivo', chi: 'ivo', guarda: 3, dice: '«È lo stomaco. Mi si chiude. È il coraggio, che quando è troppo spinge.»',
    v: { bocca: { n: 'La bocca', t: 'Nives porta vicino la candela. Le gengive sono rosa. Nessuna riga.' }, mani: { n: 'Le mani', t: 'Ferme. Più ferme di stanotte, quando reggevano la lancia.' }, cintura: { n: 'La cintura', t: 'Ha due buchi nuovi, fatti con un chiodo. Tutti e due dalla parte stretta.' }, tasche: { n: 'Le tasche', t: 'Una carota, metà. L\'altra metà l\'ha mangiata qualcuno con i denti piccoli.' }, pancia: { n: 'La pancia', t: 'Prima di toccarla si sente già. Fa il rumore di una sedia trascinata.' } },
    cause: [{ t: 'Ha fame', si: 'Ivo guarda la carota. «Gino è zoppo», dice. «Non può mica cacciare. Io invece sì. Teoricamente.»' }, { t: 'L\'acqua della fontana', k: 'bocca', no: 'La riga blu ce l\'hanno tutti quelli che bevono lì. Lui no: è arrivato da poco.' }, { t: 'Ha paura del cervo', k: 'mani', no: 'Quando Ivo ha paura gli tremano le mani. Adesso no.' }, { t: 'Ha mangiato troppo', k: 'cintura', no: 'Chi mangia troppo i buchi li fa dall\'altra parte.' }] },
  debito: { titolo: 'Primavera', dice: 'Le hanno detto che è sua. A lei, però, nessuno ha chiesto niente.', d: 3, p: 2, v: 0, mosse: 8, secchi: 1, fuori: 1, figura: cavalla, gesti: { secchio: 'Una mela', spalle: 'Voltati' }, altre: ['Prendi la briglia', 'Sciogli il nodo'], tempo: ['di pazienza', 'Lei guarda la strada. Ora o la briglia, o niente briglia.'],
    frasi: { scatta: 'Un passo indietro, e il nodo si stringe. Troppo presto.', tocca: 'Il collo è caldo. Sbuffa nell\'elmo.', resta: 'Resta dov\'è. Ti pesa con un occhio solo.', calma: 'Soffia. Le orecchie tornano su.', noia: 'Assaggia il suo cartellino. Si sta annoiando.', annusa: 'La mela sparisce. La mano, per fortuna, no.', viene: 'Non la vedi, ma senti l\'erba: è venuta lei.', guarda: 'Non la vedi, ma ha smesso di masticare. Ti sta guardando.' } },
  orme: { titolo: 'La coperta', dove: 'Sulla coperta', tasto: 'L\'hanno tenuta loro', quanti: 2, sente: ['fumo', 'cuoio', 'grasso', 'lana'], vero: ['oddoRn', 'teclaRn'], dice: '«Una coperta è come la neve. Chi ci passa resta. Queste ultime notti l\'hanno tenuta in due.»', fatto: '«Loro. A lungo. Nessuno dei due ha dormito.»',
    gente: { oddoRn: { n: 'Oddo', o: ['fumo', 'cuoio', 'grasso'] }, zitaRn: { n: 'Zita', o: ['cipolla', 'cuoio', 'lana'] }, teclaRn: { n: 'Tecla', o: ['fumo', 'grasso', 'lana'] }, meoRn: { n: 'Meo', o: ['cuoio', 'grasso', 'miele'] }, isaRn: { n: 'Isa', o: ['cipolla', 'lana', 'miele'] } } },
  carovana: { titolo: 'Chi resta sveglio', dice: 'Tre turni, uno per uno. Gli otri non si guardano da soli.', due: 1, noi: [], fuori: 'dorme', giusto: { sera: ['sirioCv'], mezza: ['ambraCv'], alba: ['teseoCv'] },
    posti: [{ id: 'sera', n: 'La sera', d: 'Gli altri si addormentano piano. C\'è ancora chi parla.' }, { id: 'mezza', n: 'Il mezzo', d: 'Buio fondo. L\'unica cosa accesa è la stella bassa.' }, { id: 'alba', n: 'L\'alba', d: 'L\'ora dei predoni. Arrivano quando fa freddo e nessuno ha voglia di alzarsi.' }],
    gente: [{ id: 'sirioCv', n: 'Sirio', d: 'Sirio sta sveglio finché ha qualcuno che lo ascolta. Dopo si addormenta a metà della sua frase.' }, { id: 'ambraCv', n: 'Ambra', d: 'Ambra a mezzanotte cerca la stella in ogni caso. Tanto vale che sia di turno.' }, { id: 'teseoCv', n: 'Teseo', d: 'Teseo ha dodici anni di carovane nelle spalle. Se arriva qualcuno, è bene che trovi lui.' }] },
  nord: { titolo: 'Lungo i binari', dice: 'Tre chilometri, una lanterna sola. La neve è alta, e a destra c\'è la scarpata. In che ordine?', gente: [{ id: 'isabo', n: 'Isabò', d: 'Cammina in fretta, con le scarpe sbagliate.' }, { id: 'emma', n: 'Emma', d: 'Ha la lanterna, il fischietto e il regolamento.' }, { id: 'duilio', n: 'Duilio', d: 'Al buio ci vede bene. Purtroppo.' }],
    regole: [{ sa: 1, chi: ['isabo'], perde: 'isabo', va: p => p.isabo > 0, d: 'Isabò ha le scarpe da casa: deve mettere i piedi dove li ha già messi un altro.', r: `| Isabò parte per prima, decisa. Dopo dieci passi la neve le arriva alla vita.\nisabo n| Un momento. Sto valutando il terreno.` },
      { sa: 1, chi: ['duilio', 'emma'], perde: 'duilio', va: p => Math.abs(p.duilio - p.emma) > 1, d: 'Duilio al buio ci vede solo se non ha la lanterna accanto.', r: `| Con la lanterna accanto Duilio non vede più niente. Trova la scarpata. La trova col piede.\nduilio n| È qui. L'ho trovata. Tiratemi su.` },
      { sa: 1, chi: ['emma'], perde: 'emma', va: (p, n) => p.emma === n - 1, d: 'Articolo due: il controllore scende per ultimo. E da dietro la lanterna fa luce a tutti.', r: `| Emma va avanti con la lanterna, e dietro di lei è buio. Quando si volta non c'è nessuno. Sono fermi cento passi più indietro, abbracciati a un palo.\nduilio n| Il palo era gentile.` }] },
  recita: { titolo: 'Lo specchio della regina', dice: 'Ginepra di qua, Fiammetta di là dalla cornice. Quello che una fa a destra, l\'altra lo fa a sinistra.', righe: ['o.#.|....', 'o...|...o', '....|#..#', 'Mx..|x..M'], passi: 12, nomi: ['Ginepra', 'Fiammetta'], volti: ['ginepraSp', 'fiammettaSp'], cade: 'esce dallo specchio. In sala qualcuno tossisce.', fatto: 'Ferme, una davanti all\'altra. Lo stesso braccio alzato.' },
  conti: { titolo: 'La minestra di prova', dice: 'Quella della Compagnia: molto salata, che pizzica. In fondo un po\' amara e un po\' dolce, come la gente che la mangiava. E la cipolla.', ho: ['pane', 'cipolla', 'formaggio', 'fungo', 'erbe', 'pepe'], voglio: { d: 1, s: 4, a: 1, f: 2 }, suo: 'cipolla' },
  rotta: { titolo: 'Dentro il cappello', dice: 'Dove passa la matita passa la nave. Dentro la Vedova le correnti sono contate.', w: 5, h: 6, da: 0, a: 4, tessere: { dritto: 5, curva: 6, trivio: 1 }, muri: [[2, 3, 'nube'], [1, 1, 'nube'], [3, 0, 'nube']],
    posti: [{ id: 'fulmini', x: 3, y: 4, n: 'Fulmini', d: 'Si vede benissimo. È l\'unico vantaggio.' }, { id: 'calma', x: 0, y: 2, n: 'Calma', d: 'Un buco senza vento. Le vele si riposano, il timone si annoia.' }, { id: 'ali', x: 4, y: 2, n: 'Ali', d: 'Qualcosa vola, là in mezzo. Va nella nostra direzione.' }] },
  primo: [0, 3, 4, 3, 2],
};
const segna = (k, v) => { (S.flags.bis ||= {})[k] = v; return v; };

export async function torneo(C) {
  await D(C, `| Prima di salutare, la maschera si è scaldata. Quattro mosse, sempre quelle, da una parte all'altra. Sulla sabbia rastrellata sono rimasti i piedi.
    bruna n| Un attimo. Mi si è slacciato lo stivale.
    | Non si è slacciato niente. Bruna si accuccia e guarda per terra, come si guarda una lama contro luce.`); ui.endSay(); const v = segna('torneo', (await forma(SCHEMI.torneo)).v);
  await D(C, [`bruna n| Non ci capisco niente.\nosvaldo n| Allora fai come faccio io.\nbruna n| Cioè?\nosvaldo n| Sorpresa.`, `bruna n| Metà. Fin qui la seguo, poi la perdo.\ndodo n| Metà è tanto. Io delle pecore ne vedo sempre metà.`, `bruna f| Scarta a destra al secondo passo. Sempre. Chi l'ha imparata così, l'ha imparata tanto tempo fa.\nosvaldo s| Lo leggi dalla sabbia?\nbruna n| Lo leggo da come è consumata. Le cose consumate dicono tutto.`][v]);
}
export async function mostro(C) {
  await D(C, `| Ivo si è appoggiato al muro. Con naturalezza, dice lui.
    nivesG n| Che cos'hai?
    ivo n| Niente. Una ferita antica.
    nivesG d| Siediti. Prima di una visita a domicilio ne faccio una qui.`); ui.endSay(); const v = segna('mostro', (await visita(SCHEMI.mostro)).v);
  await D(C, `${v === 2 ? 'nivesG n| Fame. E basta. Da quanto dai il pranzo al tasso?' : 'nivesG n| ...Fame. Ci ho messo un po\'. Non è una malattia, e non la stavo cercando.'}
    ivo t| La cena, anche.
    | Cencia apre la bisaccia e gli mette in mano un formaggio intero. Poi ci pensa, e gli toglie la crosta.
    cencia n| La crosta è per Gino.`);
}
export async function debito(C) {
  await D(C, `@pose oresteDb -
    oresteDb n| Signora. Io sono Oreste di Valdombra. Mi dicono che lei è mia.
    | La cavalla tira la corda e guarda da un'altra parte. Glielo hanno detto anche a lei, e non è d'accordo.
    pastoraDb n| A me ha dato la schiena per due ore. O è timida, o è offesa.`); ui.endSay(); const r = segna('debito', await governo(SCHEMI.debito));
  await D(C, { mano: `oresteDb s| Ha messo il muso nell'elmo.\npastoraDb f| Cerca da mangiare.\noresteDb f| Anch'io, di solito, quando mi presento.`, corda: `| Oreste prende la briglia. Lei lo segue, a un passo di distanza. È un passo molto lungo, e lo fa notare.\noresteDb n| Ha ragione. Non ho chiesto permesso. La prossima volta chiedo.`, libero: `| Oreste scioglie il nodo e si allontana. Lei resta lì. Poi, siccome nessuno le ha detto di farlo, gli va dietro.\noresteDb n| Leandro mi seguiva allo stesso modo. Lamentandosi.` }[r]);
}
export async function orme(C) {
  await D(C, `| Sulla porta Runa si ferma. Affonda il naso nella coperta, e ci resta.
    zitaRn n| Sa di chiuso? È rimasta sul letto della piccola. Non l'ha toccata nessuno.
    runaRn n| Due.`); ui.endSay(); const v = segna('orme', (await naso(SCHEMI.orme)).v);
  await D(C, `${v === 2 ? 'runaRn n| Oddo. E Tecla.' : 'runaRn n| ...Oddo. E Tecla. Avevano lo stesso fumo addosso.'}
    zitaRn t| Tecla è venuta la prima sera. Ha detto che serviva per il cane.
    runaRn n| Il cane non l'ha annusata.
    @wait 500
    zitaRn t| E lui la mattina la ripiegava. In quattro, come era. Credevo che non dormisse per la rabbia.
    | Runa se la mette sulle spalle. È corta: arriva appena ai gomiti. È una coperta da bambina.`);
}
export async function carovana(C) {
  await D(C, `ambraCv d| Basta segreti. Tre turni di guardia. Chi comincia?
    sirioCv n| Io ho una lunga esperienza di notti in piedi. Di solito scappavo.`); ui.endSay(); const T = (await guardia(SCHEMI.carovana)).turni, g = SCHEMI.carovana.giusto, bene = Object.keys(g).every(k => T[k]?.[0] === g[k][0]); segna('carovana', bene ? 2 : 0);
  const chi = T.alba?.[0]; await D(C, bene ? `| Sirio parla finché l'ultimo non dorme. Poi sveglia Ambra, che era già sveglia, e guardava la stella.
    | All'alba, in fondo alla duna, tre ombre si fermano. Vedono Teseo in piedi, con le braccia conserte. Si ricordano di un impegno.
    teseoCv n| Notte tranquilla.` : `${T.sera?.[0] === 'sirioCv' ? '' : '| Sirio, nel suo turno, non trova nessuno che lo ascolti. Si addormenta su una parola di sei sillabe.\n'}| All'alba, in fondo alla duna, tre ombre si fermano. Zia apre un occhio grande come un tavolo.
    | Le ombre si ricordano di un impegno.
    ${chi === 'teseoCv' ? 'teseoCv n| Li avevo visti.\nsirioCv n| Anche Zia.' : chi === 'sirioCv' ? 'sirioCv c| ...incantesimo... di *sesto* livello...\nteseoCv n| Domani l\'alba la faccio io.' : 'ambraCv n| Li avevo visti.\nteseoCv n| Domani l\'alba la faccio io.'}`);
}
export async function nord(C) {
  ui.endSay(); const r = await cordata(SCHEMI.nord); segna('nord', r.perso ? 0 : 2);
  await D(C, r.perso ? `${r.r}\n| Si rimettono in fila. Davanti chi ci vede, in mezzo chi ha le scarpe da casa, in fondo la lanterna. Funziona. C'era anche sul regolamento.` : `| Davanti Duilio, che chiama le buche per nome. In mezzo Isabò, con i piedi nelle orme di lui. In fondo Emma, con la lanterna alta.
    | Le ombre camminano davanti a loro, lunghissime. Per un pezzo, a guardarle, sembrano in dieci.
    isabo n| Il soldato ha i piedi enormi. È la prima cosa comoda di stanotte.`);
}
export async function recita(C) {
  await D(C, `celsoSp n| «La regina si guarda allo specchio. Lo specchio guarda lei.»
    | Due macchinisti portano in scena lo specchio reale. È una cornice. Lo specchio vero si è rotto a Pratolungo, e nessuno ha avuto il coraggio di scriverlo sul copione.
    ginepraSp s| (Non c'è lo specchio.)`);
  C.spawn('fiammettaSp', 15, 9.2, 'left', { solid: 0 }); await D(C, `| Dall'altra parte della cornice compare Fiammetta. Ha addosso una tenda, e la stessa faccia preoccupata.
    fiammettaSp d| (Ci sono io. Muoviti piano.)`); ui.endSay(); const v = segna('recita', (await gemelli(SCHEMI.recita)).v);
  await D(C, [`| La regina alza una mano. Il riflesso ci arriva un po' dopo. Il loggione lo saluta, e il riflesso, per educazione, risponde.
    fiammettaSp n| (Che cosa dovevo fare, ignorarli?)`, `| Ogni tanto il riflesso è in ritardo. La platea decide che è una cosa profonda.\nginepraSp n| (Hanno preso appunti.)`, `| La regina alza una mano, e lo specchio con lei. La regina si volta, e lo specchio si volta. In galleria un bambino chiede alla madre quanto costa uno specchio così.`][v]);
  C.remove('fiammettaSp');
}
export async function conti(C) {
  await D(C, `| Giovedì sera, tardi. Domani c'è la cena, e una minestra non si fa mai per la prima volta davanti agli ospiti.
    brandoBu n| Quella della Compagnia. Me la ricordo in bocca. Nelle mani, un po' meno.`); ui.endSay(); const v = segna('conti', (await cucina(SCHEMI.conti)).voto);
  await D(C, [`brandoBu t| No. Questa è acqua che ha sentito parlare di una minestra.\n| Butta tutto e ricomincia. Alla quarta pentola smette di pensarci, e viene.`, `brandoBu n| Quasi. Manca qualcosa. Mancano anche trentanove persone che si lamentano.\n| Assaggia, aggiunge, assaggia. A un certo punto, senza sapere perché, basta.`, `brandoBu s| ...È lei.\n| Resta col cucchiaio a mezz'aria. Per un attimo, in cucina, sono in quaranta.`][v]);
}
export async function rotta(C) {
  await D(C, `bice n| E in mezzo?
    dragan n| In mezzo c'è il vento.
    bice n| In mezzo c'è *lei*, capitano. Con il cappello. Mi faccia un segno a matita, per favore, così so dove mettere i chiodi.`); ui.endSay(); const L = (await carta(SCHEMI.rotta)).strada; segna('rotta', L.length); C.sfx('wind');
  const T = { fulmini: `| Fra i fulmini si sta come a teatro, in prima fila. Livia conta i secondi fra il lampo e il tuono. A un certo punto smette, perché non ce ne sono più.`, calma: `| Nella calma le vele si sgonfiano e nessuno parla. Tarcisio ne approfitta per far bollire l'acqua. È l'unico posto dove resta nella pentola.`, ali: `| Le ali sono oche. Quaranta, in ritardo. Volano accanto alla nave per un pezzo, poi quella davanti guarda il timone, guarda Gegio, e cambia strada.\ngegio t| Mi ha giudicato.` };
  await D(C, `${L.map(k => T[k]).join('\n') || `| Dritti, senza fermarsi da nessuna parte. È la rotta più breve, e il capitano sembra quasi deluso.`}\n| Bice segna l'ora. Poi, accanto alla riga a matita, ne tira una col righello.`);
}
export async function primo(C) {
  await D(C, `| Più tardi Ione dorme. La bambina no.
    | Aren prova a ricordarsela. Ha un orecchio che sente una campana storta da tre miglia, e adesso ha paura di sbagliare cinque note.`); ui.endSay(); const e = await melodia(SCHEMI.primo, 'Tre su, due giù'); segna('primo', e === null ? 0 : e ? 1 : 2);
  await D(C, e ? `| Una esce storta. Lui si ferma e la rifà, piano, come si rimette un battaglio.\narenP n| Scusa. Quella non contava.` : e === null ? `| Non la canta. La mormora, senza le note, solo il respiro. Funziona lo stesso.` : `| Cinque note, in fila, giuste. Da quel momento sono anche sue.\narenP c| Le altre due te le canta lei.`);
}
