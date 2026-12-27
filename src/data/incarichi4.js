// Incarico facoltativo del capitolo 1, a Ponteluce: otto pesi, uno non è giusto. Le regole comuni sono in incarichi.js, la bilancia in src/pesa.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { pesa } from '../pesa.js';
import '../art/propsI.js';
import { INCARICHI, VESTI, affida, corso, fatto, stato, rifai } from './incarichi.js';
const BUONE = 3, aperto = () => F('villaggioVisto') && F('furto') && !F('sera') && !F('fuoco') && !F('cap5');
INCARICHI.push({ id: 'pesi', t: 'Otto pesi, uno no', cap: 1, dove: 'Ponteluce', premio: 'un contrappeso', aperto,
  ora: () => F('e_sara') ? 'Sara ha scritto la lettera, e non per il motivo che sembrava. Bisogna dire qualcosa a Egisto, in piazza.' : F('e_falso') ? 'Un peso è falso, ma pesa troppo: chi compra ci guadagna. La lettera chi l\'ha scritta? La carta sapeva di sapone. Vicino alla locanda qualcuno fa il bucato.' : F('e_pesi') ? 'I pesi ci sono. La bilancia di Egisto è in piazza, accanto a lui.' : 'Qualcuno ha scritto che la pesa di Ada è falsa. Egisto, il verificatore, ha bisogno di due occhi buoni. Prima vanno chiesti i pesi ad Ada, alla bancarella.',
  poi: () => F('e_detto') ? 'Il peso falso ha un bollo nuovo, fatto apposta per lui. Adesso lo sanno tutti, e sulla bancarella di Ada compaiono uova che nessuno ha portato.' : 'Otto pesi, tutti giusti: c\'è scritto sul registro. In piazza ognuno sa la verità, e la tiene per sé per non offendere gli altri.' });
LOOKS.egisto = { skin: '#eac4a2', hair: '#8d8996', style: 'slick', eye: '#5a7a94', coat: '#7a5630', tail: 1, trim: '#d6b860', pants: '#3a3440', boots: '#2e2420', goggles: 1, old: 1 };
Object.assign(STORY.names, { egisto: 'Egisto' });
ITEMS.contrappesoE = { name: 'Contrappeso di Egisto', slot: 'acc', mod: { atk: 2, dif: 3 }, price: 0, d: 'Attacco +2, Difesa +3. Pesa esattamente un\'oncia. È l\'unica cosa al mondo di cui lui sia sicuro.' };

