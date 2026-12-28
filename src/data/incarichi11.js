// Quarto incarico del capitolo 2: alla Rocca manca mezzo sacco di farina, e Runa sente chi è passato. Le regole comuni sono in incarichi.js, lo schermo in ../naso.js. ATTENZIONE: contiene la trama.
// NASI: chi è passato in ogni posto si ricava dagli odori, e c'è una risposta sola: lo controlla test/naso.cjs.
import { S } from '../state.js';
import { STORY, D, F, set, accanto, congeda, turns } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { naso } from '../naso.js';
import { INCARICHI, affida, corso, fatto, stato, rifai, VESTI } from './incarichi.js';

const aperto = () => F('consiglio1') && F('runa') && !F('evasione') && !F('cap3');
INCARICHI.push({ id: 'farina', t: 'Un giorno in più', cap: 2, dove: 'Rocca Sommersa', premio: 'un sacchetto cucito', aperto,
  ora: () => F('fa_locanda') ? 'Chi si è portato via la farina è passato accanto alla cascata, a est della Rocca.' : 'Manca mezzo sacco di farina, e tutti guardano il lupo. C\'è una riga bianca per terra, che va verso la locanda di Gualtiero.',
  poi: () => S.flags.fa_detto === 2 ? 'Il sacco era contato male. L\'ha detto Holt, che non conta mai male.' : 'La farina bastava per nove giorni. Adesso basta per dodici, e nessuno è uscito a comprarne.' });
ITEMS.sacchettoF = { name: 'Un giorno in più', slot: 'acc', mod: { dif: 6, vel: 4 }, price: 0, d: 'Difesa +6, Velocità +4. Una manciata di farina, cucita dentro un sacchetto. Non si apre mai. È per quello che funziona.' };

const GENTE = {
  cuoco: { n: 'Ferrando', o: ['cipolla', 'fumo', 'rame'] }, sergente: { n: 'Holt', o: ['cipolla', 'cuoio', 'grasso'] }, oste: { n: 'Gualtiero', o: ['cipolla', 'fumo', 'lana'] }, mercante: { n: 'Ada', o: ['inchiostro', 'cuoio', 'lana'] },
  bimbo: { n: 'Pico', o: ['miele', 'rame', 'fumo'] }, bimba: { n: 'Lina', o: ['miele', 'lana', 'inchiostro'] }, teo: { n: 'Teo', o: ['rame', 'grasso', 'inchiostro'] },
};
export const NASI = {
  sacchi: { titolo: 'Davanti ai sacchi', gente: GENTE, quanti: 2, strano: 'latte andato', sente: ['cipolla', 'fumo', 'rame', 'miele'], vero: ['cuoco', 'bimbo'],
    dice: 'Runa si accuccia e chiude gli occhi. «Di fresco ce ne sono due. Ogni persona ha tre odori. Io te li dico, tu li metti insieme.»', fatto: '«Sì. Loro due.» Ma non si alza. Annusa ancora, più piano.' },
  locanda: { titolo: 'Dietro la locanda', gente: GENTE, quanti: 2, sente: ['cipolla', 'fumo', 'lana', 'miele', 'inchiostro'], vero: ['oste', 'bimba'],
    dice: '«Due. Sono stati qui a lungo. E il latte andato non c\'è.»', fatto: '«Loro. E ridevano. Si sente, quando uno ha riso.»' },
  cascata: { titolo: 'Dietro l\'acqua', gente: GENTE, quanti: 2, lavato: 1, strano: 'latte andato', sente: ['fumo', 'rame', 'cuoio', 'grasso'], vero: ['cuoco', 'sergente'],
    dice: '«L\'acqua lava. Un odore se l\'è portato via, uno solo. Il resto è di due persone.»', fatto: '«La cipolla. Ce l\'avevano tutti e due, e l\'acqua l\'ha presa.»' },
};
const fiuta = async (C, k) => { const r = await naso(NASI[k]); S.flags.faN = (S.flags.faN || 0) + r.v; return r.v; };

