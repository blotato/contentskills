import {C, F, text, rr, circ, path, draw, stamp, stampSet, span, clamp, ease, smooth, lerp, hash, TAU, wid, zoneG, place, tick, drifters, rays, confetti, scribbleD, bounce, POP, xf, easeIn} from '../_b4.js';
// Beat 'scores' (46.0-50.4 s), v4b. ONE focal object at a time:
//  1 a big phone "in review": magnifier + scan line ride on it, three check rows (hook, pacing, motion) pop in on the screen,
//  2 the phone is thrown off left and a score card FALLS in: counter ticks 3.7, bars jitter, weak bars circled and flagged FLAT,
//  3 fixes: weak bars spring up, FLAT tags flip to FIXED, counter climbs to 8.2, PASS stamp slams on the card with a burst.
// Review frames land in a small floor pile (bottom 25%) the whole beat. Scores are illustrative.
export function build(ctx) {
  const {st, a, b} = ctx, w = k => ctx.wt[wid(ctx, k)];
  const tYou = w('you'), tSee = w('see'), tReel = w('reel'), tSc = w('scores'), tMo = w('motion'), tFix = w('fixes'), tWeak = w('weak'), tMom = w('moments');
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 16, seed: 5, y1: 1250});
  const burstRays = rays(g, {n: 16, color: C.fog, op: .6});
  const T2 = tSc - .03, T3 = tFix - .03, TP = tMom - .03;   // card falls, fixes, PASS lands
  const score = T => T < T2 ? 0 : T < T3 ? tick(T, T2, T2 + .5, 0, 3.7) : T < TP - .3 ? tick(T, T3, T3 + .5, 3.7, 5.8) : tick(T, TP - .45, TP - .05, 5.8, 8.2);

  // ------------------------------------------------ floor pile of review frames (bottom 25%)
  const FL = [[120, 1415], [250, 1425], [380, 1410], [650, 1420], [780, 1412], [910, 1425], [185, 1360], [320, 1355], [715, 1362], [850, 1356]];
  const pile = FL.map(([x, y], i) => { const n = g.append('g'); rr(n, -34, -46, 68, 92, 9, C.card, {stroke: C.ink, sw: 4}).attr('filter', st.url('lift')); rr(n, -20, -28, 40, 8, 4, C.ink); rr(n, -20, -10, 28, 8, 4, i % 2 ? C.crimson : C.ink); circ(n, 0, 22, 9, i % 3 ? C.ink : C.crimson); return {n, x, y, t: i < 6 ? tYou + i * .3 : T2 + (i - 6) * .28}; });

  // ------------------------------------------------ concept 1: big phone in review
  const phone = g.append('g'), ph = phone.append('g'); rr(ph, -150, -262, 300, 524, 52, C.ink).attr('filter', st.url('lift')); rr(ph, -135, -247, 270, 494, 40, C.stone);
  const sc1 = st.uid('p1'); st.defs.append('clipPath').attr('id', sc1).append('rect').attr('x', -135).attr('y', -247).attr('width', 270).attr('height', 494).attr('rx', 40);
  const scr = ph.append('g').attr('clip-path', `url(#${sc1})`);
  text(scr, 0, -190, 'reel.mp4', {font: F.mono, size: 30, weight: 700, color: C.umber, anchor: 'middle'});
  const wave = Array.from({length: 17}, (_, i) => rr(scr, -112 + i * 14, 120, 9, 20, 4, C.ink));
  const scan = rr(scr, -135, 0, 270, 10, 5, C.crimson), rec = circ(scr, 100, -212, 11, C.crimson);
  const rows = [['hook', 1], ['pacing', 1], ['motion', 0]].map(([s, ok], i) => { const n = scr.append('g'); rr(n, -120, -28, 240, 56, 18, C.card); text(n, -100, 12, s, {font: F.grot, size: 34, weight: 800}); if (ok) { circ(n, 90, 0, 19, C.ink); path(n, 'M 80 1 l 7 8 l 13 -16', {stroke: C.card, sw: 6}); } else { circ(n, 90, 0, 19, C.crimson); path(n, 'M 80 -9 l 20 18 M 100 -9 l -20 18', {stroke: C.card, sw: 6}); } return n; });
  const revSt = stamp(ph, 'IN REVIEW', {size: 44});
  const lens = ph.append('g'); circ(lens, 0, 0, 62, C.card, {stroke: C.ink, sw: 11}).attr('fill-opacity', .3); path(lens, 'M 44 44 L 96 96', {stroke: C.ink, sw: 18}); path(lens, 'M -34 -18 A 38 38 0 0 1 -12 -40', {stroke: C.crimson, sw: 7});

  // ------------------------------------------------ concept 2/3: score card
  const card = g.append('g'), cg = card.append('g'); rr(cg, -390, -260, 780, 520, 36, C.card).attr('filter', st.url('lift'));
  text(cg, -352, -214, '// motion score', {font: F.mono, size: 28, weight: 500, color: '#8A857C'}); const minT = text(cg, 352, -214, 'min 4.8', {font: F.mono, size: 28, weight: 700, color: C.crimson, anchor: 'end'});
  const num = text(cg, -352, -64, '0.0', {font: F.grot, size: 196, weight: 900, color: C.crimson}); text(cg, -30, -64, '/10', {font: F.grot, size: 60, weight: 800, color: '#8A857C'});
  const chipG = cg.append('g'), chipBg = rr(chipG, -90, -30, 180, 60, 30, C.crimson), chipT = text(chipG, 0, 11, 'LOW', {font: F.mono, size: 32, weight: 700, color: C.card, anchor: 'middle'});
  const N = 22, BP = 32, BX = -341, BASE = 232, MAXH = 190, WEAK = [5, 13, 19];
  cg.append('line').attr('x1', -360).attr('x2', 360).attr('y1', BASE - .5 * MAXH).attr('y2', BASE - .5 * MAXH).attr('stroke', C.crimson).attr('stroke-width', 4).attr('stroke-dasharray', '12 9');
  const bars = Array.from({length: N}, (_, i) => ({i, weak: WEAK.includes(i), base: .55 + hash(i, 9) * .4, n: rr(cg, BX + i * BP - 10, BASE, 20, 0, 5, C.ink)}));
  const rings = WEAK.map((k, i) => path(cg, scribbleD(30, 58, i + 2), {stroke: C.crimson, sw: 6}));
  const tags = WEAK.map((k, i) => { const n = cg.append('g'), f = n.append('g'), bg = rr(f, -52, -24, 104, 48, 24, C.crimson), tx = text(f, 0, 9, 'FLAT', {font: F.grot, size: 28, weight: 900, color: C.card, anchor: 'middle'}); return {n, f, bg, tx, k, t: tMo - .03 + i * .2}; });
  const pass = stamp(g, 'PASS', {size: 120}), cf = confetti(g, {n: 26, seed: 8}), cf2 = confetti(g, {n: 14, seed: 12, spd: 420});
  const CY = 950;

  return {
    seek(T) {
      dr.seek(T);
      pile.forEach((p, i) => place(p.n, T, {x: p.x, y: p.y, s: .8, t0: p.t, len: .7, mode: 'fall', fy: -420, spin: i % 2 ? 60 : -60, rot: (i - 4) * 9, idle: {ar: 2.4, ay: 3, f: .6}, seed: i}));
      // ---- concept 1
      const out1 = {t: T2, len: .3, dx: -1000, dy: 140, rot: -60};
      place(phone, T, {x: 540, y: 985, s: 1.15, t0: a - .1, len: .32, from: .4, fx: 700, spin: 14, rot: -3, idle: {ay: 12, ar: 3, f: .55}, out: out1});
      scan.attr('y', (-247 + ((T * .9) % 1) * 480).toFixed(1)); rec.attr('opacity', (Math.sin(T * 9) > 0 ? 1 : .2));
      wave.forEach((r, i) => { const h = 14 + (.5 + .5 * Math.sin(T * 8 + i * .9)) * 56; r.attr('y', (138 - h).toFixed(1)).attr('height', h.toFixed(1)); });
      [tYou, tSee, tReel].forEach((t, i) => place(rows[i], T, {x: 0, y: -115 + i * 72, t0: t - .03, len: .3, from: .5, fx: 260, spin: 6, rot: 0}));
      stampSet(revSt, T, tReel + .1, 0, 90, -11, 1); revSt.style('display', T < tReel + .1 ? 'none' : null);
      const lt = Math.max(0, T - a); place(lens, T, {x: Math.sin(lt * 2.3) * 70, y: -20 + Math.cos(lt * 1.7) * 100, t0: a + .1, len: .3, from: .3, spin: 25, rot: -12});

      // ---- concept 2/3: score card
      place(card, T, {x: 540, y: CY, s: 1.1, t0: T2, len: .75, mode: 'fall', fy: -560, spin: 10, rot: -1, idle: {ay: 6, ar: .9, f: .6}});
      const sc = score(T);
      num.text(sc.toFixed(1)).attr('fill', sc >= 8 ? C.ink : C.crimson); minT.attr('fill', sc >= 4.8 ? C.ink : C.crimson);
      chipT.text(T >= TP ? 'PASS' : T >= T3 ? 'fixing' : 'LOW'); chipBg.attr('fill', T >= TP ? C.ink : C.crimson);
      { const sw = POP(span(T, T2 + .35, .25)); xf(chipG, 250, -120, .4 + .6 * sw, (1 - sw) * 10); const k = T >= TP ? span(T, TP, .25) : T >= T3 ? span(T, T3, .25) : 0; if (k > 0 && k < 1) xf(chipG, 250, -120, 1 + .25 * Math.sin(k * Math.PI), 0); }
      bars.forEach(bb => {
        const grow = ease(span(T, T2 + .15 + bb.i * .012, .35)), fixT = T3 + WEAK.indexOf(bb.i) * .12 + .02, fx = bb.weak ? POP(span(T, fixT, .35)) : 0;
        let h = (bb.weak ? lerp(.12, .8, fx) : bb.base) * (1 + .09 * Math.sin(T * 6.5 + bb.i * 1.3));
        h = Math.max(0, h * grow * MAXH); bb.n.attr('y', (BASE - h).toFixed(1)).attr('height', h.toFixed(1)).attr('fill', bb.weak && fx < .3 ? C.crimson : C.ink);
      });
      rings.forEach((r, i) => { const t0 = tMo - .03 + i * .2, q = span(T, t0, .3), fixT = T3 + i * .12 + .02; xf(r, BX + WEAK[i] * BP, BASE - 38, 1, -4); r.style('display', q > 0 ? null : 'none'); draw(r, q); r.attr('opacity', (1 - smooth(span(T, fixT + .2, .2))).toFixed(3)); });
      tags.forEach((tg, i) => { const fixT = T3 + i * .12 + .02, fq = span(T, fixT, .3), sx = Math.abs(Math.cos(fq * Math.PI)); place(tg.n, T, {x: BX + tg.k * BP, y: 8, t0: tg.t, len: .3, from: .3, fy: -90, spin: 14, idle: {ay: 5, f: 1}, seed: i}); tg.f.attr('transform', `scale(${(fq > 0 && fq < 1 ? sx : 1).toFixed(3)} 1)`); const done = fq > .5; tg.bg.attr('fill', done ? C.ink : C.crimson); tg.tx.text(done ? 'FIXED' : 'FLAT'); });
      // card children sit in the card group, which is scaled 1.1 around (540, CY): the stamp is drawn in world coordinates on its lower right
      burstRays.seek(T, TP, 540, CY, 8);
      if (T >= TP) { stampSet(pass, T, TP, 700, CY + 175, -9, 1); pass.style('display', null); } else pass.style('display', 'none');
      cf.seek(T, TP, 700, CY + 175); cf2.seek(T, TP + .06, 540, CY);
    },
    metric(T) { return T < T2 ? {label: 'status', value: 'IN REVIEW'} : {label: 'motion score', value: `${score(T).toFixed(1)}/10`, hot: true}; }
  };
}
