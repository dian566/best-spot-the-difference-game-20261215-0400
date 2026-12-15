// Three hand-built scenes. Each element is drawn identically in both pictures
// unless a difference overrides it (colour, position, size, hidden, or an extra
// element that exists only in the altered picture). Difference x/y is where the
// marker lands and where clicks are tested.
const e = (t, x, y, w, h, c, extra = {}) => ({ t, x, y, w, h, c, ...extra });

export const SCENES = [
  {
    name: 'Harbor Dawn', time: 120, sky: ['#ffd9a0', '#ff9e7d', '#7ec8e3'], ground: '#1d6f8e',
    elements: [
      e('circ', 492, 74, 74, 74, '#fff3b0', { k: 'sun' }),
      e('oval', 110, 66, 130, 34, '#ffffff', { k: 'cloud1' }),
      e('oval', 320, 44, 100, 28, '#ffffff', { k: 'cloud2' }),
      e('tri', 60, 300, 220, 130, '#5b7a99'), e('tri', 210, 300, 260, 165, '#47617e'),
      e('rect', 0, 300, 596, 240, '#1d6f8e'),
      e('rect', 0, 300, 596, 10, '#2a93b8'),
      // lighthouse
      e('rect', 66, 168, 44, 140, '#f4f1de', { k: 'lighthouse' }),
      e('rect', 66, 196, 44, 22, '#e63946', { k: 'lhStripe1' }),
      e('rect', 66, 244, 44, 22, '#e63946'),
      e('rect', 60, 140, 56, 30, '#264653'),
      e('circ', 88, 155, 20, 20, '#ffe66d', { k: 'lhLamp' }),
      e('tri', 52, 140, 72, 26, '#e63946', { k: 'lhRoof' }),
      // houses
      e('rect', 150, 238, 74, 66, '#f2cc8f'), e('tri', 142, 238, 90, 34, '#bc4749', { k: 'roof1' }),
      e('rect', 176, 268, 20, 36, '#6a4c2f'), e('rect', 158, 250, 16, 16, '#ffe66d', { k: 'win1' }),
      e('rect', 240, 252, 64, 52, '#e07a5f'), e('tri', 234, 252, 76, 30, '#3d405b'),
      e('rect', 264, 274, 18, 30, '#3d405b'), e('rect', 248, 262, 14, 14, '#ffe66d'),
      e('rect', 430, 244, 70, 60, '#81b29a'), e('tri', 422, 244, 86, 32, '#bc4749'),
      e('rect', 456, 272, 20, 32, '#264653'), e('rect', 438, 256, 15, 15, '#ffe66d', { k: 'win3' }),
      // boats
      e('tri', 330, 372, 120, 40, '#bc4749', { k: 'boat1', flip: true }),
      e('rect', 384, 300, 7, 76, '#6a4c2f'),
      e('tri', 391, 306, 52, 62, '#ffffff', { k: 'sail1' }),
      e('tri', 384, 316, 40, 50, '#f2cc8f', { flip: true }),
      e('tri', 120, 448, 104, 34, '#264653', { k: 'boat2', flip: true }),
      e('rect', 166, 386, 6, 64, '#6a4c2f'),
      e('tri', 172, 392, 44, 52, '#e63946', { k: 'sail2' }),
      e('circ', 356, 388, 13, 13, '#ffffff', { k: 'porthole' }),
      // dock, crates, birds, waves
      e('rect', 0, 500, 250, 16, '#8a5a33'), e('rect', 20, 516, 12, 24, '#6a4c2f'), e('rect', 200, 516, 12, 24, '#6a4c2f'),
      e('rect', 36, 462, 38, 38, '#c98f4e', { k: 'crate1' }), e('rect', 78, 474, 30, 26, '#a9713a'),
      e('circ', 540, 452, 30, 30, '#e63946', { k: 'buoy' }), e('rect', 532, 446, 16, 8, '#ffffff'),
      e('bird', 250, 96, 26, 12, '#264653', { k: 'bird1' }), e('bird', 300, 120, 22, 10, '#264653'),
      e('bird', 180, 130, 20, 10, '#264653', { k: 'bird3' }),
      e('wave', 300, 470, 70, 12, '#a8dadc'), e('wave', 470, 510, 80, 12, '#a8dadc', { k: 'wave2' }),
      e('wave', 60, 360, 60, 12, '#a8dadc'),
      e('sign', 512, 250, 62, 34, '#264653', { k: 'sign', text: 'PORT', tc: '#ffe66d' }),
      e('rect', 538, 284, 8, 44, '#6a4c2f'),
    ],
    diffs: [
      { k: 'sun', x: 492, y: 74, label: 'the sun shrank', change: { w: 48, h: 48 } },
      { k: 'cloud1', x: 110, y: 66, label: 'a cloud drifted', change: { x: 150 } },
      { k: 'lhStripe1', x: 88, y: 207, label: 'a lighthouse stripe turned teal', change: { c: '#2a9d8f' } },
      { k: 'lhLamp', x: 88, y: 155, label: 'the lamp went dark', change: { c: '#264653' } },
      { k: 'roof1', x: 187, y: 222, label: 'a roof changed colour', change: { c: '#2a9d8f' } },
      { k: 'win1', x: 166, y: 258, label: 'a window went dark', change: { c: '#3d405b' } },
      { k: 'sail1', x: 414, y: 336, label: 'the big sail turned gold', change: { c: '#f4a261' } },
      { k: 'sail2', x: 192, y: 416, label: 'the small sail vanished', change: { hide: true } },
      { k: 'porthole', x: 356, y: 388, label: 'a porthole moved', change: { x: 392 } },
      { k: 'buoy', x: 540, y: 452, label: 'the buoy turned green', change: { c: '#2a9d8f' } },
      { k: 'bird3', x: 180, y: 130, label: 'a bird flew away', change: { hide: true } },
      { k: 'sign', x: 543, y: 267, label: 'the sign now says PIER', change: { text: 'PIER' } },
    ],
  },
  {
    name: 'Night Market', time: 110, sky: ['#1b1f4b', '#3a2a6b', '#6b3a7d'], ground: '#2b2140',
    elements: [
      e('circ', 84, 70, 56, 56, '#f4f1de', { k: 'moon' }),
      e('star', 200, 60, 16, 16, '#ffe66d', { k: 'star1' }), e('star', 330, 90, 13, 13, '#ffffff'),
      e('star', 470, 52, 15, 15, '#ffe66d', { k: 'star3' }), e('star', 540, 120, 12, 12, '#ffffff'),
      e('rect', 0, 430, 596, 110, '#2b2140'), e('rect', 0, 430, 596, 8, '#4a3566'),
      // lantern string
      e('line', 30, 120, 536, 46, '#111111'),
      e('oval', 90, 152, 30, 40, '#e63946', { k: 'lan1' }), e('oval', 190, 166, 30, 40, '#f4a261', { k: 'lan2' }),
      e('oval', 290, 172, 30, 40, '#e63946', { k: 'lan3' }), e('oval', 390, 166, 30, 40, '#2a9d8f', { k: 'lan4' }),
      e('oval', 490, 152, 30, 40, '#f4a261'),
      // stalls
      e('rect', 40, 300, 150, 130, '#6a4c2f'), e('tri', 28, 300, 174, 52, '#e63946', { k: 'awn1' }),
      e('rect', 52, 340, 126, 16, '#8a5a33'),
      e('circ', 76, 328, 22, 22, '#f4a261', { k: 'fruit1' }), e('circ', 108, 328, 22, 22, '#e63946'),
      e('circ', 140, 328, 22, 22, '#f4a261'), e('circ', 92, 312, 20, 20, '#e9c46a', { k: 'fruit4' }),
      e('rect', 228, 300, 150, 130, '#5b3a5e'), e('tri', 216, 300, 174, 52, '#2a9d8f', { k: 'awn2' }),
      e('rect', 240, 340, 126, 16, '#8a5a33'),
      e('rect', 256, 306, 26, 34, '#e9c46a', { k: 'jar1' }), e('rect', 292, 306, 26, 34, '#e63946'),
      e('rect', 328, 306, 26, 34, '#2a9d8f', { k: 'jar3' }),
      e('rect', 416, 300, 150, 130, '#6a4c2f'), e('tri', 404, 300, 174, 52, '#f4a261', { k: 'awn3' }),
      e('rect', 428, 340, 126, 16, '#8a5a33'),
      e('circ', 458, 326, 24, 24, '#e9c46a', { k: 'lampBall' }), e('circ', 498, 326, 24, 24, '#e63946'),
      e('circ', 534, 326, 24, 24, '#2a9d8f'),
      e('sign', 258, 384, 90, 36, '#1b1f4b', { k: 'sign2', text: 'SPICE', tc: '#ffe66d' }),
      e('cat', 120, 478, 54, 36, '#111111', { k: 'cat' }),
      e('rect', 452, 466, 44, 40, '#c98f4e', { k: 'crateM' }), e('rect', 500, 478, 34, 28, '#a9713a'),
      e('oval', 300, 492, 90, 18, '#3a2a55'),
    ],
    diffs: [
      { k: 'moon', x: 84, y: 70, label: 'the moon turned gold', change: { c: '#e9c46a' } },
      { k: 'star1', x: 200, y: 60, label: 'a star went out', change: { hide: true } },
      { k: 'lan2', x: 190, y: 166, label: 'a lantern turned teal', change: { c: '#2a9d8f' } },
      { k: 'lan4', x: 390, y: 166, label: 'a lantern vanished', change: { hide: true } },
      { k: 'awn1', x: 115, y: 276, label: 'an awning turned purple', change: { c: '#7b2cbf' } },
      { k: 'fruit4', x: 92, y: 312, label: 'a fruit changed colour', change: { c: '#e63946' } },
      { k: 'jar3', x: 341, y: 323, label: 'a jar moved', change: { x: 310 } },
      { k: 'awn3', x: 491, y: 276, label: 'an awning turned red', change: { c: '#e63946' } },
      { k: 'sign2', x: 303, y: 402, label: 'the sign now says HERBS', change: { text: 'HERBS' } },
      { k: 'cat', x: 120, y: 478, label: 'the cat walked off', change: { x: 196 } },
      { k: 'crateM', x: 474, y: 486, label: 'a crate shrank', change: { w: 28, h: 26, y: 480 } },
    ],
  },
  {
    name: 'Alpine Cabin', time: 100, sky: ['#bde0fe', '#eaf6ff', '#ffffff'], ground: '#eef6fb',
    elements: [
      e('circ', 96, 76, 62, 62, '#fff3b0', { k: 'sun3' }),
      e('tri', 0, 320, 300, 230, '#8ecae6'), e('tri', 240, 320, 356, 270, '#6fb3d8', { k: 'peak2' }),
      e('tri', 108, 128, 84, 60, '#ffffff'), e('tri', 378, 96, 92, 66, '#ffffff', { k: 'snowcap' }),
      e('rect', 0, 400, 596, 140, '#eef6fb'),
      // cabin
      e('rect', 196, 322, 200, 118, '#8a5a33'), e('tri', 178, 322, 236, 76, '#6a4c2f', { k: 'cabinRoof' }),
      e('rect', 196, 322, 200, 12, '#ffffff'),
      e('rect', 276, 372, 42, 68, '#5b3a1e', { k: 'door' }), e('circ', 308, 408, 8, 8, '#e9c46a'),
      e('rect', 220, 352, 34, 34, '#ffe66d', { k: 'cwin1' }), e('rect', 340, 352, 34, 34, '#ffe66d'),
      e('rect', 352, 262, 26, 52, '#9d4edd', { k: 'chimney' }),
      e('oval', 365, 236, 34, 24, '#ffffff', { k: 'smoke1' }), e('oval', 384, 208, 44, 30, '#ffffff'),
      // pines
      e('pine', 70, 330, 64, 130, '#2a7d4f', { k: 'pine1' }), e('pine', 140, 368, 48, 96, '#1f6b42'),
      e('pine', 468, 322, 70, 140, '#2a7d4f', { k: 'pine3' }), e('pine', 532, 376, 46, 92, '#1f6b42'),
      // snowman + sled + fence
      e('circ', 118, 452, 44, 44, '#ffffff', { k: 'snowBody' }), e('circ', 118, 408, 32, 32, '#ffffff'),
      e('tri', 118, 410, 26, 8, '#f4842c', { k: 'carrot' }),
      e('rect', 100, 378, 36, 10, '#264653'), e('rect', 106, 352, 24, 28, '#264653', { k: 'hat' }),
      e('rect', 430, 478, 92, 12, '#e63946', { k: 'sled' }), e('rect', 438, 490, 76, 6, '#6a4c2f'),
      e('rect', 452, 452, 40, 28, '#f4a261', { k: 'gift' }),
      e('line', 20, 470, 150, 0, '#8a5a33'), e('rect', 34, 446, 8, 40, '#8a5a33', { k: 'post1' }),
      e('rect', 84, 446, 8, 40, '#8a5a33'), e('rect', 134, 446, 8, 40, '#8a5a33'),
      e('bird', 470, 90, 24, 11, '#264653', { k: 'birdA' }), e('bird', 520, 118, 20, 10, '#264653'),
      e('sign', 486, 262, 76, 32, '#5b3a1e', { k: 'sign3', text: 'LODGE', tc: '#ffe66d' }),
    ],
    diffs: [
      { k: 'sun3', x: 96, y: 76, label: 'the sun grew', change: { w: 84, h: 84 } },
      { k: 'snowcap', x: 424, y: 124, label: 'a snowcap melted', change: { hide: true } },
      { k: 'cabinRoof', x: 296, y: 292, label: 'the roof turned red', change: { c: '#bc4749' } },
      { k: 'cwin1', x: 237, y: 369, label: 'a window went dark', change: { c: '#264653' } },
      { k: 'chimney', x: 365, y: 288, label: 'the chimney turned grey', change: { c: '#8d99ae' } },
      { k: 'smoke1', x: 365, y: 236, label: 'a smoke puff vanished', change: { hide: true } },
      { k: 'pine3', x: 503, y: 392, label: 'a pine shrank', change: { h: 96, y: 366 } },
      { k: 'carrot', x: 130, y: 410, label: 'the carrot nose flipped', change: { flip: true, x: 106 } },
      { k: 'hat', x: 118, y: 366, label: 'the hat turned red', change: { c: '#e63946' } },
      { k: 'sled', x: 476, y: 484, label: 'the sled turned teal', change: { c: '#2a9d8f' } },
      { k: 'birdA', x: 470, y: 90, label: 'a bird flew away', change: { hide: true } },
      { k: 'sign3', x: 524, y: 278, label: 'the sign now says CABIN', change: { text: 'CABIN' } },
    ],
  },
];

// The altered picture: base elements with each difference applied.
export function alteredElements(scene) {
  const byKey = new Map(scene.diffs.map((d) => [d.k, d.change]));
  return scene.elements
    .map((el) => (el.k && byKey.has(el.k) ? { ...el, ...byKey.get(el.k) } : el))
    .filter((el) => !el.hide);
}
