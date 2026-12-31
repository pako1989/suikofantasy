// Fermi così: chi si guida. In questa storia non si combatte: servono solo nome, ruolo e volto.
import { CHARS } from './chars.js';
import './chars2.js';
CHARS.neddaPs = { ...CHARS.celeste, name: 'Nedda', full: 'Nedda', role: 'Fotografa', bio: 'Ha ereditato tremila lastre e nessuna spiegazione. Parla con la macchina a soffietto.' };
delete CHARS.neddaPs.look;
