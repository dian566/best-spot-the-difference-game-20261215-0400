// MIRAGE entry: input (mouse + keyboard cursor), the clock, and rendering.
import { PANEL } from './config.js';
import { createGame, startRun, nextLevel, clickAt, useHint, tick } from './world.js';
import { draw } from './render.js';
import { applyShot } from './shots.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const g = createGame();
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(g, shot);
let cursor = { x: PANEL.w / 2, y: PANEL.h / 2 };
let last = performance.now();

function advance() {
  if (g.phase === 'title' || g.phase === 'win' || g.phase === 'lose') startRun(g);
  else if (g.phase === 'levelclear') nextLevel(g);
}
function act(x, y) {
  if (g.phase !== 'play') { advance(); return; }
  const r = clickAt(g, x, y);
  if (r === 'found') { sfx.found(g.combo); if (g.phase !== 'play') sfx.clear(); }
  if (r === 'wrong') { sfx.wrong(); if (g.phase === 'lose') sfx.lose(); }
}
canvas.addEventListener('pointerdown', (ev) => {
  const box = canvas.getBoundingClientRect();
  const mx = (ev.clientX - box.left) * 1280 / box.width;
  const my = (ev.clientY - box.top) * 800 / box.height;
  const px = mx < 640 ? PANEL.leftX : PANEL.rightX;
  cursor = { x: mx - px, y: my - PANEL.y };
  act(cursor.x, cursor.y);
});
window.addEventListener('keydown', (ev) => {
  const step = ev.shiftKey ? 6 : 22;
  if (ev.key === 'ArrowLeft') cursor.x = Math.max(0, cursor.x - step);
  else if (ev.key === 'ArrowRight') cursor.x = Math.min(PANEL.w, cursor.x + step);
  else if (ev.key === 'ArrowUp') cursor.y = Math.max(0, cursor.y - step);
  else if (ev.key === 'ArrowDown') cursor.y = Math.min(PANEL.h, cursor.y + step);
  else if (ev.key === 'Enter' || ev.key === ' ') act(cursor.x, cursor.y);
  else if (ev.key === 'h' || ev.key === 'H') { if (useHint(g) !== null) sfx.hint(); }
  else if (ev.key === 'r' || ev.key === 'R') startRun(g);
  else return;
  ev.preventDefault();
});

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot && tick(g, dt) === 'swap') sfx.swap();
  if (!shot && g.phase === 'lose' && g.timeLeft === 0 && !g._losePlayed) { g._losePlayed = true; sfx.lose(); }
  draw(ctx, g, cursor, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
