// I cartelli di legno agli ingressi e ai bivi: si leggono con Azione. Per ogni mappa, nell'ordine in cui sono messi in maps*.js.
import { S } from '../state.js';
import { STORY, D } from './story.js';
export const CARTELLI = {
  campoMVq: ['| «SEGHERIA». Sotto, più nuovo: «chiusa». Sotto ancora, con la vernice color frassino, un\'impronta di pollice.'],
  bivioDb: [`| Quattro frecce. Qualcuno le ha rimesse dritte tutte e quattro. Dietro il palo c'è ancora inciso «*Torno subito*».\n| Sotto, con un'altra mano, fresco: «*Anch'io*». La mano è quella della pastora.`],
  fioreDb: ['| Quattro frecce, tutte dritte. Una indica il pero. Ieri non c\'era.'],
  stradaOb: [`| «SOTTOVOCE, trecento metri». Sotto, con un gesso: «È più vicino di quanto sembra».`],
  pianaAp: [`| «Ponteluce, sempre dritto. Se pende, siete arrivati.»
| Sotto, a matita, con la grafia di un bambino: «Qui ci va un paese».`, `| «Di là il colle, di qua il bosco. Per la minestra seguite il naso.»
| Qualcuno ha aggiunto: «E mettetevi in fila».`],
  forte: [`| «A sud: Bosco dei Sussurri. Oltre il bosco: Ponteluce.» Sotto, a matita: «Se il bosco vi chiama per nome, non siete in ritardo. Non rispondete e basta.»`],
  bosco: [
    `| «A nord: Forte Falco. Visite: no. Reclute: sempre.»`,
    `| «A est: Ponteluce. Ponte, locanda, mulino.» Qualcuno ha aggiunto a coltello: «In quest'ordine, se avete sete.»`],
  ponteluce: [
    () => S.flags.fuoco ? `| «Benvenuti a Ponteluce.» Il legno scotta.` : `| «Benvenuti a Ponteluce. Il ponte regge, la locanda pende. A ovest: Bosco dei Sussurri.»`,
    () => S.flags.fuoco ? `| «A nord: Miniera.» Il fumo copre il resto.` : `| «A nord: Miniera di Ponteluce. Casco obbligatorio.» Al chiodo per i caschi è appesa una pentola.`],
  brina: [`| «Selva di Brina. A nord: il valico. Non date da mangiare agli animali. Non fatevi mangiare dagli animali.» La freccia per il sud è stata tolta. Con cura.`],
  varco: [`| «Varco Grigio vi augura buona fes...» Il resto è bruciato. La vernice ha undici anni.\n| Dietro, più recente: «A est: Portoventa. Preparate le monete.»`],
  bivio: [`| «Bivio di Sant'Orso.» Le frecce sono quattro. Tre le ha girate il vento. La quarta dice «Vetraia», indica est, ed è inchiodata due volte.\n| Sotto, in piccolo: «Per favore, non chiedete alla pastora.»`],
  ponteB: [`| «Benvenuti a Ponteluce.» Metà del cartello è carbone. L'altra metà ha la vernice ancora fresca.`, `| «A nord: Miniera di Ponteluce.» La freccia cambia lato ogni volta che si battono le palpebre.`],
};
const prima = STORY.dress;
STORY.dress = (m, W) => {
  prima(m, W); const L = CARTELLI[m]; if (!L) return;
  W.stage.props.filter(p => /^cartelloT?$/.test(p.k) && !p.act).forEach((p, i) => { const t = L[i]; if (t) p.act = { l: 'Leggi', run: C => D(C, typeof t === 'function' ? t() : t) }; });
};
