/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Prequel di Brando: Il giuramento spezzato (Storia secondaria unica e articolata)
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';
import { STORY } from './story.js';

const qui = () => S.storia === 'brando';
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };

STORY.npcs = m => qui() ? [] : una.npcs(m);
STORY.music = m => qui() ? (F('battagliaBrando') ? 'boss' : 'brina') : una.music?.(m);
STORY.env = m => qui() ? 'neve' : una.env?.(m);
STORY.noFoes = m => qui() ? false : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.shop = async (act, C) => qui() ? D(C, 'brando| Qui sul Passo dei Sospiri ulula solo il vento.') : una.shop?.(act, C);

STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === 'passo') {
    const st = W.stage;
    const p = st.prop('falo');
    if (p) {
      p.act = {
        l: 'Incontra i disertori e affronta l\'inseguimento',
        run: async C => {
          if (!F('brandoAtto1')) {
            set('brandoAtto1');
            await D(C, `| Passo dei Sospiri, crepacci di Brina. Il freddo taglia il respiro.
nives t| Brando, i feriti del villaggio non sopravvivranno un altro giorno se l'Impero confisca le loro provviste.
brando a| Lo so, Nives. Il Comandante Vane non ha pietà per nessuno, nemmeno per chi indossa il camice bianco della sanità militare.
nives d| Ecco perché ho preso la mia borsa chirurgica e ho strappato i gradi dalla spalla. Io non curo chi affama la mia terra. Vengo con te.`);

            const r = await C.choose('«Perché rischiare la corte marziale con me, Nives?»', [
              '«Perché un medico non serve un tiranno»',
              '«Perché detesti gli ordini di Vane quanto me»',
              '«Perché qualcuno deve badare alla tua testa calda»'
            ]);
            set('sceltaNives', r);

            await D(C, [
              `nives f| Esatto. La mia giura di salvare vite, non di spezzarle.`,
              `nives r| Oh, Vane mi detesta quasi quanto detesta te. È un ottimo motivo.`,
              `nives t| Questa è decisamente la motivazione più vera. Qualcuno deve pur medicarti quando fai il eroe.`
            ][r]);

            await D(C, `| Dalla tempesta di neve sbucano i segugi imperiali e la pattuglia d'assalto guidata da Vane in persona!
vane a| Traditori! Vi cacceremo fin sotto il ghiaccio!
brando f| Nives, preparati. Qui non ci sono ordini da rispettare, solo la nostra libertà.`);

            C.music('boss');
            await C.battle('fuoco2');
            set('battagliaBrando');
            C.obj('Hai respinto la pattuglia imperiale! Parla con Nives vicino al fuoco per concludere il prequel.');
            C.save();
            return;
          }

          if (F('battagliaBrando') && !F('fineBrando')) {
            set('fineBrando');
            await D(C, `| Con la pattuglia imperiale respinta nei crepacci, il fuoco del bivacco riscalda la notte gelida.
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
  W.enter('passo', 20, 16, 'up', true);
  return W.run(async C => {
    C.scene();
    C.music('brina');
    await C.fade(0, 1400);
    
    await D(C, `| Prequel: Il giuramento spezzato (La storia di Brando e Nives)\n| Passo dei Sospiri, altipiani di Brina.
brando n| Abbiamo lasciato alle spalle il Forte Imperiale. La neve copre le nostre tracce, ma l'Impero non si fermerà.
nives n| Lasciali pure venire. Abbiamo un conto in sospeso con la tirannia.`);
    C.obj('Avvicinati al falò al centro del passo ed esaminalo per parlare con Nives');
  });
}
