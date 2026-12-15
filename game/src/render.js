// Canvas renderer: header HUD, the swap-countdown banner, both pictures with
// found markers, and title / clear / win / lose overlays. Everything is drawn
// from the scene element lists — no image files, no network.
import { VIEW, PANEL, SWAP_EVERY, WRONG_PENALTY } from './config.js';
import { alteredElements } from './scenes.js';
import { remaining } from './world.js';

const INK = '#f4f1de', DIM = '#9aa3c7', ACCENT = '#ffe66d', GOOD = '#2ee66b', BAD = '#ff5964';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
}
function text(ctx, s, x, y, size, color, align = 'left', weight = 'bold') {
  ctx.fillStyle = color; ctx.font = weight + ' ' + size + 'px system-ui, sans-serif';
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
}

function drawElement(ctx, el) {
  ctx.fillStyle = el.c; ctx.strokeStyle = el.c;
  const { x, y, w, h } = el;
  if (el.t === 'rect') ctx.fillRect(x - w / 2 * (el.k ? 0 : 0) + (el.centered ? -w / 2 : 0), y, w, h);
  else if (el.t === 'circ' || el.t === 'oval') {
    ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill();
  } else if (el.t === 'tri') {
    ctx.beginPath();
    if (el.flip) { ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w * 0.82, y + h); ctx.lineTo(x + w * 0.18, y + h); }
    else { ctx.moveTo(x, y + h); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w, y + h); }
    ctx.closePath(); ctx.fill();
  } else if (el.t === 'line') {
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y + h, x + w, y); ctx.stroke();
  } else if (el.t === 'wave') {
    ctx.lineWidth = 4; ctx.beginPath();
    for (let i = 0; i <= w; i += 4) ctx.lineTo(x + i, y + Math.sin(i / 9) * 4);
    ctx.stroke();
  } else if (el.t === 'bird') {
    ctx.lineWidth = 3.4; ctx.beginPath();
    ctx.arc(x - w / 4, y, w / 4, Math.PI * 1.08, Math.PI * 1.92);
    ctx.arc(x + w / 4, y, w / 4, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  } else if (el.t === 'star') {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? w / 4.4 : w / 2;
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
  } else if (el.t === 'pine') {
    ctx.fillStyle = '#6a4c2f'; ctx.fillRect(x + w / 2 - 5, y + h - 18, 10, 18);
    ctx.fillStyle = el.c;
    for (let i = 0; i < 3; i++) {
      const tw = w * (1 - i * 0.24), ty = y + i * h * 0.26;
      ctx.beginPath(); ctx.moveTo(x + (w - tw) / 2, ty + h * 0.44);
      ctx.lineTo(x + w / 2, ty); ctx.lineTo(x + (w + tw) / 2, ty + h * 0.44);
      ctx.closePath(); ctx.fill();
    }
  } else if (el.t === 'cat') {
    ctx.beginPath(); ctx.ellipse(x, y + 8, w / 2, h / 2.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x - w / 2.6, y - 6, 13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - w / 2.6 - 11, y - 14); ctx.lineTo(x - w / 2.6 - 4, y - 26);
    ctx.lineTo(x - w / 2.6 + 2, y - 14); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + w / 2, y + 6);
    ctx.quadraticCurveTo(x + w / 2 + 16, y - 8, x + w / 2 + 8, y - 22); ctx.stroke();
    ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(x - w / 2.6 - 4, y - 8, 2.2, 0, Math.PI * 2); ctx.fill();
  } else if (el.t === 'sign') {
    rr(ctx, x, y, w, h, 6); ctx.fill();
    text(ctx, el.text, x + w / 2, y + h / 2 + 1, 17, el.tc || '#fff', 'center');
  }
}

