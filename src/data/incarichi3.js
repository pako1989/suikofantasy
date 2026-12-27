// Incarico facoltativo del capitolo 2, a Portoventa: un fischio da rimettere insieme, frase per frase. Le regole comuni sono in incarichi.js, l'ascolto in src/melodia.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { melodia } from '../melodia.js';
import { INCARICHI, TOGLI, affida, corso, fatto, stato, rifai } from './incarichi.js';
export const FRASI = { b_pasta: [0, 2, 3, 2], b_luce: [4, 3, 2, 3, 1], b_merlo: [1, 2, 3, 1, 2, 0] };
const due = () => F('b_pasta') && F('b_luce'), aperto = () => F('portoVisto') && !F('cap4');
// Mentre in città ci cercano, nessuno si ferma a fischiare
const calmo = () => aperto() && !(F('fosco') && !F('evasione'));
INCARICHI.push({ id: 'fischio', t: 'Il fischio di Momolo', cap: 2, dove: 'Portoventa', premio: 'un fischietto', aperto,
  ora: () => F('b_merlo') ? 'Le tre frasi ci sono. Bisogna rifarle a Bettina, a Portoventa, vicino al canale di ponente.' : F('b_due') ? 'Un merlo tiene sveglia Bettina, ogni notte alla stessa ora. Sta oltre il ponte a sud della piazza.' : due() ? 'Tornare da Bettina con le due frasi.' : `Il marito di Bettina tornava a casa fischiando, e lei sta dimenticando come faceva. ${F('b_pasta') ? 'La prima frase c\'è.' : 'Nane, il gondoliere, remava con lui.'} ${F('b_luce') ? 'La seconda frase c\'è.' : 'Il piccolo strillone, in piazza, rifà il verso a tutti.'}`,
  poi: () => F('b_tutti') ? 'Bettina ha riavuto il fischio di Momolo, tutto. Adesso lo sa anche la piazza, e la sera qualcuno mette su l\'acqua.' : 'Bettina ha riavuto il fischio di Momolo, tutto. L\'ultima frase è rimasta sua.' });
LOOKS.bettina = { ...LOOKS.donna, skin: '#eec4a2', hair: '#b9a8a4', style: 'bun', coat: '#2f7f7a', scarf: '#2f7f7a', skirt: '#5a4a5c', trim: '#f0e4c8', eye: '#4a6a8a', old: 1 };
Object.assign(STORY.names, { bettina: 'Bettina' });
ITEMS.fischiettoM = { name: 'Fischietto di Momolo', slot: 'acc', mod: { vel: 5, res: 5 }, price: 0, d: 'Velocità +5, Resistenza +5. Fa una nota sola. Le altre erano sue.' };

