/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Spin-off: Il Retaggio dei Cento - Campagna originale nell'Abisso dei Ricordi
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';
import { STORY } from './story.js';

const qui = () => S.storia === 'spinoff';
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };

STORY.npcs = m => qui() ? [] : una.npcs(m);
STORY.music = m => qui() ? 'boss' : una.music?.(m);
STORY.env = m => qui() ? 'miniera' : una.env?.(m);
STORY.noFoes = m => qui() ? false : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.shop = async (act, C) => qui() ? D(C, 'aren| In questo abisso non ci sono botteghe, solo ricordi.') : una.shop?.(act, C);

STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === 'abisso') {
    const st = W.stage;
    const p = st.prop('falo');
    if (p) {
      p.act = {
        l: 'Tocca il braciere',
        run: async C => {
          if (F('provaSuperata')) {
            await D(C, 'aren| Il braciere è già spento. La prova è completata. Adesso esamina la stele.');
            return;
          }
          await D(C, 'aren| La fiamma blu risponde al nostro passaggio. Un guardiano dimensionale emerge dall\'ombra!\nzaira f| Sapevo che toccare il fuoco portava sempre rogne.');
          C.music('duello');
          await C.battle('custode');
          set('provaSuperata');
          C.obj('Hai superato la prova! Esamina la stele al centro della sala per completare lo spin-off.');
          C.save();
        }
      };
    }
    const stele = st.prop('stele');
    if (stele) {
      stele.act = {
        l: 'Esamina la stele',
        run: async C => {
          if (!F('provaSuperata')) {
            await D(C, 'aren| La stele è protetta da un sigillo energetico. Prima bisogna avvicinarsi al braciere e toccarlo per superare la prova.');
            return;
          }
          await D(C, `| Le iscrizioni sulla stele si illuminano di luce dorata.
aren n| «Chi supera l'abisso non cerca tesori, ma il coraggio di scegliere.»
nives n| Abbiamo superato il Retaggio dei Cento.
zaira f| E io che speravo in un forziere pieno di corone. Torniamo a casa.`);
          C.obj('Spin-off completato con successo!');
          C.save();
          chiudi('spinoff');
          await C.card('Il Retaggio dei Cento', 'Hai completato con successo la storia spin-off originale!', 4000);
          C.theEnd();
        }
      };
    }
  }
};

export const spinoffStory = {
  names: { aren: 'Aren', nives: 'Nives', zaira: 'Zaira' },
  env: () => 'miniera',
  music: () => 'boss',
  noFoes: () => false,

  intro: async function(W) {
    addMember('aren', 5);
    addMember('nives', 5);
    addMember('zaira', 5);
    healAll();
    W.enter('abisso', 18, 18, 'up', true);
    return W.run(async C => {
      C.scene();
      C.music('boss');
      await C.fade(0, 1400);
      
      await D(C, `| Spin-Off Originale: Il Retaggio dei Cento\n| Abisso dei Ricordi - Un piano dimensionale sospeso fuori dal tempo e dallo spazio.
aren s| Dove siamo finiti? Questa non è la miniera e non è Ponteluce.
zaira f| Una sala di cristallo fluttuante. Guarda laggiù: le pareti riflettono ricordi che non abbiamo ancora vissuto.
nives n| O forse ricordi di qualcun altro che ha cercato questo posto prima di noi. Tenete le armi pronte.`);

      await D(C, `| Al centro della sala c'è un antico braciere blu e, più in alto, una stele di pietra luminosa.
aren d| Il Retaggio dei Cento ci ha scelti. Muoviti verso il braciere al centro della sala, premi "Azione" (o tocca) per selezionare "Tocca il braciere" e sconfiggere il guardiano, poi esamina la stele.`);

      C.obj('Avvicinati al braciere al centro e seleziona "Tocca il braciere"');
      C.save();
    });
  }
};

export async function spinoff(W) {
  return spinoffStory.intro(W);
}
STORY.spinoff = spinoff;
