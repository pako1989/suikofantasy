// Primo incarico del capitolo 4, finché Mela è solo un'eco: il numero dei gemelli. Le regole comuni sono in incarichi.js, lo schermo in ../gemelli.js. ATTENZIONE: contiene la trama.
// PISTE: ogni via più corta è dichiarata in `passi`, e la controlla test/gemelli.cjs.
import { S } from '../state.js';
import { STORY, D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { gemelli } from '../gemelli.js';
import { palco, regia } from './scene3.js';
import { INCARICHI, affida, corso, fatto, stato, rifai, VESTI } from './incarichi.js';

const aperto = () => F('cap4') && F('milo') && !F('melaSalva');
INCARICHI.push({ id: 'numero', t: 'Senza rete', cap: 4, dove: 'Rocca Sommersa', premio: 'un gesso da pista', aperto,
  ora: () => F('nu_pace') ? 'I gemelli sono pronti. Lina ha già prenotato la prima fila: aspetta in mezzo alla Rocca.' : F('nu_prova') ? 'I gemelli hanno litigato, e non l\'avevano mai fatto. Milo è andato a sedersi sotto la stele, a nord della Rocca.' : 'Lina vuole vedere il numero dei gemelli. Mela ha lasciato un gesso su una cassa, a ovest della Rocca.',
  poi: () => S.flags.nu_chi === 2 ? 'Durante il numero la pietra l\'ha tenuta Milo, in tasca. Non l\'ha toccata neanche una volta.' : 'Durante il numero la pietra l\'ha tenuta Lina, con due mani. Milo non l\'ha guardata neanche una volta.' });
ITEMS.gessoMe = { name: 'Gesso da Pista', slot: 'acc', mod: { vel: 9, dif: 8 }, price: 0, d: 'Velocità +9, Difesa +8. Serve a segnare dove si cade. Così poi si cade da un\'altra parte.' };

export const PISTE = {
  prova: { titolo: 'Col gesso, per terra', passi: 9, righe: ['Mx..|.M.#', '....|...#', '..#o|.x..', '#.#.|o.#.'], dice: 'Una mossa sola per tutti e due. Mela fa da specchio: destra e sinistra, per lei, sono al contrario.', fatto: 'Tutti e due sul segno. Nello stesso momento.' },
  litigio: { titolo: 'Fuori tempo', passi: 13, righe: ['o..o|#...', '##..|x...', '#...|.o.#', 'o..M|..##', '#..x|Moo.'], dice: 'Se uno trova un ostacolo, si ferma. L\'altro no. È così che ci si perde.', fatto: 'Insieme. Senza guardarsi, e senza parlarsi.' },
  numero: { titolo: 'I gemelli che la gravità', passi: 16, righe: ['.o#o|.Mo#', '....|..#.', '#...|.#xo', '...#|.o..', '.#xo|...#', 'Mo.#|..#o'], dice: 'Il pubblico trattiene il fiato. Guardate la sbarra, non il pubblico.', fatto: '...non ha ancora notato.' },
};

const prova = async (C, k) => { const r = await gemelli(PISTE[k]); S.flags.nuN = (S.flags.nuN || 0) + r.v; return r.v; };
// I posti: Milo può essere in squadra o no, e Mela sta sempre in scena per conto suo
const milo = (x, y, d, q) => C => { if (S.party.includes('milo')) C.place('milo', x, y, d); if (q) C.pose('milo', q); };
const PALCO = {
  cassa: palco({ map: 'rocca', x: 14.8, y: 17.9, dir: 'left', buio: 1, cam: [15, 17.6], cast: [['mela', 12.4, 17.8, 'right']], altri: [['milo', 19.4, 16.6, 'left']], prima: C => { C.prop('cassa', 11.6, 19.6); milo(19.4, 16.6, 'left')(C); } }),
  stele: palco({ map: 'rocca', x: 19.6, y: 10, dir: 'right', buio: 1, cam: [21, 9.4], cast: [['mela', 23.6, 9.8, 'left']], altri: [['milo', 21.8, 9.2, 'down']], prima: milo(21.8, 9.2, 'down', 'sit') }),
  pista: palco({ map: 'rocca', x: 21, y: 23.4, dir: 'up', buio: 1, env: 'roccaN', cam: [21, 20], cast: [['mela', 22.6, 18, 'left'], ['bimba', 18.8, 20.4, 'up'], ['bimbo', 17.6, 21.6, 'up'], ['sergente', 25.4, 19.4, 'left'], ['cuoco', 16.6, 19.6, 'right'], ['oste', 25, 21, 'left']], altri: [['milo', 19.6, 18, 'right'], ['fosco', 26.4, 22.2, 'left'], ['runa', 15.6, 22.6, 'right'], ['nives', 24.6, 23.6, 'up'], ['amalia', 17, 23.6, 'up']], prima: milo(19.6, 18, 'right') }),
};
const SCENE = [
  { id: 'cassa', run: async C => {
    await PALCO.cassa(C); C.W.get('milo').hidden = true; C.music('rocca'); await C.fade(0, 500);
    await D(C, `| Sulla cassa c'è un gesso, nuovo. Accanto, per terra, due quadrati segnati male. Uno per lui e uno per lei.
mela n| Sst. Milo dorme.
aren n| Dorme davvero?
mela n| Da un'ora. È il suo record della settimana.
@wait 300
mela n| Mi serve uno che dica i passi. Io il gesso non lo posso tenere, e la cassa l'ha spostata Lina. Ha detto che pesavo troppo per farlo io. È stata carina.
aren n| E Milo?
mela g| Lo faccio io, Milo. Lo guardo da quando avevamo sette anni. So anche dove si gratta.
| Mela disegna nell'aria con un dito, e un pezzo di luce verde le va dietro. Diventa un ragazzo coi capelli dritti. Manca il viso.
mela n| Il viso è difficile. Cominciamo.`);
    const v = await prova(C, 'prova');
    await D(C, `mela f| ${v === 2 ? 'Pulito! Al circo, per uno così, ci davano anche la frutta.' : 'Eccoci. Sul segno. Il viaggio è stato lungo, ma il segno è lui.'}
aren f| Funziona.
mela n| Funziona perché decido io per tutti e due. Quello vero è peggio. Quello vero sbaglia.`);
    C.W.get('milo').hidden = false; C.sfx('door'); await D(C, `@emote mela !
milo a| Che cosa fai?
| L'altro Milo, quello di luce, si spegne come una candela.
mela n| Ciao. Hai dormito poco.
milo a| La pietra ha fatto un rumore. L'avevo sotto il cuscino. Ha fatto *tic*.
mela n| Fa sempre tic.
milo a| Ne ha fatto uno in più!
@walk milo 17 16.2 70
milo d| Niente numeri. Ferma, al caldo, e basta. Finché non troviamo qualcuno che la aggiusta.
mela n| Lina vuole vedere...
milo a| ...e Lina aspetta!
@wait 500
| Lo hanno detto insieme, come sempre. Solo che lei voleva finire in un altro modo.
mela t| Non era così che finiva.
milo n| Che cosa?
mela t| La frase.
@wait 600
mela a| Io sono ferma da dieci anni, Milo! Ferma è l'unica cosa che so fare benissimo!
milo a| E allora continua!
@wait 800
| Aren non li aveva mai sentiti litigare. A giudicare dalle facce, nemmeno loro.
milo t| ...Io vado di là.`);
    await C.walk('milo', 20.6, 16.4, 75); C.W.get('milo').hidden = true;
    await D(C, `aren n| Vuole che gli parli io?
mela n| Tra due minuti. Adesso sta pensando a quello che doveva rispondere.
@wait 400
mela t| Lo so perché sto pensando la stessa cosa.`); set('nu_prova');
  } },
  { id: 'stele', run: async C => {
    await PALCO.stele(C); C.W.get('mela').hidden = true; C.music('sogno'); await C.fade(0, 500);
    await D(C, `| Milo è sotto la stele, sotto il suo nome. Tiene la pietra nella sciarpa, e la sciarpa nella giacca.
milo n| Ogni volta che lei ride, si allunga. La crepa. L'ho misurata con l'unghia.
aren n| E quando non ride?
milo t| Si allunga lo stesso. Però più piano, mi pare. Non lo so. Ho un'unghia sola che va bene.
@wait 500
milo n| Lo sai com'è, il salto? Lasci la sbarra, e per un momento non hai niente in mano. Io non ho mai avuto paura, perché dall'altra parte c'era lei.
milo t| Lei che non poteva prendermi. E lo sapeva solo lei. Tutte le sere, per dieci anni.
aren n| E tu tutte le sere arrivavi.
milo n| Sì.
aren n| Da solo.
@wait 600
milo t| ...Non dirlo così. Sembra brutto.
aren n| A me sembra che uno di voi due abbia già passato dieci anni a guardare l'altro senza poter fare niente.
@emote milo !`);
    C.W.get('mela').hidden = false; await D(C, `mela n| E sorridendo. È la parte faticosa.
milo n| Da quanto sei lì?
mela n| Sono nella tua giacca, Milo. Da sempre.
@wait 500
mela n| Tu guardi la pietra. Quando parlo, guardi la pietra. Ieri ti ho raccontato una storia bellissima, e tu hai detto: «Sta meglio».
milo t| Se non la guardo...
mela n| Lo so. Io ho guardato te, da lassù. Tremila volte. E tremila volte ho pensato: se strizzo gli occhi abbastanza, non cade.
milo n| E funzionava?
mela f| No! Eri bravo tu.
@wait 700
mela d| Non sono di vetro.
milo n| ...
aren n| ...
mela n| Va bene. Un po' sì.
@sfx passo
milo r| Un po' sì!
| Ride prima lui. Lei gli va dietro. Dentro la giacca qualcosa fa *tic*, e Milo mette la mano sulla sciarpa. Poi la toglie.
milo d| Una volta. Qui. Per terra. E se ti sfasi, ti fermi.
mela g| Se *tu* ti sfasi.`);
    C.pose('milo', null); C.place('milo', 21.8, 9.4, 'right'); const v = await prova(C, 'litigio');
    await D(C, `${v === 2 ? `milo s| Ma l'hai visto? Sull'ostacolo mi sono fermato, e lei no, e siamo arrivati lo stesso!` : `milo n| Mi sono fermato. Tu no.\nmela n| Poi ti ho aspettato.\nmilo f| E poi siamo arrivati.`}
mela n| È sempre stato così. Solo che prima te lo coprivo io.
milo n| Stasera, allora. Per Lina.
mela n| Per Lina.
milo g| E un pochino...
mela r| ...per gli applausi!
| Aren aspetta la frase dopo. Non c'è. Quella era finita bene.`); set('nu_pace');
  } },
  { id: 'pista', run: async C => {
    await PALCO.pista(C); C.music('festa'); await C.fade(0, 700);
    await D(C, `| Il fuoco, quattro torce, e un pezzo di sentiero che stasera è una pista. Mezza Rocca si è messa in cerchio. L'altra metà fa finta di passare.
bimba n| Un attimo! Il biglietto!
| Lina passa fra la gente. Strappa a tutti un pezzetto di niente, con grande serietà.
sergente n| A me l'ha strappato due volte.
bimba n| Lei è alto.
@wait 400
| Al centro, Milo tira fuori la pietra dalla giacca. Resta lì, con le mani a coppa. Per il numero servono tutte e due libere.
milo n| Non ci avevo pensato.`);
    const r = await C.choose('Chi tiene la pietra, durante il numero?', ['«Lina. Con tutte e due le mani.»', '«Tu, in tasca. Come al circo.»']); set('nu_chi', r + 1);
    await D(C, r ? `milo n| In tasca. Mentre salto.
mela n| Ci sono stata per dieci anni, in quella tasca. Si vede benissimo.
| Milo la infila nella tasca davanti. Controlla il bottone. Lo ricontrolla. Al terzo si ferma da solo.
bimba n| Se vuole gliela guardo io, la tasca!` : `bimba s| Io?
milo d| Non la stringere. Non la guardare troppo. Se fa tic, è normale.
bimba n| È calda.
| Lina la prende come le hanno insegnato a prendere i pulcini. Smette anche di dondolare i piedi, e a memoria d'uomo non era mai successo.
bimba n| Vai. Ce l'ho.`);
    await D(C, `@face milo down ; face mela down
milo d| Signore e signori! I gemelli che la gravità...
@wait 500
| Silenzio. Mela non dice niente. Guarda tutta quella gente in cerchio, e tutta quella gente guarda lei.
milo n| Mela. Guarda la sbarra...
mela n| ...non il pubblico. Lo so. Un momento solo.`);
    const v = await prova(C, 'numero'); C.sfx('applausi');
    await D(C, `mela f| ...non ha ancora notato.
@emote milo ♥ ; emote bimba !
| Applaudono. Il cuoco col mestolo. L'oste con un piede, perché ha le mani occupate. Holt batte le mani tre volte, a intervalli regolari, e per Holt è un'ovazione.
${v === 2 ? `| Qualcuno grida «Bis!». È Holt anche quello, ma guarda subito da un'altra parte.
` : ''}milo r| Hai sentito?
| Lei non fa l'inchino. Si è dimenticata.
@wait 500
mela t| Milo. Lo sanno.
milo n| Che cosa?
mela t| Che non ci sono. Che sono una luce. Lo sanno tutti, stasera. Al circo no.
@wait 700
mela s| E applaudono *lo stesso*.
@wait 600
${r ? `| Milo si porta una mano alla tasca. A metà strada cambia idea, e la mano se la passa fra i capelli.
milo f| Non ho guardato. Neanche una volta. Diglielo, Aren.
aren f| Neanche una volta.` : `bimba n| Ha fatto tic. Due volte. Io ho detto «brava».
milo n| ...Brava?
bimba n| A lei. Sembrava che applaudisse.
| Milo si riprende la pietra. La mette in tasca senza misurare niente.`}
mela n| Adesso l'inchino. Io a destra.
milo n| Tu a sinistra. Fai lo specchio.
mela r| Uffa.
| Si inchinano. Uno da una parte e una dall'altra. Nello stesso momento.`);
    await C.wait(500);
  } },
];
const scena = regia(SCENE);
const LUOGO = ['rocca', 21.4, 24, 'up'];
const lina = sempre => affida('numero', `bimba n| Tu li conosci, i gemelli del circo?
aren n| Un po'.
bimba n| Io il circo non l'ho mai visto. Ho chiesto se mi facevano il numero. Lei ha detto sì, e lui ha detto no. *Insieme*. Fa stranissimo.
aren n| Di solito dicono la stessa cosa.
bimba n| Appunto! Allora lei è venuta da me, piano, e mi ha detto di mettere un gesso su quella cassa. E che se passavi di qui, te lo dovevo dire facendo finta di niente.
@wait 300
| Lina fa finta di niente. Fischietta. Indica la cassa con tutto il braccio.`, `bimba f| Io tengo il posto in prima fila! È per terra, ma è prima.`, `bimba n| Va bene. Allora continuo a fare finta di niente.`,
  () => F('nu_prova') ? `bimba t| Ho sentito gridare. Milo è sotto la stele. Non è colpa mia, vero?\naren n| No. È che non sono abituati.` : `bimba n| La cassa è a ovest. Quella col gesso. Io non so niente.`,
  () => F('nu_pace'), async C => {
    if (!F('nu_chi')) await scena('pista', ...LUOGO)(C); C.scene();
    await D(C, `bimba n| Il gesso lo vuole dare a te. Lei non può, allora te lo do io. Però è da parte sua.
| Lina guarda in su, come se qualcuno le stesse suggerendo la frase.
bimba n| «Al maestro di pista. Serve a segnare dove si cade.»`); C.give('gessoMe', 1); if (S.flags.nuN >= 4) C.give('pozione5', 1); return true;
  }, C => fatto('numero') ? D(C, `bimba f| Lo rifacciamo, il numero? Io so già tutte le parti. Faccio quella che tiene la pietra, quella che applaude e la gravità.`) : sempre(C));

const una = { npcs: STORY.npcs };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia || m !== 'rocca' || !F('cap4') || !(aperto() || fatto('numero') && !F('lumi'))) return L; const n = L.find(q => (q.id || q.look) === 'bimba'); if (!n) return L;
  n.segno = aperto() && (!stato('numero') || corso('numero') && F('nu_pace')); n.talk = lina(n.talk); return L;
};
VESTI.push((m, W) => {
  if (m !== 'rocca') return; const st = W.stage, serve = aperto() && corso('numero'); st.props = st.props.filter(p => !['cassaMe', 'miloMe'].includes(p.o?.id));
  if (serve && !F('nu_prova')) { const p = st.addProp('cassa', 11.6, 19.6, { id: 'cassaMe' }); p.act = { l: 'Guarda', run: async C => { await scena('cassa', 'rocca', 14.8, 17.9, 'left')(C); } }; p.segno = 1; }
  const s = st.prop('stele'); if (!s) return; if (serve && F('nu_prova') && !F('nu_pace')) { if (!s.miloMe) { s.miloMe = [s.act]; s.act = { l: 'Milo', run: async C => { await scena('stele', 'rocca', 20.6, 9.8, 'down')(C); } }; s.segno = 1; } } else if (s.miloMe) { s.act = s.miloMe[0]; s.miloMe = 0; s.segno = 0; }
});

