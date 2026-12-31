// Racconti al falò: leggende brevi che un compagno racconta la sera, e che si giocano mentre lui parla. ATTENZIONE: contiene la trama.
// Le voci sono fatte come quelle di occhi.js (stesso motore, src/occhi.js), con `leg: 1`. Nel racconto parla una voce sola, quella di chi racconta: gli altri li fa dire a lui, fra virgolette. Chi ascolta interrompe fra gli *asterischi*.
// Ogni volta che chi gioca fa crescere il racconto (`gonfia`), il mondo cambia davvero. Quanto è cresciuto resta in S.racconti[id].
import '../art/propsLg.js';
import { S } from '../state.js';
import { D, STORY } from './story.js';
import { CHATS } from './chats.js';
import { LOOKS } from './looks.js';
import { ascolto, vista } from '../orecchi.js';
import { copia } from './occhi.js';
Object.assign(LOOKS, {
  mozzoLg: { skin: '#e0b08c', hair: '#c8703a', style: 'spiky', hat: 'fascia', hatc: '#4a6a9a', eye: '#4a6a4a', coat: '#4a6a9a', trim: '#efe6d0', pants: '#efe6d0', tall: .86 },
  nostromaLg: { skin: '#8a5a3e', hair: '#2a201e', style: 'bun', hat: 'fascia', hatc: '#a83a3a', eye: '#3a2a20', coat: '#7a3a34', trim: '#e6bc58', pants: '#3a3a4a', fem: 1, wide: 1.12 },
  vedettaLg: { skin: '#dcb496', hair: '#b8b4ac', style: 'short', beard: '#b8b4ac', eye: '#5a7a8a', coat: '#4a5a4a', trim: '#c8b890', pants: '#3a3a34', old: 1 },
  donnaLg: { skin: '#c99468', hair: '#3a2a24', style: 'longwild', eye: '#5a4a3a', coat: '#8a6a4a', trim: '#e0d0b0', scarf: '#c8b08a', pants: '#5a4634', fem: 1 },
  vecchioLg: { skin: '#b98460', hair: '#d8d4cc', style: 'longwild', beard: '#d8d4cc', eye: '#4a3a2a', coat: '#6a5a48', trim: '#c8b08a', pants: '#4a3e34', old: 1, tall: .94 },
  cacciaLg: { skin: '#a8744e', hair: '#231c1a', style: 'short', eye: '#3a2a20', coat: '#5a4a3a', trim: '#c8b08a', pants: '#4a3e34', weapon: 'lancia', wide: 1.1 },
  bimbaLg: { skin: '#ecc8a8', hair: '#8a5a3a', style: 'bob', eye: '#5a7a5a', coat: '#6a7aa8', trim: '#efe6d0', scarf: '#d8a05a', pants: '#4a4a5a', fem: 1, child: 1 },
  corsaroLg: { skin: '#b98460', hair: '#2a2028', style: 'longwild', beard: '#2a2028', hat: 'fascia', hatc: '#8a2a34', eye: '#4a6a7a', coat: '#6a2a3a', trim: '#e6bc58', pants: '#2a2832', boots: '#1c1820', weapon: 'spada', tall: 1.04 },
  fornaiaLg: { skin: '#e4bc9c', hair: '#8a4a34', style: 'bun', eye: '#5a6a4a', coat: '#c8b08a', apron: '#f0ece0', trim: '#f0ece0', pants: '#6a5a4a', fem: 1, wide: 1.14 },
  pescaLg: { skin: '#a8744e', hair: '#5a5a5a', style: 'short', beard: '#5a5a5a', eye: '#4a6a7a', coat: '#4a6a7a', trim: '#c8d0d0', pants: '#3a4248' },
  ragazzoLg: { skin: '#dcac88', hair: '#4a3428', style: 'spiky', eye: '#5a4a3a', coat: '#7a6a54', trim: '#a89878', pants: '#5a4e40', child: 1 },
});
Object.assign(STORY.names, { mozzoLg: 'Il mozzo', nostromaLg: 'La nostroma', vedettaLg: 'La vedetta', donnaLg: 'La donna', vecchioLg: 'Il vecchio', cacciaLg: 'Il cacciatore', bimbaLg: 'La bambina', corsaroLg: 'Il corsaro', fornaiaLg: 'La fornaia', pescaLg: 'Il pescatore', ragazzoLg: 'Il ragazzo' });
const F = k => S.flags[k], set = (k, v = 1) => { S.flags[k] = v; };
const fatto = k => { const L = S.flags.fatte ||= []; if (!L.includes(k)) L.push(k); return L.length; };
const dice = (k, prima, poi, dopo) => async C => { if ((S.flags.fatte || []).includes(k)) return D(C, poi); await D(C, typeof prima === 'function' ? prima() : prima); await dopo?.(C, fatto(k)); };
const via = (C, id) => { C.W.stage.props = C.W.stage.props.filter(p => p.o.id !== id); };
// Una domanda di chi ascolta: la seconda risposta è sempre quella che fa crescere il racconto
const gonfia = async (C, q, a, b) => { const r = await C.choose(q, [a, b]); if (r) set('grossa', (F('grossa') || 0) + 1); return r; };
const tre = (testo, obj) => async (C, n) => { if (n === 3) { await D(C, testo); C.obj(obj); } };

