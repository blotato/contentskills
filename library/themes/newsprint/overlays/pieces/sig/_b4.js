// Helpers for the v4 re-authored beats (prompt, unknown, market, slop). Pure functions of T: no Math.random, timers or Date.now (seeded hash only).
import {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, POP, hash, lerp, TAU, NIGHT, card, stamp} from '../_sig.js';
import {SPEEDUP} from '../../../kit.js';

export const show = (n, on) => { n.style('display', on ? null : 'none'); return n; };
/** bounce settle after a landing: dt seconds since landing -> vertical hop in px (<= amp) */
export const hop = (dt, amp = 16) => dt <= 0 ? 0 : amp * Math.exp(-6.5 * dt) * Math.abs(Math.sin(dt * 15));
/** a thrown object: parabolic flight from (x0,y0) to (x1,y1) over len seconds with tumbling rotation, then a bounce. Returns {x, y, rot, q, on}. */
export function toss(T, t0, len, x0, y0, x1, y1, {arc = 120, spin = 360, rot1 = 0, amp = 16} = {}) {
  const q = span(T, t0, len), land = t0 + len / SPEEDUP, k = ease(q);
  const x = lerp(x0, x1, q < 1 ? ease(q * .9 + .1 * q) : 1), y = lerp(y0, y1, q * q) - Math.sin(Math.PI * Math.min(1, q)) * arc - hop(T - land, amp);
  return {x, y, rot: rot1 + (1 - k) * spin, q, on: T >= t0 - 1e-6};
}
/** the life of a group: spring-pops in at t0 (overshoot, from an offset), sways while it lives, and (optionally) leaves at t1 with a push/tumble. */
export function life(n, T, t0, t1, {x = 0, y = 0, s = 1, rot = 0, from = .2, len = .3, dx = 0, dy = 0, spin = null, sway = 3, bobx = 0, boby = 0, ph = 0, ex = null} = {}) {
  const q = span(T, t0, len), e = POP(q), sp = spin ?? (hash(Math.round(t0 * 100), 7) - .5) * 30;
  let px = x + (1 - e) * dx + Math.sin(T * 1.7 + ph) * bobx, py = y + (1 - e) * dy + Math.cos(T * 1.3 + ph) * boby, r = rot + (1 - e) * sp + Math.sin(T * 2.1 + ph) * sway, sc = s * (from + (1 - from) * e), op = clamp(q * 5);
  let on = T >= t0 - 1e-6;
  if (t1 != null && ex) { const qx = span(T, t1, ex.len ?? .3), k = qx * qx; px += k * (ex.dx ?? 0); py += k * (ex.dy ?? 0); r += k * (ex.rot ?? 0); sc *= 1 - k * (ex.shrink ?? 0); op *= 1 - clamp((qx - .7) / .3); if (qx >= 1) on = false; }
  show(n, on); if (on) { xf(n, px, py, sc, r).attr('opacity', op.toFixed(3)); }
  return {q, e, on, x: px, y: py};
}
/** a simple round-headed person (head centre 0,0 radius r), body under it; face dots */
export function person(parent, {r = 34, fill = '#CFCBC4', ink = C.mute, face = true} = {}) {
  const n = parent.append('g');
  rr(n, -r * 1.25, r * .85, r * 2.5, r * 1.6, r * .9, fill);
  circ(n, 0, 0, r, fill);
  if (face) { circ(n, -r * .36, -r * .08, r * .09, ink); circ(n, r * .36, -r * .08, r * .09, ink); path(n, `M${-r * .3} ${r * .34} Q0 ${r * .5} ${r * .3} ${r * .34}`, {stroke: ink, sw: Math.max(2, r * .07)}); }
  return n;
}
/** stamp slam with elastic rebound: arrives big, undershoots, settles (POP-driven) */
export const slam = (n, T, t0, x, y, rot = -6, size = 1) => { const q = span(T, t0, .32), e = POP(q); show(n, T >= t0 - 1e-6); xf(n, x, y, size * (1 + (1 - e) * 1.1), rot + (1 - e) * -7).attr('opacity', (clamp(q * 4) * .96).toFixed(3)); return q; };
export const ico = (n, x, y, w, h, color) => rr(n, x, y, w, h, 6, color);
/** screen shake offset for a hit at t0 (decays in ~.4 s) */
export const shake = (T, t0, amp = 10) => { const d = T - t0; if (d < 0 || d > .45) return [0, 0]; const k = amp * Math.exp(-7 * d); return [Math.sin(d * 90) * k, Math.cos(d * 77) * k * .7]; };
/** red ink splat (blob of circles) at 0,0 */
export function splat(parent, r = 60, color = C.crimson, seed = 1) {
  const n = parent.append('g'); circ(n, 0, 0, r, color);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + hash(i, seed) * .5, d = r * (1.0 + hash(i, seed + 3) * .7); circ(n, Math.cos(a) * d, Math.sin(a) * d, r * (.12 + hash(i, seed + 5) * .16), color); }
  return n;
}
/** a flat ink shape for the reel tiles: draws family art in a 190x190 tile centred on 0,0 */
export function tile(st, parent, kind, v, {size = 190, label = null} = {}) {
  const n = parent.append('g'), h = size / 2, red = C.crimson, ink = C.ink;
  rr(n, -h, -h, size, size, 22, C.card).attr('filter', st.url('lift'));
  const a = n.append('g').attr('transform', `translate(0 ${-10})`);
  if (kind === 'motion') {
    if (v === 0) { path(a, 'M-62 40 C -30 36, -20 -20, 0 -30 S 40 -50, 62 -62', {stroke: ink, sw: 8}); circ(a, 62, -62, 13, red); }
    else if (v === 1) { path(a, 'M-64 30 Q-10 -70 50 -20', {stroke: ink, sw: 8}); path(a, 'M30 -44 L56 -16 L20 -10 Z', {fill: red}); path(a, 'M-64 48 L-20 48', {stroke: red, sw: 6}); }
    else if (v === 2) { rr(a, -60, -52, 120, 104, 10, 'none', {stroke: ink, sw: 6}); rr(a, -34, -28, 68, 56, 8, 'none', {stroke: red, sw: 6}); circ(a, 0, 0, 10, red); }
    else { circ(a, -40, 34, 14, ink); circ(a, -4, -30, 14, ink).attr('opacity', .6); circ(a, 36, 34, 22, red); path(a, 'M-40 34 Q-22 -50 -4 -30 Q10 -50 36 34', {stroke: ink, sw: 4}); }
  } else if (kind === 'graphics') {
    if (v === 0) [[-52, 40, 24], [-18, 8, 56], [16, -22, 86], [50, -52, 116]].forEach(([x, y, hh], i) => rr(a, x - 14, 52 - hh, 28, hh, 5, i === 3 ? red : ink));
    else if (v === 1) { circ(a, 0, 0, 50, ink); path(a, 'M0 0 L0 -50 A50 50 0 0 1 48 -14 Z', {fill: red}); circ(a, 0, 0, 20, C.card); }
    else if (v === 2) { circ(a, -26, -14, 36, red); path(a, 'M6 52 L56 52 L31 4 Z', {fill: ink}); rr(a, -60, 24, 50, 28, 6, ink); }
    else { path(a, 'M0 -56 L56 -22 L0 12 L-56 -22 Z', {fill: ink}); path(a, 'M0 -30 L56 4 L0 38 L-56 4 Z', {fill: red, op: .9}); path(a, 'M0 -4 L56 30 L0 62 L-56 30 Z', {fill: C.fog}); }
  } else if (kind === 'voice') {
    if (v === 0) { rr(a, -20, -58, 40, 70, 20, ink); path(a, 'M-38 -4 Q-38 40 0 40 Q38 40 38 -4', {stroke: ink, sw: 7}); path(a, 'M0 40 L0 60', {stroke: ink, sw: 7}); circ(a, 0, -30, 8, red); }
    else if (v === 1) for (let k = 0; k < 9; k++) { const hh = 16 + hash(k, 3) * 78; rr(a, -66 + k * 15, -hh / 2, 10, hh, 5, k % 3 === 1 ? red : ink); }
    else if (v === 2) { path(a, 'M-40 -20 L-14 -20 L22 -50 L22 50 L-14 20 L-40 20 Z', {fill: ink}); [24, 42, 60].forEach((r, k) => path(a, `M${r * .55 + 20} ${-r * .8} A${r} ${r} 0 0 1 ${r * .55 + 20} ${r * .8}`, {stroke: k === 2 ? red : ink, sw: 6})); }
    else { [20, 42, 64].forEach((r, k) => circ(a, 0, 0, r, 'none', {stroke: k === 0 ? red : ink, sw: 6})); circ(a, 0, 0, 8, red); }
  } else {  // captions
    if (v === 0) { rr(a, -62, -34, 124, 22, 6, ink); rr(a, -62, -4, 70, 22, 6, red); rr(a, -62, 26, 100, 22, 6, C.fog); }
    else if (v === 1) { rr(a, -66, -40, 62, 36, 9, ink); rr(a, 2, -40, 66, 36, 9, red); rr(a, -66, 8, 44, 36, 9, C.fog); rr(a, -16, 8, 80, 36, 9, ink); }
    else if (v === 2) { rr(a, -60, -40, 120, 80, 16, 'none', {stroke: ink, sw: 8}); text(a, 0, 17, 'CC', {font: F.grot, size: 50, weight: 900, color: red, anchor: 'middle'}); }
    else { rr(a, -66, 8, 132, 44, 10, ink); text(a, 0, 42, 'early', {font: F.italic, size: 42, color: C.card, anchor: 'middle'}); rr(a, -66, -46, 90, 14, 7, C.fog); rr(a, -66, -24, 120, 14, 7, C.fog); }
  }
  if (label) text(n, 0, h - 14, label, {font: F.mono, size: 24, weight: 600, color: C.mute, anchor: 'middle'});
  return n;
}
export {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, POP, hash, lerp, TAU, NIGHT, card, stamp};