function drawPicture(ctx, g, px, altered, label, now) {
  const { scene } = g;
  ctx.save();
  rr(ctx, px, PANEL.y, PANEL.w, PANEL.h, 14); ctx.clip();
  const grad = ctx.createLinearGradient(0, PANEL.y, 0, PANEL.y + PANEL.h);
  scene.sky.forEach((c, i) => grad.addColorStop(i / (scene.sky.length - 1), c));
  ctx.fillStyle = grad; ctx.fillRect(px, PANEL.y, PANEL.w, PANEL.h);
  ctx.translate(px, PANEL.y);
  for (const el of (altered ? alteredElements(scene) : scene.elements)) drawElement(ctx, el);
  // found markers on both pictures
  scene.diffs.forEach((d, i) => {
    if (!g.found.has(i)) return;
    ctx.strokeStyle = GOOD; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(d.x, d.y, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = GOOD; ctx.beginPath(); ctx.arc(d.x + 21, d.y - 21, 12, 0, Math.PI * 2); ctx.fill();
    text(ctx, '✓', d.x + 21, d.y - 20, 15, '#0b2e16', 'center');
  });
  if (g.hintPulse && g.timeLeft > g.hintPulse.until) {
    const d = scene.diffs[g.hintPulse.index];
    ctx.strokeStyle = ACCENT; ctx.lineWidth = 4; ctx.setLineDash([8, 7]);
    ctx.beginPath(); ctx.arc(d.x, d.y, 44 + Math.sin(now / 160) * 6, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  if (g.wrongMark && g.timeLeft > g.wrongMark.at - 0.9) {
    const { x, y } = g.wrongMark;
    ctx.strokeStyle = BAD; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 14, y - 14); ctx.lineTo(x + 14, y + 14);
    ctx.moveTo(x + 14, y - 14); ctx.lineTo(x - 14, y + 14); ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = altered ? ACCENT : '#3a4066'; ctx.lineWidth = altered ? 4 : 2;
  rr(ctx, px, PANEL.y, PANEL.w, PANEL.h, 14); ctx.stroke();
  // side label tab
  ctx.fillStyle = altered ? ACCENT : '#232845';
  rr(ctx, px + 14, PANEL.y + 12, 150, 32, 8); ctx.fill();
  text(ctx, label, px + 89, PANEL.y + 29, 17, altered ? '#3a2c00' : INK, 'center');
}

export function draw(ctx, g, cursor, now) {
  ctx.fillStyle = '#10131f'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  text(ctx, 'MIRAGE', 28, 38, 40, INK);
  text(ctx, 'the two pictures swap sides every ' + SWAP_EVERY + ' seconds', 196, 42, 19, DIM, 'left', 'normal');
  text(ctx, g.scene.name + '  ·  level ' + (g.level + 1) + '/3', 1252, 34, 20, DIM, 'right');

  // HUD chips: remaining counter is the biggest number on screen
  const chips = [
    ['DIFFERENCES LEFT', String(remaining(g)), ACCENT, 34],
    ['FOUND', g.found.size + ' / ' + g.scene.diffs.length, GOOD, 24],
    ['TIME', Math.ceil(g.timeLeft) + 's', g.timeLeft < 20 ? BAD : INK, 28],
    ['SCORE', String(g.score), INK, 24],
    ['COMBO', g.combo > 1 ? '×' + g.combo : '—', '#f4a261', 24],
    ['HINTS (H)', String(g.hints), INK, 24],
  ];
  let cx = 28;
  for (const [label, value, color, size] of chips) {
    const w = label === 'DIFFERENCES LEFT' ? 232 : 128;
    ctx.fillStyle = '#1a1f36'; rr(ctx, cx, 66, w, 52, 10); ctx.fill();
    text(ctx, label, cx + 14, 82, 12, DIM);
    text(ctx, value, cx + 14, 103, size, color);
    cx += w + 12;
  }

  // swap banner with countdown bar
  const urgent = g.swapIn <= 3 && g.phase === 'play';
  ctx.fillStyle = urgent ? '#5e1224' : '#232845'; rr(ctx, 28, 126, 1224, 34, 9); ctx.fill();
  ctx.fillStyle = urgent ? BAD : ACCENT;
  rr(ctx, 28, 152, 1224 * Math.max(0, g.swapIn / SWAP_EVERY), 8, 4); ctx.fill();
  text(ctx, '⇄  PICTURES SWAP IN ' + Math.ceil(g.swapIn) + 's — the altered picture is on the ' +
    g.alteredSide.toUpperCase() + '  ⇄', 640, 141, 19, urgent ? '#ffd7db' : INK, 'center');

  const leftAltered = g.alteredSide === 'left';
  drawPicture(ctx, g, PANEL.leftX, leftAltered, leftAltered ? 'ALTERED ⇄' : 'ORIGINAL', now);
  drawPicture(ctx, g, PANEL.rightX, !leftAltered, !leftAltered ? 'ALTERED ⇄' : 'ORIGINAL', now);

  // keyboard cursor mirrored on both pictures
  if (cursor && g.phase === 'play') {
    for (const px of [PANEL.leftX, PANEL.rightX]) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(px + cursor.x, PANEL.y + cursor.y, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px + cursor.x - 28, PANEL.y + cursor.y); ctx.lineTo(px + cursor.x - 12, PANEL.y + cursor.y);
      ctx.moveTo(px + cursor.x + 12, PANEL.y + cursor.y); ctx.lineTo(px + cursor.x + 28, PANEL.y + cursor.y);
      ctx.stroke();
    }
  }

  text(ctx, g.message, 28, 736, 20, ACCENT);
  text(ctx, 'Click a difference in either picture · wrong click -' + WRONG_PENALTY +
    's · Arrows+Enter aim · H hint · R restart', 1252, 766, 16, DIM, 'right', 'normal');
  text(ctx, 'swaps survived: ' + g.swaps + '   mistakes: ' + g.mistakes, 28, 766, 16, DIM, 'left', 'normal');

  if (g.phase !== 'play') drawOverlay(ctx, g);
}

function drawOverlay(ctx, g) {
  ctx.fillStyle = 'rgba(8,10,20,0.72)'; ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.fillStyle = '#171c33'; rr(ctx, 340, 210, 600, 360, 20); ctx.fill();
  ctx.strokeStyle = ACCENT; ctx.lineWidth = 3; rr(ctx, 340, 210, 600, 360, 20); ctx.stroke();
  const lines = {
    title: ['MIRAGE', 'Two near-identical pictures. ' + g.scene.diffs.length + ' differences.',
      'Every ' + SWAP_EVERY + ' seconds they SWAP SIDES.', 'Wrong click: -' + WRONG_PENALTY + 's. Chain finds for combo ×N.',
      'Clear Harbor Dawn, Night Market and Alpine Cabin.', '', 'Click or press Enter to start'],
    levelclear: ['LEVEL CLEAR!', g.scene.name + ' solved with ' + Math.ceil(g.timeLeft) + 's to spare.',
      'Score ' + g.score + ' · swaps survived ' + g.swaps, '', 'Click or press Enter for the next scene'],
    win: ['YOU BEAT THE MIRAGE!', 'All 3 scenes cleared. Final score ' + g.score + '.',
      'Swaps survived ' + g.swaps + ' · mistakes ' + g.mistakes, '', 'Click or press R to play again'],
    lose: ['TIME UP', remaining(g) + ' differences stayed hidden in ' + g.scene.name + '.',
      'Score ' + g.score + ' · swaps survived ' + g.swaps, '', 'Click or press R to retry'],
  }[g.phase];
  lines.forEach((s, i) => text(ctx, s, 640, 272 + i * 44, i === 0 ? 44 : 21,
    i === 0 ? ACCENT : INK, 'center', i === 0 ? 'bold' : 'normal'));
}
