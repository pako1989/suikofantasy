// Prequel di Brando: Il giuramento spezzato
import { S, healAll } from '../state.js';
import { T } from '../util.js';
import { D } from './story.js';
import { MAPS } from './maps.js';

export const STORY_BRANDO = {
  async intro(C) {
    C.scene();
    C.env('neve');
    C.music('brina');
    await C.fade(1, 0);
    
    // Setup di Brando imperiale
    S.roster = {
      brando: { lv: 4, pv: 140, pe: 35, ps: 0, atk: 22, dif: 18, mag: 10, res: 12, vel: 14, wl: 2, arm: 'cotta', acc: 'anello', peO: 35 }
    };
    S.party = ['brando'];
    S.gold = 150;
    S.items = { pozione: 3, tisana: 2 };
    
    await C.fade(0, 800);
    await D(C, `| Forte Imperiale di Ghiaccio, cinque anni prima. La neve cade fitta sulle torri di guardia.
brando n| Il rapporto è chiaro. I minatori non hanno nascosto i cristalli; la vena si è esaurita. Non c'è nulla da confiscare.
vane a| Capitano Brando, la vostra empatia per questi montanari comincia a somigliare a tradimento. L'ordine del Governatore è tassativo: chi non produce, paga col ferro.
brando a| Io ho giurato di difendere i confini dell'Impero, non di massacrare chi cerca il pane nella pietra gelida.
vane r| Ordine esecutivo: bruciate il villaggio inferiore. Se il Capitano Brando esita, consideratelo disertore.
| Brando guarda la sua spada imperiale. Poi, con un secco colpo contro l'incudine del cortile, la spezza in due.
brando d| Il mio giuramento finisce qui.`);

    await C.battle('imperial_guard_intro', { quick: 1, noretry: true });
    
    await D(C, `| Brando si fa largo tra le guardie attonite, aprendosi la via d'uscita tra i ghiacci del passo.
brando f| Se devo essere un traditore, sarò il peggiore che l'Impero abbia mai cacciato.
| Fugge nella tormenta, diretto verso sud, dove le leggende parlano di un rifugio chiamato Ponteluce.`);
    
    C.theEnd();
  }
};
