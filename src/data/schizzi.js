// «Dove l'ho messo»: fogli con un posto disegnato a matita e una croce in mezzo. Chi riconosce il posto trova una scatola. Facoltativo, solo nella storia principale. ATTENZIONE: contiene il finale di questa piccola storia.
// SCHIZZI: id (immagine quadri/z_<id>.webp, fatta con tools/schizzi.py), da: dove si trova il foglio, qui: dove sta la croce (il centro del disegno), perso: da quel fatto il posto non si raggiunge più, e la scatola aspetta alla Rocca (ROCCA), t titolo nel Diario, retro, scatola, premio,
// dice: chi della squadra dice qualcosa davanti alla scatola (il primo che c'è). `dopo`: quante scatole servono perché il foglio compaia. S.flags.schizzi[id]: 1 foglio trovato, 2 scatola trovata.
// Il gioco non dice mai dove sia il posto: lo dice il disegno. Un posto nuovo va scelto con qualcosa che si riconosce (una casa, un pozzo) e guardato in foto. Motore in src/schizzi.js, prova test/schizzi.cjs.
import { S } from '../state.js';
export const SCHIZZI = [
  { id: 's1', perso: 'fine', da: ['bosco', 37, 23.6], qui: ['ponteluce', 34.8, 10], t: 'Il cucchiaio buono', premio: { pozione: 3 },
    retro: `Il cucchiaio buono è qui. L'ho disegnato, così stavolta non lo perdo.\nU.`,
    scatola: `| Una scatola di biscotti, di latta. Dentro c'è un cucchiaio d'argento, avvolto in un fazzoletto.\n| Accanto, legati con un filo azzurro, ci sono tre vasetti di unguento. Sono messi in fila, con molta cura.`,
    dice: { brando: `brando n| Il cucchiaio buono. Ecco un uomo che conosce le priorità.\naren n| Lo lasciamo qui?\nbrando n| Certo. Se torna e non lo trova, che se l'è disegnato a fare?` } },
  { id: 's2', perso: 'fine', da: ['ponteluce', 29.6, 27], qui: ['rovine', 7, 18], t: 'Gli occhiali di riserva', premio: { pozione2: 1, tisana: 2 },
    retro: `Gli occhiali di riserva. Quelli di prima li cerco ancora.\nQui sotto non piove mai. È un posto serio.\nU.`,
    scatola: `| Un paio di occhiali rotondi, con una stanghetta aggiustata. Il filo che la tiene è azzurro.\n| Sotto c'è una tisana, in un sacchetto di tela. Sull'orlo del sacchetto qualcuno ha cucito a mano una foglia.`,
    dice: { nives: `nives n| È venuto fin quaggiù. Per nascondere degli occhiali.\naren n| Senza occhiali.\nnives s| ...È vero. Come ha fatto a tornare indietro?` } },
  { id: 's3', da: ['brina', 8, 26], qui: ['brina', 37.8, 10.4], t: 'Le chiavi di casa', premio: { pozione2: 2 },
    retro: `Le chiavi di casa. In mezzo alla neve non ci guarda nessuno.\nNemmeno io, spero.\nU.`,
    scatola: `| Un mazzo di chiavi. Ce n'è una grande, una piccola e una che non può aprire niente.\n| All'anello è legato un cartellino, con un filo azzurro. La scrittura è un'altra, più piccola: «Non servono. La porta la lascio aperta.»`,
    dice: { zaira: `zaira n| Una porta sempre aperta. È la serratura più difficile che ci sia.\naren n| Perché?\nzaira n| Perché non sai mai se stanno aspettando te.`, brando: `brando n| La porta la lascia aperta. Con questo freddo.\nbrando t| Ci tiene proprio, a quello che deve tornare.` } },
  { id: 's4', da: ['brina', 37, 22.8], qui: ['varco', 25.6, 18], t: 'Una lettera importante', premio: { pozione2: 2, tisana: 1 },
    retro: `Qui c'è una lettera da spedire. È importante.\nNon mi ricordo a chi. Ma che è importante me lo ricordo.\nU.`,
    scatola: `| Una busta, senza indirizzo. Non è chiusa. Dentro c'è un foglio solo.\n| «Oggi ti ho chiesto due volte come ti chiami. Tu me l'hai detto due volte, e non hai sospirato. Volevo ringraziarti. Lo scrivo, così domani lo sai anche se io no.»\n| Il filo azzurro tiene insieme la busta e due unguenti.`,
    dice: { ione: `ione n| L'ha spedita.\naren n| È ancora qui.\nione n| Sì. Ma qualcuno l'ha letta. La piega è consumata.`, goran: `| Goran legge fino in fondo. Poi richiude la busta lungo la stessa piega.\ngoran n| Due volte. Brava persona.`, nives: `nives t| Alcuni pazienti, dopo un colpo in testa, chiedono il mio nome ogni mattina. Io a volte sospiro.\nnives n| Non lo faccio più.` } },
  { id: 's5', da: ['varco', 16.6, 14], qui: ['portoventa', 10.6, 12.2], t: 'Il bottone', premio: { pozione3: 1, tisana: 2 },
    retro: `La fisarmonica non ci stava. Qui ho messo il bottone.\nSi ricomincia sempre da un bottone.\nU.`,
    scatola: `| Un bottone di madreperla, in mezzo a un batuffolo.\n| Sul coperchio, dalla parte di dentro, c'è la scrittura piccola: «Non è della fisarmonica. È della mia giacca. L'ho cercato un anno. O.»`,
    dice: { fosco: `fosco f| «O.» Dunque sono in due.\naren n| Uno nasconde, e l'altra gli va dietro.\nfosco n| E non gli dice niente. Credo che questo sia il punto, giovane Aren.`, zaira: `zaira n| «O.» Qualcuno gli apre le scatole.\naren n| Gli ruba le cose?\nzaira n| No. Ne mette dentro altre. È un furto al contrario. Non l'avevo mai visto.`, nives: `nives n| «O.» Qualcuno gli va dietro.\naren n| E gli lascia gli unguenti.\nnives n| E non gli dice niente, del bottone.` } },
  { id: 's6', da: ['vostrad', 27.6, 33.2], qui: ['vostrad', 32.6, 12], t: 'Non so che cosa', premio: { pozione3: 2 },
    retro: `Questo non so perché l'ho disegnato.\nPerò c'è una croce. Quindi qualcosa c'è.\nU.`,
    scatola: `| La scatola è vuota. Cioè, era vuota: sul fondo c'è ancora il cerchio pulito, senza niente in mezzo.\n| Sopra, qualcuno ha appoggiato un paio di guanti da uomo, fatti a maglia, di lana azzurra. C'è un biglietto: «Fa freddo, qui. O.»`,
    dice: { runa: `runa n| Grigio dice che i guanti sanno di due persone.\naren n| Lui li ha messi?\nruna n| Una volta. Poi è tornato a rimetterli a posto.`, saya: `saya n| Dalle mie parti si regala una scatola vuota a chi parte. Vuol dire: portami qualcosa.\nsaya f| Lei gli ha portato i guanti.`, nives: `nives t| Ha scavato, ha messo giù una scatola vuota, e l'ha coperta bene.\naren t| E lei l'ha vista vuota.\nnives n| E non ha lasciato che lo restasse.` } },
  { id: 's7', da: ['vostrad', 12.6, 23.4], qui: ['altariva', 9.4, 24.6], t: 'Una signora', premio: { pozione4: 1, tisana2: 1 },
    retro: `Una signora mi ha detto che qui è bello. Aveva ragione.\nLe ho chiesto se tornava domani.\nU.`,
    scatola: `| Due biglietti del teatro, strappati a metà. Stessa fila, stessa sera, due posti vicini.\n| Il filo azzurro li tiene insieme. Dietro uno dei due c'è scritto: «Sono tornata. O.»`,
    dice: { amalia: `amalia n| Fila quinta. Da lì si vede tutto, e nessuno vede te.\namalia c| Ho recitato per loro e non lo sapevo. Spero di essere stata brava, quella sera.`, ottavia: `ottavia n| Le ha chiesto se tornava. Non sapeva chi fosse, e gliel'ha chiesto lo stesso.\n| Ottavia rimette i biglietti esattamente come stavano.\nottavia t| Non rientra in nessuno dei miei calcoli.`, nives: `nives n| Non si ricordava di lei. E l'ha invitata di nuovo.\naren f| Due volte la stessa persona.\nnives n| Ha buon gusto. È un sintomo che non passa.` } },
  { id: 's8', da: ['altariva', 25.6, 33], qui: ['bivio', 12, 9], dopo: 4, t: 'L\'ultimo foglio', premio: { pozione5: 1, tisana3: 2 },
    retro: `Questo l'ho disegnato io. Si vede, non sono brava come lui.\nO.`,
    scatola: `| È la stessa scatola di biscotti. Il filo azzurro, stavolta, fa un fiocco. Dentro c'è una lettera.
| «Mio marito disegnava i posti per non perdere le cose. Poi perdeva i disegni.»
| «Io gli andavo dietro. Quando seppelliva un cucchiaio, ci mettevo accanto qualcosa di utile. Chi cerca una cosa, di solito, ne ha bisogno di un'altra.»
| «Negli ultimi tempi le scatole erano vuote. Le metteva giù, le copriva bene, e tornava a casa contento. Le ho riempite io.»
| «Una mattina mi ha fatto un ritratto. Gli ho chiesto chi era quella signora. Mi ha detto: non lo so. Però questa non la sotterro.»
| «Se siete arrivati fin qui, i suoi disegni funzionavano. Avrei voluto dirglielo. Glielo dico lo stesso. Olinda.»
| Sotto la lettera c'è il ritratto, fatto con la stessa matita. È l'unico foglio senza una croce.`,
    dice: { nives: `| Nessuno parla, per un po'.\nnives c| Questa la rimettiamo giù.\naren n| Sì.\n| Aren copre la scatola, e la copre bene. Poi mette in fila i tre sassi, com'erano.` } },
];
export const ne = id => S.flags.schizzi?.[id] || 0;
// Le scatole rimaste in luoghi che non si possono più visitare
export const ROCCA = ['rocca', 19.8, 29.2], perse = () => S.storia ? [] : SCHIZZI.filter(q => q.perso && S.flags[q.perso] && ne(q.id) < 2);
export const avuti = () => S.storia ? [] : SCHIZZI.filter(q => ne(q.id));
export const quante = () => SCHIZZI.filter(q => ne(q.id) > 1).length;
export const dico = q => { const k = Object.keys(q.dice).find(k => S.party.includes(k)); return k ? q.dice[k] : ''; };
