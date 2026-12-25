/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
// Spin-off Campaign: "Il Retaggio dei Cento"
import { S, healAll } from '../state.js';
import { T } from '../util.js';
import { STORY } from './story.js';

export const SPINOFF_STORY = {
  ...STORY,
  intro: async function(C) {
    C.goto('forte', 5.5, 22.7, 'left');
    C.scene();
    S.flags.promessa = 1;
    C.music('forte');
    const n = C.spawn('nives', 13, 23.4, 'left'); void n;
    const b = C.spawn('brando', 15, 23.4, 'left'); void b;
    C.cam(7, 22.8, 0);
    await C.fade(0, 900);
    await C.wait(400);

    // Dialogo iniziale dello spin-off
    await C.narr('Spin-Off: Il Retaggio dei Cento\nUna missione tattica riservata tra i segreti della Compagnia.');
    
    // Join party members
    await C.join('nives', 3);
    await C.join('brando', 3);

    C.obj('Raggiungi il settore nord del forte per la ricognizione tattica');
    C.save();
  }
};
