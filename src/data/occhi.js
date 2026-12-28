// «Secondo…»: momenti della storia principale rivissuti da chi era lì accanto. Si aprono al falò e si rivedono dal Diario. ATTENZIONE: contiene la trama.
// Ogni voce: id, cap, chi (aspetto di chi si guida), di (nome nel titolo), t, quando, se (condizione come in diario.js), map (una copia, senza uscite né forzieri), x/y/dir, env, music.
// gente(N, F, P) e arredi(st, F, P): chi c'è e che cosa si può guardare; zone(F, P): posti che fanno partire qualcosa; inizio(C, P): la prima scena. P sono i fatti della partita vera.
// Una scena che chiude il ricordo finisce con `return 'fine'`.
import { S } from '../state.js';
import { D } from './story.js';
import { MAPS } from './maps.js';
import { CHATS } from './chats.js';
import { CHARS } from './chars.js';
// Le copie si fanno a mappe caricate (`mappeOcchi`, chiamata da src/occhi.js)
const COPIE = [], copia = (k, da) => { COPIE.push([k, da]); return k; };
export const mappeOcchi = () => { for (const [k, da] of COPIE) MAPS[k] = { ...MAPS[da], copia: 1, exits: [], doors: [], chests: [], foes: [], save: null }; };
const F = k => S.flags[k], set = (k, v = 1) => { S.flags[k] = v; };
// Segna una cosa fatta; restituisce quante se ne sono fatte
const fatto = k => { const L = S.flags.fatte ||= []; if (!L.includes(k)) L.push(k); return L.length; };
// Chi si può ascoltare: la prima volta una scena, poi una riga
const dice = (k, prima, poi, dopo) => async C => { if ((S.flags.fatte || []).includes(k)) return D(C, poi); await D(C, prima); const n = fatto(k); await dopo?.(C, n); };
const SED = { pose: 'sit' };

// ---------------------------------------------------------------- 1. La sera della festa
const sacco = async (C, n) => { if (n === 3) { await D(C, `brando n| Va bene. Ho visto quello che c'era da vedere.\nbrando c| Adesso vado.`); C.obj('Lascia il villaggio dalla strada a ovest'); } };
// ---------------------------------------------------------------- 2. Prima del voto
const domanda = async (C, n) => { if (n === 3) { await D(C, `latta n| RISPOSTE RACCOLTE: TRE. RISPOSTE UGUALI: NESSUNA.\nlatta n| RESTA DA SENTIRE L'ESPERTO.`); C.obj('Trova Teo, vicino alla ruota'); } };
// ---------------------------------------------------------------- 3. Il ballo
const passo3 = async (C, n) => { if (n === 3) { await D(C, `| Tre cose spostate di poco. Nessuno se ne accorgerà. È così che si vede se sono fatte bene.\nmaschera n| Adesso il posto. Due passi dietro di lui, uno a sinistra.`); C.obj('Vai al tuo posto, in fondo alla sala'); } };
// ---------------------------------------------------------------- 4. La piuma
const zuppa = async (C, n) => { if (n === 3) { await D(C, `corvoS c| Bene. Mi hanno visto in tre, e non mi ha visto nessuno.`); C.obj('Lascia il biglietto sotto la stele'); } };
// ---------------------------------------------------------------- 5. Chi fa finta di dormire
const POLSI = {
  brando: `| Brando russa a tempo di marcia. Polso: lento, enorme. Nives gli sposta il martello da sotto la schiena.\nbrando c| ...il sale... dopo...\nnives n| Dopo, sì.`,
  latta: `| Latta ha la luce abbassata. Teo gli dorme addosso con gli occhiali storti. Nives glieli raddrizza.\nlatta n| BATTITO DEL RAGAZZO: REGOLARE. LO CONTO IO.\nnives n| Allora contalo anche per me.`,
  zaira: `| Zaira dorme con un occhio solo. L'altro segue la mano di Nives fino al polso.\nzaira n| Se cerchi il portafogli, dottoressa, è il tuo.`,
  kasimir: `| Kasimir dorme sull'attenti, seduto. Ha una lettera in mano. L'indirizzo c'è. Nives gliela infila nella giubba, dalla parte asciutta.`,
  celeste: `| Celeste ha gli occhi aperti, ma per lei non vuol dire niente.\nceleste n| Batte, batte. Va' a sentire gli altri, che a me fa il solletico.`,
  ottavia: `| Ottavia si è addormentata sopra un foglio. C'è scritto «Piano», sottolineato due volte, e sotto niente. Nives le copre le spalle con il foglio degli altri piani.`,
  goran: `| Goran dorme con la mano aperta sulla pietra, come su una porta. Il suo polso è il più lento di tutti. Nives aspetta il battito dopo. Arriva. Ha tutta l'aria di costare qualcosa.`,
  fosco: `| Fosco ha piegato la giacca. Ha apparecchiato per la colazione: venti cucchiai in fila, sulla neve.\nfosco c| Buonanotte, signorina. Il suo è il terzo.`,
  runa: `| Runa e Grigio sono un mucchio solo. Nives cerca un polso, trova una zampa, e conta quella.`,
  dragan: `| Dragan dorme a bocca aperta e, dormendo, racconta. Stanotte l'occhio l'ha perso contro una balena. Nives gli sistema la benda.`,
  saya: `| Saya dorme in ginocchio. Quando Nives le tocca il polso, apre gli occhi, chiede scusa e li richiude.`,
  selene: `| Selene ha il registro sulle ginocchia. Ultima riga: «Notte. Nessun fatto.» Nives trova una matita e aggiunge un punto che mancava.`,
  amalia: `| Amalia dorme composta, come se qualcuno la guardasse. Poi russa. Nives non lo dirà mai a nessuno.`,
  milo: `| Milo e Mela dormono schiena contro schiena. Nives prende il polso a lui. Poi, visto che c'è, lo prende anche a lei. Non sente niente. Conta lo stesso fino a sessanta.\nmela f| Quanto faccio?\nnives n| Perfetta.`,
  vera: `| Vera si è addormentata con la testa contro un sasso. Ci ha messo sotto un fazzoletto. Sotto il sasso, non sotto la testa.`,
  oreste: `| Oreste dorme seduto accanto a un posto vuoto. Nives gli prende il polso. Poi, per non sbagliare, si scusa con il posto vuoto.`,
  corvo: `| Corvo non dorme. Ha preparato una faccia da uno che dorme, ed è la migliore che abbia.\ncorvo n| Settantadue. Le ho risparmiato la fatica.`,
  ilaria: `| La capitana dorme con la schiena dritta. Nives resta in piedi un po'. Poi si china, le prende il polso con due dita, senza dolcezza e senza sbagliare.\n| Batte. Nives sembra quasi offesa.`,
};
const SONNO = { brando: [37.4, 15.4, 'left'], latta: [38.6, 16.6, 'left'], goran: [39, 17.8, 'left'], fosco: [36.4, 14.2, 'left'], ottavia: [31.4, 15.4, 'right'], runa: [32, 18, 'right'], dragan: [33.4, 14.2, 'right'], saya: [38, 19, 'left'], amalia: [30.6, 16.8, 'right'], milo: [33, 19.2, 'up'], vera: [40, 16.4, 'left'], oreste: [40.2, 18.8, 'left'], corvo: [41, 15, 'left'], zaira: [36.6, 19.4, 'up'], kasimir: [30.2, 18.6, 'right'], selene: [29.6, 17.6, 'right'], celeste: [34.6, 19.6, 'up'], ilaria: [41.4, 17.4, 'left'] };
const polso = async (C, n) => { if (n === 5) { await D(C, `| Il foglio dei nomi è in tasca. Quarantuno, piegati tante volte che agli angoli ci si vede attraverso. Nives lo tira fuori e non lo apre.\nnives n| Questi respirano tutti. Li ho contati.\n| Dal ponte arrivano due voci basse. Una è di Aren.`); C.obj('Vai verso il ponte, senza fare rumore'); } };

// ---------------------------------------------------------------- 6. L'appello
const appello = async (C, n) => { if (n === 3) { await D(C, `| Kasimir guarda i posti intorno al fuoco. Li conta senza volerlo. Otto.
  kasimir c| Otto divise rosse in un villaggio della Marca. E otto uomini miei a mezz'ora di strada.
  kasimir d| Qualcuno li ha contati prima di me.`); C.obj('Torna al fuoco, da Ruben'); } };
const RU = { imperiale: { name: 'Ruben' }, balestriere: { name: 'Lenz' }, magoimp: { name: 'Amos' } };
// ---------------------------------------------------------------- 7. Giovedì
const cena = async (C, n) => { if (n === 3) { await D(C, `fosco n| Tre scodelle vuote.\nfosco c| Resta la quarta.`); C.obj('Porta la zuppa a Ottavia, al piano di sopra'); } };
// ---------------------------------------------------------------- 8. La ventinovesima
const riscontro = async (C, n) => { if (n === 3) { await D(C, `selene n| Riscontri completati.\n| Sul tavolo le lettere aperte sono ventotto, in ordine. Una è ancora chiusa.`); C.obj('Leggi l\'ultima lettera, sul tavolo'); } };
// ---------------------------------------------------------------- 9. Dopo
const giunta = async (C, n) => { if (n === 3) { await D(C, `| Tre lavori suoi, controllati al buio, con il pollice. Tengono.
  goran c| Tutti.
  | Dalla fucina arriva un filo di luce azzurra. La pietra è sempre quella: se la porta dietro da ventidue anni.`); C.obj('Torna alla fucina, a ovest'); } };
// ---------------------------------------------------------------- 10. L'ultima pagina
const presente = async (C, n) => { if (n === 3) { await D(C, `| Tre righe asciutte. Asciutte per il verso giusto.
  sergente n| E adesso quelli fuori.
  | Gira pagina. Si schiarisce la voce. Due volte.`); C.obj('Finisci l\'appello davanti alla stele, in fondo alla grotta'); } };

// ---------------------------------------------------------------- Quelli aggiunti dopo
const annusa = async (C, n) => { if (n === 3) { await D(C, `| Tre bastano. Gli altri dormono, e chi dorme sa solo di sonno.\n| Vicino al fuoco, però, qualcuno piange piano. Nessuno l'ha sentito. Grigio sì.`); C.obj('Trova chi piange'); } };
// Jun si dimentica l'obiettivo un pezzo alla volta
const dimentica = async (C, n) => { C.obj(['', 'Spazza fino alla porta', 'Spazza', ''][n]); if (n === 3) { set('lista'); await D(C, `| Dalla manica gli spunta un biglietto.
  jun n| Che bella calligrafia.
  | Dietro c'è una lista di nomi. In cima la mano è ferma. Più giù comincia a tremare. Uno per volta, i nomi sono tirati via con una riga.
  | Ne restano due. Il primo dice «Jun».
  jun n| Jun.
  | Aspetta. Non gli viene in mente nessuno. Prende il carboncino e ci tira sopra una riga, dritta, con cura.
  | L'ultimo dice «Saya». Neanche questo gli dice niente. Però la schiena si è raddrizzata da sola, e la mano ha già ricominciato a ripassare le lettere, e la carta sotto è quasi un buco.
  jun f| Ecco. Questo è quello che mi fa alzare.`); C.obj('Vai alla porta in fondo'); } };
const cerca = async (C, n) => { if (n === 3) { await D(C, `vera n| Fonti di calore: esaurite. Resta il metodo di sempre.\n| Guarda la scrivania. Le mani le ha già in tasca, e non ricorda di avercele messe.`); C.obj('Prendi una pietra dalla scrivania'); } };
const guarda = async (C, n) => { if (n === 3) { await D(C, `| Ha guardato tutto. Resta la tavola.`); C.obj('Siediti a tavola'); } };
// Zaira: con chi non si ruba
const tasche = async (C, n) => { if (n === 3) { await D(C, `| Tre borse aperte. Tre borse richiuse. In tanti anni di mestiere, una mattina così misera non le era mai capitata.
  zaira n| Quattro bocche. E io qui a fare beneficenza.
  | Dalla strada a ovest arrivano dei passi. Stivali da soldato. Una borsa che suona a ogni passo.
  zaira g| Oh, tesoro.`); C.obj('Vai incontro a chi arriva, in piazza'); } };
// Celeste: qualcosa che le altre volte non ha detto
const nuova = async (C, n) => { if (n === 3) { await D(C, `| Tre cose piccole. Nessuna fa rumore. Forse è per quello che stavolta le hanno ascoltate.
  celeste n| Bene. Adesso si torna a sedere.`); C.obj('Torna alla tua panca, oltre il ponte'); } };
// Mela: senza farsi vedere a non toccare niente
const mani = async (C, n) => { if (n === 3) { await D(C, `| Tre volte. Non se n'è accorto nessuno. O se ne sono accorti, e hanno avuto la gentilezza di guardare da un'altra parte.
  mela n| Va bene. Adesso lui.`); C.obj('Vai da Milo, vicino al carro giallo'); } };
// Oreste: il posto occupato
const occupato = async (C, n) => { if (n === 3) { await D(C, `| Il sole tocca la punta del pero. Per oggi la strada è finita.
  oreste n| Nessuna novità, Leandro. Ti faccio rapporto.`); C.obj('Torna sull\'attenti, davanti alla tomba'); } };
