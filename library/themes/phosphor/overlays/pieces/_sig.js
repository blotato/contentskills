// Shared helpers for the signal-night trial scenes (local only). HUD / terminal look: outline line-art, mono readouts, flicker-in reveals, no springs, no soft shadows.
import {C, F, text, label, span, clamp, ease, glide, smooth, POP, RISE, hash, measure, wrap} from '../../kit.js';
export {C, F, text, label, span, clamp, ease, glide, smooth, POP, RISE, hash, measure, wrap};
export const lerp = (a, b, q) => a + (b - a) * q;
export const TAU = Math.PI * 2;
export const ZONE = {x: 60, y: 560, w: 960, h: 920};
export const xf = (n, x, y, s = 1, rot = 0) => n.attr('transform', `translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${(+rot).toFixed(2)}) scale(${Math.max(0, +s).toFixed(4)})`);
export const rr = (parent, x, y, w, h, r, fill, o = {}) => { const n = (parent.root ?? parent).append('rect').attr('x', x).attr('y', y).attr('width', w).attr('height', h).attr('rx', r).attr('fill', fill ?? 'none'); if (o.stroke) n.attr('stroke', o.stroke).attr('stroke-width', o.sw ?? 2); if (o.op != null) n.attr('opacity', o.op); return n; };
export const path = (parent, d, o = {}) => (parent.root ?? parent).append('path').attr('d', d).attr('fill', o.fill ?? 'none').attr('stroke', o.stroke ?? 'none').attr('stroke-width', o.sw ?? 2).attr('stroke-linecap', 'round').attr('stroke-linejoin', 'round').attr('opacity', o.op ?? 1);
export const circ = (parent, x, y, r, fill, o = {}) => { const n = (parent.root ?? parent).append('circle').attr('cx', x).attr('cy', y).attr('r', r).attr('fill', fill ?? 'none'); if (o.stroke) n.attr('stroke', o.stroke).attr('stroke-width', o.sw ?? 2); if (o.op != null) n.attr('opacity', o.op); return n; };
/** draw a stroked path progressively (0..1): the main reveal of this look */
export function draw(n, q) { const L = n.node().getTotalLength?.() ?? 1000; n.attr('stroke-dasharray', L).attr('stroke-dashoffset', (L * (1 - clamp(q))).toFixed(1)); return n; }
/** flicker-in: a node snaps on in a short stutter (dim, on, dim, on) with a tiny horizontal jitter, no scale spring. Returns raw progress q. */
export function pop(n, T, t0, {x = 0, y = 0, s = 1, rot = 0, len = .22, dy = 0} = {}) {
  const q = span(T, t0, len), step = Math.floor(q * 6), op = q <= 0 ? 0 : [.25, 1, .3, 1, .8, 1][Math.min(5, step)], jit = q > 0 && q < .6 ? (hash(step, 3) - .5) * 10 : 0;
  xf(n, x + jit, y + (1 - ease(q)) * dy, s, rot).attr('opacity', op); return q;
}
/** a bracketed tag in the accent (replaces the rubber stamp): [ TEXT ] with corner brackets */
export function stamp(parent, str, {size = 60, color = C.crimson, w = null} = {}) {
  const n = (parent.root ?? parent).append('g'), tw = w ?? measure(str, size, {font: F.mono, weight: 700, track: .04}) + 70, h = size * 1.5, b = Math.min(26, h * .4);
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) path(n, `M${sx * tw / 2} ${sy * (h / 2 - b)}V${sy * h / 2}H${sx * (tw / 2 - b)}`, {stroke: color, sw: 5});
  text(n, 0, size * .34, str, {font: F.mono, weight: 700, size, anchor: 'middle', color, track: .04});
  return n;
}
export function stampSet(n, T, t0, x, y, rot = 0, size = 1) { return pop(n, T, t0, {x, y, s: size, len: .3}); }
/** a dark panel with a hairline outline and accent corner ticks (replaces the white card) */
export function card(st, parent, x, y, w, h, {r = 4, fill = C.card, stroke = C.rule} = {}) {
  const n = (parent.root ?? parent).append('g').attr('transform', `translate(${x} ${y})`);
  rr(n, 0, 0, w, h, r, fill, {stroke, sw: 2});
  path(n, `M0 22V0H22M${w - 22} 0H${w}V22M${w} ${h - 22}V${h}H${w - 22}M22 ${h}H0V${h - 22}`, {stroke: C.crimson, sw: 3});
  return n;
}
export const NIGHT = {bg: C.card, bg2: C.night2, line: C.rule, ink: C.ink, dim: C.umber, blue: C.crimson};
