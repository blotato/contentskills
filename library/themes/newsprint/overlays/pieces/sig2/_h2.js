// Shared helpers for the sig2 beats (v2 of the reel: literal pictures + camera moves). Pure functions of T; seeded hash only.
import {C, F, text, rr, circ, path, xf, NIGHT, span, clamp, ease, smooth, hash, measure, TAU, POP, lerp, stamp, stampSet, draw, pop} from '../_sig.js';
import {wid, drifters, confetti, scribbleD} from '../_b4.js';
import {tf, vis, put, shake, inQ, outQ, inC, drawOn, fall, flip} from '../sig/_fx4.js';
export {C, F, text, rr, circ, path, xf, NIGHT, span, clamp, ease, smooth, hash, measure, TAU, POP, lerp, stamp, stampSet, draw, pop, wid, drifters, confetti, scribbleD, tf, vis, put, shake, inQ, outQ, inC, drawOn, fall, flip};

/** a group clipped to the picture zone vertically, but WIDE sideways so a scene can be built 1500-2200 px wide and the camera pans along it */
export function zoneW(st, g, {x0 = -900, x1 = 2000} = {}) {
  const id = st.uid('zoneW'); st.defs.append('clipPath').attr('id', id).append('rect').attr('x', x0).attr('y', 500).attr('width', x1 - x0).attr('height', 1040);
  return g.append('g').attr('clip-path', `url(#${id})`);
}
/** camera keyframes [[t, x, y, s, r], ...] -> T => {x, y, s, r}. Eased (smoothstep) between keys, held before the first and after the last. To centre scene point (X,Y): x = 540 - X, y = 1020 - Y. */
export function camKeys(keys) {
  return T => {
    if (T <= keys[0][0]) return {x: keys[0][1], y: keys[0][2], s: keys[0][3] ?? 1, r: keys[0][4] ?? 0};
    for (let i = 1; i < keys.length; i++) {
      if (T <= keys[i][0]) { const a = keys[i - 1], b = keys[i], u = smooth((T - a[0]) / (b[0] - a[0])); return {x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), s: lerp(a[3] ?? 1, b[3] ?? 1, u), r: lerp(a[4] ?? 0, b[4] ?? 0, u)}; }
    }
    const k = keys[keys.length - 1]; return {x: k[1], y: k[2], s: k[3] ?? 1, r: k[4] ?? 0};
  };
}
/** position keyframes [[t, x, y], ...] -> T => [x, y] (smoothstep between) */
export function posKeys(keys) {
  return T => {
    if (T <= keys[0][0]) return [keys[0][1], keys[0][2]];
    for (let i = 1; i < keys.length; i++) if (T <= keys[i][0]) { const a = keys[i - 1], b = keys[i], u = smooth((T - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
    const k = keys[keys.length - 1]; return [k[1], k[2]];
  };
}
/** a mouse pointer (tip at 0,0) with an optional name chip */
export function pointer(parent, name = null) {
  const g = parent.append('g');
  if (name) { rr(g, 26, 34, 24 + name.length * 15, 42, 21, C.crimson); text(g, 26 + (24 + name.length * 15) / 2, 64, name, {font: F.grot, size: 26, weight: 800, color: '#fff', anchor: 'middle'}); }
  path(g, 'M0 0 L0 38 L10 29 L17 46 L26 42 L19 26 L33 26 Z', {fill: C.ink, stroke: '#fff', sw: 4});
  return g;
}
/** window chrome: dark body, title bar, three dots; returns the group (origin at the window's top-left) */
export function appWin(st, parent, w, h, {bar = 56, bg = NIGHT.bg, line = NIGHT.line} = {}) {
  const g = parent.append('g');
  rr(g, 0, 0, w, h, 26, bg).attr('filter', st.url('lift')); rr(g, 0, 0, w, bar, 26, line); rr(g, 0, bar - 26, w, 26, 0, line);
  [0, 1, 2].forEach(i => circ(g, 34 + i * 30, bar / 2, 9, i === 0 ? C.crimson : '#4A4A55'));
  return g;
}
/** a little paper figure (head + body), feet at (0,0), about 100 px tall */
export function person(parent, color = C.ink) {
  const g = parent.append('g'), legs = g.append('g');
  rr(legs, -16, -34, 14, 34, 6, color); rr(legs, 2, -34, 14, 34, 6, color);
  rr(g, -22, -86, 44, 58, 18, color); circ(g, 0, -106, 17, color); return {g, legs};
}
export const mmss = s => `00:${String(Math.max(0, Math.floor(s))).padStart(2, '0')}`;