// ---------------------------------------------------------------- La balena
const CIURMA = [['mozzoLg', 7, 10.6], ['nostromaLg', 17, 11.4], ['vedettaLg', 10.6, 8.4], ['mozzoLg', 13.4, 10.8], ['vedettaLg', 18.6, 9.4], ['nostromaLg', 8.6, 11.8], ['mozzoLg', 22, 8.4]];
const ombra = tre(`| La luna si spegne. Non dietro una nuvola: sotto.
  aren s| *Come, sotto?*
  dragan g| Adesso lo hai chiesto con la voce giusta.`, 'Vai a prua a vedere che cos\'è');
// ---------------------------------------------------------------- Il primo lupo
const odori = tre(`runa n| Tre. E il fuoco.
  aren n| *E poi?*
  runa n| E poi il lupo aveva fame. Te l'ho detto che era corta.`, 'Avvicinati al fuoco');
// ---------------------------------------------------------------- Quella che chiama
const buio = tre(`| Nel buio qualcuno dice il nome della bambina.
  | Lo dice piano. Lo dice bene, con l'accento giusto, come si chiama uno che si conosce da sempre.
  aren s| *E lei?*
  celeste n| Lei aveva nove anni e sapeva la regola. Se il bosco ti chiama, non rispondere.`, 'Segui la strada fino al ponte');
// ---------------------------------------------------------------- San Corsaro
const oro = tre(`zaira n| Tre porte, tre no. Con una nave d'oro in porto.
  aren n| *Non volevano i suoi soldi?*
  zaira n| Non c'era più niente da comprarci. L'oro non si mangia. Lui l'ha scoperto a quarant'anni, certi non l'hanno ancora scoperto.`, 'Torna alla piazza della fontana');

