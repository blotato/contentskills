import {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, NIGHT, stamp, stampSet, wid, zoneG, place, confetti, drifters, easeIn} from '../_b4.js';
import {tf, vis, drawOn} from './_fx4.js';
// Beat 'step4' (23.68-29.50): "Step four, open the preview, watch it play and tap change on any scene you don't like. It fixes it in seconds."
// concept 1: a big red 4 stamp slams in with a confetti burst, then shrinks into the corner as a badge.
// concept 2: a phone falls in and plays the preview (scene frames slide past, a progress bar fills, thumbs tumble out of the sides); a finger taps a red CHANGE button (squash + ripple).
// concept 3: the phone is whipped away, the scene being played is pulled out as a big card, crossed out, then FLIPS to a new version while a stopwatch ticks to a few seconds.
const NF = 6, PER = .42;
// art for one scene frame, drawn in a 440 x 510 box centred on 0,0 (clip is applied by the caller)
function art(parent, i) {
  const n = parent.append('g'), W = 440, H = 510, k = i % NF;
  const bg = [C.paper, C.ink, C.crimson, C.card, C.stone, C.paper][k];
  rr(n, -W / 2, -H / 2, W, H, 0, bg);
  if (k === 0) { circ(n, 0, -40, 140, C.crimson); rr(n, -150, 140, 300, 26, 13, C.ink); rr(n, -100, 184, 200, 26, 13, C.fog); }
  else if (k === 1) { [0, 1, 2, 3].forEach(j => rr(n, -170 + j * 90, 130 - (60 + j * 62), 70, 60 + j * 62, 10, j === 3 ? C.crimson : C.paper)); rr(n, -190, 140, 380, 10, 5, C.paper); }
  else if (k === 2) { rr(n, -110, -170, 220, 340, 30, C.card); rr(n, -70, -120, 140, 100, 14, C.fog); rr(n, -70, 0, 140, 24, 12, C.ink); rr(n, -70, 44, 90, 24, 12, C.crimson); }
  else if (k === 3) { path(n, 'M0 -190 C150 -190 150 60 0 90 C-150 60 -150 -190 0 -190Z', {stroke: C.ink, sw: 10}); circ(n, -50, -70, 12, C.ink); circ(n, 50, -70, 12, C.ink); path(n, 'M-50 10 Q0 50 50 10', {stroke: C.crimson, sw: 10}); rr(n, -150, 150, 300, 30, 15, C.ink); rr(n, -110, 200, 220, 30, 15, C.crimson); }
  else if (k === 4) { [-160, -80, 0, 80, 160].forEach((y, j) => rr(n, -190, y - 20, 380 - j * 50, 40, 20, j % 2 ? C.crimson : C.ink)); }
  else { circ(n, -80, -60, 80, C.ink); circ(n, 80, 40, 110, C.crimson); rr(n, -190, 160, 380, 20, 10, C.ink); }
  rr(n, -200, -H / 2 + 18, 170, 44, 22, k === 1 || k === 2 ? C.card : C.ink);
  text(n, -115, -H / 2 + 49, `SCENE ${k + 1}`, {font: F.mono, size: 26, weight: 700, color: k === 1 || k === 2 ? C.ink : C.card, anchor: 'middle'});
  return n;
}
export function build(ctx) {
  const {st, wt} = ctx, w = (s, nth = 0) => wt[wid(ctx, s, nth)], tw = (s, nth = 0) => w(s, nth) - .03;
  const tStep = tw('step'), tOpen = tw('open'), tPrev = tw('preview'), tWatch = tw('watch'), tPlay = tw('play'), tTap = tw('tap'), tChange = tw('change'), tScene = tw('scene'), tLike = tw('like'), tFix = tw('fixes'), tIt = tw('it', 1), tSec = tw('seconds');
  const T0 = tPlay + .3, pick = Math.floor((tScene - T0) / PER) % NF;
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 12, seed: 5}), cf = confetti(g, {n: 26, seed: 8});
  const CLIP = st.uid('s4clip');

  // ---------------- concept 1: the 4 stamp
  const big = g.append('g'), s4 = stamp(big, '4', {size: 380, w: 330});
  // ---------------- concept 2: the phone
  const PH = g.append('g'), eye = g.append('g'), thumbs = Array.from({length: 7}, (_, j) => { const n = g.append('g'); rr(n, -62, -80, 124, 160, 14, C.card, {stroke: C.ink, sw: 4}); rr(n, -50, -68, 100, 90, 8, [C.crimson, C.ink, C.fog][j % 3]); rr(n, -50, 36, 70, 14, 7, C.ink); rr(n, -50, 58, 46, 12, 6, C.fog); return n; });
  rr(PH, -250, -420, 500, 840, 64, NIGHT.bg, {stroke: '#3A3A42', sw: 6}).attr('filter', st.url('lift'));
  text(PH, 0, -366, 'PREVIEW', {font: F.mono, size: 30, weight: 700, color: NIGHT.ink, anchor: 'middle'}); circ(PH, -150, -377, 8, C.crimson);
  PH.append('clipPath').attr('id', CLIP).append('rect').attr('x', -220).attr('y', -330).attr('width', 440).attr('height', 510);
  const scr = PH.append('g').attr('clip-path', `url(#${CLIP})`).attr('transform', 'translate(0 -75)'), frames = Array.from({length: NF}, (_, i) => art(scr, i));
  rr(PH, -220, 208, 440, 16, 8, NIGHT.line); const fill = rr(PH, -220, 208, 440, 16, 8, C.crimson), dot = circ(PH, -220, 216, 15, C.card, {stroke: C.crimson, sw: 5});
  const play = PH.append('g'); circ(play, 0, 0, 90, C.crimson).attr('opacity', .95); path(play, 'M-28 -44 L50 0 L-28 44 Z', {fill: C.card});
  const btn = PH.append('g'), bb = btn.append('g'); rr(bb, -175, -46, 350, 92, 46, C.ink).attr('transform', 'translate(0 8)'); rr(bb, -175, -46, 350, 92, 46, C.crimson); text(bb, 0, 16, 'CHANGE', {font: F.grot, size: 46, weight: 900, color: C.card, anchor: 'middle', track: .04});
  const rip = [0, 1, 2].map(() => circ(PH, 0, 330, 10, 'none', {stroke: C.crimson, sw: 8}));
  const fing = g.append('g'); rr(fing, -30, 0, 60, 230, 30, C.card, {stroke: C.ink, sw: 6}).attr('filter', st.url('lift')); path(fing, 'M-30 120 H30', {stroke: C.fog, sw: 5}); circ(fing, 0, 24, 11, C.fog);
  // eye icon: "watch"
  circ(eye, 0, 0, 84, C.card, {stroke: C.ink, sw: 6}).attr('filter', st.url('lift')); path(eye, 'M-54 0 Q0 -46 54 0 Q0 46 -54 0Z', {stroke: C.ink, sw: 7}); circ(eye, 0, 0, 20, C.crimson);
  // ---------------- concept 3: pulled-out scene card, flip, stopwatch
  const CD = g.append('g'), FA = CD.append('g'), FB = CD.append('g'), CP = st.uid('s4card');
  rr(FA, -300, -380, 600, 760, 40, C.card).attr('filter', st.url('lift')); rr(FB, -300, -380, 600, 760, 40, C.card).attr('filter', st.url('lift'));
  [FA, FB].forEach(f => f.append('clipPath').attr('id', f === FA ? CP + 'a' : CP + 'b').append('rect').attr('x', -270).attr('y', -350).attr('width', 540).attr('height', 626).attr('rx', 18));
  const aa = FA.append('g').attr('clip-path', `url(#${CP}a)`), ab = FB.append('g').attr('clip-path', `url(#${CP}b)`);
  art(aa, pick).attr('transform', 'translate(0 -37) scale(1.227)'); art(ab, (pick + 3) % NF).attr('transform', 'translate(0 -37) scale(1.227)');
  text(FA, -262, 346, `SCENE ${pick + 1}`, {font: F.grot, size: 44, weight: 800, color: C.ink}); text(FA, 262, 346, 'v1', {font: F.mono, size: 34, weight: 700, color: C.mute, anchor: 'end'});
  text(FB, -262, 346, `SCENE ${pick + 1}`, {font: F.grot, size: 44, weight: 800, color: C.ink}); text(FB, 262, 346, 'v2 NEW', {font: F.mono, size: 34, weight: 700, color: C.crimson, anchor: 'end'});
  const x1 = path(FA, 'M-250 -330 L250 250', {stroke: C.crimson, sw: 20}), x2 = path(FA, 'M250 -330 L-250 250', {stroke: C.crimson, sw: 20});
  const ok = FB.append('g'); circ(ok, 0, 0, 74, C.crimson); path(ok, 'M-34 4 L-8 32 L38 -26', {stroke: C.card, sw: 20});
  const SW = g.append('g'), swh = SW.append('g'); circ(SW, 0, 0, 135, C.card, {stroke: C.ink, sw: 12}).attr('filter', st.url('lift')); rr(SW, -22, -190, 44, 38, 8, C.ink); rr(SW, -50, -214, 100, 30, 14, C.crimson);
  for (let j = 0; j < 10; j++) { const an = j / 10 * TAU; path(SW, `M${Math.sin(an) * 108} ${-Math.cos(an) * 108} L${Math.sin(an) * 124} ${-Math.cos(an) * 124}`, {stroke: C.ink, sw: 6}); }
  path(swh, 'M0 14 L0 -100', {stroke: C.crimson, sw: 10}); circ(swh, 0, 0, 14, C.crimson);
  const secs = text(SW, 0, 78, '0.0', {font: F.grot, size: 62, weight: 900, color: C.ink, anchor: 'middle'}); text(SW, 0, 42, 'SEC', {font: F.mono, size: 26, weight: 700, color: C.mute, anchor: 'middle'});
  const stSec = stamp(g, 'SECONDS', {size: 38});
  const val = T => 3 * ease((T - tIt) / (tSec + .05 - tIt));

  return {
    seek(T) {
      dr.seek(T);
      // ---- 4 stamp: slam, then shrink to the corner badge
      const sq = span(T, tStep, .32), e4 = POP(sq), go = POP(span(T, tOpen, .4)), k4 = 1 + (1 - e4) * 1.1;
      if (sq <= 0) big.style('display', 'none'); else { big.style('display', null); xf(big, lerp(540, 190, go), lerp(1010, 610, go) + Math.sin(T * 3) * 6, lerp(k4, .3, go), -6 + (1 - e4) * -7 + go * 8).attr('opacity', clamp(sq * 4).toFixed(3)); }
      cf.seek(T, tStep, 540, 1010);
      // ---- phone
      place(PH, T, {x: 540, y: 1030, t0: tOpen, len: .75, mode: 'fall', fy: -640, spin: -14, rot: -2, idle: {ay: 10, ar: 2, f: .5}, out: {t: tScene, len: .34, dx: -950, dy: 240, rot: -30}});
      const u = (T - T0) / PER, kk = Math.floor(Math.max(0, u)), pos = T < T0 ? 0 : kk + POP(clamp((u - kk - .5) / .5));
      frames.forEach((f, i) => { let d = (i - pos) % NF; if (d < -1.5) d += NF; if (d > NF - 1.5) d -= NF; xf(f, d * 450, 0, 1, 0).attr('display', Math.abs(d) < 1.05 ? null : 'none'); });
      const pq = POP(span(T, tPlay, .36)), pf = 1 - clamp((T - tPlay - .22) / .3);
      xf(play, 0, -75, (.3 + .7 * pq) * (.4 + .6 * pf), (1 - pq) * -40).attr('opacity', pf > 0 ? clamp(pq * 5) : 0);
      const pr = T < T0 ? 0 : clamp((T - T0) / (tScene - T0)); fill.attr('width', Math.max(.01, 440 * pr)); xf(dot, -220 + 440 * pr, 216, 1 + .2 * Math.sin(T * 14), 0);
      const bq = POP(span(T, tTap, .34)), press = T >= tChange ? Math.exp(-(T - tChange) * 11) : 0, sqz = 1 - .16 * press * Math.cos((T - tChange) * 30);
      xf(btn, 0, 330 + 6 * press, (.2 + .8 * bq) * (1 + .1 * press), 0); btn.attr('opacity', clamp(bq * 5)); bb.attr('transform', `scale(${(1 + .08 * press).toFixed(3)} ${sqz.toFixed(3)})`);
      rip.forEach((r, j) => { const q = span(T, tChange + j * .1, .55); r.attr('r', 20 + q * 230).attr('opacity', q > 0 && q < 1 ? (.75 * (1 - q)).toFixed(3) : 0); });
      // finger: swoops in from the bottom right, taps at 'change', stays pressed a beat and slips away
      const fq = POP(span(T, tTap, .3)), leave = easeIn(span(T, tChange + .3, .3)), tapDip = 14 * press;
      if (T < tTap || leave >= 1) fing.style('display', 'none'); else { fing.style('display', null); const gx = 540 - 20 + 6 * Math.sin(T * 9), gy = 1030 + 330 + 8 + tapDip; xf(fing, lerp(960, gx, fq) + leave * 500, lerp(1700, gy, fq) + leave * 600, 1, lerp(-30, -12, fq) - leave * 20); }
      xf(eye, 860, 740 + Math.sin(T * 4) * 12, .3 + .7 * POP(span(T, tWatch, .38)), Math.sin(T * 3) * 6).attr('opacity', T >= tWatch ? 1 : 0); if (T >= tScene) eye.style('display', 'none'); else eye.style('display', null);
      thumbs.forEach((n, j) => { const t0 = T0 + (j + 1) * PER, side = j % 2 ? 1 : -1, d = T - t0; if (d < 0 || d > 1.1 || t0 > tScene) { n.style('display', 'none'); return; } n.style('display', null); const q = POP(clamp(d / .3)); xf(n, 540 + side * (230 + 330 * d), 960 - 520 * d + 1700 * d * d, .3 + .7 * q, side * d * 420).attr('opacity', 1 - smooth((d - .8) / .3)); });
      // ---- pulled-out card: pop, wobble, cross-out, flip to the new version, slide left for the stopwatch
      const cq = POP(span(T, tScene, .4)), slideX = POP(span(T, tIt, .4)), wob = T >= tLike ? Math.sin((T - tLike) * 38) * 6 * Math.exp(-(T - tLike) * 8) : 0;
      const th = Math.PI * POP(span(T, tFix, .4)), c = Math.cos(th), sc = (.5 + .5 * cq) * (1 - .2 * slideX);
      if (T < tScene) CD.style('display', 'none'); else { CD.style('display', null); xf(CD, lerp(540, 400, slideX) + wob, lerp(1030, 1020, cq) + Math.sin(T * 2.6) * 9, sc, -4 + 5 * slideX + (1 - cq) * -8 + Math.sin(T * 1.9) * 1.6); CD.attr('opacity', clamp(cq * 5)); }
      tf(FA, 0, 0, Math.max(.001, c), 1, 0); vis(FA, th < Math.PI / 2 ? 1 : 0); tf(FB, 0, 0, Math.max(.001, -c), 1, 0); vis(FB, th >= Math.PI / 2 ? 1 : 0);
      drawOn(x1, ease(span(T, tLike, .2))); drawOn(x2, ease(span(T, tLike + .1, .2)));
      xf(ok, 160, -190 + 0, .01 + POP(span(T, tFix + .2, .36)), 0); if (T < tFix + .2) ok.style('display', 'none'); else ok.style('display', null);
      // ---- stopwatch
      const sq2 = POP(span(T, tIt, .38)), v = val(T);
      if (T < tIt) SW.style('display', 'none'); else { SW.style('display', null); xf(SW, 800, 1010 + Math.sin(T * 3.4) * 8, .3 + .7 * sq2, (1 - sq2) * 30 + Math.sin(T * 2.2) * 2).attr('opacity', clamp(sq2 * 5)); }
      swh.attr('transform', `rotate(${(v / 5 * 360).toFixed(1)})`); secs.text(v.toFixed(1));
      stampSet(stSec, T, tSec, 790, 1245, -6); if (T < tSec) stSec.attr('opacity', 0);
    },
    metric(T) { return T < tIt ? {label: 'preview', value: T < tPlay ? 'LOADING' : 'PLAYING'} : {label: 'fix time', value: `${val(T).toFixed(1)}s`, hot: true}; },
  };
}
