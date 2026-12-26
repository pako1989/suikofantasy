// Espansione: Il Crepuscolo delle Corone
// Una nuova campagna nello stesso mondo: impero in rovina, cospirazioni politiche, nuovi personaggi e scelte.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { CHARS, SKILLS } from './chars.js';
import { LOOKS } from './looks.js';
import { MAPS, M } from './maps.js';
import { chiudi } from './storie.js';

LOOKS.aethel = { skin: '#f0c09a', hair: '#7b4a2c', style: 'spiky', eye: '#3f9c8c', coat: '#2f5f8f', weapon: 'spada' };
LOOKS.vespera = { skin: '#f8d6ba', hair: '#8fb8e8', style: 'long', eye: '#a05ad8', coat: '#4a2342', robe: '#3a1c36', weapon: 'bastone', fem: 1 };
LOOKS.caspian = { skin: '#c98d62', hair: '#3a2a26', style: 'short', eye: '#6a4a2a', coat: '#8a4b2e', weapon: 'martello' };

export const EXP_CHARS = {
  aethel: { name: 'Aethel', full: 'Aethelgard', role: 'Cavaliere Esiliato', st: { pv: [135, 17], pe: [45, 5], atk: [25, 3.4], dif: [16, 2.2], mag: [10, 1.3], res: [13, 1.8], vel: [13, .7] }, mov: 4, rng: 1, sk: [['fendente', 1], ['affondo', 2]], ris: 'vohl', bio: 'Ha servito tre imperatori e visto crollare due troni. Non crede più ai giuramenti.' },
  vespera: { name: 'Vespera', full: 'Vespera Vane', role: 'Arcanista Ribelle', st: { pv: [90, 11], pe: [110, 10], atk: [12, 1.4], dif: [10, 1.5], mag: [26, 3.5], res: [22, 2.8], vel: [14, .7] }, mov: 3, rng: 4, magA: 1, sk: [['dardo', 1], ['scarica', 2]], ris: 'protocollo', bio: 'Ex archivista del palazzo imperiale. Conosce i segreti che i libri di storia hanno omesso.' },
  caspian: { name: 'Caspian', full: 'Caspian Crest', role: 'Veterano di Frontiera', st: { pv: [150, 19], pe: [40, 4], atk: [26, 3.5], dif: [19, 2.5], mag: [8, 1], res: [10, 1.4], vel: [10, .5] }, mov: 3, rng: 1, sk: [['spazzata', 1], ['provoca', 2]], ris: 'conto', bio: 'Veterano delle fortificazioni imperiali. Protegge chi non ha voce.' }
};
for (const k in EXP_CHARS) CHARS[k] = EXP_CHARS[k];

export const EXP_MAPS = {
  capitale: { name: 'Capitale Imperiale in Rovina', theme: 'marmo', env: 'tramonto', music: 'rocca', build: () => {
    const m = new M(40, 30, '.');
    m.rect(0, 0, 40, 3, '#').rect(0, 27, 40, 3, '#').rect(0, 0, 3, 30, '#').rect(37, 0, 3, 30, '#');
    m.path([[20, 27], [20, 15], [18, 3], [30, 10]], 4, ',');
    m.put(['comando', 20, 8], ['statua', 20, 14], ['lampione', 12, 12], ['lampione', 28, 12], ['cassa', 5, 5, { id: 'archivio' }], ['cassa', 34, 5], ['portale0', 20, 3, { id: 'portaCatacombe' }]);
    return m.out();
  }, exits: [{ x: 18, y: 2, w: 4, h: 1, to: 'catacombe', tx: 18, ty: 32, dir: 'up' }], save: [20, 16] },
  catacombe: { name: 'Catacombe del Tradimento', theme: 'roccia', env: 'miniera', music: 'cella', build: () => {
    const m = new M(36, 36, '#');
    m.path([[18, 34], [18, 18], [10, 10], [26, 10]], 4, 'f');
    m.put(['cristallo', 12, 12], ['cristalloV', 24, 12], ['falo', 18, 18, { id: 'falo' }], ['macerie', 15, 22], ['cassa', 18, 10, { id: 'prove' }]);
    return m.out();
  }, exits: [{ x: 16, y: 35, w: 4, h: 1, to: 'capitale', tx: 20, ty: 5, dir: 'down' }, { x: 26, y: 8, w: 3, h: 1, to: 'trono', tx: 15, ty: 27, dir: 'up', need: 'trovateProve', no: 'Prima devo trovare i documenti compromettenti nelle catacombe.' }], save: [18, 18], foes: [['mina1', 14, 14], ['mina2', 22, 14]] },
  trono: { name: 'Il Trono di Cenere', theme: 'rovina', env: 'fuoco', music: 'boss', build: () => {
    const m = new M(30, 30, '#');
    m.rect(8, 8, 14, 14, 'r').path([[15, 28], [15, 15]], 4, '.');
    m.put(['pilastroR', 10, 10], ['pilastroR', 20, 10], ['stele', 15, 8, { id: 'steleCorone' }], ['falo', 15, 20, { id: 'falo' }]);
    return m.out();
  }, exits: [], save: [15, 20] }
};
Object.assign(MAPS, EXP_MAPS);

