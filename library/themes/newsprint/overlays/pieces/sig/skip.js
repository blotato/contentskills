import {C, F, text, rr, circ, path, pop, xf, span, clamp, ease, POP, hash, lerp, draw, stamp} from '../_sig.js';
import {wid, zoneG, drifters, confetti, scribbleD} from '../_b4.js';
import {tf, vis, fall, shake, inC} from './_fx4.js';
// BEAT 02 "skipped step" (3.44-7.12 s): "And the step that makes your videos look good, it's the one almost everyone skips."
// concept 1: a staircase of numbered step cards drops in and ticks off grey one by one - except one dashed blank gap
// concept 2: crowds of little paper arrows hop over the gap (everyone), a red scribble circles it on "almost"
// concept 3: a SKIPPED stamp slams on the gap on the word "skips" and the stairs shake
export function build(ctx) {
  const {st, g, wt} = ctx, n = g.append('g'), Z = zoneG(st, n), tw = s => wt[wid(ctx, s)] - .03;
  const tStep = tw('step'), tMakes = tw('makes'), tVid = tw('videos'), tLook = tw('look'), tGood = tw('good'), tOne = tw('one'), tAlmost = tw('almost'), tSkips = tw('skips');
  const dr = drifters(Z, {n: 12, seed: 9});
  const GAP = 3, cx = i => 170 + i * 140, cy = i => 1380 - i * 120, topY = i => cy(i) - 65;
  // ---- falling grey ticks (overflow) in the empty top-left triangle
  const tickG = Z.append('g'), ticks = Array.from({length: 9}, (_, i) => { const c = tickG.append('g'); circ(c, 0, 0, 30, C.fog); path(c, 'M-14 2 L-4 13 L15 -11', {stroke: C.mute, sw: 8}); return {c, x: 90 + hash(i, 1) * 330, per: 1.5 + hash(i, 2) * .6, ph: i * .21, rv: (hash(i, 3) - .5) * 300}; });
  // ---- stairs
  const SG = Z.append('g'), RG = SG.append('g'), CG = SG.append('g'), cards = Array.from({length: 6}, (_, i) => {
    const c = CG.append('g'), r = RG.append('g');
    if (i === GAP) { const d = rr(c, -95, -65, 190, 130, 20, 'none', {stroke: C.crimson, sw: 6}); d.attr('stroke-dasharray', '16 12'); text(c, 0, 24, '?', {font: F.italic, size: 100, color: C.crimson, anchor: 'middle'}).attr('opacity', .0); return {c, r, i}; }
    rr(r, -95, 65, 190, 1470 - cy(i) - 65, 8, C.stone); const k = c.append('g'); rr(k, -95, -65, 190, 130, 20, C.card).attr('filter', st.url('lift'));
    const grey = rr(k, -95, -65, 190, 130, 20, C.stone).attr('opacity', 0); const num = text(k, -42, 30, String(i + 1), {font: F.grot, size: 96, weight: 900, color: C.ink, anchor: 'middle'});
    const tk = k.append('g').attr('transform', 'translate(48 0)'); circ(tk, 0, 0, 32, C.mute); const ck = path(tk, 'M-15 2 L-4 14 L16 -12', {stroke: '#fff', sw: 9});
    return {c, r, i, grey, num, tk, ck};
  });
  const tt = {0: tStep, 1: tMakes, 2: tVid, 4: tLook, 5: tGood};
  // ---- hoppers
  const segs = [[0, 1, 110, .22], [1, 2, 110, .22], [2, 4, 270, .42], [4, 5, 110, .22]], TOT = segs.reduce((a, s) => a + s[3], 0), PER = TOT + .3;
  const hop = tc => { let t = tc; for (const [a, b, h, d] of segs) { if (t <= d) { const f = t / d; return [lerp(cx(a), cx(b), f), lerp(topY(a), topY(b), f) - 22 - h * 4 * f * (1 - f)]; } t -= d; } return [cx(5), topY(5) - 22]; };
  const HP = Z.append('g'), hoppers = Array.from({length: 7}, (_, i) => { const c = HP.append('g'); path(c, 'M-26 16 L30 0 L-26 -16 L-12 0 Z', {fill: i % 3 === 0 ? C.crimson : C.ink}); path(c, 'M-12 0 L-26 16 L4 6 Z', {fill: C.card, op: .55}); return {c, off: i * .17}; });
  // ---- scribble + stamp + effects
  const gx = cx(GAP), gy = cy(GAP), SC = Z.append('g').attr('transform', `translate(${gx} ${gy})`);
  const s1 = path(SC, scribbleD(175, 135, 3), {stroke: C.crimson, sw: 11}), s2 = path(SC, scribbleD(190, 148, 7), {stroke: C.ink, sw: 5});
  const SK = Z.append('g'), sk = stamp(SK, 'SKIPPED', {size: 128}); rr(sk, -330, -96, 660, 192, 10, C.card, {op: .92}).lower();
  const ring = circ(Z, gx, gy, 10, 'none', {stroke: C.crimson, sw: 9}), conf = confetti(Z, {n: 22, seed: 5, spd: 700, life: 1.1});
  const done = T => [0, 1, 2, 4, 5].filter(i => T >= tt[i]).length;
  return {
    seek(T) {
      dr.seek(T);
      ticks.forEach(({c, x, per, ph, rv}) => { const u = T - tStep + .2; if (u < 0) { vis(c, 0); return; } const f = (((u + ph) % per) + per) % per / per; tf(c, x + Math.sin(T * 2 + ph * 9) * 24, 560 + f * 940, POP(clamp(f * 9)), POP(clamp(f * 9)), (u * rv) % 360); vis(c, 1); });
      const [sdx, sdy] = shake(T, tSkips + .02, 12, .6);
      xf(SG, sdx, sdy, 1, 0);
      cards.forEach(({c, r, i, grey, tk, ck}) => {
        const t0 = tStep - .1 + i * .075, q = span(T, t0, .34), pw = POP(q);
        let by = 0, sc = 1;
        if (tt[i] != null) { const k = span(T, tt[i], .3), bump = Math.sin(clamp(k) * Math.PI) * .14; sc = 1 + bump; grey.attr('opacity', ease(k)); tk.attr('opacity', k > 0 ? 1 : 0); draw(ck, ease(k)); } else { sc = 1 + Math.sin(T * 6) * .02; }
        tf(c, cx(i), cy(i) + (1 - pw) * -420 + by + (i === GAP ? Math.sin(T * 5) * 4 : 0), sc, sc, (1 - pw) * (i % 2 ? 9 : -9)); vis(c, clamp(q * 8)); if (r) { tf(r, cx(i), cy(i) + (1 - pw) * -420, 1, 1, (1 - pw) * (i % 2 ? 9 : -9)); vis(r, clamp(q * 8)); }
      });
      hoppers.forEach(({c, off}) => {
        const tc = ((T - tOne - off) % PER + PER) % PER, on = T >= tOne + off && tc < TOT;
        if (!on) { vis(c, 0); return; }
        const [x, y] = hop(tc), [x2, y2] = hop(Math.min(TOT, tc + .02)), sc = POP(clamp(tc / .12));
        tf(c, x, y, sc, sc, Math.atan2(y2 - y, x2 - x) * 180 / Math.PI * .6); vis(c, 1);
      });
      const q1 = span(T, tAlmost, .45), q2 = span(T, tAlmost + .15, .45);
      draw(s1, ease(q1)).attr('opacity', q1 > 0 ? 1 : 0); draw(s2, ease(q2)).attr('opacity', q2 > 0 ? 1 : 0);
      const kq = span(T, tSkips, .3), kk = 1 + 1.2 * (1 - POP(kq));
      tf(SK, 560 + sdx, 1010 + sdy, kk, kk, -8); vis(SK, clamp(kq * 5) * .98);
      const rq = span(T, tSkips, .5); ring.attr('r', 60 + 480 * ease(rq)).attr('opacity', rq > 0 && rq < 1 ? .7 * (1 - rq) : 0);
      conf.seek(T, tSkips, 560, 1010);
    },
    metric(T) { return T >= tSkips ? {label: 'skipped', value: '1', hot: true} : {label: 'steps ticked', value: done(T) + ' / 6'}; },
  };
}