// Il quadro: Aren e Runa davanti, chi deve parlare al suo posto, e nessuna Runa doppia
let messa = 0;
const sposta = (C, k, ...p) => { const e = C.W.get(k); if (!e) return; if (!messa.some(m => m[0] === k)) messa.push([k, e.x, e.y, e.dir]); C.place(k, ...p); }; // si ricorda dove stava, per rimettercelo alla fine
const seguono = (C, L) => C.W.ents.filter(e => e.fol && e.id !== 'runa').forEach((e, i) => { if (L[i]) C.place(e.id, ...L[i]); }); // gli altri del gruppo un passo indietro
const quadro = async (C, [a, r, ...resto], chi = {}, cam) => {
  C.scene(); await C.fade(1, 160); C.group(...a); const f = C.W.get('runaF'); if (f) f.hidden = true; accanto(C, [r], ['runa']); if (S.party.includes('runa')) { C.W.accanto = null; C.place('runa', ...r); }
  messa = []; for (const k in chi) sposta(C, k, ...chi[k]); seguono(C, resto); if (cam) C.cam(...cam, 0); await C.fade(0, 220);
};
const via = C => { congeda(C); for (const [k, x, y, d] of messa || []) { const e = C.W.get(k); if (e) Object.assign(e, { x, y, dir: d }); } messa = 0; const f = C.W.get('runaF'); if (f) f.hidden = false; };
const SACCHI = [[28.6, 17, 'right'], [32.6, 17, 'left'], [25.6, 17.6, 'right'], [24.6, 19, 'right'], [26, 19.6, 'right']];

