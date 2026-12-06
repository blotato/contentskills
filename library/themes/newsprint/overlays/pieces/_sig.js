// Shared helpers for the newsprint trial scenes (local only). Beat modules import from here and from ../../kit.js.
import {C, F, text, label, span, clamp, ease, glide, smooth, POP, RISE, hash, measure, wrap} from '../../kit.js';
export {C, F, text, label, span, clamp, ease, glide, smooth, POP, RISE, hash, measure, wrap};
export const lerp = (a, b, q) => a + (b - a) * q;
export const TAU = Math.PI * 2;
/** the working area for a beat's picture: under the headline, above the app's bottom bar */
export const ZONE = {x: 60, y: 560, w: 960, h: 920};
export const xf = (n, x, y, s = 1, rot = 0) => n.attr('transform', `translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${(+rot).toFixed(2)}) scale(${Math.max(0, +s).toFixed(4)})`);
export const rr = (parent, x, y, w, h, r, fill, o = {}) => {
  const n = (parent.root ?? parent).append('rect').attr('x', x).attr('y', y).attr('width', w).attr('height', h).attr('rx', r).attr('fill', fill ?? 'none');
  if (o.stroke) n.attr('stroke', o.stroke).attr('stroke-width', o.sw ?? 2);
  if (o.op != null) n.attr('opacity', o.op);
  return n;
};
export const path = (parent, d, o = {}) => (parent.root ?? parent).append('path').attr('d', d).attr('fill', o.fill ?? 'none').attr('stroke', o.stroke ?? 'none').attr('stroke-width', o.sw ?? 4).attr('stroke-linecap', 'round').attr('stroke-linejoin', 'round').attr('opacity', o.op ?? 1);
export const circ = (parent, x, y, r, fill, o = {}) => { const n = (parent.root ?? parent).append('circle').attr('cx', x).attr('cy', y).attr('r', r).attr('fill', fill ?? 'none'); if (o.stroke) n.attr('stroke', o.stroke).attr('stroke-width', o.sw ?? 2); if (o.op != null) n.attr('opacity', o.op); return n; };
/** draw a stroked path progressively (0..1) */
export function draw(n, q) { const L = n.node().getTotalLength?.() ?? 1000; n.attr('stroke-dasharray', L).attr('stroke-dashoffset', (L * (1 - clamp(q))).toFixed(1)); return n; }
/** pop a group in with a spring from `t0`: scale from `from` to 1 with overshoot, plus opacity. Returns q (0..1 raw progress) */
export function pop(n, T, t0, {x = 0, y = 0, s = 1, rot = 0, from = .22, len = .4, dy = 0, spin = null} = {}) {
  const q = span(T, t0, len), e = POP(q), sp = spin ?? (hash(Math.round(t0 * 100), 7) - .5) * 26;   // elastic scale + a tilt that wobbles out
  xf(n, x, y + (1 - e) * dy, s * (from + (1 - from) * e), rot + (1 - e) * sp).attr('opacity', clamp(q * 5).toFixed(3));
  return q;
}
/** a red rubber stamp: slams in (big and transparent to size), slight rotation, double border. Returns a node group; call stampSet(n, T, t0, x, y, rot). */
export function stamp(parent, str, {size = 84, color = C.crimson, w = null} = {}) {
  const n = (parent.root ?? parent).append('g'), tw = w ?? measure(str, size, {font: F.grot, weight: 900, track: .02}) + 56, h = size * 1.5;
  rr(n, -tw / 2, -h / 2, tw, h, 10, 'none', {stroke: color, sw: 6});
  rr(n, -tw / 2 + 11, -h / 2 + 11, tw - 22, h - 22, 5, 'none', {stroke: color, sw: 2.5});
  text(n, 0, size * .34, str, {font: F.grot, weight: 900, size, anchor: 'middle', color, track: .02});
  return n;
}
export function stampSet(n, T, t0, x, y, rot = -6, size = 1) {
  const q = span(T, t0, .22), k = 1 + (1 - ease(q)) * 1.1;
  xf(n, x, y, size * k, rot).attr('opacity', (clamp(q * 4) * .96).toFixed(3));
  return q;
}
/** a white card with a soft shadow; returns the group (children at 0,0 = top-left). */
export function card(st, parent, x, y, w, h, {r = 30, fill = C.card, shadow = true, stroke = null} = {}) {
  const n = (parent.root ?? parent).append('g').attr('transform', `translate(${x} ${y})`);
  const b = rr(n, 0, 0, w, h, r, fill, stroke ? {stroke, sw: 2} : {}); if (shadow) b.attr('filter', st.url('lift'));
  return n;
}
/** the dark phone/app surface used across the video */
export const NIGHT = {bg: C.night, bg2: C.night2, line: '#2A2A31', ink: '#F4F2EE', dim: '#8B8A92', blue: '#2E8BFF'};
