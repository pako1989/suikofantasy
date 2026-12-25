/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Nuova Storia: L'Ombra delle Aquile - Ribellione Imperiale e doppi giochi
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';
import { STORY } from './story.js';

const qui = () => S.storia === 'aquile';
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };

STORY.npcs = m => qui() ? [] : una.npcs(m);
STORY.music = m => qui() ? (F('tradimento') ? 'boss' : 'duello') : una.music?.(m);
STORY.env = m => qui() ? 'tramonto' : una.env?.(m);
STORY.noFoes = m => qui() ? false : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.shop = async (act, C) => qui() ? D(C, 'aren| In questo avamposto non si vende nulla, si combatte.') : una.shop?.(act, C);

STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === 'forte') {
    const st = W.stage;
    const p = st.prop('falo');
    if (p) {
      p.act = {
        l: 'Incontra il contatto',
        run: async C => {
          if (!F('incontroFatto')) {
            set('incontroFatto');
            await D(C, `| Al chiarore del fuoco nell'avamposto imperiale avanzato, un ufficiale con la divisa strappata attende Aren. È Kasimir, disertore della Terza Lancia.
kasimir n| Aren. Sapevo che avresti risposto al messaggio. L'Impero sta marciando su Ponteluce, ma c'è di peggio.
aren s| Peggio di un'invasione?
kasimir d| Qualcuno ai piani alti sta sabotando la resistenza dall'interno. Un nostro comandante superiore è un doppio agente al servizio di Kharsa.`);
            
            const r = await C.choose('«Chi è il traditore all\'interno del nostro comando?»', [
              '«Il sergente Holt»',
              '«La capitana Ilaria»',
              '«Nessuno dei due: è una trappola»'
            ]);
            set('sceltaTraditore', r);

            await D(C, [
              `kasimir n| Holt ha consegnato i piani della rotta ieri notte.\naren a| Non ci credo. Holt combatte per questa terra da trent'anni!\nkasimir n| I trent'anni migliori per comprare un traditore.`,
              `kasimir n| Ilaria... nessuno sospetterebbe mai di lei.\naren a| Stai delirando! Ilaria ha cresciuto tutti noi!\nkasimir n| E proprio per questo sapeva dove colpire senza fare rumore.`,
              `kasimir n| Esatto. Non è Holt e non è Ilaria. È una trappola tesa per metterci l'uno contro l'altro.\naren n| Allora chi è stato?\nkasimir n| Voltati e guarda chi è arrivato dietro di noi.`
            ][r]);

            await D(C, `| Dalle ombre della tenda spunta un ufficiale con il sigillo imperiale nascosto nella manica!
ufficiale | «Avete scoperto troppo. Nessuno lascerà questo forte vivo!»
aren d| All'armi! Il doppiogioco finisce qui!`);

            C.music('boss');
            await C.battle('custode');
            set('tradimento');
            C.obj('Hai sventato l\'agguato! Esamina il comando imperiale al centro per concludere la rivolta.');
            C.save();
            return;
          }

          if (F('tradimento') && !F('fineAquile')) {
            set('fineAquile');
            await D(C, `| Con l'ufficiale traditore sconfitto e i documenti recuperati, la ribellione imperiale ottiene la sua prima vera vittoria.
kasimir n| Ottimo lavoro, esploratore. La rete di spie è spezzata.
aren n| L'Impero penserà due volte prima di mandarci contro i suoi cani.
zaira g| E adesso che abbiamo salvato il mondo, possiamo passare alla cassa?
nives f| Sempre la solita, Zaira.`);

            C.obj('Campagna L\'Ombra delle Aquile completata!');
            C.save();
            chiudi('aquile');
            await C.card('L\'Ombra delle Aquile', 'Hai sventato il complotto e guidato la ribellione imperiale!', 5000);
            C.theEnd();
          }
        }
      };
    }
  }
};

export async function aquile(W) {
  addMember('aren', 6);
  addMember('nives', 6);
  addMember('zaira', 6);
  healAll();
  W.enter('forte', 17.5, 20, 'up', true);
  return W.run(async C => {
    C.scene();
    C.music('duello');
    await C.fade(0, 1400);
    
    await D(C, `| Nuova Storia: L'Ombra delle Aquile\n| Avamposto Imperiale Avanzato, seconda vigilia della guerra.
aren s| L'ordine imperiale ci bracca, ma qui nel forte abbandonato abbiamo un contatto segreto.
nives n| Si mormora che alcuni ufficiali stiano disertando per unirsi alla nostra causa.
zaira f| O che stiano preparando una splendida imboscata. Scommetto sulle seconde.`);

    await D(C, `| Al centro dell'avamposto c'è un falò acceso. Il contatto segreto vi attende lì vicino.
aren d| Troviamo il disertore, scopriamo chi è il doppio agente e impediamo il tradimento prima che sia troppo tardi.`);

    C.obj('Avvicinati al falò al centro del forte e seleziona "Incontra il contatto"');
    C.save();
  });
}

STORY.aquile = aquile;