// Più avanti, al falò: adesso che Mela ha un peso, il numero non torna più
CHATS.push({ id: 'mNumero', t: 'Quello che pesa', who: ['milo'], if: () => fatto('numero') && F('melaSalva') && !F('cap5'), con: { i_numero: 2, melaSalva: true, cap5: false }, k: 'nu_chi', v: Object.fromEntries([1, 2].map(k => [k, `mela a| Tre volte! L'ho sbagliato tre volte!
milo n| Arriva sul segno e continua. Come un carro in discesa.
mela n| Prima arrivavo e basta. Adesso arrivo, e poi arriva anche il resto.
aren n| Quale resto?
mela s| I piedi. Le *ginocchia*. Lo sapevi che le ginocchia hanno un'opinione?
@wait 400
milo n| ${k === 1 ? 'Lina vuole sapere se deve tenere ancora la pietra.' : 'E io mi cerco ancora la pietra in tasca. Ogni salto.'}
mela n| ${k === 1 ? 'Dille di sì. Ha le mani buone.' : 'Continua pure. Io controllo se ho ancora l\'ombra. Siamo pari.'}
@wait 500
mela f| Domani lo riproviamo. E se cado...
| Milo apre la bocca. Poi la richiude, e aspetta che finisca lei.
mela f| ...mi faccio male! Per davvero!
milo r| Non avevo mai visto nessuno così contento.`])), get txt() { return this.v[S.flags.nu_chi] || this.v[1]; } });
