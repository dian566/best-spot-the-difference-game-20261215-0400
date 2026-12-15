// Screenshot scenes (?shot=cover|start|market|victory): deterministic states
// of the real game, reached by playing the real rules — used for screenshots/.
import { startRun, nextLevel, clickAt, tick } from './world.js';

export function applyShot(g, name) {
  if (name === 'start') return g; // title overlay over Harbor Dawn
  startRun(g);
  const find = (i) => { const d = g.scene.diffs[i]; clickAt(g, d.x, d.y); };
  if (name === 'cover') {
    [2, 6, 9, 11].forEach(find);          // 4 markers, 8 still hidden
    clickAt(g, 300, 470);                  // one wrong click: -5s, red X
    tick(g, 8.2);                          // swap in 4s, banner urgent soon
    g.combo = 3; g.comboIn = 4; g.score = 1450;
    g.message = 'Found: the sign now says PIER (+400) — 8 to go, swap incoming!';
  } else if (name === 'market') {
    g.scene.diffs.forEach((d, i) => find(i));
    nextLevel(g);
    [0, 2, 4, 8].forEach(find);
    tick(g, 12.4);                         // one swap survived: altered now LEFT
    tick(g, 5);
    g.message = 'SWAP! The altered picture is on the LEFT now.';
  } else if (name === 'victory') {
    for (let lvl = 0; lvl < 3; lvl++) {
      g.scene.diffs.forEach((d, i) => find(i));
      if (lvl < 2) nextLevel(g);
    }
    g.swaps = 14; g.mistakes = 3;
  }
  return g;
}
