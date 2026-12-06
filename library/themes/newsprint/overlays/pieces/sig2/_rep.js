// Helpers for the "representative + camera" beats (step5, note, comment). Pure functions of T; seeded hash only.
import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, measure} from '../_b4.js';
export {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, measure};

const EZ = {io: smooth, o: x => 1 - Math.pow(1 - clamp(x), 3), oq: x => 1 - (1 - clamp(x)) ** 2, i: x => clamp(x) ** 3, l: x => clamp(x)};
/** one camera channel from keys [[t, value, ease?]...]: between key k and k+1 it eases with key k+1's ease ('io' default, 'o' out, 'i' in, 'l' linear). Holds before the first and after the last key. */
export function chan(keys) {
  return T => {
    if (T <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) if (T < keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1, e = 'io'] = keys[i]; return v0 + (v1 - v0) * EZ[e]((T - t0) / (t1 - t0)); }
    return keys[keys.length - 1][1];
  };
}
/** decaying kick: amp * e^(-k dt) * cos(w dt) after t0 (0 before) */
export const kick = (T, t0, amp, k = 8, w = 14) => { const d = T - t0; return d < 0 ? 0 : amp * Math.exp(-k * d) * Math.cos(w * d); };
/** pop in with elastic overshoot: scale/offset/tilt spring from t0 (hidden before), returns raw q */
export function popIn(n, T, t0, {x = 0, y = 0, s = 1, rot = 0, from = .25, len = .34, dx = 0, dy = 0, spin = 0, idle = null, seed = 0, px = 0, py = 0} = {}) {
  const q = span(T, t0, len), e = POP(q);
  if (q <= 0) { n.style('display', 'none'); return q; }
  n.style('display', null);
  let X = x + (1 - e) * dx, Y = y + (1 - e) * dy, R = rot + (1 - e) * spin;
  if (idle) { const ph = T * TAU * (idle.f ?? .5) + seed * 6.1; X += (idle.ax ?? 0) * Math.sin(ph); Y += (idle.ay ?? 0) * Math.sin(ph * 1.27 + 1.3); R += (idle.ar ?? 0) * Math.sin(ph * .83 + 2.1); }
  n.attr('transform', `translate(${(X + px).toFixed(1)} ${(Y + py).toFixed(1)}) rotate(${R.toFixed(2)}) scale(${Math.max(0, s * (from + (1 - from) * e)).toFixed(4)}) translate(${-px} ${-py})`).attr('opacity', clamp(q * 6).toFixed(3));
  return q;
}
/** hairline graph-paper ground that pans with the world (gives the camera moves something to read against) */
export function grid(g, x0, x1, y0, y1, gap = 90, op = .1) {
  const n = g.append('g');
  let d = ''; for (let x = x0; x <= x1; x += gap) d += `M${x} ${y0} V${y1}`; for (let y = y0; y <= y1; y += gap) d += `M${x0} ${y} H${x1}`;
  path(n, d, {stroke: C.rule, sw: 2, op}); return n;
}
/** a mouse pointer arrow, tip at (0,0) */
export function pointer(parent, scale = 1.6) {
  const n = parent.append('g'), a = n.append('g').attr('transform', `scale(${scale})`);
  path(a, 'M0 0 L0 38 L10 29 L17 45 L25 41 L18 26 L31 26 Z', {fill: C.card, stroke: C.ink, sw: 4}); return n;
}
/** typed text: sets a text node to the first n letters (n from T, t0, chars/s) and returns n */
export function typed(node, str, T, t0, cps = 22) { const n = clamp(Math.floor((T - t0) * cps), 0, str.length); node.text(str.slice(0, n)); return n; }
/** deterministic wobble value in -1..1 */
export const wob = (T, f, ph = 0) => Math.sin(T * TAU * f + ph);
/** diagonal hatch overlay (crimson/ink) inside a rect: returns the group (draw with a clipPath id from st.uid) */
export function hatch(st, parent, x, y, w, h, color = C.crimson, gap = 18, op = .55) {
  const id = st.uid('ht'), n = parent.append('g'); st.defs.append('clipPath').attr('id', id).append('rect').attr('x', x).attr('y', y).attr('width', w).attr('height', h).attr('rx', 8);
  const g2 = n.append('g').attr('clip-path', `url(#${id})`); let d = ''; for (let k = -h; k < w; k += gap) d += `M${x + k} ${y + h} L${x + k + h} ${y}`; path(g2, d, {stroke: color, sw: 5, op}); return n;
}
