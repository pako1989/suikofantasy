// Incarico facoltativo del capitolo 3, a Vostrad: le stelle che nessuno vede. Le regole comuni sono in incarichi.js, il disegno in un tratto solo in src/stelle.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { stelle } from '../stelle.js';
import '../art/propsI.js';
import { INCARICHI, VESTI, affida, corso, fatto, stato, rifai } from './incarichi.js';
const aperto = () => F('saya') && !F('cap4');
INCARICHI.push({ id: 'stelle', t: 'Il cielo sopra il fumo', cap: 3, dove: 'Vostrad', premio: 'un carboncino', aperto,
  ora: () => F('v_padre') ? 'Il fuochista ha raccontato tutto, e ha lasciato a voi la scelta. Vesna aspetta, accanto al cavalletto.' : F('v_capra') ? 'Le stelle di Vesna ci sono, ma non sono in cielo: sono finestre. Lo sa solo chi gliele ha insegnate. Suo padre fa il fuochista, davanti alle caldaie.' : F('v_mestolo') ? 'Il Mestolo è fatto. La Capra e la Porta vanno cercate da sopra il fumo: sul ponte della Malanotte adesso c\'è un telescopio.' : 'Vesna disegna le stelle, ma a Vostrad il fumo le copre e lei non le ha mai viste. Prima di salire a cercarle bisogna imparare il Mestolo, sulla sua carta.',
  poi: () => F('v_finestre') ? '«Carta delle stelle basse», con i numeri civici. All\'Accademia l\'hanno respinta. A Vostrad ne hanno chieste quaranta copie.' : 'Tre costellazioni che non stanno su nessun libro. Vesna le disegna ancora, tutte le sere, e la soglia della Porta è tornata accesa.' });
LOOKS.vesna = { ...LOOKS.ragazzaX, skin: '#f2d0b6', hair: '#d8dbe6', eye: '#6a9a8a', coat: '#34456e', trim: '#e6dcc8', collo: '#e6dcc8', pants: '#3a3a4a', glove: '#2c2a34' }; delete LOOKS.vesna.weapon;
Object.assign(STORY.names, { vesna: 'Vesna' });
ITEMS.carboncinoV = { name: 'Carboncino di Vesna', slot: 'acc', mod: { mag: 8, res: 5 }, price: 0, d: 'Magia +8, Resistenza +5. Ne resta un dito. Basta per tre costellazioni, se non si stacca la mano.' };

// ---------------------------------------------------------------- Le tre costellazioni
export const CIELO = {
  mestolo: { titolo: 'Il Mestolo', carta: 1, punti: [[30, 62], [84, 48], [134, 74], [172, 104], [186, 176], [262, 172], [268, 100]], linee: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]], fatto: 'Il Mestolo. Tutto d\'un fiato.', aiuto: 'Si comincia dal manico. O si finisce lì.' },
  capra: { titolo: 'La Capra', punti: [[28, 62], [72, 98], [188, 94], [50, 200], [130, 156], [206, 200], [262, 84], [236, 28]], linee: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 1], [4, 5], [5, 2], [2, 4], [2, 6], [6, 7], [7, 2]], fatto: 'La Capra. Con la coda e tutto.', aiuto: 'La coda ha una linea sola: di lì si può solo cominciare o finire.' },
  porta: { titolo: 'La Porta', spenta: 0, punti: [[82, 214], [218, 214], [82, 142], [218, 142], [82, 72], [218, 72], [150, 24]], linee: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [4, 6], [5, 6], [0, 3], [1, 2], [2, 5], [3, 4]], fatto: 'La Porta. E la soglia è accesa.', aiuto: 'Una porta si comincia sempre dalla soglia.' },
};
const traccia = async (C, k) => { C.end(); const e = await stelle(CIELO[k]); C.scene(); if (e !== null) S.flags.v_e = (S.flags.v_e || 0) + e; return e; }, segna = (C, k) => { set(k); C.save(); rifai(C); };

