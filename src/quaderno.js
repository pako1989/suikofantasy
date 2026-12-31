// Il Quaderno: al posto del Diario di Aren, nelle storie a parte. Ogni storia mostra le sue pagine.
import { COSE as COSETC, K as KTC, via as viaTc } from './data/story32.js';
import { CARTE as CARTECB, strada as stradaCb } from './data/story34.js';
import { nomiDr, SEI as SEIDR, STAGIONI as STAGIONIDR, stagione as stagioneDr } from './data/story35.js';
import { REGGE as REGGEMU, saMu, OPERE as OPEREMU, fatta as fattaMu, gelati as gelatiMu, giornoMu } from './data/story36.js';
import { INDIZI38, MARI as MARI38, indizio as indizioFa } from './data/story38.js';
import { NOTE40 } from './data/story40.js';
import { FATTI as FATTI47, NASCOSTI, attoAs } from './data/story47.js';
import { POSTI } from './nascondi.js';
import { COSE46, giornoOt, vistoOt } from './data/story46.js';
import { frasi as frasiVn } from './data/story45.js';
import { COSE48, tappaDb, vistoDb } from './data/story48.js';
import { COSE49, FORME, giornoSk, vistoSk } from './data/story49.js';
import { MEZZE, STRISCE53, trovato, fattaDl, intera53 } from './data/story53.js';
import { COSE54, visto as vistoNs } from './data/story54.js';
import { COSE61, attoVu, vistoVu } from './data/story61.js';
import { COSE57, attoVq, vistoVq } from './data/story57.js';
import { attoKc, vistoKc, COSE58, pagina as taccuinoKc } from './data/story58.js';
import { attoSz, vistoSz, COSE59 } from './data/story59.js';
import { attoAo, vistoAo, COSE60 } from './data/story60.js';
import { attoTr, vistoTr, COSE62, FRASI62 } from './data/story62.js';
import { attoVt, vistoVt, COSE63, zitto } from './data/story63.js';
import { attoPn, vistoPn, COSE64 } from './data/story64.js';
import { attoCn, vistoCn, prove as proveCn, COSE65, PROVE65, NOMEF, faccia as facciaCn } from './data/story65.js';
import { attoPs, vistoPs, COSE66, REGISTRI } from './data/story66.js';
import { attoGg, vistoGg, COSE67 } from './data/story67.js';
import { attoOc, vistoOc, COSE68 } from './data/story68.js';
import { attoQr, vistoQr, riga, COSE69 } from './data/story69.js';
import { attoNc, vistoNc, COSE70 } from './data/story70.js';
import { attoSg, vistoSg, postiSg, COSE71 } from './data/story71.js';
import { attoMt, vistoMt, COSE72 } from './data/story72.js';
import { attoFp, vistoFp, COSE73 } from './data/story73.js';
import { attoFd, vistoFd, COSE74 } from './data/story74.js';
import { COSE56, SERE56, visto as vistoPa, luci as luciPa, GIA as GIA56 } from './data/story56.js';
import { COSE55, CLIENTI, visto as vistoUf, luci as luciUf } from './data/story55.js';
import { CASE52, ORDINE52, SCRICCHIOLII, messi, fatta } from './data/story52.js';
import { COSE51, TITOLI51, DARIO51, giornoEs, vistoEs, saEs } from './data/story51.js';
import { COSE50, REGOLE50, TUTTI50, attoFl, vistoFl, vivo, sai } from './data/story50.js';
import { COSE44, PENTOLE, giornoFs, vistoFs } from './data/story44.js';
import { COLLOQUI, SERE, dettoGf, borsaGf, giornoGf } from './data/story43.js';
import { COSE42, PISTE42, tappaRn } from './data/story42.js';
import { COSE41, VERBALI, giornoSl } from './data/story41.js';
import { RICORDI as RICORDILT, SERE as SERELT, POSTI as POSTILT, seraLt } from './data/story37.js';
import { NOTA33, saCheCrede, notte as notteLz } from './data/story33.js';
const F33 = k => S.flags[k];
import { PAROLE as PAROLEOB, NOMI as NOMIOB, giorno as giornoOb, persa as persaOb, nuove as nuoveOb, saputi as saputiOb } from './data/story31.js';
import { S } from './state.js';
import { ui, el, esc } from './ui.js';
import { RICORDI, ric, quanti } from './data/story6.js';
import { tappa } from './data/scene6.js';
import { ASSI, asso, BANDA } from './data/story7.js';
import { FATTI, BIGLIETTI, sa, carbone } from './data/story8.js';
import { MOMENTI, minuti } from './data/story9.js';
import { BALLE, SOSTE, SCAFO, CASSE, scafo, casse, passato, detta } from './data/story10.js';
import { FOGLI, foglio, quantiFogli, BASTANO } from './data/story13.js';
import { LETTERE, CARTOLINE, SAPERE, GIORNI, so, oggi, giorno, sett, fatte, cartolina, quante, BASTANO as CART } from './data/story14.js';
import { TIFO, tifa, tifo, BASTA } from './data/story15.js';
import { APPUNTI, nota, note, BASTANO as ANNO } from './data/story16.js';
import { CASI, cassa, saldo, chiuso, favore, indizio } from './data/story17.js';
import { SOGNI, TRACCE, SERRE, SONNO, sonno, traccia, quante as trovate, reso, giro } from './data/story18.js';
import { COPPIE, arrivata, mancata, coppie } from './data/story19.js';
import { COSE, dove, NOMI, saputo } from './data/story20.js';
import { PROVE, prova, SERATA, detto } from './data/story21.js';
import { TESTI, detta as resa, LETTI } from './data/story22.js';
import { INDIZI, meta1 } from './data/story23.js';
import { pub as pubSp, indizi as indiziSp, MACCHINE as MACCHINESP, INDIZI as INDIZISP } from './data/story26.js';
import { GUSTI as GUSTISP, PIENO } from './platea.js';
import { PAGINE as PAGINECU, GENTE27, visto as vistoCu, scritto as scrittoCu, dispensa as dispensaCu, nomeCosa as nomeCu } from './data/story27.js';
import { ora as oraTe, ORE28, COSE28, POSTI28, STATI as STATITE, visto as vistoTe, LISTA as LISTATE, perche as percheTe, quanti28 } from './data/story28.js';
import { OPERE as OPEREFB } from './data/story30.js';
import { su as suCv, otri as otriCv, MAX as MAXCV, NOMIP29, ALLA, GENTE29 as GENTECV, salvi as salviCv, aspettano as aspettanoCv, fatti as fattiCv, mancano as mancanoCv } from './data/story29.js';
import { giro as giroPo, date as datePo, DATE as DATEPO, TAPPE as TAPPEPO, ORE as OREPO, CALDO as CALDOPO, GIORNI as GIORNIPO } from './data/story25.js';
import { ORDINE, NOMIP, LUOGHI, bene, contenti, dove as dove5 } from './data/story24.js';
import { CHARS } from './data/chars.js';
import { Audio } from './audio.js';
import { conChi, pagina } from './chi.js';
import { pigri } from './diario.js';
const voci = L => L.map(([t, d]) => `<p><b>${esc(t)}</b><br>${esc(d)}</p>`).join('');
const PAGINE = {
  capitana(carta) {
    if (S.flags.calendario && !S.flags.cento) { const g = tappa()?.[0] ?? 0; carta('Il calendario', `<p>${g === 1 ? 'Manca un giorno.' : g ? `Mancano ${g} giorni.` : 'Non ci sono più quadratini.'}</p><div class="gessi" aria-hidden="true">${Array.from({ length: 90 }, (_, i) => `<i class="${i < 90 - g ? 'fatto' : ''}"></i>`).join('')}</div>`); }
    if (quanti() || S.flags.calendario) carta('Ricordi', (voci(Object.keys(RICORDI).filter(ric).map(k => RICORDI[k])) || '<p>Ancora nessuno. Si raccolgono nelle sere libere.</p>') + '<p style="opacity:.7">Ogni ricordo può aprire una risposta in più, quando conta. Le sere non bastano per tutti.</p>');
  },
  zaira(carta) {
    carta('Regole del mestiere', voci([['Uno', 'Mai rubare a chi ha meno di te.'], ...(S.flags.gilda ? [['Due', 'I debiti si pagano.']] : [])]));
    if (S.flags.gilda) carta('L\'elenco', voci(BANDA.map(k => S.roster[k] ? [CHARS[k].full, CHARS[k].bio] : [CHARS[k].role, 'Ancora da trovare.'])));
    if (S.flags.covo) carta('Assi nella manica', (voci(Object.keys(ASSI).filter(asso).map(k => ASSI[k])) || '<p>Ancora nessuno. Si preparano nelle sere prima del colpo.</p>') + '<p style="opacity:.7">Ogni asso può aprire una risposta in più, quando serve. Le sere non bastano per tutti.</p>');
    if (S.flags.dentro) carta('Il colpo', `<p>${S.flags.allarme ? `Volte in cui qualcuno si è insospettito: ${S.flags.allarme}` : 'Finora nessuno si è accorto di niente.'}</p>`);
  },
  nord(carta) {
    if (S.flags.fermo8) { const c = carbone(); carta('Carbone', `<p>${c === 1 ? 'Resta un sacco.' : `Restano ${c} sacchi.`}</p><div class="gessi" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i class="${i < c ? 'fatto' : ''}"></i>`).join('')}</div><p style="opacity:.7">Ogni accusa sbagliata fa perdere tempo, e il tempo si scalda a carbone.</p>`); }
    if (S.flags.fatti) carta('Fatti', voci(Object.keys(FATTI).filter(sa).map(k => FATTI[k])) + '<p style="opacity:.7">A chi racconta una bugia si mostra il fatto che la smentisce. Ce n\'è uno solo per ciascuno.</p>');
    if (S.flags.banchina) carta('Biglietti', voci(Object.keys(BIGLIETTI).filter(k => S.flags.forati?.[k]).map(k => BIGLIETTI[k])) || '<p>Ancora nessuno forato.</p>');
  },
  rotta(carta) {
    const tacche = (n, m) => `<div class="gessi" aria-hidden="true">${Array.from({ length: m }, (_, i) => `<i class="${i < n ? 'fatto' : ''}"></i>`).join('')}</div>`;
    if (S.flags.salpa) carta('La Malanotte', `<p><b>Scafo</b>: ${scafo()} su ${SCAFO}</p>${tacche(scafo(), SCAFO)}<p><b>Casse di medicine</b>: ${casse()} su ${CASSE}</p>${tacche(casse(), CASSE)}`);
    const R = Object.keys(SOSTE).filter(passato); if (R.length) carta('La rotta', voci(R.map(k => [SOSTE[k].t, SOSTE[k].d])));
    const B = Object.keys(BALLE).filter(k => detta(k) !== undefined); if (B.length) carta('Registro di bordo', B.map(k => `<p><b>${esc(BALLE[k].t)}</b><br><b style="color:var(--oro)">Com'è andata</b> ${esc(BALLE[k].vero)}<br><b style="color:var(--oro)">Come la racconterà</b> ${esc(BALLE[k].v[detta(k)][1])}</p>`).join(''));
  },
  corone(carta) {
    if (quantiFogli()) carta(`Fogli depennati: ${quantiFogli()} su ${Object.keys(FOGLI).length}`, voci(Object.keys(FOGLI).filter(foglio).map(k => FOGLI[k])) + `<p style="opacity:.7">Carta da pacchi, a sentire la Cancelleria. ${quantiFogli() >= BASTANO ? 'Quando sarà ora di decidere, peseranno.' : 'Ce ne sono altri in giro, dove uno userebbe della buona carta. Forse quando conta serviranno.'}</p>`);
  },
  borgo(carta) {
    if (!S.flags.visto) return; carta(GIORNI[giorno()], `<div class="gessi" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i class="${i < giorno() ? 'fatto' : ''}"></i>`).join('')}</div><p style="opacity:.7">Ogni lettera prende una giornata.${sett() > 1 ? ' La settimana ricomincia; quello che sai resta.' : ''}</p>`);
    carta(`Lettere consegnate: ${fatte()} su ${Object.keys(LETTERE).length}`, Object.keys(LETTERE).map(k => `<p><b>${oggi(k) ? '✓' : '·'}</b> ${esc(LETTERE[k])}</p>`).join('') + '<p>· Nome illeggibile</p>');
    const L = Object.keys(SAPERE).filter(so); if (L.length) carta('Taccuino', voci(L.map(k => SAPERE[k])));
    if (quante()) carta(`Cartoline: ${quante()} su ${Object.keys(CARTOLINE).length}`, voci(Object.keys(CARTOLINE).filter(cartolina).map(k => CARTOLINE[k])) + `<p style="opacity:.7">${quante() >= CART ? 'Forse meritano una risposta.' : 'Dina ne ha lasciate altre, in giro per il paese.'}</p>`);
  },
  torneo(carta) {
    if (tifo()) carta('Il tifo', `<div class="gessi" aria-hidden="true">${Object.keys(TIFO).map((_, i) => `<i class="${i < tifo() ? 'fatto' : ''}"></i>`).join('')}</div>` + voci(Object.keys(TIFO).filter(tifa).map(k => TIFO[k])) + `<p style="opacity:.7">${tifo() >= BASTA ? 'Gli spalti sono con voi. Quando conterà, si sentirà.' : 'Il pubblico si conquista anche fuori dall\'arena. Forse un giorno servirà.'}</p>`);
  },
  mostro(carta) {
    if (note()) carta(`Appunti: ${note()} su ${Object.keys(APPUNTI).length}`, voci(Object.keys(APPUNTI).filter(nota).map(k => APPUNTI[k])) + `<p style="opacity:.7">${note() >= ANNO ? 'C\'è tutto. Manca solo il coraggio di scriverlo.' : 'Guardare, chiedere, annotare. Chi li raccoglie tutti e non sbaglia diagnosi, alla fine, avrà una scelta in più.'}</p>`);
  },
  fantasmi(carta) {
    if (!cassa().length) return; const L = Object.keys(CASI).filter(k => chiuso(k) || S.flags.caso === k);
    if (L.length) carta(`Casi: ${L.filter(chiuso).length} su ${Object.keys(CASI).length}`, voci(L.map(k => [CASI[k].t, chiuso(k) ? favore(k) ? 'Chiuso. Dall\'altra parte sono contenti.' : 'Chiuso. In qualche modo.' : Object.entries(CASI[k].indizi).filter(([i]) => indizio(i)).map(([, v]) => v[1]).join(' ') || `${CASI[k].d} Nessun indizio, per ora.`])));
    carta(`Cassa: ${saldo()} corone`, voci(cassa().map(([t, n]) => [t, `${n > 0 ? '+' : ''}${n}`])) + '<p style="opacity:.7">Il registro è tenuto benissimo. Chi trova tutti gli indizi di un caso ha una scelta in più.</p>');
  },
  ricordi(carta) {
    const k = S.flags.lavoro; if (S.party.includes('quinto')) carta(`Sonno: ${sonno()} su ${SONNO}`, `<div class="gessi" aria-hidden="true">${Array.from({ length: SONNO }, (_, i) => `<i class="${i < sonno() ? 'fatto' : ''}"></i>`).join('')}</div><p style="opacity:.7">Ogni risposta sbagliata alla serratura disturba chi dorme. Al cuscino Osmano può cantare.</p>`);
    for (const q of Object.keys(SOGNI).filter(q => reso(q) || k === q)) carta(`${esc(SOGNI[q].t)}: ${trovate(q)} tracce su ${Object.keys(TRACCE[q]).length}`, voci(Object.keys(TRACCE[q]).filter(t => traccia(q, t)).map(t => TRACCE[q][t])) + `<p style="opacity:.7">${reso(q) ? reso(q) === 2 ? 'Ricordo restituito, nel modo giusto.' : 'Ricordo restituito.' : `Serratura: ${giro(q)} giri su ${SERRE[q].length}. Chi trova tutte le tracce ha una scelta in più.`}</p>`);
  },
  dopo1(carta) {
    const K = Object.keys(COPPIE).filter(k => arrivata(k) || mancata(k)); if (!K.length) return; const riga = (v, q) => v ? `<b>${esc(q[0])}</b><br>${esc(q[1])}` : '<span style="opacity:.6">Ancora da trovare.</span>';
    carta(`I conti del fiume: ${coppie()} su ${Object.keys(COPPIE).length}`, K.map(k => `<p><b style="color:var(--oro)">È arrivato</b> ${riga(arrivata(k), COPPIE[k].a)}<br><b style="color:var(--oro)">È sparito</b> ${riga(mancata(k), COPPIE[k].m)}</p>`).join('') + '<p style="opacity:.7">Per ogni cosa che arriva ne sparisce una. Chi le trova tutte, alla fine, avrà una risposta in più.</p>');
  },
  dopo2(carta) {
    if (!S.flags.corda) return; const L = Object.keys(COSE).filter(dove), q = { A: 'A Ponteluce', B: 'Sull\'altra sponda', usato: 'Usato' };
    if (L.length) carta(`Le cose passate di mano: ${L.length} su ${Object.keys(COSE).length}`, voci(L.map(k => [COSE[k].n, `${COSE[k].d} ${q[dove(k)]}.`])));
    const N = Object.keys(NOMI).filter(saputo); carta(`I nomi: ${N.length} su ${Object.keys(NOMI).length}`, voci(N.map(k => NOMI[k])) + '<p style="opacity:.7">Parlando più volte con le persone, e leggendo, si imparano nomi e cognomi. Chi li sa tutti avrà una risposta in più.</p>');
  },
  dopo3(carta) {
    const K = Object.keys(TESTI).filter(resa); if (S.flags.febbre && S.eroe === 'nives') carta('La notte dei quattro letti', voci(LETTI.map((l, i) => [l.chi, `Febbre: ${S.flags.febbre[i]} su 5`])));
    if (K.length) carta(`Il verbale: ${K.length} testimonianze su ${Object.keys(TESTI).length}`, voci(K.map(k => [TESTI[k].t, `${resa(k) === 1 ? 'Com\'è andata.' : 'Com\'era meglio.'} ${resa(k) === 1 ? TESTI[k].vero : TESTI[k].bello}`])) + '<p style="opacity:.7">Chi fa vedere tutti e tre i ricordi come sono andati avrà una risposta in più, alla fine.</p>');
  },
  coperto(carta) {
    if (!S.flags.arrivataCu) return; const K = Object.keys(PAGINECU).filter(vistoCu);
    carta('Il registro della zia', (voci(K.map(k => [PAGINECU[k][0], `${PAGINECU[k][1]} Chi è? ${scrittoCu(k) ? GENTE27[scrittoCu(k)] : 'Non lo so ancora.'}`])) || '<p>La colonna «Chi è?» è vuota.</p>') + '<p style="opacity:.7">Si scrive al bancone della trattoria. Chi ha tutti i nomi giusti avrà una risposta in più, l\'ultima notte.</p>');
    carta('In dispensa', `<p>${esc(dispensaCu().map(nomeCu).join(', '))}.</p><p style="opacity:.7">Ogni cliente ha una cosa che conta per lui: senza quella il piatto è solo buono. Di solito, di giorno, qualcuno ne parla.</p>`);
  },
  carta(carta) {
    const L = [1, 2, 3].filter(n => stradaCb(n).length);
    carta('La strada fatta finora', L.map(n => `<p><b>${esc(CARTECB[n].titolo)}</b><br>${stradaCb(n).map(k => esc(CARTECB[n].posti.find(p => p.id === k).n)).join(', ')}.</p>`).join('') || '<p>Il foglio è bianco. C\'è un puntino.</p>');
    const N = L.flatMap(n => CARTECB[n].posti.filter(p => !stradaCb(n).includes(p.id)).map(p => esc(p.n))); if (N.length) carta('Rimasto in bianco', `<p>${N.join(', ')}.</p><p style="opacity:.7">I pezzi di sentiero non bastano per passare dappertutto. Un'altra partita, un'altra strada.</p>`);
  },
  faro(carta) {
    const L = Object.keys(INDIZI38).filter(indizioFa), n = S.flags.naviFa || { salve: [], arenate: [] }, nomi = k => MARI38.flatMap(m => m.navi).filter(v => n[k].includes(v.id)).map(v => [v.n, k === 'salve' ? 'Passata. Tre colpi di corno.' : 'Parcheggiata sugli scogli. Tutti salvi, e bagnati.']);
    carta(`L'inventario di Nico: ${n.salve.length + n.arenate.length} navi`, voci([...nomi('salve'), ...nomi('arenate')]) || '<p>Ancora nessuna.</p>'); carta('Cose che non tornano', voci(L.map(k => INDIZI38[k])) || '<p>Per ora torna tutto.</p>');
  },
  casa(carta) {
    const T = ['Oggi, la sera', 'Sessant\'anni fa', 'Novant\'anni fa', 'Trent\'anni fa, la piena', 'Oggi, la notte', 'Trent\'anni fa, dopo'], sa = S.flags.saAs || {}, N = {}, E = ['Non è arrivata.', 'È arrivata, a modo suo.', 'È arrivata.'];
    carta('Dove siamo', `<p>${T[attoAs()]}.</p><p><i>Le cose vanno solo avanti. Le parole vanno solo indietro. Quello che si è aperto resta com'è.</i></p>`);
    for (const k in FATTI47) if (sa[k]) for (const p of FATTI47[k][0]) (N[p] ||= []).push(FATTI47[k][1]); carta('Che cosa si sa della casa', Object.entries(N).map(([p, L]) => `<p><b>${POSTI[p][0]}</b><br>${L.join('<br>')}</p>`).join('') || '<p>Ancora niente.</p>');
    const H = S.flags.nascAs || []; if (H.length) carta('Che cosa è stato nascosto', H.map((v, i) => `<p><b>${NASCOSTI[i]().titolo}</b><br>${POSTI[S.flags.doveAs[i]][0]}. ${S.flags.trovAs?.[i] ? E[v] : 'Aspetta.'}</p>`).join(''));
  },
  esame(carta) {
    const G = ['Il primo giorno', 'Il secondo giorno', 'La notte'], E = ['Nessuno fuori.', 'Qualcuno è rimasto indietro.', 'Fuori tutti.'];
    for (let i = 0; i <= giornoOt(); i++) { const L = Object.entries(COSE46[i]).filter(([k]) => vistoOt(k)).map(([, v]) => v[0]), v = S.flags.manOt?.[i]; carta(G[i], `<p>${L.length ? L.join('<br>') : 'Ancora niente.'}</p>${v === undefined ? '' : `<p><i>${E[v]}</i></p>`}`); }
  },
  venerdi(carta) {
    const F = frasiVn(); carta('Le tre frasi', `<p>Quelle che si possono dire a tavola. Parlando con gli ospiti ne arrivano altre.</p>${Object.values(F).map(q => `<p>${esc(q.t)}</p>`).join('')}`);
  },
  debito(carta) {
    const G = ['Il Bivio di Sant\'Orso', 'Colle Ferro', 'Valdombra'], E = ['L\'ha detto Oreste. Non vale.', 'Ci è mancato poco.', 'L\'ha detto lei. Allora è vero.'];
    for (let i = 0; i <= tappaDb(); i++) { const L = Object.entries(COSE48[i]).filter(([k]) => vistoDb(k)).map(([, v]) => v[2].replace(/\*(.+?)\*/g, '<b>$1</b>')), v = S.flags.dettoDb?.[i]; carta(G[i], `<p>${L.length ? L.join('<br>') : 'Ancora niente. Buongiorno, Leandro.'}</p>${v === undefined ? '' : `<p><i>${i === 1 && v === 2 ? 'L\'ha detto lui. Allora è vero.' : E[v]}</i></p>`}`); }
  },
  fila(carta) {
    const N = { tulliaFl: 'Tullia', folcoFl: 'Folco', ornellaFl: 'Ornella', nevioFl: 'Nevio', mirellaFl: 'Mirella', guidoFl: 'Guido', cescoFl: 'Cesco', sorenFl: S.flags.elekFl ? 'Elek' : 'Sòren' }, T = ['Passo Croce', 'La grotta', 'La cantoniera'], n = attoFl();
    carta('La conta', TUTTI50.map((k, i) => `<p><b>${i + 1}</b> · ${vivo(k) ? N[k] : `<s>${N[k]}</s>`}</p>`).join(''));
    const R = Object.entries(REGOLE50[n]).filter(([k]) => sai(k)); carta('Per la fila', R.length ? `<ul>${R.map(([, r]) => `<li>${r.d}</li>`).join('')}</ul>` : '<p>Ancora niente. Bisogna chiedere.</p>');
    for (let i = 0; i <= n; i++) { const L = Object.entries(COSE50[i]).filter(([k]) => vistoFl(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${c[0]}</p>`).join('')); }
  },
  spai1(carta) {
    const visti = S.flags.vistiCs || {}, chiaro = t => t.split('\n')[0].replace(/^\| /, '').replace(/\*/g, '');
    for (const k of ORDINE52) { const q = CASE52[k], m = messi(k), V = Object.keys(visti[k] || {}), n = S.flags.rumoriCs?.[k] || 0; carta(`Da ${q.nome}${fatta(k) ? ': fatto' : ''}`, `<p>${Object.entries(q.cose).map(([c, o]) => `<b>${esc(o.n[0].toUpperCase() + o.n.slice(1))}</b>: ${m[c] ? 'posa qui: ' + esc(q.posti[m[c]].l) : 'ancora in tasca'}.`).join('<br>')}</p>${V.length ? V.map(p => `<p><b>${esc(q.posti[p].l[0].toUpperCase() + q.posti[p].l.slice(1))}</b><br>${esc(chiaro(q.posti[p].t))}</p>`).join('') : ''}${n ? `<p><i>Scricchiolii: ${n} su ${SCRICCHIOLII}.</i></p>` : ''}`); }
  },
  ferro(carta) {
    ['Una cosa al giorno', 'La stufa Primavera', 'La notte più fredda', 'Dieci minuti'].forEach((t, i) => { const L = i <= attoFd() ? Object.entries(COSE74[i]).filter(([k]) => vistoFd(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
  },
  programma(carta) {
    ['Montepicchio', 'Tre Fontane', 'Salitalunga', 'Altariva'].forEach((t, i) => { const L = i <= attoFp() ? Object.entries(COSE73[i]).filter(([k]) => vistoFp(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
  },
  tacca(carta) {
    ['La parete', 'Nel fienile, di qua dal ponte', 'Nel mulino, di là dal ponte', 'L\'ultima notte'].forEach((t, i) => { const L = i <= attoMt() ? Object.entries(COSE72[i]).filter(([k]) => vistoMt(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
  },
  polvere(carta) {
    const P = postiSg(); if (P.length) carta('Gli arrivi', P.map((p, i) => p ? `<p>${['Prima tappa, la Piana', 'Terza tappa, le Risaie', 'Quinta tappa, la Sella dei Corvi', 'Settima tappa'][i]}: ${p}° posto</p>` : '').join(''));
    ['A Borgo Ruota', 'Ad Acquatorta', 'Sotto la Sella', 'A Fontasecca'].forEach((t, i) => { const L = i <= attoSg() ? Object.entries(COSE71[i]).filter(([k]) => vistoSg(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
  },
  correre(carta) { ['In locanda, la prima sera', 'In paese, il secondo giorno', 'In paese, l\'ultimo giorno'].forEach((t, i) => { const L = i * 2 <= attoNc() ? Object.entries(COSE70[i]).filter(([k]) => vistoNc(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }); },
  bandiera(carta) {
    ['La prima notte', 'La seconda notte', 'La terza notte'].forEach((t, i) => { const N = S.flags.nottiQr?.[i]; if (N) carta(t, Object.keys(N.a).map(id => `<p>${esc(riga(i, id))}</p>`).join('')); });
    ['Sul ponte, il primo giorno', 'Sotto coperta', 'Nella stiva', 'Sul ponte, l\'ultima sera'].forEach((t, i) => { const L = i <= attoQr() ? Object.entries(COSE69[i]).filter(([k]) => vistoQr(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
  },
  oca(carta) {
    ['Villa Quondam', 'Casella 6', 'Casella 19', 'Casella 31', 'Casella 42', 'Casella 58'].forEach((t, i) => { const L = i <= attoOc() ? Object.entries(COSE68[i]).filter(([k]) => vistoOc(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
    carta('Il regolamento, in breve', '<p>I dadi sono già tirati: si sceglie in che ordine spenderli. Bisogna fermarsi esattamente sulla casella d\'arrivo.</p><p>Su un\'oca si rifà lo stesso numero. Il ponte porta avanti, la buca indietro. Sulla sedia si resta fermi un giro, e si perde il dado più basso.</p>');
  },
  giganti(carta) {
    ['La fonderia', 'In piazza', 'Sotto la fonderia'].forEach((t, i) => { const L = i <= attoGg() ? Object.entries(COSE67[i]).filter(([k]) => vistoGg(k)) : []; if (L.length) carta(t, L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); });
    carta('Il vapore', '<p>I giganti hanno una caldaia. Il vapore sale di una tacca a ogni loro turno, e più ce n\'è più i colpi fanno male. Le tecniche grosse lo consumano.</p><p>Oltre le cinque tacche salta la valvola: si perde il turno. Una palata di troppo nella caldaia degli altri fa lo stesso effetto. Una secchiata lo abbassa.</p>');
  },
  posa(carta) {
    const T = ['In paese', '', 'In paese, il secondo giorno', '', 'In paese, l\'ultimo giorno'], F = S.flags.regPs || [];
    for (let i = 0; i <= Math.min(4, attoPs()); i += 2) { const L = Object.entries(COSE66[i]).filter(([k]) => vistoPs(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }
    F.forEach((v, i) => carta(REGISTRI[i].titolo, Object.entries(REGISTRI[i].va).map(([a, b]) => `<p>${esc(REGISTRI[i].A[a].t)} <em>${esc(REGISTRI[i].B[b].t.split(/[:,]/)[0])}</em></p>`).join('') + `<p>${esc(REGISTRI[i].fatto)}</p>`));
    if (!attoPs()) carta('Le lastre', '<p>Sono all\'ecolite. Con una lampada dietro ci si entra: è tutto fermo, e di ognuno si sente l\'ultima frase detta prima dello scatto.</p><p>Per uscire si torna dalla parte della macchina.</p>');
  },
  maschere(carta) {
    const T = ['La piazza, il primo giorno', 'La piazza, il secondo giorno', 'La piazza, l\'ultimo giorno'], P = proveCn();
    if (P.length) carta('Che cosa è successo al lampadario', P.map(k => `<p>${esc(PROVE65[k])}</p>`).join(''));
    for (let i = 0; i <= Math.min(2, attoCn()); i++) { const L = Object.entries(COSE65[i]).filter(([k]) => vistoCn(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0].replace(/\*/g, ''))}</p>`).join('')); }
    carta('Le tre facce', `<p>Adesso: ${esc(NOMEF[facciaCn()])}.</p><p>Donna Artemisia è una di loro. Dora non conta niente. Onorina non può ripetere quello che sente.</p><p>Ogni visita costa un'ora, e anche cambiarsi. Al cambio qualcosa di prima resta addosso.</p>`);
  },
  nome(carta) {
    const T = ['Il forte, la prima sera', 'La branda di Isacco', 'I vecchi registri'];
    for (let i = 0; i <= Math.min(2, attoPn()); i++) { const L = Object.entries(COSE64[i]).filter(([k]) => vistoPn(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }
    if (!attoPn()) carta('Il lavoro', '<p>Chiamare i nomi, e ascoltare chi risponde. Appello alla sera, a mezzanotte e all\'alba.</p>');
  },
  tavola(carta) {
    const T = ['La prima sera', 'Il secondo giorno', 'Il terzo giorno'];
    for (let i = 0; i <= Math.min(2, attoVt()); i++) { const L = Object.entries(COSE63[i]).filter(([k]) => vistoVt(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }
    carta('A tavola', `<p>${zitto() ? 'Quando sto zitto, parla qualcun altro. Volte in cui ho taciuto fino in fondo: ' + zitto() + '.' : 'Un Vohl a tavola parla poco. Quando nessuno risponde, dice Trude, qualcuno poi dice una cosa.'}</p>`);
  },
  traduttrice(carta) {
    const T = ['La dogana, il primo giorno', 'La prima sera', 'Il secondo giorno', '', 'Il terzo giorno'];
    for (let i = 0; i <= attoTr(); i++) { const L = Object.entries(COSE62[i]).filter(([k]) => vistoTr(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc((typeof c === 'function' ? c() : c)[0])}</p>`).join('')); }
    const F = Object.entries(S.flags?.dettoTr || {}); if (F.length) carta('Le frasi, come le ho tradotte', F.map(([k, v]) => `<p>${esc(FRASI62[k].pezzi.map((p, i) => p[v[i]]).join(' '))}</p>`).join('')); else if (!attoTr()) carta('Il lavoro', '<p>Dire di qua quello che dicono di là, e il contrario.</p>');
  },
  orecchio(carta) {
    const T = ['La casa', '', 'La corte', '', 'La piazza', '', 'Il ponte', 'L\'ultima sera'];
    for (let i = 0; i <= attoAo(); i++) { const L = Object.entries(COSE60[i]).filter(([k]) => vistoAo(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }
    if (!Object.keys(S.flags?.visAo || {}).some(k => k in COSE60[0])) carta('Quello che si sente', '<p>Una casa con tre finestre, e un gradino che si lamenta.</p>');
  },
  scelte(carta) {
    const T = ['Il guardaroba', 'La piazza', 'Il campo del Corvo', 'La cripta', 'La Porta Bassa'], p = t => `<p>${esc(t)}</p>`; carta('La fama', p(`${S.flags.famaSz ?? 40} su 100. È quanto i nemici credono a quello che si racconta di voi. Cresce facendovi vedere, e mantenendo le minacce.`));
    for (let i = 0; i <= attoSz(); i++) { const L = Object.entries(COSE59[i]).filter(([k]) => vistoSz(k)); if (L.length) carta(T[i], L.map(([, c]) => p(c[0])).join('')); }
  },
  cronaca(carta) {
    const T = ['Le carte del 3 novembre', 'La piazza e la notte del mulino', 'La collina', 'Dentro la tomba', 'L\'ultima sera'];
    for (let i = 0; i <= Math.min(4, attoVu()); i++) { const L = Object.entries(COSE61[i]).filter(([k]) => vistoVu(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }
    if (!Object.keys(S.flags?.visVu || {}).some(k => k in COSE61[0])) carta('Quello che non torna', '<p>«Tre novembre. Undici ricoverati. Raffreddore.»<br>La Cronaca dice che c\'era il sole.</p>');
  },
  cinque(carta) {
    const T = ['La casa dell\'argano', 'Le lampade', 'Il dormitorio', 'Le pompe', 'Dietro la porta'], q = taccuinoKc(0), p = t => `<p>${esc(t)}</p>`;
    if (q.indizi.length) carta('Gli indizi', q.indizi.map(i => p(i.t)).join('')); carta('Le persone', q.gente.map(g => `<p><b>${esc(g.n)}</b><br>${g.sa.map(esc).join('<br>')}</p>`).join(''));
    for (let i = 0; i <= attoKc(); i++) { const L = Object.entries(COSE58[i]).filter(([k, c]) => vistoKc(k) && c[0] !== k); if (L.length) carta(T[i], L.map(([, c]) => p(c[0])).join('')); }
  },
  legno(carta) {
    const T = ['La bottega', 'Il campo, la prima sera', 'Il campo, il secondo giorno', 'L\'ultima sera'];
    carta('Le regole che servono', '<p>Uno: si comincia dopo colazione.<br>Due: chi è toccato si siede.<br>Quattro: alle sei si smette, anche se si sta vincendo.<br>Cinque: chi fa le spade non gioca.</p>');
    for (let i = 0; i <= attoVq(); i++) { const L = Object.entries(COSE57[i]).filter(([k]) => vistoVq(k)); if (L.length) carta(T[i], L.map(([, c]) => `<p>${esc(c[0])}</p>`).join('')); }
  },
  spai5(carta) {
    const E = ['Raccontate con molta confusione', 'Una o due erano fuori posto', 'Combaciano tutte'], z = S.flags.serePa || {}, L = Object.keys(COSE56).filter(vistoPa), p = t => esc(t).replace(/\*(.+?)\*/g, '<i>$1</i>');
    for (const k in SERE56) if (k in z) { const q = SERE56[k]; carta(q.titolo, Object.keys(q.va).map(a => `<p><b>${esc(q.na)}</b> ${p(q.A[a].t)}<br><b>${esc(q.nb)}</b> ${p(q.B[q.va[a]].t)}</p>`).join('') + `<p><i>${E[z[k]]}.</i></p>`); }
    if (L.length) carta('Da Brando', `<p>${L.map(k => esc(GIA56[k]())).join('<br>')}</p>`);
    carta('Il pannello', `<p>Trenta lampadine, una per sera. Accese: ${luciPa()}. Tornano, se una sera la raccontano in due.</p>`);
  },
  spai4(carta) {
    const N = { quadro: 'Trenta lampadine. Ogni volta che si trova qualcosa, se ne spegne una.', guanti: 'Due guanti bianchi. Uno, prima o poi, si perde.', tavola: 'Una tavola per due. Alle otto si chiude, qualunque cosa succeda.', spago: 'I fiocchi hanno un\'orecchia sola. L\'altra è di chi lo apre.', lampada: 'La lampada è un\'ecolite. Se la si usa, dimentica. Bisognerebbe chiedere.', non: 'Il cassetto più vecchio: «Non che ti importi». Manca la risposta.' }, E = ['Ci siamo arrivati, con il giro lungo', 'Trovato', 'Trovato al primo colpo'], z = S.flags.sportUf || {}, L = Object.keys(COSE55).filter(vistoUf), C = Object.keys(CLIENTI).filter(k => k in z);
    if (C.length) carta('Allo sportello', C.map(k => { const q = CLIENTI[k]; return `<p><b>${esc(q.titolo)}</b><br>Mancava: ${esc(q.schede[q.giusta].n.toLowerCase())}. ${E[z[k]]}.</p>`; }).join(''));
    if (L.length) carta('L\'ufficio', `<p>${L.map(k => esc(N[k])).join('<br>')}</p>`);
    if (C.length) carta('Il pannello', `<p>Luci accese: ${luciUf()} su trenta.</p>`); else carta('La supplente', '<p>Numero dodici. Una visiera verde, il tè in una scarpa, e una scheda con un errore di trentatré anni.</p>');
  },
  spai3(carta) {
    const T = ['Il Mercato delle Nuvole', 'I Sei Pini', 'L\'Ancora Asciutta', 'Treluci'], N = { banco: 'Trentanove chiodi pagati, uno restituito. Un sette con la coda.', ormeggio: 'Una nave fatta con due barche. In coda, un peso tondo.', pallone: 'Una donna con gli occhiali cerca uno che racconta fandonie.', elenco: '«Causa: il vento.»', cima: 'Ieri qualcuno si è appeso allo stesso ramo.', fuoco: 'Quattro posti nella neve, e un quinto lasciato vuoto.', sedia: 'Un bicchiere pieno fino all\'orlo, davanti a una sedia vuota.', lettera: 'Una lettera tornata indietro undici volte.', registro: 'Una riga ogni giovedì. Il conto è ancora aperto.', cantina: 'Una forma per anno. «Per la nave che è tornata indietro.»', libri: 'Ogni febbraio, una cassa di libri senza mittente.', lapide: 'Navi di gesso, tutte girate dalla stessa parte.' }; let n = 0;
    T.forEach((t, a) => { const L = Object.keys(COSE54).filter(k => COSE54[k].a === a && vistoNs(k)); n += L.length; if (L.length) carta(t, `<p>${L.map(k => esc(N[k])).join('<br>')}</p>`); });
    if (S.flags.nubeNs) carta('Che cosa ha capito Vera', '<p>L\'ago non dice dove sono: dice dov\'erano ieri. Anche il loro. Chi si insegue così si scambia di posto. Uno dei due deve stare fermo.</p>');
    if (S.flags.pancaNs) carta('La panca', `<p>${S.flags.fermoNs ? 'Un\'ora seduto. Non è successo niente, ed è stato bello.' : 'Si è alzato tre volte in un minuto. O quasi.'}</p>`);
    if (S.flags.levaNs) carta('La leva di destra', `<p>${S.flags.assiNs ? 'Sei chiodi. Sotto c\'è un mozzicone di ferro con cinque ammaccature. Sono dita.' : 'Tre assi, sei chiodi. Ancora al loro posto.'}</p>`);
    if (!n) carta('La bussola', '<p>Mezzo ago, tagliato per il lungo. Segna una cosa che si sposta, e di notte si ferma a dormire.</p>');
  },
  spai2(carta) {
    const T = Object.keys(STRISCE53).filter(trovato), E = ['Attaccata con molta colla', 'Una riga era fuori posto', 'Combacia tutto'], p = t => esc(t).replace(/\*(.+?)\*/g, '<i>$1</i>');
    if (T.length) carta('Dove erano le strisce', `<p>${T.map(k => STRISCE53[k][0]).join('<br>')}</p>`);
    for (const k in MEZZE) if (fattaDl(k)) carta(MEZZE[k].titolo, `<p>${intera53(k).map(([c, t]) => `<b>${esc(c)}</b> ${p(t)}`).join('<br>')}</p><p><i>${E[S.flags.mezzeDl[k]]}.</i></p>`);
    if (!T.length) carta('Le strisce', '<p>Ancora niente. Qualcuno ha tagliato via le risposte.</p>');
  },
  ese1(carta) {
    const E = ['Il rapporto diceva troppo.', 'Nel rapporto c\'era un buco.', 'Il rapporto teneva.'];
    for (let i = 0; i <= giornoEs(); i++) { const L = Object.entries(COSE51[i]).filter(([k]) => vistoEs(k)).map(([, c]) => c.n + '.'), d = DARIO51[i].slice(0, saEs(i)).map(q => q[0]), v = S.flags.rapEs?.[i]; carta(TITOLI51[i], `<p>${L.length ? L.join('<br>') : 'Ancora niente.'}</p>${d.length ? `<p>${d.join('<br>')}</p>` : ''}${v === undefined ? '' : `<p><i>${E[v]}</i></p>`}`); }
  },
  scuse(carta) {
    const E = ['Ha inventato quasi tutto. Con educazione.', 'Metà torna.', 'Il pavimento è d\'accordo.'];
    for (let i = 0; i <= giornoSk(); i++) { const L = Object.entries(COSE49[i]).filter(([k]) => vistoSk(k)).map(([, v]) => v[0]), v = S.flags.formeSk?.[i]; carta(FORME[i].titolo, `<p>${L.length ? L.join('<br>') : 'Ancora niente. Il maestro spazza.'}</p>${v === undefined ? '' : `<p><i>${E[v]}</i></p>`}`); }
  },
  zuppa(carta) {
    const E = ['Buona. Ma era un\'altra zuppa.', 'Ci siamo quasi.', 'È lei. Ma manca qualcosa.'];
    for (let i = 0; i <= giornoFs(); i++) { const L = Object.entries(COSE44[i]).filter(([k]) => vistoFs(k)).map(([, v]) => v[0]), v = S.flags.pentFs?.[i]; carta(PENTOLE[i].titolo, `<p>${L.length ? L.join('<br>') : 'Ancora niente. Il fuoco è acceso.'}</p>${v === undefined ? '' : `<p><i>${i === 2 && v === 2 ? 'È lei.' : E[v]}</i></p>`}`); }
  },
  fabbro(carta) {
    const n = giornoGf(), G = ['Il primo giorno', 'Il secondo giorno', 'Il terzo giorno'], E = ['Dopo.', 'Quasi. Mancava una parola.', 'Detto.'];
    carta('La borsa', `<p>${n < 2 ? `Parole rimaste oggi: ${borsaGf()}.` : 'Oggi non le conta.'}</p>`);
    for (let i = 0; i <= n; i++) { const L = [...Object.entries(COLLOQUI[i]), ...(SERE[i] ? [[SERE[i].id, SERE[i]]] : [])].filter(([k]) => dettoGf(k) !== undefined); carta(G[i], voci(L.map(([k, q]) => [q.n, E[dettoGf(k)]])) || '<p>Ancora niente. Il ferro è caldo.</p>'); }
  },
  orme(carta) {
    const n = tappaRn(), G = ['La Selva, all\'alba', 'Sottobrina', 'Il bosco, di notte'], E = ['Persa. Trovato lo stesso, tardi.', 'Seguita, con qualche passo sbagliato.', 'Seguita senza sbagliare.'];
    for (let i = 0; i <= n; i++) carta(G[i], voci(Object.entries(COSE42[i]).filter(([k]) => S.flags.vistiRn?.[k]).map(([, v]) => ['Letto sulla neve', v[0]])) || '<p>Ancora niente. La neve non si offende: aspetta.</p>');
    if (S.flags.pisteRn?.length) carta('Le piste', voci(S.flags.pisteRn.map((v, i) => [PISTE42[i].titolo, E[v]])));
  },
  bugie(carta) {
    const n = giornoSl(), G = ['Primo giorno', 'Secondo giorno', 'Terzo giorno'], E = ['Non è tornato.', 'È tornato, con calma.', 'È tornato al primo colpo.'];
    for (let i = 0; i <= n; i++) carta(G[i], voci(Object.entries(COSE41[i]).filter(([k]) => S.flags.vistiSl?.[k]).map(([, v]) => ['Osservazione', v[0]])) || '<p>Ancora niente. Il che, qui, è sospetto.</p>');
    if (S.flags.verbSl?.length) carta('Verbali', voci(S.flags.verbSl.map((v, i) => [VERBALI[i].titolo, E[v]])));
    carta('Sonno', `<p>${['Ieri: quattro ore.', 'Ieri: quattro ore. Obiettivo: cinque.', 'Ieri: cinque ore. Su un gradino.'][n]}</p>`);
  },
  guado(carta) {
    const M = S.flags.marceMp || [], G = ['Le pattuglie', 'I convogli', 'Le colonne'], E = ['Si sono incontrati.', 'Sono passati da Sant\'Orsola.', 'Si sono persi.'], n = S.flags.notaMp;
    carta('Mappe vendute', voci(M.map((v, i) => [G[i], E[v]])) || '<p>Due, per ora. Sbagliate tutte e due.</p>');
    if (n !== undefined) carta('In fondo al foglio', '<p>«Fonte attendibile.»</p><p>«Fonte stanca. Il ponte di sotto non regge i carri. E "affluente" ha due effe.»</p>' + (n < 2 ? `<p>${NOTE40[n]}</p>` : '<p style="opacity:.7">Il bordo è piegato.</p>'));
  },
  conti(carta) {
    const N = { amalia: 'Amalia, il forno', gervaso: 'Gervaso, la sedia', dario: 'Dario, la giacca', nella: 'La cucina' }, C = ['Chiusa.', 'Socchiusa.', 'Aperta.'], L = Object.keys(N).filter(k => S.flags.porteBu?.[k] !== undefined);
    carta('Le porte', voci(L.map(k => [N[k], C[S.flags.porteBu[k]]])) || '<p>Nessuna, per ora. Gli inviti sono ancora nella farina.</p>');
    carta('Il conto', '<p>Nove famiglie, undici anni, tremilanovecentosessanta corone. Pagate, tutte. Senza una ricevuta.</p>');
  },
  latta(carta) {
    const L = S.flags.casLt || [], n = seraLt();
    carta(`Sera ${SERELT[n]} di 30`, '<p>Dentro è tutto acceso. Fuori non lo sa nessuno.</p>');
    carta(`I cassetti: ${L.length} su ${POSTILT}`, voci(L.map(k => [RICORDILT[k].n, RICORDILT[k].d])) || '<p>Vuoti.</p>');
  },
  muro(carta) {
    const K = Object.keys(REGGEMU).filter(saMu), O = Object.keys(OPEREMU).filter(fattaMu), P = { levante: 'Non metterlo a levante', ponente: 'Non metterlo a ponente', cancello: 'Non metterlo al cancello' };
    carta(`Chi regge dove: ${K.length} su 6`, voci(K.map(k => { const r = REGGEMU[k], ok = fattaMu(r.salva); return [r.n, gelatiMu().includes(k) ? 'È accanto alla stufa, coperto di brina. Un battito al minuto.' : ok ? `${r.ok} Regge dappertutto.` : `${r.s} ${P[r.no].replace('metterlo', r.n === 'Gerda' || r.n === 'Sveva' ? 'metterla' : 'metterlo')}.`]; })) || '<p>Sei persone in piedi. Conviene chiedere a ciascuna che cosa non riesce a fare.</p>');
    carta(`Riparato: ${O.length} su 4`, voci(O.map(k => OPEREMU[k])) || '<p>Niente, per ora. Un lavoro al giorno.</p>');
    carta('I colpi', `<p>${['Bussano. Nessuno sa perché.', 'La prima notte, un colpo: sono saliti da levante.', S.flags.veroMu ? 'Uno, levante. Due, ponente. Tre, il cancello. Quattro, il cambio della guardia.' : 'Un colpo, levante. Due colpi, ponente. Contano i posti.'][giornoMu()]}</p>`);
  },
  drago(carta) {
    const N = nomiDr(), s = stagioneDr(); carta(STAGIONIDR[s], `<p>${['Ventuno cavalli, una mula, quattro gatti.', 'Pastina è grande come un gatto. Ha un\'opinione su tutto.', 'Pastina è grande come un puledro. Non ha ancora scoperto le curve.', 'Pastina è grande come il fienile. Ci sono tre accampamenti, uno per strada.'][s]}</p>${s ? '<p style="opacity:.7">Le orecchie dicono se ha paura, la coda che cosa vorrebbe. Quello che impara da te se lo ricorda anche negli scontri.</p>' : ''}`);
    if (N.length) carta(s < 3 ? 'Nomi trovati in giro' : `I sei nomi: ${N.length} su 6`, voci(N.map(k => SEIDR[k])) + `<p style="opacity:.7">${s < 3 ? 'Sono nomi di cavalli, forse. Di cavalli molto alti.' : 'Erano scritti tutti alla posta, ognuno dove gli pareva. Chi li sa tutti, forse, può chiamarli.'}</p>`);
  },
  centralino(carta) {
    const K = Object.keys(NOTA33).filter(saCheCrede);
    carta(`Chi crede a chi: ${K.length} su 3`, voci(K.map(k => NOTA33[k])) || '<p>In questo paese ognuno crede a una persona sola. Per ora non so a chi.</p>');
    carta('La linea 27', `<p>${F33('casaLz') ? 'La bambina si chiama Savina. Ha un forno, e aspettava che qualcuno glielo chiedesse.' : notteLz() > 1 ? 'Undici anni fa la telefonata fu passata. Rispose Ersilio: domattina. Il cristallo del palo la ripete quando la montagna si muove.' : F33('paloLz') ? 'Il cristallo del palo ripete l\'ultima cosa che ha sentito, quando lo si scuote.' : 'Staccata da undici anni. Chiama alle due e venti. Una bambina chiede il soccorso, per favore.'}</p><p style="opacity:.7">Le telefonate non ascoltate non tornano. Di giorno, però, la gente parla anche senza filo.</p>`);
  },
  trasloco(carta) {
    const riga = k => { const n = viaTc()[k]; return [COSETC[k].n, n === undefined ? `A bordo. ${COSETC[k].a}` : COSETC[k].giu[n]]; }, su = KTC.filter(k => viaTc()[k] === undefined), giu = KTC.filter(k => viaTc()[k] !== undefined);
    carta(`Il conto della ditta: ${su.length} a bordo`, voci(su.map(riga))); carta(`Consegnate prima del previsto: ${giu.length}`, voci(giu.map(riga)) || '<p>Nessuna. È un record, per la ditta.</p>');
  },
  smemora(carta) {
    const g = giornoOb(), K = Object.keys(PAROLEOB).filter(k => PAROLEOB[k].notte < g), riga = k => persaOb(k) ? ['_'.repeat(k.length), 'Era a matita.'] : [nuoveOb().includes(k) ? PAROLEOB[k].uma : k, PAROLEOB[k].d];
    carta('Il vocabolario di Odilla', voci(K.map(riga)) || '<p>Ottantamila parole. Per ora ci sono tutte.</p>'); carta(`Nomi: ${saputiOb().length} su 7`, `<p>${saputiOb().map(k => NOMIOB[k]).join(', ') || 'Ancora nessuno.'}</p><p style="opacity:.7">Certi nomi si trovano solo se c'è ancora la parola giusta. Se manca, forse Uma può inventarne un'altra.</p>`);
  },
  fratelli(carta) {
    const s = k => S.flags['s_' + k], L = [], M = [];
    if (s('campana') !== undefined) L.push(['La campana di Guado', ['Caricata sul carro: diventa una paratoia.', 'È rimasta appesa al suo posto.', 'Smontata, e messa da parte a nome suo.'][s('campana')]]); if (s('rapporto') !== undefined) L.push(['Il rapporto', ['È rimasto in tasca.', 'Mandato a Nello, con le misure.', 'Consegnato alla colonnella, con sette timbri.'][s('rapporto')]]); if (s('verita') !== undefined) L.push(['La corda', s('verita') ? 'L\'ha detto.' : 'Non l\'ha detto.']);
    if (s('lauro') !== undefined) M.push(['Il dottore', s('lauro') ? 'Lasciato andare.' : 'Trattenuto al passo.']); for (const k of S.flags.opereFb || []) M.push([OPEREFB[k].n, OPEREFB[k].d]); if (s('polvere') !== undefined) M.push(['I dodici barili', s('polvere') ? 'Portati via.' : 'Ancora sotto la paratoia, con una guardia.']);
    carta('La riva di Martino', voci(L) || '<p>Niente di deciso, per ora.</p>'); if ((S.flags.capFb || 1) > 1) carta('La riva di Nello', voci(M) || '<p>Niente di deciso, per ora.</p>');
    carta('Dal registro', '<p>Duecentododici nomi. Una riga ha una nota cancellata.</p><p style="opacity:.7">Quello che decide uno dei due, l\'altro se lo trova davanti.</p>');
  },
  carovana(carta) {
    const n = k => NOMIP29[k][0].toUpperCase() + NOMIP29[k].slice(1), L = suCv(), mare = S.flags.fondoPieno, V = salviCv(), g = n => `<div class="gessi" aria-hidden="true">${Array.from({ length: MAXCV }, (_, i) => `<i class="${i < n ? 'fatto' : ''}"></i>`).join('')}</div>`;
    if (!mare) carta('Il registro di Ambra', `<p>Otri: <b>${otriCv()}</b> su ${MAXCV}.</p>${g(otriCv())}<p style="opacity:.7">Ogni tratto costa tre otri per chi cammina, più quelli di chi sta sul guscio.</p>`);
    if (!mare || L.length) carta('Sul guscio', voci(L.map(k => [n(k), GENTECV[k].att])) || '<p>Nessuno, per ora.</p>');
    const R = Object.entries(S.flags.restaCv || {}).filter(([k]) => !L.includes(k)); if (!mare && R.length) carta('Quelli che aspettano', voci(R.map(([k, t]) => [n(k), `È rimasto qualcuno ${ALLA[t]}. Il registro dice: «prossimo giro».`])));
    if (mare) { const M = [0, 1, 2].filter(t => !fattiCv().includes(t) && aspettanoCv(t).length); carta('Da riprendere', voci(M.map(t => [`${ALLA[t][0].toUpperCase()}${ALLA[t].slice(1)}`, (Object.keys(S.flags.puntaCv || {}).length && S.flags.postoCv === t && mancanoCv().length ? mancanoCv() : aspettanoCv(t)).map(n).join(', ') + '.'])) || '<p>Nessuno. Ci sono tutti.</p>'); if (Object.keys(V).length) carta('Ripresi', voci(Object.entries(V).map(([k, q]) => [n(k), q === 2 ? 'Zuppo.' : 'Asciutto.']))); }
  },
  testimone(carta) {
    const h = oraTe(), K = Object.keys(COSE28); if (h === 4) carta('Stamattina, alle cinque', voci(K.filter(k => vistoTe(4, k)).map(k => [COSE28[k].N, `Era ${POSTI28[STATITE[4][k]]}.`])) || '<p>Ancora niente. Bisogna guardarsi intorno.</p>');
    if (h < 4) { const d = h + 1; carta(`Com'era dopo, al${ORE28[d].replace(' del mattino', '')}`, voci(K.map(k => { let q = d; while (q < 4 && !vistoTe(q, k)) q++; return [COSE28[k].N, q === d ? `Era ${POSTI28[STATITE[d][k]]}.` : `Non ci ho fatto caso.${vistoTe(q, k) ? ` ${q === 4 ? 'Stamattina' : 'Al' + ORE28[q]} era ${POSTI28[STATITE[q][k]]}.` : ''}`]; })) + '<p style="opacity:.7">Dalia si ricorda dov\'era una cosa solo se, a quell\'ora, l\'ha guardata o presa in mano. Conviene fare un giro prima di spostare tutto: servirà per l\'ora prima.</p>'); }
    const L = LISTATE.filter(l => percheTe(l[0])); if (h < 4 || h === 5) carta(`I perché: ${quanti28()} su ${LISTATE.length}`, (voci(L.map(l => [l[1], l[2]])) || '<p>Ancora nessuno.</p>') + '<p style="opacity:.7">Alcuni arrivano da soli. Altri solo parlando con le persone, all\'ora giusta. Chi li trova tutti avrà una risposta in più.</p>');
  },
  recita(carta) {
    if (!S.flags.recitaSp) return; const q = pubSp(), K = indiziSp(), M = Object.entries(MACCHINESP);
    carta('Il pubblico', `${Object.entries(GUSTISP).map(([k, g]) => `<p><b>${g[0]}</b>: ${q[k]} su ${PIENO}<br>${g[1]}.</p>`).join('')}`);
    carta(`Le macchine: ${M.filter(([k]) => S.flags['pr_' + k]).length} su ${M.length}`, M.map(([k, m]) => `<p><b>${esc(m.n)}</b> (atto ${m.atto})<br>${S.flags['pr_' + k] ? 'Pronta.' : S.flags.atto >= m.atto ? 'Non preparata in tempo.' : 'Da preparare: 1 minuto.'}</p>`).join(''));
    carta(`Quello che non torna: ${K.length} su ${Object.keys(INDIZISP).length}`, K.map(k => `<p><b>${esc(INDIZISP[k].n)}</b><br>${esc(INDIZISP[k].d)}</p>`).join('') + '<p style="opacity:.7">Guardare e ascoltare costa un minuto. Chi scopre abbastanza avrà una battuta in più, alla fine.</p>');
  },
  posta(carta) {
    if (!S.flags.partitaPo) return; const g = giroPo(); carta(`Giorno ${g.g} di ${GIORNIPO}`, `<p>Luce: ${g.luce} ${g.luce === 1 ? 'ora' : 'ore'} su ${OREPO}. Calore: ${g.caldo} su ${CALDOPO}.</p><p style="opacity:.7">Una casa scalda un poco, un letto del tutto. Se la luce finisce per strada, si dorme nella neve. Consegnare una lettera richiede un'ora.</p>`);
    carta(`Lettere consegnate: ${datePo().length} su 6`, [...DATEPO, 'cornoPo'].map(k => `<p><b>${esc(TAPPEPO[k].lettera)}</b><br>${S.flags['data_' + k] ? 'Consegnata.' : k === 'cornoPo' ? 'Per ultima: oltre il passo.' : 'Nella borsa.'}</p>`).join('') + (S.flags.fedePo ? '<p><b>Oggetti smarriti</b><br>Un anello, per Rosalba.</p>' : ''));
  },
  dopo5(carta) {
    if (!S.flags.giornoAp) return; const X = { riva: [52, 150], colle: [236, 42], bosco: [240, 128], campana: [88, 48], frutteto: [150, 172], strada: [160, 52] }, N = { riva: 'la riva', colle: 'il colle', bosco: 'il bosco', campana: 'la campana', frutteto: 'il frutteto', strada: "l'incrocio" }, L = S.flags.lottiAp || {};
    const casa = (x, y, ok) => [[-13, 2], [1, -3], [14, 3]].map(([a, b]) => `<path d="M${x + a - 6} ${y + b}v9h12v-9l-6-7z" fill="${ok ? '#c8803c' : '#8a7a68'}" stroke="#3a2a22"/>`).join('');
    carta('La mappa di Aren', `<svg viewBox="0 0 300 204" style="width:100%;display:block;border-radius:8px" role="img" aria-label="Mappa della piana"><rect width="300" height="204" fill="#ead9b4"/><path d="M0 0h22q12 50 0 100t6 104H0z" fill="#8fb4bc"/><path d="M34 88Q100 84 150 86T270 92M140 88Q138 130 150 158" fill="none" stroke="#b08a58" stroke-width="5" stroke-linecap="round"/><path d="M212 30l14-20 14 20zM238 26l12-16 12 16z" fill="#a89a80"/><path d="M268 118l7-15 7 15zM276 134l7-15 7 15zM264 146l7-15 7 15z" fill="#6a8450"/><circle cx="120" cy="168" r="6" fill="#7a9a54"/><circle cx="184" cy="180" r="6" fill="#7a9a54"/>${Object.entries(X).map(([q, [x, y]]) => (L[q] ? casa(x, y, bene(L[q])) : `<rect x="${x - 19}" y="${y - 7}" width="38" height="18" fill="none" stroke="#6a4a34" stroke-dasharray="4 3"/>`) + `<text x="${x}" y="${y + 25}" text-anchor="middle" font-size="10.5" fill="#3a2a22">${N[q]}</text>`).join('')}</svg>`);
    carta(`Chi è contento: ${contenti()} su 6`, ORDINE.map(k => `<p><b>${esc(NOMIP[k])}</b>: ${dove5(k) ? `${esc(LUOGHI[dove5(k)])}. ${bene(k) ? 'Contenti.' : 'Non stanno comodi.'}` : S.met['p_' + k] ? 'da sistemare.' : 'non ci hai ancora parlato.'}</p>`).join('') + '<p style="opacity:.7">Ognuno, parlando, dice di che cosa ha bisogno. Prima di cena la mappa si può sempre cancellare e rifare.</p>');
  },
  dopo4(carta) {
    if (!S.flags.mareVisto) return; carta('Da due altezze', '<p>Il pulsante «Giù» fa vedere la stanza da bambini, «Su» da grandi. Gli ostacoli cambiano, il punto in cui si sta no.</p>');
    const K = Object.keys(INDIZI).filter(k => meta1(k, 'g') || meta1(k, 'b')), q = (k, v) => meta1(k, v) ? esc(INDIZI[k][v]) : '<span style="opacity:.6">Ancora da guardare.</span>';
    carta(`Indizi completi: ${K.filter(k => meta1(k, 'g') && meta1(k, 'b')).length} su ${Object.keys(INDIZI).length}`, K.map(k => `<p><b>${esc(INDIZI[k].t)}</b><br><b style="color:var(--oro)">In piedi.</b> ${q(k, 'g')}<br><b style="color:var(--oro)">In ginocchio.</b> ${q(k, 'b')}</p>`).join('') + '<p style="opacity:.7">Ogni indizio va guardato da tutte e due le altezze. Chi li completa avrà una risposta in più, alla fine.</p>');
  },
  giallo(carta) {
    if (!S.flags.indagine) return; const L = Object.keys(PROVE).filter(prova);
    carta(`Prove: ${L.length} su ${Object.keys(PROVE).length}`, voci(L.map(k => PROVE[k])) + '<p style="opacity:.7">Chi depone dice quattro frasi. Una non torna, e una sola prova la smonta.</p>');
    carta('La serata, minuto per minuto', SERATA.map(([o, d, v, k]) => `<p><b>${esc(o)}</b><br>${k && detto(k) ? `<s style="opacity:.55">${esc(d)}</s><br><b style="color:var(--oro)">Com\'è andata</b> ${esc(v)}` : esc(d)}</p>`).join(''));
  },
  primo(carta) {
    if (S.flags.campanella) carta('La campanella', `<p>«La piccola, un minuto. La grande, un giro.»</p><p>${minuti() ? `Minuti ripresi: ${minuti()}` : 'Il battaglio è incastrato.'}</p>`);
    const L = Object.keys(MOMENTI).filter(k => S.flags['m_' + k]); if (L.length) carta('Momenti', voci(L.map(k => [MOMENTI[k][0], MOMENTI[k][S.flags['m_' + k]]])));
  },
};
// Due linguette: gli appunti della storia, e le persone già incontrate (chi.js)
export function quaderno(main, chi = 0) {
  if (conChi()) { const r = el('div', 'full schede', '', main); ['Appunti', 'Chi è chi'].forEach((t, i) => { const b = el('button', i === chi ? 'on' : '', t, r); b.onclick = () => { Audio.sfx('ok'); main.innerHTML = ''; main.scrollTop = 0; quaderno(main, i); }; }); }
  if (chi && conChi()) return pagina(main, k => `data-r="${k}"`, pigri);
  const carta = (t, h) => el('div', 'card win full', `<div class="sp"><h3>${t}</h3>${h}</div>`, main);
  carta('Obiettivo', `<p>${esc(S.obj || 'Nessuno')}</p>`); PAGINE[S.storia]?.(carta);
  carta('Ultime battute', ui.log.slice(-40).map(([n, t]) => n === '»' ? `<p><i>Hai scelto: ${esc(t)}</i></p>` : `<p>${n ? `<b style="color:var(--oro)">${esc(n)}</b> ${esc(t)}` : `<i>${esc(t)}</i>`}</p>`).join('') || '<p>Ancora niente.</p>');
}
