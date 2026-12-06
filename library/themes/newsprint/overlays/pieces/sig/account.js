import {C, F, text, rr, circ, path, pop, stamp, stampSet, xf, NIGHT, span, clamp, ease, glide, smooth, hash, draw, TAU, POP} from '../_sig.js';
// BEAT 01 "the account" (0-3.9 s), v4 re-author: "I grew this account to almost 40,000 followers in the past 35 days"
// concept 1: follow notifications AVALANCHE down onto a heap that overflows (red counter ticks on top)
// concept 2: a white 40,000 card slams over the heap (red scribble circle), the heap keeps falling around it
// concept 3: the card FLIPS into a 35-cell calendar, day sheets are torn off and tumble onto the heap, 35 DAYS stamp, then a black box sweeps in (hand-off)
const idx = (c, s, from = c.w0) => { for (let i = from; i < c.w1; i++) if (c.words[i].toLowerCase().startsWith(s)) return i; return c.w0; };
const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
const drop = (n, T, t0, {x, y, rot = 0, s = 1, from = -520, len = .6, spin = 0}) => { const q = span(T, t0, len), e = bounce(q); xf(n, x, y + (1 - e) * from, s, rot + (1 - e) * spin).attr('opacity', q > 0 ? 1 : 0); return q; };
const slide = (n, T, t0, {x, y, dx = -760, dy = 0, rot = 0, s = 1, len = .34, tilt = -9}) => { const q = span(T, t0, len), e = POP(q); xf(n, x + (1 - e) * dx, y + (1 - e) * dy, s * (.7 + .3 * e), rot + (1 - e) * tilt).attr('opacity', clamp(q * 8)); return q; };
const NM = (() => { const L = 'abcdefghijklmnoprstuvwyz'; return Array.from({length: 46}, (_, i) => { const p = k => L[Math.floor(hash(i, k) * L.length)]; return `${p(1)}${p(2)}•••${p(3)}`; }); })();
const fmt = v => Math.round(v).toLocaleString('en-US');
const fol = T => T < 1.6 ? 1200 + 38326 * ease(span(T, -.1, 1.6)) : 39526 + Math.floor((T - 1.6) * 9);
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g'), tw = s => wt[idx(ctx, s)] - .03, tm = s => wt[idx(ctx, s)];
  const t40 = tw('40,000'), tFol = tw('followers'), t35 = tm('35') - .03, tDays = tm('days');
  const ACID = st.uid('acc4');
  n.append('defs').append('clipPath').attr('id', ACID).append('rect').attr('x', 60).attr('y', 560).attr('width', 960).attr('height', 920);
  // ---- heap of notification pills
  const NP = 40, lvl = [0, 0, 0, 0, 0], PL = n.append('g');
  const pills = Array.from({length: NP}, (_, i) => {
    const col = (i * 2 + Math.floor(hash(i, 3) * 3)) % 5, L = lvl[col]++, c = PL.append('g'), k = c.append('g').attr('transform', 'translate(-140 -38)');
    rr(k, 0, 0, 280, 76, 24, NIGHT.bg, {stroke: '#3A3A42', sw: 3}).attr('filter', st.url('lift')); circ(k, 42, 38, 24, '#34343C');
    text(k, 42, 47, NM[i][0].toUpperCase(), {font: F.grot, size: 24, weight: 800, color: NIGHT.ink, anchor: 'middle'}); text(k, 84, 34, NM[i], {font: F.grot, size: 26, weight: 700, color: NIGHT.ink}); text(k, 84, 62, 'followed you', {font: F.mono, size: 24, color: NIGHT.dim});
    if (i % 4 === 0) circ(k, 262, 14, 9, C.crimson);
    return {c, x: 150 + col * 190 + (hash(i, 4) - .5) * 34, y: 1410 - L * 56 - hash(i, 5) * 10, rot: (hash(i, 6) - .5) * 26, t: -.12 + i * .03, L, spin: (hash(i, 7) - .5) * 220};
  });
  // ---- counter
  const CT = n.append('g'); text(CT, 0, 640, 'NEW FOLLOWERS', {font: F.mono, size: 28, weight: 500, color: C.mute, anchor: 'middle', track: .1});
  const num = text(CT, 0, 786, '1,200', {font: F.grot, size: 150, weight: 900, color: C.crimson, anchor: 'middle'});
  // ---- the card (front: 40,000; back: calendar)
  const K = n.append('g'), A = K.append('g'), B = K.append('g'), CW = 760, CH = 420;
  rr(A, -CW / 2, -CH / 2, CW, CH, 40, '#fff').attr('filter', st.url('lift')); text(A, 0, 38, '40,000', {font: F.grot, size: 196, weight: 900, color: C.crimson, anchor: 'middle'}); text(A, 0, 150, 'followers', {font: F.italic, size: 78, color: C.ink, anchor: 'middle'});
  const ring = path(A, 'M-352 -34C-374 -158 362 -172 354 -48C346 62 -332 74 -352 -34Z', {stroke: C.ink, sw: 8}), ring2 = path(A, 'M-340 -40C-354 -146 352 -158 342 -50C334 48 -320 60 -340 -40Z', {stroke: C.crimson, sw: 8});
  rr(B, -CW / 2, -CH / 2, CW, CH, 40, '#fff').attr('filter', st.url('lift')); rr(B, -CW / 2, -CH / 2, CW, 80, 40, C.crimson); rr(B, -CW / 2, -CH / 2 + 40, CW, 40, 0, C.crimson);
  text(B, -CW / 2 + 40, -CH / 2 + 56, '// days', {font: F.mono, size: 32, weight: 700, color: '#fff'}); [-250, 250].forEach(x => rr(B, x - 12, -CH / 2 - 26, 24, 66, 12, C.ink));
  text(B, -228, 78, '35', {font: F.italic, size: 250, color: C.crimson, anchor: 'middle'}); text(B, -228, 160, 'days', {font: F.grot, size: 64, weight: 800, color: C.ink, anchor: 'middle'});
  const cells = Array.from({length: 35}, (_, i) => { const x = -20 + (i % 7) * 56, y = -112 + Math.floor(i / 7) * 56; rr(B, x, y, 50, 50, 8, C.stone); const c = B.append('g'); rr(c, -25, -25, 50, 50, 8, C.crimson); text(c, 0, 9, String(i + 1), {font: F.grot, size: 24, weight: 800, color: '#fff', anchor: 'middle'}); return {c, x: x + 25, y: y + 25, i}; });
  // ---- torn-off day sheets that tumble onto the heap
  const SH = n.append('g'), sheets = Array.from({length: 8}, (_, j) => { const c = SH.append('g'); rr(c, -55, -70, 110, 140, 12, '#fff', {stroke: C.ink, sw: 3}).attr('filter', st.url('lift')); rr(c, -55, -70, 110, 40, 12, C.crimson); rr(c, -55, -50, 110, 20, 0, C.crimson); text(c, 0, 44, String(1 + Math.floor(hash(j, 9) * 34)), {font: F.grot, size: 56, weight: 900, anchor: 'middle'}); return {c, x1: 130 + j * 118 + (hash(j, 2) - .5) * 40, y1: 1400 - hash(j, 3) * 40, rot: (hash(j, 4) - .5) * 70, t: t35 + .06 + j * .07, H: 160 + hash(j, 5) * 120}; });
  const stp = stamp(n, '35 DAYS', {size: 110}); rr(stp, -250, -82, 500, 164, 12, '#fff', {op: .9}).lower(); const flash = circ(n, 600, 1010, 10, 'none', {stroke: C.crimson, sw: 7});
  return {
    seek(T) {
      pills.forEach(({c, x, y, rot, t, spin, L}) => { drop(c, T, t, {x, y, rot, from: -(y - 610), spin, len: .5}); if (L >= 2 && T > t40 + .05) { const q = span(T, t40 + .05 + L * .02, .5); xf(c, x + (hash(L, 3) - .5) * 160 * q, y + 520 * q * q, 1, rot + 200 * q * (hash(L, 1) - .5)).attr('opacity', 1 - clamp(q * 1.3)); } });
      pop(CT, T, -.05, {x: 540, y: 0, len: .36, from: .6, dy: 30, rot: 0, spin: 0});
      num.text(fmt(fol(T)));
      const bob = Math.sin(T * 2.1) * 10, fq = span(T, t35, .42), sk = Math.sin(T * 70) * 16 * (1 - span(T, tDays, .45));
      if (T < t35) pop(K, T, t40, {x: 540, y: 1000 + bob, rot: -4, from: .4, len: .34, dy: 60, spin: -14});
      else { const sx = fq < .5 ? 1 - ease(fq * 2) : POP((fq - .5) * 2); K.attr('transform', `translate(${(540 + (T >= tDays ? sk : 0)).toFixed(1)} ${(1000 + bob).toFixed(1)}) rotate(3) scale(${Math.max(.001, sx).toFixed(3)} 1)`).attr('opacity', 1); }
      A.attr('opacity', fq < .5 ? 1 : 0); B.attr('opacity', fq < .5 ? 0 : 1);
      draw(ring, glide(span(T, tFol, .4))).attr('opacity', T >= tFol ? 1 : 0); draw(ring2, glide(span(T, tFol + .18, .4))).attr('opacity', T >= tFol + .18 ? 1 : 0);
      cells.forEach(({c, x, y, i}) => { const q = span(T, t35 + .22 + i * .012, .22); xf(c, x, y, .0001 + POP(q) * 1, (1 - POP(q)) * 30).attr('opacity', q > 0 ? 1 : 0); });
      sheets.forEach(({c, x1, y1, rot, t, H}) => { const q = span(T, t, .85), e = POP(span(T, t, .25)), px = 540 + (x1 - 540) * ease(q * 1.1), py = 1000 + (y1 - 1000) * q * q - H * 4 * q * (1 - q) * (q < 1 ? 1 : 0); xf(c, px, py, (.3 + .7 * e), rot * q + (1 - q) * 500).attr('opacity', q > 0 ? 1 : 0); });
      stampSet(stp, T, tDays, 560, 1060, -6); const sq = span(T, tDays, .5); flash.attr('r', 40 + sq * 380).attr('opacity', sq > 0 && sq < 1 ? .6 * (1 - sq) : 0);
    },
    metric(T) { return {label: 'followers', value: fmt(fol(Math.max(0, T)))}; },
  };
}