const offre = affida('farina', `| Davanti ai sacchi della farina c'è una piccola folla. Alla Rocca, quando c'è una folla, di solito manca qualcosa.
| Ieri sera l'ultimo sacco era pieno. Stamattina è pieno a metà.
cuoco t| Saranno i topi.
runa n| Topi non ce ne sono più. Grigio li conosceva tutti.
| «Appunto», dice una voce in fondo. «Lui di notte gira.»
| Nessuno guarda il lupo. Lo fanno tutti insieme, e si nota moltissimo.
runa n| Grigio non mangia la farina.
| «E chi ce lo dice?»
runa n| Lui.
@wait 500
aren n| Runa. Tu sapresti dire chi è stato?
runa n| So chi è passato. Chi è stato è un'altra cosa.
@wait 300
runa n| Se lo dico io, dicono che lo dice il lupo. Allora io annuso, e tu pensi.`, `runa n| Bene. Abbassati. No. Più giù.`, `runa n| Allora aspetto. La farina non va via. Quella che è rimasta.`, () => '', () => false, async () => false, C => D(C, '| Sacchi di farina. Qualcuno, adesso, li conta due volte al giorno.'));
const sacchi = async C => {
  await quadro(C, SACCHI, { bimbo: [27, 15.8, 'right'], oste: [27, 18.4, 'right'] }, [29.8, 16.6]); if (!stato('farina')) await offre(C); if (!corso('farina')) { via(C); return; }
  C.scene(); const v = await fiuta(C, 'sacchi');
  await D(C, `cuoco n| Io qui ci lavoro!
runa n| Infatti.
@emote bimbo !
bimbo t| Io assaggiavo. Per vedere se era ancora farina.
aren n| E?
bimbo n| Lo era. Quattro volte.
oste n| Quattro assaggi di Pico non fanno mezzo sacco. Forse un quarto di tazza. E la tosse.${v === 2 ? '\nruna f| Hai pensato in fretta. Per uno che non sente niente.' : ''}
@wait 400
runa n| C'è un'altra cosa. Latte andato.
aren s| Il latte, qui, non ce l'ha nessuno.
runa n| Non è latte. È paura. Ed è a strati. Qualcuno viene qui spesso, e ogni volta ha paura.
| Runa segue con un dito una riga bianca, sottile, sul pavimento. Va verso la locanda di Gualtiero. È molto dritta.
runa n| Le righe dritte le fa chi sta attento a non farne.`);
  set('fa_sacchi'); C.save(); via(C); rifai(C);
};
const locanda = async C => {
  await quadro(C, [[25.2, 24, 'up'], [27, 24, 'up'], [22.6, 24.4, 'right'], [21.8, 25.6, 'right'], [23.4, 25.6, 'up']], { oste: [24.8, 21.4, 'right'], bimba: [27.4, 21, 'left'], zita: [28.4, 19.4, 'left'] }, [26, 22.8]);
  await D(C, `| Una scodella, coperta con uno strofinaccio e nascosta dietro una cassa. Lo strofinaccio, ogni tanto, respira.`); const v = await fiuta(C, 'locanda');
  await D(C, `bimba a| È una sorpresa! Non si può guardare!
runa n| Non guardo.
oste n| Due tazze, me le ha date Ferrando. Ha detto «prendi, prendi», e aveva una fretta che non gli ho mai visto. Nemmeno quando brucia qualcosa.
aren n| E a che cosa servono?
bimba n| È una focaccia. È per Grigio. Oggi è il suo compleanno.
@emote runa !
runa s| Grigio non sa quando è nato.
bimba n| Appunto. Così non poteva dirci che era già passato. L'ho messo io, oggi.
@wait 700
runa n| Grigio dice...
| Runa si ferma. Grigio guarda la scodella, poi Lina, poi la scodella.
runa c| Non dice niente. Gli succede di rado.
aren t| Lina, di là c'è gente che pensa che abbia rubato la farina.
bimba a| Allora gliela facciamo più grossa.${v === 2 ? '\noste f| E voi come l\'avete capito, che eravamo noi? Avevo anche lavato le mani.\nruna n| Le mani sì.' : ''}
@wait 400
runa n| La paura non è venuta qui. È andata di là.
| Indica la cascata, a est, dove l'acqua fa più rumore.
runa n| L'acqua lava gli odori. Chi vuole nascondere una cosa a un lupo la mette dietro l'acqua.
aren n| Quindi sa che c'è un lupo.
runa n| Sa che ci sono io.`);
  set('fa_locanda'); C.save(); via(C); rifai(C);
};
const CASC = [[33.8, 17.4, 'right'], [33.4, 19.4, 'up'], [33, 15.4, 'down'], [34.4, 15.2, 'down'], [32.6, 20.6, 'up']];
const cascata = async C => {
  await quadro(C, CASC, {}, [32.2, 17.4]);
  await D(C, `| Dietro l'acqua la roccia rientra, e c'è una nicchia asciutta. Dentro c'è un sacco pieno a metà. Qualcuno ci ha messo sopra un grembiule, piegato in quattro, perché non prendesse umido.`); const v = await fiuta(C, 'cascata');
  await D(C, `aren n| Ferrando. E un altro.
runa n| Cuoio. Grasso di fibbia. E una cosa che l'acqua non porta via.
aren n| Quale?
runa n| Rimorso.
@emote aren !
aren s| *Holt?*`);
  sposta(C, 'cuoco', 28.2, 17.4, 'right'); await C.walk('cuoco', 31.8, 17.2, 60); C.place('aren', 33.8, 17.4, 'left'); await D(C, `cuoco t| ...Potevate chiedere.
aren n| E lei avrebbe risposto?
cuoco n| No.
@wait 500
| Ferrando si siede su un sasso bagnato, e non se ne accorge.
@pose cuoco sit
cuoco n| Prima del forte stavo in una torre di guardia, su in montagna. Ventidue uomini e me. Nevica, la strada sparisce. Il capitano mi fa: «Ferrando, quanto abbiamo?» E io gli ho detto la verità. Dodici giorni.
cuoco n| Ho cucinato per dodici giorni. Contati al grammo. Mai cucinato così bene.
@wait 500
cuoco t| I soccorsi sono arrivati il tredicesimo.
@wait 600
aren t| Per un giorno...
cuoco n| Un giorno senza mangiare non è niente. Si sta a letto e si parla male del cuoco. Ma loro lo sapevano, che era finita. Gliel'avevo detto io.
cuoco c| La signorina è giovane. Il resto non lo racconto.
runa n| Si sono morsi.
@wait 700
cuoco t| ...Sì. È la parola giusta.
cuoco n| Da allora un giorno me lo tengo. Una tazza per notte. Così, quando dico «è finita», io so che non è finita. E riesco a dirlo con la faccia giusta.
runa n| Per questo hai paura di me.
cuoco n| Lei ha il naso. Io ho un sacco.
runa n| Grigio lo sapeva dal primo giorno.
cuoco s| E perché non l'ha detto?
runa n| Avete chiesto se l'aveva mangiata.`);
  sposta(C, 'sergente', 26.4, 17, 'right'); await C.walk('sergente', 29.6, 16.9, 60); await D(C, `sergente n| Dieci giorni, quindi. Non nove.
@pose cuoco -
cuoco s| Sergente!
sergente n| Al forte la farina durava sempre un giorno più del registro. L'ho anche messo a verbale: «Non si capisce come».
aren n| Lei è stato qui.
sergente n| Sono venuto a vedere se era all'asciutto.
@wait 500
runa n| I lupi seppelliscono. Un pezzo buono, lontano dalla tana.
cuoco n| E non lo dicono?
runa n| Il branco lo sa. Nessuno lo dice.${v === 2 ? '\n| Runa guarda Aren, e gli toglie una foglia bagnata dalla sciarpa. Da lei è quasi una medaglia.' : ''}
sergente n| Di là aspettano un nome, Solvane.`);
  const r = await C.choose('Di là aspettano un nome.', ['«C\'è un giorno in più. Diciamolo a tutti.»', '«Il sacco era contato male.»']); set('fa_detto', r + 1);
  await C.fade(1, 500); C.pose('cuoco', null); C.group(28.6, 17, 'right'); if (C.W.get('runa')) C.place('runa', 32.6, 17, 'left'); seguono(C, [[25, 18.8, 'right'], [24, 20, 'right'], [26, 20.2, 'right']]);
  for (const [k, ...p] of [['cuoco', 30.4, 16.6, 'down'], ['sergente', 28.4, 15, 'right'], ['mercante', 26.8, 17, 'right'], ['oste', 27.4, 18.7, 'right'], ['bimbo', 33.6, 15.2, 'left'], ['bimba', 33.6, 18.6, 'left']]) sposta(C, k, ...p);
  C.cam(30, 16.8, 0); await C.fade(0, 500);
  if (!r) await D(C, `cuoco n| Ho detto nove giorni. Sono dieci. Me n'ero tenuto uno.
| Lo dice al pavimento. Poi aspetta.
@wait 800
| Nessuno parla. Una donna si alza, va alla sua tenda e torna con un barattolo di miele. «Per quando finiva», dice.
| Un vecchio posa accanto al miele tre salsicce, legate con il laccio di uno stivale.
| Arriva Ada. Ha una faccia terribile, e un prosciutto.
aren s| Intero?!
mercante t| Lo stavo per dire.
bimbo n| Io ho questo.
| Pico svuota le tasche. Una crosta, mezza candela, un bottone.
bimbo n| Il bottone non si mangia. Però vale.
| Ferrando conta. Si ferma. Ricomincia da capo, e muove le labbra.
cuoco s| ...Dodici. Sono dodici giorni.
@wait 500
runa f| Avevate tutti un buco.`);
  else await D(C, `aren n| Il sacco era contato male.
sergente n| Confermo. L'ho contato io.
@wait 500
| Holt non conta male. Lo sanno tutti. Lo sanno così bene che nessuno, per un po', trova niente da dire.
oste n| ...E il lupo?
runa n| Grigio vi perdona. È il maggiore.
@wait 500
| La donna che gridava più forte si avvicina a Grigio con una crosta di formaggio, la posa a due metri e torna indietro quasi di corsa. Poi un vecchio, con una cotenna. Poi Ada, con una cosa avvolta nella carta, di cui non vuole parlare.
| Grigio guarda tutto quel cibo. Sceglie la cotenna, attraversa la grotta, e la posa piano in cima ai sacchi.
cuoco s| Che cosa fa?
runa f| Seppellisce.
@wait 400
| Ferrando si gira verso il lupo. Per la prima volta non fa un passo indietro.
cuoco t| Undicesimo giorno, allora. Lo segno.`);
  await D(C, `@wait 400
bimba a| Adesso basta parlare di mangiare! C'è il compleanno!
| La focaccia è storta, ed è grossa come uno scudo. In mezzo c'è mezza candela, morsicata in cima.
bimba n| Soffia!
| Grigio guarda la fiamma. Poi guarda sua sorella.
runa n| Dice che non è capace.
| Runa si china, e soffia per lui.
@wait 700
runa c| ...Grigio chiede se è così anche l'anno prossimo.
bimba n| Tutti gli anni! È così che funziona!`);
  await C.fade(1, 400); via(C); C.group(29.2, 17.4, 'right'); await C.fade(0, 400); await D(C, `cuoco n| Ragazzo. Tenga questo. Non lo apra.\naren n| Che cos'è?\ncuoco f| Un giorno in più.`); C.give('sacchettoF', 1); C.give('tisana2', S.flags.faN >= 4 ? 3 : 1);
  await finisce(C);
};
const finisce = affida('farina', '', '', '', () => '', () => F('fa_detto'), async () => true, async () => {});