const impara = async (C, k, nome) => { C.end(); const e = await melodia(FRASI[k], nome); C.scene(); if (e === null) return false; set(k); Audio.sfx('chest'); ui.toast(`Frasi ritrovate: <b>${Object.keys(FRASI).filter(F).length}</b>`); C.save(); return true; };
const nane = async C => {
  C.scene(); await D(C, `gondoliere n| Momolo? Oé. Venticinque anni sullo stesso remo. Lui davanti, io dietro. Per questo so com'era fatta la sua nuca.\naren n| Bettina dice che fischiava.\ngondoliere f| Sotto ogni ponte! La prima la faceva al ponte grande. Voleva dire: «Butta la pasta.» E lei la buttava. Mai scotta, in venticinque anni.\ngondoliere n| Faceva così. Senti bene, che la rifò una volta sola. Vabbè, anche due.`);
  if (!await impara(C, 'b_pasta', 'Butta la pasta')) return D(C, `gondoliere n| Torna quando hai le orecchie libere, foresto.`);
  await D(C, `gondoliere r| Quella! Oé, mi è venuta fame.\n| Nane guarda il remo davanti al suo. Lo tiene lucido, anche se non lo usa nessuno.`); rifai(C);
};
const strillo = async C => {
  C.scene(); await D(C, `strilloP n| Io faccio il verso a tutti! Alla banchiera, al cuoco, alla porta della prigione. Una corona a verso.\naren n| E Momolo?\n@wait 300\nstrilloP n| ...Quello è gratis.\nstrilloP n| Quando c'era la nebbia ne faceva una diversa. Voleva dire: «Lascia la luce alla finestra.» Io stavo sul ponte e gliela rifacevo, e lui rispondeva. Credevo che fosse un gioco.`);
  if (!await impara(C, 'b_luce', 'Lascia la luce')) return D(C, `strilloP n| Va bene. Tanto io me la ricordo.`);
  await D(C, `strilloP s| Uguale!\nstrilloP n| Lo sai che poi le luci le lasciavano accese tutti? Tutta la riva. Mica solo lei.`); rifai(C);
};
const racconta = async C => {
  C.scene(); await D(C, `| Aren rifà le due frasi, una dopo l'altra. Bettina ha una mano sul davanzale. Alla prima si volta verso la cucina, da sola, come se bollisse qualcosa.\nbettina f| La pasta. E la luce. Sì. Era così.\naren n| Aveva detto che erano tre.\nbettina n| Tre sere diverse, volevo dire. La sera giusta, la sera di nebbia. E quella che faceva tardi.\n@wait 400\nbettina t| Quando faceva tardi non fischiava. Passava sotto la finestra zitto, e io da letto sentivo solo il remo. Ho sempre pensato che fosse arrabbiato con me. Non gliel'ho mai chiesto. Poi non c'era più a chi chiederlo.`);
  await D(C, `bettina n| E adesso non dormo per colpa di un merlo. Sta oltre il ponte, a sud della piazza. Canta sempre la stessa cosa, sempre alle due di notte. Da due anni.\naren n| La stessa cosa?\nbettina n| Se lo vede, gli dica che c'è gente che dorme.`); set('b_due'); C.save(); rifai(C);
};
const merlo = async C => {
  C.scene(); await D(C, `| Un merlo, sul bordo della riva. Vi guarda di lato, come fanno i merli e gli esattori.\naren n| Senta. C'è una signora che non dorme.\n| Il merlo ci pensa. Poi canta, piano. Molto più piano di quanto canti un merlo.\n@wait 400\naren s| ...Questo non è un verso da merlo.`);
  if (!await impara(C, 'b_merlo', 'La canzone del merlo')) return D(C, `| Il merlo aspetta. Ha tutta la notte. Ha sempre avuto tutta la notte.`);
  await D(C, `| I merli imparano quello che sentono più spesso. Questo ha il nido sotto il ponte, dove una barca passava tardi, la notte, per anni.\naren n| Le due di notte.\n@wait 300\naren t| Non era zitto.`); rifai(C);
};
const finale = async C => {
  await D(C, `bettina n| L'ha trovato, quel merlo? Gliel'ha detto?\naren n| Me l'ha detto lui. Posso farle sentire una cosa?\n| Bettina si siede. Aren prende fiato.`);
  C.end(); let e = 0; for (const [k, n] of [['b_pasta', 'Butta la pasta'], ['b_luce', 'Lascia la luce'], ['b_merlo', 'La canzone del merlo']]) { const r = await melodia(FRASI[k], n, { memoria: 1 }); if (r === null) { C.scene(); await D(C, `aren n| Mi scusi. Un attimo. La voglio fare bene.\nbettina f| Faccia con comodo. Io sto qui.`); return false; } e += r; }
  C.scene(); await D(C, `| Le prime due Bettina le accompagna con un dito, sul tavolo. Alla terza il dito si ferma.\n@wait 600\nbettina s| Questa la so.\nbettina s| Questa è la ninna nanna di sua madre. La cantava ai nostri figli, quando erano piccoli. Piano, per non svegliare l'altro.\n@wait 700\nbettina t| Per non svegliare.\n@wait 500\nbettina c| Non era zitto. Fischiava piano perché dormivo.`);
  await D(C, `| Fuori passa una barca. Bettina ascolta il remo finché non si sente più.\nbettina f| Due anni che do del maleducato a un merlo.${e ? '' : `\nbettina n| L'ha fatta tutta senza sbagliare una nota, lo sa? Momolo una la sbagliava sempre. Non le dico quale.`}`);
  const r = await C.choose('Bettina si asciuga le mani nel grembiule, anche se sono asciutte.', ['«La insegni a tutta la piazza.»', '«L\'ultima la tenga per lei.»']);
  if (r) await D(C, `bettina n| Sì. La pasta e la luce le conoscono tutti. Questa no. Questa la sappiamo in due, e uno ha le ali.\nbettina f| In tre. Lei sa tenere un segreto, si vede. Fischia come uno che ne ha.`);
  else { set('b_tutti'); await D(C, `bettina s| A tutta la piazza? ...Al bambino. Comincio dal bambino.\n| Prima di sera lo sanno in quattro. Prima di notte, sotto il ponte grande, qualcuno fischia le prime quattro note, e su tutta la riva si sente mettere su l'acqua.\nbettina r| Ma è la mia! Adesso come faccio a sapere quando arriva la pasta mia?`); }
  await D(C, `bettina n| Tenga. Era in tasca alla sua giacca buona. Fa una nota sola: il resto ce lo metteva lui.`); C.give('fischiettoM', 1); C.gold(e ? 90 : 130); return true;
};
const bettina = affida('fischio', `bettina n| Scusi. Lei fischia?\naren n| Male.\nbettina n| Peccato. In questa città non fischia più nessuno. Hanno paura che si paghi.\nbettina n| Mio marito remava. Momolo. Tornava a casa fischiando, e io dalla finestra capivo tutto: quanto mancava, se c'era nebbia, se aveva fame. Tre frasi. Mai una parola.\n@wait 300\nbettina t| Sono due anni che non c'è. La faccia ce l'ho appesa in cucina. Il fischio, invece, mi sta andando via. Stamattina ho provato a rifarlo, ed era una canzone qualunque.`,
  `bettina f| Davvero? Allora: Nane remava con lui, sta qui più su, lungo il canale. E in piazza c'è il bambino dei giornali, che rifà il verso a tutti. Se qualcuno se lo ricorda, sono loro.`, `bettina n| Si capisce. Avete cose più grandi. Anche lui diceva così, e poi tornava per cena.`,
  () => F('b_due') ? `bettina n| Il merlo sta oltre il ponte, a sud della piazza. Glielo dica con le buone.` : `bettina n| Nane, qui più su. E il bambino, in piazza. Io intanto tengo la finestra aperta.`, () => F('b_merlo'), finale,
  C => turns('bettina' + (F('b_tutti') || 0), ...(F('b_tutti') ? [`bettina r| Ieri sera hanno buttato la pasta in undici. Io non ho neanche cucinato: mi hanno invitata.`, `bettina f| Il merlo sbaglia una nota, adesso. Apposta, secondo me.`] : fatto('fischio') ? [`bettina f| Stanotte il merlo ha cantato alle due. L'ho lasciato finire. Poi ho dormito.`, `bettina n| Ho cominciato a fischiare anch'io. Esce solo aria. Momolo avrebbe riso per una settimana.`] : [`bettina n| Buona giornata. Se passa sotto un ponte, faccia rumore. Fa compagnia a chi sta in casa.`]))(C));

TOGLI.push('merloB');
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'portoventa' || S.storia || !calmo()) return L; const c = corso('fischio');
  L.push({ look: 'bettina', x: 11.4, y: 27.4, dir: 'right', segno: !stato('fischio') || c && (F('b_merlo') || due() && !F('b_due')), talk: C => c && due() && !F('b_due') ? racconta(C) : bettina(C) });
  // Nane e lo strillone hanno anche cose loro da dire: quelle della trama vengono prima
  if (c) for (const [k, f, t, no] of [['gondoliere', 'b_pasta', nane, F('foscoVisto') && !F('vino')], ['strillo', 'b_luce', strillo]]) { const n = L.find(q => (q.id || q.look) === k); if (n && !F(f) && !no) { n.talk = t; n.segno = 1; } }
  if (c && F('b_due') && !F('b_merlo')) L.push({ look: 'merlo', cre: 'merloB', id: 'merloB', name: 'Merlo', x: 27.2, y: 30.8, dir: 'left', segno: 1, talk: merlo });
  if (fatto('fischio')) L.push({ look: 'merlo', cre: 'merloB', id: 'merloB', name: 'Merlo', x: 12.6, y: 28.6, dir: 'left', talk: C => D(C, F('b_tutti') ? `| Il merlo fischia: «Butta la pasta.» Dalla riva di fronte qualcuno risponde: «Già fatto!»` : `| Il merlo vi guarda di lato. Fa finta di non sapere niente. Bravo.`) });
  return L;
};
