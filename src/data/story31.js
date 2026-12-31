// Il paese che dimentica: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Ogni notte il paese perde cinque parole e l'inchiostro basta per tre. Una parola persa sparisce dai dialoghi (`buca`) e con lei quello che nominava.
// Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene31.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { vocabolario } from '../vocabolario.js';
import { ui } from '../ui.js';

export const PALCHI31 = {};
const palco = (C, id) => PALCHI31[id](C);
export const NOMI31 = { odillaOb: 'Odilla', virgilioOb: 'Virgilio', faustaOb: 'Fausta', umaOb: 'Uma', ritaOb: 'Rita', emilioOb: 'Emilio', ilarioOb: 'Ilario', matildeOb: 'Matilde', lelloOb: 'Lello' };

// ---------------------------------------------------------------- Le parole
// notte: quando rischia di sparire. f: le forme da togliere dal testo. uma: come la chiama Uma. d: che cosa si legge sul vocabolario
export const PAROLE = {
  pane: { notte: 1, f: 'pan[ei]|pagnott[ae]', uma: 'croccamorbido', d: 'Si spezza. Se è per uno solo, non è ancora finito.' },
  fuoco: { notte: 1, f: 'fuoc(?:o|hi)|falò', uma: 'scaldaluce', d: 'Ci si siede intorno. Scalda anche chi non parla.' },
  porta: { notte: 1, f: 'port[ae]', uma: 'apriapri', d: 'Un muro che ha cambiato idea.' },
  paura: { notte: 1, f: 'paur[ae]', uma: 'pancia fredda', d: 'Tiene la gente lontana dalle cose che fanno male.' },
  canzone: { notte: 1, f: 'canzon[ei]', uma: 'parlalungo', d: 'Serve a ricordare quello che, a dirlo, non viene.' },
  sciarpa: { notte: 2, f: 'sciarp[ae]', uma: 'abbraccino', d: 'Si fa per qualcuno. Si misura sul suo collo.' },
  ieri: { notte: 2, f: 'ieri', uma: 'dietrodomani', d: 'Il giorno in cui è successo tutto.' },
  amico: { notte: 2, f: 'amic(?:o|i|a|he)', uma: 'insiemista', d: 'Chi resta anche se la strada è finita.' },
  grazie: { notte: 2, f: 'grazie', uma: 'ecco-ciao-bello', d: 'Quello che si dice quando non si può restituire.' },
  casa: { notte: 2, f: 'cas[ae]', uma: 'sotto-il-mio-tetto', d: 'Il posto dove si dorme senza stivali.' },
  sorella: { notte: 3, f: 'sorell(?:a|e|ina)', uma: 'io-ma-più-piccola', d: 'La stessa mamma, un altro naso.' },
  addio: { notte: 3, f: 'addio', uma: 'ciao lungo', d: 'Si dice una volta. Se non si dice, resta in gola.' },
  colpa: { notte: 3, f: 'colp[ae]', uma: 'sasso in tasca', d: 'Pesa. A volte è di molti, e la porta uno solo.' },
  neve: { notte: 3, f: 'nev(?:e|i)|nevica', uma: 'biancopiano', d: 'Copre. Poi si scioglie, e sotto c\'è ancora tutto.' },
  domani: { notte: 3, f: 'domani', uma: 'non-ancora', d: 'Senza questa, si resta sempre a oggi.' },
};
export const salve = () => S.flags.salveOb || [], nuove = () => S.flags.nuoveOb || [], giorno = () => S.flags.capOb || 1;
export const persa = k => PAROLE[k].notte < giorno() && !salve().includes(k) && !nuove().includes(k);
export const vale = k => !persa(k);
const righe = n => '_'.repeat(n);
// Toglie dal testo le parole perse e mette quelle inventate da Uma. Le due parole di Odilla mancano finché non le ritrova
export const buca = t => {
  if (F('tornateOb')) return t;
  const via = (f, con) => { t = t.replace(new RegExp(`(^|[^a-zàèéìòù])(${f})(?![a-zàèéìòù])`, 'gi'), (_, a, w) => a + con(w)); };
  for (const [k, p] of Object.entries(PAROLE)) if (p.notte < giorno() && !salve().includes(k)) via(p.f, w => nuove().includes(k) ? p.uma : righe(w.length));
  if (!F('sannoOb')) { via('maestra', w => righe(w.length)); via('scuola', w => righe(w.length)); } return t;
};
// La regia non si tocca: solo quello che si dice
const P = (C, txt) => D(C, txt.split('\n').map(r => { const l = r.trim(), i = l.indexOf('|'); return l[0] === '@' || i < 0 ? l : l.slice(0, i + 1) + buca(l.slice(i + 1)); }).join('\n'));
export const parla = txt => C => P(C, typeof txt === 'function' ? txt() : txt);
export const giri = (id, ...L) => async C => { const n = S.met[id] || 0; S.met[id] = Math.min(L.length - 1, n + 1); await P(C, L[Math.min(n, L.length - 1)]); };

// ---------------------------------------------------------------- I sette nomi
export const NOMI = { betta: 'Betta', dino: 'Dino', piero: 'Piero', checco: 'Checco', lucia: 'Lucia', nella: 'Nella', uma: 'Uma' };
export const saputi = () => S.flags.nomiOb || [], BASTANO = 5;
const nome = async (C, k) => { if (saputi().includes(k)) return; S.flags.nomiOb = [...saputi(), k]; C.sfx('bell'); ui.toast(`Nel vocabolario: ${NOMI[k]}`); C.save(); };

