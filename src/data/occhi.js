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
];
export const occhio = id => OCCHI.find(o => o.id === id);
export const compagni = R => Object.keys(R).filter(k => CHARS[k]);

// Al falò, dopo aver rivissuto un momento: una riga in più con chi c'era
const visto = (id, chi) => () => (S.occhi || []).includes(id) && !!S.roster[chi];
CHATS.push(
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
);
