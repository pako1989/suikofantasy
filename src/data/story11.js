/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Spin-off: Il Retaggio dei Cento - Campagna originale estesa con colpi di scena e più atti
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';
import { STORY } from './story.js';

const qui = () => S.storia === 'spinoff';
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };

STORY.npcs = m => qui() ? [] : una.npcs(m);
STORY.music = m => qui() ? (F('atto2') ? 'duello' : 'boss') : una.music?.(m);
STORY.env = m => qui() ? 'miniera' : una.env?.(m);
STORY.noFoes = m => qui() ? false : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.shop = async (act, C) => qui() ? D(C, 'aren| In questo abisso non ci sono botteghe, solo segreti.') : una.shop?.(act, C);

STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === 'abisso') {
    const st = W.stage;
    const p = st.prop('falo');
    if (p) {
      p.act = {
        l: 'Tocca il braciere',
        run: async C => {
          if (!F('provaSuperata')) {
            await D(C, 'aren| La fiamma blu risponde al nostro passaggio. Un guardiano dimensionale emerge dall\'ombra!\nzaira f| Sapevo che toccare il fuoco portava sempre rogne.');
            C.music('duello');
            await C.battle('custode');
            set('provaSuperata');
            C.obj('Hai superato la prima prova! Ora esamina la stele di pietra per svelare l\'Atto II.');
            C.save();
            return;
          }
          if (!F('atto2Fatto')) {
            await D(C, 'aren| Il braciere pulsa di nuovo, ma stavolta le fiamme diventano bianche. La prova non è finita.');
            return;
          }
          await D(C, 'aren| Il braciere è ormai freddo. La via finale è aperta.');
        }
      };
    }
    const stele = st.prop('stele');
    if (stele) {
      stele.act = {
        l: 'Esamina la stele',
        run: async C => {
          if (!F('provaSuperata')) {
            await D(C, 'aren| La stele è protetta da un sigillo. Prima bisogna toccare il braciere e sconfiggere il primo guardiano.');
            return;
          }
          if (!F('atto2Fatto')) {
            set('atto2Fatto');
            set('atto2');
            C.music('boss');
            await D(C, `| Appena Aren tocca la stele, la pietra si spacca in due rivelando un passaggio segreto e una voce che rimbomba nell'abisso.
??? | «Avete superato la forma, ma conoscete la sostanza?»
zaira s| Chi ha parlato? Non c'era nessuno qui un secondo fa!
nives n| Guardate le pareti di cristallo... i nostri riflessi si stanno staccando dalle pareti!
aren d| Non sono riflessi. Siamo noi... o meglio, quello che temiamo di diventare.`);
            
            const r = await C.choose('«Cosa cercate davvero in questo abisso?»', [
              '«Risposte sul nostro passato»',
              '«Il potere per cambiare il destino»',
              '«Solo una via d\'uscita»'
            ]);
            set('sceltaAtto2', r);

            await D(C, [
              `aren n| Cerchiamo risposte. Chi siamo prima di essere soldati o ladri?\n??? | Le risposte pesano più delle spade.`,
              `aren d| Vogliamo il potere per non perdere più nessuno.\nzaira t| ...Parla per te, soldatino. Io voglio solo la mia parte di corone.`,
              `nives n| Solo una via d'uscita. A volte sopravvivere è già abbastanza.\n??? | La via d'uscita richiede un pedaggio.`
            ][r]);

            await D(C, `| Dai cristalli emergono copie oscure del gruppo pronte a scontrarsi con loro!
nives a| Preparatevi! Vogliono testare la nostra determinazione fino in fondo!`);
            
            await C.battle('agguato');
            
            await D(C, `| Dopo lo scontro feroce, le ombre si dissolvono in polvere di stelle. Al loro posto, sul piedistallo centrale, compare un antico medaglione con cento tacche incise.
aren n| Il Retaggio dei Cento... Cento vite, cento prove, cento scelte.\nzaira f| E io che pensavo fosse solo una leggenda per non far dormire i bambini.`);
            
            C.obj('Tocca nuovamente il braciere e la stele per affrontare il Guardiano Finale');
            C.save();
            return;
          }

          // Atto III Finale
          await C.fade(1, 600);
          C.music('boss');
          await C.fade(0, 800);
          
          await D(C, `| Il soffitto dell'abisso si apre, mostrando un cielo di stelle cadenti. Un'ultima figura imponente si erge a guardia della soglia finale.
guardiano | «Avete camminato nell'abisso e avete guardato nelle vostre ombre. Siete degni di ereditare il Retaggio.»
aren n| Chi sei tu in realtà?
guardiano | Sono l'eco di chi ha suonato la centesima campana prima di te.
nives d| Allora faremo in modo che questa sia la campana giusta.`);

          await C.battle('custode');

          await D(C, `| Il guardiano si dissolve con un inchino rispettoso. L'abisso comincia a risplendere di luce calda e dorata.
aren n| È finita.
zaira g| E abbiamo fatto tutto questo senza nemmeno un contratto firmato. Voglio il rimborso spese.
nives f| Andiamo a casa, ragazzi. Abbiamo un mondo da rimettere in sesto.`);

          C.obj('Spin-off completato: Il Retaggio dei Cento');
          C.save();
          chiudi('spinoff');
          await C.card('Il Retaggio dei Cento', 'Hai completato la campagna spin-off estesa con tutti i colpi di scena!', 5000);
          C.theEnd();
        }
      };
    }
  }
};

export async function spinoff(W) {
  addMember('aren', 5);
  addMember('nives', 5);
  addMember('zaira', 5);
  healAll();
  W.enter('abisso', 18, 18, 'up', true);
  return W.run(async C => {
    C.scene();
    C.music('boss');
    await C.fade(0, 1400);
    
    await D(C, `| Spin-Off Esteso: Il Retaggio dei Cento (Atto I)\n| Abisso dei Ricordi - Un piano dimensionale sospeso fuori dal tempo e dallo spazio.
aren s| Dove siamo finiti? Questa non è la miniera e non è Ponteluce.
zaira f| Una sala di cristallo fluttuante. Guarda laggiù: le pareti riflettono ricordi che non abbiamo ancora vissuto.
nives n| O forse ricordi di qualcun altro che ha cercato questo posto prima di noi. Tenete le armi pronte.`);

    await D(C, `| Al centro della sala c'è un antico braciere blu e, più in alto, una stele di pietra luminosa.
aren d| Il Retaggio dei Cento ha inizio. Avvicinati al braciere al centro, seleziona "Tocca il braciere" per sconfiggere il primo guardiano, poi esamina la stele per svelare i colpi di scena dell'Atto II.`);

    C.obj('1. Tocca il braciere al centro della sala\n2. Esamina la stele per proseguire');
    C.save();
  });
}

STORY.spinoff = spinoff;
