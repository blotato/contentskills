import {C, F, text, rr, circ, path, pop, xf, NIGHT, span, clamp, ease, POP, hash, lerp, draw} from '../_sig.js';
import {wid, zoneG, drifters, confetti} from '../_b4.js';
import {tf, vis, fall, flip, inC, shake} from './_fx4.js';
// BEAT 01 "free edit" (0-3.44 s): "Claude can now edit all your videos for free. Here's exactly how I use it."
// concept 1: a pile of raw clip tiles AVALANCHES in, a scissor snips a film strip in two (halves tumble away)
// concept 2: the whole pile is sucked into the centre and a huge red rubber stamp FREE / $0 slams on the word "free"
// concept 3: an arrow flicks, the stamp card FLIPS into a "how I use it" card with three numbered steps
const fmt = v => String(Math.round(v));
export function build(ctx) {
  const {st, g, wt} = ctx, n = g.append('g'), Z = zoneG(st, n), tw = s => wt[wid(ctx, s)] - .03;
  const tEdit = tw('edit'), tFree = tw('free'), tHow = tw('how'), tUse = tw('use');
  const dr = drifters(Z, {n: 14, seed: 4});
  // ---- the pile of raw clip tiles
  const NT = 14, TL = Z.append('g');
  const tiles = Array.from({length: NT}, (_, i) => {
    const c = TL.append('g'), k = c.append('g').attr('transform', 'translate(-105 -75)');
    rr(k, 0, 0, 210, 150, 16, C.card).attr('filter', st.url('lift')); rr(k, 14, 14, 182, 90, 10, NIGHT.bg); circ(k, 105, 59, 24, C.crimson); path(k, 'M97 46 L124 59 L97 72 Z', {fill: '#fff'});
    text(k, 105, 134, 'clip 0' + (1 + (i % 9)), {font: F.mono, size: 24, weight: 500, color: C.ink, anchor: 'middle'});
    const col = i % 5, row = Math.floor(i / 5);
    return {c, t: -.08 + i * .055, x0: 110 + hash(i, 1) * 860, x1: 150 + col * 185 + (hash(i, 2) - .5) * 40, y1: 1395 - row * 78 - hash(i, 3) * 14, r0: (hash(i, 4) - .5) * 120, r1: (hash(i, 5) - .5) * 34, dir: hash(i, 6) < .5 ? -1 : 1};
  });
  // ---- film strip cut in two by scissors
  const CX = 540, CY = 800, ROT = -8, SR = ROT * Math.PI / 180;
  const stripHalf = (par, x0, k0) => { const h = par.append('g'); rr(h, x0, -72, 310, 144, 8, NIGHT.bg); for (let j = 0; j < 8; j++) { rr(h, x0 + 10 + j * 38, -64, 20, 14, 3, C.paper); rr(h, x0 + 10 + j * 38, 50, 20, 14, 3, C.paper); } [0, 1].forEach(q => { rr(h, x0 + 18 + q * 150, -36, 126, 72, 6, NIGHT.line); circ(h, x0 + 81 + q * 150, 0, 18, k0 === q ? C.crimson : '#55555E'); }); return h; };
  const SG = Z.append('g'), S1 = SG.append('g'), S2 = SG.append('g');
  stripHalf(S1, -310, 0); stripHalf(S2, 0, 1);
  const cutLine = path(Z, `M ${CX - 360 * Math.cos(SR)} ${CY - 360 * Math.sin(SR)} L ${CX + 360 * Math.cos(SR)} ${CY + 360 * Math.sin(SR)}`, {stroke: C.crimson, sw: 6});
  const SC = Z.append('g'), b1 = SC.append('g'), b2 = SC.append('g');
  path(b1, 'M0 0 L150 -9 L150 5 Z', {fill: C.ink}); circ(b1, -26, -22, 26, null, {stroke: C.crimson, sw: 9});
  path(b2, 'M0 0 L150 9 L150 -5 Z', {fill: C.ink}); circ(b2, -26, 22, 26, null, {stroke: C.crimson, sw: 9});
  // ---- the FREE stamp card (front) and the how-to card (back)
  const FS = Z.append('g'), FSin = FS.append('g'), HB = Z.append('g'), HBin = HB.append('g');
  rr(FSin, -400, -280, 800, 560, 36, C.card).attr('filter', st.url('lift'));
  const sb = FSin.append('g').attr('transform', 'translate(0 -128)'); rr(sb, -290, -92, 580, 184, 12, 'none', {stroke: C.crimson, sw: 8}); rr(sb, -276, -78, 552, 156, 6, 'none', {stroke: C.crimson, sw: 3});
  text(sb, 0, 60, 'FREE', {font: F.grot, size: 190, weight: 900, color: C.crimson, anchor: 'middle', track: .03});
  text(FSin, 0, 214, '$0', {font: F.italic, size: 290, color: C.ink, anchor: 'middle'});
  rr(HBin, -400, -280, 800, 560, 36, C.card).attr('filter', st.url('lift')); rr(HBin, -400, -280, 800, 84, 36, C.crimson); rr(HBin, -400, -240, 800, 44, 0, C.crimson);
  text(HBin, -360, -222, '// how I use it', {font: F.mono, size: 32, weight: 700, color: '#fff'});
  text(HBin, -190, 50, 'how', {font: F.italic, size: 270, color: C.crimson, anchor: 'middle'}); text(HBin, -190, 160, 'I use it', {font: F.grot, size: 72, weight: 800, color: C.ink, anchor: 'middle'});
  const rows = [0, 1, 2].map(i => { const r = HBin.append('g'); circ(r, 0, 0, 34, C.crimson); text(r, 0, 12, String(i + 1), {font: F.grot, size: 38, weight: 900, color: '#fff', anchor: 'middle'}); rr(r, 56, -12, 190 - i * 30, 24, 12, C.fog); return r; });
  // ---- arrow that flicks the card over
  const AR = Z.append('g'), arrowP = path(AR, 'M0 0 C-90 -40 -150 -130 -118 -250', {stroke: C.crimson, sw: 26}), head = path(AR, 'M-176 -214 L-118 -296 L-62 -210 Z', {fill: C.crimson, stroke: C.crimson, sw: 12});
  const rings = [0, 1].map(() => circ(Z, 540, 1010, 10, 'none', {stroke: C.crimson, sw: 9}));
  const conf = confetti(Z, {n: 26, seed: 7, spd: 760, life: 1.2});
  const conf2 = confetti(Z, {n: 16, seed: 13, spd: 600, life: 1.0});
  return {
    seek(T) {
      dr.seek(T);
      // tiles: avalanche, then sucked toward the centre
      const tSuck = tFree - .42;
      tiles.forEach(({c, t, x0, x1, y1, r0, r1, dir}) => {
        if (T < tSuck) { fall(c, T, t, {x0, y0: 470, x1, y1, rot0: r0, rot1: r1, len: .55, hop: 30}); return; }
        const v = inC(span(T, tSuck, .4)); tf(c, lerp(x1, 540, v), lerp(y1, 1010, v), 1 - .75 * v, 1 - .75 * v, r1 + dir * 420 * v); vis(c, v >= 1 ? 0 : 1);
      });
      // film strip + scissors
      const q = span(T, tEdit, .34), e = POP(q), tCut = tEdit + .5, u = Math.max(0, T - tCut), sx = lerp(-340, 340, ease(span(T, tEdit + .14, .34)));
      const idl = Math.sin(T * 5) * 6;
      if (T < tCut) { tf(SG, CX, CY + idl, .4 + .6 * e, .4 + .6 * e, ROT + (1 - e) * 24); vis(SG, clamp(q * 6)); tf(S1, 0, 0); tf(S2, 0, 0); }
      else { tf(SG, CX, CY, 1, 1, ROT); tf(S1, -330 * u, 1500 * u * u, 1, 1, -300 * u); tf(S2, 330 * u, 1700 * u * u, 1, 1, 340 * u); vis(SG, u > .95 ? 0 : 1); }
      draw(cutLine, ease(span(T, tEdit + .14, .34))).attr('stroke-dasharray', null).attr('opacity', T >= tEdit + .14 && T < tCut + .4 ? 1 : 0);
      const open = Math.abs(Math.sin(T * 38)) * 24 + 4, sIn = POP(span(T, tEdit - .02, .26)), sOut = T > tCut ? inC(span(T, tCut, .35)) : 0;
      tf(SC, CX + sx * Math.cos(SR) + 700 * sOut, CY + sx * Math.sin(SR) - 200 * sOut, .3 + .7 * sIn, .3 + .7 * sIn, ROT - 10 * sOut); vis(SC, T < tEdit - .02 || sOut >= 1 ? 0 : 1);
      b1.attr('transform', `rotate(${-open})`); b2.attr('transform', `rotate(${open})`);
      // FREE stamp slam
      const fq = span(T, tFree, .3), fk = 1 + 1.15 * (1 - POP(fq)), [sdx, sdy] = shake(T, tFree + .05, 16, .5);
      FSin.attr('transform', `translate(${sdx.toFixed(1)} ${sdy.toFixed(1)}) scale(${fk.toFixed(3)})`).attr('opacity', clamp(fq * 5));
      flip(FS, HB, T, tHow, {x: 540, y: 1010 + Math.sin(T * 2.3) * 8, s: 1, rot: -4 + Math.sin(T * 1.7) * 2, len: .36});
      rows.forEach((r, i) => pop(r, T, tUse - .1 + i * .12, {x: 80, y: -100 + i * 100, len: .3, from: .2}));
      // arrow
      const aq = span(T, tHow - .3, .24), ar = T < tHow + .3 ? POP(aq) : 1 - inC(span(T, tHow + .3, .25));
      xf(AR, 900 - (T > tHow ? 120 * ease(span(T, tHow, .2)) : 0), 1390, Math.max(0, ar), 0); draw(arrowP, ease(aq)); head.attr('opacity', aq > .6 ? 1 : 0);
      // bursts
      rings.forEach((r, i) => { const rq = span(T, tFree + i * .12, .5); r.attr('r', 60 + 520 * ease(rq)).attr('opacity', rq > 0 && rq < 1 ? .7 * (1 - rq) : 0); });
      conf.seek(T, tFree, 540, 1010); conf2.seek(T, tHow, 540, 1010);
    },
    metric(T) { return T >= tFree ? {label: 'cost', value: '$0', hot: true} : {label: 'clips edited', value: fmt(142 * ease(span(T, 0, tFree)))}; },
  };
}
