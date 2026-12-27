// Abiti: la stessa persona, vestita in un altro modo. Cambiano solo figura e ritratto; nome, tecniche e legami restano quelli.
// Una storia aggiunge la sua regola a REGOLE: riceve l'aspetto e restituisce quello da mostrare, oppure niente.
export const REGOLE = [];
export const abito = k => { for (const f of REGOLE) { const v = f(k); if (v) return v; } return k; };