const una = { dress: STORY.dress };
STORY.dress = (m, W) => {
  una.dress?.(m, W);
  if (S.storia !== 'expansion') return;

  const st = W.stage;
  if (m === 'capitale') {
    const p = st.prop('archivio');
    if (p && !F('archivioLetto')) p.act = {
      l: 'Esamina i registri',
      run: async C => {
        set('archivioLetto');
        await D(C, `aethel n| Registri delle tasse, ordini militari... e pagamenti a nomi che non compaiono in nessun registro imperiale.
          vespera s| Sono i contratti del Cancelliere. Qualcuno li ha nascosti prima della caduta.
          aethel d| Se vogliamo accusarlo, ci servono le prove complete. Cerchiamole nelle catacombe.`);
        C.obj('Esplora le Catacombe del Tradimento');
        C.save();
      }
    };
  }

  if (m === 'catacombe') {
    const p = st.prop('prove');
    if (p && !F('trovateProve')) p.act = {
      l: 'Ispeziona i documenti',
      run: async C => {
        set('trovateProve');
        C.give('pozione', 2);
        await D(C, `| Aethel apre la cassa nascosta tra le macerie. All'interno ci sono registri sigillati con il sigillo imperiale.
          vespera n| Guardate questi nomi. Il Cancelliere non stava solo tassando le province: le stava vendendo a compagnie mercenarie straniere!
          aethel t| Abbiamo le prove. Ora dobbiamo raggiungere Il Trono di Cenere e affrontarlo.
          | Un uomo emerge dal passaggio laterale, appoggiandosi a un martello scheggiato.
          caspian n| Se cercate il Cancelliere, vengo con voi. Ho un conto in sospeso con lui.`);
        await C.join('caspian', 8);
        C.obj('Raggiungi Il Trono di Cenere');
        C.save();
      }
    };
  }

  if (m === 'trono') {
    const p = st.prop('steleCorone');
    if (p && !F('custodeSconfitto')) p.act = {
      l: 'Esamina la stele',
      run: async C => {
        if (!F('trovateProve')) {
          await D(C, 'vespera n| La stele reagisce ai documenti. Senza le prove, il sigillo non si apre.');
          C.obj('Trova i documenti nelle Catacombe del Tradimento');
          return;
        }
        await D(C, `aethel d| Cancelliere! Le tue firme sono qui. Il popolo saprà cosa hai fatto.
          | Il pavimento trema. Dal cuore del trono si solleva il Custode della Soglia.`);
        const esito = await C.battle('custode');
        if (esito !== 'win') return;
        set('custodeSconfitto');
        await D(C, 'vespera s| Il nucleo è scoperto. Possiamo distruggerlo... oppure usarlo per convocare le province.');
        const finale = await C.choose('Che ne sarà del Cuore Imperiale?', [
          'Distruggere il Cuore e porre fine al potere dell’Impero.',
          'Consegnare le prove alle province e fondare un consiglio.'
        ]);
        set('finaleCorone', finale === 0 ? 'cuore' : 'consiglio');
        if (finale === 0) {
          await D(C, 'aethel d| Nessun trono vale il prezzo della libertà. Che finisca qui.');
          await C.card('Il Crepuscolo delle Corone', 'Finale: Cenere e Libertà', 5000);
        } else {
          await D(C, 'aethel d| Nessun altro imperatore. Da oggi le province decideranno insieme.');
          await C.card('Il Crepuscolo delle Corone', 'Finale: Il Patto delle Province', 5000);
        }
        chiudi('expansion');
        C.save();
        C.theEnd();
      }
    };
  }
};

export async function startExpansion(W) {
  S.storia = 'expansion';
  S.mode = 'world';
  S.party = [];
  S.roster = {};
  S.flags = {};
  S.foes = {};
  S.chests = {};
  S.met = {};
  S.items = { pozione: 3, tisana: 2 };
  S.gold = 500;
  addMember('aethel', 8);
  addMember('vespera', 8);
  healAll();
  W.enter('capitale', 20, 15, 'up', true);

  return W.run(async C => {
    C.scene();
    // Intro della nuova storia
    await C.card('Il Crepuscolo delle Corone', 'Campagna Espansione · L\'Impero in Rovina', 4000);
    C.music('rocca');
    await C.fade(0, 1200);

    await D(C, `| Le campane della capitale suonano a morto, ma nessuno sa chi sia il defunto.
      | Aethelgard osserva le guglie di marmo nero dal parapetto del palazzo imperiale.
      aethel n| L'impero sta marcendo dall'interno. Il Cancelliere ha sigillato i sigilli.
      | Una figura incappucciata emerge dalle ombre del colonnato.
      vespera n| Non è solo marmo, cavaliere. Sotto il trono c'è qualcosa che batte. Un cuore di ferro che non ha mai smesso di esigere tributi.`);

    const scelta = await C.choose('Il Cancelliere offre un salvacondotto in cambio del silenzio.', [
      '«Accetteremo per scoprire dove porta il corridoio segreto.»',
      '«Rifiutiamo e raduniamo la resistenza nei bassifondi.»'
    ]);
    set('espScelta', scelta);

    if (scelta === 0) {
      await D(C, `aethel t| Faremo il loro gioco fino in fondo.
        vespera c| Saggia mossa. Ho già le chiavi dei sotterranei.`);
    } else {
      await D(C, `aethel t| La nostra spada non ha mai servito i tiranni.
        vespera s| Preparate le lame. La capitale brucerà prima di piegarsi.`);
    }

    await C.card('Atto I', 'La Notte dei Mandatari', 3000);
    C.obj('Esplora le Catacombe del Tradimento a nord della capitale');
    C.save();
  });
}
STORY.expansion = startExpansion;
