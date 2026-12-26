// Le case che si possono visitare a Portoventa, Vostrad e Altariva. Nessuna è obbligatoria, e nessuna anticipa la trama.
// Come in case.js: una voce in CASE, la mappa, chi ci abita (GENTE) e che cosa si tocca (VESTE). Prova: test/case2.cjs
import { S } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { M, MAPS } from './maps.js';
import { LOOKS } from './looks.js';
import { ITEMS } from './chars.js';
import { OSSERVA } from './osserva.js';
import { PROPS, FOOT, mk } from '../art/props.js';
import { affida, corso, stato, rifai } from './incarichi.js';
Object.assign(LOOKS, {
  bortolo: { ...LOOKS.contadino, hair: '#c8763a', beard: '#c8763a', hat: null, coat: '#3a6a8a', trim: '#e8dcc0' }, marina: { ...LOOKS.donna, hair: '#c8763a', style: 'ponytail', coat: '#a83e52', skirt: '#5a2c44' },
  momi: { ...LOOKS.anziano, coat: '#3f7a72', scarf: '#e8dcc0' }, hilde: { ...LOOKS.donna, hair: '#e8e4ec', style: 'bun', coat: '#5a5470', skirt: '#3c3a4e', scarf: '#c8543e', old: 1 }, otti: { ...LOOKS.bimba, hair: '#d8b46a', coat: '#7a86a8' },
  ottokar: { ...LOOKS.anziano, hair: '#a8a4b0', beard: null, baffi: '#a8a4b0', coat: '#6a4a5e', apron: '#c89a5e' }, mirta: { ...LOOKS.bimba, hair: '#6a4636', style: 'braid', coat: '#e0b050' }, delfina: { ...LOOKS.donna, hair: '#2c2a3a', style: 'bun', coat: '#24222e', skirt: '#24222e', scarf: '#b89ad8', glasses: 1 },
});
Object.assign(STORY.names, { bortolo: 'Bortolo', marina: 'Marina', momi: 'Sior Momi', hilde: 'Nonna Hilde', otti: 'Otti', ottokar: 'Ottokar', mirta: 'Mirta', delfina: 'Delfina' });
ITEMS.ombrelloL = { name: 'Ombrellino di Latta', slot: 'acc', mod: { dif: 9, res: 9 }, price: 0, d: 'Difesa +9, Resistenza +9. Era di un soldatino. Ripara molto più di quanto dovrebbe.' };
const G = ['#c8543e', '#4a8a8e', '#e0b860', '#8a6ab0', '#5a8a5a'];
PROPS.giochiC = () => mk(62, 74, p => { p.rect(2, 2, 58, 70, '#6a4630', { tex: .3, bulge: .4 }); p.rect(6, 6, 50, 62, '#2e2028'); for (let j = 0; j < 3; j++) { const y = 26 + j * 20; p.rect(5, y, 52, 3, '#8a5e3e', { bulge: .4 }); for (let i = 0; i < 5; i++) { const x = 11 + i * 10, c = G[(i * 2 + j) % 5]; if ((i + j) % 3 === 2) { p.ell(x, y - 5, 4.4, 4.4, c, { bulge: .8 }); continue; } p.rect(x - 2.4, y - 8, 4.8, 8, c, { bulge: .5 }); p.ell(x, y - 10.4, 2.4, 2.4, '#f2ccac'); if ((i + j) % 3) { p.cap(x + 3.6, y - 14, x + 3.6, y - 4, .6, '#c8c8d4'); p.ell(x + 3.6, y - 14, 3.4, 1.8, '#e8dcc0'); } } } }, 70);
FOOT.giochiC = [2, 1];
// ---------------------------------------------------------------- Le mappe
const casa = (name, citta, fuori, w, h, mus, porta, metti, piano) => { const c = (w - 3) / 2 | 0; return { name, fuori, theme: 'interno', env: 'interno', music: mus, build: () => { const m = new M(w, h, '#').rect(1, 3, w - 2, h - 4, 'w'); piano?.(m); return m.rect(c, h - 1, 3, 1, 'w').put(...metti).out(); }, exits: [{ x: c, y: h - 1, w: 3, h: 1, to: citta, tx: porta[0], ty: porta[1], dir: 'down' }] }; };
export const CASE2 = { casaMeta: ['casaMeta', 'portoventa', 7, 9], casaAcqua: ['casaAcqua', 'portoventa', 44, 27], casaStufa: ['casaStufa', 'vostrad', 14, 9], casaGiochi: ['casaGiochi', 'vostrad', 8, 19], casaMirta: ['casaMirta', 'altariva', 6, 24], casaBuca: ['casaBuca', 'altariva', 38, 9] };
const P = k => [CASE2[k][2], CASE2[k][3] + 2.2];
Object.assign(MAPS, {
  casaMeta: casa('La casa a metà', 'portoventa', 'lastrico', 17, 12, 'porto', P('casaMeta'), [['letto', 2.6, 4.4], ['tavolo', 4, 7.6], ['sgabello', 2.4, 7.6], ['barile', 1.6, 9.6], ['cassetti', 6, 3.2, { id: 'cassMeta' }], ['stufa', 13.4, 3.4, { id: 'zuppaM' }], ['letto', 10.6, 4.4], ['tavolo', 12.4, 7.6], ['sgabello', 14.2, 7.6], ['vaso', 15, 9.4]], m => m.rect(8, 3, 8, 8, 'k')),
  casaAcqua: casa('La casa dell\'acqua alta', 'portoventa', 'lastrico', 15, 11, 'porto', P('casaAcqua'), [['libreria', 3, 3.2, { id: 'tacche' }], ['letto', 11.6, 4.4], ['tavolo', 6.4, 6], ['cassa', 1.8, 8.4], ['cassa', 2.8, 8.8], ['barile', 13, 8.6], ['camino', 7.4, 3.4], ['vaso', 12.8, 6.4]]),
  casaStufa: casa('La stanza calda', 'vostrad', 'neve', 17, 12, 'vostrad', P('casaStufa'), [['stufa', 8, 5.4, { id: 'stufaK' }], ['letto', 2.6, 4.4], ['letto', 5, 4.4], ['letto', 14, 4.4], ['pagliericcio', 13.6, 8.8], ['pagliericcio', 2.8, 9], ['sgabello', 6, 7], ['sgabello', 10, 7], ['cassetti', 11, 3.2], ['sacchi', 1.9, 6.6]]),
  casaGiochi: casa('Ottokar, giocattoli', 'vostrad', 'neve', 16, 11, 'vostrad', P('casaGiochi'), [['giochiC', 3, 3.6, { id: 'scaffaleG' }], ['giochiC', 5.6, 3.6], ['giochiC', 12.6, 3.6], ['scrivania', 9.4, 5.6, { id: 'bancoG' }], ['torcia', 7.8, 1.7], ['cassa', 1.8, 8.6], ['barile', 14, 8.6], ['stufa', 14, 6]]),
  casaMirta: casa('Casa di Mirta', 'altariva', 'lastrico', 15, 11, 'villaggio', P('casaMirta'), [['letto', 11.4, 4.4], ['tavolo', 6.6, 6.2, { id: 'tavMirta' }], ['sgabello', 5, 6.2], ['cassetti', 6.8, 3.2], ['camino', 3, 3.4], ['vaso', 13, 8.4], ['libreria', 9, 3.2]]),
  casaBuca: casa('Casa della suggeritrice', 'altariva', 'lastrico', 15, 11, 'teatro', P('casaBuca'), [['libreria', 2.6, 3.2], ['libreria', 4.6, 3.2], ['scrivania', 7.4, 5.4, { id: 'copione' }], ['trucco', 11.6, 3.6], ['letto', 12.6, 6.6], ['candelabro', 9.8, 5.2], ['vaso', 1.8, 8.4, { id: 'fioriD' }]]),
});
for (const [act, [, citta, x, y]] of Object.entries(CASE2)) MAPS[citta].doors.push({ x, y, act });
// ---------------------------------------------------------------- Quando sono aperte
const APERTE = { portoventa: () => F('portoVisto') && !(F('fosco') && !F('evasione')) && !F('cap4'), vostrad: () => F('saya') && !F('cap4'), altariva: () => F('amalia') && !F('cap4') };
const una = { shop: STORY.shop, npcs: STORY.npcs, dress: STORY.dress };
STORY.shop = async (act, C) => {
  const c = !S.storia && CASE2[act]; if (!c) return una.shop(act, C);
  if (!APERTE[c[1]]()) return D(C, `| La porta è chiusa. Dietro si sente una sedia che si sposta, e poi più niente. Meglio non insistere.`);
  const e = MAPS[c[0]].exits[0]; await C.fade(1, 220); C.sfx('door'); C.goto(c[0], e.x + 1, e.y - 1.6, 'up'); await C.fade(0, 260);
};
const dono = (C, k, ...L) => { if (F(k)) return; set(k); for (const [id, n] of L) C.give(id, n); C.save(); };

