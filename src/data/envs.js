// Atmosfere: luce ambiente, sole/luna, nebbia, raggi, particelle, tono colore
export const ENVS = {
  giorno: { amb: [.5, .54, .66], sun: [.78, .7, .52], clouds: .5, shadow: .34, parts: 'foglie', grade: [1.03, 1, .96], bloom: .6 },
  mattina: { amb: [.52, .5, .62], sun: [.86, .62, .42], clouds: .35, shadow: .36, rays: [1, .8, .5, .22], parts: 'polline', grade: [1.05, 1, .94], bloom: .7 },
  foresta: { amb: [.34, .43, .5], sun: [.7, .68, .42], clouds: .85, shadow: .3, rays: [.95, .95, .6, .34], fog: [.45, .6, .62, .2], parts: 'polline', grade: [.98, 1.02, .97], bloom: .8 },
  tramonto: { amb: [.46, .36, .5], sun: [.95, .5, .26], clouds: .3, shadow: .4, rays: [1, .55, .3, .22], parts: 'foglie', grade: [1.06, .97, .94], bloom: .8 },
  notte: { amb: [.24, .28, .52], sun: [.16, .22, .42], shadow: .18, fog: [.1, .14, .3, .2], parts: 'lucciole', grade: [.95, .98, 1.1], bloom: 1.15 },
  festa: { amb: [.3, .27, .5], sun: [.16, .18, .36], shadow: .15, parts: 'lucciole', grade: [1.04, .98, 1.04], bloom: 1.2 },
  fuoco: { amb: [.3, .17, .22], sun: [.3, .14, .1], shadow: .1, fog: [.34, .13, .08, .4], parts: 'brace', grade: [1.1, .95, .9], bloom: 1.25 },
  miniera: { amb: [.3, .29, .42], fog: [.12, .16, .28, .22], parts: 'polvere', bloom: 1.2, vig: 1.05 },
  rovine: { amb: [.32, .37, .47], fog: [.2, .42, .45, .2], parts: 'eco', bloom: 1.2, vig: 1 },
  interno: { amb: [.5, .43, .42], sun: [.2, .15, .1], parts: 'polvere', bloom: .75, vig: 1 },
  internoN: { amb: [.27, .24, .34], parts: 'polvere', bloom: 1, vig: 1.05 },
  alba: { amb: [.42, .42, .6], sun: [.72, .5, .46], shadow: .34, rays: [1, .7, .55, .3], fog: [.7, .55, .6, .25], parts: 'polline', bloom: .85 },
  sogno: { amb: [.5, .5, .62], sun: [.3, .3, .4], fog: [.8, .82, 1, .4], parts: 'eco', sepia: .35, bloom: 1.3, vig: 1.1 },
};