export const OCCHI = [
  { id: 'brando', cap: 1, chi: 'brando', di: 'Brando', t: 'Il sacco', quando: 'La sera della festa delle lanterne', se: 'fuocoVisto', map: copia('ponteluceOc', 'ponteluce'), x: 17.4, y: 23.4, dir: 'up', env: 'festa', music: 'festa',
    inizio: C => D(C, `| La sera della festa. Aren è sul ponte da un pezzo, con Ione. Questo lui lo sa già.
      | Non sa che Brando Tarsk, dietro la griglia delle salsicce, ha appena finito di fare il sacco.
      brando c| Tre camicie. Tre mestoli. Il martello.
      brando n| Niente saluti. I saluti sono per chi poi si ferma.`), obj: 'Attraversa la festa senza farti notare: tre cose da vedere, prima di andare',
    gente: N => {
      N('oste', 14, 21.4, 'down', dice('gualtiero', `oste r| Tarsk! Domani si fa il ragù! Ho già detto a tutti che lo fai tu!
        brando n| A tutti chi?
        oste f| Undici persone. Dodici con il gallo.
        | Vede il sacco. Vede che Brando ha visto che lo vede. Prende uno straccio e pulisce un bicchiere già pulito.
        oste n| Il ragù deve bollire quattro ore. Se uno comincia tardi, si mangia tardi. Non è grave.`, 'oste n| Quattro ore. Si comincia quando si comincia.', sacco));
      N('teo', 9, 17, 'right', dice('teo', `| Teo si è addormentato contro la gamba di Latta, con la bocca aperta e mezza salsiccia in mano.
        latta n| IL RAGAZZO HA CHIESTO: «BRANDO DOMANI C'È?»
        brando t| E tu che cosa gli hai detto?
        latta n| CHE NON AVEVO DATI. HA DETTO: «ALLORA SÌ.»
        | Brando gli toglie la salsiccia di mano, piano, prima che ci si strozzi.`, 'latta n| DORME. ANCORA NESSUN DATO.', sacco), SED);
      N('latta', 7.6, 16.8, 'right', dice('teo', `latta n| VOLUME BASSO. IL RAGAZZO DORME.\nlatta n| PRIMA DI DORMIRE HA CHIESTO: «BRANDO DOMANI C'È?» NON AVEVO DATI.\nbrando t| ...Eh. Neanch'io.`, 'latta n| ANCORA NESSUN DATO.', sacco));
      N('contadino', 21, 20.4, 'left', dice('stranieri', `| Uno che non è del paese. Balla male, beve acqua, e non dà mai le spalle alla strada. Brando guarda in basso, com'è abituato a fare con la gente.
        brando n| Begli stivali.
        contadino n| Grazie.
        | Risuolati con i chiodi larghi, da neve. Chi viene a una festa di fiume con i chiodi da neve? Li ha già visti, dei piedi così. Tutti in fila. Undici anni fa, fuori da un paese con le luci accese.
        brando c| Sono otto. Non sono affari miei. Non sono affari miei.`, '| Gli stivali sono sempre lì. Anche l\'uomo.', sacco));
      N('bimba', 12, 26, 'up', dice('lina', `bimba n| Dove vai?
        brando n| A prendere la legna.
        bimba n| Con le camicie?
        | Brando apre la bocca. In trentotto anni ha mentito a due re e a un tribunale. Gli viene in mente solo una cosa vera.
        brando t| Non sono bravo a restare.
        bimba n| Neanch'io ero brava con le scarpe. Poi mi hanno fatto vedere.`, 'bimba n| La legna è di là. Tu stai andando di qua.', sacco));
      N('donna', 16.6, 26.4, 'up', '| Sara canta sottovoce la canzone che stanno suonando. La canta giusta. I musicisti no.');
    },
    zone: () => [{ x: 1, y: 14, w: 4, h: 9, if: () => !F('via'), run: async C => {
      if ((S.flags.fatte || []).length < 3) { await D(C, `| Due passi fuori dalla luce. Poi Brando si ferma.\nbrando n| No. Se sparisco senza neanche guardare chi c'è, è proprio come l'altra volta.`); C.place('brando', 7, 18.4, 'right'); return; }
      set('via'); C.music('ninna'); await C.fade(1, 700); C.place('brando', 3.6, 18.6, 'left'); C.env('notte'); await C.fade(0, 900);
      await D(C, `| Il bosco comincia dove finisce l'ultima lanterna. La festa si è spenta da un'ora. Brando è seduto su una radice, con il sacco sulle ginocchia, a cinquanta passi dal paese.
        brando n| Undici persone per il ragù. Dodici col gallo.
        | Non è andato via. Non è neanche tornato. È rimasto lì in mezzo, come un cardine.
        @sfx passo
        | Poi sente gli stivali. Chiodi larghi, da neve. Non otto. Molti di più. Gli passano a dieci passi, nel buio, verso le case.
        | Nessuno lo vede. Può restare zitto. È bravissimo, a restare zitto: ci ha costruito una vita sopra.
        brando t| ...
        @shake .5 ; face brando right
        | Il sacco cade. I tre mestoli rotolano nell'erba: Agnese, Rosa e Tommaso. Lui sta già correndo.
        brando a| SOLDATI! SVEGLIA! SVEGLIATEVI! SOLDATI!
        | Quella notte Aren pensò che Brando avesse gridato per primo perché aveva il sonno leggero.
        | Brando non gliel'ha mai corretto. I mestoli li ha ritrovati all'alba, tutti e tre. Il sacco no. Non l'ha cercato.`); return 'fine'; } }] },

  { id: 'kasimir', cap: 1, chi: 'kasimir', di: 'Kasimir', t: 'L\'appello', quando: 'Nel bosco, la sera della festa', se: 'f2', map: copia('boscoOc', 'bosco'), x: 32.4, y: 24.2, dir: 'up', env: 'notte', music: 'triste',
    inizio: (C, P) => D(C, `| La sera della festa, nel bosco. Dal paese arriva un valzer, suonato malissimo.
      | Il tenente Vohl oggi ${P.duello ? 'ha perso un duello' : 'ha annullato un duello che stava vincendo'}, e ha otto uomini che fanno finta di non parlarne.
      kasimir n| Rapporto. «Nessuna giovane è stata trovata nella miniera.»
      | Lo rilegge. È la prima bugia che scrive in bella calligrafia. Gli è venuta benissimo, ed è questo che lo preoccupa.
      kasimir n| Appello.`), obj: 'Fai l\'appello: ascolta i tuoi tre uomini ancora svegli',
    gente: N => {
      N('imperiale', 34, 21.4, 'down', async C => {
        if (!(S.flags.fatte || []).includes('ruben')) { await D(C, `imperiale n| Otto su otto, tenente. Più un gatto, ma il gatto dice che è di passaggio.
          kasimir n| La spalla?
          imperiale n| Quale spalla?
          | Ne muove una sola. L'altra ha retto una trave, stamattina, finché non è passato un ragazzino con gli occhiali.
          imperiale n| Mi ha chiesto scusa. A nome della galleria. Ha detto che di solito è più educata.
          kasimir f| E lei?
          imperiale n| Gli ho detto che dal nemico non si accettano scuse. Poi gli ho dato il fazzoletto.`, RU); return appello(C, fatto('ruben')); }
        if (S.flags.fatte.length < 3) return D(C, 'imperiale n| Otto su otto. Il gatto è ripartito.', RU);
        await D(C, `kasimir d| Ruben. Svegli tutti, senza fare rumore.
          | In un minuto sono in piedi. Il valzer, laggiù, è finito.
          kasimir n| Qualunque cosa succeda stanotte in quel paese, domani diranno che siamo stati noi. E chi verrà trovato nella Marca con questa divisa lo sarà stato.
          imperiale d| Allora andiamo a fermarli.
          kasimir n| Al buio, vestiti come loro? La gente conterebbe diciassette lupi invece di otto.
          | Nessuno risponde. Un lanciere molto giovane si guarda le maniche rosse come se fossero di un altro.
          kasimir d| Lasciate qui le giubbe. A casa, per i sentieri alti. Niente strade, niente locande. Niente lettere.
          imperiale s| È un ordine?
          kasimir c| È l'ultimo. Da questo momento siete dispersi. Vi prego di esserlo bene.
          | Ruben si slaccia la giubba. La piega in quattro, con gli angoli perfetti, come gli ha insegnato lui.
          imperiale n| E lei, tenente?
          kasimir n| Io vado a sentire il valzer.
          imperiale t| Questa è una bugia.
          kasimir f| Sto imparando. La prima era nel rapporto.`, RU); C.music('ninna');
        await D(C, `| Partono uno alla volta. Kasimir dice piano un nome, e a quel nome qualcuno sparisce fra gli alberi. È un appello al contrario.
          | L'ultimo nome è Ruben.`, RU); await C.fade(1, 700); for (const k of ['ruben', 'lenz', 'amos']) C.remove(k); await C.fade(0, 900);
        await D(C, `| Restano il fuoco e otto giubbe piegate. Kasimir le mette sotto un sasso, una sull'altra.\nkasimir n| Presenti.`); set('soli'); C.obj('Raggiungi il paese, dalla strada a est'); }, { id: 'ruben', name: 'Ruben' });
      N('balestriere', 36.8, 22.6, 'left', dice('lenz', `| Lenz striglia il suo cavallo nel buio. Gli sta raccontando il duello. Nel racconto dura molto di più, e piove.
        balestriere n| Tenente. Se stanotte arriva l'ordine di tornare a prendere la ragazza, lo facciamo?
        kasimir n| L'ordine arriverebbe a me.
        balestriere n| Appunto. È per questo che riesco a dormire.`, '| Il cavallo adesso vuole sapere come va a finire.', appello), { id: 'lenz', name: 'Lenz' });
      N('magoimp', 30.4, 22.6, 'right', dice('amos', `magoimp n| Ho comprato il pane in paese. Senza divisa, come ordinato. Mi hanno regalato una lanterna.
        kasimir n| Qualcosa da segnalare?
        magoimp n| Ballano tutti. Tranne otto. Bevono acqua e non danno mai le spalle alla strada.
        magoimp n| Uno si è chinato e gli si è aperto il mantello. Sotto c'era del rosso. Il nostro rosso, tenente. Appena uscito dalla sartoria.
        kasimir s| Otto, ha detto?
        magoimp n| Contati due volte. Sono otto. Come noi.`, 'magoimp n| La lanterna la tengo accesa. È brutto spegnere un regalo.', appello), { id: 'amos', name: 'Amos' });
    },
    arredi: st => { st.addProp('falo', 33.6, 23); st.addProp('tenda', 37.6, 21.4); },
    zone: () => [{ x: 41.6, y: 21, w: 5, h: 8, if: () => !F('cavallo'), run: async C => {
      if (!F('soli')) { await D(C, 'kasimir n| Un ufficiale che si allontana prima dell\'appello è un ufficiale che non vuole sapere il numero.'); C.place('kasimir', 38.6, 25, 'left'); return; }
      set('cavallo'); C.music('fuoco'); C.cam(43, 24.6, 1200); await D(C, `| Fra gli alberi c'è una luce sbagliata. È troppo bassa per essere l'alba, ed è troppo arancione.
        | Un cavallo morto sbarra la strada. Sulla sella c'è lo stemma della Terza Lancia. È cucito storto.
        kasimir c| Ruben non ucciderebbe mai un cavallo per sbarrare una strada.
        | Lo dice ad alta voce, anche se non c'è nessuno a sentirlo. Vuole che almeno il bosco sappia chi è stato e chi no.
        @sfx crollo ; shake .5
        kasimir a| ...!
        | Corre. È la prima volta, da quando porta una divisa, che si presenta da qualche parte senza il cappello.
        | Quella notte Aren vide un tenente solo, con il mantello strappato, e pensò che i suoi uomini fossero morti.
        | Kasimir non l'ha mai corretto. Lui stesso non sa se siano arrivati. Ma nessuno li deve cercare, e allora non li nomina.
        | Nelle lettere a sua sorella parla di galline. Di quegli otto nomi non parla mai. È il solo modo che ha di scriverli.`); return 'fine'; } }] },

  { id: 'latta', cap: 2, chi: 'latta', di: 'Latta', t: 'Riga ventuno', quando: 'Alla Rocca, il pomeriggio prima del voto', se: 'fine2', map: copia('roccaOc', 'rocca'), x: 21, y: 9.6, dir: 'up', env: 'rocca', music: 'rocca',
    inizio: C => D(C, `| Il pomeriggio prima del voto. Davanti alla stele, da due giorni, c'è un armadio di lamiera che legge.
      latta n| RIGA VENTUNO: «NON FIDARTI DI ME.» FIRMA: AREN. LETTURA COMPLETATA.
      latta n| ...
      latta s| RILEVATA ANOMALIA.
      | Passa la mano sulla pietra, avanti e indietro. Dentro i segni, solo in quella riga, c'è del sale.
      latta n| CHI HA INCISO SI È FERMATO DUE VOLTE. LA PIETRA QUI NON PIANGE. QUINDI PIANGEVA LUI.
      latta n| DOMANDA: SE UNA COSA FA MALE A CHI LA SENTE, SI DICE? DATI INSUFFICIENTI. RACCOGLIERE DATI.`), obj: 'Fai la domanda a tre persone',
    gente: N => {
      N('nives', 14, 16.6, 'right', dice('nives', `latta n| DOTTORESSA. SE UNA COSA FA MALE A CHI LA SENTE, SI DICE?
        nives n| Dipende. Si può curare?
        latta n| NO.
        nives n| È già successa?
        latta n| MILLEDUECENTO ANNI FA.
        nives t| Allora prima chiediti a chi serve che tu la dica. Se serve a te, prendi una coperta e siediti un momento.
        latta n| NON MI SIEDO. SFONDO LE SEDIE.
        nives f| Allora resta in piedi. Ma un momento.`, 'nives n| Hai la luce un po\' bassa. Bevi... no. Niente. Riposati.', domanda));
      N('goran', 28.6, 17, 'left', dice('goran', `latta n| FABBRO. SE UNA COSA FA MALE A CHI LA SENTE, SI DICE?
        goran n| Sì.
        latta n| MOTIVAZIONE?
        | Goran batte due colpi. Gira il cardine. Ne batte un terzo.
        goran n| Undici anni fa uno mi ha chiesto spade. «Per niente, spero.» Ho capito. Non l'ho detto.
        goran n| Quello sì, che ha fatto male.`, 'goran n| Ho già risposto.', domanda));
      N('bimba', 22.6, 21, 'up', dice('lina', `latta n| BAMBINA. SE UNA COSA FA MALE A CHI LA SENTE, SI DICE?
        bimba n| Tipo che il pesce di Pico è morto?
        latta s| È MORTO?
        bimba n| Ieri. Gli ho detto che è andato giù dalla cascata. È vero. È solo che prima era morto.
        latta n| METODO: DIRE UNA PARTE.
        bimba n| E stargli vicino mentre pensa all'altra.`, 'bimba n| Non dirlo a Pico, però.', domanda));
      N('ione', 26, 13.6, 'left', dice('ione', `latta n| SIGNORINA. SE UNA COSA FA MALE A CHI LA SENTE, SI DICE?
        | Ione guarda la stele, sopra la spalla di Latta. Guarda proprio quella riga.
        ione t| L'hai letta anche tu.
        latta n| C'È DEL SALE.
        ione c| Lo so. C'ero.
        | Non aggiunge altro. Latta registra il silenzio: sette secondi. Lo mette nel cassetto delle cose da non perdere.`, 'ione n| Sette secondi, vero? Anch\'io li conto.', domanda));
      N('teo', 10.6, 19.4, 'left', async C => {
        if ((S.flags.fatte || []).length < 3) return D(C, `| Teo dorme sopra gli ingranaggi della ruota, con il cacciavite in mano. Latta decide di non svegliarlo finché non ha tutti i dati.`);
        await D(C, `| Teo dorme sopra gli ingranaggi della ruota. Nel sonno stringe un cacciavite che stamattina ha cercato per due ore.
          latta n| VOLUME: MINIMO. ESPERTO. SE UNA COSA FA MALE A CHI LA SENTE, SI DICE?
          teo c| ...mh... tu dimmela...
          latta n| MA FA MALE.
          teo c| ...poi ridiamo...
          | Latta apre un cassetto. Dentro ci sono le risate di Teo, in ordine. Sono duecentoquattordici. Ne ascolta una, a volume minimo, per controllare che funzioni ancora.
          @face latta up`); await C.fade(1, 700); C.place('latta', 21, 9.6, 'up'); C.music('ninna'); await C.fade(0, 700);
        const P = S.flags.P; await D(C, `| Mancano dieci minuti alla riunione. Latta torna davanti alla stele.
          latta n| DECISIONE. ${P.detto ? 'LA RIGA LA CONOSCONO GIÀ. IL SALE NO.' : 'LA RIGA SI DICE. HANNO DIRITTO DI SCEGLIERE SE FIDARSI.'}
          latta t| IL SALE NON SI DICE. NON SI PUÒ CURARE, E NON SERVE A LORO. SERVE A UNO SOLO, E NON OGGI.
          | Appoggia la mano di lamiera sulla riga ventuno e la tiene lì finché la pietra non si scalda.
          latta n| TEMPERATURA: UNA MANO.
          | ${P.detto ? 'Quella sera nessuno chiese a Latta che cosa avesse trovato. Lui non mentì: rispose che la lettura era completata.' : 'Quella sera Latta lesse la riga ad alta voce davanti a tutti, e Aren ci rimase male. Del sale non disse niente.'}
          | Lo tiene ancora nel cassetto, accanto alle risate. Sull'etichetta c'è scritto: «DI AREN. QUANDO CHIEDE.»`); return 'fine'; }, SED);
      N('sergente', 21, 24, 'up', 'sergente n| Se deve passare, passi. Se deve pensare, si sposti: pensa molto largo.');
    } },

  { id: 'fosco', cap: 2, chi: 'fosco', di: 'Fosco', t: 'Giovedì', quando: 'Un giovedì sera, nella cucina della Casa del Debito', se: 'evasione', map: copia('cellaOc', 'cella'), x: 7.4, y: 17.4, dir: 'up', env: 'cella', music: 'cella',
    inizio: C => D(C, `| Quattro mesi fa lo hanno pagato per uccidere una donna, piano. Da quattro mesi le prepara la cena.
      fosco n| Giovedì. Zuppa di ceci.
      | Stasera deve dirle una parola sola: sabato. Non può parlarle, e non può scriverle. Il guardiano legge tutto, anche le etichette.
      | Le zuppe, però, non le legge.
      fosco c| Il sesto giorno. Una foglia d'alloro. Due. Tre. Quattro. Cinque. Sei.
      fosco t| Mi perdoni, signora. Come zuppa è un disastro.`), obj: 'Porta la cena al guardiano e ai due in cella',
    gente: (N, P) => {
      N('carceriere', 19, 15.4, 'down', dice('guardia', `carceriere n| Fermo lì. Che cosa c'è nella scodella?
        fosco n| La cena.
        carceriere n| E nella cena?
        fosco n| Ceci, rosmarino, un osso di prosciutto e un'ora e venti.
        carceriere s| Un'ora e venti di che cosa?
        fosco n| Di starle vicino.
        | Il guardiano comincia in piedi. Al secondo cucchiaio si siede. Al quarto chiude gli occhi.
        carceriere t| Il turno del giovedì l'ho chiesto io. Mia moglie non deve saperlo.
        fosco n| Stia tranquillo. Vengo da un mestiere in cui si parlava poco.`, 'carceriere f| Se ne avanza, io sono qui fino a mezzanotte.', cena));
      N('debitoreC', 32.4, 16.4, 'down', dice('debitore', `debitoreC t| Quanto costa?
        fosco n| Niente.
        debitoreC t| Qui costa tutto. Il letto fa due corone al giorno. Se la mangio, domani me la trovo nel conto.
        fosco n| Nel registro l'ho scritta come «prova di cottura». Le prove non si pagano.
        debitoreC s| E se mi piace?
        fosco f| Allora la prova è riuscita.`, 'debitoreC f| Se le serve un\'altra prova, sa dove trovarmi. Purtroppo.', cena), { id: 'deb' });
      if (P.cella) N('kasimir', 28.4, 16.4, 'left', dice('cella', `| Il tenente mangia con la schiena dritta, come alla tavola di un generale. Accanto ha una lettera, e quando Fosco si avvicina la copre con il pane.
        kasimir n| Ogni sera mi chiedo perché ci sia una cena così buona in un posto così.
        fosco n| Perché in un posto così una cena cattiva non la noterebbe nessuno.
        kasimir n| Se domani mi impiccano, potrebbe conservare questi fogli?
        fosco n| Non la impiccano. Per lei hanno chiesto un riscatto, e la Lega non rompe mai la merce.
        kasimir f| È la cosa più confortante che mi abbiano detto da settimane.`, 'kasimir n| Era eccellente. Anche il pane, benché l\'abbia usato male.', cena));
      else N('stampatoreC', 28.4, 16.4, 'left', dice('cella', `stampatoreC n| Manca il sale.
        fosco s| ...Prego?
        stampatoreC g| Scherzo. È perfetta. Volevo vedere se anche lei sta male per una virgola.
        | Fosco deve appoggiarsi alle sbarre.
        fosco c| Non lo faccia mai più.`, 'stampatoreC n| Le chiedo scusa. Punto. Senza virgole.', cena), { name: 'Tipografo' });
      N('ottavia', 19, 6.2, 'up', async C => {
        if ((S.flags.fatte || []).length < 3) return D(C, 'fosco n| Prima gli altri. Se salgo subito dalla signora, qualcuno si domanda perché. Se salgo per ultimo, sono soltanto un cuoco stanco.');
        await D(C, `ottavia n| Ceci. Martedì erano lenticchie.
          | Non alza gli occhi dalla scacchiera. Prende il cucchiaio. Fosco aspetta con il vassoio in mano, come ogni sera, e come ogni sera si dimentica di respirare.
          | Lei trova una foglia d'alloro e la mette sul bordo. Ne trova un'altra. Alla terza rallenta. Alla sesta posa il cucchiaio.
          ottavia n| Ha esagerato con l'alloro.
          fosco n| Mi scuso. Mi è scappata la mano. Sei volte.
          ottavia n| È un numero molto preciso, per una mano che scappa.
          | In fondo alle scale il guardiano raschia la scodella. Per un momento quello è l'unico rumore della Casa del Debito.
          fosco n| Posso portare via?
          ottavia n| Non ho finito.
          | Mangia fino all'ultimo cece. Era un disastro, e lei lo sa benissimo.
          ottavia n| Lo dico una volta sola, Fosco. In questo posto tutti vogliono sapere che cosa so. Lei, alle sette, vuole sapere se ho fame.
          fosco s| ...`); C.music('ninna'); await C.fade(1, 700); C.place('fosco', 7.4, 17.4, 'up'); C.cam(7.4, 16, 0); await C.fade(0, 800);
        await D(C, `| In cucina, più tardi, Fosco scrive il rapporto per chi lo paga.
          fosco n| «Giovedì. Il veleno è lento. La signora ha finito la zuppa.»
          | È tutto vero, tranne il veleno.
          | Poi lava le scodelle. In fondo all'ultima, sotto sei foglie d'alloro in fila, c'è un pedone bianco.
          fosco n| Il pezzo più piccolo. Quello che per arrivare in fondo deve camminare.
          fosco c| Ha capito. E adesso tocca a me trovare chi viene a prenderla.
          | Gli serviva qualcuno di non troppo furbo e non troppo cattivo. Possibilmente disposto a lavare i piatti.
          | La mattina dopo, alla bancarella del rosmarino, un ragazzo appoggiò la mano sulla spada. Fosco gliela spostò di due dita. Nell'altra tasca aveva il pedone.
          | Ce l'ha ancora. Lo tiene fra le spezie e i coltelli, più vicino alle spezie.`); return 'fine'; }, { still: 1 });
    },
    arredi: st => st.swap('grata', 'grata1') },

  { id: 'grigio', cap: 2, chi: 'lupoOc', di: 'Grigio', t: 'Il fratello maggiore', quando: 'La prima notte di Runa alla Rocca', se: 'ritorno&runa', map: copia('rocca5Oc', 'rocca'), x: 21, y: 27, dir: 'up', env: 'roccaN', music: 'brina',
    inizio: C => D(C, `| La montagna ha una bocca. Dentro la bocca dorme un branco. Grigio lo conta dai piedi: ognuno puzza in un modo diverso, ed è questo che lo tiene insieme.
      | Grigio capisce undici parole degli uomini. Tutto il resto è vento.
      | Runa si è fermata sulla porta. Non dorme al chiuso da quando era lunga come una lepre.
      runa n| *Vai* · ·. · · · è *buona*.
      | Due parole. Bastano.`), obj: 'Annusa tre persone',
    gente: N => {
      N('sergente', 24, 22.4, 'left', dice('holt', `| Cipolla. Ferro. E sotto la cipolla una cosa vecchia, di quelle che non vanno via lavandosi.
        sergente s| · · · *LUPO* · · · !
        | Il lupo si siede. L'uomo guarda a destra. Guarda a sinistra. Poi si abbassa, e gli scricchiolano tutte e due le ginocchia.
        sergente n| · · · · *no* · · · ·.
        | Tira fuori dalla tasca una cotenna. Era per dopo, si sente: ha già l'odore della tasca. Gliela dà.
        sergente n| *Buono*. · · · *buono*.
        | Mentre lo dice non guarda il lupo. Guarda i cuccioli che dormono in fila, muove le labbra, e quando ha finito ricomincia.
        | Grigio conosce anche questo. È uno che una volta, contando, si è trovato con uno in meno.`, '| Cipolla e rimorso. La cotenna però era buona.', annusa));
      N('nives', 14, 17, 'right', dice('nives', `| Sapone. E addosso, uno sopra l'altro, gli odori di tutti quelli che ha svegliato e si sono svegliati.
        nives n| · · · · *zampa* · ·?
        | Nessuno prende una zampa a Grigio senza chiederlo. Lei la prende. Fra due dita c'è una scheggia di vetro, della neve cattiva. Fa male da nove giorni, e lui non l'ha detto a nessuno.
        | I denti sono già lì, intorno al polso. Non stringono. Lei non smette.
        nives n| · · · · *male*. · · · *male*. · · ·
        | La scheggia esce. Lei la guarda contro la lanterna, e per un momento cambia odore: come quando nel bosco si ferma il vento.
        nives n| ...*Buono*. *Vai*.
        | Grigio apre i denti. Sul polso sono rimasti quattro segni, leggeri. Lei tira giù la manica prima che li veda qualcuno.`, '| Sapone, e gente che si è svegliata. Adesso, un po\', anche lupo.', annusa));
      N('ione', 26.4, 14, 'left', dice('ione', `| Gli occhi dicono che lì c'è una femmina giovane, seduta. Il naso dice che non c'è nessuno.
        | Grigio ha sempre creduto al naso. Abbassa le orecchie e le gira intorno, largo.
        ione t| · · · · · *neve*.
        | Neve. Sì. È quell'odore: neve appena caduta, dove non ha ancora camminato niente.
        | L'ha già sentito, una volta. Era un inverno, lui era piccolo, e davanti a lui c'era solo bianco. Se n'era già andato. Poi si è voltato, ha aspettato, e sotto il bianco qualcosa ha respirato.
        | Quindi si sdraia. Non vicino. Appoggia il muso sulle zampe e aspetta.
        ione n| · · · · ·?
        | Con la neve appena caduta bisogna fare così. Non è vuota. È in ritardo.`, '| Niente. Però un niente che si è voltato a guardarlo.', annusa));
      N('aren', 21, 9.4, 'down', dice('aren', `| Sasso vecchio. Acqua in fondo al pozzo. Il muso è giovane e l'odore no: Runa gliel'ha detto, e lui ha riso.
        aren g| · · · · · *mangia* · ·?
        | Gli porge una rapa. Grigio la guarda con molta educazione.
        | La sciarpa sa di un'altra persona. È una femmina con le mani fredde: lo stesso sasso, lo stesso pozzo. Il maschio non lo sa, e continua ad aggiustarsi il nodo come faceva lei.
        aren n| · · *casa*.
        | Quella parola Grigio la conosce. Runa gliel'ha insegnata per ultima. Vuol dire: il posto dove ci si può sdraiare sulla schiena.
        | L'uomo dorme seduto.`, '| La rapa è ancora lì. Anche l\'uomo.', annusa));
      N('bimba', 17.4, 21.4, 'down', async C => {
        if ((S.flags.fatte || []).length < 3) return D(C, `| Un cucciolo senza pelo, che fa finta di dormire. Chi fa finta respira troppo bene. Grigio ripasserà.`);
        await D(C, `| Sale. Viene da qui. Il cucciolo ha smesso di fare finta.
          bimba t| · · · *casa*. · · · *fuoco*. · · · · *casa*.
          | Ha detto «casa» due volte, e in mezzo «fuoco». Grigio non ha bisogno del resto.
          | Una mano piccola gli arriva sull'orecchio sinistro.
          | Quello no. Il sinistro è suo. È quello che si tiene alzato di notte, tutte le notti, da quando ha trovato la cosa che respirava sotto la neve. Mostra un dente. Uno solo, per spiegarsi.
          bimba s| ...
          | La mano si sposta. Destro.
          | Destro va bene.
          bimba n| *Grigio*.
          | È la prima, oltre a Runa, che lo dice nel modo giusto: come un nome, e non come un colore.
          | Poi gli si addormenta addosso, tutta insieme, con la bocca aperta. Non pesa niente. Anche l'altra, all'inizio, non pesava niente. Le ha dormito sopra per un inverno intero, così non diventava neve.
          | Grigio aspetta che il respiro diventi storto, da sonno vero. Poi la sposta sulla coperta con il muso, e si alza.`);
        await C.fade(1, 800); C.remove('bimba'); C.place('lupoOc', 21, 28.6, 'down'); C.music('ninna'); await C.cam(21, 28.4, 0); await C.fade(0, 900);
        await D(C, `| Runa è ancora fuori dalla porta, nella neve, con le ginocchia contro il petto. Ha gli occhi di quando si va via.
          runa t| *Grigio*. · · · · *no*. · · · · ·.
          | Dentro c'è un cucciolo che dice «casa» e intende un posto bruciato. Fuori ce n'è un altro, più lungo, che non l'ha mai detto a nessuno. Grigio è uno solo.
          | Ci pensa. È il maggiore: tocca a lui.
          | Si sdraia di traverso sulla soglia. La testa fuori, sulle ginocchia di Runa. La coda dentro, al caldo. In mezzo passa uno spiffero terribile, e lui ci sta sopra.
          runa n| · · · · *buono* · ·?
          | Lui sbuffa. Vuol dire: sono rumorosi, uno conta male, una non c'è ancora del tutto, e non sanno fare la guardia.
          runa f| · · *branco*.
          | L'orecchio destro dorme. Il sinistro no.
          | La mattina dopo nevicava. Runa era ancora fuori, ma nel sonno aveva allungato un braccio sopra il lupo. La mano era dentro.`); return 'fine'; });
      N('runa', 21, 30.6, 'up', `| Runa sa di Runa. È l'unico odore che Grigio non ha mai dovuto imparare.\nruna n| *Vai*. · · *branco*.`, { nopet: 1 });
      N('latta', 10.6, 18.6, 'right', `| Olio, ferro, e dentro il ferro un ragazzino che dorme.\nlatta n| · · · · · · · · ·.\n| Neanche una parola conosciuta. Però ha abbassato la voce, per non svegliarlo, e Grigio abbassa la coda.`);
    } },
  { id: 'dama', cap: 3, chi: 'maschera', di: 'la donna in blu', t: 'Tre minuti', quando: 'Il ballo, fra il valzer e la mezzanotte', se: 'fine4', map: copia('specchiOc', 'specchi'), x: 14, y: 18.6, dir: 'up', env: 'specchi', music: 'valzer',
    inizio: C => D(C, `| Il ballo dei Cento Specchi. La donna in blu ha appena lasciato la mano di Aren. Gli ha detto di andare a ballare con un'altra persona.
      | Dovrebbe andarsene subito. Ha tre cose da sistemare prima di mezzanotte, e questa volta le conosce tutte e tre.
      maschera n| Lo specchio. Il tribuno. Il colletto.
      | Non guarda verso il centro della sala. Lo ripete come un ordine: non guardare verso il centro della sala.`), obj: 'Sistema tre cose prima di mezzanotte',
    gente: N => {
      N('aren', 13.4, 12.2, 'right', '| Non guardare verso il centro della sala.', { id: 'arenB', name: 'Aren' }); N('ione', 14.7, 12.2, 'left', `| È a due passi. Conta sottovoce: uno, due, tre.
        | Se le parlasse adesso, lei si volterebbe. Direbbe una cosa gentile a una sconosciuta. E la donna in blu non saprebbe che cosa farsene.`, { id: 'ioneB' });
      N('tribuno', 18.6, 14.8, 'left', dice('tribuno', `maschera n| Tribuno. Il vostro bicchiere.
        tribuno n| Che cos'ha?
        maschera n| È vicino al bordo.
        | Lui lo sposta, più per educazione che per altro. A mezzanotte ci sarebbe inciampata una ragazza che scappava. Una volta è successo. Aveva una sorella piccola.
        tribuno n| Ci conosciamo, signora?
        maschera n| Mi avete fatta arrestare due volte. In un altro momento.`, 'tribuno n| Il bicchiere sta benissimo dove sta, adesso.', passo3));
      N('brando', 9.8, 14.8, 'right', dice('colletto', `brando n| Signora, se mi invita a ballare la avverto che schiaccio.
        | Lei allunga le mani e gli allenta il colletto, un bottone solo. A mezzanotte dovrà gridare un nome molto forte. Con quel colletto non ci riusciva.
        brando s| ...Grazie. Come faceva a saperlo?
        maschera n| Si vedeva.
        | Brando la guarda bene. Per fortuna la gente, quando vede una maschera, guarda la maschera.`, 'brando f| Respiro! È un ballo bellissimo, se uno respira!', passo3));
      N('nives', 11, 16.8, 'up', `| La tenente Kosel guarda la donna in blu dalla testa ai piedi, e si ferma sulle mani. Le bugie si vedono da lì.\n| La donna in blu le mette dietro la schiena.`);
      N('dama', 19.6, 10.6, 'left', 'dama n| Bella maschera. Chi piange, sotto?\nmaschera n| Nessuno. È il caldo.');
    },
    arredi: st => { const p = st.props.filter(q => q.k === 'specchio').sort((a, b) => a.x - b.x)[1]; if (p) { p.o.id = 'specchioOc'; p.act = { l: 'Gira', run: dice('specchio', `| Il settimo specchio. Dentro c'è Aren con i capelli grigi, seduto su una scala. Ha in mano una maschera e la guarda come si guarda una scarpa della propria misura.
        maschera t| Tu no. Tu stasera non ti vede nessuno.
        | Gira la cornice di un palmo verso il muro. Lui, il vero, ha già visto abbastanza.`, '| La cornice guarda il muro. Va bene così.', passo3) }; } },
    zone: () => [{ x: 11, y: 19.4, w: 7, h: 5, if: () => (S.flags.fatte || []).length >= 3 && !F('posto'), run: async C => {
      set('posto'); C.place('maschera', 14, 20, 'up'); C.cam(14, 14.4, 1600); await D(C, `| Il suo posto è qui. Da qui, a mezzanotte, ci vorranno quattro passi per arrivare davanti a lui prima della scheggia. Li ha contati. Li ha già fatti.
        | Manca poco. Non ha più niente da sistemare. E allora guarda verso il centro della sala.
        @valzer arenB ioneB 14 12.6 ; wait 1800
        | Ballano malissimo. Lui conta con le labbra. Lei gli guarda la faccia e non i piedi, e ride così forte che una duchessa si volta.
        maschera c| ...
        | Da bambina glielo raccontavano la sera. «Il papà mi pestava i piedi.» «Non è vero.» «Il destro. Sempre il destro.» Lei credeva che esagerassero, come fanno i grandi con le storie.
        maschera t| Era vero.
        | Si era data un minuto. Ne passano tre. Nelle altre volte non si era mai fermata a guardare: c'era sempre una cosa da sistemare, e poi un'altra.
        @wait 900
        maschera f| Balli proprio come diceva lei.
        @sfx bell ; fermi arenB ioneB
        | Il primo dei dodici rintocchi. La donna in blu si asciuga il viso sotto la maschera, dove non si vede, e comincia a contare i passi.
        | Uno. Due. Tre. Quattro.
        | Più tardi, sulla terrazza, Nives le chiese se facesse male. Lei disse di no. Era vero anche quello.`); return 'fine'; } }] },

  { id: 'selene', cap: 3, chi: 'selene', di: 'Selene', t: 'La ventinovesima', quando: 'Casa Vohl, la notte delle lettere', se: 'selene=dentro&r:kasimir', map: copia('casavohlOc', 'casavohl'), x: 10.6, y: 9.4, dir: 'up', env: 'internoN', music: 'ninna',
    inizio: C => D(C, `| Casa Vohl, notte fonda. Sul tavolo ci sono ventinove lettere e un tè freddo.
      | L'Inquisitrice ha letto confessioni in dodici lingue. Riconosce una bugia da quanto è premuta la penna. Finora ha letto ventotto lettere di suo fratello, e l'unica sospettata è una gallina.
      selene n| Non è un codice. Non è una confessione. Non è una richiesta di denaro.
      selene c| Prima dell'ultima, i riscontri.`), obj: 'Cerca tre riscontri nella stanza',
    gente: (N, P) => {
      N('kasimir', 4.6, 8.4, 'right', dice('sedia', `| Kasimir si è seduto sulla sedia dura, quella che lei usa per gli interrogatori. L'ha scelta lui.
        selene n| La diciannovesima parla del tempo, del pane e di una gallina zoppa. A che scopo?
        kasimir n| Le lettere importanti le apri per dovere. Volevo mandartene qualcuna che potessi aprire per noia.
        selene n| Non ha senso.
        kasimir f| No.
        | Lei annota: «No.» Poi si accorge di averlo annotato.`, '| Fa finta di guardare la stufa. Da bambino faceva finta molto peggio.', riscontro), SED);
      N('aren', 13, 10.4, 'up', '| Quello che gli ha rubato il fratello. O che gli ha aperto una porta. Resta in piedi vicino all\'uscita, e non è per scappare: è per non disturbare.', { id: 'arenS', name: 'Aren' });
      if (P.compagni.includes('nives')) N('nives', 11.8, 4.8, 'down', '| La dottoressa sorveglia un piede. Quello del capitano.', { id: 'nivesS' });
      if (P.compagni.includes('dragan')) N('dragan', 13.4, 5, 'down', '| Il capitano con la benda apre la bocca. La dottoressa gli pesta un piede. Selene finge di non aver visto. È la prima volta. Ce ne sarà un\'altra.', { id: 'draganS' });
      if (P.compagni.includes('brando')) N('brando', 2.6, 10.6, 'up', '| Quello grosso tiene la tazzina come un mestolo, con due mani e molta paura. Era il servizio della mamma. Nessuno gliel\'ha detto, e lui ci sta attento lo stesso.', { id: 'brandoS' });
    },
    arredi: st => { const m = (k, id, q) => { const p = st.props.filter(k).sort((a, b) => a.x - b.x)[0]; if (p) { p.o.id = id; p.act = q; if (id === 'chiodoOc') st.swap(id, 'chiodoV'); } };
      m(q => q.k === 'quadro', 'chiodoOc', { l: 'Guarda', run: dice('chiodo', `| Fra due antenati c'è un rettangolo di parete più chiaro, e un chiodo. Il padre ha fatto togliere il ritratto. Del chiodo doveva occuparsi lei.
        selene n| Nel rapporto ho scritto: «Chiodo non rimovibile.»
        | Quel giorno lo aveva provato con due dita. Si muoveva benissimo.`, '| Il chiodo è ancora lì. Non rimovibile.', riscontro) });
      m(q => q.k === 'scrivania', 'cassettoOc', { l: 'Apri il cassetto', run: dice('madri', `| In fondo al cassetto ci sono otto fascicoli sottili. Terza Lancia, pattuglia del tenente Vohl. Otto dispersi.
        | Otto madri hanno scritto al suo ufficio, una volta alla settimana, per chiedere dove fossero i figli. Poi, a metà autunno, hanno smesso. Tutte.
        selene n| Una madre smette di chiedere per due motivi. Otto madri nella stessa settimana, per uno solo.
        | Lo aveva capito subito. Nel registro aveva scritto «Nessun fatto nuovo», che è la bugia più grande che abbia mai firmato.
        selene t| In ventotto lettere lui non li nomina mai. Crede di averli persi, o crede di doverli nascondere anche a me.`, '| Otto fascicoli. Nessun fatto nuovo.', riscontro) });
      m(q => q.k === 'tavolo', 'letteraOc', { l: 'Leggi', run: async C => {
        if ((S.flags.fatte || []).length < 3) return D(C, 'selene n| La ventinovesima per ultima. Prima i riscontri.');
        await C.fade(1, 600); C.place('selene', 10.6, 8.4, 'left'); C.env('interno'); C.cam(8.6, 7.6, 0); await C.fade(0, 900);
        await D(C, `| È quasi l'alba. Selene apre l'ultima.
          selene n| «Cara Selene. Oggi, sulla nave, non è successo niente. È stato molto bello.»
          selene n| «Se stai leggendo questa, te le ho portate io, e le hai lette tutte in ordine, perché sei fatta così. Spero che tu stia sbadigliando.»
          selene n| «Da piccoli, quando sbadigliavi tu, voleva dire che il temporale era passato. Io aspettavo quello, per dormire.»
          | Selene non ha sonno. Non ne ha da tre mesi, due settimane e un giorno.
          | Rilegge l'ultima riga. Le parole non stanno più ferme sul foglio, e la stanza è piena di testimoni.
          selene t| ...
          | Allora si porta il guanto bianco davanti alla bocca. E sbadiglia.
          | È uno sbadiglio perfetto. Copre metà della faccia, spiega gli occhi lucidi e dura il tempo giusto. In tutta la sua carriera nessuno le aveva mai mentito così bene.
          @face kasimir right
          | Suo fratello la guarda. Conosce i suoi sbadigli, tutti. Questo non l'aveva mai visto.
          | Non disse niente. Però si appoggiò allo schienale della sedia dura, per la prima volta in tutta la notte, e chiuse gli occhi.
          | Al chiodo, adesso, è appesa la quattordicesima, quella della gallina. Ogni tanto qualcuno chiede a Selene dove sia l'ultima.
          | Lei risponde che è agli atti. La tiene nel guanto.`); return 'fine'; } }); } },

  { id: 'jun', cap: 3, chi: 'jun', di: 'Jun', t: 'Una bella calligrafia', quando: 'La galleria nord, il giorno del ballo', se: 'fine4&jun', map: copia('galleriaOc', 'galleria'), x: 12.6, y: 13.4, dir: 'up', env: 'galleria', music: 'lama',
    inizio: C => D(C, `| Un uomo tiene in mano una scopa. Quindi stava spazzando.
      jun n| Buongiorno.
      | Non risponde nessuno. Per terra non c'è polvere. Si vede che qualcuno ha appena spazzato, e molto bene.
      | Dalla manica gli spunta un biglietto. «Spazza fino alla porta in fondo. Poi leggi qui dietro.»
      jun n| Che bella calligrafia.`), obj: 'Spazza fino alla porta in fondo',
    arredi: st => {
      const T = st.props.filter(q => q.k === 'telo').sort((a, b) => a.x - b.x), m = (p, id, l, run) => { if (p) { p.o.id = id; p.act = { l, run }; } };
      m(T[1], 'teloA', 'Guarda', dice('telo', `| Contro il muro c'è qualcosa di alto, coperto da un lenzuolo. L'uomo ne solleva un angolo.
        | Sotto c'è un vecchio con una scopa, che solleva l'angolo di un lenzuolo.
        jun s| Mi scusi. Non sapevo che fosse occupato.
        | Si inchina. Si inchina anche l'altro, nello stesso momento e alla stessa altezza. Una persona molto educata.
        | Rimette giù il lenzuolo piano, per non disturbarlo.`, `| Contro il muro c'è qualcosa di alto, coperto da un lenzuolo.\njun n| Chissà che cosa c'è sotto.\n| Solleva un angolo.\njun s| Mi scusi. Non sapevo che fosse occupato.`, dimentica));
      m(T[3], 'teloB', 'Spazza', dice('passo', `| Spazza qui, dove il pavimento è già pulito. Avanti e indietro. Avanti.
        | La scopa si alza da sola.
        | Un passo. Mezzo giro. Giù. Il manico si ferma a un dito dal muro, senza un rumore, esattamente dove voleva arrivare. Solo che lui non voleva arrivare da nessuna parte.
        jun s| Oh.
        | Si guarda le mani. Sono tranquille. Hanno l'aria di chi sa benissimo che cosa ha fatto.
        jun f| E voi due di chi siete?
        | Non rispondono. Sono state educate bene anche loro.`, `| Spazza qui, dove il pavimento è già pulito.\n| La scopa si alza da sola. Un passo. Mezzo giro. Giù.\njun s| Oh.`, dimentica));
      const s = st.addProp('sgabello', 28.6, 16.6, { id: 'risoOc' }); s.act = { l: 'Guarda', run: dice('riso', `| Su uno sgabello c'è una scodella di riso. È ancora tiepida. L'uomo si siede sul marmo, con la schiena dritta, e mangia.
        | Arrivato a metà si ferma. Non perché sia sazio. Copre la scodella con il fazzoletto e rincalza gli angoli, perché non prenda freddo.
        jun n| Questa è per...
        | Aspetta che arrivi il resto della frase. È paziente. Guarda la porta, come si guarda una porta quando qualcuno è in ritardo.
        | Il resto non arriva.
        jun n| Be'. Quando viene, è lì.`, `| Su uno sgabello c'è una scodella coperta con un fazzoletto. Gli angoli sono rincalzati.\njun f| Qualcuno la sta tenendo in caldo. Che gentile.\n| Non la tocca.`, dimentica) };
    },
    gente: N => {
      N('campanaro', 36, 8, 'down', async C => {
        if ((S.flags.fatte || []).length < 3 || !F('lista')) return D(C, `| In fondo c'è un uomo con una maschera bianca. Sta facendo dei segni sul bordo di una cornice, e conta sottovoce. Non bisogna interrompere uno che conta.\njun n| Tornerò quando avrò finito.`);
        await D(C, `jun n| Buongiorno. Ho finito, credo.
          campanaro c| Buonasera, maestro. Ha finito, sì. Ha finito anche ieri.
          jun n| Ci conosciamo?
          campanaro c| Un poco.
          | L'uomo incide un'altra tacca sulla cornice. La mette in fila con le altre, a gruppi di nove. Dentro la cornice non c'è niente: nemmeno loro due.
          jun n| Quello specchio non funziona.
          campanaro c| Quello è per quando avrò finito.
          | Lo dice come lui dice che la scodella è per qualcuno. Jun pensa che siano nello stesso guaio, e gli viene voglia di offrirgli mezzo riso.
          jun n| Io sono venuto per una campana, mi pare. Dovevo rispondere. Ho risposto?
          campanaro c| Sì.
          jun n| E che cosa ho detto?
          | La lima si ferma.
          campanaro c| Ha detto: «Prima devo finire di insegnarle una cosa.» Le ho risposto che non c'era tempo.
          | Una pausa lunga. Dietro la maschera qualcuno respira.
          campanaro c| Di tempo ne avevo moltissimo. Non so perché l'ho detto.
          jun n| Capita.
          campanaro c| Stasera si balla. Verrà gente. Di qui non deve passare nessuno.
          jun n| È importante?
          campanaro c| Sì.
          jun n| Allora lo tenga a mente lei. Io intanto sto davanti alla porta.`);
        C.sfx('bell'); await C.fade(1, 1200); C.remove('campanaro'); C.place('jun', 36, 8.4, 'down'); C.music('ninna'); await C.cam(35.6, 8.6, 0); await C.fade(0, 1200);
        await D(C, `| È sera. Da lontano arriva un valzer. Un uomo tiene in mano una scopa: quindi stava spazzando.
          | Suonano le undici. In fondo alla galleria c'è qualcuno.
          | Una spada appoggiata al muro. Un biglietto nella manica. Dei passi.
          | Sono in diversi. Uno pesa. Uno strascica. Uno si ferma a ogni telo. E in mezzo ce n'è uno che quasi non si sente: tallone sollevato, peso avanti, il marmo appena sfiorato.
          jun s| Oh.
          | Non sa di chi sia. Però sa che ci sono voluti anni. Che all'inizio quel tallone sbatteva come una porta. Che qualcuno, ogni mattina, ha detto la stessa frase, e ogni mattina un'altra persona ha avuto la pazienza di riprovarci.
          jun f| Che bel passo.
          | Si tocca la manica, dov'è il biglietto. Poi posa la scopa e si mette davanti alla porta. Non si ricorda perché. Era importante.
          jun c| Chiunque gliel'abbia insegnato, dev'essere molto fiero.`); return 'fine'; });
    } },
  { id: 'corvo', cap: 4, chi: 'corvoS', di: 'Corvo', t: 'La faccia che si dimentica', quando: 'Alla Rocca, la mattina della piuma nera', se: 'vertice', map: copia('rocca2Oc', 'rocca'), x: 21, y: 29, dir: 'up', env: 'rocca', music: 'rocca',
    inizio: C => D(C, `| La mattina in cui sul tavolo della Rocca comparve una piuma nera, tutti pensarono a un passaggio segreto, a una fune, a un lupo corrotto.
      | Corvo è entrato dalla porta. Senza maschera. Con una cassetta di rape.
      corvoS n| Con la maschera mi ricordano tutti. Senza, nessuno. È l'unica cosa che ho ereditato.`), obj: 'Fatti vedere da tre persone, e lascia il biglietto',
    gente: N => {
      const holt = [`sergente n| Alt. Nome?\ncorvoS n| Berto.\nsergente n| Passa, Berto.`, `sergente n| Alt. Nome?\ncorvoS n| Berto. Un minuto fa.\nsergente n| Un minuto fa di qui non è passato nessuno. Passa, Berto.`, `sergente n| Alt. Tu sei nuovo.\ncorvoS n| Nuovissimo.\nsergente f| Benvenuto. Alla Rocca non dimentichiamo una faccia.`];
      N('sergente', 21, 25.4, 'down', async C => { const n = S.flags.holt || 0; await D(C, holt[Math.min(n, 2)]); set('holt', n + 1); await (n ? 0 : zuppa(C, fatto('holt'))); });
      const brodo = [`fosco n| Signore, lei non ha mangiato. Si sieda.\n| Gli mette davanti una scodella. La zuppa è quella del rapporto duecentosei. Corvo ne ha scritte undici pagine senza averla mai assaggiata.\ncorvoS s| ...\ncorvoS n| Undici pagine erano poche.`, `fosco n| Signore, lei non ha mangiato. Si sieda.\ncorvoS n| Ho mangiato. Qui. La scodella è questa.\nfosco n| Allora qualcuno ha mangiato al suo posto. È inaccettabile. Si sieda.`, `fosco n| Signore, lei non ha mangiato.\n| Terza scodella. Corvo si siede. In undici battaglie nessuno gli aveva mai riempito il piatto tre volte di seguito.`];
      N('fosco', 27, 19.4, 'left', async C => { const n = S.flags.brodo || 0; await D(C, brodo[Math.min(n, 2)]); set('brodo', n + 1); await (n ? 0 : zuppa(C, fatto('fosco'))); });
      N('brando', 29, 21, 'left', dice('brando', `brando n| Ehi. Tu. Ci siamo già visti?
        corvoS n| Mai.
        brando n| Strano. Hai una faccia... una faccia...
        | Ci prova con impegno. La faccia gli scivola via da davanti agli occhi, come il sapone.
        brando n| Va be'. Se vedi uno con il becco, chiamami. Quello mi deve una zuppa.
        corvoS f| Se lo vedo glielo dico.`, 'brando n| Ehi. Tu. Ci siamo già visti?', zuppa));
      N('bimba', 16.4, 20, 'right', dice('lina', `| Una bambina disegna quadratini sul muro. Lo guarda. Lo guarda di nuovo, più in basso.
        bimba n| Tu sei quello della trave.
        corvoS s| ...Come, scusa?
        bimba n| La faccia non me la ricordo. Però le scarpe sì. Le pulisci prima di scendere.
        | Corvo si guarda le scarpe. In undici anni di mestiere non ci aveva mai pensato.
        bimba n| Non lo dico. Però la prossima volta porta un osso anche a me. Finto, ma grande.`, 'bimba n| Ciao, scarpe.', zuppa));
      N('ottavia', 14.6, 15.6, 'right', `ottavia n| Lei è addetto alle rape? Bene. Secondo lei, chi avvisa sempre un'ora prima il nemico sbagliato?\ncorvoS n| Uno molto distratto.\nottavia n| È quello che pensano tutti. Per questo non mi convince.`);
    },
    arredi: st => { const p = st.prop('stele'); if (p) p.act = { l: 'Lascia il biglietto', run: async C => {
      if ((S.flags.fatte || []).length < 3) return D(C, `corvoS n| Non ancora. Se nessuno mi ha visto entrare, dopo cercheranno un passaggio segreto. Se mi hanno visto in tre, non cercheranno niente.`);
      C.music('ninna'); await D(C, `| Un tavolo, sotto la stele. Una piuma nera. Un biglietto: «Sarn e Livia si incontrano domani alla Vetraia. Hanno la mappa. Tutti e due. Portate la dottoressa. C.»
        | Corvo si ferma con la penna in aria. C'è posto per un'altra lettera, dopo la C. Non la scrive.`); await C.fade(1, 500); C.place('corvoS', 25.4, 13.6, 'left'); C.spawn('aren', 21, 13.8, 'up', { id: 'arenL' }); C.spawn('nives', 19.6, 14.2, 'up', { id: 'nivesL' }); C.W.ents.filter(e => e.id === 'brando').forEach(() => C.place('brando', 22.6, 14.4, 'left')); await C.cam(22, 13.6, 0); await C.fade(0, 600);
      await D(C, `| Trovano il biglietto dopo un quarto d'ora. Si mettono intorno al tavolo a guardarlo. Corvo sta con loro, in mezzo agli altri, con la sua cassetta di rape.
        aren n| «Portate la dottoressa. C.»
        brando g| E chi gliel'ha data, la mappa?
        | Cercano sulle travi. Cercano dietro la cascata. Qualcuno gli chiede di spostarsi un momento, per favore, che devono cercare anche lì.
        corvoS n| Prego.
        | Si dicono i nomi di chi manca, di chi è andato via, di chi tornerà. Li dicono tutti. Lui resta a sentirli fino in fondo, anche se il suo lavoro era finito da un pezzo.
        | Uscendo, il sergente gli chiede il nome.
        corvoS t| ...Tobia.
        sergente n| Passa, Tobia.
        | Un minuto dopo se l'era già dimenticato. Però l'aveva scritto sul registro. È ancora lì, fra una cassa di rape e una di candele. Nessuno ha mai capito chi fosse.`, { sergente: {} }); return 'fine'; } }; } },

  { id: 'goran', cap: 4, chi: 'goran', di: 'Goran', t: 'Dopo', quando: 'Alla Rocca, la notte del racconto', se: 'lumi&r:goran', map: copia('rocca3Oc', 'rocca'), x: 21, y: 22.4, dir: 'up', env: 'roccaN', music: 'memoria',
    inizio: C => D(C, `| Per raccontare quello che c'era sotto il vetro ci è voluta una notte intera. A metà, Goran si è alzato. Hanno pensato tutti che andasse a dormire.
      | Novantanove martelli in fila. Novantanove volte la stessa giunta, fatta a novembre. La sua.
      goran c| Erano buone.
      | È questo che non lo lascia dormire.`), obj: 'Controlla tre dei tuoi lavori, in giro per la Rocca',
    gente: (N, P) => {
      N('sergente', 21, 25.6, 'up', dice('porta', `| Il sergente è di guardia alla porta sud. Quella storta. Goran ci passa il pollice, dal cardine in giù.
        sergente n| Ci passa uno spiffero grosso come un cavallo.
        goran n| Lo so.
        sergente n| Non mi lamento, eh. Uno spiffero tiene svegli.
        | Ce n'erano, di porte, sotto il vetro. Goran le ha guardate tutte. Erano dritte.
        goran n| Sergente. Le porte dritte. Le hanno buttate giù lo stesso.
        | Holt si schiarisce la voce. Una volta sola: non sa che dire.
        sergente n| Allora questa tienila storta. Magari non sanno da che parte spingere.`, 'sergente n| Lo spiffero sta bene. Ti saluta.', giunta));
      N('bimba', 25.6, 19.4, 'down', dice('lanterna', `| Lina si è addormentata seduta, intorno alla sua lanterna quadrata. Il manico l'ha saldato lui, in autunno. Lei lo voleva «che non si stacca neanche se corro».
        | Lui prova il manico con un dito. Non si stacca.
        | La luce si piega un poco verso la sua mano. Goran la tira indietro.
        goran s| ...
        | Poi si toglie il grembiule di cuoio e lo mette sulle spalle della bambina. Sa di fumo. Lei, nel sonno, fa una smorfia e se lo tira fino al naso.`, '| Dal grembiule spunta un ciuffo di capelli. Respira.', giunta), SED);
      if (P.compagni.includes('brando')) N('brando', 15.4, 21.6, 'right', dice('brando', `| Brando è seduto per terra. Il martello ce l'ha di traverso sulle ginocchia, come si tiene un gatto malato.
        brando n| Le hai contate anche tu?
        goran n| Le ho guardate.
        brando n| E com'erano?
        goran n| Buone.
        brando t| Il martello di uno che lavora bene e uno che picchia forte. Novantanove volte. E non è bastato.
        | Goran si siede. Non sta vicino e non sta lontano. Per un pezzo stanno lì a non bastare, in due.
        brando n| Hai mangiato?
        | Il fabbro si alza. Un po' troppo in fretta.
        goran n| Dopo.`, 'brando n| C\'è della zuppa. Quando è «dopo», dimmelo.', giunta), SED);
      if (P.compagni.includes('latta')) N('latta', 28.4, 16.4, 'left', dice('piastra', `latta n| LEI CONTROLLA LE SALDATURE. HO LA TERZA PIASTRA A DISPOSIZIONE.
        | Goran appoggia la mano sulla piastra. Sotto, qualcosa batte. Piano, regolare. Lui sta attento a non premere.
        latta n| ESITO?
        goran n| Onesta.
        latta n| LO HA GIÀ DETTO L'ALTRA VOLTA.
        goran n| È ancora vero.
        latta t| DOMANDA. SOTTO LA PIASTRA C'È UNA PIETRA. LEI SALDA CON UNA PIETRA. CHI HA RIPARATO CHI?
        | Goran ci pensa. Un fabbro, quando non sa rispondere, stringe una vite. Quella era già stretta.`, 'latta n| BATTITO REGOLARE. IL MIO. IL SUO È UN PO\' INDIETRO.', giunta));
      if (P.compagni.includes('fosco')) N('fosco', 27.4, 21.4, 'left', `| Fosco è in piedi davanti alla stufa, con la giacca abbottonata.\nfosco t| Buonasera, signor Goran. Stavo cercando di ricordare se le ho mai detto grazie. In ventidue anni.\ngoran n| A me?\nfosco n| Alla stufa.`);
    },
    arredi: st => { st.addProp('fornace', 9.6, 15.6, { id: 'fornaceOc' }); st.addProp('incudine', 12, 17, { id: 'incudineOc' }); const p = st.prop('incudineOc'); if (p) p.act = { l: 'Batti', run: async C => {
      if ((S.flags.fatte || []).length < 3) return D(C, `| Sull'incudine c'è il cardine della porta sud. La mano va al martello da sola.\ngoran n| No. Prima guardo.`);
      C.music(null); await C.fade(1, 600); C.place('goran', 12, 18.4, 'up'); await C.cam(11, 17, 0); await C.fade(0, 900);
      await D(C, `| Nella fornace c'è una pietra grande come un pugno. Scalda da quando lui aveva le mani lisce. Goran mette il cardine sul ferro e alza il martello.
        @sfx hit
        | Un colpo.
        @sfx hit
        | Due. Tre. Il ritmo lo conoscono tutti, alla Rocca. Quando si sente quello, vuol dire che Goran c'è.
        | Mio fratello diceva: tu parli col martello.
        @sfx hit
        | Quattro.
        | Si ferma con il braccio in alto.
        @sfx vetro
        | Il quinto colpo arriva lo stesso.
        goran s| ...
        | Piccolo, di vetro. Da dentro la fornace. A tempo.`);
      C.music('ninna'); await D(C, `| Goran prova. Due colpi, e basta. Dalla brace ne arriva un terzo.
        | Prova storto, come non batterebbe mai nessuno. La pietra aspetta un momento. Poi gli fa vedere come si fa.
        goran s| Sei del mestiere.
        | Ventidue anni. Credeva di avere un buon orecchio.
        | Adesso dovrebbe dire qualcosa di grosso. Scusa, per esempio. La cerca, la trova, ed è troppo pesante per tirarla su da solo. Allora ne prende una che conosce. Quella che facevano sempre a lui.
        goran t| ...Hai mangiato?
        | La fornace tace. Passa tanto tempo che il ferro diventa scuro.
        voce n| ...dopo...
        | Il fabbro si siede per terra, davanti alla bocca del fuoco. Si mette una mano sugli occhi. Le spalle gli vanno su e giù, senza rumore, a tempo.
        goran c| Sì. Dicevo sempre così anch'io.
        | Il cardine è rimasto a metà. La porta sud, quella notte, resta storta.
        | Prima dell'alba lo vedono attraversare la Rocca con due scodelle. Una la vuota in piedi, davanti alla fornace. L'altra la lascia lì vicino, dove arriva il caldo.
        | «Per chi è?» gli chiede Brando.
        goran n| Per un collega.
        | Poi torna in mezzo agli altri, ad aspettare che qualcuno decida. Non dirà che cosa ha sentito. Dirà solo delle porte. Ma spera che, almeno, glielo chiedano guardandolo.`, { voce: { name: 'Dalla fornace' } }); return 'fine'; } }; } },

  { id: 'vera', cap: 4, chi: 'vera', di: 'Vera', t: 'Definisca «qualcuno»', quando: 'Osservatorio di Monte Lume, la notte dopo quella voce', se: 'vera', map: copia('studioOc', 'studio'), x: 12, y: 9.4, dir: 'up', env: 'studio', music: 'lume',
    inizio: C => D(C, `| La Commissione è tornata alle sei con un modulo. Ha portato via la legna. In cambio ha lasciato la ricevuta della legna.
      vera n| Ventitreesima ora. Temperatura interna: tre gradi. Dita sensibili: sette su dieci. Ricerca in corso.
      | La trascrizione di ieri notte è sulla scrivania. È corta. «C'è qualcuno?»
      vera n| Domanda mal posta. Prima si definisca «qualcuno».
      vera c| Poi. Prima si definisca «stufa».`), obj: 'Trova qualcosa da bruciare',
    arredi: st => {
      const cas = st.props.filter(q => q.k === 'cassetti').sort((a, b) => a.y - b.y || a.x - b.x), una = k => st.props.find(q => q.k === k), m = (p, id, l, run) => { if (p) { p.o.id = id; p.act = { l, run }; } };
      m(una('stufa'), 'stufaOc', 'Apri', dice('stufa', `| Nella stufa ci sono le scarpe. Nella scarpa sinistra c'è il tè. È il suo posto: la stufa è asciutta, e le scarpe tengono la forma.
        | Non c'è altro. Il ripiano in alto l'ha bruciato lunedì. Anche lunedì, a rigore, l'ha bruciato: non ricorda che cosa sia successo.
        vera n| Combustibile residuo: scarpe, due. Tè, uno.
        | Ci pensa seriamente.
        vera n| No. Il tè no.`, 'vera n| Scarpe. Tè. Nessuno dei due, per ora.', cerca));
      m(cas[4], 'dodiciOc', 'Apri il numero dodici', dice('dodici', `| Cassetto dodici. Vuoto. È vuoto da ventidue anni, e lei non ci ha mai rimesso niente. Per errore, si dice.
        | Quell'inverno aveva la febbre e quattro coperte. La dodici era grande come una noce, tiepida. Se la teneva sotto il collo. Le leggeva gli appunti ad alta voce, e le chiedeva scusa per la grafia.
        vera n| A febbraio è finita la legna.
        | Non aggiunge altro. Sull'etichetta, sotto il numero, c'è una parola piccola a matita: «grazie».
        vera n| Annotazione priva di valore scientifico.
        | Non la cancella. Sono ventidue anni che non la cancella.`, '| Il cassetto dodici è vuoto. La matita tiene ancora.', cerca));
      m(cas[1], 'canteOc', 'Apri il numero duemilasei', dice('cante', `| Cassetto duemilasei. Vuoto da ottobre.
        | Nel registro c'è scritto: «Vibrazione armonica regolare. Tre note in salita, due in discesa. Gradevole. Disturba il sonno.» E sotto: «Consumata per riscaldamento. Resa: buona.»
        | Vera legge la riga. La canticchia, per controllare la trascrizione. Tre note che salgono. Due che scendono.
        vera s| ...
        vera n| Una vibrazione non ha bisogno di ricominciare da capo, quando sbaglia.
        vera t| Lei ricominciava.`, 'vera t| Tre in salita. Due in discesa. Poi da capo.', cerca));
      m(una('grammofono'), 'trombaOc', 'Accosta una pietra', async C => {
        if (!F('presa')) return D(C, `| La tromba di ottone, montata su un cassetto. Senza una pietra accanto è solo una tromba. Fa un freddo da uscire il fumo dalla bocca, e il fumo entra nella tromba.`);
        await D(C, `| Posa la pietra davanti alla tromba. Ne ha presa una qualsiasi. Lo ha fatto apposta: numero tremilaquarantotto, peso un'oncia, nessuna particolarità.
          vera n| Buonasera. Le espongo la situazione. Qui ci sono tre gradi. Lei, consumata, ne darebbe undici per circa sette ore.
          | Gira la manovella. Un fruscio, come una stanza grande.
          vera n| Il che per me sarebbe un vantaggio. Per lei non saprei. Non gliel'ho mai chiesto. In trentuno anni non mi è mai venuto in mente che fosse una domanda.
          vera n| Quindi la faccio adesso. Posso?
          | Fruscio. La lancetta non si muove.
          vera n| Prego, con comodo.`);
        await C.fade(1, 900); C.music('ninna'); await C.fade(0, 1200);
        await D(C, `| Due ore. La manovella va girata ogni quattro minuti. Non arriva niente: né sì, né no.
          | Vera batte i denti e prende appunti sul battere dei denti.
          vera n| Chi non risponde non ha detto di sì.
          | Lo guarda scritto. È una frase semplice. L'avrebbe capita chiunque, e molto prima.
          | Allora rimette la pietra nel cassetto. Il fondo è di legno nudo. Ci passa un dito. È gelato.
          vera s| ...Hanno freddo?
          vera n| Ipotesi non verificabile.
          | Prende le forbici. Taglia la coperta. Poi la tenda buona. Poi la vestaglia, quella con i gigli. Quadrati di quattro dita, imbottiti con quello che c'è. Uno per cassetto.
          | Alle cinque del mattino ne ha fatti trecentododici. Ne mancano tremilaseicentonovanta. Le dita sensibili sono quattro. Sta benissimo.
          | Resta il registro da aggiornare. Lo apre, scrive la data, e la mano va avanti da sola, come tutte le notti da trentuno anni: «Domanda aperta: che cosa».
          | No.
          | Si toglie gli occhiali. Li pulisce. Se li rimette.
          | La mano ha scritto «chi».`);
        C.sfx('knock'); await D(C, `commissario a| Dottoressa Lumen! Apra! Siamo autorizzati a sfondare in due lingue!
          | Vera guarda l'armadio. Guarda i due telescopi. Guarda il materasso, l'unica cosa morbida che le resta.
          vera a| Un momento! Qui c'è...
          | Si volta. Quattromila cassetti. In trecentododici, stanotte, qualcuno sta un po' meno scomodo.
          vera d| Qui c'è gente che dorme!`); return 'fine'; });
      m(una('scrivania'), 'scrivOc', 'Prendi una pietra', async C => {
        if ((S.flags.fatte || []).length < 3) return D(C, `| Sulla scrivania ci sono le pietre da catalogare. Basterebbe allungare una mano. Prima, però, il protocollo: esaurire le altre fonti di calore.`);
        if (F('presa')) return D(C, `vera n| Una è sufficiente. È sempre stata sufficiente. È questo il problema.`);
        set('presa'); await D(C, `| Le altre fonti sono esaurite. Restano le pietre. Ne prende una. Le mani sanno già come si fa: due dita, il pollice sopra, e si stringe finché non si scalda.
          | Le dita non stringono.
          vera n| Curioso. Riprovo.
          | Non stringono.
          vera n| ...Va bene. Allora prima si chiede.`); C.obj('Accosta la pietra alla tromba'); });
    },
    gente: () => {} },
  { id: 'nives', cap: 5, chi: 'nives', di: 'Nives', t: 'Quella che faceva finta', quando: 'L\'ultima notte, prima della torre', se: 'vigilia', map: copia('ponteBOc', 'ponteB'), x: 34.6, y: 16.6, dir: 'down', env: 'biancaS', music: 'ninna',
    inizio: C => D(C, `| L'ultima notte prima della torre. Dormono tutti, o fanno finta.
      | Nives fa finta. Quando Aren si alza e va verso il ponte, lei tiene gli occhi chiusi e conta fino a cento. Poi si alza anche lei.
      nives n| Giro di visite.`), obj: 'Senti il polso a cinque compagni che dormono',
    gente: (N, P) => { for (const k of P.compagni) if (SONNO[k] && POLSI[k]) N(k, ...SONNO[k], dice(k, POLSI[k], '| Dorme. O fa finta. Va bene uguale.', polso), SED); N('ione', 26.8, 18.6, 'left', '| Meglio di no.', { solid: 0 }); N('aren', 25.4, 18.7, 'right', '| Meglio di no.', { id: 'arenV', name: 'Aren', solid: 0 }); },
    arredi: st => st.addProp('lanterna', 26.2, 20.4),
    zone: (P) => [{ x: 28, y: 16, w: 1.4, h: 5, if: () => !F('sentito'), run: async C => {
      if ((S.flags.fatte || []).length < Math.min(5, P.compagni.filter(k => SONNO[k]).length)) { await D(C, `nives n| Prima il giro. Se vado adesso, ci vado per ascoltare. Dopo, passo di lì per caso.`); C.place('nives', 31, 17.4, 'right'); return; }
      set('sentito'); C.place('nives', 29.4, 18.4, 'left'); C.cam(27.6, 17.4, 1200); await D(C, `| Si ferma dietro il primo lampione. Non voleva ascoltare. Ha le bende in mano: se qualcuno chiede, stava cercando un posto asciutto.
        ione t| Se la macchina riparte, io ci torno dentro. Se la macchina si ferma, mi fermo anch'io.
        | Nives non si muove. Una benda le si srotola dalla mano e arriva fino in acqua.
        ione t| Le ho provate tutte e due. Non c'è una terza.
        nives c| ...
        | Conosce quel tono. È il tono di chi chiede quanto manca e lo sa già. Lei di solito, a quel punto, avvicina una sedia.
        | Qui la sedia l'ha già presa Aren.
        @walk nives 32.4 17 60 ; face nives right
        | Torna indietro senza fare rumore. Si siede. Apre il foglio dei nomi, quello che non apre mai, e lo gira dall'altra parte. Dietro è bianco.
        | Scrive un nome solo. Quattro lettere. Poi ci scrive sopra un titolo, perché non finisca nella lista sbagliata: «Da riportare a casa.»
        nives d| La terza la trovo io. Fosse l'ultima cosa che cucio.
        | Quando Aren tornò, lei aveva gli occhi chiusi e la coperta di lui era già stesa. Lui le disse piano: «Dormi?» Lei non rispose.
        | Il giorno dopo, sulla torre, non fu sorpresa. Se ne accorse una persona sola, e le strinse la mano senza dire niente. Aveva sentito la benda cadere nell'acqua.`); return 'fine'; } }] },
  { id: 'holt', cap: 5, chi: 'sergente', di: 'Holt', t: 'L\'ultima pagina', quando: 'Alla Rocca, la notte in cui gli altri erano alla torre', se: 'vigilia', map: copia('rocca4Oc', 'rocca'), x: 21, y: 24, dir: 'up', env: 'roccaN', music: 'memoria',
    inizio: C => D(C, `| Appello delle ore ventidue. Il terzo della sera. Gli altri due non li ricorda, ma sul registro ci sono.
      sergente n| Quarantanove presenti.
      | Ieri aveva scritto cinquantadue. Non manca nessuno. È questo che gli toglie il sonno: non manca mai nessuno.
      sergente d| Allora si va di persona. Uno per uno. E si scrive con la mano pesante.`), obj: 'Fai l\'appello: tre persone, di persona',
    gente: (N, P) => {
      N('fabbro', 13, 17.6, 'right', dice('mina', `sergente n| Nome.
        fabbro n| Mina, fabbra. È scritto lì.
        sergente n| Qui c'è scritto «Mina, figlia di». E poi bianco.
        | Lei guarda la riga. Si asciuga le mani, anche se sono asciutte.
        fabbro t| È uno che parla poco. Ha le spalle così. Quando gli dico che è pronto, dice «dopo».
        sergente n| Il nome?
        fabbro t| ...
        fabbro d| Scriva «dopo».
        | Il sergente scrive: «Mina, figlia di Dopo». Calca tanto che si legge anche sulla pagina sotto.`, 'fabbro n| Mina. Figlia di Dopo. Presente.', presente));
      N('oste', 27.6, 20.6, 'left', dice('oste', `| L'oste ha apparecchiato una tavola lunga. Cinquanta scodelle, e nessuno che le abbia chieste.
        sergente n| Siamo quarantanove.
        oste n| Lo so. Ma la mano ne ha messe cinquanta. Di solito non sbaglia, la mano.
        | Davanti all'ultima scodella c'è una sedia un po' scostata, come quando uno si è alzato a prendere il sale.
        | Il sergente resta in piedi davanti alla sedia. Poi apre il registro, e fa una cosa che in trent'anni di servizio non ha mai fatto.
        sergente n| Scrivo: «Uno. Non so chi. Presente.»
        oste f| Gliela tengo in caldo.`, 'oste n| La cinquantesima è ancora calda. Ogni tanto la giro.', presente));
      N('bimba', 17.2, 21, 'left', dice('lina', `| La bambina col gesso disegna quadratini sul muro. Quando arriva in fondo, il primo non c'è più, e lei ricomincia.
        sergente n| Nome.
        bimba n| Lina! Mi chiamo Lina. L'ho detto duemila volte.
        sergente n| Duemila e una. Bene.
        bimba n| E tu?
        sergente s| Io?
        bimba n| A te non lo chiede nessuno.
        | È vero. Il registro comincia dalla riga due. Nessuno se n'era mai accorto, lui compreso.
        sergente n| Holt.
        | Lei gli prende il polso e glielo scrive sulla manica, con il gesso. Le lettere vengono storte. La T sembra una spada.
        bimba f| Così se te lo dimentichi, ti leggi.`, 'bimba n| Lina! E tu ti chiami manica.', presente));
      N('bimbo', 9.4, 20.6, 'left', `bimbo n| Sergente, quello nella cascata dice che si chiama come me.\nsergente n| E tu digli che qui di Pico ce n'è uno, ed è già scritto.\nbimbo f| Gliel'ho detto! Ha detto: «Beato te.»`);
      if (!P.compagni.includes('ilaria')) N('ilaria', 32, 18.6, 'left', `| La Capitana fa il giro di chi dorme e fa dire a tutti il nome, sottovoce, nel sonno.\nilaria n| Il prossimo appello, sergente?\nsergente n| Fra un'ora, Capitana.\nilaria n| Fra mezza.`, { id: 'ilariaS' });
    },
    arredi: st => { const p = st.prop('stele'); if (p) p.act = { l: 'Finisci l\'appello', run: async C => {
      if ((S.flags.fatte || []).length < 3) return D(C, `sergente n| Prima quelli dentro. Quelli fuori si chiamano per ultimi. Hanno più strada da fare per rispondere.`);
      C.music('ninna'); await C.fade(1, 600); C.place('sergente', 21, 9, 'up'); await C.cam(21, 8.6, 0); await C.fade(0, 900);
      await D(C, `| L'ultima pagina è quella di chi è partito. L'ha intestata lui: «Fuori, in servizio». La grafia è la sua. Sotto, venti righe.
        | Sono bianche. Tutte e venti.
        sergente n| ...
        | Ci passa sopra il pollice. La carta è ancora un po' premuta, dove c'erano le lettere. Un nome lungo. Uno corto. Uno che finiva con uno svolazzo.
        sergente t| Aspetto qualcuno. Questo lo so. È chi, che...
        | Si toglie l'elmo per grattarsi la testa. Dall'elmo cade un biglietto, piegato con gli angoli esatti. È scritto a stampatello, come scrive una macchina.
        | «VENTI. TORNANO. NON SERVE CHE LEI SI RICORDI CHI. BASTA CHE LASCI APERTO.»
        sergente s| Oh, accidenti a me.
        | Rilegge due volte. Poi riprende la penna. Quella pagina non si può riempire con i nomi. Allora la riempie con quello che c'è.
        sergente n| «Uno mangia per tre e lava per nessuno.» Presente.
        sergente n| «Una mi ha ricucito un dito e mi ha sgridato tutto il tempo.» Presente.
        sergente n| «Uno chiede scusa alle porte.» O era una. Presente.
        | Va avanti così, una riga alla volta. Non sa di chi parla. Però ride, ogni tanto, e questo vorrà dire qualcosa.
        | All'ultima riga si ferma. Qui la carta è premuta più che altrove. Quel nome doveva averlo scritto molte volte.
        sergente c| Questo lo chiamavo in un altro modo. Non per nome.
        sergente t| ...Figliolo.
        | Lo scrive. L'inchiostro luccica, ci pensa su. E si asciuga.`);
      await C.fade(1, 700); C.place('sergente', 21, 26, 'down'); await C.cam(21, 24.6, 0); await C.fade(0, 900);
      await D(C, `| Alla porta sud c'è uno spiffero. Qualcuno, una volta, voleva ripararla. Il sergente la spalanca, ci mette davanti una sedia e si siede a guardare fuori, nel bianco.
        | Fra mezz'ora c'è l'appello. Dei quarantanove, qualcuno non saprà più rispondere, e lui lo scriverà lo stesso.
        | Sulla manica ha scritto il suo nome. In mano ha una lanterna.
        sergente n| Fuori, in servizio: venti.
        | Lo dice forte, verso la torre, con la voce che usava in cortile.
        sergente n| Presenti.`); return 'fine'; } }; } },
  { id: 'ione', cap: 5, chi: 'ione', di: 'Ione', t: 'Apparecchiato per tre', quando: 'L\'ultima notte, quando tutti facevano finta di dormire', se: 'vigilia', map: copia('casaPOc', 'casaP'), x: 8.4, y: 10.6, dir: 'up', env: 'casaM', music: 'ninna',
    inizio: (C, P) => D(C, `| Ione ha detto buonanotte a tutti, uno per uno. Poi è andata dalla parte sbagliata.
      | La casa vicino al mulino ha la porta accostata. Tre gradini.
      @sfx scricchiolio
      | Il terzo scricchiola.
      ione f| Anche per me.
      | ${P.ione === 0 ? 'Aren ha detto: «Allora la inventiamo.» Lei gli ha creduto. È andata a vedere che cosa avrebbe voluto dire crederci.' : P.ione === 1 ? 'In testa ha ancora il valzer. Tre note che salgono, due che scendono. L\'ultima resta su.' : 'Ha le dita bianche di gesso. Un sacco di giorni, tutti quadrati, tutti da fare.'}`), obj: 'Guarda la casa, senza fretta',
    arredi: (st, P) => {
      const una = k => st.props.find(q => q.k === k), m = (p, id, l, run) => { if (p) { p.o.id = id; p.act = { l, run }; } };
      if (P.casa === 2) st.addProp('candelabro', 9.6, 5);
      m(una('camino'), 'caminoOc', 'Scaldati', dice('camino', `| Mette le mani davanti al fuoco. Il fuoco si vede lo stesso, attraverso.
        | Dentro il Telaio non c'era niente da guardare. Però si sentiva. Avanti, indietro. E fra un avanti e un indietro, da qualche parte sotto, una casa.
        ione n| Un cucchiaio. Un gradino. Uno spiffero.
        ione t| Una bambina che diceva: «Ancora una.»
        | Non sapeva che cosa fosse, una bambina. Non sapeva che cosa fosse «ancora». Rallentava lo stesso, un poco, per arrivare alla fine della storia insieme a lei.
        ione c| I fili di quell'anno sono tutti storti. Non se n'è mai accorto nessuno.`, '| Lo spiffero le passa attraverso senza chiedere scusa. È uno di casa.', guarda));
      m(una('lettino'), 'lettinoOc', 'Guarda', dice('letto', `| Un letto corto. La coperta ha una piega sola, da una parte: quella di chi ci si siede sopra a raccontare.
        | ${P.casa === 0 ? 'Sotto, nella polvere, c\'è un rettangolo pulito. Il disegno è nella tasca di Aren. Ione appoggia la mano lì, dove non c\'è più: tre persone, capelli blu, sciarpa rossa, treccia storta.' : 'Sotto c\'è il disegno. Tre persone che si tengono per mano: capelli blu, sciarpa rossa, treccia storta. Sopra, il campanile.'}
        ione n| Il campanile è venuto bene.
        | ${P.casa === 0 ? 'Se lo ricorda bene. ' : ''}Bianco, alto, un po' storto. In cima c'è un puntino che quasi tutti prenderebbero per una macchia di mora.
        ione s| Ha una faccia.
        | Due occhi e una bocca, grandi come granelli. Qualcuno, a sei anni, aveva pensato che là dentro ci fosse una persona. E l'aveva fatta sorridere.
        ione t| ...Mi vedevi.`, 'ione t| Mi vedevi. Prima di tutti.', guarda));
      m(una('stipite'), 'stipiteOc', 'Guarda le tacche', dice('tacche', `| Le tacche sullo stipite, una per anno. ${P.grande ? 'Poi un salto lunghissimo, e in alto, col gesso: «Grande.»' : 'Si fermano al sei.'}
        | Ione ci si mette contro. Dritta, con i talloni uniti. Alza una mano sopra la testa, e la mano passa nel legno.
        ione n| Non vale. Riprovo.
        | La seconda volta pensa al nome. Forte, come lo dice lui. La mano si ferma. Con l'unghia fa un segno piccolissimo.
        | Non ci scrive l'anno: non saprebbe quale. Ci pensa su.
        ione f| «Qui.»`, '| Il segno è ancora lì. Lei controlla due volte.', guarda));
      m(una('tavolaA'), 'tavolaOc', 'Siediti', async C => {
        const n = (S.flags.fatte || []).length; if (n < 3) return D(C, `| Tre scodelle, tre cucchiai${P.casa === 1 ? ', due tazze e il segno tondo di una terza' : ', tre tazze'}. La minestra fuma da milleduecento anni. Ione conta i posti. Sono giusti. È proprio questo.\nione n| Prima guardo il resto.`);
        await D(C, `| Tre posti. Lei gira intorno alla tavola una volta. Poi un'altra.
          | Il primo è di chi sale alla torre. Il secondo è di chi lo aspetta. Il terzo è quello con la sedia bassa.
          ione n| Non è che manchi. È che non è mai stato chiesto.
          | Apre la credenza. Le scodelle sono tre di misura. In fondo ce n'è una spaiata, con un fiore dipinto male: quella degli ospiti.
          ione s| C'era una scodella per gli ospiti.`);
        await C.fade(1, 700); C.place('ione', 10, 8.4, 'left'); C.pose('ione', 'sit'); C.music('legame'); await C.cam(8.6, 7.6, 0); await C.fade(0, 1000);
        await D(C, `| La mette nel quarto lato, quello verso la porta. Si siede. Aspetta di passare attraverso lo sgabello.
          | Lo sgabello la tiene.
          | Il cucchiaio, nella pentola, gira da solo. Un giro. Torna indietro. Poi si ferma, come fa una persona quando sente che è entrato qualcuno.
          ione n| Permesso.
          | Assaggia. È la prima cosa che assaggia da sola, senza guardare prima come fanno gli altri.
          ione s| È salata.
          | Ne prende ancora.
          ione r| È salatissima!
          | Ride, con una mano davanti alla bocca per non svegliare la bambina. La bambina è cresciuta milleduecento anni fa. Ione tiene la mano lì lo stesso.
          ione c| Qualcuno ci ha pianto dentro, cucinando. E nessuno gliel'ha mai detto.
          | ${P.ione === 0 ? 'Domani c\'è da inventare una strada che non c\'è. Stasera c\'è da finire la scodella. Una cosa alla volta: è così che fanno, le persone.' : P.ione === 1 ? 'Canticchia, fra un cucchiaio e l\'altro. Quando arriva all\'ultima nota, quella che resta su, dal piano di sopra della torre qualcosa rallenta. Appena. Come per arrivare alla fine insieme.' : 'Con il gesso che le è rimasto sotto le unghie fa un quadratino sul tavolo, vicino alla scodella. Lo colora. «Oggi.» È il primo che riempie da sola.'}`);
        await C.fade(1, 800); C.pose('ione', null); C.place('ione', 8.4, 10.8, 'up'); C.music('ninna'); await C.cam(8.4, 9, 0); await C.fade(0, 900);
        await D(C, `| Lava la scodella. La asciuga con la manica. Sta per rimetterla in fondo alla credenza.
          | Poi no.
          | La lascia sulla tavola, accanto alle altre tre, con il cucchiaio dalla parte giusta.
          ione t| Io vado. Non so se torno. Però adesso, se torno, si sa dove.
          @sfx scricchiolio
          | Il terzo gradino scricchiola. La porta si chiude da sola, piano.
          | In quella casa la minestra fuma ancora. Da stanotte, per quattro.`); return 'fine'; });
    },
    gente: () => {} },
  { id: 'zaira', cap: 1, chi: 'zaira', di: 'Zaira', t: 'La metà', quando: 'A Ponteluce, la mattina del furto', se: 'zairaFine&r:zaira', map: 'ponteluceOc', x: 21, y: 25.4, dir: 'up', env: 'giorno', music: 'villaggio',
    inizio: C => D(C, `| La mattina in cui a Ponteluce arrivò un ragazzo con la sciarpa rossa, Zaira Nott era già al lavoro da due ore.
      | Fino a quel momento aveva guadagnato una mela. Era bacata.
      zaira n| Quattro bocche. Una pagnotta grande, sei monete. Per arrivare a domenica, quaranta.
      zaira g| Coraggio, Ponteluce. Fammi vedere le tasche.`), obj: 'Trova una borsa da alleggerire: provane tre',
    gente: N => {
      N('donna', 18.7, 14, 'down', dice('sara', `| Borsa di tela, fibbia rotta, legata con lo spago. Sara guarda la strada della miniera. Le si potrebbe portare via anche lo scialle.
        | Due dita. La borsa è aperta. Dentro ci sono undici monete, avvolte una per una nella carta, perché non facciano rumore. Come fa chi non vuole che in casa si sappia quante ne restano.
        zaira n| ...
        | Le due dita tornano indietro. Già che ci sono, rifanno il nodo allo spago. Meglio di prima.
        donna s| Oh! Mi scusi, non l'avevo vista.
        zaira f| Non mi vede mai nessuno, tesoro. Tenga stretta la borsa. Qui in giro c'è gente pessima.`, '| Il nodo tiene. Nessuno lo aprirà senza sudare. Zaira è un po\' offesa con se stessa.', tasche));
      N('contadino', 41.6, 28.8, 'down', dice('ugo', `contadino n| Bella giornata, signorina. Le piacciono le zucche?
        zaira f| Da impazzire.
        | Gli gira intorno mentre lui spiega le zucche. Tasca destra: semi. Tasca sinistra: semi. Taschino: un seme solo, più grande, incartato.
        contadino f| Quello è per la gara. È segreto.
        | Zaira si guarda la mano. Il seme è già fra le sue dita. Lui l'ha vista, e non gli è neanche passato per la testa che fosse un furto.
        zaira s| ...Volevo vederlo da vicino.
        contadino r| Lo dicono tutti!
        | Glielo rimette nel taschino. È la cosa più difficile che abbia fatto in tutta la settimana.`, 'contadino f| Venga alla gara! Per ora siamo in uno.', tasche));
      N('mercante', 11.5, 20.9, 'down', dice('ada', `| Ada ha la cassa sotto il banco, il lucchetto sulla cassa e la chiave al collo. Zaira ci mette quanto uno starnuto.
        | Nella cassa c'è un quaderno. «Berto, debito: niente. Vedova Lisi, debito: niente. Vedova Renna, debito: niente.» Due pagine di niente, tutte con la data del crollo.
        zaira n| E questa sarebbe quella che trucca la pesa.
        | Richiude. Il lucchetto scatta. Ada non si gira neanche.
        mercante n| Manca qualcosa?
        zaira s| ...No.
        mercante n| Allora prendi una pagnotta. Quella di ieri. Quella di oggi la paghi.
        | Zaira prende la pagnotta. Sul banco lascia la mela bacata. Regola numero due: i debiti si pagano.`, 'mercante n| Quella di ieri te l\'ho già data. Quella di domani non c\'è ancora.', tasche));
      N('celeste', 38.9, 23.2, 'right', dice('celeste', `celeste n| La mano sinistra ce l'hai più fredda, cara. Io quella la terrei in tasca.
        zaira s| Quale mano?
        celeste f| Quella che è già nella mia borsa. Ci sono solo i ferri da maglia. Attenta che pungono.
        zaira n| Ahi.
        celeste n| Te l'avevo detto. Fra poco arriva uno con la borsa pesante e il passo leggero a destra. Quello non ti rincorre per arrabbiarsi.
        zaira g| Allora per cosa?
        celeste c| Ah, non lo sa neanche lui.`, 'celeste n| Hai ancora la mano fredda. Trovati dei guanti. O qualcuno.', tasche), SED);
      N('fabbro', 7.8, 27.4, 'left', '| Mina sta affilando un\'ascia. Zaira ha una regola anche per questo, e non serve numerarla.');
    },
    zone: () => [{ x: 8, y: 16, w: 12, h: 5, if: () => !F('via'), run: async C => {
      if ((S.flags.fatte || []).length < 3) return;
      set('via'); C.place('zaira', 15.6, 18.4, 'left'); C.spawn('aren', 5, 18.4, 'right', { id: 'arenL' }); C.spawn('nives', 3.8, 19, 'right', { id: 'nivesL' }); C.spawn('brando', 3.4, 17.8, 'right', { id: 'brandoL' }); C.cam(12, 18, 900); await Promise.all([C.walk('arenL', 11.4, 18.4, 60), C.walk('nivesL', 9.8, 19.2, 60), C.walk('brandoL', 9.6, 17.6, 60)]);
      await D(C, `| Uno grosso, che guarda le mani di tutti. Una con le bende, che guarda le facce. In mezzo un ragazzo che guarda il paese come se dovesse disegnarlo.
        | Tasca destra, cordino, nessun nodo. Chi è che non fa un nodo?
        zaira n| Uno a cui non hanno mai preso niente. Oppure uno a cui hanno già preso tutto.`); C.sfx('passo'); await C.walk('zaira', 12.4, 18.2, 150); C.sfx('hit'); C.shake(.3);
      await D(C, `zaira s| Oh! Scusa, tesoro. Andavo di fretta.
        aren n| Figurati. Tutto bene?
        | È questo che la frega. Non lo dice per educazione. Lo chiede, e poi aspetta la risposta.
        | Ha già tutta la borsa nella manica. Un respiro. Le dita la dividono da sole, a peso, e metà torna nella tasca da cui è venuta.
        zaira g| Adesso sì.`); await C.walk('zaira', 14.4, 24.6, 170);
      await C.fade(1, 700); for (const k of ['arenL', 'nivesL', 'brandoL']) C.remove(k); C.place('zaira', 21.4, 27.4, 'right'); C.pose('zaira', 'sit'); C.spawn('orfanoP', 22.9, 27.6, 'left', { id: 'orf1' }); C.spawn('orfanoP', 22.4, 28.6, 'up', { id: 'orf2' }); C.music('ninna'); await C.cam(21.6, 26.4, 0); await C.fade(0, 900);
      await D(C, `| Il vecchio cimitero, vicino al fiume. Due sono venuti. Gli altri due hanno la tosse, e le loro parti vanno tenute da conto.
        | Quattro parti. Zaira le misura con il dito, le confronta, toglie una briciola da qui, la mette di là.
        orfanoP n| E la tua?
        zaira n| Ho già mangiato.
        | Il bambino la guarda. A otto anni ha già sentito quella frase, la sera, in cucina, da sua madre.
        | Spezza il suo pezzo. Non è bravo: gli viene una metà grande e una piccola. Le dà quella grande.
        zaira t| ...Così non si fa. Non sono uguali.
        orfanoP n| Lo so.
        | Quel giorno la regola numero tre non c'era ancora.
        | Potrebbe essere già sul tetto del mulino. Potrebbe essere già in un altro paese. Invece si volta a guardare la strada: dalla piazza fino a lì, ogni dieci passi, c'è una crosta di pane.
        zaira s| Che distrazione.
        | Non era mai stata distratta in vita sua. Si rimise a dividere, con le spalle alla strada, e aspettò di essere trovata.`); return 'fine'; } }] },
  { id: 'celeste', cap: 1, chi: 'celeste', di: 'Celeste', t: 'La centesima', quando: 'La sera della festa delle lanterne', se: 'cento&celeste', map: 'ponteluceOc', x: 36, y: 19, dir: 'left', env: 'festa', music: 'festa',
    inizio: (C, P) => D(C, `| Celeste la festa non la vede. La conosce a memoria. Fra poco il violino sbaglia la terza nota. Fra poco cade un bicchiere.
      @sfx vetro
      celeste c| Ecco.
      | Novantanove volte, questa sera. Alla decima ha gridato, e l'hanno messa a letto. Alla trentesima ha detto a tutti di scappare: qualcuno le ha portato la minestra.
      | Può anche darsi che sia soltanto una vecchia che sbaglia i conti.
      ${P.biscotti ? 'celeste n| Però stamattina un ragazzo mi ha promesso dei biscotti. Questa non c\'era mai stata.' : 'celeste n| Però stamattina la ragazza delle bende mi ha sistemato lo scialle, prima di andare via. Questa non c\'era mai stata.'}
      celeste d| Allora, su. Diciamo anche noi qualcosa di nuovo.`), obj: 'Parla con tre persone della festa: cose piccole, mai dette prima',
    gente: N => {
      N('oste', 14, 21.4, 'down', dice('oste', `celeste n| Gualtiero. La porta di dietro della locanda.
        oste f| Che cos'ha?
        celeste n| Due botti davanti.
        oste n| Stanno lì da vent'anni, nonna.
        celeste n| E da vent'anni io ci sbatto lo stinco. Stasera è festa. Fammi un regalo.
        | Le altre volte gli aveva detto perché. Le altre volte le botti erano rimaste lì.
        oste r| E va bene! Tanto una è vuota, e l'altra la vuotiamo adesso!
        | Si sente rotolare. Una. Poi l'altra. Dietro, una porta che nessuno apriva più fa un giro intero sui cardini.
        celeste f| Senti che bel rumore.`, 'oste f| Spostate, nonna! Adesso si passa anche in tre!', nuova));
      N('minatore', 11, 18.4, 'left', dice('berto', `minatore r| Nonna! Beve con noi?
        celeste n| Dopo. Dormite al mulino, voi undici?
        minatore n| C'è posto solo lì. Alla locanda sono pieni.
        | Lo sa. Una volta li ha convinti a dormire altrove, e nel mulino ci si sono messi altri. Il mulino non resta mai vuoto. È la cosa che le toglie il sonno.
        celeste n| I picconi dove li avete lasciati?
        minatore n| Fuori, sotto la tettoia. Perché?
        celeste n| Porta male, lasciarli fuori la notte della festa. Mettiteli accanto al letto.
        minatore s| Mai sentita, questa.
        celeste c| Per forza. È nuova.
        | Lui ride. Poi, siccome è un minatore e certe cose non le sfida, va a prenderli.`, 'minatore n| Undici picconi, undici letti. Contenta? Mi sembra di dormire con mia suocera.', nuova));
      N('bimba', 25.4, 19.4, 'down', dice('lina', `bimba n| Nonna, mi allacci le scarpe? Tanto non ci vedi, fai prima.
        celeste n| Fa' tu. Io ti guardo.
        bimba s| Ma non puoi!
        celeste f| E allora chiudi gli occhi anche tu, che siamo pari.
        | Due laccetti. Un'orecchia di coniglio, poi l'altra. La prima volta viene un groviglio. La seconda, qualcosa. La terza regge.
        celeste n| Brava. Adesso sai farlo anche al buio.
        bimba n| E a che serve, al buio?
        celeste c| Se ti svegli e hai voglia di correre.
        bimba d| Allora stanotte ci dormo.
        celeste f| Con le scarpe? Che scandalo. Non dirlo a nessuno.`, 'bimba r| Guarda! Cioè, senti! Doppio nodo!', nuova));
      N('teo', 21, 16.6, 'right', dice('teo', `teo n| Signora, lei cammina senza bastone. Come fa a sapere dove sono le cose?
        celeste n| Le ho già urtate tutte.
        teo n| Funziona anche per le miniere?
        celeste n| Funziona per tutto, ma ci vuole tanto tempo. Quel tuo armadio di ferro, la sera, dove lo metti?
        teo n| Latta? Vicino alla porta. Così se piove...
        celeste n| Mettilo dalla parte del letto.
        | Una voce bassa, di lamiera.
        latta n| CONCORDO.
        teo s| Latta! Da quando dai ragione agli sconosciuti?`, 'latta n| POSIZIONE NOTTURNA: AGGIORNATA.', nuova));
      N('latta', 22.4, 16.8, 'left', 'latta n| LA SIGNORA HA CONTATO I PASSI FINO A ME PRIMA CHE MI MUOVESSI. NON HO SPIEGAZIONI. HO CONSERVATO IL DATO.');
      N('donna', 12, 15.4, 'down', '| Sara sta accendendo una lanterna per ogni persona che manca. Celeste sente la carta, uno sfrigolio, poi il calore. Le conta. Non dice quante ne serviranno domani.');
    },
    arredi: st => { for (const [x, y] of [[10, 13], [18, 13], [12, 24], [24.4, 17.2], [30.4, 17.2]]) st.addProp('corda', x, y); for (const [x, y] of [[11.5, 14.6], [20, 19], [34, 19.6]]) st.addProp('lanterna', x, y); },
    zone: () => [{ x: 34, y: 17, w: 5, h: 4, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); C.place('celeste', 37.4, 19.2, 'left'); C.pose('celeste', 'sit'); C.spawn('aren', 31, 18.6, 'right', { id: 'arenL' }); await C.cam(36.4, 18.4, 900); await C.walk('arenL', 35.8, 19, 55);
      await D(C, `| Leggero a destra, pesante a sinistra. Viene dal ponte. È solo.
        celeste n| Hai il mantello scucito, ragazzo. Dammi qua.
        aren s| Come fa a...
        celeste n| Fa un verso, quando cammini. Siediti. Ho l'ago.
        | Non è vero che è scucito. Cioè, un pochino. Quanto basta.
        | Le mani di Celeste cercano l'orlo. Poi cercano la tasca. Il medaglione è lì, dove l'ha messo stamattina: tante tacche piccole, a gruppi di nove. I giorni in cui ha sperato.
        aren n| Lei non ha paura, stanotte? Dicono tutti che c'è una bell'aria.
        celeste n| E tu?
        aren n| Un po'. Non so perché.
        | L'ago gratta il ferro, una volta sola, in fondo all'ultimo gruppo. La musica copre il rumore.
        celeste f| Ecco fatto. Tiene.
        aren f| Non si vede neanche dov'era.
        celeste c| È così che si capisce se è venuto bene.`); await C.walk('arenL', 30, 18.4, 55); await C.fade(1, 900); C.remove('arenL'); C.pose('celeste', null); C.env('notte'); C.music('ninna'); C.place('celeste', 43, 25.6, 'left'); await C.cam(42, 24.4, 0); await C.fade(0, 900);
      await D(C, `| Terza casa dopo il ponte. La festa è finita. Celeste non va a letto: è inutile, e il letto è freddo.
        | Apre la porta e ci mette contro una sedia, perché non si chiuda. Prende dalla credenza una tazza.
        | Si ferma. In novantanove volte ne ha sempre presa una.
        celeste n| ...
        | Ne prende due.
        | Poi si siede accanto alla porta aperta, con le mani in grembo, e ascolta la strada.
        | Leggero a destra, pesante a sinistra. Quel passo, di notte, è sempre andato verso il mulino. Lei non glien'ha mai voluto.
        celeste c| Vediamo.`); return 'fine'; } }] },
  { id: 'mela', cap: 3, chi: 'mela', di: 'Mela', t: 'Il secondo paio di scarpe', quando: 'Al Circo Serafini, la sera dei bagagli', se: 'fine3&milo', map: copia('circoOc', 'circo'), x: 13.5, y: 13, dir: 'down', env: 'circo', music: 'ninna',
    inizio: C => D(C, `| La sera in cui i gemelli Serafini lasciarono il tendone, tutti davano una mano con i bagagli.
      | Mela no. Mela stava sempre un passo più in là, sorrideva, e diceva grazie un attimo prima.
      mela n| È un numero anche questo. Il più lungo che faccio.
      mela f| Dieci anni, tutte le sere. Senza rete.`), obj: 'Aiuta con i bagagli senza farti scoprire: tre volte',
    gente: N => {
      N('fosco', 19, 12, 'left', dice('fosco', `| Fosco sta lavando le scodelle in un secchio. Ce n'è una che non ha ancora lavato.
        fosco n| Signorina. Mi sono permesso di scaldarla di nuovo.
        | È piena fino all'orlo. Il vapore le passa davanti alla faccia. Poi, piano, attraverso.
        mela f| Che bel colore. Sembra il tendone quando è quasi buio.
        fosco n| E il sapore?
        mela n| ...
        mela n| Lei quante persone ha visto non mangiare, signor Fosco?
        fosco c| Molte, signorina.
        mela n| E alla fine che cosa ha fatto?
        | Fosco posa la scodella sulla cassa. Raddrizza il cucchiaio, dalla parte di chi dovrebbe prenderlo.
        fosco n| Ho apparecchiato lo stesso.`, 'fosco n| È sempre lì, signorina. Non ha fretta neanche lei.', mani));
      N('runa', 8.4, 12.6, 'right', dice('runa', `| Il lupo la vede arrivare. Abbassa le orecchie, si sdraia, mette il muso a terra.
        runa n| Tu non hai odore.
        mela n| Lo so.
        runa n| Hai la voce, le scarpe, la sciarpa che si muove. Odore no.
        | Mela guarda dall'altra parte del tendone. Milo sta litigando con un baule.
        mela t| Glielo dirai?
        runa n| Io non so mentire.
        runa n| Però so stare zitta. È diverso. Me l'ha insegnato il bosco.
        mela n| Perché fa così? Il lupo.
        runa n| Lo fa per quelli del branco che non sono tornati. Quando, invece, tornano.
        | Mela avvicina una mano fra le orecchie grigie. Non arriva a toccare niente. Grigio chiude gli occhi lo stesso.`, '| Grigio muove la coda, una volta sola, senza alzare il muso.', mani));
      N('amalia', 17.6, 15, 'left', dice('amalia', `amalia d| Ferma lì! I costumi per il ballo. Braccia in fuori, che prendo le misure.
        | Ha in mano un metro da sarta. Un metro da sarta si mette *intorno*.
        mela r| Le stesse di Milo! Siamo identici!
        amalia n| Cara, ho vestito tre compagnie. I gemelli non sono mai identici. Uno dei due mente sempre sulla vita.
        mela g| Allora mento io. Un dito di meno.
        | Amalia fa un passo avanti con il metro. Mela ne fa uno indietro. Un altro avanti. Un altro indietro. Da fuori è quasi un valzer.
        amalia s| Ma lei balla benissimo!
        mela f| Vede? Mi vesta di qualcosa che gira. Così guardano quello.
        | Amalia ci pensa. Poi arrotola il metro e scrive sul taccuino: «Qualcosa che gira».`, 'amalia f| Seta. Una nuvola di seta. Non si vedrà nemmeno dove finisce lei e dove comincia.', mani));
    },
    arredi: st => { const p = st.addProp('cassa', 10.6, 8.4, { id: 'cassaMe' }); p.act = { l: 'Guarda', run: dice('manifesti', `| Nella cassa ci sono i manifesti vecchi. «I gemelli Serafini, anni otto.» «Anni undici.» «Anni quindici.»
        | Milo ogni volta è più alto. Lei anche. Il disegnatore non lo sapeva, ma quella è la parte difficile: la sera del compleanno, prima di dormire, si pensa a com'era il suo mento al mattino, e si cresce uguale.
        | Un anno se n'è dimenticata. Per due giorni Milo è stato il gemello alto. Era felicissimo.
        mela r| Gliel'ho lasciato fino alla domenica.`, '| «Anni quindici.» Ha sbagliato il naso, quella volta. Nessuno ha detto niente.', mani) }; },
    zone: () => [{ x: 3, y: 9, w: 6, h: 3, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); C.scene(); await C.fade(1, 600); C.W.ents.filter(e => ['fosco', 'runa', 'amalia'].includes(e.id)).map(e => e.id).forEach(k => C.remove(k)); C.place('mela', 7.8, 10, 'left'); C.spawn('milo', 6.2, 10, 'right', { id: 'miloL', pose: 'sit', nopet: 1 }); C.music('triste'); await C.cam(7.4, 10, 0); await C.fade(0, 900);
      await D(C, `| Il carro giallo è quasi carico. Milo ha due paia di scarpe sulle ginocchia. Le sue hanno i buchi. Le altre no.
        milo n| Ma come fai? Dieci anni di sabbia, e le tue sono nuove.
        mela n| Cado meno di te.
        milo r| Bugiarda! Non cadi mai!
        | Le avvolge nella carta, una per una, con attenzione. Quelle di lei. Le sue le butta nel baule.
        milo n| Senti. Quelli lì hanno i letti. Fermi. Uno scricchiola.
        mela n| Prendi quello.
        milo n| E se non siamo capaci? A stare fermi, dico.
        | Ecco. Adesso. È una frase corta, l'ha provata tante volte: comincia con «Milo» e finisce con «mai».
        mela n| Milo.
        milo n| Eh.
        mela n| Devo dirti una cosa.
        | Lui la guarda. Ha ancora la carta in mano. La mano trema un poco. Lei conta fino a tre.
        | Uno. Due.
        milo n| È brutta?
        | Tre. La mano si è fermata.
        mela f| Hai messo il cappello nel baule delle padelle.
        milo s| Il cappello! No!`); await C.fade(1, 700); C.place('mela', 7.3, 10.1, 'left'); C.pose('mela', 'sit'); C.music('ninna'); await C.fade(0, 900);
      await D(C, `| Si è addormentato seduto, con la schiena contro la ruota e il cappello in testa. Una mano è rimasta aperta, a metà, come per la presa.
        | Mela ci mette sopra la sua. Non proprio sopra. Un dito più in alto, dove il calore arriva ancora.
        mela n| Dopo il ballo. Te lo dico dopo il ballo.
        | Resta così finché non si spengono le torce. È stancante, tenere una mano ferma nell'aria tutta la notte. Lo sanno solo gli acrobati.
        | Da lontano, passando con la lanterna, Fosco li vide e pensò che si tenessero per mano. Non corresse mai quel pensiero.`); return 'fine'; } }] },
  { id: 'oreste', cap: 4, chi: 'oreste', di: 'Oreste', t: 'È occupato', quando: 'Al Bivio di Sant\'Orso, l\'ultimo giorno da solo', se: 'oreste&r:oreste', map: copia('bivioOc', 'bivio'), x: 27.6, y: 13.8, dir: 'down', env: 'bivio', music: 'triste',
    inizio: C => D(C, `| Quarant'anni fanno quattordicimilaseicento mattine, contando i bisestili. Ser Oreste di Valdombra li conta. Leandro non l'avrebbe mai fatto.
      oreste d| Buongiorno, Leandro. Alba regolare. Ginocchio: pioggia entro sera.
      | Il pero non risponde. È secco da trent'anni. Il posto accanto alla tomba è spazzato.
      oreste n| Riepilogo degli ordini. Uno: tenere il posto. Due: non c'è il due.`), obj: 'Fai il giro del bivio: tre persone, tre volte la stessa risposta',
    gente: N => {
      N('pastora', 31.6, 15, 'left', dice('pastora', `pastora n| Formaggio. È quello buono. Si sieda, almeno mentre mangia.
        oreste n| Grazie, mangio in piedi.
        | La pastora guarda la pietra liscia. Sua madre portava il formaggio prima di lei. Lei ha imparato la strada a sei anni, tenendo il cestino.
        pastora t| Ser Oreste. Ho una stanza in più. C'è una finestra da questa parte. Se arriva qualcuno, lo vede anche da lì.
        | È una buona stanza. Il cavaliere ci ha pensato, d'inverno. Più di una volta.
        oreste n| E chi arriva, signora, che cosa vede? Una finestra.
        pastora n| E adesso che cosa vede?
        oreste f| Uno in ritardo sulla cena per colpa sua. Lo farebbe ridere moltissimo.`, 'pastora n| La stanza c\'è anche domani. Lo dico per la stanza.', occupato));
      N('viandanteB', 24, 18, 'up', dice('viandante', `viandanteB n| Scusi, lì sotto il pero c'è posto? Ho i piedi che gridano.
        oreste d| È occupato.
        | La donna guarda. C'è l'erba. C'è l'ombra. Basta.
        viandanteB n| Da chi?
        oreste n| Da un mio amico. Si è allontanato un momento.
        | Di solito a questo punto fanno la faccia. La faccia dolce. Il cavaliere stringe i baffi e si prepara.
        viandanteB n| Ah. E torna?
        | Non gliel'aveva mai chiesto nessuno così, come si chiede di uno che è andato a prendere l'acqua.
        oreste s| ...Mi deve un cavallo. Quindi direi di no.
        viandanteB f| Allora mi metto da quest'altra parte.
        | Si siede lontano due braccia dal posto vuoto. Prima di andarsene, lo saluta.`, 'viandanteB n| Il suo amico è uno silenzioso. Mi piace.', occupato));
      N('carrettiereB', 18, 18.8, 'right', dice('carrettiere', `carrettiereB n| Nonno, facciamo un affare. Su quella pietra non c'è scritto niente. È bella, liscia. Quanto vuole?
        oreste d| In guardia.
        carrettiereB s| Ma stavo solo...
        oreste d| In guardia, prego!
        | Dura tre secondi. Il cappello del carrettiere finisce in un barile, senza un graffio, dalla parte giusta.
        carrettiereB n| È vero quello che dicono, allora. È matto.
        oreste n| È possibile. Ma il nome su quella pietra non ce lo metto io.
        carrettiereB n| E perché?
        oreste t| Perché se lo scrivo io, giovanotto, è la parola di un vecchio. Deve dirlo un altro. Allora è vero.`, 'carrettiereB n| Il cappello lo prendo dopo. Con calma. Quando lei guarda di là.', occupato));
    },
    arredi: st => { const p = st.props.find(q => q.k === 'cartello'); if (p) { p.o.id = 'cartelloOr'; p.act = { l: 'Leggi', run: dice('cartelloOr', `| Quattro frecce. Tre le ha girate il vento. Dietro il palo, dove non guarda nessuno, inciso con la punta di un pugnale: «Torno subito.»
        | L'ha scritto lui, il terzo anno, imitando la calligrafia di Leandro. Voleva vedere che effetto faceva.
        | Faceva un effetto orribile. Non l'ha più guardato per dieci anni. Poi una mattina ha trovato un cane che ci dormiva sotto, e gli è sembrato meno grave.
        oreste c| La erre è sbagliata. Leandro non ha mai finito una lettera in vita sua.`, '| «Torno subito.» Il legno è diventato grigio anche dentro le lettere.', occupato) }; } },
    zone: () => [{ x: 24, y: 12, w: 7, h: 4, if: () => !F('via') && (S.flags.fatte || []).length >= 3, run: async C => {
      set('via'); await C.fade(1, 600); C.W.ents.filter(e => ['pastora', 'viandanteB', 'carrettiereB'].includes(e.id)).map(e => e.id).forEach(k => C.remove(k)); C.place('oreste', 27.6, 13.8, 'up'); C.env('pioggiaLt'); C.music('ninna'); await C.cam(28, 13, 0); await C.fade(0, 900);
      await D(C, `oreste d| Rapporto della sera! Passanti: sette. Carri: rossi due, verdi tre. Hanno chiesto di te in...
        oreste n| ...in zero. Ma una ti ha salutato.
        | Comincia a piovere. Il ginocchio aveva ragione. Il cavaliere si mette sull'attenti, si liscia i baffi, e dice la buonanotte come ogni sera.
        oreste n| Buonanotte...
        | Si ferma.
        oreste s| Buonanotte...
        | Non c'è.
        | Ce l'ha avuto in bocca quattordicimilaseicento volte. Cerca dove sta di solito, e c'è un buco, liscio, come la pietra.
        @shake .2
        oreste t| No. No, no. Un momento solo. Era qui.
        | Il giorno di Colle Ferro l'avevano dimenticato tutti in una notte. Lui no. Lui ci sta mettendo quarant'anni, ma ci sta arrivando.`);
      await D(C, `oreste a| In guardia!
        | Lo grida al pero, alla pioggia, a nessuno. Tira fuori la spada. Se la testa non lo sa, lo chiederà al resto.
        @sfx slash ; pose oreste -
        | Primo affondo. Il gomito alto: quello glielo correggeva sempre qualcuno.
        @sfx slash
        | Secondo. La parata bassa, per via di uno che barava alle ginocchia.
        | Terzo. Davanti a lui non c'è nessuno, e quel nessuno tiene male il piede sinistro. Troppo aperto. Glielo diceva sempre. Glielo gridava attraverso il cortile, davanti a tutti, col piede sinistro, sempre col piede sinistro...
        oreste d| LEANDRO! IL PIEDE!`); C.sfx('bell'); await C.wait(700);
      await D(C, `| Resta lì, con la spada in aria e l'acqua nei baffi.
        oreste t| ...Leandro.
        oreste f| Leandro, Leandro, Leandro. Eccoti. Disgraziato.
        | Quella notte non dormì. Lo ripeté fino al mattino, piano, per non consumarlo.
        | All'alba smise di piovere. In fondo alla strada c'era della gente. Davanti a tutti veniva un ragazzo con una sciarpa rossa.
        | Oreste si aggiustò l'elmo. Lo guardò camminare e si accorse di una cosa sciocca, di quelle che non si raccontano, perché ti credono già matto.
        | Il piede sinistro. Lo teneva troppo aperto.
        oreste d| Alt!`); return 'fine'; } }] },
];
export const occhio = id => OCCHI.find(o => o.id === id);
export const compagni = R => Object.keys(R).filter(k => CHARS[k]);

