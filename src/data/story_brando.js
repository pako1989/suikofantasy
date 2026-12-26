/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Prequel di Brando: Il giuramento spezzato (Storia secondaria con esplorazione estesa e interazioni multiple)
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';
import { STORY } from './story.js';
import { MAPS } from './maps.js';

const qui = () => S.storia === 'brando';
// Il nome cambia solo mentre si gioca questa storia
const forte = MAPS.forte.name;
Object.defineProperty(MAPS.forte, 'name', { enumerable: true, get: () => qui() ? 'Forte Imperiale di Confine' : forte });
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };

STORY.npcs = m => {
  if (!qui()) return una.npcs(m);
  if (m === 'forte') {
    return [
      { look: 'nives', x: 16.5, y: 19, dir: 'up', id: 'nivesForte', talk: async C => {
        if (!F('brandoDeserto')) {
          await D(C, `nives f| Brando, ho preparato la borsa medica. Quando sei pronto, vai alla fucina a est per spezzare la tua spada e abbandonare l'Impero.`);
        } else {
          await D(C, `nives n| Il cancello sud è aperto. Andiamo verso il Passo dei Sospiri prima che arrivino i rinforzi.`);
        }
      }}
    ];
  }
  return una.npcs(m);
};

STORY.music = m => qui() ? (F('battagliaBrando') ? 'boss' : m === 'forte' ? 'forte' : 'brina') : una.music?.(m);
STORY.env = m => qui() ? (m === 'forte' ? 'mattina' : 'neve') : una.env?.(m);
STORY.noFoes = m => qui() ? false : una.noFoes(m);
STORY.exit = (m, to) => {
  if (!qui()) return una.exit?.(m, to);
  if (m === 'forte') {
    if (!F('brandoDeserto')) return async C => { await D(C, 'brando| Prima di lasciare il forte, devo andare alla fucina a est per spezzare la mia spada.'); };
    return async C => { await C.fade(1, 260); C.W.enter('passo', 20, 16, 'up'); await C.fade(0, 300); };
  }
  return null;
};
STORY.shop = async (act, C) => qui() ? D(C, 'brando| Qui nessuno vende nulla. O si obbedisce o si fugge.') : una.shop?.(act, C);

STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === 'forte') {
    const st = W.stage;
    // Cassa di provviste nel forte
    const p1 = st.prop('cassa');
    if (p1 && !F('cassaBrando')) {
      p1.act = {
        l: 'Ispeziona',
        run: async C => {
          set('cassaBrando');
          C.give('pozione', 2);
          C.give('tisana', 1);
          await D(C, 'brando| Razioni di emergenza e unguenti. Ci serviranno quando l\'Impero si accorgerà della nostra assenza.');
          C.obj('Parla con Nives o vai alla fucina a est per spezzare la tua spada');
        }
      };
    }
    // Fucina / Incudine per disertare
    const p2 = st.prop('fucina');
    if (p2) {
      p2.act = {
        l: 'Spezza la spada',
        run: async C => {
          if (!F('brandoDeserto')) {
            set('brandoDeserto');
            await D(C, `| Il cortile del Forte Imperiale di Confine. La neve cade silenziosa.
nives t| Brando, Vane ha appena ordinato la requisizione delle ultime coperte dei minatori. Hanno bambini che tremano nelle tende.
brando a| Ho servito questo impero per dieci anni credendo proteggesse la pace. Ma questo è solo saccheggio.
nives d| Io ho già preparato la borsa medica. Se parti tu, vengo anch'io. Un medico non fa lo scudo a un tiranno.`);

            const r = await C.choose('«Come rispondi all\'ordine di Vane?»', [
              '«Spezzo la mia spada sull\'incudine»',
              '«Sfido il Comandante a duello nel cortile»',
              '«Prendiamo le provviste e fuggiamo in silenzio»'
            ]);
            set('sceltaBrando', r);

            await D(C, [
              `| Brando estrae la lama d'ordinanza e la sbatte con furia sull'incudine della fucina, riducendola in pezzi.\nbrando d| Il mio giuramento all'Impero finisce qui.`,
              `| Brando punta i frammenti della lama spezzata contro il petto del guardiano.\nbrando d| Se Vane vuole processarmi, dovrà venirmi a cercare tra i ghiacci.`,
              `| Brando si volta di spalle, aprendosi la via d'uscita con la lama spezzata.\nbrando d| Non sacrificherò mai più innocenti per la loro gloria.`
            ][r]);

            await D(C, `| Dalle torri suona l'allarme generale! Il cancello sud è aperto.
brando f| Nives, muoviamoci! Attraversiamo il Passo dei Sospiri prima che mandino i segugi.`);

            C.obj('Lascia il forte dirigendoti verso il basso (cancello sud) per raggiungere il Passo dei Sospiri');
            C.save();
          }
        }
      };
    }
  }

  if (m === 'passo') {
    const st = W.stage;
    // Carro abbandonato nel passo
    const c = st.prop('cristallino');
    if (c && !F('carroPasso')) {
      c.act = {
        l: 'Ispeziona',
        run: async C => {
          set('carroPasso');
          C.give('bomba', 1);
          await D(C, 'nives| Un vecchio carico abbandonato dai contrabbandieri. C\'è un\'ecolite instabile. Potrebbe tornarci utile se ci attaccano.');
          C.obj('Prosegui lungo il passo innevato fino al falò al centro');
        }
      };
    }

    // Falò finale con l'imboscata
    const f = st.prop('falo');
    if (f) {
      f.act = {
        l: 'Accampati al falò',
        run: async C => {
          if (!F('battagliaBrando')) {
            set('battagliaBrando');
            await D(C, `| Il fuoco del bivacco illumina i crepacci di ghiaccio. Nives si scalda le mani.
nives s| Sento rumore di passi sulla crosta di neve. Non siamo soli.
brando d| Vane ha mandato i suoi segugi migliori. Preparati a combattere.`);

            C.music('boss');
            await C.battle('fuoco2');
            C.obj('Hai sconfitto i segugi imperiali! Parla di nuovo al falò per completare la storia.');
            C.save();
            return;
          }

          if (F('battagliaBrando') && !F('fineBrando')) {
            set('fineBrando');
            await D(C, `| Con la pattuglia imperiale respinta nei crepacci, la tempesta comincia a placarsi.
nives n| Hanno esaurito le scorte. Per un pezzo non ci inseguiranno.
brando f| Ottimo lavoro, dottoressa. La nostra diserzione è ufficiale.
nives s| E adesso dove andiamo?
brando n| Verso sud. Ho sentito parlare di un rifugio sicuro, un villaggio dove nessuno bussa alle porte con le armi spianate: Ponteluce.
nives r| Spero almeno che abbiano del buon tè caldo. Per il resto, ti seguo.`);

            C.obj('Prequel di Brando: Il giuramento spezzato completato!');
            C.save();
            chiudi('brando');
            await C.card('Il giuramento spezzato', 'Hai rinnegato l\'Impero insieme a Nives e scelto la via della libertà!', 5000);
            C.theEnd();
          }
        }
      };
    }
  }
};

export async function brando(W) {
  addMember('brando', 8);
  addMember('nives', 8);
  healAll();
  W.enter('forte', 17.5, 20, 'up', true);
  return W.run(async C => {
    C.scene();
    C.music('forte');
    await C.fade(0, 1400);
    
    await D(C, `| Prequel: Il giuramento spezzato (La storia di Brando e Nives)\n| Forte Imperiale di Confine, prima dell'alba.
brando n| Nives, hai sentito gli ultimi ordini del comando? Vogliono affamare il villaggio minerario.
nives n| Io ho giurato di curare la gente, non di fare la guardia agli aguzzini. Se tu rompi la tua spada, io arruolo me stessa con te.`);
    C.obj('Esplora il forte, parla con Nives e vai alla fucina a est per spezzare la tua spada');
  });
}