// ---------------------------------------------------------------- La notte: che cosa si scrive
export async function notte(C, n) {
  const L = Object.keys(PAROLE).filter(k => PAROLE[k].notte === n); await palco(C, 'stanza'); C.music('memoria'); await C.fade(0, 900);
  await P(C, [`| La stanza sopra il forno ha un letto, un tavolo e una finestra. Fuori la nebbia sale dal lago, una riga per volta, come se stesse leggendo.
    odillaOb n| Fausta dice che ogni notte se ne vanno cinque parole. E che sente quali sono, prima. Come si sente un dente.
    | Odilla apre il vocabolario. Intinge la penna. L'inchiostro, nella boccetta, copre appena il fondo.
    odillaOb d| Tre. Se scrivo piccolo, tre.`, `| La seconda notte la nebbia non aspetta che faccia buio.
    odillaOb t| Tre parole. Un'altra volta tre.
    | Rilegge quelle di ieri. Le ha scritte in fretta, eppure la grafia è ordinata, rotonda. Una grafia da far leggere a qualcuno. Non se n'era mai accorta.`, `| L'ultima notte. L'inchiostro è finito. Odilla ha allungato il fondo con l'acqua del catino, e viene un azzurro pallido, da vene.
    odillaOb n| Tre.
    @wait 500
    | Le mani le tremano, e questa volta scrive piano.`][n - 1]);
  const r = await vocabolario({ titolo: ['Prima notte', 'Seconda notte', 'Terza notte'][n - 1], max: 3, voci: L.map(k => ({ id: k, d: PAROLE[k].d })) }); S.flags.salveOb = [...salve().filter(k => PAROLE[k].notte !== n), ...r];
  await P(C, `| Soffia sull'inchiostro. Le altre due restano lì, a matita. Mentre le guarda, sono già un po' più chiare.
    @sfx wind
    | Spegne la lampada.`); await C.fade(1, 900);
}
// Al mattino Uma dà un nome nuovo a una delle due parole perse
export const uma = async C => {
  const n = giorno(), L = Object.keys(PAROLE).filter(k => PAROLE[k].notte === n - 1 && !salve().includes(k) && !nuove().includes(k));
  if (F('umaOb' + n) || L.length < 2) return giri('umaOb' + n, ...DOPO_UMA[n - 1])(C);
  await P(C, [``, `umaOb n| Ne mancano due.
    odillaOb s| Come lo sai?
    umaOb f| Ci sono i buchi. Tu parli e ogni tanto cade giù.
    | Uma si siede sul bordo del pozzo. Ha un gesso in mano. Ce l'ha sempre avuto.
    umaOb n| Se una parola se ne va, se ne fa un'altra. Io ne faccio tante. Però una al giorno, se no si annacquano.`, `umaOb n| Oggi hai gli occhi grossi.
    odillaOb t| Non ho dormito.
    umaOb n| Allora oggi faccio una parola buona. Quale vuoi?`, `umaOb n| È l'ultima che faccio. Poi il gesso è finito.
    | Lo mostra. È grande come un'unghia.`][n - 1]);
  const i = await C.choose('Quale parola deve reinventare Uma?', L.map(k => `«${k[0]}${righe(k.length - 1)}». ${PAROLE[k].d}`)), k = L[i]; S.flags.nuoveOb = [...nuove(), k]; set('umaOb' + n);
  await P(C, `| Uma chiude gli occhi. Muove le labbra, come se assaggiasse.
    umaOb f| *${PAROLE[k].uma[0].toUpperCase() + PAROLE[k].uma.slice(1)}!*
    odillaOb s| ...Non è una parola.
    umaOb n| Adesso sì. L'hai capita?
    | Odilla l'ha capita. È questa la cosa strana.
    odillaOb f| La scrivo.`); C.save(); C.riveste?.(); C.obj(obiettivo());
};
const DOPO_UMA = [[`umaOb n| Ciao.
    odillaOb f| Ciao. Tu come ti chiami?
    umaOb n| Uma. Tu no?
    odillaOb n| Io mi chiamo Odilla.
    umaOb f| Lo so. Volevo vedere se te lo ricordavi.`, `umaOb n| Quelle strisce che senti, quando la gente parla. Quei buchi. Non sono tutti uguali.
    odillaOb n| In che senso?
    umaOb n| Alcuni li sentono tutti. Uno lo senti *solo tu*.`],
[`umaOb n| La casa grande, in fondo, tu la vedi?
    odillaOb n| Quella coi vetri rotti? Sì. Nessuno mi sa dire che cos'è.
    umaOb n| È la casa del gesso. Vieni?`],
[`umaOb n| Sei arrabbiata con me?
    odillaOb t| No. Perché?
    umaOb n| Perché io lo sapevo, e non te l'ho detto. Ma se te lo dicevo io, non valeva.`],
[`umaOb n| Fa freddo, là sotto. Però ci si abitua.`]];

// ---------------------------------------------------------------- 0. La strada
export async function prologo(C) {
  await palco(C, 'strada'); C.music('brina'); await C.fade(0, 1400);
  await P(C, `| Al Vocabolario del Regno lavorano in quaranta. Trentanove stanno seduti. La quarantesima è Odilla Serra, e va a prendere le parole dove abitano.
    virgilioOb n| Sottovoce. Trecento metri di strada e poi basta. Dopo c'è solo il lago.
    odillaOb n| Lei ci viene spesso?
    virgilioOb n| Ogni tanto.
    | Virgilio porta su la posta, il sale e, di rado, le persone. Parla poco, e guarda sempre il mulo.
    odillaOb n| Al Vocabolario arrivano le loro lettere. Guardi qui. «Gentili signori, vi mandiamo il», e poi niente. Uno spazio. «Spero che la vostra», spazio, «stia meglio».
    virgilioOb n| Forse avevano fretta.
    odillaOb d| Non sono macchie. Non sono cancellature. Qualcuno ha lasciato il posto, perché sapeva che lì ci andava *qualcosa*.
    @wait 500
    virgilioOb n| Lei quanti anni ha, signorina?
    odillaOb s| Trentuno. Perché?
    virgilioOb n| Così.
    | Il mulo si ferma da solo. Conosce il punto.
    @emote virgilioOb …
    virgilioOb n| Senta. Se domattina vuole tornare giù, io sono qui. Se vuole tornare giù anche *adesso*, io sono qui lo stesso.
    odillaOb f| Sono appena arrivata.
    virgilioOb t| Sì. Lo dice sempre.
    odillaOb s| Chi?
    virgilioOb n| ...La gente.`); await C.fade(1, 1200); await C.card('Il paese che dimentica', 'Sottovoce, primo giorno', 3400);
}
export async function arrivo(C) {
  await palco(C, 'arrivo'); C.music('villaggio'); await C.fade(0, 1000);
  await P(C, `emilioOb f| Benvenuta! Benvenuta. Emilio, sindaco. Lei dev'essere la signorina del Vocabolario.
    odillaOb n| Odilla Serra. Siete stati voi a scriverci?
    emilioOb n| Noi scriviamo sempre. È leggere che ci viene male.
    @> walk ritaOb 17.6 16.4 50
    ritaOb s| Oh! È tornata la maestra!
    @wait 400
    odillaOb n| Mi scusi? È tornata la...?
    ritaOb n| La maestra.
    | Odilla vede le labbra muoversi. La parola c'è, perché tutti la sentono. A lei arriva un rumore bianco, lungo sette lettere.
    odillaOb s| Ecco. *Questo*. È proprio quello che sono venuta a studiare. Può ripeterla?
    @emote emilioOb …
    emilioOb t| Rita. Va' a vedere il forno.
    ritaOb n| Ma è la m...
    emilioOb d| Il forno, Rita.
    @walk ritaOb 11 15 60
    odillaOb n| Che cosa mi ha chiamato?
    emilioOb n| Niente. Una parola che abbiamo perso. Ne perdiamo tante. La sera va via qualcosa, la mattina non lo sappiamo più. Non fa male, sa? È come quando smette un rumore.
    odillaOb d| Mi serve parlare con tutti.
    emilioOb n| Faccia pure. Quando ha finito venga da me, che poi sale la nebbia. E, signorina... la casa in fondo, quella grande. È pericolante.`);
  C.obj(obiettivo());
}

