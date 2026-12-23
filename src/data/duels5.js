// Duello del capitolo 5: Aren contro l'uomo con la maschera. Stesse regole di duel.js.
import { DUELS } from '../duel.js';
Object.assign(DUELS, {
  campanaro: { kind: 'duello', arena: 'vetta', music: 'lama', tip: 'È la tua stessa scuola. Ascolta: ogni frase è un colpo che conosci.', me: ['aren', 'Aren'], foe: ['campanaro', 'Il Campanaro'], pv: [110, 135], moves: [['Fendente', 'supera la Parata'], ['Parata', 'ferma la Stoccata'], ['Stoccata', 'precede il Fendente']], order: [0, 1, 2],
    say: [['«Avevo fretta, alla tua età. Ho fretta ancora.»', '«Questa volta la finisco. Lo dico sempre.»', '«Novantanove inverni, tutti su un braccio solo.»'], ['«Ancora un minuto.»', '«Fai pure. Io ho tutto il tempo che c\'è.»', '«So già dove finirai. Ti aspetto lì.»'], ['«Guardi la mano. Dovresti guardare il piede.»', '«La porta era socchiusa. Bastava voltarsi.»', '«Un attimo di distrazione. Io l\'ho pagato molto.»']] },
});