const mestolo = async C => {
  C.scene(); await D(C, `vesna n| Il Mestolo è facile. Un tratto solo, senza staccare la mano, e mai due volte sulla stessa riga.\naren n| È una regola delle stelle?\nvesna n| È una regola di papà. Dice che il carbone costa.`);
  if (await traccia(C, 'mestolo') === null) return D(C, `vesna n| Riprova quando vuoi. La carta è tanta, è il cielo che manca.`);
  await D(C, `vesna s| Non hai staccato la mano!\naren n| Mi hai detto di non staccarla.\nvesna f| Sì, ma di solito la gente non ascolta.\nvesna n| Ecco le altre due, copiate. La Capra ha la coda. La Porta ha un arco in cima. Vi ho fatto portare a bordo il telescopio dell'Accademia. L'hanno buttato via perché non serviva.\naren n| E se lassù non ci sono?\n@wait 400\nvesna d| Me lo dici lo stesso.`); segna(C, 'v_mestolo');
};
const telescopio = async C => {
  C.scene(); await D(C, `| La Malanotte fa un giro largo e si ferma sopra Vostrad. Il fumo adesso è sotto, piatto e grigio come un mare. Sopra non c'è più niente in mezzo.\nnives s| Aren. Guarda quante.\n@wait 500\naren n| Il foglio dice: coda, schiena, due corna.\n| Cercano a nord. Cercano a sud. Le stelle vere sono migliaia, e nessuna ha voglia di fare la capra.\nnives t| Non c'è. E neanche la Porta. Con che faccia glielo diciamo?`);
  await D(C, `| Il telescopio è vecchio, e il piede cede. Il tubo si inclina piano, da solo, finché non guarda in basso.\naren s| ...Nives.\nnives n| Lo rimetto su.\naren s| No. Lascialo così.\n| Sotto, nel fumo, ci sono delle luci. Piccole, gialle, ferme. Una è più in fuori delle altre. Come una coda.`);
  if (await traccia(C, 'capra') === null) return D(C, `| Il fumo si richiude un momento. Le luci restano dove sono.`);
  await D(C, `nives s| È la Capra. È identica al foglio.\naren n| Non sono stelle. Sono finestre.\n@wait 400\nnives n| E quella è la Porta. Guarda, con l'arco. Però ne manca una, in basso a sinistra. Sul foglio c'è, e lì è buio.\naren n| Chi le ha insegnato queste stelle?\nnives n| Suo padre. Ha detto suo padre.\n| Dalla prua si vedono le caldaie del palazzo. Davanti alla porta c'è un uomo con la fascia in testa, e guarda in su, verso la nave.`); segna(C, 'v_capra');
};
const padre = async C => {
  C.scene(); await D(C, `aren n| Lei è il padre di Vesna.\nfuochista s| Che ha combinato?\naren n| Ci ha chiesto di guardare le stelle da sopra il fumo.\n@wait 600\nfuochista t| ...E voi avete guardato.\naren n| Sopra non c'è nessuna Capra. Sotto sì.\n| Il fuochista rovescia un secchio e ci si siede. Ci mette un po'.`);
  await D(C, `fuochista n| Aveva cinque anni. La portavo con me sul tetto delle caldaie, che è caldo. Mi ha chiesto dov'erano le stelle, perché in un libro c'erano. Io ho guardato su, e c'era il fumo. Ho guardato giù, e c'era una finestra accesa.\nfuochista n| Le ho detto: eccola lì.\n@wait 400\nfuochista n| La sera dopo ne voleva un'altra. Così sono andato a bussare. Casa per casa. «Scusi, lei a che ora spegne?»\naren s| A tutti?\nfuochista n| Un lume per finestra, alla stessa ora, finché la bambina non dormiva. Quattordici anni fa. Poi nessuno gli ha detto che potevano smettere.\nfuochista t| Adesso le candele sono contate. Quelle, no. Quelle non le conta nessuno.`);
  await D(C, `aren n| Perché non glielo dice?\nfuochista n| Lo sapete che cosa faccio, io, qui? Spengo le ciminiere. Una alla volta, perché non c'è più niente da bruciare. E ogni volta il cielo si pulisce un poco.\n@wait 500\nfuochista t| Una sera o l'altra mia figlia alza la testa e ci trova le stelle vere. Sono io che gliele scopro. E nessuna è una capra.\n@wait 400\naren n| Una è spenta. Nella Porta, in basso a sinistra.\nfuochista c| È casa nostra. Quel lume lo accendeva mia moglie. Sono quattro anni che torno, mi siedo, e resto al buio.\naren n| Vesna sul foglio l'ha messa.\n| Il fuochista non risponde. Si fruga in tasca. Tira fuori un mozzicone di candela, lo guarda, e lo rimette via con cura.\nfuochista n| Ditele quello che volete. Io non sono buono.`); segna(C, 'v_padre');
};
const fine = async C => {
  if (!F('v_scelto')) {
    await D(C, `vesna n| Siete tornati. Avete la faccia di chi ha visto qualcosa.\nvesna n| Non qui. Sopra.\n| Il tetto delle caldaie è tiepido. Vesna si siede sul bordo, nel punto esatto dove il ferro è più lucido. Ci si siede da quattordici anni.\nvesna d| Allora. Ci sono o non ci sono?`);
    const r = await C.choose('Vesna tiene il foglio con tutte e due le mani.', ['«Sono finestre.»', '«Ci sono. Tutte e tre.»']); if (!r) set('v_finestre');
    await D(C, r ? `aren n| Ci sono. Tutte e tre.\n| Lo dice guardandosi gli stivali.\n@wait 500\nvesna f| Anche papà, quando dice le bugie, si guarda le scarpe.\naren s| Non è una bugia. Le ho viste.\nvesna n| Lo so. Hai solo lasciato fuori da che parte guardavi.` : `aren n| Sono finestre, Vesna. Ci sono tutte. Ma sono in basso.\n@wait 600\nvesna n| Una ha le tendine.\naren s| ...Come?\nvesna n| L'occhio della Capra. Avevo nove anni, e l'occhio della Capra ha chiuso le tendine. Le stelle non hanno le tendine.`);
    await D(C, `aren s| Lo sapevi. E l'Accademia?\nvesna n| All'Accademia ho portato quello che vedevo. Sono loro che hanno guardato dalla parte sbagliata.\n@wait 400\naren n| Allora perché ci hai mandati su?\nvesna n| Perché io le ho sempre viste da qui. Volevo sapere se sono una Capra anche per qualcuno che non è figlia di papà.\n@wait 400\nvesna t| E perché la soglia della Porta è spenta da quattro anni. A lui io non riesco a dirlo. Speravo che ve ne accorgeste.`); set('v_scelto'); C.save();
  } else await D(C, `| Il tetto delle caldaie è ancora tiepido. Sotto, le finestre si accendono una alla volta.`);
  await D(C, `| Una campana batte l'ora. In fondo al fumo si accende una finestra. Poi un'altra. Poi l'arco. La soglia è l'unico posto buio.\nvesna n| La Porta. Falla tu. Io la so troppo bene.`);
  if (await traccia(C, 'porta') === null) { await D(C, `vesna n| Non c'è fretta. Fino a mezzanotte restano accese. È l'accordo.`); return false; }
  await D(C, `| In basso a sinistra, dove era buio, trema qualcosa. Si spegne. Si riaccende. È una luce piccola: un mozzicone di candela, e una mano che non è pratica.\n@wait 700\nvesna s| ...È casa mia.\n| Dietro il vetro c'è un uomo con la fascia in testa. Non può vederli, da laggiù. Alza la mano lo stesso.\n@wait 500\nvesna r| L'ha messa storta! La mamma la metteva a destra!\n| Ride, e con la manica si toglie la fuliggine dagli occhi. Ce n'è parecchia, stasera.`);
  await D(C, F('v_finestre') ? `vesna d| Rifaccio la carta. Tutta. «Carta delle stelle basse». Con il numero civico di ognuna, e il nome di chi accende.\naren n| All'Accademia che diranno?\nvesna g| Che non esistono. E io gli darò l'indirizzo.` : `vesna n| La carta la lascio com'è. Tre costellazioni. Se qualcuno chiede dove sono, gli dico: aspetti che faccia buio.\naren n| E tuo padre?\nvesna f| Lui crede che io non lo sappia. Io credo che lui lo sospetti. Siamo una famiglia molto unita.`);
  const ben = (S.flags.v_e || 0) < 3; await D(C, `vesna n| Tieni. È quello del primo Mestolo. Il carbone costa, quindi non perderlo.${ben ? '\nvesna n| E questo è da parte del palazzo di fronte. Hanno fatto una colletta. Hanno detto: «Per quelli della nave, che guardavano giù».' : ''}`); C.give('carboncinoV', 1); C.gold(ben ? 120 : 70); return true;
};
const affido = affida('stelle', `vesna n| Fermo. Non alzare la testa, che ti entra la fuliggine negli occhi e poi dai la colpa a me.\n| Ha un paio di occhialoni sulla fronte e un foglio inchiodato a un cavalletto. Sul foglio, sette punti e una riga nera.\naren n| Che cosa disegni?\nvesna d| Il cielo.\n@wait 400\n| Aren alza la testa. Fumo. Da una parte all'altra.\nvesna n| Lo so. Ho diciannove anni e non ho mai visto una stella. Qui non le ha viste nessuno. Però so tre costellazioni a memoria: il Mestolo, la Capra e la Porta. Me le ha insegnate papà.\nvesna a| Le ho portate all'Accademia. Hanno detto che non esistono.\nvesna n| Loro hanno i libri. Voi avete una nave che passa sopra il fumo.`,
  `vesna f| Allora salite, guardate e me lo dite. Se ci sono, o se non ci sono. Prima però impara il Mestolo, qui sulla carta. Se non sai come si disegnano, guardi per niente.`, `vesna n| Non importa. Tanto non scappano. Credo.`,
  () => F('v_capra') ? `vesna n| Avete guardato? No, aspetta. Prima parla con papà. È davanti alle caldaie, e vi ha visti fermare la nave.` : `vesna n| La Capra ha la coda, la Porta ha l'arco. Il telescopio è sulla vostra nave, a prua. Attento al piede: cede.`,
  () => F('v_padre'), fine, C => turns('vesna' + (F('v_finestre') || 0), ...(F('v_finestre') ? [`vesna f| Il numero dodici mi ha chiesto se può essere una stella anche lui. Gli ho detto che c'è posto nella coda.`, `vesna n| Ieri papà ha spento un'altra ciminiera, e in alto si è visto un puntino. Era bello. Ma non aveva l'indirizzo.`] : [`vesna n| Ieri papà mi ha chiesto se la Porta si vede bene. Ho detto: benissimo. Si è guardato le scarpe. Anch'io.`, `vesna n| Quando il fumo se ne andrà ci saranno due cieli. Io so già in quale cercare la Capra.`]))(C));