// ---------------------------------------------------------------- La gente, giorno per giorno
export async function ghiaccio(C) {
  if (await C.choose('Ilario è in mezzo al lago, e intorno a lui la nebbia si muove.', ['Vai a prenderlo', 'Non adesso'])) return 0;
  await C.battle('ghiaccioOb'); set('ghiaccioOb'); await P(C, `ilarioOb f| Che corsa! Perché mi tirate per la giacca?
    | A riva, Fausta gli gira un pezzo di rete intorno alla vita e lo lega alla staccionata, come una barca.
    faustaOb n| Non sa di che cosa deve stare attento. Allora ci sta attenta la rete.
    | In tasca Ilario ha un galleggiante rosso. Lo guarda, non lo riconosce, e lo regala a Odilla.`); C.give('galleOb', 1); C.obj(obiettivo());
}
export const VOCI31 = {
  virgilio: () => [
    `virgilioOb n| Il mulo resta attaccato. Per abitudine.
      odillaOb n| Che abitudine?
      virgilioOb n| Di solito si riparte in fretta.`,
    `virgilioOb n| Stanotte il mulo non ha dormito. Guardava la casa grande.
      odillaOb n| E lei?
      virgilioOb n| Io guardavo il mulo.`,
    `| Le redini sono arrotolate, le ruote bloccate con due sassi. Il carro ha l'aria di uno che si è tolto le scarpe.
      odillaOb n| Non si riparte in fretta?
      virgilioOb n| Stavolta no.`,
    `virgilioOb n| Se non torniamo, il mulo sa la strada.
      odillaOb n| E noi?
      virgilioOb n| Noi l'abbiamo sbagliata due volte. Adesso la sappiamo anche noi.`][giorno() - 1],
  rita: async C => {
    if (giorno() === 1) return giri('ritaOb1', `ritaOb f| Prenda, prenda. Pane di segale. Lei lo voleva sempre con la crosta.
      odillaOb s| Io non sono mai stata qui.
      ritaOb n| Ah, no? Eppure la mano mi è andata da sola a cercare la crosta.`, `ritaOb n| Ogni anno, a dicembre, faccio una torta piccola. Una sola, con le candeline. Non so perché. La metto lì e la guardo. Poi la do ai passeri.`)(C);
    if (saputi().includes('betta')) return P(C, `ritaOb t| Nove candeline. Non le avevo mai contate.`);
    if (persa('pane')) return P(C, `| Rita sta davanti al forno spento con le mani infarinate. Le guarda, prima una e poi l'altra.
      ritaOb t| Ero venuta qui a fare una cosa. La faccio da trent'anni. Lei sa che cosa?
      odillaOb t| Il pane, Rita.
      ritaOb s| Il che?
      | Odilla glielo ripete quattro volte. È come versare acqua sul vetro.`);
    await P(C, `ritaOb n| Stamattina il pane è venuto bene. E ho fatto la torta, che è il mese.
      odillaOb n| Quella con le candeline. Quante?
      ritaOb n| Nove. Sempre nove. L'anno prossimo sempre nove.
      odillaOb n| E che cosa c'è scritto sopra?
      ritaOb s| Scritto? Niente. Lo zucchero mi cade, e...
      | Lo zucchero, sulla torta, è caduto in forma di lettere. Cinque. Rita ci passa sopra il dito ogni anno, e non le ha mai lette.
      ritaOb t| «Betta». C'è scritto *Betta*. Signorina, chi è Betta? Perché mi si piegano le gambe?`); await nome(C, 'betta'); if (!F('paneOb')) { set('paneOb'); C.give('pozione', 3); }
  },
  lello: async C => {
    if (giorno() === 1) return giri('lelloOb1', `lelloOb n| Faccio sedie. Mi vengono piccole.
      odillaOb n| Piccole quanto?
      lelloOb n| Così. Ci si siede un gatto. Eppure il gatto non ce l'ho.`, `lelloOb n| In paese non nasce nessuno da dodici anni. Le mie sedie le compra il sindaco, e poi le brucia. Tutti e due facciamo finta di niente.`)(C);
    if (saputi().includes('dino')) return P(C, `lelloOb t| Un metro e undici. Cresceva di quattro dita l'anno. Me lo ricordo adesso, che cresceva.`);
    if (persa('porta')) return P(C, `lelloOb n| Sono uscito stamattina, e adesso non so più da dove.
      | Dietro di lui c'è la sua casa. Quattro muri, un tetto. Nel punto in cui ieri c'era un'apertura, Odilla vede altro muro. Ci passa la mano: legno, un cardine, una maniglia. Non riesce a pensarla intera.
      lelloOb t| Sullo stipite c'era una cosa. Una cosa importante. Con le tacche.`);
    await P(C, `lelloOb n| Venga dentro, che fa freddo. Attenta allo stipite, ci sono le tacche.
      odillaOb n| Quali tacche?
      | Sul legno della porta, a matita, ci sono sette righe, una sopra l'altra. La più alta arriva alla cintura di Odilla. Accanto a ogni riga un anno. Accanto all'ultima, un nome.
      lelloOb n| Le vedo ogni giorno. Pensavo che servissero per le sedie.
      odillaOb t| «Dino. Un metro e undici.»
      | Lello mette la mano aperta nell'aria, sopra la tacca, come si fa su una testa. La mano sa già l'altezza.
      lelloOb t| Ah. *Per lui*, erano.`); await nome(C, 'dino');
  },
  ilario: async C => {
    if (giorno() === 1) return giri('ilarioOb1', `ilarioOb n| Pesco dalla riva. Sul lago non ci vado.
      odillaOb n| È ghiacciato bene. Terrebbe un carro.
      ilarioOb a| Lo dicono sempre.
      @wait 400
      ilarioOb n| Non so perché mi sono arrabbiato. Mi scusi.`, `ilarioOb n| Ho paura del ghiaccio come altri hanno paura dei cani. Solo che un cane, almeno, una volta mi ha morso.`)(C);
    if (saputi().includes('piero')) return P(C, `ilarioOb t| L'avevo fatto io, il buco. Per i persici. Ci avevo messo una bandierina rossa. O forse no. Forse ho pensato: ce la metto dopo.`);
    if (persa('paura')) return P(C, `| Ilario cammina sul lago, tranquillo, con le mani in tasca. Va avanti e indietro. Saluta.
      ilarioOb f| Venga! Si sta benissimo! Non capisco perché non ci venivo!
      | Il ghiaccio, sotto di lui, fa un rumore di vetro lungo. Lui non si volta neanche.
      odillaOb t| Ilario, torni a riva. C'era una cosa che doveva dirmi.
      ilarioOb f| Non mi pare. Mi sento così leggero!`), F('ghiaccioOb') ? 0 : 'ghiaccio';
    await P(C, `ilarioOb n| Stanotte mi è tornata più forte. La paura. Mi ha svegliato, e avevo in mano questa.
      | Una canna da pesca. È lunga mezzo metro.
      odillaOb n| È per un bambino.
      ilarioOb t| L'ho fatta io, si vede dai nodi. E sul manico ho inciso *Piero*. Mio nipote? Ho un nipote?
      | Guarda il lago. Le ginocchia gli cedono, e si siede nella neve.
      ilarioOb t| È per lui che non ci vado. Non ho paura del ghiaccio. Ho paura di quello che *so*.`); await nome(C, 'piero');
  },
  emilio: async C => {
    if (giorno() === 1) { if (!S.met.umaOb1) return P(C, `emilioOb n| Ha già finito?
      odillaOb n| Quasi. Al pozzo c'è una bambina che disegna, e non le ho ancora chiesto niente.
      @wait 500
      emilioOb s| Una bambina.
      odillaOb n| Sì. Perché?
      emilioOb t| ...No, niente. Vada. Le chieda.`); if (await C.choose('Hai parlato con chi volevi?', ['Sì, sono pronta', 'Ancora un momento'])) return; return 'sera'; }
    if (giorno() === 2) {
      if (saputi().includes('checco')) return P(C, `emilioOb t| Non canti più quella cosa, per favore. Non davanti a me.`);
      if (persa('canzone')) return P(C, `emilioOb n| Buongiorno. Dormito bene?
        | Muove le labbra. Batte il piede. Un, due, tre, un, due. Poi si ferma, confuso, come davanti a una scala con un gradino in meno.
        emilioOb n| Mi scusi. Avevo una cosa, qui, che faceva compagnia.`);
      await P(C, `| Emilio sistema dei fogli e canticchia. È una canzone da conta, di quelle per scegliere chi sta sotto.
        odillaOb n| Com'è, che fa?
        emilioOb n| Questa? Una sciocchezza. «Uno sul muro, due sul balcone, *Checco* va sotto e conta il...»
        @wait 600
        | Il sindaco smette. Il piede, da solo, continua a battere.
        odillaOb n| Chi è Checco?
        emilioOb t| Nessuno. È la rima.
        odillaOb n| Non fa rima con niente.
        emilioOb c| ...No. Era mio figlio che la cantava così. Ho un figlio che non sa fare le rime. *Signorina, che cosa mi sta facendo?*`); return nome(C, 'checco');
    }
    if (giorno() === 3) return 'patto';
    await P(C, `emilioOb t| Il ghiaccio l'ho misurato di nuovo, stanotte. In cento punti. Tiene.
      odillaOb n| È sicuro?
      emilioOb t| No. Ma questa volta gliel'ho detto.`);
  },
  matilde: async C => {
    if (giorno() < 3) return giri('matildeOb1', `matildeOb n| Lavoro a maglia. Mi tiene calma.
      odillaOb n| È bella. È corta.
      matildeOb n| Sì. Arrivata lì, le mani si fermano. Ne ho un baule pieno. Trenta. Tutte corte uguali.`, `matildeOb n| Rosso. Lo compro sempre rosso. Così se si allontana la vedo.
      odillaOb n| Se si allontana chi?
      matildeOb s| ...Chi che cosa, cara?`)(C);
    if (saputi().includes('lucia')) return P(C, `matildeOb t| Un collo così sottile. Me la chiudeva sempre lei, sa? Diceva: faccio io, tu stringi.`);
    if (persa('sciarpa')) return P(C, `| Matilde disfa. Tira il filo, e una riga dopo l'altra il lavoro torna gomitolo.
      matildeOb n| Non so che cos'era. Era lunga, stretta, non serviva a niente.
      | Ne ha già disfatte undici. Il pavimento è rosso.`);
    await P(C, `odillaOb n| Matilde, quella sciarpa. La provi a me.
      matildeOb n| Le sta piccola.
      odillaOb n| Lo so. La provi.
      | Le mani della vecchia fanno il giro da sole. Poi, invece di annodare, si fermano a mezz'aria. Aspettano che un'altra mano, più bassa, prenda il capo.
      matildeOb t| Faceva lei il nodo. Lucia. «Faccio io, nonna.» *Lucia.*
      | Il nodo lo fa Odilla. È giusto che qualcuno lo finisca.`); await nome(C, 'lucia');
  },
  fausta: async C => {
    if (giorno() === 1) return giri('faustaOb1', `faustaOb n| Sono la guardia di notte. Di giorno dormo in piedi.
      | Ha le braccia scritte, dal polso alla spalla. Righe d'inchiostro sopra altre righe.
      odillaOb n| Posso leggere?
      faustaOb n| «La teiera è sul fuoco.» Vecchia. «Rita: ricordarle le candeline.» «NON andare via prima del cambio.» Questa la riscrivo ogni sera. Non so chi me l'ha detto. Credo io.`)(C);
  },
  faustaNome: async C => {
    if (saputi().includes('nella')) return P(C, `faustaOb t| Me la sono scritta sul palmo. Così, se stringo il pugno, la tengo.`);
    if (persa('ieri')) return P(C, `faustaOb n| Queste scritte sul braccio. Di chi sono?
      odillaOb t| Tue. Le hai scritte tu. Ieri, e l'altro ieri, e...
      faustaOb n| Io c'ero già, prima di stamattina?
      | Lo chiede senza spavento, da buona guardia. Si annota la risposta. Poi non sa dove metterla.`);
    await P(C, `faustaOb n| Ieri sera, per scrivere, ho lavato il gomito. Sotto c'era roba vecchia. Più vecchia dell'inchiostro.
      | È una cicatrice, sottile e storta. Ma le cicatrici non hanno le aste, e questa sì. Qualcuno, dodici anni fa, ha avuto tanta paura di dimenticare da non fidarsi della penna.
      odillaOb t| «Nella».
      faustaOb t| Mia figlia aveva sette anni, e io quel giorno ero di guardia. Me ne sono andata un quarto d'ora prima. C'era il pane caldo.
      @wait 500
      faustaOb d| Non mi dica niente. Lo scriva. Lei che ha la carta.`); await nome(C, 'nella');
  },
};

