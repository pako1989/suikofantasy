// Le commissioni: alla bacheca della Rocca si mandano fuori due compagni che non stanno combattendo. Tornano dopo GIRI scontri vinti senza di loro, e lasciano un biglietto a testa. Solo nella storia principale.
// ATTENZIONE: contiene la trama. Per aggiungerne una: `t` titolo, `se` da quando, `txt` chi la chiede [firma, testo], `chi` che cosa scrive ognuno di quelli adatti (almeno quattro), `ps` una riga in più per certe coppie ('a+b', in ordine alfabetico), `fine` chi chiude, `dono` che cosa portano.
// Nessuna coppia è sbagliata. S.flags.comm = { via: { id, chi, n } o niente, fatte: { id: [a, b] }, lette: [id] }. Prova: test/commissioni.cjs. Schermo in src/bacheca.js.
import { S } from '../state.js';
const F = k => S.flags[k], c = n => () => !!F('cap' + n), K = (a, b) => [a, b].sort().join('+');
export const GIRI = 4, AFFIATA = 3; // scontri vinti che ci vogliono; quanto si conoscono meglio i due (S.legami.fianco)
export const COMMISSIONI = [
  { id: 'sale', t: 'Il sale è finito', se: c(2), txt: ['sergente', 'Il sale è finito stamattina. Lo stufato di oggi l\'avete assaggiato tutti, quindi non aggiungo altro. Mi servono due persone, un sacco e nessuna discussione col venditore.'], chi: {
    brando: 'Il venditore mi ha riconosciuto. Gli dovevo sei corone dall\'anno scorso. Adesso gliene devo nove, ma il sale è buono.',
    zaira: 'Sale preso. Pagato. Sì, pagato: ho la ricevuta, e l\'ho fatta firmare due volte perché non ci credevo nemmeno io.',
    fosco: 'Ho assaggiato quattro sali. Tre erano gesso. Mi permetto di segnalare che il quarto merita di meglio dello stufato di rape.',
    ottavia: 'Centododici passi in più passando dal torrente, venti minuti in meno. Ho lasciato una mappa. Leggetela, questa volta.',
    goran: 'Il carro cigolava. Gli ho rifatto un cardine. I carri non hanno cardini. Adesso sì.',
  }, ps: { 'brando+fosco': ['fosco', 'P.S. Il signor Brando ha pianto davanti ai barili. Dice che era il vento. Eravamo in un magazzino.'], 'brando+zaira': ['zaira', 'P.S. Le nove corone le ho messe io. Lui non lo sa. Se glielo dite, nego.'] }, fine: ['sergente', 'Pesato: un sacco e mezzo. Il mezzo non lo avevo chiesto. Non chiedo.'], dono: [['stufato', 2]] },
  { id: 'mulo', t: 'Il mulo non si muove', se: c(2), txt: ['sergente', 'Sul sentiero basso c\'è un mulo con le nostre coperte. È lì da ieri. Non è ferito, non è legato, non è stanco. È un\'opinione, la sua. Qualcuno gli parli.'], chi: {
    runa: 'Il mulo aveva ragione. Il ponte più avanti puzzava di marcio. Ho provato con un sasso: il sasso non c\'è più. Ora il mulo mangia mele.',
    latta: 'GLI HO DETTO «CAMMINA». LUI HA DETTO NIENTE. HO APPREZZATO LA CHIAREZZA. ABBIAMO ASPETTATO INSIEME DUE ORE.',
    nives: 'Aveva un sasso nello zoccolo e nessuno gli aveva guardato i piedi. Nemmeno voi vi fate guardare i piedi, se è per questo. Domani passo.',
    brando: 'Le coperte le ho portate io. Il mulo mi ha seguito per vedere com\'andava a finire.',
    kasimir: 'Gli ho esposto la situazione con rispetto. Ha riflettuto. Mi ha morso la manica. Poi è venuto. Credo si tratti di una resa onorevole.',
  }, ps: { 'kasimir+runa': ['runa', 'P.S. Il tenente gli dava del voi. Al mulo è piaciuto. Anche al lupo.'], 'brando+latta': ['teo', 'p.s. latta adesso vuole un mulo. le ho detto di no. il mulo è fuori dalla porta'] }, fine: ['sergente', 'Le coperte sono in magazzino. Il mulo anche. È entrato da solo e nessuno ha il coraggio di dirglielo.'], dono: [['pozione2', 2], ['tisana', 2]] },
  { id: 'lettera', t: 'Una lettera, a mano', se: c(2), txt: ['', 'Mia sorella sta alla cascina coi due comignoli, giù a valle. Non sa se sono viva. Io la lettera l\'ho scritta, ma da qui la posta non parte. Se qualcuno passa di là. Grazie. Se nessuno passa, grazie lo stesso.'], chi: {
    nives: 'Consegnata. Ha una brutta tosse: le ho lasciato lo sciroppo e l\'ho minacciata, così lo prende. Con le sorelle maggiori si fa così.',
    ione: 'Ha letto la lettera in piedi. Poi si è seduta per terra. Le ho tenuto la tazza. Non sapevo che si potesse piangere così, per una cosa buona.',
    celeste: 'Mi ha chiesto se la rivedrà. Un tempo avrei saputo rispondere. Le ho detto che lo speravo, e mi è sembrata una risposta più onesta.',
    kasimir: 'Mi ha aperto con un forcone. Ho posato la lettera sul gradino e ho fatto dieci passi indietro. Dopo un po\' mi ha portato una sedia.',
    zaira: 'Consegnata chiusa. L\'ho tenuta in tasca un giorno intero e non l\'ho aperta. Vorrei che la cosa fosse messa agli atti.',
  }, ps: { 'ione+zaira': ['ione', 'P.S. Zaira ha finto di avere un sassolino nella scarpa ed è rimasta sulla porta finché la signora non ha smesso di piangere.'], 'kasimir+nives': ['nives', 'P.S. Il tenente le ha spaccato la legna per l\'inverno. In divisa. Male, ma tutta.'] }, fine: ['', 'Ha risposto. Quattro pagine, e in fondo una ricetta. Ho letto tutto ad alta voce, in cucina. Spero di non aver disturbato.'], dono: [['tisana', 3], ['sale', 1]] },
  { id: 'funghi', t: 'Funghi, ma quelli giusti', se: c(3), txt: ['sergente', 'Dopo la pioggia sotto i faggi è pieno di funghi. Cerco due persone che sappiano distinguere un porcino da un funerale.'], chi: {
    runa: 'Ne ho raccolti quaranta. Quelli che il lupo guardava storto li ho lasciati. Ne ha guardati storto sessanta.',
    fosco: 'Per ventidue anni ho cucinato funghi che era meglio non assaggiare. Questi si possono mangiare. Ne ho già mangiati tre, per galateo.',
    saya: 'Chiedo scusa. Ne ho tagliato uno molto grande con troppa decisione. Era una radice. Era anche un sedile. Il vecchio che ci sedeva sta bene.',
    milo: 'Mela li trova e io mi arrampico a cercarli sugli alberi. Mela dice che non crescono sugli alberi. Mela non capisce il metodo.',
    celeste: 'Ho i ginocchi di una signora perbene, quindi stavo seduta e indicavo. Ne ho indicati ventisei. Poi mi sono accorta che dormivo.',
  }, ps: { 'fosco+runa': ['runa', 'P.S. Fosco annusa i funghi come il lupo. Chiude anche gli occhi. Non gliel\'ho detto.'], 'milo+saya': ['milo', 'P.S. Il vecchio ha chiesto il bis. Della radice!'] }, fine: ['brando', 'Nello stufato ci sono andati tutti e bene. Chi ha detto «non sembra il tuo» stasera lava le pentole.'], dono: [['stufato', 3], ['pozione3', 1]] },
  { id: 'tetto', t: 'Un tetto a valle', se: c(3), txt: ['', 'Il vento ha portato via mezzo tetto alla scuola di sotto. I bambini fanno lezione in cappotto. Il maestro non ha chiesto niente a nessuno, per questo lo chiedo io.'], chi: {
    goran: 'Tetto fatto. Poi la porta, che non chiudeva. Poi la finestra. Poi mi hanno detto basta, e ho smesso.',
    dragan: 'Un tetto è uno scafo girato! L\'ho calafatato! Adesso la scuola galleggia! Non serve a niente, ma vuoi mettere!',
    milo: 'Sul tetto ci siamo andati noi, è chiaro. Mela teneva i chiodi e io l\'equilibrio. Una volta ce li siamo scambiati al volo. I bambini vogliono rifare il tetto domani.',
    latta: 'HO RETTO LA TRAVE PER TRE ORE. I BAMBINI MI HANNO FATTO I COMPITI ADDOSSO. SETTE PER OTTO FA CINQUANTASEI. È SCRITTO SUL MIO GOMITO.',
    kasimir: 'Ho scoperto di non saper piantare un chiodo. Un bambino di sei anni me l\'ha insegnato. È stato severo, ma giusto.',
  }, ps: { 'dragan+goran': ['goran', 'P.S. Dragan ha chiesto un timone per la scuola. Gliel\'ho fatto. Gira.'], 'kasimir+latta': ['teo', 'p.s. il tenente si è dato una martellata e ha detto «perbacco». i bambini adesso lo dicono tutti'] }, fine: ['', 'Il maestro manda i ringraziamenti e un tema. Titolo: «Cosa voglio fare da grande». Undici su quattordici hanno scritto: il tetto.'], dono: [['pozione3', 2], ['tisana2', 1]] },
  { id: 'formaggio', t: 'Quarantuno corone di formaggio', se: c(3), txt: ['sergente', 'Il casaro del Passo dice che gli dobbiamo quarantuno corone di formaggio. Qui nessuno ha mai visto quarantuno corone di formaggio. O mente lui, o qualcuno ha una dispensa che non conosco.'], chi: {
    selene: 'Esaminati tre registri. Il debito esiste. Il debitore ha firmato «Il Re». Ho chiesto una descrizione del Re: alto, barba, cucchiaio alla cintura.',
    ottavia: 'Il casaro contava due volte ogni forma: una quando usciva e una quando la rimpiangeva. Siamo scesi a ventidue. È quasi un pareggio.',
    brando: 'Va bene, ero io. Ma il pecorino era per tutti. L\'ho mangiato pensando a tutti.',
    amalia: 'Gli ho recitato la morte della Regina Povera. Ha pianto, mi ha condonato il debito e mi ha regalato una ricotta. Mi sento sporca. Buona, però.',
    zaira: 'Ho vinto il debito a carte. Poi ho perso il mantello. Poi ho rivinto il mantello con dentro un formaggio. Siamo pari. Credo.',
  }, ps: { 'brando+selene': ['selene', 'P.S. Il reo ha confessato al terzo assaggio. Metodo insolito. Lo proporrò.'], 'amalia+zaira': ['zaira', 'P.S. Lei recitava, io distribuivo le carte. Se il palazzo la caccia, tesoro, ho un\'idea.'] }, fine: ['sergente', 'Debito chiuso. Sulla dispensa adesso c\'è un lucchetto. La chiave ce l\'ha Runa, perché a lei il formaggio non piace.'], dono: [['ravioli', 2], ['grappa', 1]] },
  { id: 'teatro', t: 'Uno spettacolo dalla finestra', se: c(4), txt: ['', 'Al casale grande ci sono nove bambini col morbillo, chiusi in una stanza da dieci giorni. Entrare non si può. Ma la stanza ha una finestra, e davanti alla finestra c\'è un cortile.'], chi: {
    amalia: 'Il miglior pubblico della mia carriera. Nove spettatori, tutti a puntini. Hanno chiesto che la principessa vincesse a pugni. Ho cambiato il finale.',
    milo: 'Mela ha fatto il cavallo davanti, io quello dietro. Poi abbiamo litigato su dove andare e il cavallo si è diviso. L\'applauso più lungo del mese!',
    oreste: 'Ho raccontato quella del vescovo e dell\'oca! Non rideva nessuno! Poi ha riso il più piccolo, da solo, un minuto dopo. L\'aveva capita! È il più intelligente!',
    latta: 'IO FACEVO IL DRAGO. MI HANNO SCONFITTA. SONO STATA SCONFITTA NOVE VOLTE, UNA PER BAMBINO. SONO MOLTO BRAVA A PERDERE.',
    corvo: 'Ombre cinesi. Un\'ora. Volevano sempre il coniglio. So fare quarantadue ombre, e volevano il coniglio.',
  }, ps: { 'amalia+corvo': ['amalia', 'P.S. Alla fine ha fatto un inchino. Piccolo, dietro il muro, dove pensava di non essere visto.'], 'latta+oreste': ['oreste', 'P.S. Il drago mi ha sussurrato la battuta che avevo dimenticato! Un drago d\'oro!'] }, fine: ['', 'Due sono già guariti. Si sono rimessi a letto da soli, nel caso tornaste.'], dono: [['pozione4', 2], ['ravioli', 1]] },
  { id: 'pali', t: 'I pali prima della neve', se: c(4), txt: ['sergente', 'Quando nevica il sentiero sparisce. Servono pali alti ogni cinquanta passi, da qui al bivio. È un lavoro noioso e freddo. Chi si offre avrà la mia stima, che non si mangia.'], chi: {
    vera: 'Ho piantato i pali e misurato la neve accanto a ognuno. Undici campioni. Il nono si è sciolto nella scarpa. Il tè aveva un sapore interessante.',
    runa: 'Il lupo ha deciso dove andavano. Dice che gli uomini camminano dritti anche quando la montagna gira. Ho spostato quattro pali.',
    oreste: 'Il ginocchio aveva detto neve alle tre! È arrivata alle tre e un quarto! Gliel\'ho fatto notare, al ginocchio!',
    dragan: 'In aria i pali non ci sono! Ci si perde meglio! Però ho legato uno straccio rosso in cima a ognuno: adesso sembra una regata!',
    saya: 'Ogni cinquanta passi mi sono fermata a guardare indietro. Si vedeva la strada già fatta. Chiedo scusa per il ritardo: era molto bella.',
  }, ps: { 'oreste+saya': ['saya', 'P.S. Ser Oreste mi ha raccontato quella dell\'oca. L\'ho capita tornando, al terzo palo. Ho dovuto sedermi.'], 'runa+vera': ['runa', 'P.S. Vera saluta i sassi. A uno ha chiesto scusa. Profuma di buono, Vera.'] }, fine: ['sergente', 'È nevicato stanotte. Stamattina è arrivata una famiglia di sei. Hanno seguito gli stracci. Ecco la mia stima: è tutta vostra.'], dono: [['pozione4', 2], ['tisana3', 2]] },
  { id: 'pozzo', t: 'Un pozzo che sa di ferro', se: c(4), txt: ['', 'Alla fattoria del mulino l\'acqua del pozzo sa di ferro da una settimana. Le mucche non la vogliono. Il nonno la beve lo stesso, per principio.'], chi: {
    vera: 'Acqua limpida, un po\' di ruggine, nessuna pietra che canta. Ero quasi delusa. Poi il nonno mi ha offerto un bicchiere e gli ho offerto il mio tè. Pari.',
    nives: 'Il nonno sta benissimo, purtroppo per la mia diagnosi. Gli ho vietato il pozzo per una settimana. Mi ha chiesto se ero sposata.',
    goran: 'In fondo c\'era un\'ancora. A tre giorni dal mare. L\'ho tirata su. Nessuno sa niente. Ci ho fatto un cancello.',
    corvo: 'Sono sceso io. Risalendo ho sentito il nonno dire dove tiene i soldi. Gli ho consigliato un altro posto. Gli ho rilasciato ricevuta.',
    selene: 'Interrogati: il nonno, due mucche, un secchio. Il secchio era l\'unico coerente. Verbale allegato. Il disegno della mucca è mio.',
  }, ps: { 'corvo+selene': ['selene', 'P.S. Il signor Corvo ha compilato correttamente un modulo. Lo tengo in un cassetto a parte.'], 'goran+nives': ['goran', 'P.S. Il nonno ha chiesto anche a me se ero sposato.'] }, fine: ['', 'L\'acqua adesso sa di acqua. Il nonno dice che prima era meglio.'], dono: [['pozione5', 1], ['tisana3', 2]] },
];
const st = () => { const q = S.flags.comm ||= {}; q.fatte ||= {}; q.lette ||= []; return q; }, diId = id => COMMISSIONI.find(q => q.id === id);
export const adatti = q => Object.keys(q.chi).filter(k => S.roster[k]), liberi = q => adatti(q).filter(k => !S.party.includes(k));
export const inGiro = () => { const v = !S.storia && S.flags.comm?.via; return v && diId(v.id) ? { q: diId(v.id), chi: v.chi, manca: Math.max(0, GIRI - v.n) } : null; };
export const fatta = q => S.flags.comm?.fatte?.[q.id], tornati = () => { const v = inGiro(); return v && !v.manca ? v : null; };
export const chieste = () => S.storia ? [] : COMMISSIONI.filter(q => !fatta(q) && q.se() && adatti(q).length > 1);
// Il richiamo sulla bacheca: due sono tornati, oppure c'è una richiesta mai vista e nessuno in giro
export const nuoviC = () => tornati() ? 1 : inGiro() ? 0 : chieste().filter(q => !S.flags.comm?.lette?.includes(q.id)).length;
export const vista = q => { const s = st(); if (!s.lette.includes(q.id)) s.lette.push(q.id); };
export function manda(q, a, b) { if (inGiro() || fatta(q) || a === b || ![a, b].every(k => liberi(q).includes(k))) return false; vista(q); st().via = { id: q.id, chi: [a, b], n: 0 }; return true; }
// Dopo ogni scontro vinto della storia principale: conta solo se nessuno dei due c'era. Restituisce true quando sono di ritorno
export function cammina(Q) { const v = inGiro() && S.flags.comm.via; if (!v || v.n >= GIRI || v.chi.some(k => Q.includes(k))) return false; return ++v.n === GIRI; }
// Si legge il racconto: arrivano i doni, e i due si conoscono meglio. Restituisce i doni
export function accogli(dai) { const v = tornati(); if (!v) return []; const [a, b] = v.chi, s = st(), L = S.legami ||= {}; L.fianco ||= {}; L.fianco[K(a, b)] = (L.fianco[K(a, b)] || 0) + AFFIATA; s.fatte[v.q.id] = [a, b]; delete s.via; for (const [k, n] of v.q.dono) dai(k, n); return v.q.dono; }
export const racconto = q => { const [a, b] = fatta(q), p = q.ps[K(a, b)]; return [[a, q.chi[a]], [b, q.chi[b]], ...(p ? [p] : []), q.fine]; };