const vesna = C => corso('stelle') && aperto() && !F('v_mestolo') ? mestolo(C) : affido(C);

VESTI.push((m, W) => {
  if (S.storia || !aperto()) return; const st = W.stage;
  if (m === 'vostrad') { if (!st.prop('cavalV')) st.addProp('cavalV', 28.8, 29.4, { id: 'cavalV' }).act = { l: 'Guarda', run: C => D(C, F('v_finestre') && fatto('stelle') ? `| «Carta delle stelle basse, foglio primo.» Accanto a ogni punto c'è un numero civico. Accanto a uno c'è scritto solo: «Papà».` : `| Punti neri su carta bianca. In un angolo, piccolo, c'è scritto: «Un tratto solo».`) }; }
  if (m === 'aeronave') { const serve = corso('stelle') && F('v_mestolo') && !F('v_capra'), p = st.prop('telesV') || F('v_mestolo') && st.addProp('telescopio', 25.4, 9.6, { id: 'telesV' }); if (!p) return; p.act = serve ? { l: 'Guarda', run: telescopio } : { l: 'Guarda', run: C => D(C, `| Il telescopio guarda in basso. Nessuno l'ha più raddrizzato.`) }; p.segno = serve ? 1 : 0; }
});
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'vostrad' || S.storia || !aperto()) return L; const c = corso('stelle');
  L.push({ look: 'vesna', x: 27.4, y: 29.8, dir: 'right', segno: !stato('stelle') || c && (!F('v_mestolo') || F('v_padre')), talk: vesna });
  const f = L.find(q => q.look === 'fuochista'); if (!f) return L;
  if (c && F('v_capra') && !F('v_padre')) { f.talk = padre; f.segno = 1; }
  if (fatto('stelle') && !F('v_dopo')) f.talk = async C => { C.scene(); await D(C, `fuochista n| Ho trovato la candela. Nel cassetto ce n'erano altre undici. Le teneva da parte lei, per quando finivano.\n@wait 400\nfuochista f| La metto a destra, adesso. Mi hanno detto che è a destra.`); set('v_dopo'); C.save(); rifai(C); };
  return L;
};