// ---------------------------------------------------------------- 1. La prima sera
export async function sera(C) {
  await C.fade(1, 700); await palco(C, 'sera'); C.music('varco'); await C.fade(0, 1000);
  await P(C, `emilioOb n| Eccola. Puntuale.
    | Viene dal lago. Non sale: cammina. È bianca, alta come le case, e dove passa si sente un bisbiglio fitto fitto, come una classe quando chi insegna è uscito un momento.
    odillaOb s| Sta... *parlando?*
    emilioOb n| Entri in casa, signorina. Prende solo le parole. Se una resta fuori, però, prende quello che trova.
    @> walk faustaOb 20.6 16.2 90
    faustaOb a| Sindaco! Dentro! Ce ne sono quattro, sul molo!
    virgilioOb d| Il mulo. Ho lasciato fuori il mulo.
    odillaOb d| Vengo con voi.
    faustaOb n| E con che cosa combatte?
    | Odilla ha un vocabolario di quattro chili, con gli angoli di ottone.
    odillaOb d| Con questo.`);
  await C.battle('sillabeOb'); await palco(C, 'dopoSera'); await C.fade(0, 500);
  await P(C, `faustaOb n| Non male, per una che sta alla scrivania.
    odillaOb s| Quando le ho colpite hanno detto delle sillabe. «Pa». «Re». Sono *pezzi*. Se si potessero rimettere in fila...
    virgilioOb n| Signorina. Con chi parlava, prima? Vicino al pozzo.
    odillaOb n| Con la bambina. Uma.
    @wait 500
    | Virgilio guarda Fausta. Fausta si guarda le braccia, in cerca di qualcosa, e non la trova.
    virgilioOb t| Ah.
    faustaOb n| Stanotte ne vanno via cinque. Le sento già che ballano. Lei ha inchiostro?
    odillaOb n| Poco.
    faustaOb n| Allora scelga bene. Quello che scrive, resta. Quello che non scrive... domattina non saprà nemmeno di averlo perso.`);
  await C.fade(1, 700); await notte(C, 1);
}
export async function mattina(C, n) {
  S.flags.capOb = n; await C.card(['', 'Secondo giorno', 'Terzo giorno', 'Quarto giorno'][n - 1], 'Sottovoce', 2600);
  await palco(C, 'mattina'); C.music(n === 4 ? 'triste' : 'villaggio'); await C.fade(0, 900); const via = Object.keys(PAROLE).filter(k => PAROLE[k].notte === n - 1 && persa(k)), manca = via.map(k => righe(k.length)).join(' e ');
  if (n === 2) await P(C, `| La nebbia si è ritirata. Il paese è uguale a ieri. Manca qualcosa, come quando in una fotografia hanno tolto un quadro dal muro.
    odillaOb n| Erano cinque parole. Le avevo lette tutte. Adesso sul foglio ce ne sono tre, e due righe: ${manca}. So che c'era qualcosa. Non so *che cosa*.
    faustaOb n| Lei almeno vede le righe. Noi nemmeno quelle.
    virgilioOb n| Il mulo è attaccato, signorina. Se vuole.
    odillaOb d| Non ho finito. Ho appena cominciato.
    | Vicino al pozzo c'è Uma, che disegna per terra col gesso. Quadrati, uno dopo l'altro. Sette.`);
  if (n === 4) await P(C, `| La nebbia, questa mattina, non si è ritirata. Sta sul lago, bassa, e aspetta.
    | Sul foglio, due righe: ${manca}.
    faustaOb n| Vengo anch'io. Fino al cambio. E dopo il cambio.
    ritaOb n| Prendete. Non so dove andate, ma ci si va con qualcosa nello stomaco.
    | Vicino al pozzo, oggi, non c'è nessuno. I quadrati di gesso vanno verso il lago.`);
  if (n === 3) await P(C, `faustaOb n| Allora. Lei stanotte ha dormito vestita, col libro in braccio.
    odillaOb t| Quel registro è scritto con la mia mano.
    faustaOb n| Sì.
    odillaOb a| Lo *sapevate?*
    faustaOb t| Io no. Io so quello che ho sul braccio. Il sindaco, invece... quello ha una faccia che non dimentica niente. Fa finta.
    | Sul foglio, due righe: ${manca}.
    odillaOb d| Prima gli altri, finché si ricordano. Poi Emilio.`);
  await doni(C, n); C.obj(obiettivo());
}
export const obiettivo = () => ['Parla con la gente di Sottovoce, poi con il sindaco Emilio', F('umaOb2') ? 'Entra nella casa grande con Uma, quando hai finito con gli altri' : 'Cerca chi ricorda ancora qualcosa. Uma ti aspetta al pozzo', 'Parla con chi puoi, poi fatti dire la verità da Emilio', 'Raggiungi Uma sulla riva del lago'][giorno() - 1];
// Certe parole, se ci sono ancora, al mattino portano qualcosa
async function doni(C, n) {
  const ha = k => salve().includes(k);
  if (n === 2 && ha('fuoco')) { await P(C, `faustaOb f| Il fuoco è rimasto acceso tutta la notte. Da solo! Ci ho scaldato queste. Una è bruciata. È la mia.`); C.give('tisana', 2); }
  if (n === 3 && ha('grazie')) { await P(C, `lelloOb n| Signorina. Volevo dirle una cosa, e stamattina ho ancora la parola per dirla. Grazie.\n| Le mette in mano una matita. È consumata fino a metà, e ha la forma del suo orecchio.`); C.give('mattaOb', 1); }
  if (n === 3 && ha('casa')) { await P(C, `| Davanti alla stanza sopra il forno c'è un cesto. C'è un biglietto: «A casa si mangia». Nessuno l'ha firmato. Sa di segale.`); C.give('pozione', 3); }
  if (n === 4 && ha('domani')) { await P(C, `matildeOb n| Tenga. Per domani.\nodillaOb n| Non so se domani...\nmatildeOb f| Io ho detto domani. Lei torna, e mi ridà la boccetta.`); C.give('pozione2', 3); }
}