// ---------------------------------------------------------------- Portoventa: la casa a metà, e la casa dell'acqua alta
const pace = () => S.flags.c_meta || 0;
const fratello = turns('bortolo', `bortolo n| Piano, coi piedi! Fino a lì è legno, ed è casa mia. Da lì in poi è marmo, ed è casa di mia sorella.\naren n| Una casa sola?\nbortolo n| Era una casa sola. Poi si è dovuto rifare il pavimento.`, `bortolo n| Io ho la porta e lei ha la stufa. Mangio freddo da sei anni. Ma entro quando voglio.\nbortolo t| ...Cosa bolle, di là? No. Non me lo dica.`);
const sorella = turns('marina', `marina n| Il legno marcisce, il marmo no. Gliel'ho spiegato una volta sola, per un anno.\naren n| E come esce di casa, se la porta è sua?\nmarina n| Dalla finestra. Con dignità.`, `marina n| Faccio la zuppa per due. È un errore di misura. Sei anni, che lo sbaglio.\nmarina n| Lo dica, di là, che la zuppa è troppa. No, non lo dica.`);
const riferisci = async C => {
  C.scene(); await D(C, `| La pentola è grande, le scodelle pronte sono due. Una è asciutta da sei anni, e non ha un filo di polvere.\nbortolo n| (Che cosa dice?)\nmarina n| (Che cosa dice, lui?)\n| Sono a quattro passi. Guardano tutti e due Aren.`);
  const r = await C.choose('Che cosa riferire?', ['Le parole esatte', 'Quello che volevano dire', 'Niente: versare la zuppa']);
  await D(C, [`aren n| Lei dice che il legno marcisce. Lui dice che il marmo è freddo.\nmarina n| Lo so che è freddo! Metto due paia di calze!\nbortolo s| Due? E perché non l'hai detto?\nmarina a| Perché avevi ragione!\n@wait 500\n| Silenzio. È la prima volta in sei anni che uno dei due lo dice.`, `aren n| Lei dice che la zuppa è troppa. Lui dice che la porta è pesante, da aprire da solo.\nbortolo s| Io non ho detto questo.\nmarina s| Neanch'io.\n@wait 400\nmarina n| ...Però è vero.\nbortolo n| ...È una porta pesantissima.`, `| Aren riempie due scodelle e le posa in mezzo alla stanza, metà sul legno e metà sul marmo.\naren n| Si raffredda.\n| Si siedono per terra, uno di qua e una di là. Bortolo assaggia. Smette di masticare.\nbortolo t| È quella della mamma.\nmarina n| È sempre stata quella della mamma. Bastava chiedere.`][r]);
  S.flags.c_meta = 1; await D(C, `| Bortolo si alza e va ad aprire la porta. La tiene aperta. Marina guarda la finestra, poi la porta, e passa di lì. Fa un giro del canale e rientra, come se niente fosse.\nmarina f| Scorre bene.\nbortolo f| L'ho oliata. Ogni domenica. Per sicurezza.`); dono(C, 'c_metaDono', ['pozione2', 2], ['tisana', 2]); await D(C, `marina n| Prendete. A Portoventa le cose si pagano, e questa valeva.`); C.save(); rifai(C);
};
const momi = async C => {
  if (!F('c_momi')) { C.scene(); await D(C, `momi n| Attenti alla testa! Qui i mobili li teniamo alti. Quando il canale sale, la gente ricca prenota la gondola. Io prenoto il tavolo.\naren n| Sale spesso?\nmomi f| Le tacche sono lì, sulla libreria. Guardi, guardi. Si paga solo per uscire.`); return set('c_momi'); }
  return turns('momiT', `momi n| Ho settantotto anni e so nuotare in tutte le stanze.`, `momi n| Il doge ha detto che l'acqua alta non esiste. L'ha detto da un balcone.`)(C);
};
const tacche = async C => {
  C.scene(); await D(C, `| Sul fianco della libreria ci sono delle tacche, incise col coltello. Accanto, delle date. Le più basse arrivano al ginocchio, l'ultima quasi alla spalla.\naren s| L'acqua è arrivata fin qui?`); if (F('c_tacche')) return D(C, `momi n| Quest'anno tornano per la festa. Ho affilato il coltello.`);
  await D(C, `momi n| L'acqua? No. Quella è la Nina, a sei anni. Quello è Toni, a dodici: guardi che salto, in un'estate sola.\n@wait 300\nmomi t| L'acqua è una scusa. Se dico che non mi muovo per via delle tacche dell'acqua, il compratore del Banco capisce. Se gli dico dei ragazzi, mi fa un prezzo.\naren n| E loro dove sono?\nmomi f| In giro per il mondo, alti. Venga qui. Si metta contro il legno.`);
  if (await C.choose('Sior Momi ha già il coltello in mano, dalla parte giusta.', ['Appoggiarsi alla libreria', 'Un\'altra volta']) === 0) { await D(C, `@sfx slash\n| Una tacca nuova, e accanto una parola: «Aren».\nmomi n| Ecco. Adesso deve tornare. Le tacche da sole non servono a niente, ce ne vogliono due.\naren f| Io però non cresco più.\nmomi n| Lo dicono tutti.`); if (dentro('brando')) await D(C, `brando n| Posso anch'io?\nmomi n| La libreria finisce prima, giovanotto.`); dono(C, 'c_tacche', ['sale', 1], ['pozione2', 1]); }
  C.save();
};
// ---------------------------------------------------------------- Vostrad: la stanza calda, e il giocattolaio
const hilde = turns('hilde', `hilde n| Chiudete, chiudete, che esce! In questa stanza ci sono tre famiglie e una stufa. La stufa è l'unica che non si lamenta.`, `hilde n| Ogni famiglia porta quello che ha. I Brandt portano il carbone. I Lom portano le coperte. Noi portiamo la nonna.\ngreta f| La nonna sono io.`, `hilde n| Quando fuori è buio e il carbone è finito, uno racconta. Finché uno racconta, nessuno guarda la stufa.`);
const otti = async C => {
  if (F('c_storia')) return turns('otti', `otti f| La racconto io, adesso, la tua storia! Ho cambiato la fine. E anche l'inizio.`, `otti n| Il mio numero è centotrentadue. Ma qui dentro non vale: qui dentro sono Otti.`)(C);
  C.scene(); await D(C, `otti n| Chi entra e si scalda deve pagare.\naren n| Quanto?\notti n| Una storia. Corta va bene. Vera è meglio. Senza soldati, che di quelli ne abbiamo.`);
  const r = await C.choose('Tre famiglie si voltano ad ascoltare. Il carbone è quasi finito.', ['La gara delle zucche', 'Il lupo e l\'unguento', 'Non mi viene niente']);
  await D(C, [`aren n| Al mio paese c'è un uomo che ogni anno vince la gara delle zucche. È l'unico che partecipa.\notti n| Allora vince facile.\naren n| No. Una volta è arrivato secondo.\n@wait 500\n| Qualcuno, in fondo, comincia a ridere. Poi un altro. La risata fa il giro della stanza e torna indietro.\notti r| E chi è arrivato primo?!\naren f| La zucca.`, `aren n| Una volta un lupo si è mangiato la mia medicina. Un barattolo intero. Sapeva di menta.\notti s| Ed è guarito?\naren n| Non era malato.\notti s| E tu?\naren n| Io sì.\n@wait 400\notti r| Allora aveva ragione il lupo! Era buona!\n| Ridono anche quelli che fingevano di dormire.`, `aren t| Scusate. Non me ne viene neanche una.\n@wait 500\notti n| È vera?\naren n| Sì.\notti n| È corta. È senza soldati.\n| La bambina ci pensa su, poi annuisce, molto seria.\notti f| Vale. Domani però ne porti due.`][r]);
  await D(C, `| Per un po' nessuno guarda la stufa. Quando se ne ricordano, il carbone è spento da un pezzo, e nella stanza fa ancora caldo.\ngreta f| Pagato. E questo è il resto.`); dono(C, 'c_storia', ['tisana2', 2], ['pozione3', 1]);
};
const scaffale = C => D(C, F('c_soldati') ? `| Il reggimento con gli ombrelli. Il capitano ne ha uno a righe.` : (set('c_soldati'), `| Soldatini di latta, in fila per dieci. Divisa giusta, bottoni giusti. Solo che al posto del fucile hanno tutti un ombrello.\nottokar n| La circolare dice: «Soldatini, uno su ogni scaffale, con l'arma d'ordinanza.» Non dice quale ordinanza.\naren n| E se qualcuno controlla?\nottokar n| È venuto un ispettore. Li ha guardati a lungo. Poi ne ha comprato uno, e fuori pioveva.`));
const nonno = affida('pacco', `ottokar n| Voi viaggiate. Si vede dagli stivali: hanno tre tipi di fango.\nottokar n| Mia nipote abita ad Altariva. Mirta. La posta non passa il confine da due inverni: i pacchi tornano indietro, e la carta è sempre più stanca.\n| Sul banco c'è un pacchetto, legato con lo spago. È stato spedito nove volte. I timbri si sono mangiati l'indirizzo.`, `ottokar f| Sta a ovest, di qua dal canale largo. Riconoscerete la bambina: fa domande.\n| Il pacchetto pesa poco. A muoverlo, fa una nota sola.`, `ottokar n| Capisco. È lontano. Lo dice anche il pacco.`, () => `ottokar n| Altariva, a ovest. Mirta. Se il pacco suona, non spaventatevi: è contento.`, () => F('p_dato'), async C => {
  await D(C, `| Aren posa sul banco un foglio piegato in otto. È un disegno: un signore con i baffi, una bambina, e fra loro un carillon grande come una casa. Sotto, in stampatello: «NONNO, MANCA LA CHIAVE.»\nottokar f| Certo che manca. Eccola qui.\n| Dalla tasca del grembiule tira fuori una chiavetta di ottone.\naren s| Se l'è dimenticata?`);
  const r = await C.choose('Ottokar gira la chiave fra le dita.', ['«Gliela portiamo noi.»', '«L\'ha tenuta apposta.»']);
  await D(C, r === 0 ? `ottokar n| No, no. Grazie. Se gliela portate, lo sente da sola. Una volta, due, e poi lo mette sullo scaffale.\nottokar n| Se la tengo io, invece, dobbiamo sentirlo insieme.` : `ottokar f| Lei è uno che i pacchi li capisce.\nottokar n| Una guerra può fermare la posta. Ma se uno ha il carillon e l'altro ha la chiave, prima o poi qualcuno prende una carrozza.`);
  await D(C, `@wait 300\n| Appende la chiave a un chiodo, sopra il banco, dove si vede da ogni punto della stanza. Poi stacca un ombrellino dal soldatino più vecchio.\nottokar n| Questo è per voi. Lui è in pensione, e qui dentro non piove.`); C.give('ombrelloL', 1);
}, turns('ottokar', `ottokar n| Faccio soldatini. È l'unica cosa per cui mi danno ancora la latta.`, `ottokar n| Un giocattolo riuscito è quello che si rompe a furia di giocarci. Gli altri sono soprammobili.`));
// ---------------------------------------------------------------- Altariva: Mirta, e la suggeritrice
const mirta = async C => {
  if (corso('pacco') && !F('p_dato')) {
    C.scene(); await D(C, `mirta s| Quello è lo spago del nonno! Fa un nodo che si chiama «pazienza»!\n| Il nodo richiede quattro minuti. Dentro il pacco c'è un carillon, e in cima un soldatino con un ombrello.\nmirta f| È lui! È il capitano! ...Non suona.\naren n| Forse manca qualcosa.\n| Mirta gira il carillon. Sul fondo c'è un buchino piccolo, a forma di trifoglio.\nmirta n| Manca la chiave. Il nonno non dimentica mai niente.\n@wait 400\nmirta f| ...Ah. *Ah.* Furbo.`);
    const r = await C.choose('Mirta ha già preso un foglio e tre matite.', ['«Cosa gli scrivi?»', 'Aspettare in silenzio']); await D(C, r ? `| Disegna per dieci minuti, con la lingua fra i denti. Piega il foglio in otto, e poi ancora un po', perché sia più segreto.` : `mirta n| Che manca la chiave. Così lui sa che ho capito, ma non sa che ho capito che lui sapeva.\naren s| ...Giusto.`);
    await D(C, `mirta d| Portateglielo voi, che non avete bisogno dei bolli.`); set('p_dato'); C.sfx('chest'); C.save(); return rifai(C);
  }
  return F('p_dato') ? turns('mirtaP', `mirta f| Ho messo il capitano sul davanzale. Così vede arrivare le carrozze.`, `mirta n| Sai cosa suona? Io no. Però ogni sera provo a indovinare, e certe sere è bellissima.`)(C) : turns('mirta', `mirta n| Mamma è al mercato. Io sono di guardia. Hai una parola d'ordine? No? Allora siediti, che la inventiamo.`, `mirta n| Mio nonno fa i giocattoli, ma abita dall'altra parte. Dall'altra parte di cosa, non l'ho capito. È sempre tutto un prato.`)(C);
};
const fiori = () => stato('fiori') === 2;
const delfina = async C => {
  if (F('c_buca')) return fiori() ? turns('delfinaF', `delfina f| (Anemoni. Tutte le notti.) Quarant'anni che dico le parole degli altri, e qualcuno ne ha trovate due per me.`, F('f_detto') ? `delfina r| Il biglietto è firmato «Aldo». Il mio nome, invece, l'ha sbagliato. Non glielo suggerisco. Voglio vedere se ci arriva.` : `delfina n| Non so chi sia. So che ha gli stivali asciutti e che trattiene il fiato, quando passa. Ho un buon orecchio.`)(C) : turns('delfina', `delfina n| La gente applaude chi parla. Io applaudo chi si ricorda.`, `delfina n| (Adesso diresti: «Arrivederci».)\naren n| Arrivederci. ...Ah.`)(C);
  C.scene(); await D(C, `| Una donna in nero, con un copione sulle ginocchia. Parla pianissimo, eppure si capisce tutto.\ndelfina n| («Buongiorno. È lei la suggeritrice?»)\naren n| Buongiorno. È lei la...\n@wait 300\naren s| ...Come ha fatto?\ndelfina f| (Mestiere.) Sto nella buca, sotto il palco. Lo spettacolo lo vedo tutto dal basso: conosco il teatro per le scarpe.\ndelfina n| Trent'anni, e non ho mai detto una battuta ad alta voce. Stasera però sono sola in casa, e il copione è lì.`);
  const r = await C.choose('Sul copione c\'è una battuta segnata in rosso. È l\'ultima della commedia.', ['Suggerirgliela', 'Applaudire e aspettare', '«Ne dica una sua.»']);
  await D(C, [`aren n| («E adesso, signori, aprite le finestre.»)\ndelfina d| E ADESSO, SIGNORI, APRITE LE FINESTRE!\n| Dall'altra parte del canale si aprono, davvero, tre finestre.`, `| Aren batte le mani, piano. Lei si guarda alle spalle, per vedere chi è entrato.\n@wait 500\ndelfina s| ...Per me?\ndelfina d| Allora... E ADESSO, SIGNORI, APRITE LE FINESTRE!\n| Un cane, nella via, abbaia convinto.`, `delfina s| Una mia?\n@wait 600\n| Guarda il copione. Lo chiude. Ci mette parecchio.\ndelfina d| ...HO SEMPRE TROVATO IL TERZO ATTO TROPPO LUNGO!\n| Si copre la bocca con le mani. Sta ridendo.`][r]);
  await D(C, `delfina r| Che voce! Avevo una voce, là sotto! Tenga, tenga. È per la gola. Io stasera la mia la consumo tutta.`); dono(C, 'c_buca', ['tisana3', 2], ['pozione4', 1]);
};
// ---------------------------------------------------------------- Chi ci abita e che cosa si tocca
const VESTE = {
  casaMeta(act) { act('zuppaM', pace() ? 'Guarda la pentola' : 'Guarda la zuppa', C => pace() ? D(C, `| Due scodelle nell'acquaio. Tutte e due sporche.`) : riferisci(C)); act('cassMeta', 'Guarda', C => D(C, `| Una fattura, incorniciata: «Pavimento. Metà legno, metà marmo. Il cliente non ha voluto spiegazioni, e neanche la cliente.»`)); },
  casaAcqua: act => act('tacche', 'Guarda le tacche', tacche),
  casaStufa: act => act('stufaK', 'Scaldarsi', C => D(C, `| La stufa è tiepida. Intorno, sul pavimento, ci sono tre semicerchi di gesso: vicino i bambini, in mezzo i vecchi, fuori chi dice di non avere freddo.`)),
  casaGiochi(act) { act('scaffaleG', 'Guarda i soldatini', scaffale); act('bancoG', 'Guarda il banco', C => D(C, stato('pacco') === 2 ? `| Sopra il banco c'è una chiavetta di ottone, appesa a un chiodo. Sotto, un biglietto: «Non in vendita. In attesa.»` : `| Lime, pinze, un barattolo di vernice rossa. Un cavallo a dondolo grande come un pollice, con la sella cucita davvero.`)); },
  casaMirta: act => act('tavMirta', 'Guarda il tavolo', C => D(C, F('p_dato') ? `| Un carillon che non suona, al posto d'onore. Il soldatino ha l'ombrello aperto. Mirta gli ha disegnato la pioggia.` : `| Un disegno a matita: una bambina e un signore con i baffi, ai due lati di una riga. La riga è stata cancellata tante volte che lì la carta è bucata.`)),
  casaBuca(act) { act('copione', 'Leggi il copione', C => D(C, `| «La Principessa», atto terzo. A margine, a matita, minuscolo: «Qui respira.» «Qui dimentica sempre.» «Qui piange davvero, non suggerire.»`)); act('fioriD', 'Guarda i fiori', C => D(C, fiori() ? `| Anemoni freschi, con un nastro. Il vaso è troppo piccolo: non era previsto che servisse.` : `| Un vaso vuoto, molto pulito.`)); },
};
STORY.dress = (m, W) => { una.dress(m, W); if (!S.storia) VESTE[m]?.((id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }); };
const GENTE = {
  casaMeta(N) { if (pace()) { N('bortolo', 6, 7.4, 'right', turns('bortoloP', `bortolo f| Abbiamo deciso: il tappeto lo mettiamo in mezzo. Adesso litighiamo sul colore.`)); N('marina', 10, 7.4, 'left', turns('marinaP', `marina f| La finestra l'ho chiusa. Entrava uno spiffero da sei anni.`)); } else { N('bortolo', 6, 5.6, 'left', fratello); N('marina', 11, 5.8, 'right', sorella); } },
  casaAcqua(N) { N('momi', 9.6, 6.6, 'left', momi); },
  casaStufa(N) { N('hilde', 9.6, 5.8, 'left', hilde); N('otti', 6.6, 8.4, 'up', otti, F('c_storia') ? {} : { segno: 1 }); N('contadino', 13, 6.4, 'left', turns('lom', `contadino n| Mia moglie dorme nel turno di giorno, io in quello di notte. Ci salutiamo sulla porta del letto.`), { id: 'lom', name: 'Signor Lom' }); },
  casaGiochi(N) { N('ottokar', 11.4, 6.2, 'left', nonno, { segno: APERTE.vostrad() && !stato('pacco') || corso('pacco') && F('p_dato') }); },
  casaMirta(N) { N('mirta', 8.4, 6.4, 'left', mirta, { segno: corso('pacco') && !F('p_dato') }); },
  casaBuca(N) { N('delfina', 5.4, 6, 'right', delfina); },
};
STORY.npcs = m => { const L = una.npcs(m); if (!S.storia) GENTE[m]?.((look, x, y, dir, talk, o = {}) => L.push({ look, x, y, dir, talk, ...o })); return L; };
Object.assign(OSSERVA, {
  casaMeta: { letto: [`| Il letto di Bortolo. Il cuscino è girato verso il marmo.`, `| Il letto di Marina. Il cuscino è girato verso il legno.`] },
  casaAcqua: { cassa: [`| «Da portare su, in caso di acqua.» Dentro ci sono solo lettere.`], camino: [`| Il camino è stato alzato di quattro mattoni. Il tetto, a questo punto, anche.`] },
  casaStufa: { sacchi: [`| Il sacco del carbone. Sul fondo ce n'è un pezzo solo, avvolto in un fazzoletto. «Per il compleanno di Otti.»`], cassetti: [`| Tre cassetti, tre famiglie. Il quarto dice: «Di tutti». Dentro c'è una candela.`] },
  casaGiochi: { stufa: [`| Una stufa piccola come un giocattolo. Forse lo era.`], cassa: [`| «Resi.» Un orso con tre zampe. Qualcuno l'ha riportato perché ne aggiungessero un'altra. All'orso, a guardarlo, va bene così.`] },
  casaMirta: { camino: [`| Sul camino ci sono otto ricevute della posta. «Respinto.» «Respinto.» «Respinto.» Sull'ultima l'impiegato ha aggiunto: «Mi dispiace.»`], libreria: [`| Un atlante. Sul confine, a matita, una mano piccola ha disegnato una porta.`] },
  casaBuca: { libreria: [`| Quaranta commedie. Il dorso è consumato sempre nello stesso punto: l'ultima pagina.`, `| Un paio di scarpe da scena, sul ripiano. «Numero 36. Della prima principessa. Camminava come se piovesse.»`], trucco: [`| Uno specchio senza sedia. Chi sta nella buca non si trucca.`] },
});