export const LEGGENDE = [
  { id: 'balena', leg: 1, cap: 3, chi: 'dragan', di: 'Dragan', t: 'La balena delle nuvole', quando: 'Una notte senza vento, sopra tutto', se: 'volo&r:dragan', map: copia('aeronaveLg', 'aeronave'), x: 13, y: 9.8, dir: 'right', env: 'voloN', music: 'malanotte',
    inizio: async C => { await D(C, `dragan r| La notte che ho perso l'occhio! Versione vera.
      aren n| *Anche ieri era quella vera.*
      dragan n| Ieri c'era il duca. Stasera c'è la balena. Zitto e guarda.
      | Una nave sopra le nuvole. Al timone, un capitano bellissimo.
      aren n| *Bellissimo.*
      dragan d| È il racconto mio. E avevo una ciurma!`); const r = await gonfia(C, 'Quanti eravate?', 'Tre, e uno dormiva', 'Una ciurma intera, tutta in ammutinamento');
      if (r) { CIURMA.slice(3).forEach(([l, x, y], i) => C.spawn(l, x, y, i % 2 ? 'left' : 'right', { id: 'ciu' + i, solid: 0 })); C.shake?.(.3); await D(C, `| Il ponte si riempie di colpo.
        dragan r| Gridavano tutti! Volevano il timone, la paga e un cuoco!
        aren n| *Tutti insieme?*
        dragan n| Erano molto ben organizzati.`); } else await D(C, `| Sul ponte restano in tre. Uno sbadiglia.
        dragan n| Tre bastano, se il capitano vale per dieci.
        aren n| *Quindi eravate in tredici.*
        dragan r| Impara in fretta, il ragazzo!`); }, obj: 'Fai il giro del ponte: la ciurma ha visto qualcosa',
    gente: N => {
      N('mozzoLg', 7, 10.6, 'right', dice('mozzo', () => `dragan n| Il mozzo mi fa: «Capitano, le nuvole respirano.»
        | Il mozzo del racconto muove la bocca con la voce di Dragan. Gli sta un po' larga.
        dragan n| E io: «Respira anche tu, che sei bianco.»
        ${F('grossa') ? 'dragan r| E poi l\'ho perdonato, perché l\'ammutinamento era la sua prima volta.' : 'dragan n| Aveva undici anni. Diceva quindici. Gliene ho pagati quindici.'}`, 'dragan n| «Respirano, capitano.» Era fissato.', ombra), { id: 'ciuA', name: 'Il mozzo' });
      N('nostromaLg', 17, 11.4, 'left', dice('nostroma', `dragan n| La nostroma non aveva paura di niente. Quella notte legava le casse. Due volte ognuna.
        aren n| *Perché due?*
        dragan n| Gliel'ho chiesto. Mi ha detto: «La prima è per il vento.»
        | Fa una pausa lunga. Nel fuoco, quello vero, scoppia una pigna.
        dragan g| E non ha detto per cosa era la seconda.`, 'dragan n| Stringeva i nodi e guardava giù.', ombra), { id: 'ciuB', name: 'La nostroma' });
      N('vedettaLg', 10.6, 8.4, 'up', dice('vedetta', `dragan n| La vedetta era un vecchio di mare. Mare vero, con l'acqua.
        dragan n| Mi racconta che una volta le balene stavano di sotto. Poi venne un inverno che gelò il mare fino in fondo, e loro, per respirare, salirono. E salirono. E nessuno le ha avvisate quando si è sciolto.
        aren t| *Sono rimaste su?*
        dragan n| Aspettano che qualcuno glielo dica.`, 'dragan n| «Vanno dove c\'è una luce», diceva. «Come tutti.»', ombra), { id: 'ciuC', name: 'La vedetta' });
    },
    zone: () => [{ x: 23, y: 7, w: 5, h: 6, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); C.scene(); await C.walk('dragan', 24.6, 8.6, 70); await C.face?.('dragan', 'up'); await D(C, `| Le nuvole davanti alla prua si gonfiano, piano, come una coperta con qualcuno sotto.`);
      const g = await gonfia(C, 'Quanto era grande?', 'Come la nave', 'Come Portoventa, con le case sopra'); C.W.stage.addProp(g ? 'balenonaLg' : 'balenaLg', g ? 24 : 25.4, g ? 5.4 : 4.6, { id: 'balenaL' }); C.sfx('wind'); C.shake(.5); await C.cam(g ? 23 : 24.4, 8.6, 1400);
      await D(C, g ? `| Esce una schiena. Poi una via. Poi una piazza con cinque case e i lampioni accesi.
        aren s| *Ci abitava della gente?!*
        dragan d| Stendevano i panni! Una signora mi ha salutato!
        aren n| *E tu?*
        dragan n| Ho salutato. Sono un pirata, non un maleducato.` : `| Esce una schiena lunga come la nave. Non fa nessun rumore. È questo che fa paura.
        dragan n| Lunga uguale. Asse per asse. Come se qualcuno ci avesse messo davanti uno specchio, e nello specchio c'era una balena.`);
      await D(C, `| Si gira di lato. L'occhio è grande come una porta.
        dragan n| Ci siamo guardati. Lei con uno solo, perché l'altro stava dall'altra parte. Io ancora con due.
        dragan n| La ciurma grida: «Il cannone, capitano!»`);
      const c = await C.choose('E tu che cosa hai fatto?', ['«Ho preso la lanterna di prua»', '«Ho caricato il cannone!»']); if (c) { set('grossa', (F('grossa') || 0) + 1); C.sfx('shot'); C.shake(.8); }
      await D(C, `${c ? `dragan r| Ho caricato! Ho acceso! Ho mirato!
        | Il cannone fa molto fumo. Quando il fumo passa, la balena è ancora lì. Ha in bocca la palla. La posa sul ponte, con attenzione, come un cane col bastone.
        aren r| *La voleva di nuovo?*
        dragan n| ...Tre volte gliel'ho tirata. Alla quarta mi sono vergognato, e ho preso la lanterna.` : `dragan n| Uno che ti viene vicino così piano non vuole litigare.`}
        | Il capitano del racconto stacca la lanterna di prua. La fa dondolare, sopra il vuoto, verso est.
        dragan n| Le ho detto: «Il mare è di là. Si è sciolto. Da un pezzo.»`); C.W.stage.props = C.W.stage.props.filter(p => !(p.k === 'lanterna' && p.x > 400)); C.sfx('wind');
      const b = C.W.stage.prop('balenaL'); if (b) for (let i = 0; i < 24; i++) { b.x += 5; b.y += .8; b.fade = 1 - i / 24; await C.wait(60); } via(C, 'balenaL'); await C.camBack(900);
      await D(C, `| Le nuvole si richiudono. Resta il buco nel posto dove c'era lei, e poi neanche quello.
        aren n| *...E l'occhio?*
        dragan s| Quale occhio?
        aren n| *Il tuo. Il racconto era sull'occhio.*
        dragan n| Ah. Quello la sera dopo, a terra. Raccontavo della balena, e in tutta l'osteria non mi credeva nessuno. Così ci ho scommesso un occhio.
        aren s| *E avevi mentito?*
        ${S.flags.P?.caduta ? `| Dragan guarda il fuoco. Aren sa com'è andata davvero, quella dell'occhio. Lo sanno in due.
        aren f| *Bella balena, capitano.*
        dragan f| Vero?` : `dragan n| No. Ma le prove erano in cielo, e pioveva.`}`); return 'fine'; } }] },

  { id: 'lupo', leg: 1, cap: 2, chi: 'lupoOc', di: 'Runa', t: 'Il primo lupo', quando: 'Prima che le cose avessero un nome', se: 'ritorno&r:runa', map: copia('selvaLg', 'selvaRn'), x: 5, y: 14, dir: 'right', env: 'brinaS', music: 'brina',
    inizio: async C => { await D(C, `runa n| C'era un lupo.
      | Runa mangia.
      aren n| *...E poi?*
      runa n| Fine.
      aren n| *Ma non è successo niente!*
      runa n| Me l'ha raccontata Grigio. Grigio sa undici parole. È una storia corta.
      aren n| *Allora le cose che mancano le chiedo io.*`); const r = await gonfia(C, 'Che cosa le chiedi?', '«C\'era qualcun altro?»', '«Faceva freddo?»');
      await D(C, r ? `runa n| Freddo che l'acqua si rompeva. Freddo che gli alberi gridavano, di notte.
        aren n| *E c'era qualcun altro?*
        runa n| Uomini. Tre. Avevano rubato un pezzo di sole e lo tenevano per terra.` : `runa n| Uomini. Tre. Puzzavano di paura e di pelle di altri.
        | Appena lo dice, ci sono. Prima, nella neve, c'era solo un lupo.
        runa n| Avevano rubato un pezzo di sole. Lo tenevano per terra, in mezzo.`); }, obj: 'Annusa i tre uomini, senza farti prendere',
    arredi: st => { for (const k of ['falo0', 'giaciglioRn', 'ossoRn']) st.props = st.props.filter(p => p.k !== k); st.addProp('fuocoLg', 12, 10, { id: 'fuocoL' }); st.addProp('fagottoLg', 13.6, 11.6, { id: 'fagottoL' }); },
    gente: N => {
      N('donnaLg', 14.4, 10.2, 'left', dice('donna', `| Latte. Fumo. E una cosa che il lupo non conosce: qualcuno che ha fame e non mangia.
        aren n| *Perché non mangiava?*
        runa n| Dava la sua parte al fagotto. Il fagotto era piccolo e urlava. I lupi capiscono, i fagotti.`, '| Latte e fumo. Le mani le tremano, ma non davanti al fagotto.', odori), { id: 'donnaL', name: 'La donna' });
      N('cacciaLg', 9.4, 9.4, 'left', dice('caccia', `| Sangue, ma suo. Una gamba sola che lavora. Il bastone con la punta lo tiene per stare in piedi.
        runa n| Quello credeva di essere il capo.
        aren n| *E non lo era?*
        runa n| Il capo era il fagotto.`, '| Guarda sempre dalla parte sbagliata.', odori), { id: 'cacciaL', name: 'Il cacciatore' });
      N('vecchioLg', 10.4, 12.4, 'up', dice('vecchio', `| Foglie secche. Uno che è quasi finito, e lo sa, e non gli dispiace.
        runa n| Quello il lupo l'ha visto. Non ha detto niente.
        aren n| *Perché?*
        runa n| Era vecchio. Era contento di vedere qualcuno di nuovo.`, '| Il vecchio tiene un occhio aperto. Uno solo. È abbastanza.', odori), { id: 'vecchioL', name: 'Il vecchio' });
    },
    zone: () => [{ x: 8, y: 7, w: 8, h: 7, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); C.scene(); await C.fade(1, 500); C.place('lupoOc', 12, 13.4, 'up'); await C.cam(12, 11, 0); await C.fade(0, 700); await D(C, `| Il cacciatore si volta. La punta del bastone cerca il lupo e lo trova.
        runa n| Se un lupo ha fame e tu hai paura, finisce presto. Grigio qui fa sempre una pausa.
        aren n| *Come fa le pause, un lupo?*
        runa n| Si gratta.`);
      const c = await C.choose('Che cosa fa il lupo?', ['Si siede e volta la schiena', 'Mostra i denti']); if (c) { set('grossa', (F('grossa') || 0) + 1); C.sfx('tuono'); C.shake(.3); await D(C, `| Mostra i denti. Il cacciatore mostra il bastone. Il fagotto urla.
        runa n| E allora il lupo si ricorda che i denti li sanno mostrare tutti. Così fa la cosa difficile.`); }
      C.place('lupoOc', 12, 13.4, 'down'); await D(C, `| Il lupo si siede nella neve. Volta la schiena al bastone, al fuoco, agli uomini. Tiene le orecchie dritte e guarda il buio al posto loro.
        runa n| Vuol dire: *io guardo di qua*.
        | Passa un tempo che nessuno sa dire. Poi la donna si alza.`); await C.walk('donnaL', 12.8, 12.4, 40); C.W.stage.addProp('ossoLg', 11.2, 13.6, { id: 'ossoL' }); await D(C, `runa n| Gli dà l'osso. Quello suo. Poi conta. Non aveva i numeri, contava con le dita.
        | La donna si tocca il pollice: il vecchio. Un dito: quello col bastone. Un dito: il fagotto. Un dito: lei.
        | Guarda la mano. È rimasto il mignolo.
        | Lo piega.`); C.sfx('ulula'); await C.wait(500);
      const v = await C.choose('Dal bosco lo chiama il suo branco.', ['Resta', 'Va']); if (v) { await C.fade(1, 700); C.W.hero.hidden = true; C.env('brinaS'); await C.fade(0, 900); await D(C, `| Al mattino nella neve ci sono quattro uomini, contando il fagotto, e un posto schiacciato.
        | La donna guarda la mano. Il mignolo lo tiene piegato lo stesso.
        | A sera il posto non è più vuoto.`); C.W.hero.hidden = false; } else await D(C, `| Il lupo alza la testa. Ascolta fino in fondo, per educazione.
        | Poi la rimette giù. Sulla scarpa del vecchio, che è la più calda.`);
      await D(C, `runa n| Gli uomini dicono che quella notte hanno preso un lupo. I lupi dicono che quella notte hanno preso degli uomini.
        aren n| *E chi ha ragione?*
        | Grigio, quello vero, alza un orecchio. Si gratta.
        runa f| È una pausa. Vuol dire che ci sta pensando.`); return 'fine'; } }] },

  { id: 'voce', leg: 1, cap: 2, chi: 'bimbaLg', di: 'Celeste', t: 'Quella che chiama', quando: 'Nel Bosco dei Sussurri, tanti anni fa', se: 'cap2&r:celeste', map: copia('boscoLg', 'bosco'), x: 16.6, y: 15.4, dir: 'down', env: 'notte', music: 'bosco',
    inizio: async C => { ascolto(C.W, () => S.storia === 'occhi' && F('ricordo') === 'voce', () => [{ x: 16, y: 20, ogni: 2.2, r: 2.4 }, { x: 24.6, y: 17.6, ogni: 1.8, r: 2.2, col: 'blu' }, { x: 21, y: 21, ogni: 2.6, r: 2 }, { x: 25.6, y: 20.6, ogni: 1.6, r: 2.4, col: 'blu' }, { x: 21.4, y: 19, ogni: 3, r: 1.8 }]); await D(C, `celeste n| Questa si racconta al buio. Tanto per me è uguale.
      aren n| *Fa paura?*
      celeste n| Solo dopo.
      | Una bambina, nel bosco, di notte. Cerca una capra. Il buio glielo racconta una che non vede, e perciò è fatto bene: si vede solo quello che fa rumore.
      celeste n| Cammina, bambina. Ma ascolta dove metti i piedi.`); }, obj: 'Segui i rumori lungo il sentiero',
    arredi: st => { for (const [id, x, y, l, a, b] of [['capraL', 16, 20, 'Ascolta', `| Un campanello. Tin. Tin. Ma le capre camminano a caso, e questo va a tempo.
        celeste n| La bambina ha pensato: brava la mia capra, ha imparato a contare.
        aren n| *Non era la capra.*
        celeste n| Che cosa ne sai, tu? C'eri?`, '| Il campanello si è fermato. Come uno che si accorge di essere ascoltato.'], ['foglieL', 21.4, 19, 'Ascolta', `| Passi nelle foglie. Uno, due. Uno, due. Si fermano quando si ferma lei.
        aren s| *Qualcuno la seguiva.*
        celeste n| Oppure era lei, un momento dopo. In quel bosco le cose arrivano in ritardo. O in anticipo. L'ordine non è il suo forte.`, '| Uno, due. Adesso i passi sono un po\' più pesanti. Come di una più grande.'], ['acquaL', 24.2, 18, 'Ascolta', `| Il fiume. Sotto il rumore dell'acqua ce n'è un altro, più piccolo. Legno che scricchiola, e nessuno sopra.
        celeste n| Il ponte vecchio. Suo padre ci passava tutti i giorni. Diceva: «Tiene.»
        | Celeste gira la tazza fra le mani.
        celeste n| I padri dicono sempre «tiene».`, '| L\'acqua corre. Il legno si lamenta piano.']]) st.addProp('cespuglio', x, y, { id }).act = { l, run: dice(id, a, b, buio) }; },
    gente: () => {},
    zone: () => [{ x: 21.6, y: 18.4, w: 3, h: 4, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); C.scene(); await C.walk('bimbaLg', 22.6, 20.6, 60); await C.face?.('bimbaLg', 'right'); C.sfx('wind'); await D(C, `| Il ponte è davanti. Di là, dietro il buio, la voce la chiama ancora. Più vicina.
        | È una voce di donna. Vecchia. Un po' roca. Sembra una che ha camminato tanto per arrivare fin lì.`);
      const r = await C.choose('La regola dice di non rispondere.', ['Sta zitta', '«...Sono qui.»']); if (r) set('grossa', 1);
      await D(C, r ? `aren s| *Ha risposto?!*
        celeste f| Aveva nove anni. A nove anni le regole sono dei grandi.
        | «Sono qui», dice la bambina.
        | Il bosco smette. Tutto, per un momento. Poi la voce ride piano, col naso, come chi trova una cosa in una tasca.
        | «Come sei piccola», dice.` : `| La bambina si mette tutte e due le mani sulla bocca. Così la regola la tengono loro.
        | La voce aspetta. Poi parla lo stesso, come si parla a una porta chiusa quando si sa che dietro c'è qualcuno.
        | «Brava», dice. «Non rispondere. Ascolta e basta.»`);
      await D(C, `| «Il ponte non tiene. La terza asse. Passa dal guado, dove l'acqua fa meno rumore. La capra è già a casa.»
        | E poi, più piano:
        | «Mettiti la sciarpa. Fra un po' ti servirà tenere caldi gli occhi.»`); C.sfx('scricchiolio'); C.shake(.4); vista(.5, 900); await D(C, `| La bambina tira un sasso sul ponte. Uno piccolo. La terza asse cade nel fiume senza neanche protestare.
        aren n| *...E la capra?*
        celeste n| A casa. Mangiava una tenda.`); await C.fade(1, 700); vista(0, 0); await D(C, `aren n| *E chi era? La voce.*
        | Celeste non risponde subito. Beve. La minestra è troppo calda, lei lo sa, e beve lo stesso.
        celeste n| Per sessant'anni me lo sono chiesta. Una strega. Una morta. Il vento, dice la tua dottoressa.
        celeste n| Poi, quest'inverno, ho preso freddo. Mi è venuta la voce roca. E ho chiamato il ragazzino per la cena.
        | Il fuoco si abbassa. Nessuno ci mette la legna.
        celeste c| L'ho riconosciuta subito.`); return 'fine'; } }] },

  { id: 'corsaro', leg: 1, cap: 2, chi: 'corsaroLg', di: 'Zaira', t: 'Il primo prezzo', quando: 'A Portoventa, quando era un porto di pescatori', se: 'portoVisto&r:zaira', map: copia('portoventaLg', 'portoventa'), x: 25.6, y: 29, dir: 'up', env: 'tramonto', music: 'porto',
    inizio: async C => { await D(C, `zaira n| Il Banco di San Corsaro. Santo, corsaro e banchiere: tre bugie in un nome solo. Volete sapere quale è vera?
      | La moneta le gira fra le dita.
      zaira n| Arriva una nave. Nella nave c'è un uomo. Accanto all'uomo, una cassa così.`); const r = await gonfia(C, 'Dove aveva preso tutto quell\'oro?', 'Come lo racconta il Banco', 'Come lo racconta la Gilda');
      await D(C, r ? `zaira g| Rubato. Tutto. A quattro re e a una zia.
        aren n| *Anche alla zia?*
        zaira n| Era la più ricca.` : `zaira n| «Trovato in mare, pregando.» C'è scritto sulla targa.
        aren n| *In mare. L'oro. Che galleggiava.*
        zaira n| Era oro molto devoto.`); await D(C, `zaira n| Insomma. Sbarca, e vuole comprare la città.`); }, obj: 'Bussa a tre porte con le tasche piene d\'oro',
    arredi: st => { st.props = st.props.filter(p => !['lampioneV', 'stendardoV', 'scacchiera', 'bancarella'].includes(p.k)); st.addProp('orataLg', 27.6, 26.4, { id: 'orataL' }).act = { l: 'Guarda', run: C => D(C, '| Una cassa d\'oro in mezzo al molo. Nessuno la guarda. È questo che non gli torna.') }; },
    gente: N => {
      N('fornaiaLg', 20.6, 25.2, 'down', dice('fornaia', `zaira n| Prima la fornaia. Lui mette sul banco dieci monete. «Un pane.»
        zaira n| E lei: «Non ce n'è.» Lui ne mette cento. E lei: «Se ne metti mille il forno resta freddo uguale. È finita la farina a novembre.»
        aren n| *Che mese era?*
        zaira n| Febbraio.`, 'zaira n| «Forno freddo», diceva. A cento monete e a mille.', oro), { id: 'fornaiaL', name: 'La fornaia' });
      N('pescaLg', 30.6, 21.6, 'left', dice('pesca', `zaira n| Poi il pescatore. «Ti compro la barca.»
        zaira n| «E domani io che faccio? Pesco con le monete?»
        | Il corsaro del racconto si guarda le mani. Sono piene, e non reggono niente.`, 'zaira n| La barca non era in vendita. Aveva il nome di sua figlia.', oro), { id: 'pescaL', name: 'Il pescatore' });
      N('ragazzoLg', 22.4, 20.4, 'right', dice('ragazzo', `zaira n| Alla terza porta apre un ragazzino. Avrà otto anni. Dice: «Mia madre dorme.»
        zaira n| Lui guarda dentro. La madre non dormiva. Stava seduta al buio, zitta, perché qualcuno aveva bussato e lei non aveva niente da offrire.
        | La moneta si ferma.
        zaira t| Si vergognava. Capito? Lei.`, 'zaira n| «Dorme», diceva il ragazzino. Bravissimo a mentire. Mi ricorda qualcuno.', oro), { id: 'ragazzoL', name: 'Il ragazzo' });
    },
    zone: () => [{ x: 22, y: 9, w: 8, h: 11, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); C.scene(); await C.fade(1, 600); for (const k of ['fornaiaL', 'pescaL', 'ragazzoL']) C.remove(k); C.place('corsaroLg', 24.4, 12.6, 'right'); C.W.stage.addProp('portaLg', 25.6, 10.6, { id: 'portaL' }); C.W.stage.addProp('paniLg', 28.4, 12, { id: 'paniL' }); await C.cam(25.8, 12.2, 0); await C.fade(0, 800);
      const r = await gonfia(C, 'E allora che cosa ha fatto?', 'Come lo racconta il Banco', 'Come lo racconta la Gilda');
      await D(C, r ? `zaira n| È ripartito quella notte. Ha rubato un convoglio di grano dell'Impero, da solo, con una barca a remi.
        aren n| *Da solo.*
        zaira g| La settimana scorsa erano in due. Migliora.` : `zaira n| «Investì con prudenza nel settore dei cereali.» Vuol dire che ha comprato grano. Molto lontano, molto caro.`);
      await D(C, `zaira n| Torna col grano. Ne presta un sacco a testa. Chi lo prende, quando può, riporta un pane. Non a lui: a quello dopo nella fila.
        zaira n| È la prima banca del mondo. Funzionava a pagnotte.
        aren n| *E la gente veniva?*
        zaira n| No.
        | Il corsaro aspetta davanti alla porta. I pani si raffreddano. La piazza è vuota, e dietro ogni finestra c'è qualcuno.
        zaira n| Avevano fame e non venivano. Si vergognavano a bussare. Allora lui prende un pennello, e scrive sulla porta.`);
      C.sfx('legno'); await C.cam(25.6, 10.8, 900); await D(C, `| «Ogni cosa ha un prezzo. Il primo è entrare.»
        aren s| *Ma è la scritta del Banco. Quella d'oro.*
        zaira n| Quella. La sanno tutti. Nessuno sa che cosa vuol dire.
        zaira n| Vuol dire: lo so che ti costa. Bussare, dico. È la cosa più cara di tutte, e quella purtroppo la devi pagare tu. Il resto è già pagato.`);
      C.spawn('ragazzoLg', 21, 14, 'right', { id: 'ragazzoM' }); await C.cam(25, 12.4, 700); await C.walk('ragazzoM', 23.2, 14, 60); await D(C, `| Il ragazzino attraversa la piazza da solo. Ci mette moltissimo. Dietro di lui si apre una porta. Poi un'altra.`); C.spawn('fornaiaLg', 21, 15, 'right', { id: 'fornaiaM' }); C.spawn('pescaLg', 20, 14.2, 'right', { id: 'pescaM' }); await Promise.all([C.walk('fornaiaM', 21.8, 15, 60), C.walk('pescaM', 21.2, 13.2, 60)]);
      await C.wait(500); await D(C, `aren n| *E poi?*
        zaira n| Poi è morto. Quelli dopo hanno rifatto le lettere in oro, e hanno smesso di spiegarla.
        | Prende al volo la moneta. La guarda. Si alza, va dove c'è la pentola, e ne lascia cadere una dentro la scodella vuota di chi è di turno.
        aren n| *Che cos'era quello?*
        zaira g| Un pane. Per quello dopo nella fila.`); return 'fine'; } }] },
];
export const racconti = () => Object.keys(S.racconti || {}).filter(k => LEGGENDE.some(o => o.id === k));
// Il giorno dopo: una riga in più con chi ha raccontato, diversa se il racconto era cresciuto
const sentito = (id, chi) => () => !S.storia && id in (S.racconti || {}) && !!S.roster[chi], quanto = id => (S.racconti || {})[id] || 0;
CHATS.push(
  { id: 'lgBalena', t: 'Una lanterna a prua', who: ['dragan'], if: sentito('balena', 'dragan'), get txt() { return `aren n| Sulla Malanotte c'è una lanterna sola, a prua. Le altre navi ne hanno due.
dragan n| Una l'ho persa.
aren n| Persa.
dragan n| Regalata. Prestata. Dipende se la riporta.
${quanto('balena') > 1 ? `aren r| E le case sulla schiena? I panni stesi?
dragan d| Quelli li hai voluti tu, ragazzo. Io raccontavo una balena piccola.` : `aren n| La versione di ieri era più grande.
dragan n| Ieri c'era più gente. La balena si regola.`}` ; } },
  { id: 'lgLupo', t: 'Il mignolo', who: ['runa'], if: sentito('lupo', 'runa'), txt: `| Runa conta le scodelle. Pollice, indice, medio. Ricomincia dall'altra mano.
aren n| Te ne avanza sempre una.
runa n| No.
| Posa l'ultima a terra, vicino al fuoco. Grigio la guarda come si guarda un vecchio accordo.
runa n| Torna.` },
  { id: 'lgVoce', t: 'La terza asse', who: ['celeste'], if: sentito('voce', 'celeste'), get txt() { return `aren n| Celeste. Se adesso tornassi in quel bosco. Di notte.
celeste n| Per fare che cosa?
aren n| Per chiamarla.
| La vecchia sorride alla parte sbagliata del fuoco.
celeste n| Ci sono già andata. La settimana scorsa. Secondo te perché ho preso freddo?
${quanto('voce') ? `aren s| E... ha risposto?
celeste f| «Sono qui», mi ha detto. Che impertinente.` : `aren s| E... ha risposto?
celeste f| No. Brava bambina.`}`; } },
  { id: 'lgCorsaro', t: 'Entrare', who: ['zaira'], if: sentito('corsaro', 'zaira'), txt: `aren n| La madre che faceva finta di dormire. Quella parte non c'è, nella versione della Gilda. L'ho chiesto in giro.
zaira n| Si vede che ho aggiunto qualcosa.
aren n| E il ragazzino di otto anni?
| La moneta gira. Non cade.
zaira n| Senti, Solvane. Tu di solito bussi o entri?
aren n| Busso.
zaira n| Ecco. Continua.` },
);