// ---------------------------------------------------------------- 2. La casa del gesso
export async function scuola(C) {
  if (!F('umaOb2')) return P(C, `| Una casa grande, coi vetri rotti. Odilla sa che dovrebbe avere un nome. Le si ferma in bocca, come una caramella.
    faustaOb n| Io qui non ci entro. Non so perché. Mi si chiudono le gambe.
    | Vicino al pozzo c'è qualcuno che potrebbe accompagnarla.`), 0;
  if (await C.choose('Entri nella casa grande con Uma? Da lì si torna a notte fatta.', ['Entra', 'Non ancora'])) return 0;
  await C.fade(1, 700); await palco(C, 'scuola'); C.music('cella'); await C.fade(0, 1200);
  await P(C, `| Dentro è una stanza sola. C'è una stufa. C'è una lavagna. Ci sono sette sedie piccole, e nessuna è caduta.
    virgilioOb t| Signorina. Usciamo.
    odillaOb n| È strano. Ci sono sette gradini, e io li ho saliti senza guardare.
    umaOb n| Tu stavi là.
    | Indica la cattedra. Odilla ci va. Il cassetto si apre solo se lo si solleva un po' a sinistra. Lei lo solleva un po' a sinistra.
    @wait 600
    odillaOb s| ...
    faustaOb a| Dietro di voi!
    | La polvere di gesso, sulla lavagna, si stacca tutta insieme.`);
  await C.battle('lacuneOb'); await palco(C, 'registro'); C.music('triste'); await C.fade(0, 700);
  await P(C, `| Nel cassetto c'è un registro di classe. La copertina è umida. Dentro ci sono sette righe, e la nebbia le ha mangiate tutte: sette strisce bianche.
    | Sotto, però, c'è una firma. E accanto alle strisce ci sono i voti, le assenze, le note. «Ride troppo, ma ha ragione.» «Oggi ha scritto il suo nome da solo.»
    odillaOb n| Bella grafia. Ordinata. Rotonda. Una grafia fatta per...
    @wait 900
    | Odilla prende il suo vocabolario. Lo apre. Lo mette vicino al registro.
    @sfx bell
    odillaOb s| È la mia.
    virgilioOb t| Sì.
    odillaOb s| Questa l'ho scritta *io*. Dodici anni fa. Io dodici anni fa ero... dove ero, dodici anni fa? Virgilio. Dove mi ha trovata?
    virgilioOb t| Sulla strada. Di notte. Senza scarpe. Mi ha chiesto se andavo giù. Io andavo giù.
    odillaOb a| E non me l'ha *detto?*
    virgilioOb t| Gliel'ho detto. Due volte.
    @wait 700
    odillaOb s| Due...
    virgilioOb t| Guardi in fondo al suo libro. Dietro la copertina.
    | Dietro la copertina, incollato dal tempo, c'è un foglio. Due righe. Due date, lontane quattro anni. Tutte e due nella sua grafia.
    | «Non tornare a Sottovoce. O.»
    | «Sei tornata. Non farlo più. O.»
    @wait 900
    virgilioOb t| È la terza volta che la porto su.`);
  await C.fade(1, 1600); await C.wait(500); await notte(C, 2);
}

