// Che cosa si ha in mano: una riga in basso, sempre in vista. La usa «La testimone non ricorda niente» (scene28.js).
import { ui, el, auto } from './ui.js';
let d = null;
export const regge = t => { d?.remove(); d = null; if (!t || auto.on) return; d = el('div', '#mani', '', ui.root); d.classList.add('win'); d.textContent = t; };
