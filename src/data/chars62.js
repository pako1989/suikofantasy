// La traduttrice: chi si guida. In questa storia non si combatte: servono solo nome, ruolo e volto.
import { CHARS } from './chars.js';
import './chars2.js';
CHARS.vandaTr = { ...CHARS.celeste, name: 'Vanda', full: 'Vanda', role: 'Traduttrice', look: undefined, bio: 'Porta le parole da una parte all\'altra del tavolo. Ha fatto così anche da bambina, da una stanza all\'altra.' };
delete CHARS.vandaTr.look;