// ---------------------------------------------------------------- 3. Il patto
export async function patto(C) {
  if (await C.choose('Emilio ti guarda. Sa già perché sei qui.', ['«Adesso mi dica tutto.»', 'Prima gli altri'])) return 0;
  await C.fade(1, 600); await palco(C, 'patto'); C.music('consiglio'); await C.fade(0, 900);
  await P(C, `emilioOb c| Avevo scritto una lettera, per il giorno che lo avrebbe chiesto. Poi ho perso la lettera. Poi la parola «lettera», per un anno intero.
    odillaOb d| Chi sono io?
    emilioOb t| La nostra maestra.
    @wait 600
    | Questa volta la sente.
    @sfx bell`); set('sannoOb'); C.save(); await P(C, `odillaOb s| ...Maestra.
    | Sette lettere. Le entrano in bocca una alla volta, e pesano come sedie.
    emilioOb t| Aveva diciannove anni. Era venuta su con sua sorella, che ne aveva otto, perché giù non c'era nessun altro. In classe erano in sette.
    faustaOb t| Sindaco. Basta così.
    emilioOb d| No. Dodici anni di «basta così».
    emilioOb t| L'ultimo giorno prima delle vacanze voleva insegnare la parola *ghiaccio*. Diceva che una parola va toccata. Mi ha chiesto se il lago teneva. Io ero andato a misurarlo la settimana prima. Ho detto di sì.
    ilarioOb t| E io ci avevo fatto un buco. E non l'ho detto a nessuno.
    faustaOb t| E io dovevo essere sul molo.
    @wait 800
    | Nessuno finisce la frase. Non è che manchi una parola. Questa volta ci sono tutte.
    emilioOb t| La portarono fuori in tre. Solo lei. Lei gridava sette nomi, uno dopo l'altro, e ricominciava. Un giorno, due giorni. Una notte siamo andati al lago, tutti quanti, e abbiamo chiesto a qualunque cosa ci fosse lì sotto: *prendila. Prendi quella parola.* Così smette. Così smettiamo.
    odillaOb t| Quale parola?
    emilioOb t| Non lo so più. È quello, il patto. Ma lo ha tenuto troppo bene. Senza quella parola, il dolore non ha più avuto dove stare. E lei, là sotto, ha continuato a prenderne altre, per riempire il buco.
    odillaOb s| E io sono tornata.
    emilioOb t| Due volte. Arrivava qui, capiva, andava al lago, e la notte dopo la trovavamo sulla strada. Senza scarpe.
    @sfx quake ; shake .5
    faustaOb a| È giorno pieno. *Di giorno non viene mai!*
    ilarioOb s| Il molo! Guardate il molo!`);
  const senza = persa('amico'); if (senza) await P(C, `| Virgilio è già sul carro. Ha le redini in mano. Guarda Odilla come si guarda una passeggera.
    virgilioOb n| Signora, io ho finito il giro. Conosce qualcuno, qui, che la possa accompagnare?
    odillaOb t| ...Lei. Conosco lei.
    virgilioOb n| Mi dispiace. Non mi viene in mente perché dovrei.`);
  await C.battle(senza ? 'biancoDueOb' : 'biancoOb'); await palco(C, 'dopoBianco'); C.music('triste'); await C.fade(0, 700);
  await P(C, `| Il Bianco si disfa sul ghiaccio. Restano solo dei graffi, lunghi, come le righe di un quaderno.
    faustaOb n| Quello non era lei. Era solo la mano.
    odillaOb d| Allora domani vado dal resto.
    ${senza ? `virgilioOb n| Signora. Ho visto da lontano che ne aveva bisogno, e il mulo non voleva partire. ...Io la conosco?
    odillaOb f| Mi ha portata giù tre volte. Sempre scalza.
    virgilioOb t| Allora la riporto su anche domani.` : `virgilioOb d| Domani andiamo.
    odillaOb t| Le altre volte mi ha accompagnata?
    virgilioOb t| Le altre volte l'ho aspettata sulla strada. Mi sembrava più gentile. *Non lo era.*`}
    @emote odillaOb …
    odillaOb t| Emilio. Mia sorella. Come si chiamava?
    | Il sindaco apre la bocca. La chiude.
    emilioOb t| Quello non se l'è mai fatto dire. Nemmeno le altre volte. Diceva: «Lo devo trovare io».`);
  await C.fade(1, 900); await notte(C, 3);
}

// ---------------------------------------------------------------- 4. Il lago
export async function riva(C) {
  if (await C.choose('Uma aspetta sul ghiaccio. Oltre questo punto non si torna indietro.', ['Prendile la mano', 'Un momento'])) return 0;
  await C.fade(1, 700); await palco(C, 'riva'); C.music('bianca'); await C.fade(0, 1200);
  await P(C, `virgilioOb n| Signorina. Io non vedo nessuno.
    odillaOb n| Lo so.
    faustaOb n| Ma lei le sta tenendo la mano.
    odillaOb t| Sì. È fredda.
    @wait 500
    umaOb n| Hai paura?
    odillaOb t| Tantissima.
    umaOb f| Bene. L'altra volta non ne avevi. Ti sei dimenticata anche quella, e sei andata troppo in fretta.`);
  if (vale('sorella')) { await P(C, `| Odilla si inginocchia. Ha davanti un naso che non somiglia al suo, e gli occhi di sua madre.
    odillaOb t| C'è una parola che non ho lasciato andare. Non sapevo perché.
    umaOb n| Quale?
    odillaOb t| *Sorella.*
    @wait 700
    umaOb s| ...
    umaOb t| Ce ne hai messo, di tempo.
    @passo umaOb odillaOb .8
    | La bambina le butta le braccia al collo. Pesa come la neve su un ramo. Virgilio, che non vede niente, si toglie lo stesso il cappello.
    odillaOb t| *Uma.* Ti chiamavi Uma. Ti chiami Uma.`); await nome(C, 'uma'); }
  else await P(C, `| Odilla la guarda. C'è qualcosa, in quel naso. In quegli occhi. Una parola che le sta sulla lingua, di sette lettere, e non viene.
    odillaOb t| Tu per me sei... tu sei la mia...
    umaOb t| Non fa niente.
    odillaOb t| *Fa*, invece. Ieri sera ce l'avevo davanti, e ho scritto un'altra cosa.
    umaOb n| Magari ti torna là sotto. Vieni.`);
  await C.fade(1, 1200); await palco(C, 'fondo'); C.music('sogno'); await C.fade(0, 1600);
  await P(C, `| Sotto il ghiaccio non c'è acqua. Ci sono parole. Dodici anni di parole, posate una sull'altra come foglie: *cucchiaio*, *compleanno*, *cugino*, *presto*.
    | In mezzo ci sono sette sedie piccole. E una cosa grande, bianca, china, che le guarda. Non ha la bocca.
    faustaOb s| È lei. È la Muta.
    odillaOb n| Sta facendo la guardia.
    | La Muta alza la testa. Quando non si ha la bocca, per parlare bisogna usare quello che dicono gli altri. Così parla con la voce di Odilla.
    | «*Prendila*», dice. «*Prendila. Così smette.*»
    odillaOb t| L'ho detto io, vero?
    umaOb n| Lo avete detto tutti. Ma tu piangevi più forte.
    odillaOb d| Sono venuta a riprendermela.
    | La Muta si mette davanti alle sedie. Lo fa come lo farebbe una maestra.`);
  await C.battle('mutaOb'); await fine(C);
}

// ---------------------------------------------------------------- La fine
export async function fine(C) {
  await palco(C, 'sedie'); C.music('memoria'); await C.fade(0, 1200); const n = saputi().length;
  await P(C, `| La Muta non è morta. È seduta. È troppo grande per la sedia, e ci sta lo stesso.
    | Apre le mani. Dentro c'è la prima parola, quella del patto. È piccola. Ha i bordi consumati, come un gettone.
    umaOb n| Se la prendi, torna a tutti. Fa male a tutti. Se la lasci, continua così.
    odillaOb t| E se la prendo solo io?
    | Uma ci pensa. È una domanda che le altre volte non aveva fatto.
    umaOb t| Allora pesa solo a te.
    ${vale('colpa') ? `odillaOb n| *Colpa*. Questa ce l'ho ancora. L'ho tenuta stretta fino a qui sotto. Ha un buco in mezzo: ci manca di chi è.` : `| Odilla cerca il nome di quel peso che ha sullo stomaco. Non lo trova. Peccato: sarebbe stato più facile guardarlo.`}`);
  const L = ['Lasciarla lì. Che nessuno pianga più', n >= BASTANO ? 'Riprenderla, e dire i nomi a voce alta' : `Riprenderla, e dire i nomi a voce alta (ne sai ${n}: ne servono ${BASTANO})`, 'Tenerla per sé, e non dirlo a nessuno']; let r;
  for (;;) { r = await C.choose('La parola aspetta nella mano della Muta.', L); if (r !== 1 || n >= BASTANO) break; await P(C, `| Odilla apre la bocca per cominciare l'appello. Ne ha ${n === 0 ? 'in mente nemmeno uno' : n === 1 ? 'uno solo' : n}. Guarda le sedie degli altri, e non sa chi chiamare.
    odillaOb t| Non posso dirne la metà. Non a loro.`); }
  S.flags.fineOb = r; await [foglio, appello, sola][r](C); await chiude(C, r);
}
async function foglio(C) {
  await P(C, `odillaOb t| Stanno bene, lassù. Rita fa il pane. Matilde fa la maglia. Io sono... brava, nel mio lavoro.
    umaOb n| Sì.
    odillaOb t| Che cosa ci guadagna, qualcuno, se glielo ridò?
    | Uma non risponde. Le chiude le dita, una a una, sulla mano vuota.
    umaOb t| Mettiti le scarpe, stavolta.`); await C.fade(1, 2200); await palco(C, 'stradaFine'); C.music('brina'); await C.fade(0, 1600);
  await P(C, `| Sulla strada che scende c'è una donna con un libro in braccio. Ha le scarpe. È già qualcosa.
    virgilioOb t| Signorina. Va giù?
    odillaOb f| Oh, sì, che fortuna! Non so come sono finita quassù. Lei ci viene spesso?
    @wait 700
    virgilioOb t| Ogni tanto.
    | Il carro si muove. Odilla apre il vocabolario, per abitudine. Dietro la copertina c'è un foglio con due righe. Le legge. Aggrotta la fronte. Prende la matita.
    odillaOb n| Che strano. È la mia grafia.
    | Ne scrive una terza. Poi ci ripensa, e la cancella. Ne scrive un'altra.
    @wait 700
    | «*Torna. O.*»
    odillaOb n| Senta. Come si chiama, quel paese?
    | Virgilio tira le redini. Il mulo, che conosce il punto, si ferma.
    virgilioOb f| ...Gliel'ho mai detto, che lei è testarda?`);
}
async function appello(C) {
  const L = Object.keys(NOMI), so = k => saputi().includes(k);
  await P(C, `| Odilla prende la parola. Non la dice subito. Prima va alla cattedra, che là sotto non c'è, e si mette dove dovrebbe essere.
    odillaOb d| Buongiorno, ragazzi. Facciamo l'appello.
    @wait 500
    ${L.filter(so).map(k => ({ betta: `odillaOb n| Betta.\n| «*Presente!*» Ha la bocca piena. L'ha sempre avuta.`, dino: `odillaOb n| Dino.\n| «*Presente.*» Si alza in punta di piedi, per sembrare un metro e dodici.`, piero: `odillaOb n| Piero.\n| «*Presente! Maestra, ne ho preso uno così!*»`, checco: `odillaOb n| Checco.\n| «*Presente, come sempre, come... tre!*» Non fa rima. Ridono tutti.`, lucia: `odillaOb n| Lucia.\n| «*Presente. Il nodo l'ho fatto io.*»`, nella: `odillaOb n| Nella.\n| «*Presente. La mamma dice che arriva subito.*»`, uma: `odillaOb t| ...Uma.\numaOb f| Presente.` })[k]).join('\n    ')}
    ${saputi().length < 7 ? `| ${7 - saputi().length === 1 ? 'Una sedia resta zitta. Odilla la guarda' : 'Due sedie restano zitte. Odilla le guarda'} a lungo.\n    odillaOb t| Non mi ricordo come ti chiami. Ma ci sei. *Ti ho visto. Presente.*` : `| Sette su sette. È la prima volta, in dodici anni, che il registro è pieno.`}
    @wait 700
    ${vale('addio') ? `odillaOb t| Adesso vi dico una cosa che quel giorno non vi ho potuto dire. *Addio*, ragazzi. Copritevi. Siete stati bravissimi.
    | Si alzano tutti insieme, con quel rumore di sedie. Uma è l'ultima. Le lascia in mano il gesso.` : `odillaOb t| Vorrei... c'è una cosa che si dice, quando si finisce. Non mi viene.
    umaOb n| Allora suona la campanella, no?
    @sfx bell
    | Si alzano tutti insieme, con quel rumore di sedie. Uma è l'ultima. Le lascia in mano il gesso.`}
    | Poi Odilla dice la parola. La prima. Quella del patto. È una parola normale, la sanno tutti.
    odillaOb t| *Morti.*
    @wait 1200`); C.flash(); C.sfx('crollo'); set('tornateOb'); await C.fade(1, 2400); await palco(C, 'piazza'); C.music('triste'); await C.fade(0, 1600);
  await P(C, `| A Sottovoce, quella mattina, hanno pianto in piazza. Tutti insieme. È durato tre giorni, e si sentiva fino a valle.
    ritaOb t| Betta voleva la crosta. Tutta la crosta. Io le dicevo: lasciane agli altri.
    lelloOb t| Le sedie non le bruciate più.
    emilioOb t| Maestra. Io avevo misurato in un punto solo.
    faustaOb t| Io ero al forno.
    ilarioOb t| Io non ho messo la bandierina.
    odillaOb t| E io li ho portati. Lo so. *Adesso lo so.* Ne prendiamo un pezzo per uno?
    | Il quarto giorno la nebbia non è salita. Il quinto qualcuno ha aggiustato i vetri della casa grande.`);
  await C.fade(1, 1400); await palco(C, 'scuolaFine'); C.music('speranza'); await C.fade(0, 1600);
  await P(C, `| Due inverni dopo. A Sottovoce sono arrivate tre famiglie, perché le case costano poco. In classe sono in quattro.
    | Sulle altre tre sedie non si siede nessuno. Nessuno l'ha vietato. I bambini hanno chiesto, e la maestra ha risposto.
    virgilioOb n| Il carro scende, signorina. Se vuole.
    odillaOb f| No, grazie. Ho lezione.
    virgilioOb f| Lo dico per abitudine.
    @wait 400
    | Odilla prende il gesso. È piccolo come un'unghia, e non finisce mai.
    odillaOb n| Allora. La parola di oggi è un po' lunga. L'ha inventata mia sorella. Ripetete con me: *croccamorbido*.`);
}
async function sola(C) {
  await P(C, `odillaOb d| Dalla a me.
    umaOb t| Tutta?
    odillaOb t| Sono la maestra. Se uno cade, lo tengo io. Quella volta non ci sono riuscita. Questa sì.
    | La parola le sta nel palmo. Odilla la mette in bocca, come una caramella, e la manda giù.
    @wait 900
    | Poi si piega in due. Ci mette molto, a raddrizzarsi. Nessuno, lì sotto, dice niente: hanno ancora buona educazione.`); const s = vale('sorella'); set('tornateOb');
  await P(C, `${s ? `umaOb t| Così però io resto solo tua.
    odillaOb t| Sì. Ti dispiace?
    umaOb f| No. Però ogni tanto parlane con qualcuno. Anche se non capisce.` : `umaOb t| Adesso ti è tornata, la parola? La mia?
    odillaOb t| ...*Sorella*. Mi è tornata adesso. Me ne torna una sola, e viene tutta insieme.`}`); C.flash(); await C.fade(1, 2200); await palco(C, 'piazza'); C.music('villaggio'); await C.fade(0, 1600);
  await P(C, `| La nebbia non è più salita. A Sottovoce hanno ricominciato a tenersi le parole, e in una settimana avevano già litigato per una siepe.
    ritaOb f| Pane fresco! Signorina, la crosta?
    odillaOb n| La crosta. Grazie, Rita.
    ritaOb n| Lo sa che quest'anno non mi è venuta voglia di fare la torta?
    @wait 700
    odillaOb t| ...La faccia lo stesso. Me la mangio io.
    | Al Vocabolario è arrivata una sua lettera di dimissioni. Non c'era nemmeno uno spazio bianco.
    | Tiene la casa grande, in fondo. L'ha riverniciata. Dicono che di sera, quando crede che non la senta nessuno, faccia una specie di elenco. Virgilio passa di lì ogni tanto. Non chiede.`);
  await C.fade(1, 1200); await palco(C, 'scuolaFine'); C.music('ninna'); await C.fade(0, 1400);
  await P(C, `virgilioOb n| Signorina. Io non so niente. E non voglio sapere.
    odillaOb n| Va bene.
    virgilioOb n| Però ho notato che apparecchia per otto. E mangiare da soli in otto, è triste.
    | Si toglie il cappello. Prende una delle sedie piccole. Ci si siede. Le ginocchia gli arrivano alle orecchie.
    virgilioOb n| Se uno di questi giorni le scappa un nome, io sono sordo da questo lato.
    @wait 900
    odillaOb t| ...*Dino*. Si metteva in punta di piedi.
    virgilioOb t| Ah sì? E quanto era alto?`);
}
async function chiude(C, r) {
  await C.fade(1, 2000); await C.card('Il paese che dimentica', storia('smemora').fini[r], 4800); chiudi('smemora', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ---------------------------------------------------------------- Al falò
CHATS.push(
  { id: 'obMulo', storia: 'smemora', t: 'Come si chiama il mulo', who: ['odillaOb', 'virgilioOb'], bond: 'carroOb', if: () => giorno() >= 2, get txt() { return buca(`odillaOb n| Come si chiama, il mulo?
virgilioOb n| Mulo.
odillaOb n| Non ha un nome?
virgilioOb n| Ce l'aveva. Una mattina sono sceso da qui, e non ce l'aveva più. Non gliene ho dato un altro: se poi se lo ricorda, resta male.
| Il mulo mastica. Ha l'aria di uno che lo sa benissimo.
odillaOb f| Provi a chiamarlo con tutte le parole che le vengono. Io le scrivo.
virgilioOb n| Tutte?
odillaOb n| Ne conosco ottantamila.
virgilioOb g| Allora si metta comoda.`); } },
  { id: 'obBraccia', storia: 'smemora', t: 'Quello che sta sulle braccia', who: ['odillaOb', 'faustaOb'], bond: 'rigaOb', if: () => giorno() >= 2, get txt() { return buca(`odillaOb n| Quando si lava, come fa a decidere che cosa togliere?
faustaOb n| Tolgo quello che non capisco.
odillaOb s| Ma è proprio quello, che bisognerebbe tenere!
| Fausta si guarda il polso. Ci sono tre parole sbiadite, che stamattina voleva sfregare via.
faustaOb n| «Lei ha le scarpe.» L'ho scritto otto anni fa, dall'altra volta. No: da *quale* altra volta?
odillaOb t| Lo tenga.
faustaOb n| Lo ripasso. È diverso.`); } },
  { id: 'obSedia', storia: 'smemora', t: 'Se le dico come va a finire', who: ['odillaOb', 'virgilioOb', 'faustaOb'], bond: 'carroOb', if: () => giorno() >= 3, get txt() { return buca(`odillaOb a| Due volte. Mi ha guardata due volte mentre non sapevo, e ha parlato del tempo.
virgilioOb t| La prima volta gliel'ho detto subito. È scesa dal carro e ha corso per sei chilometri, verso il lago.
odillaOb n| E la seconda?
virgilioOb t| La seconda gliel'ho detto piano. Ha corso piano.
faustaOb n| E stavolta?
virgilioOb t| Stavolta ho pensato: la porto, e sto zitto, e resto. Magari non è che non deve saperlo. Magari non deve saperlo *da sola*.
@wait 400
odillaOb t| ...Lei è un pessimo vetturino.
virgilioOb n| Lo dice anche il mulo.`); } });
