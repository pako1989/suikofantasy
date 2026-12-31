// Le tecniche che cambiano con l'uso, solo nella storia principale: ognuna delle due tecniche di partenza di un compagno, usata abbastanza volte, può prendere una di due strade.
// EVOLVE[tecnica] = [[nome, che cosa cambia, descrizione], [...]]. Le due strade valgono uguale: una rende la tecnica più forte in quello che fa già, l'altra le dà un effetto che non aveva.
// Si sceglie in Tecniche (src/evolvi.js) e si può cambiare idea quando si vuole. Prova: test/evolvi.cjs, che vuole due strade diverse dalla tecnica di partenza e fra loro.
export const EVOLVE = {
  // Aren
  fendente: [['Falco Pesante', { pow: 1.95, ps: 30 }, 'Un colpo solo, più forte. Aren ci mette anche le spalle.'], ['Falco che Volta', { pow: 1.55, spinge: 1 }, 'Colpisce e spinge indietro il nemico di una casella.']],
  raffica: [['Raffica Lunga', { range: 6 }, 'Lo stesso vento, ma parte da più lontano.'], ['Vento di Traverso', { pow: 1.25, delay: 10 }, 'Colpisce un\'area e fa perdere tempo a chi ci sta dentro.']],
  // Nives
  cura: [['Secondo Soccorso', { heal: 2.5, pe: 13 }, 'Cura di più. Anche il rimprovero dura di più.'], ['Mano Ferma', { heal: 1.7, cast: 3 }, 'Cura un po\' meno, ma arriva quasi subito.']],
  dardo: [['Dardo Sedativo', { pow: 1.25, delay: 14 }, 'Rallenta il bersaglio e gli fa perdere tempo.'], ['Dardo Sporco', { pow: 1.1, dot: 1 }, 'Rallenta il bersaglio, che continua a perdere PV. Nives non ne va fiera.']],
  // Brando
  spazzata: [['Spazzata Larga', { spinge: 2, ps: 34 }, 'Travolge i nemici vicini tra loro e li spinge di due caselle.'], ['Giro di Martello', { pow: 1.5, spinge: 0 }, 'Non spinge più nessuno, ma fa più male a tutti.']],
  provoca: [['Vieni qui, Piano', { quota: .12 }, 'Attira i nemici, si prepara a incassare e recupera un po\' di PV.'], ['Vieni qui e Vedi', { buff2: 'furia', ps: 26 }, 'Attira i nemici. Aumentano la difesa e anche l\'attacco.']],
  // Teo e Latta
  pugnorazzo: [['Pugno a Due Razzi', { pow: 1.7, hits: 2, ps: 28 }, 'Due colpi. Teo ha trovato un secondo razzo.'], ['Pugno a Molla', { pow: 1.4, spinge: 1 }, 'Fa perdere tempo al bersaglio e lo spinge indietro di una casella.']],
  scarica: [['Scarica Concentrata', { pow: 2.2, area: 0 }, 'Tutta la corrente su un nemico solo.'], ['Scarica Appiccicosa', { pow: 1.5, slow: 1 }, 'Fulmini in un\'area. Chi li prende rallenta.']],
  // Ione
  eco: [['Eco Vicina', { cast: 4 }, 'Lo stesso suono, ma arriva molto prima.'], ['Eco Doppia', { pow: 1.4, delay: 14 }, 'Un suono che torna indietro, e fa perdere tempo al bersaglio.']],
  luce: [['Luce Larga', { area: 2, pow: 1.4, pe: 25 }, 'La stessa luce, su un\'area più grande.'], ['Luce Ferma', { pow: 1.4, slow: 1 }, 'Colpisce un\'area e rallenta chi c\'è.']],
  // Zaira
  lamadoppia: [['Lama Tripla', { pow: 2.1, hits: 3, ps: 28 }, 'Tre colpi rapidi. La terza lama non dice da dove viene.'], ['Lama Voltata', { pow: 1.7, dash: 1, range: 3 }, 'Zaira arriva sul nemico da lontano, poi colpisce due volte.']],
  borseggio: [['Mano Svelta', { pow: 1.3 }, 'Ruba come prima, e fa più male.'], ['Mano Lunga', { range: 3 }, 'Ruba da tre caselle. Come faccia, non lo racconta.']],
  // Kasimir
  affondo: [['Affondo Lungo', { range: 3, pow: 1.75 }, 'Un affondo che arriva una casella più in là.'], ['Affondo di Servizio', { pow: 1.6, delay: 12 }, 'Colpisce e fa perdere tempo al nemico. Con permesso.']],
  guardia: [['Posa del Ponte', { area: 1, ps: 30 }, 'Difesa e attacco aumentano, anche per chi gli sta accanto.'], ['Posa Breve', { svelta: 15 }, 'Difesa e attacco aumentano, e il suo turno torna quasi subito.']],
  // Runa
  zanna: [['Due Zanne', { pow: 1.9, hits: 2, ps: 28 }, 'Grigio morde due volte. Una per Runa, una per sé.'], ['Zanna che Trattiene', { pow: 1.5, slow: 1 }, 'Grigio non molla. Il nemico perde PV e rallenta.']],
  ululato: [['Ululato Lungo', { area: 4, haste: 8 }, 'Aumenta l\'attacco dei compagni, anche lontani, e anticipa un po\' i loro turni.'], ['Ululato Basso', { buff2: 'scudo', area: 2, ps: 34 }, 'Aumenta attacco e difesa di chi è vicino.']],
  // Goran
  battuta: [['Battuta Rovente', { pow: 1.6, dot: 1 }, 'Fa perdere tempo al nemico e lo lascia scottato.'], ['Battuta Piena', { pow: 2, ps: 30 }, 'Un colpo rovente, più forte. Una parola sola: ferro.']],
  tempra: [['Tempra Lunga', { range: 5, ps: 22 }, 'Aumenta attacco e difesa di un compagno anche lontano, e costa meno.'], ['Tempra Rapida', { haste: 22, svelta: 60 }, 'Aumenta attacco e difesa di un compagno e anticipa il suo turno.']],
  // Ottavia
  scacco: [['Scacco Doppio', { area: 1, pow: 1.25, pe: 17 }, 'Colpisce una piccola area e fa perdere tempo a tutti.'], ['Scacco Annunciato', { pow: 1.4, delay: 34 }, 'Fa perdere molto più tempo al nemico. Lui lo sapeva.']],
  cavallo: [['Cavallo e Torre', { buff: 'scudo', haste: 45 }, 'Anticipa il turno di un compagno e aumenta la sua difesa.'], ['Cavallo di Donna', { haste: 72, pe: 19 }, 'Anticipa moltissimo il turno di un compagno.']],
  // Fosco
  trinciante: [['Taglio in Tre', { pow: 2.2, hits: 3, ps: 28 }, 'Tre tagli netti. Le porzioni vengono uguali.'], ['Taglio al Tendine', { pow: 1.75, slow: 1 }, 'Due tagli precisi, e il nemico rallenta.']],
  brodo: [['Brodo Largo', { area: 2, ps: 28 }, 'Cura i compagni in un\'area più grande. Ha allungato, ma non lo dice.'], ['Brodo Forte', { heal: 4.2, buff: 'scudo', ps: 30 }, 'Cura un po\' meno, e aumenta la difesa di chi lo beve.']],
  // Celeste
  tacca: [['Tacca Profonda', { pow: 2, pe: 16 }, 'Un segno solo, più profondo.'], ['Tacca Vecchia', { pow: 1.5, dot: 1 }, 'Un segno che continua a togliere PV.']],
  premonizione: [['Premonizione Chiara', { haste: 42, svelta: 80 }, 'Aumenta la difesa e anticipa molto il turno di un compagno.'], ['Premonizione per Tutti', { area: 1, haste: 15, pe: 20 }, 'Aumenta la difesa dei compagni vicini tra loro e anticipa un po\' i loro turni.']],
  // Dragan
  bordata: [['Bordata Bassa', { pow: 1.3, spinge: 1 }, 'Una cannonata che spinge indietro chi la prende.'], ['Bordata Grassa', { pow: 1.6, ps: 29 }, 'Più polvere, più danno, più fumo.']],
  gancio: [['Rampino Corto', { pow: 1.4, spinge: -2 }, 'Aggancia il nemico e lo tira più vicino. A volte porta via qualcosa.'], ['Rampino Pesante', { pow: 1.8, steal: 0 }, 'Non ruba più niente, ma fa molto più male.']],
  // Saya
  estrai: [['Estrazione Lunga', { range: 4 }, 'Lo stesso taglio, da più lontano.'], ['Estrazione Silenziosa', { pow: 1.85, delay: 14 }, 'Il nemico se ne accorge tardi, e perde tempo.']],
  attesa: [['Attesa Breve', { haste: 45, ps: 23 }, 'Aumenta attacco e difesa, e il suo turno torna molto prima.'], ['Attesa Paziente', { quota: .12 }, 'Aumenta attacco e difesa, e recupera un po\' di PV.']],
  // Selene
  verbale: [['Verbale in Piazza', { area: 1, pow: 1.3, pe: 16 }, 'Colpisce una piccola area e rallenta tutti. Le copie sono per loro.'], ['Verbale Urgente', { cast: 3, pow: 1.55 }, 'Rallenta il bersaglio, e arriva quasi subito.']],
  sentenza: [['Sentenza Esecutiva', { pow: 2.05, ps: 29 }, 'Un affondo più forte. Il ricorso si può scrivere dopo.'], ['Sentenza a Distanza', { range: 4, pow: 1.7 }, 'Colpisce da quattro caselle.']],
  // Amalia
  battuta3: [['Battuta a Effetto', { pow: 1.55, delay: 14 }, 'Il nemico ci ripensa, e perde tempo.'], ['Battuta per Due', { area: 1, pow: 1.4, pe: 16 }, 'Una frase sola, ma l\'hanno sentita tutti.']],
  entrata: [['Entrata Trionfale', { buff2: 'scudo', pe: 20 }, 'Aumenta attacco e difesa di un compagno e anticipa il suo turno.'], ['Entrata in Anticipo', { haste: 58 }, 'Aumenta l\'attacco di un compagno e anticipa molto il suo turno.']],
  // Milo
  trapezio: [['Doppio Trapezio', { hits: 3, pow: 2, ps: 28 }, 'Tre colpi da lontano. Al terzo si salutano.'], ['Trapezio Lungo', { range: 7 }, 'Uno lancia, l\'altro arriva da ancora più lontano.']],
  coltelli: [['Coltelli Infuocati', { el: 'fuoco' }, 'Gli stessi coltelli, ma accesi: danno di Fuoco.'], ['Coltelli Vicini', { pow: 1.3, dot: 1 }, 'Stavolta non mirano intorno. Chi li prende continua a perdere PV.']],
  // Vera
  prisma: [['Rifrazione Larga', { area: 2, pow: 1.55, pe: 18 }, 'La luce si allarga su un\'area più grande.'], ['Rifrazione Calda', { pow: 1.6, dot: 1 }, 'Colpisce un\'area e lascia scottature.']],
  campione: [['Prelievo Abbondante', { pow: 1.85, pe: 17 }, 'Colpisce più forte, rallenta e ritarda.'], ['Prelievo Rapido', { cast: 4 }, 'Rallenta e ritarda come prima, ma arriva quasi subito.']],
  // Oreste
  carica4: [['Carica con Rincorsa', { range: 6 }, 'Parte da più lontano. L\'entusiasmo è lo stesso.'], ['Carica Travolgente', { pow: 1.75, spinge: 1 }, 'Fa perdere tempo al nemico e lo spinge indietro di una casella.']],
  scudiero: [['Dietro di Me, Tutti', { area: 3, ps: 28 }, 'Protegge e cura anche chi sta un po\' più lontano.'], ['Dietro di Me, Insieme', { heal: 4.2 }, 'Protegge i compagni vicini e li cura di più.']],
  // Corvo
  piuma: [['Piume al Vento', { area: 1, pow: 1.25, ps: 29 }, 'Colpiscono una piccola area. Chi le prende continua a perdere PV.'], ['Piume Pesanti', { slow: 1, pow: 1.4 }, 'Il nemico perde PV e rallenta.']],
  falsapista: [['Pista Lunghissima', { delay: 52, ps: 31 }, 'Ritarda ancora di più i nemici in un\'area.'], ['Pista con Buche', { pow: 1.35, delay: 32 }, 'Ritarda i nemici un po\' meno, ma ci cascano dentro e si fanno male.']],
  // Ilaria
  falcata: [['Falcata Alta', { pow: 2.15, ps: 29 }, 'Attraversa il campo e colpisce più forte.'], ['Falcata Radente', { pow: 1.75, delay: 22 }, 'Attraversa il campo e fa perdere molto tempo al nemico.']],
  ranghi: [['Ranghi Stretti', { heal: 2.4, area: 2 }, 'Protegge chi è vicino, lo cura un po\' e anticipa il suo turno.'], ['Ranghi in Marcia', { haste: 26 }, 'Protegge i compagni vicini e anticipa di più i loro turni.']],
};
