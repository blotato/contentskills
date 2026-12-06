import {C, F, text, rr, circ, path, draw, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, NIGHT, stamp, stampSet, wid, drifters, confetti, easeIn} from '../_b4.js';
import {tf, vis, drawOn, put, shake} from './_fx4.js';
import {camTrack} from './_ed.js';
// Beat 'step4' (23.68-29.50): "Step four, open the preview, watch it play and tap change on any scene you don't like. It fixes it in seconds."
// WORLD: a phone showing the video PREVIEW (scene frames slide past, scrubber, a red CHANGE button) over a long strip of scene cards with a playhead running through them.
// The playhead stops on scene 4, a finger taps CHANGE, the card is marked and crossed out, then flips to a new version while a stopwatch counts to 3 seconds and a SECONDS stamp lands.
// Camera: push into the phone for the tap (with a small tilt), rack down onto the scene strip for the swap, pull back to rest.
const NK = 8, PX = 540, PY = 860, SY = 1240, SXC = i => 60 + i * 160, SEL = 3;
const FW = 296, FH = 350;
// one scene picture in a 296x350 box centred on 0,0 (caller clips)
function art(parent, k) {
  const n = parent.append('g'), bg = [C.paper, C.ink, C.crimson, C.card, C.stone, C.blush][k];
  rr(n, -FW / 2, -FH / 2, FW, FH, 0, bg);
  if (k === 0) { circ(n, 0, -30, 92, C.crimson); rr(n, -100, 100, 200, 22, 11, C.ink); rr(n, -66, 134, 132, 20, 10, C.fog); }
  else if (k === 1) { [0, 1, 2, 3].forEach(j => rr(n, -110 + j * 60, 110 - (40 + j * 52), 46, 40 + j * 52, 8, j === 3 ? C.crimson : C.paper)); rr(n, -124, 118, 248, 8, 4, C.paper); }
  else if (k === 2) { rr(n, -74, -120, 148, 230, 22, C.card); rr(n, -48, -82, 96, 70, 10, C.fog); rr(n, -48, 4, 96, 16, 8, C.ink); rr(n, -48, 34, 60, 16, 8, C.crimson); }
  else if (k === 3) { path(n, 'M0 -130 C100 -130 100 40 0 60 C-100 40 -100 -130 0 -130Z', {stroke: C.ink, sw: 8}); circ(n, -34, -50, 8, C.ink); circ(n, 34, -50, 8, C.ink); path(n, 'M-34 6 Q0 34 34 6', {stroke: C.crimson, sw: 8}); rr(n, -100, 100, 200, 22, 11, C.ink); rr(n, -70, 136, 140, 20, 10, C.crimson); }
  else if (k === 4) { [-110, -55, 0, 55, 110].forEach((y, j) => rr(n, -124, y - 14, 248 - j * 34, 28, 14, j % 2 ? C.crimson : C.ink)); }
  else { for (let j = 0; j < 12; j++) { const an = j / 12 * TAU; path(n, `M ${Math.cos(an) * 50} ${Math.sin(an) * 50 - 30} L ${Math.cos(an) * 120} ${Math.sin(an) * 120 - 30}`, {stroke: C.crimson, sw: 10}); } circ(n, 0, -30, 44, C.ink); rr(n, -100, 120, 200, 22, 11, C.ink); }
  return n;
}
export function build(ctx) {
  const {st, wt} = ctx, w = (s, nth = 0) => wt[wid(ctx, s, nth)], tw = (s, nth = 0) => w(s, nth) - .03, a = ctx.a, b = ctx.b;
  const tStep = tw('step'), tOpen = tw('open'), tPrev = tw('preview'), tWatch = tw('watch'), tPlay = tw('play'), tTap = tw('tap'), tChange = tw('change'), tScene = tw('scene'), tLike = tw('like'), tFix = tw('fixes'), tIt = tw('it', 1), tSec = tw('seconds');
  const cam = camTrack([[a, 0, 0, 1, 0], [tOpen, 0, 0, 1, 0], [tPlay - .28, 0, 0, 1, 0], [tTap + .02, 0, 160, 1.3, -1.2], [tChange + .45, 0, 160, 1.3, -1.2], [tScene - .15, -75, -270, 1.14, .6], [tIt + .25, -75, -270, 1.14, .6], [b - .1, 0, 0, 1, 0]]);
  const g = ctx.g, dr = drifters(g, {n: 16, seed: 5, x0: 40, x1: 1040}), cf = confetti(g, {n: 24, seed: 8});
  const rule = g.append('g'); for (let i = 0; i < 18; i++) rr(rule, i * 60, 1488, 30, 5, 2, C.fog);
  const T0 = tPlay + .05, TEND = tTap - .02, PLEN = SXC(SEL) + 75 - SXC(0);
  const px = T => SXC(0) + PLEN * clamp((T - T0) / (TEND - T0));
  const CLIP = st.uid('s4clip');
  // ---------------- concept 1: big 4 stamp that shrinks into the corner
  const big = g.append('g'), s4 = stamp(big, '4', {size: 380, w: 330});
  // ---------------- phone
  const PHN = g.append('g'), PH = PHN.append('g');
  rr(PH, -170, -296, 340, 620, 54, C.ink, {op: .2}).attr('transform', 'translate(0 14)'); rr(PH, -170, -310, 340, 620, 54, NIGHT.bg, {stroke: '#3A3A42', sw: 6});
  circ(PH, -120, -270, 8, C.crimson); text(PH, -100, -261, 'PREVIEW', {font: F.mono, size: 26, weight: 700, color: NIGHT.ink});
  PH.append('clipPath').attr('id', CLIP).append('rect').attr('x', -FW / 2).attr('y', -FH / 2).attr('width', FW).attr('height', FH);
  const scr = PH.append('g').attr('transform', 'translate(0 -65)'), vclip = scr.append('g').attr('clip-path', `url(#${CLIP})`), frames = Array.from({length: NK}, (_, i) => art(vclip, i % 5)), newFrame = art(vclip, 5);
  const vTag = PH.append('g'); rr(vTag, 40, -228, 100, 40, 20, C.crimson); text(vTag, 90, -200, 'NEW', {font: F.mono, size: 26, weight: 700, color: C.card, anchor: 'middle'});
  const sceneLab = PH.append('g'); rr(sceneLab, -140, -228, 160, 40, 20, C.ink); const slT = text(sceneLab, -60, -200, 'SCENE 1', {font: F.mono, size: 26, weight: 700, color: C.card, anchor: 'middle'});
  rr(PH, -130, 136, 260, 12, 6, NIGHT.line); const fill = rr(PH, -130, 136, 8, 12, 6, C.crimson), dot = circ(PH, -130, 142, 14, C.card, {stroke: C.crimson, sw: 5});
  const playBig = PH.append('g'); circ(playBig, 0, 0, 74, C.crimson).attr('opacity', .95); path(playBig, 'M-22 -36 L40 0 L-22 36 Z', {fill: C.card});
  const btn = PH.append('g'), bb = btn.append('g'); rr(bb, -120, -34, 240, 68, 34, C.ink).attr('transform', 'translate(0 7)'); rr(bb, -120, -34, 240, 68, 34, C.crimson); text(bb, 0, 12, 'CHANGE', {font: F.grot, size: 38, weight: 900, color: C.card, anchor: 'middle', track: .04});
  const rip = [0, 1, 2].map(() => circ(PH, 0, 232, 10, 'none', {stroke: C.crimson, sw: 8}));
  const eye = g.append('g'); circ(eye, 0, 0, 62, C.card, {stroke: C.ink, sw: 6}); path(eye, 'M-38 0 Q0 -32 38 0 Q0 32 -38 0Z', {stroke: C.ink, sw: 6}); circ(eye, 0, 0, 14, C.crimson);
  const fing = g.append('g'); rr(fing, -30, 0, 60, 230, 30, C.card, {stroke: C.ink, sw: 6}); path(fing, 'M-30 120 H30', {stroke: C.fog, sw: 5}); circ(fing, 0, 24, 11, C.fog);
  // ---------------- strip of scene cards + playhead
  const STR = g.append('g'); text(STR, 60, 1214, 'SCENES', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .1}); for (let i = 0; i < 30; i++) rr(STR, i * 50 + 20, 1426, 2, 12, 1, C.rule);
  const cards = Array.from({length: NK}, (_, i) => {
    const c = g.append('g'), k = c.append('g').attr('transform', 'translate(-75 -88)'), cid = st.uid('s4c');
    rr(k, 0, 7, 150, 176, 14, C.ink, {op: .17}); const bd = rr(k, 0, 0, 150, 176, 14, C.card, {stroke: C.ink, sw: 3});
    text(k, 12, 30, 'SCENE ' + (i + 1), {font: F.mono, size: 24, weight: 700, color: C.ink});
    k.append('clipPath').attr('id', cid).append('rect').attr('x', 10).attr('y', 44).attr('width', 130).attr('height', 124).attr('rx', 8);
    const th = k.append('g').attr('clip-path', `url(#${cid})`), tA = th.append('g').attr('transform', `translate(75 106) scale(.46)`);
    const front = art(tA, i % 5); let back = null; if (i === SEL) back = art(tA, 5);
    const hi = rr(k, -5, -5, 160, 186, 18, 'none', {stroke: C.crimson, sw: 7}), cross = i === SEL ? [path(k, 'M 14 48 L 136 164', {stroke: C.crimson, sw: 12}), path(k, 'M 136 48 L 14 164', {stroke: C.crimson, sw: 12})] : null;
    return {c, k, front, back, hi, cross, i, t: tOpen + .12 + i * .07};
  });
  const sel = cards[SEL], tag = g.append('g'); rr(tag, -84, -20, 168, 40, 20, C.crimson); text(tag, 0, 8, 'CHANGE', {font: F.mono, size: 26, weight: 700, color: C.card, anchor: 'middle'});
  const okB = g.append('g'); circ(okB, 0, 0, 34, C.crimson); path(okB, 'M-14 2 L-4 14 L16 -12', {stroke: C.card, sw: 9});
  const PHD = g.append('g'); rr(PHD, -3, -90, 6, 220, 3, C.crimson); path(PHD, 'M -16 -92 H 16 L 0 -70 Z', {fill: C.crimson});
  // ---------------- stopwatch + stamp
  const SW = g.append('g'), swh = SW.append('g'); circ(SW, 0, 8, 100, C.ink, {op: .18}); circ(SW, 0, 0, 100, C.card, {stroke: C.ink, sw: 9}); rr(SW, -16, -142, 32, 28, 6, C.ink); rr(SW, -38, -160, 76, 24, 12, C.crimson);
  for (let j = 0; j < 10; j++) { const an = j / 10 * TAU; path(SW, `M${Math.sin(an) * 78} ${-Math.cos(an) * 78} L${Math.sin(an) * 90} ${-Math.cos(an) * 90}`, {stroke: C.ink, sw: 5}); }
  path(swh, 'M0 10 L0 -72', {stroke: C.crimson, sw: 8}); circ(swh, 0, 0, 10, C.crimson);
  const secs = text(SW, 0, 62, '0.0', {font: F.grot, size: 46, weight: 900, color: C.ink, anchor: 'middle'}); text(SW, 0, 30, 'SEC', {font: F.mono, size: 24, weight: 700, color: C.mute, anchor: 'middle'});
  const stSec = stamp(g, 'SECONDS', {size: 38});
  const val = T => 3 * ease((T - tFix) / (tSec + .12 - tFix));
  const curK = T => Math.min(SEL, Math.floor(((px(T) - SXC(0)) / 160)));
  return {
    cam,
    seek(T) {
      dr.seek(T); cf.seek(T, tStep, 540, 1010);
      // ---- 4 stamp
      const sq = span(T, tStep, .32), e4 = POP(sq), go = POP(span(T, tOpen - .1, .4)), k4 = 1 + (1 - e4) * 1.1;
      if (sq <= 0) big.style('display', 'none'); else { big.style('display', null); xf(big, lerp(540, 110, go), lerp(1000, 640, go) + Math.sin(T * 3) * 6, lerp(k4, .32, go), -6 + (1 - e4) * -7 + go * 8).attr('opacity', clamp(sq * 4).toFixed(3)); }
      // ---- phone
      put(PHN, T, tOpen, {x: PX, y: PY, fy: -620, frot: -14, rot: -1, from: .5, len: .5, ph: 1, amp: 6, irot: 1});
      const u = clamp((px(T) - SXC(0)) / 160, 0, 99), kk = Math.floor(u), pos = T < T0 ? 0 : kk + POP(clamp((u - kk - .5) / .5));
      const swapped = T >= tFix;
      frames.forEach((f, i) => { let d = i - pos; xf(f, d * (FW + 4), 0, 1, 0).attr('display', i === SEL && swapped ? 'none' : (Math.abs(d) < 1.05 && i < SEL + 1 ? null : 'none')); });
      xf(newFrame, 0, 0, 1, 0).attr('display', swapped ? null : 'none'); const nq = POP(span(T, tFix, .4)); newFrame.attr('opacity', clamp(nq * 3)); xf(newFrame, 0, (1 - nq) * -40, 1, 0);
      const vq = POP(span(T, tFix + .12, .3)); xf(vTag, 90 * (1 - vq), 0, vq, 0); vTag.attr('transform', `translate(${(90 * (1 - vq)).toFixed(1)} -208) scale(${vq.toFixed(3)}) translate(-90 208)`); vTag.attr('opacity', swapped ? 1 : 0);
      slT.text('SCENE ' + (swapped ? SEL + 1 : curK(T) + 1)); sceneLab.attr('opacity', T >= T0 - .1 ? 1 : 0);
      const bq0 = POP(span(T, tPrev, .36)), pf = T < T0 ? 1 : 1 - clamp((T - T0) / .2);
      xf(playBig, 0, -65, (.3 + .7 * bq0) * (.4 + .6 * pf), (1 - bq0) * -40).attr('opacity', pf > 0 ? clamp(bq0 * 5) : 0);
      const pr = T < T0 ? 0 : clamp((px(T) - SXC(0)) / (SXC(NK - 1) + 150 - SXC(0)) * 2.4); fill.attr('width', Math.max(.01, 260 * Math.min(1, pr + (T >= tFix ? .06 : 0)))); xf(dot, -130 + 260 * Math.min(1, pr + (T >= tFix ? .06 : 0)), 142, 1 + .2 * Math.sin(T * 14), 0);
      const bq = POP(span(T, tTap - .05, .34)), press = T >= tChange ? Math.exp(-(T - tChange) * 11) : 0, sqz = 1 - .16 * press * Math.cos((T - tChange) * 30);
      xf(btn, 0, 220 + 6 * press, (.2 + .8 * bq) * (1 + .1 * press), 0); btn.attr('opacity', clamp(bq * 5)); bb.attr('transform', `scale(${(1 + .08 * press).toFixed(3)} ${sqz.toFixed(3)})`);
      rip.forEach((r, j) => { const q = span(T, tChange + j * .1, .55); r.attr('cy', 220).attr('r', 20 + q * 150).attr('opacity', q > 0 && q < 1 ? (.75 * (1 - q)).toFixed(3) : 0); });
      // phone group follows the phone's own idle: ripples/button live inside PH so they move with it
      PH.attr('transform', null);
      const ev = POP(span(T, tWatch, .38)); xf(eye, 860, 740 + Math.sin(T * 4) * 10, .3 + .7 * ev, Math.sin(T * 3) * 6).attr('opacity', T >= tWatch && T < tTap ? 1 : 0);
      // finger
      const fq = POP(span(T, tTap, .3)), leave = easeIn(span(T, tChange + .3, .3)), tapDip = 14 * press;
      if (T < tTap || leave >= 1) fing.style('display', 'none'); else { fing.style('display', null); const gx = PX + 10 + 6 * Math.sin(T * 9), gy = PY + 220 + 8 + tapDip; xf(fing, lerp(960, gx, fq) + leave * 500, lerp(1560, gy, fq) + leave * 500, 1, lerp(-30, -12, fq) - leave * 20); }
      // ---- strip
      const sqs = POP(span(T, tOpen + .05, .4)); STR.attr('opacity', clamp(sqs * 5));
      cards.forEach(c => {
        const wob = c.i === SEL && T >= tLike ? Math.sin((T - tLike) * 38) * 5 * Math.exp(-(T - tLike) * 8) : 0;
        const th = c.i === SEL ? Math.PI * POP(span(T, tFix, .4)) : 0, cs = Math.cos(th);
        put(c.c, T, c.t, {x: SXC(c.i) + 75 + wob, y: SY + 88, fy: 360, frot: c.i % 2 ? 20 : -20, from: .4, len: .3, ph: c.i, amp: 3.5, irot: .8});
        if (c.i === SEL && T >= c.t) { const t0 = c.c.attr('transform') || ''; c.c.attr('transform', t0 + ` scale(${Math.max(.001, Math.abs(cs)).toFixed(3)} 1)`); c.front.attr('display', th < Math.PI / 2 ? null : 'none'); c.back.attr('display', th >= Math.PI / 2 ? null : 'none'); }
        const here = T >= T0 && T < tChange - .02 && curK(T) === c.i, isSel = c.i === SEL && T >= tChange;
        c.hi.attr('opacity', here || isSel ? (here ? .9 : (swapped ? 0 : 1)) : 0);
        if (c.cross) { drawOn(c.cross[0], ease(span(T, tLike, .2))); drawOn(c.cross[1], ease(span(T, tLike + .1, .2))); const hide = swapped ? 0 : 1; c.cross.forEach(x => x.attr('opacity', hide * (+x.attr('opacity') || 0))); }
      });
      const phq = POP(span(T, T0, .3)), ph = px(T); xf(PHD, ph, SY + 88, 1, 0).attr('opacity', T >= T0 && T < tChange + .3 ? clamp(phq * 5) : 0); PHD.attr('transform', `translate(${ph.toFixed(1)} ${SY + 88}) scale(${phq.toFixed(3)})`);
      const tq = POP(span(T, tChange + .05, .32)); xf(tag, SXC(SEL) + 75, 1200, tq, 0).attr('opacity', swapped ? 0 : clamp(tq * 5));
      const oq = POP(span(T, tFix + .2, .36)); xf(okB, SXC(SEL) + 150, SY + 4, oq * .8, 0).attr('opacity', oq > 0 ? 1 : 0);
      // ---- stopwatch
      const sq2 = POP(span(T, tFix - .05, .38)), v = val(T);
      if (T < tFix - .05) SW.style('display', 'none'); else { SW.style('display', null); xf(SW, 885, 1080 + Math.sin(T * 3.4) * 6, (.3 + .7 * sq2) * .96, (1 - sq2) * 30 + Math.sin(T * 2.2) * 2).attr('opacity', clamp(sq2 * 5)); }
      swh.attr('transform', `rotate(${(v / 5 * 360).toFixed(1)})`); secs.text(v.toFixed(1));
      stampSet(stSec, T, tSec, 885, 940, -6); if (T < tSec) stSec.attr('opacity', 0);
    },
    metric(T) { return T < tFix ? {label: 'preview', value: T < T0 ? 'LOADING' : T < tTap ? 'PLAYING' : 'CHANGE'} : {label: 'fix time', value: `${val(T).toFixed(1)}s`, hot: true}; },
  };
}
