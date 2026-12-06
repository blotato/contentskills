import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, smooth, hash, measure, POP, lerp, TAU, stamp, stampSet} from '../_sig.js';
import {wid, zoneG, drifters, confetti} from '../_b4.js';
import {tf, vis, shake, drawOn, outQ} from './_fx4.js';
// BEAT "step3" (18.62-23.68): "Step three, it plans your whole video scene by scene with animations, captions, music, and sound effects."
// concept 1: a giant "3" badge slams in (sunburst, confetti), hops to the corner while film-strip rails roll in
// concept 2: storyboard panels slap into a grid one after another ("scene by scene"), then OVERFLOW: extra panels land on top and tumble off the picture
// concept 3: four chips (ANIMATIONS, CAPTIONS, MUSIC, SOUND FX) fly onto the panels on their words, the grid jolts; a PLANNED stamp closes it
const NP = 16, PW = 215, PH = 300;
const CHIPS = [['animations', 'ANIMATIONS', 330, 860, -4, -1], ['captions', 'CAPTIONS', 750, 1010, 3, 1], ['music', 'MUSIC', 330, 1160, -3, -1], ['sound', 'SOUND FX', 750, 1310, 4, 1]];
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = zoneG(st, g), tw = (s, k = 0) => wt[wid(ctx, s, k)] - .03;
  const tIt = tw('it'), tPlans = tw('plans'), tScene = tw('scene'), tEff = tw('effects');
  const bg = drifters(n, {n: 12, seed: 13}), cf = confetti(n, {n: 26, seed: 6});
  // ---- film rails (holes scroll all the time)
  const RL = n.append('g'), rails = [0, 1].map(i => { const r = RL.append('g'); rr(r, -540, -22, 1080, 44, 0, C.ink); const h = r.append('g'); for (let k = 0; k < 24; k++) rr(h, k * 60 - 60, -9, 30, 18, 4, C.paper); return {r, h}; });
  // ---- 3 badge
  const BD = n.append('g'), ray = BD.append('g'), RN = 12;
  for (let i = 0; i < RN; i++) { const an = i * TAU / RN; path(ray, `M 0 0 L ${Math.cos(an) * 330} ${Math.sin(an) * 330} L ${Math.cos(an + .26) * 330} ${Math.sin(an + .26) * 330} Z`, {fill: C.blush, op: .75}); }
  const face = BD.append('g'); circ(face, 0, 12, 190, C.ink, {op: .15}); circ(face, 0, 0, 190, C.card, {stroke: C.crimson, sw: 10}); circ(face, 0, 0, 160, null, {stroke: C.crimson, sw: 3});
  text(face, 0, 118, '3', {font: F.grot, size: 340, weight: 900, color: C.crimson, anchor: 'middle'}); text(face, 0, -112, 'STEP', {font: F.mono, size: 34, weight: 700, color: C.ink, anchor: 'middle', track: .3});
  // ---- scenes counter line
  const CT = text(n, 250, 668, '', {font: F.mono, size: 36, weight: 700, color: C.crimson, track: .04});
  // ---- panels
  const PG = n.append('g'), panels = Array.from({length: NP}, (_, i) => {
    const c = PG.append('g'), k = c.append('g').attr('transform', `translate(${-PW / 2} ${-PH / 2})`);
    rr(k, 0, 9, PW, PH, 16, C.ink, {op: .17}); rr(k, 0, 0, PW, PH, 16, C.card, {stroke: C.fog, sw: 3});
    text(k, 16, 36, 'SCENE ' + String(i + 1).padStart(2, '0'), {font: F.mono, size: 25, weight: 700, color: i % 3 === 0 ? C.crimson : C.ink});
    rr(k, 14, 52, PW - 28, 150, 10, i % 2 ? C.stone : C.blush);
    const s = i % 4; if (s === 0) circ(k, PW / 2, 128, 44, C.crimson); else if (s === 1) path(k, `M 40 190 L ${PW / 2} 76 L ${PW - 40} 190 Z`, {fill: C.ink}); else if (s === 2) { rr(k, 36, 90, 60, 90, 8, C.ink); rr(k, 112, 120, 64, 60, 8, C.crimson); } else path(k, 'M 30 170 Q 70 80 108 140 T 186 90', {stroke: C.ink, sw: 9});
    rr(k, 14, 222, 150 - (i % 3) * 20, 18, 9, C.ink, {op: .8}); rr(k, 14, 252, 100 + (i % 2) * 40, 18, 9, C.fog);
    const over = i >= 8, col = i % 4, row = Math.floor(i / 4);
    const x = over ? 130 + hash(i, 2) * 820 : 181 + col * 239, y = over ? 850 + hash(i, 3) * 440 : 890 + row * 330;
    const t = i < 4 ? tPlans - .04 + i * .17 : i < 8 ? tScene - .04 + (i - 4) * .13 : tScene + .56 + (i - 8) * .075;
    return {c, x, y, t, over, rot: over ? (hash(i, 5) - .5) * 34 : (hash(i, 5) - .5) * 5, fy: over ? -560 : -420 - hash(i, 6) * 120, frot: (hash(i, 7) < .5 ? -1 : 1) * (30 + hash(i, 8) * 40), s: over ? .94 : 1, fall: i >= 12, side: i % 2 ? 1 : -1, i};
  });
  // ---- chips
  const CG = n.append('g'), chips = CHIPS.map(([w, label, x, y, rot, side], i) => {
    const c = CG.append('g'); rr(c, -190, -34, 380, 92, 46, C.ink, {op: .22}); rr(c, -190, -46, 380, 92, 46, C.card, {stroke: C.crimson, sw: 6}); circ(c, -142, 0, 30, C.crimson);
    if (i === 0) path(c, 'M -154 12 L -142 -14 L -130 12 Z', {fill: C.card}); else if (i === 1) text(c, -142, 10, 'Aa', {font: F.grot, size: 26, weight: 900, color: C.card, anchor: 'middle'}); else if (i === 2) { circ(c, -148, 10, 8, C.card); path(c, 'M -141 10 V -14 L -128 -8', {stroke: C.card, sw: 5}); } else [-16, -8, 0, 8, 16].forEach((d, j) => rr(c, -142 + d - 3, -(6 + (j % 3) * 5), 6, 12 + (j % 3) * 10, 3, C.card));
    text(c, 34, 13, label, {font: F.grot, size: 36, weight: 900, color: C.ink, anchor: 'middle', track: .02});
    return {c, t: tw(w), x, y, rot, side};
  });
  const ST = stamp(n, 'PLANNED', {size: 100});
  const landed = T => panels.filter(p => T >= p.t + .25).length;
  return {
    seek(T) {
      bg.seek(T); cf.seek(T, a - .02, 540, 1030);
      const q = span(T, a - .06, .4), e = POP(q), u = POP(span(T, tIt - .12, .4));
      tf(BD, lerp(540, 140, u), lerp(1020, 640, u), lerp(.35 + .65 * e, .3, u), lerp(.35 + .65 * e, .3, u), lerp(-12 * (1 - e) - 3, 8, u)); vis(BD, clamp(q * 6)); tf(ray, 0, 0, 1, 1, T * 20); ray.attr('opacity', (1 - clamp(u * 2.5)).toFixed(3));
      rails.forEach((r, i) => { const rq = span(T, tIt - .05 + i * .06, .4), re = POP(rq); tf(r.r, 540, 718 + i * 700 + (1 - re) * (i ? 300 : -200), 1, .2 + .8 * re, 0); vis(r.r, clamp(rq * 6)); r.h.attr('transform', `translate(${(((T * 140 * (i ? -1 : 1)) % 60) + 60) % 60} 0)`); });
      const nl = landed(T); CT.text(nl ? `${nl} SCENES PLANNED` : ''); CT.attr('opacity', T > tPlans ? 1 : 0);
      const [sx, sy] = [0, 1].map(j => chips.reduce((acc, c) => acc + shake(T, c.t, 14, .4, 40 + j * 7)[j], 0)); PG.attr('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);
      panels.forEach(p => {
        const uu = T - p.t, pq = span(T, p.t, .34), pe = POP(pq);
        if (pq <= 0) { vis(p.c, 0); return; }
        let x = p.x, y = p.y + (1 - pe) * p.fy, r = p.rot + (1 - pe) * p.frot, s = p.s * (.35 + .65 * pe);
        y += Math.sin(T * 1.9 + p.i * 1.3) * 4; r += Math.sin(T * 1.5 + p.i) * 1.2;
        if (p.fall && uu > .55) { const f = uu - .55; y += f * f * 1800; x += p.side * f * 220; r += p.side * f * 160; }
        tf(p.c, x, y, s, s, r); vis(p.c, clamp(pq * 6));
      });
      chips.forEach(ch => {
        const cq = span(T, ch.t, .34), ce = POP(cq);
        tf(ch.c, ch.x + (1 - ce) * ch.side * 800, ch.y + (1 - ce) * -120 + Math.sin(T * 2 + ch.x) * 5, .5 + .5 * ce, .5 + .5 * ce, ch.rot + (1 - ce) * ch.side * 30 + Math.sin(T * 1.7 + ch.y) * 1.5); vis(ch.c, clamp(cq * 6));
      });
      stampSet(ST, T, tEff + .05, 540, 1000, -6);
    },
    metric(T) { return {label: 'scenes planned', value: String(landed(T)), hot: T >= tEff}; },
  };
}