const ada = async C => {
  C.scene(); await D(C, `aren n| Ci servirebbero i pesi. Per il verificatore.\nmercante n| Lo dico a tutti, che la pesa è truccata. E poi uno si offende se qualcuno ci crede.\n| Ada tira fuori una cassetta di legno. Otto pesi di ferro, tutti uguali, lucidi di mani.\nmercante n| Erano di mia madre. Una libbra l'uno. Contateli prima di portarli via, e contateli quando tornate.\naren g| Non ti fidi?\nmercante n| Di voi sì. È lui che ha perso gli occhiali tenendoli in fronte.`);
  set('e_pesi'); Audio.sfx('chest'); ui.toast('Hai i <b>pesi di Ada</b>'); C.save(); rifai(C);
};
const bilancia = async C => {
  C.scene(); await D(C, `| Una bilancia da viaggio, a due piatti. Egisto la guarda da lontano, con gli occhi stretti.\negisto n| Otto pesi. Sette sono fratelli. L'ottavo no. Se è più leggero o più pesante, me lo direte voi. Un bravo verificatore ci mette tre pesate.\nnives n| E uno cattivo?\negisto n| Uno cattivo tira a indovinare.`);
  C.end(); const n = await pesa(8, 'Otto pesi, uno no', { buone: BUONE }); C.scene();
  if (n === null) return D(C, `egisto n| Con calma. Il ferro non scappa.`);
  S.flags.e_n = n; await D(C, `${n <= BUONE ? `egisto s| Già fatto? ...Avete mai pensato a un lavoro noioso?` : `egisto n| Non è stato svelto. Ma è giusto, e tra le due cose io scelgo sempre quella.`}\naren n| È questo. Lo stesso ferro, la stessa forma. Però scende.\negisto n| Scende.\n@wait 300\nnives n| Aspettate. Un bottegaio che imbroglia usa un peso leggero. Così dà meno farina.\naren s| E questo pesa di più. Quindi chi compra una libbra...\nnives s| ...ne porta a casa una e un pezzo.\n@wait 400\naren n| Ada si sta derubando da sola.`);
  await D(C, `egisto n| La lettera diceva solo: «La pesa di Ada è falsa. Vi prego, venite.» Niente firma.\nnives n| «Vi prego»? Chi denuncia qualcuno non prega.\negisto n| La carta sapeva di sapone. Io non ci vedo, signorina. Ma il naso è in ordine.`);
  set('e_falso'); C.save(); rifai(C);
};
const sara = async C => {
  C.scene(); await D(C, `aren n| Signora Sara. Lei fa il bucato, vero?\n@wait 300\ndonna s| ...L'avete arrestata?\naren s| Chi?\ndonna t| Ada. Per colpa della mia lettera. Io volevo solo che gliela aggiustassero, quella pesa.\nnives n| Lei sapeva che pesava troppo.`);
  await D(C, `donna n| Una libbra di farina mi dura sei giorni. Quella di Ada me ne dura sette. Da quando la miniera è chiusa, quel giorno in più lo conto.\ndonna t| Poi ho capito che lo contavo sulle spalle sue. Quella donna sbaglia da anni e non se n'è accorta. Se va avanti così, chiude.\naren n| Poteva dirglielo.\ndonna n| E lei si sarebbe vergognata. Così ho pensato: glielo dice uno con il cappello, e non è colpa di nessuno.\n@wait 300\nnives n| Non ha il cappello.\ndonna t| Ecco. Non ne faccio una giusta.`);
  set('e_sara'); C.save(); rifai(C);
};
const fine = async C => {
  await D(C, `egisto n| Allora. Il registro è aperto, la penna è bagnata. Che cosa scrivo?`);
  const r = await C.choose('Ada, dalla bancarella, fa finta di contare le cipolle.', ['«Uno è falso. In più.»', '«Otto pesi, tutti giusti.»', '«Un momento, ci penso.»']);
  if (r === 2) { await D(C, `egisto n| Pensare è gratis. È l'inchiostro che si secca.`); return false; }
  await D(C, `| Egisto non scrive. Prende il peso, lo capovolge e passa il pollice sul fondo. Lì c'è un bollo, quasi consumato.\negisto n| Una spiga e una E. Vent'anni fa ero nuovo del mestiere. Ne ho bollati otto, in questa piazza, per una donna che faceva i conti ad alta voce.\nnives s| La E è la sua.\negisto n| Il primo giorno che l'ho pesato, questo scendeva. Lei mi ha guardato e ha detto: «Quello è per chi ha figli.» E io ho messo il bollo.\n@wait 500\naren n| Quindi lei sapeva già qual era.\negisto n| Sapevo qual era vent'anni fa. Sono venuto a vedere se la figlia lo usava ancora.`);
  await D(C, `nives n| Signor Egisto. Gli occhiali li ha in fronte.\negisto f| Certo che li ho in fronte. Se li metto sul naso ci vedo, e se ci vedo devo scrivere.\n@wait 400\nmercante n| Guardate che sento tutto.\n| Ada è dietro la bancarella, con una cipolla in mano. È la stessa da un po'.\nmercante n| Mia madre l'ha riempito di piombo una sera, in cucina. A me ha detto solo: «Impara a riconoscerlo al tatto.» Avevo nove anni.`);
  if (!r) { set('e_detto'); await D(C, `egisto n| Allora scrivo il vero. «Peso falso, a vantaggio di chi compra.» La legge dice quanto si paga se è a danno. Per il contrario non ha previsto niente. Si vede che non era mai successo.\n| Prende un punzone dalla tasca e batte un colpo solo. Accanto alla spiga adesso c'è una seconda spiga.\negisto n| «Falso autorizzato.» L'ho inventato adesso.\nmercante a| E ora lo sanno tutti!\n@wait 300\nmercante n| ...Chi ha lasciato due uova sul banco?`); }
  else await D(C, `| Egisto intinge la penna, chiude gli occhi e scrive: «Otto su otto».\nmercante n| Così è una bugia.\negisto n| È una bugia di un'oncia. Ne ho firmate di più pesanti, e quelle non sfamavano nessuno.\naren n| Sara crede che Ada non lo sappia. Ada crede che non se ne sia accorto nessuno.\nnives f| E tu vuoi andare a dirglielo?\naren f| Io? Io non so nemmeno contare le cipolle.`);
  const ben = (S.flags.e_n || 9) <= BUONE; await D(C, `egisto n| Tenete. È il primo che ho fatto io, da apprendista. Questo sì che è giusto.${ben ? '\negisto n| E queste sono per il lavoro. Tre pesate. Mio nipote ce ne mette undici.' : ''}`); C.give('contrappesoE', 1); C.gold(ben ? 40 : 20); return true;
};
const egisto = affida('pesi', `egisto n| Voi. Quanti siete?\naren s| ...Tre?\negisto n| Bene. Allora non ci vedo così male.\negisto n| Egisto, verificatore dei pesi e delle misure. Qualcuno mi ha scritto che la pesa di Ada è falsa. Ho la bilancia, ho il registro. Ma ho perso gli occhiali, e senza non distinguo un peso da una pagnotta.\nnives n| Signore, li ha in...\negisto n| Persi, signorina. Una tragedia.`,
  `egisto n| Chiedete i pesi ad Ada, qui alla bancarella. Con garbo: se uno dice «verifica», la gente sente «manette».`, `egisto n| Capisco. Aspetterò che passi un falco. Anche quelli, dicono, ci vedono bene.`,
  () => F('e_falso') ? `egisto n| Sapeva di sapone, quella lettera. Sapone buono, e panni stesi. C'è qualcuno che lava, vicino alla locanda?` : F('e_pesi') ? `egisto n| La bilancia è qui accanto. Tre pesate, se siete bravi.` : `egisto n| I pesi li ha Ada, alla bancarella. Otto. Con garbo.`,
  () => F('e_sara'), fine, C => turns('egisto' + (F('e_detto') || 0), ...(F('e_detto') ? [`egisto f| Dovrò scrivere un articolo di legge nuovo. «Dei pesi troppo onesti.» Mi terrà occupato fino alla pensione.`, `egisto n| Le uova sul banco sono sei. Nessuno ha visto niente. Bella vista, in questo paese.`] : [`egisto n| Otto su otto. È il registro più ordinato che abbia mai falsificato.`, `egisto n| Li ho ritrovati, sapete, gli occhiali. Erano dove li avevo lasciati.`]))(C));