const una = { npcs: STORY.npcs };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia || m !== 'rocca' || !fatto('farina')) return L; const r = L.find(q => q.id === 'runaF');
  if (r) r.talk = turns('runaF2', `runa f| Cinquantanove odori. Li ho ricontati. Nessuno ha più paura.\naren n| E Ferrando?\nruna n| Cipolla. E basta.`, `runa n| Grigio ha chiesto quanti giorni ha un anno. Gliel'ho detto. Dice che sono troppi.`); return L;
};
VESTI.push((m, W) => {
  if (m !== 'rocca') return; const st = W.stage, di = [st.props.find(p => p.k === 'sacchi'), st.prop('ciotolaFa'), st.props.filter(p => p.k === 'cascata').at(-1)], metti = (p, l, run) => { if (p) { p.act = { l, run }; p.segno = 1; } };
  for (const p of di) if (p) { p.act = null; p.segno = 0; } if (!aperto() || fatto('farina')) return;
  if (!F('fa_sacchi')) metti(di[0], 'Guarda', sacchi); else if (!F('fa_locanda')) metti(di[1] || st.addProp('ciotolaFa', 26.2, 22.4, { id: 'ciotolaFa' }), 'Guarda', locanda); else metti(di[2], 'Guarda dietro', cascata);
});

