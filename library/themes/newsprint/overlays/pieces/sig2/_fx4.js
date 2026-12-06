// Motion helpers for the v4 beat scenes (files, motion, captions, audio). Pure functions of T; seeded hash only.
import {span, clamp, POP, hash, lerp, TAU, draw} from '../_sig.js';
export const tf = (n, x, y, sx = 1, sy = sx, rot = 0) => n.attr('transform', `translate(${(+x).toFixed(1)} ${(+y).toFixed(1)}) rotate(${(+rot).toFixed(2)}) scale(${Math.max(0, +sx).toFixed(4)} ${(+sy).toFixed(4)})`);
export const vis = (n, o) => n.attr('opacity', (+o).toFixed(3));
export const inQ = u => { u = clamp(u); return u * u; };
export const inC = u => { u = clamp(u); return u * u * u; };
export const outQ = u => 1 - Math.pow(1 - clamp(u), 2);
/** visible idle life: >= 8 px drift and >= 2 deg rotation */
export const idle = (T, ph = 0, amp = 9, rot = 2.6, f = 1.7) => ({dx: Math.sin(T * f + ph) * amp * .55, dy: Math.cos(T * f * 1.13 + ph) * amp, r: Math.sin(T * f * .9 + ph * 1.7) * rot});
/** decaying shake: returns [dx, dy] */
export const shake = (T, t0, amp = 14, dur = .5, f = 41) => { const u = (T - t0) / dur; if (u < 0 || u > 1) return [0, 0]; const d = (1 - u) * (1 - u) * amp; return [Math.sin(T * f) * d, Math.cos(T * f * 1.31) * d * .8]; };
export const tick = (T, t0, t1, to) => Math.round(to * clamp((T - t0) / Math.max(.05, t1 - t0)));
/**
 * pop/whip a group in from t0 with elastic overshoot (<= len s to land), then idle forever.
 * o: x,y final; fx,fy start offset from final (slide/drop); s; from (start scale); rot; frot (start tilt); len; ph, amp, irot (idle);
 *    out: {t, dx, dy, rot, len, keep} leave by whip/fall after t (hidden at the end unless keep).
 */
export function put(n, T, t0, o) {
  const {x, y, fx = 0, fy = 0, s = 1, from = .25, rot = 0, frot = 0, len = .3, ph = 0, amp = 9, irot = 2.6, out = null, op = 1, f = 1.7} = o;
  const q = span(T, t0, len), e = POP(q), k = clamp(q * 2), id = idle(T, ph, amp, irot, f);
  let X = x + (1 - e) * fx + id.dx * k, Y = y + (1 - e) * fy + id.dy * k, R = rot + (1 - e) * frot + id.r * k, S = s * (from + (1 - from) * e), A = clamp(q * 6) * op;
  if (out) { const u = clamp((T - out.t) / (out.len ?? .28)), v = u * u * u; X += v * (out.dx ?? 0); Y += v * (out.dy ?? 0); R += v * (out.rot ?? 0); if (u >= 1 && !out.keep) A = 0; }
  tf(n, X, Y, S, S, R); vis(n, A); return q;
}
/** drop with gravity, one bounce, tumble to rest; x eases out sideways. Hidden before t0. */
export function fall(n, T, t0, {x0, y0, x1, y1, rot0 = 0, rot1 = 0, len = .6, hop = 34, s = 1, ph = 0, wob = 2.4}) {
  if (T < t0) { vis(n, 0); return 0; }
  const u = clamp((T - t0) / len), x = lerp(x0, x1, outQ(u / .75));
  let y; if (u < .72) { const f = u / .72; y = lerp(y0, y1, f * f); } else { const b = (u - .72) / .28; y = y1 - hop * 4 * b * (1 - b); }
  const e = POP(clamp(u * 1.5)), sc = s * (.4 + .6 * e), r = lerp(rot0, rot1, clamp(u / .8)) + (u >= 1 ? Math.sin(T * 2.1 + ph) * wob : 0);
  tf(n, x, y, sc, sc, r); vis(n, clamp(u * 12)); return u;
}
/** flip a card about its vertical axis from t0: front is shown first then back (both groups drawn around 0,0). */
export function flip(front, back, T, t0, {x, y, s = 1, rot = 0, len = .36}) {
  const q = span(T, t0, len), th = Math.PI * POP(q), c = Math.cos(th);
  tf(front, x, y, s * Math.max(.001, c), s, rot); vis(front, th < Math.PI / 2 ? 1 : 0);
  tf(back, x, y, s * Math.max(.001, -c), s, rot); vis(back, th >= Math.PI / 2 ? 1 : 0); return q;
}
/** confetti piece position at time t since burst */
export function burstPos(i, t, x0, y0, {vx = 700, vyUp = 800, g = 1900, floor = 1460, seed = 11} = {}) {
  const hx = hash(i, seed) - .5, hy = hash(i, seed + 1);
  const x = x0 + hx * vx * t / (1 + t * 1.4), y = Math.min(floor - hash(i, seed + 3) * 22, y0 - hy * vyUp * t + .5 * g * t * t);
  return {x, y, r: (hash(i, seed + 2) - .5) * 900 * Math.min(t, 1.2)};
}
export {TAU};

/** draw-on a stroked path; fully hidden at 0 (round caps would leave a dot) */
export const drawOn = (n, q) => { draw(n, q); return n.attr('opacity', q <= .001 ? 0 : 1); };
