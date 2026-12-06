// v4 beat helpers (scores, line, result, cta). Pure: every function is a function of T only (seeded hash, no random, no timers).
import {C, F, POP, text, rr, circ, path, span, clamp, ease, smooth, hash, lerp, TAU, xf, NIGHT, measure, draw, stamp, stampSet} from './_sig.js';
export {C, F, POP, text, rr, circ, path, span, clamp, ease, smooth, hash, lerp, TAU, xf, NIGHT, measure, draw, stamp, stampSet};

export const easeIn = x => Math.pow(clamp(x), 3);
/** index of the nth word whose text (punctuation stripped, lower case) equals `str`, searched inside the beat's own word range */
export function wid(ctx, str, nth = 0) {
  const norm = s => String(s).toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9]+$/g, '');
  let k = 0;
  for (let i = ctx.w0; i < ctx.w1; i++) if (norm(ctx.words[i]) === norm(str) && k++ === nth) return i;
  throw new Error(`word "${str}" not found in beat ${ctx.beat?.id}`);
}
/** a group clipped to the picture zone (vertically; sideways it may spill so things can whip in and out) */
export function zoneG(st, g) {
  const id = st.uid('zone'); st.defs.append('clipPath').attr('id', id).append('rect').attr('x', 0).attr('y', 556).attr('width', 1080).attr('height', 928);
  return g.append('g').attr('clip-path', `url(#${id})`);
}
export const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) { x -= 1.5 / d; return n * x * x + .75; } if (x < 2.5 / d) { x -= 2.25 / d; return n * x * x + .9375; } x -= 2.625 / d; return n * x * x + .984375; };
/**
 * place a group: springs in at t0 (mode 'pop': overshoot from `from` scale and from an offset fx/fy; mode 'fall': drops from fy with bounces + a tumble),
 * idles (visible drift/tilt) and optionally leaves (out: pushed/whipped away, accelerating). Returns {q, u, on}.
 */
export function place(n, T, o) {
  const {x = 0, y = 0, s = 1, rot = 0, t0, len = .3, from = .2, fx = 0, fy = 0, spin = 0, mode = 'pop', idle = null, out = null, seed = 0} = o;
  const q = span(T, t0, len), u = out ? easeIn(span(T, out.t, out.len ?? .3)) : 0;
  if (q <= 0 || u >= 1) { n.style('display', 'none'); return {q, u, on: false}; }
  n.style('display', null);
  let px, py, ps, pr;
  if (mode === 'fall') { const bq = bounce(q), eq = ease(q); px = x + (1 - eq) * fx; py = y + (1 - bq) * fy; ps = s; pr = rot + (1 - eq) * spin; }
  else { const e = POP(q); px = x + (1 - e) * fx; py = y + (1 - e) * fy; ps = s * (from + (1 - from) * e); pr = rot + (1 - e) * spin; }
  if (idle) { const ph = T * TAU * (idle.f ?? .5) + seed * 6.1; px += (idle.ax ?? 0) * Math.sin(ph); py += (idle.ay ?? 0) * Math.sin(ph * 1.27 + 1.3); pr += (idle.ar ?? 0) * Math.sin(ph * .83 + 2.1); }
  if (out) { px += u * (out.dx ?? 0); py += u * (out.dy ?? 0); pr += u * (out.rot ?? 0); ps *= 1 - u * (out.shrink ?? 0); }
  xf(n, px, py, ps, pr).attr('opacity', clamp(q * 6).toFixed(3));
  return {q, u, on: true};
}
/** a counter eased between two values */
export const tick = (T, t0, t1, v0, v1) => v0 + (v1 - v0) * ease((T - t0) / (t1 - t0));
/** small ink/red ticks that drift and spin all the time (so no frame is ever still) */
export function drifters(g, {n = 16, seed = 1, y0 = 580, y1 = 1460, x0 = 70, x1 = 1010, colors = [C.ink, C.crimson]} = {}) {
  const items = Array.from({length: n}, (_, i) => {
    const k = hash(i, seed), node = g.append('g'), col = i % 3 === 0 ? colors[1] : colors[0], sz = 9 + hash(i, seed + 3) * 9;
    if (i % 3 === 0) path(node, `M ${-sz} 0 H ${sz} M 0 ${-sz} V ${sz}`, {stroke: col, sw: 5}); else if (i % 3 === 1) circ(node, 0, 0, sz * .55, null, {stroke: col, sw: 4}); else rr(node, -sz * .5, -sz * .5, sz, sz, 2, col);
    return {node, x: lerp(x0, x1, hash(i, seed + 1)), y: hash(i, seed + 2) * (y1 - y0), vy: 18 + k * 34, sw: 10 + k * 16, rv: (k < .5 ? -1 : 1) * (30 + k * 90), ph: k * 6.28};
  });
  return {seek(T, alpha = 1) { items.forEach(it => { const H = y1 - y0, y = y0 + (((it.y - it.vy * T) % H) + H) % H; xf(it.node, it.x + Math.sin(T * 1.4 + it.ph) * it.sw, y, 1, T * it.rv).attr('opacity', (.85 * alpha).toFixed(3)); }); }};
}
/** rotating sunburst wedges behind a card */
export function rays(g, {n = 14, r = 760, color = C.fog, op = .55} = {}) {
  const node = g.append('g'), a = TAU / n;
  for (let i = 0; i < n; i++) path(node, `M 0 0 L ${Math.cos(i * a) * r} ${Math.sin(i * a) * r} L ${Math.cos(i * a + a * .5) * r} ${Math.sin(i * a + a * .5) * r} Z`, {fill: color, op});
  return {node, seek(T, t0, x, y, rpm = 9, len = .3) { const q = span(T, t0, len); if (q <= 0) { node.style('display', 'none'); return; } node.style('display', null); xf(node, x, y, .3 + .7 * POP(q), T * rpm).attr('opacity', clamp(q * 3).toFixed(3)); }};
}
/** ballistic confetti burst */
export function confetti(g, {n = 22, seed = 3, colors = [C.crimson, C.ink], spd = 640, grav = 1500, life = 1.25} = {}) {
  const items = Array.from({length: n}, (_, i) => {
    const an = hash(i, seed) * TAU, k = .45 + hash(i, seed + 1) * .65, w = 10 + hash(i, seed + 2) * 14, node = g.append('g');
    rr(node, -w / 2, -w / 4, w, w / 2, 2, colors[i % colors.length]);
    return {node, vx: Math.cos(an) * spd * k, vy: Math.sin(an) * spd * k - 250, rv: (hash(i, seed + 4) - .5) * 900};
  });
  return {seek(T, t0, x, y) { items.forEach(it => { const u = T - t0; if (u < 0 || u > life) { it.node.style('display', 'none'); return; } it.node.style('display', null); xf(it.node, x + it.vx * u, y + it.vy * u + grav * u * u / 2, 1, u * it.rv).attr('opacity', (1 - smooth((u - life * .65) / (life * .35))).toFixed(3)); }); }};
}
/** a hand-drawn loose circle around (0,0) of radius rx,ry */
export const scribbleD = (rx, ry, seed = 1) => {
  const pts = Array.from({length: 15}, (_, i) => { const a = i / 14 * TAU * 1.12 - .5, k = 1 + (hash(i, seed) - .5) * .12 + i * .004; return [Math.cos(a) * rx * k, Math.sin(a) * ry * k]; });
  return 'M ' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L ');
};
