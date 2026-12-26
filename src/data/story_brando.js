/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Prequel di Brando: Il giuramento spezzato (Storia secondaria completa)
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';
import { STORY } from './story.js';

const qui = () => S.storia === 'brando';
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };

STORY.npcs = m => qui() ? [] : una.npcs(m);
STORY.music = m => qui() ? (F('battagliaBrando') ? 'boss' : 'duello') : una.music?.(m);
STORY.env = m => qui() ? 'neve' : una.env?.(m);
STORY.noFoes = m => qui() ? false : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.shop = async (act, C) => qui() ? D(C, 'brando| Qui non ci sono mercanti, solo lame e freddo.') : una.shop?.(act, C);

STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === 'forte') {
    const st = W.stage;
    const p = st.prop('fabbro') || st.prop('sergente');
    if (p) {
      p.act = {
        l: 'Affronta il comando imperiale',
        run: async C => {
          if (!F('brandoAtto1')) {
            set('brandoAtto1');
            await D(C, `| Forte Imperiale di Ghiaccio, cinque anni prima. La neve sferza le mura.
vane a| Capitano Brando! Il governatore ha ordinato di confiscare le ultime riserve dei minatori, anche se questo significa lasciarli morire di stenti. Eseguite subito!
brando a| Non lo farò. Quei minatori hanno già dato tutto ciò che avevano all'Impero. Questo non è un ordine, è un crimine.
vane r| State mettendo in discussione l'autorità imperiale? Riflettete bene sulle conseguenze, Capitano.
brando d| Ho riflettuto abbastanza.`);

            const r = await C.choose('«Come rispondi all\'ordine di Vane?»', [
              '«Spezzo la mia spada qui e ora»',
              '«Sfido il Comandante a duello davanti ai soldati»',
              '«Fuggo in silenzio per salvare i minatori»'
            ]);
            set('sceltaBrando', r);

            await D(C, [
              `| Brando estrae la lama d'ordinanza e la batte con forza sull'incudine, spezzandola in due pezzi.\nbrando d| Il mio giuramento all'Impero muore oggi.`,
              `| Brando punta i frammenti della lama spezzata contro il petto di Vane.\nbrando d| Se volete processarmi, Comandante, venite a prendermi.`,
              `| Brando si volta di spalle, sguainando l'arma spezzata per aprirsi la via d'uscita.\nbrando d| Non sacrificherò mai più innocenti per la vostra gloria.`
            ][r]);

            await D(C, `| Dalle torri suona l'allarme! Le guardie imperiali circondano il cortile!
vane a| Traditore! Uccidetelo sul posto!`);

            C.music('boss');
            await C.battle('fuoco1');
            set('battagliaBrando');
            C.obj('Hai spezzato la spada! Ora fuggi verso il Passo Ghiacciato prima che arrivino i rinforzi.');
            C.save();
            return;
          }

          if (F('battagliaBrando') && !F('fineBrando')) {
            set('fineBrando');
            await D(C, `| Dopo aver superato il blocco imperiale, Brando raggiunge il valico innevato.
kasimir n| Capitano! Ho visto cosa avete fatto al forte. Non potevo restare con loro.
brando f| Kasimir? Anche tu hai disertato?
kasimir d| Ho visto troppe famiglie cacciate nella neve. Se dobbiamo cadere, cadiamo dalla parte giusta.
brando n| Allora marciamo verso sud. C'è un villaggio di nome Ponteluce che accoglie chi non ha più una bandiera.
nives f| E noi vi daremo una mano a medicare le ferite lungo la strada.
| Brando sorride, stringendo l'elsa della sua nuova lama improvvisata. Il passato è cenere, ma la strada è aperta.`);

            C.obj('Prequel di Brando: Il giuramento spezzato completato!');
            C.save();
            chiudi('brando');
            await C.card('Il giuramento spezzato', 'Hai rinnegato l\'Impero e scelto la via della libertà!', 5000);
            C.theEnd();
          }
        }
      };
    }
  }
};

export async function brando(W) {
  addMember('brando', 8);
  addMember('nives', 7);
  healAll();
  W.enter('forte', 27.5, 20, 'left', true);
  return W.run(async C => {
    C.scene();
    C.music('duello');
    await C.fade(0, 1400);
    
    await D(C, `| Prequel: Il giuramento spezzato (La storia di Brando)\n| Inverno rigido al Forte Imperiale di Confine.
brando n| Dieci anni con questa divisa addosso. Dieci anni a credere che servisse a proteggere la gente.\ncaserma f| Ma gli ordini sono cambiati. E Brando non è più disposto a obbedire.`);

    await D(C, `| Il Comandante Vane attende nel cortile centrale del forte. L'ora della scelta è arrivata.\nbrando d| È tempo di spezzare il passato e marciare verso la luce.`);
  });
}

STORY.brando = brando;