// La bilancia compare quando ci sono i pesi, e resta lì finché non si cambia mappa
VESTI.push((m, W) => { if (m !== 'ponteluce' || S.storia) return; const st = W.stage, serve = aperto() && corso('pesi') && F('e_pesi') && !F('e_falso'), p = st.prop('pesaP') || serve && st.addProp('pesaP', 6.4, 19.5, { id: 'pesaP' }); if (!p) return; p.act = serve ? { l: 'Pesa', run: bilancia } : null; p.segno = serve ? 1 : 0; });
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'ponteluce' || S.storia || !aperto()) return L; const c = corso('pesi');
  L.push({ look: 'egisto', x: 7.8, y: 19, dir: 'right', segno: !stato('pesi') || c && F('e_sara'), talk: egisto });
  const n = L.find(q => q.look === 'mercante'), s = L.find(q => q.look === 'donna');
  if (c && !F('e_pesi') && n) { n.talk = ada; n.segno = 1; delete n.verb; }
  if (c && F('e_falso') && !F('e_sara') && s) { s.talk = sara; s.segno = 1; }
  if (fatto('pesi') && s && !F('e_dopo')) s.talk = async C => { set('e_dopo'); C.scene(); await D(C, F('e_detto') ? `donna f| Lo sapeva! Lo sapeva da sempre, quella testona. Stamattina le ho portato due uova. Non dirle che sono stata io.` : `donna n| Il signore ha detto che è tutto a posto. Meno male. ...È vero, che è tutto a posto?\naren f| Una libbra le dura sempre sette giorni?\ndonna f| Sette. Allora sì.`); C.save(); rifai(C); };
  return L;
};
