// MIRAGE rules, pure and testable in Node: find every difference before the
// clock runs out, while the two pictures swap sides every SWAP_EVERY seconds.
// A wrong click costs WRONG_PENALTY seconds and breaks the combo; finding
// differences in quick succession grows a score combo. Three hints per level
// pulse one unfound difference. Clear all three scenes to win the run.
import { SWAP_EVERY, WRONG_PENALTY, HINTS_PER_LEVEL, CLICK_RADIUS, COMBO_WINDOW } from './config.js';
import { SCENES } from './scenes.js';

export function createGame() {
  return {
    phase: 'title', // title | play | levelclear | win | lose
    level: 0, score: 0, swaps: 0,
    ...freshLevel(0),
  };
}

function freshLevel(level) {
  const scene = SCENES[level];
  return {
    scene, found: new Set(), timeLeft: scene.time, swapIn: SWAP_EVERY,
    alteredSide: 'right', hints: HINTS_PER_LEVEL, combo: 0, comboIn: 0,
    mistakes: 0, hintPulse: null, lastFound: null, wrongMark: null, message: '',
  };
}

export function startRun(g) {
  Object.assign(g, createGame(), { phase: 'play' });
  g.message = 'Find ' + g.scene.diffs.length + ' differences — the pictures swap in ' + SWAP_EVERY + 's!';
  return g;
}

export function nextLevel(g) {
  g.level += 1;
  Object.assign(g, freshLevel(g.level), { phase: 'play' });
  g.message = g.scene.name + ': find ' + g.scene.diffs.length + ' differences!';
  return g;
}

export function remaining(g) { return g.scene.diffs.length - g.found.size; }

// Click in scene coordinates (either picture — both count).
export function clickAt(g, x, y) {
  if (g.phase !== 'play') return 'ignored';
  const hit = g.scene.diffs.findIndex(
    (d, i) => !g.found.has(i) && Math.hypot(d.x - x, d.y - y) <= CLICK_RADIUS);
  if (hit === -1) {
    g.mistakes += 1; g.combo = 0; g.timeLeft = Math.max(0, g.timeLeft - WRONG_PENALTY);
    g.wrongMark = { x, y, at: g.timeLeft };
    g.message = 'Not a difference: -' + WRONG_PENALTY + 's!';
    if (g.timeLeft <= 0) g.phase = 'lose';
    return 'wrong';
  }
  g.found.add(hit);
  g.combo = g.comboIn > 0 ? g.combo + 1 : 1;
  g.comboIn = COMBO_WINDOW;
  const gained = 100 * g.combo;
  g.score += gained;
  g.lastFound = { index: hit, label: g.scene.diffs[hit].label, gained };
  g.message = 'Found: ' + g.scene.diffs[hit].label + ' (+' + gained + ')';
  if (remaining(g) === 0) {
    g.score += Math.ceil(g.timeLeft) * 10;
    g.phase = g.level === SCENES.length - 1 ? 'win' : 'levelclear';
  }
  return 'found';
}

export function useHint(g) {
  if (g.phase !== 'play' || g.hints <= 0) return null;
  const i = g.scene.diffs.findIndex((d, j) => !g.found.has(j));
  if (i === -1) return null;
  g.hints -= 1; g.score = Math.max(0, g.score - 150);
  g.hintPulse = { index: i, until: g.timeLeft - 2.5 };
  g.message = 'Hint: look near the pulsing ring (-150)';
  return i;
}

// Advance the clock; returns 'swap' on the tick the pictures trade sides.
export function tick(g, dt) {
  if (g.phase !== 'play') return null;
  g.timeLeft -= dt;
  g.comboIn = Math.max(0, g.comboIn - dt);
  if (g.comboIn === 0) g.combo = 0;
  g.swapIn -= dt;
  let event = null;
  if (g.swapIn <= 0) {
    g.swapIn += SWAP_EVERY;
    g.alteredSide = g.alteredSide === 'right' ? 'left' : 'right';
    g.swaps += 1;
    g.message = 'SWAP! The pictures traded sides.';
    event = 'swap';
  }
  if (g.timeLeft <= 0) { g.timeLeft = 0; g.phase = 'lose'; }
  return event;
}
