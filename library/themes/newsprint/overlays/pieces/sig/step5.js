import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, stamp, stampSet, wid, zoneG, place, confetti, drifters, rays, easeIn} from '../_b4.js';
import {drawOn} from './_fx4.js';
// Beat 'step5' (29.50-33.76): "Step five, hit make my video. It checks that no text covers your face."
// concept 1: a big red 5 stamp slams in (sunburst + confetti), then shrinks into a corner badge.
// concept 2: a huge red MAKE MY VIDEO button drops in, is pressed (squash, ripple, sunburst) and sprays reel tiles that tumble out of the frame; each word pulses on its beat.
// concept 3: the button is kicked away, a face oval is drawn, text boxes fly at it and are swept away by a red guard ring, a scan band passes, and a CHECK stamp lands on "face".
const BOX = [['CAPTION', 230, 760], ['BIG TITLE', 800, 780], ['HOOK TEXT', 230, 1330], ['SUBTITLE', 770, 1130], ['ANY TEXT', 540, 640]];
const FC = {x: 540, y: 1030};
export function build(ctx) {
  const {st, wt} = ctx, tw = (s, nth = 0) => wt[wid(ctx, s, nth)] - .03;
  const tStep = tw('step'), tHit = tw('hit'), tMake = tw('make'), tMy = tw('my'), tVideo = tw('video'), tIt = tw('it'), tChecks = tw('checks'), tNo = tw('no'), tText = tw('text'), tCov = tw('covers'), tYour = tw('your'), tFace = tw('face');
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 12, seed: 9}), cf = confetti(g, {n: 24, seed: 12}), cf2 = confetti(g, {n: 30, seed: 15, colors: [C.crimson, C.ink, C.card]});
  const ray1 = rays(g, {n: 14, color: C.fog, op: .6}), ray2 = rays(g, {n: 16, color: C.blush, op: .7});
  // ---- concept 1
  const big = g.append('g'); stamp(big, '5', {size: 380, w: 330});
  // ---- concept 2: the button
  const BT = g.append('g'), face = BT.append('g'); rr(face, -430, -190, 860, 400, 80, C.ink).attr('transform', 'translate(0 22)'); rr(face, -430, -210, 860, 400, 80, C.crimson).attr('filter', st.url('lift')); rr(face, -410, -196, 820, 70, 36, C.card, {op: .16});
  const wd = [['MAKE', -240, 'start'], ['MY', 0, 'middle'], ['VIDEO', 240, 'end']], WT = [tMake, tMy, tVideo];
  const wrd = [text(face, 0, 0, 'MAKE', {font: F.grot, size: 170, weight: 900, color: C.card, anchor: 'middle', track: .02}), text(face, 0, 0, 'MY', {font: F.italic, size: 150, color: C.card, anchor: 'middle'}), text(face, 0, 0, 'VIDEO', {font: F.grot, size: 130, weight: 900, color: C.card, anchor: 'middle', track: .02})];
  const grp = wrd.map(n => n);
  const rip = [0, 1, 2].map(() => circ(g, 540, 1010, 10, 'none', {stroke: C.crimson, sw: 10}));
  const tiles = Array.from({length: 9}, (_, j) => { const n = g.append('g'); rr(n, -70, -100, 140, 200, 16, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(n, -56, -86, 112, 110, 8, [C.crimson, C.ink, C.fog][j % 3]); rr(n, -56, 40, 80, 14, 7, C.ink); rr(n, -56, 62, 52, 14, 7, C.mute); circ(n, 36, -30, 14, C.card); return n; });
  // ---- concept 3: face check
  const FG = g.append('g'), ring = circ(FG, FC.x, FC.y, 1, 'none', {stroke: C.crimson, sw: 8}).attr('stroke-dasharray', '26 18'), fo = path(FG, `M${FC.x} ${FC.y - 250} C${FC.x + 215} ${FC.y - 250} ${FC.x + 195} ${FC.y + 120} ${FC.x} ${FC.y + 250} C${FC.x - 195} ${FC.y + 120} ${FC.x - 215} ${FC.y - 250} ${FC.x} ${FC.y - 250}Z`, {stroke: C.ink, sw: 12});
  const feat = FG.append('g'); circ(feat, FC.x - 70, FC.y - 60, 16, C.ink); circ(feat, FC.x + 70, FC.y - 60, 16, C.ink); path(feat, `M${FC.x} ${FC.y - 40} L${FC.x - 18} ${FC.y + 40} L${FC.x + 8} ${FC.y + 44}`, {stroke: C.ink, sw: 8}); path(feat, `M${FC.x - 70} ${FC.y + 110} Q${FC.x} ${FC.y + 160} ${FC.x + 70} ${FC.y + 110}`, {stroke: C.crimson, sw: 10});
  const scan = rr(FG, 300, FC.y - 6, 480, 12, 6, C.crimson), glow = rr(FG, 300, FC.y - 50, 480, 100, 40, C.crimson, {op: .16});
  const boxes = BOX.map(([s, x, y], i) => { const n = g.append('g'); rr(n, -150, -48, 300, 96, 18, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(n, -150, -48, 16, 96, 8, C.crimson); text(n, 8, 14, s, {font: F.mono, size: 32, weight: 700, color: C.ink, anchor: 'middle'}); return {n, x, y, i}; });
  const chk = stamp(g, 'CHECK', {size: 108}), tg = g.append('g'); circ(tg, 0, 0, 100, C.card).attr('filter', st.url('lift')); const tk = path(tg, 'M-52 4 L-16 40 L56 -40', {stroke: C.crimson, sw: 26});
  const tag = g.append('g'); rr(tag, -215, -38, 430, 76, 38, C.ink); text(tag, 0, 12, 'FACE CLEAR', {font: F.mono, size: 38, weight: 700, color: C.card, anchor: 'middle', track: .06});
  // geometry of each box's flight
  const fl = boxes.map(({x, y, i}) => { const dx = x - FC.x, dy = y - FC.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, th = Math.atan2(dy, dx), r = 1 / Math.sqrt((Math.cos(th) / 330) ** 2 + (Math.sin(th) / 380) ** 2); return {ux, uy, px: FC.x + ux * r * .93, py: FC.y + uy * r * .93, t0: tNo + i * .07, tc: tCov + .1 + i * .08}; });
  const state = T => T < tIt ? 0 : 1;
  return {
    seek(T) {
      dr.seek(T);
      // ---- 5 stamp
      const sq = span(T, tStep, .32), e5 = POP(sq), go = POP(span(T, tHit, .4)), k5 = 1 + (1 - e5) * 1.1;
      if (sq <= 0) big.style('display', 'none'); else { big.style('display', null); xf(big, lerp(540, 190, go), lerp(1010, 610, go) + Math.sin(T * 3) * 6, lerp(k5, .3, go), -6 + (1 - e5) * -7 + go * 8).attr('opacity', clamp(sq * 4).toFixed(3)); }
      ray1.seek(T, tStep, 540, 1010, 8); if (T >= tHit) ray1.node.style('display', 'none'); cf.seek(T, tStep, 540, 1010);
      // ---- button: drops in, is pressed on "make", words pulse
      const press = T >= tMake ? Math.exp(-(T - tMake) * 9) : 0, osc = Math.cos((T - tMake) * 28);
      const out = easeIn(span(T, tIt, .34));
      place(BT, T, {x: 540, y: 1010, t0: tHit, len: .6, mode: 'fall', fy: -620, spin: 10, rot: -3, idle: {ay: 8, ar: 1.4, f: .6}, out: {t: tIt, len: .34, dx: 900, dy: 380, rot: 40}});
      BT.attr('transform', BT.attr('transform') + ` scale(${(1 + .07 * press * osc).toFixed(3)} ${(1 - .13 * press * Math.abs(osc)).toFixed(3)})`);
      wrd.forEach((n, i) => { const q = POP(span(T, WT[i], .3)); const base = [[0, -40], [-265, 130], [95, 135]][i]; xf(n, base[0], base[1], 1 + (1 - q) * .22 * (T >= WT[i] ? 1 : 0), 0); });
      ray2.seek(T, tMake, 540, 1010, 10); if (T >= tIt) ray2.node.style('display', 'none');
      cf2.seek(T, tMake, 540, 1010);
      rip.forEach((r, j) => { const q = span(T, tMake + j * .09, .5); r.attr('r', 40 + q * 520).attr('opacity', q > 0 && q < 1 ? (.7 * (1 - q)).toFixed(3) : 0); });
      tiles.forEach((n, j) => { const t0 = tMake + .03 + j * .09, d = T - t0, side = j % 2 ? 1 : -1; if (d < 0 || d > 1.4) { n.style('display', 'none'); return; } n.style('display', null); const q = POP(clamp(d / .3)); xf(n, 540 + side * (60 + (140 + hash(j, 2) * 170) * d), 1010 - (480 + hash(j, 4) * 300) * d + 1900 * d * d, .35 + .65 * q, side * d * (300 + j * 40)).attr('opacity', 1 - smooth((d - 1.1) / .3)); });
      // ---- face check
      const fq = POP(span(T, tIt, .45)), on = T >= tIt;
      FG.style('display', on ? null : 'none');
      if (on) {
        ring.attr('r', 330 * (.3 + .7 * fq) + 8 * Math.sin(T * 6)).attr('transform', `rotate(${(T * 40).toFixed(1)} ${FC.x} ${FC.y})`).attr('opacity', clamp(fq * 4));
        drawOn(fo, ease(span(T, tIt, .45))); feat.attr('opacity', clamp(POP(span(T, tIt + .2, .3)) * 5).toFixed(3));
        const sc = span(T, tChecks, .55), sy = FC.y - 290 + 580 * smooth(sc); scan.attr('y', sy - 6).attr('opacity', sc > 0 && sc < 1 ? 1 : 0); glow.attr('y', sy - 50).attr('opacity', sc > 0 && sc < 1 ? .35 : 0);
      }
      boxes.forEach(({n, x, y, i}) => {
        const f = fl[i], q = POP(span(T, f.t0, .34));
        if (T < f.t0) { n.style('display', 'none'); return; }
        const appr = clamp((T - (f.tc - .34)) / .34), a2 = appr * appr, rb = span(T, f.tc, .7), rbe = rb * rb;
        const ax = lerp(x, f.px, a2) + Math.sin(T * 5 + i) * 8 * (1 - a2), ay = lerp(y, f.py, a2) + Math.cos(T * 4 + i) * 8 * (1 - a2);
        const px = ax + f.ux * 1100 * rbe, py = ay + f.uy * 1100 * rbe, rot = (i % 2 ? 1 : -1) * (6 * (1 - appr) + rbe * 260) + (rb > 0 ? 0 : (1 - q) * -12);
        if (rb >= 1) { n.style('display', 'none'); return; } n.style('display', null); xf(n, px, py, .4 + .6 * q, rot).attr('opacity', clamp(q * 5));
      });
      // guard ring flashes on every deflection
      let hit = 0; fl.forEach(f => { const d = T - f.tc; if (d > 0 && d < .3) hit = Math.max(hit, 1 - d / .3); }); if (on) ring.attr('stroke-width', 8 + 12 * hit);
      stampSet(chk, T, tFace, 540, 1250, -7); if (T < tFace) chk.attr('opacity', 0);
      const tq = POP(span(T, tFace + .08, .4)); xf(tg, 790, 810, .2 + .8 * tq, (1 - tq) * 30 + Math.sin(T * 3) * 3).attr('opacity', clamp(tq * 5)); tg.style('display', T >= tFace ? null : 'none'); tk.attr('opacity', 1);
      const gq = POP(span(T, tFace + .2, .4)); xf(tag, 540, 1390, .3 + .7 * gq, (1 - gq) * -8).attr('opacity', clamp(gq * 5)); tag.style('display', T >= tFace + .2 ? null : 'none');
    },
    metric(T) { return T < tIt ? {label: 'render', value: T < tMake ? 'READY' : 'MAKING', hot: true} : {label: 'text on face', value: T < tFace ? 'SCANNING' : 'NONE', hot: true}; },
  };
}
