import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, smooth, hash, measure, POP, lerp, TAU, stamp, stampSet} from '../_sig.js';
import {wid, drifters, confetti} from '../_b4.js';
import {tf, vis, put, drawOn, shake} from './_fx4.js';
import {camTrack} from './_ed.js';
// BEAT "step3" (18.62-23.68): "Step three, it plans your whole video scene by scene with animations, captions, music, and sound effects."
// WORLD is a long editor timeline (x 0..1580): a storyboard strip of scene cards that fill left to right, with a bracket "YOUR WHOLE VIDEO", then four tracks under the strip
// (ANIMATION, CAPTIONS, MUSIC, SOUND FX) that fill in on their words while the layer marks also land on the cards; PLANNED stamp.
// Camera: pans along the strip as the cards land, pulls back to show the tracks, then chases each track's fill (right, left, right, left) and ends settled at 0.
const NC = 7, CX = i => 40 + i * 215, CW = 200, CY = 740, CHH = 250;
const LANES = [['ANIMATION', 1052, 76], ['CAPTIONS', 1140, 76], ['MUSIC', 1228, 100], ['SOUND FX', 1344, 76]];
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g, tw = (s, k = 0) => wt[wid(ctx, s, k)] - .03;
  const tIt = tw('it'), tPlans = tw('plans'), tWhole = tw('whole'), tScene = tw('scene'), tScene2 = tw('scene', 1), tWith = tw('with'), tAnim = tw('animations'), tCap = tw('captions'), tMusic = tw('music'), tSfx = tw('sound'), tEff = tw('effects');
  const cam = camTrack([[a, 0, 0, 1, 0], [tPlans - .1, 0, 0, 1, 0], [tWhole + .2, -190, 8, 1.05, .5], [tScene2 + .1, -470, 0, 1.0, 0], [tWith - .3, -470, 0, 1, 0], [tAnim - .08, 0, 0, .96, 0], [tAnim + .44, -470, 0, 1, -.4], [tCap - .02, -470, 0, 1, 0], [tCap + .54, 0, 0, 1.02, .4], [tMusic - .04, 0, 0, 1, 0], [tMusic + .5, -520, 0, 1.04, 0], [tSfx + .02, -520, 0, 1.04, 0], [tSfx + .42, 0, 0, 1, 0]]);
  const viewL = T => { const c = cam(T); return 540 - 540 / c.s - c.x; }, viewC = T => 540 - cam(T).x;
  const bg = drifters(n, {n: 22, seed: 13, x0: -300, x1: 1500}), cf = confetti(n, {n: 22, seed: 6});
  const rule = n.append('g'); for (let i = -6; i < 28; i++) rr(rule, i * 60, 1488, 30, 5, 2, C.fog);
  // ---- big 3 badge: slams at centre then hops into the strip's top-left corner as a tag
  const BD = n.append('g'), ray = BD.append('g'), RN = 12;
  for (let i = 0; i < RN; i++) { const an = i * TAU / RN; path(ray, `M 0 0 L ${Math.cos(an) * 330} ${Math.sin(an) * 330} L ${Math.cos(an + .26) * 330} ${Math.sin(an + .26) * 330} Z`, {fill: C.blush, op: .75}); }
  const face = BD.append('g'); circ(face, 0, 12, 190, C.ink, {op: .15}); circ(face, 0, 0, 190, C.card, {stroke: C.crimson, sw: 10}); circ(face, 0, 0, 160, null, {stroke: C.crimson, sw: 3});
  text(face, 0, 118, '3', {font: F.grot, size: 340, weight: 900, color: C.crimson, anchor: 'middle'}); text(face, 0, -112, 'STEP', {font: F.mono, size: 34, weight: 700, color: C.ink, anchor: 'middle', track: .3});
  // ---- whole-video bracket
  const BR = path(n, `M ${CX(0)} 726 V 706 H ${CX(NC - 1) + CW} V 726`, {stroke: C.crimson, sw: 7}), brL = n.append('g'); rr(brL, -190, -34, 380, 50, 25, C.crimson); text(brL, 0, 2, 'YOUR WHOLE VIDEO', {font: F.mono, size: 26, weight: 700, color: C.card, anchor: 'middle', track: .02});
  // ---- scene cards
  const ART = [(k) => circ(k, 100, 105, 38, C.crimson), (k) => path(k, 'M 50 150 L 100 70 L 150 150 Z', {fill: C.ink}), (k) => { rr(k, 40, 80, 50, 72, 8, C.ink); rr(k, 100, 108, 58, 44, 8, C.crimson); }, (k) => path(k, 'M 34 150 Q 70 66 104 118 T 166 76', {stroke: C.ink, sw: 9})];
  const cards = Array.from({length: NC}, (_, i) => {
    const c = n.append('g'), k = c.append('g').attr('transform', `translate(${-CW / 2} ${-CHH / 2})`);
    rr(k, 0, 8, CW, CHH, 16, C.ink, {op: .17}); rr(k, 0, 0, CW, CHH, 16, C.card, {stroke: C.ink, sw: 3});
    text(k, 14, 32, 'SCENE ' + String(i + 1).padStart(2, '0'), {font: F.mono, size: 24, weight: 700, color: i % 3 === 0 ? C.crimson : C.ink});
    rr(k, 10, 46, CW - 20, 134, 10, i % 2 ? C.stone : C.blush); ART[i % 4](k);
    rr(k, 14, 200, 150 - (i % 3) * 20, 16, 8, C.ink, {op: .8}); rr(k, 14, 226, 100 + (i % 2) * 40, 14, 7, C.fog);
    const fx = k.append('g'); path(fx, 'M 24 168 C 60 104 120 100 168 150', {stroke: C.crimson, sw: 6}).attr('stroke-dasharray', '4 11'); path(fx, 'M 150 134 L 170 152 L 142 160', {stroke: C.crimson, sw: 6}); circ(fx, 170, 60, 22, C.crimson); path(fx, 'M 163 52 L 179 60 L 163 68 Z', {fill: C.card});
    const cp = k.append('g'); rr(cp, 22, 140, CW - 44, 34, 8, C.ink); rr(cp, 32, 150, 70, 7, 3, C.card); rr(cp, 32, 162, 110, 7, 3, C.card);
    const ring = rr(k, -6, -6, CW + 12, CHH + 12, 20, 'none', {stroke: C.crimson, sw: 6});
    return {c, fx, cp, ring, i, t: tPlans - .04 + i * .2, tA: tAnim + i * .065, tC: tCap + (NC - 1 - i) * .09};
  });
  // ---- tracks
  const TR = n.append('g'), lanes = LANES.map(([lab, y, h], li) => {
    const l = TR.append('g'); rr(l, 0, y, 1580, h, 12, C.stone, {stroke: C.fog, sw: 2}); for (let k = 0; k < 26; k++) rr(l, 20 + k * 60, y + h - 8, 2, 8, 1, C.rule);
    return {l, y, h, li};
  });
  const labs = LANES.map(([lab, y, h]) => { const c = n.append('g'); rr(c, 0, y + h / 2 - 28, 216, 56, 28, C.ink); text(c, 108, y + h / 2 + 9, lab, {font: F.grot, size: 26, weight: 800, color: C.paper, anchor: 'middle', track: .03}); return c; });
  // animation clips
  const animC = cards.map(c => { const k = n.append('g'); rr(k, CX(c.i), 1058, CW, 64, 12, C.blush, {stroke: C.crimson, sw: 4}); path(k, `M ${CX(c.i) + 20} 1108 C ${CX(c.i) + 70} 1108 ${CX(c.i) + 70} 1072 ${CX(c.i) + 110} 1072 S ${CX(c.i) + 150} 1108 ${CX(c.i) + 180} 1072`, {stroke: C.crimson, sw: 6}); return k; });
  const capC = cards.map(c => { const k = n.append('g'); rr(k, CX(c.i), 1146, CW, 64, 12, C.ink); rr(k, CX(c.i) + 18, 1164, 90, 8, 4, C.card); rr(k, CX(c.i) + 18, 1182, 140, 8, 4, C.card); text(k, CX(c.i) + CW - 26, 1196, 'Aa', {font: F.grot, size: 28, weight: 900, color: C.crimson, anchor: 'end'}); return k; });
  const NB = 104, wave = n.append('g'), wb = Array.from({length: NB}, (_, i) => { const h = 16 + 70 * Math.abs(Math.sin(i * .37) * Math.cos(i * .11 + 1) * (.5 + .5 * hash(i, 4))); return rr(wave, 40 + i * 14.4, 1278 - h / 2, 9, h, 4, i % 7 === 3 ? C.ink : C.crimson); });
  rr(wave, 20, 1236, 1540, 84, 12, 'none', {stroke: C.crimson, sw: 3}); const note = n.append('g'); circ(note, 0, 8, 12, C.crimson); path(note, 'M 11 8 V -18 L 28 -10', {stroke: C.crimson, sw: 6});
  const SX = Array.from({length: 11}, (_, k) => 130 + k * 135 + hash(k, 3) * 40), sfx = SX.map((x, k) => { const f = n.append('g'); path(f, `M ${x} 1352 V 1404`, {stroke: C.ink, sw: 5}); rr(f, x - 22, 1352, 44, 30, 6, C.crimson); path(f, `M ${x - 10} 1367 H ${x + 10}`, {stroke: C.card, sw: 5}); return f; });
  labs.forEach(c => c.raise()); const ST = stamp(n, 'PLANNED', {size: 100});
  const landed = T => cards.filter(c => T >= c.t + .25).length;
  return {
    cam,
    seek(T) {
      bg.seek(T); cf.seek(T, a - .02, 540, 1030);
      const q = span(T, a - .06, .4), e = POP(q), u = POP(span(T, tIt - .12, .4)), bs = lerp(.35 + .65 * e, .26, u);
      tf(BD, lerp(540, 82, u), lerp(1130, 654, u), bs, bs, lerp(-12 * (1 - e) - 3, 8, u)); vis(BD, clamp(q * 6)); tf(ray, 0, 0, 1, 1, T * 20); ray.attr('opacity', (1 - clamp(u * 2.5)).toFixed(3));
      drawOn(BR, ease(span(T, tWhole, .45))); const bq = POP(span(T, tWhole + .1, .3)); tf(brL, viewC(T), 670, bq, bq, 0); vis(brL, clamp(bq * 6));
      const sx = shake(T, tScene, 8, .3, 40)[0] + shake(T, tScene2, 8, .3, 44)[0];
      cards.forEach(c => {
        put(c.c, T, c.t, {x: CX(c.i) + CW / 2 + sx, y: CY + CHH / 2, fy: -360, frot: c.i % 2 ? 30 : -30, rot: (hash(c.i, 5) - .5) * 4, from: .4, len: .32, ph: c.i, amp: 5, irot: 1.2});
        const fq = POP(span(T, c.tA, .3)), cq = POP(span(T, c.tC, .3)); c.fx.attr('transform', `translate(${100 * (1 - fq)} ${150 * (1 - fq)}) scale(${fq})`).attr('opacity', T >= c.tA ? 1 : 0); c.cp.attr('transform', `translate(${100 * (1 - cq)} ${160 * (1 - cq)}) scale(${cq})`).attr('opacity', T >= c.tC ? 1 : 0);
        const hit = [tScene, tScene2].some(t0 => T >= t0 && T < t0 + .4 && c.i === landed(t0 + .4) - 1) ? 1 : 0; c.ring.attr('opacity', hit);
      });
      // tracks: slide up with "with"
      const lq = POP(span(T, tWith - .05, .4)); lanes.forEach(({l, li}) => { const d = POP(span(T, tWith - .05 + li * .06, .36)); tf(l, 0, (1 - d) * 220, 1, 1, 0); vis(l, clamp(d * 6)); });
      labs.forEach((c, li) => { const d = POP(span(T, tWith + li * .06, .36)); tf(c, viewL(T) + 16 - (1 - d) * 80, (1 - d) * 220, 1, 1, 0); vis(c, clamp(d * 6)); });
      animC.forEach((k, i) => { const d = POP(span(T, cards[i].tA, .3)); tf(k, 0, (1 - d) * -40, 1, d, 0); k.attr('transform', `translate(${CX(i) + CW / 2} 1090) scale(${d.toFixed(3)} ${d.toFixed(3)}) translate(${-(CX(i) + CW / 2)} -1090)`); vis(k, clamp(d * 6)); });
      capC.forEach((k, i) => { const d = POP(span(T, cards[i].tC, .3)); k.attr('transform', `translate(${CX(i) + CW / 2} 1178) scale(${d.toFixed(3)} ${d.toFixed(3)}) translate(${-(CX(i) + CW / 2)} -1178)`); vis(k, clamp(d * 6)); });
      const wf = clamp((T - tMusic) / .5); wb.forEach((r, i) => { const d = POP(clamp((wf * (NB + 8) - i) / 8)); const h = +r.attr('height') || 1; r.attr('transform', `translate(0 ${1278}) scale(1 ${Math.max(.001, d)}) translate(0 ${-1278})`).attr('opacity', wf * (NB + 8) > i ? 1 : 0); });
      wave.attr('opacity', T >= tMusic ? 1 : 0); const nq = POP(span(T, tMusic, .3)); tf(note, viewL(T) + 250, 1230, nq, nq, 0); vis(note, clamp(nq * 6));
      sfx.forEach((f, k) => { const t0 = tSfx + (10 - k) * .04, d = POP(span(T, t0, .3)); const x = SX[k]; f.attr('transform', `translate(${x} 1352) scale(${d.toFixed(3)}) translate(${-x} -1352)`); vis(f, clamp(d * 6)); });
      stampSet(ST, T, tEff + .05, viewC(T), 1020, -6);
    },
    metric(T) { return {label: 'scenes planned', value: String(landed(T)), hot: T >= tEff}; },
  };
}