// Al falò, dopo aver rivissuto un momento: una riga in più con chi c'era
const visto = (id, chi) => () => (S.occhi || []).includes(id) && !!S.roster[chi];
CHATS.push(
  { id: 'ocZaira', t: 'Una crosta ogni dieci passi', who: ['zaira'], if: visto('zaira', 'zaira'), txt: `aren n| Zaira. Quella volta della borsa. Ti abbiamo trovata in dieci minuti.
zaira n| Avete avuto fortuna.
aren n| C'era una fila di croste di pane.
zaira n| Piccioni.
aren n| Una ogni dieci passi.
| Zaira fa girare la moneta fra le dita. La moneta sbaglia un giro.
zaira g| Piccioni precisi.
aren f| Devo ringraziarli?
zaira f| Lascia stare, tesoro. Si montano la testa.` },
  { id: 'ocCeleste', t: 'La seconda tazza', who: ['celeste'], if: visto('celeste', 'celeste'), txt: `aren n| Quella notte, la porta di casa sua era aperta. Sul tavolo c'erano due tazze.
celeste n| Ah sì?
aren n| Aspettava qualcuno?
celeste c| No, caro. Non aspettavo. È una parola grossa.
| Tende le mani verso il fuoco. Trova una tazza. Dentro c'è qualcosa di caldo, che qualcuno le ha messo lì senza dirlo.
celeste n| Diciamo che avevo lavato una tazza in più.
aren f| E poi non l'abbiamo bevuto, il tè.
celeste r| Bruciava la casa! Era troppo caldo!` },
  { id: 'ocMela', t: 'Un buco nella suola', who: ['milo'], if: () => visto('mela', 'milo')() && !!S.flags.melaSalva, txt: `mela n| Milo. Ho rotto una scarpa.
| La alza per farla vedere. C'è un buco nella suola. Piccolo, tondo, vicino al dito grosso.
milo s| Fammi vedere.
| La guarda da tutte le parti. Ci passa un dito. Poi si volta, e per un po' si occupa moltissimo del fuoco.
mela n| Sei arrabbiato? Le avevi incartate per dieci anni.
milo t| No.
milo r| È un buco bellissimo.
aren n| Si può aggiustare.
milo a| NON TOCCARLO!` },
  { id: 'ocOreste', t: 'Senza un motivo', who: ['oreste'], if: visto('oreste', 'oreste'), txt: `oreste n| Giovanotto. Le chiedo un favore strano.
aren n| Dica.
oreste n| Ogni tanto, senza un motivo, mi chieda come si chiamava il mio amico.
| Aren non chiede perché. Guarda la strada, poi il fuoco, poi si sistema gli stivali.
aren n| Come si chiamava il suo amico?
oreste f| Leandro.
aren n| E com'era?
oreste r| Pessimo! Un piede così aperto che ci passava un carro!
| Passa un minuto.
aren n| Ser Oreste? Come si chiamava?
oreste f| ...Leandro. Grazie. Così va benissimo.` },
  { id: 'ocBrando', t: 'Il ragù', who: ['brando'], bond: 'maglio', if: visto('brando', 'brando'), txt: `aren n| Brando. Quella notte. Com'è che eri già vestito?
brando s| ...Quale notte?
aren n| Lo sai.
| Brando mescola. Mescola anche quando non ce n'è più bisogno.
brando n| Il ragù va cominciato presto.
aren n| Alle tre di notte.
brando t| Quattro ore, ci vogliono.
| Aren gli passa il sale. Non chiede altro. Brando, dopo un po', smette di aspettare che lo chieda.` },
  { id: 'ocLatta', t: 'Un cassetto', who: ['latta'], if: visto('latta', 'latta'), txt: `aren n| Latta, che cosa tieni in quel cassetto?
latta n| RISATE. DUECENTONOVANTA. UNA VITE. UNA COSA TUA.
aren s| Mia?
latta n| VUOI CHIEDERE?
| Aren guarda il cassetto. Guarda la luce nel petto di Latta, che non si muove.
aren t| Non stasera.
latta f| REGISTRATO. NON SCADE.` },
  { id: 'ocGrigio', t: 'L\'orecchio sinistro', who: ['runa'], bond: 'branco', if: visto('grigio', 'runa'), txt: `aren n| La prima notte alla Rocca. Tu eri fuori dalla porta, nella neve.
runa n| Ero sulla porta.
aren n| La mattina avevi una mano dentro.
| Runa guarda Grigio. Grigio si guarda una zampa.
runa n| L'ha spostata lui.
aren f| Che cosa gli hai chiesto, di noi?
runa n| Se eravate un branco. Ha detto: rumorosi, uno conta male, una non c'è ancora tutta.
aren n| E io?
runa f| Che hai provato a dargli una rapa. L'ha perdonato. Il resto lo sta ancora annusando.` },
  { id: 'ocJun', t: 'Tenuto in caldo', who: ['saya'], if: visto('jun', 'saya'), txt: `saya n| Stamattina il maestro ha lasciato metà del riso.
aren n| Non aveva fame?
saya n| Gliel'ho chiesto. Ha detto: «È per una persona in ritardo.»
| Saya sistema la spada sulle ginocchia. È già dritta.
aren t| E tu?
saya n| Mi sono seduta. Ho detto: «Scusi il ritardo.»
| Il fuoco scricchiola.
saya c| L'ho finito tutto. Era freddo.
saya f| Era buonissimo.` },
  { id: 'ocVera', t: 'Quattro dita per lato', who: ['vera', 'latta'], if: visto('vera', 'vera'), txt: `latta n| DOTTORESSA. I CUSCINETTI NEI CASSETTI. MISURA: QUATTRO DITA PER LATO. MATERIALE: VARIO. UNO È A GIGLI.
vera n| Era una vestaglia.
latta n| ERA CALDA?
vera n| Moltissimo.
| Vera si stringe nel camice. È un camice sottile.
latta n| QUATTROMILA CUSCINETTI. FUNZIONE?
vera n| Nessuna. Il vetro non sente il freddo. L'ho verificato.
latta n| QUANDO?
vera t| Dopo.
| Latta si sposta di due passi, dalla parte da cui viene il vento. Resta lì.
latta f| ANCHE QUESTO NON HA FUNZIONE.` },
  { id: 'ocIone', t: 'La scodella degli ospiti', who: ['ione'], if: visto('ione', 'ione'), txt: `ione n| Aren. La minestra, in quella casa. L'hai assaggiata?
aren n| No. Mi sembrava di rubarla.
ione n| È salata.
aren s| Tu l'hai assaggiata?
ione f| Tre volte. Ho lavato la scodella.
| Aren sta per chiederle quando. Poi pensa a una notte in cui tutti facevano finta di dormire.
aren n| Quella col fiore dipinto male?
ione s| Come lo sai?
aren t| Non lo so. Però so che il fiore l'ho dipinto io.
| Ione ci pensa per un bel po'.
ione f| È un fiore pessimo.` },
  { id: 'ocDama', t: 'Il destro', who: ['ilaria'], if: visto('dama', 'ilaria'), txt: `aren n| Al ballo. Dopo il valzer. Sei rimasta?
ilaria n| Avevo delle cose da sistemare.
aren n| Quanto?
ilaria c| Un minuto.
| Si aggiusta un guanto già a posto.
ilaria t| Tre.
aren f| E com'era?
ilaria f| Pessimo. Era tutto vero.` },
  { id: 'ocCorvo', t: 'Una cassa di rape', who: ['corvo'], if: visto('corvo', 'corvo'), txt: `aren n| Nel registro di Holt c'è un certo Tobia. Una mattina sola. «Rape.»
corvo n| Un omonimo.
aren n| Fosco dice che qualcuno, quella mattina, ha mangiato tre scodelle e non si è fatto riconoscere.
corvo n| Che maleducato.
| Un silenzio. Corvo si pulisce le scarpe.
corvo n| Era buona. Se incontra quel Tobia, dica che può tornare.
aren f| Glielo sto dicendo.` },
  { id: 'ocNives', t: 'Il foglio girato', who: ['nives'], bond: 'rugiada', if: visto('nives', 'nives'), txt: `aren n| L'altra notte avevo la coperta addosso. Io non me l'ero messa.
nives n| Sarà stato il vento.
aren n| Qui il vento è fermo.
nives n| Allora sarà stato qualcuno che non dormiva.
| Aren aspetta. Lei arrotola una benda. È bagnata per metà.
nives t| Non chiedermelo, Aren. Se me lo chiedi, te lo dico.
aren n| Va bene.
nives d| Tanto la trovo.` },
  { id: 'ocHolt', t: 'Un biglietto nell\'elmo', who: ['latta'], if: () => S.map !== 'rocca' && visto('holt', 'latta')(), txt: `aren t| Secondo te Holt si ricorda ancora di noi?
latta n| PROBABILITÀ: BASSE.
aren t| ...
latta n| HO PREVISTO IL PROBLEMA. PRIMA DI PARTIRE HO MESSO UN BIGLIETTO NEL SUO ELMO.
aren s| E se non se lo toglie?
latta n| QUANDO È PREOCCUPATO SI GRATTA LA TESTA. MEDIA: UNDICI VOLTE AL GIORNO.
aren f| Che cosa c'è scritto?
latta n| QUANTI SIAMO. NON CHI SIAMO. IL CHI PESA TROPPO PER UN FOGLIO.
| Aren guarda verso ovest, dove dovrebbe esserci la Rocca. Nel bianco, piccola, c'è una luce che non si muove.
latta f| HA LASCIATO APERTO.` },
  { id: 'ocGoran', t: 'Due scodelle', who: ['goran', 'brando'], if: visto('goran', 'goran'), txt: `brando n| Goran. Quella notte. Le due scodelle.
goran n| Mh.
brando n| Una l'hai mangiata tu. E l'altra?
goran n| Fredda.
brando n| Allora perché l'hai portata?
| Goran gira un chiodo fra le dita. È un chiodo dritto, non c'è niente da aggiustare.
goran n| Nessuno mi portava la zuppa per farmela mangiare. Me la portavano per chiedere.
| Brando sta zitto. Poi si alza, va alla pentola e torna. Gli mette in mano una scodella.
brando n| Hai mangiato?
goran f| Adesso.` },
  { id: 'ocKasimir', t: 'Otto posti', who: ['kasimir'], bond: 'croce', if: visto('kasimir', 'kasimir'), txt: `aren n| Quando accendi il fuoco lasci sempre dello spazio. Otto posti.
kasimir n| È un'abitudine.
aren n| Erano otto, i tuoi.
| Kasimir controlla che intorno non ci sia nessuno. Poi controlla di nuovo.
kasimir n| Sono dispersi, Aren. Dispersi con molta cura.
aren s| ...
aren f| Allora non ho chiesto niente.
kasimir f| E io non ho risposto. Ti ringrazio.` },
  { id: 'ocFosco', t: 'Una foglia sola', who: ['fosco', 'ottavia'], if: visto('fosco', 'fosco'), txt: `ottavia n| Fosco. Nella zuppa di stasera c'è una foglia d'alloro.
fosco n| Una sola, signora.
ottavia n| Che cosa significa?
fosco n| Che è una zuppa.
| Lei gira il cucchiaio, sospettosa. Cerca le altre cinque.
ottavia n| Mi manca un pedone bianco. Dalla Casa del Debito.
fosco n| Che peccato.
| Aren guarda la tasca del cappotto. Fosco guarda Aren. Aren guarda la zuppa.
ottavia f| È più che accettabile.
| Fosco si alza e va a controllare il fuoco. Ci mette un po'.` },
  { id: 'ocSelene', t: 'Un fatto nuovo', who: ['selene', 'kasimir'], if: visto('selene', 'selene'), txt: `selene n| Kasimir. Un fatto. Non per il registro.
kasimir n| Ti ascolto.
selene n| Otto madri scrivevano al mio ufficio ogni settimana. A metà autunno hanno smesso.
kasimir s| ...Quante?
selene n| Tutte. L'ultima mi ha mandato una riga. «Non disturbatevi oltre. Ha ripreso a mangiare.»
| Kasimir si alza. Si siede. Si toglie il cappello e non sa più dove metterlo.
kasimir c| Ruben mangia sempre troppo.
selene f| Non ho sentito nessun nome.
| Restano seduti vicini a guardare il fuoco. Dopo un po' lei sbadiglia. Questa volta è vero.` },
);