// Più avanti, al falò: che cosa si è detto agli altri
CHATS.push({ id: 'mFarina', t: 'Un buco', who: ['runa'], if: () => fatto('farina') && F('evasione') && !F('cap5'), con: { i_farina: 2, evasione: true, cap5: false }, k: 'fa_detto', v: { 1: `runa n| Tu ce l'hai, un buco?
aren n| Un che cosa?
runa n| Una cosa sepolta. Per quando finisce tutto.
| Aren ci pensa. Ci mette un po'.
aren n| Quando avevo dodici anni Nives mi ha detto: «Il giorno peggiore della tua vita vieni da me, e ti dico una cosa bella».
runa n| E che cosa ti ha detto?
aren n| Non ci sono mai andato.
@wait 500
runa s| Neanche adesso?
aren f| Così ce l'ho ancora.
| Runa annusa l'aria, dalla parte di Nives. Poi annuisce, molto seria.
runa n| È ancora lì. È un buon buco.`, 2: `runa n| Grigio chiede perché avete detto che il sacco era contato male.
aren n| Per non mettere nei guai Ferrando.
runa n| Non ci ha creduto nessuno.
aren n| No.
runa n| E nessuno l'ha detto.
aren f| No.
@wait 500
| Grigio sbadiglia, si gira tre volte e si mette giù, con la schiena contro il fuoco e il muso verso l'uscita.
runa c| Allora siete un branco. Lo chiedeva per quello.` }, get txt() { return this.v[S.flags.fa_detto] || this.v[1]; } });
