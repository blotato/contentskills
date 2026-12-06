import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, smooth, hash, measure, POP, lerp, TAU, stamp, stampSet} from '../_sig.js';
import {wid, zoneG, drifters, confetti, scribbleD} from '../_b4.js';
import {tf, vis, put, drawOn, inQ} from './_fx4.js';
// BEAT "step2" (13.96-18.62): "Step two, tell it what you want, a topic, a script, or a clip of you talking straight to your phone."
// concept 1: a giant "2" badge slams in with a sunburst and confetti, then hops into the corner while an input bar types "tell it what you want"
// concept 2: three input cards, each pushing the previous one out to a heap in the corner: TOPIC (sticky note scribble), SCRIPT (a page that types)
// concept 3: CLIP, a tilted phone with a live waveform and a recording dot, YOU tag + arrow, red ring on "phone"
const MAIN = {x: 540, y: 1100};
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = zoneG(st, g), tw = (s, k = 0) => wt[wid(ctx, s, k)] - .03;
  const tTell = tw('tell'), tTopic = tw('topic'), tScript = tw('script'), tClip = tw('clip'), tYou = tw('you', 1), tStr = tw('straight'), tPhone = tw('phone');
  const bg = drifters(n, {n: 14, seed: 9}), cf = confetti(n, {n: 26, seed: 4}), conf2 = confetti(n, {n: 18, seed: 8, spd: 520});
  // ---- the heap corners (parked cards) sit behind
  // ---- "2" badge
  const BD = n.append('g'), ray = BD.append('g'), RAYN = 12;
  for (let i = 0; i < RAYN; i++) { const an = i * TAU / RAYN; path(ray, `M 0 0 L ${Math.cos(an) * 330} ${Math.sin(an) * 330} L ${Math.cos(an + .26) * 330} ${Math.sin(an + .26) * 330} Z`, {fill: C.blush, op: .75}); }
  const face = BD.append('g'); circ(face, 0, 12, 190, C.ink, {op: .15}); circ(face, 0, 0, 190, C.card, {stroke: C.crimson, sw: 10}); circ(face, 0, 0, 160, null, {stroke: C.crimson, sw: 3});
  text(face, 0, 118, '2', {font: F.grot, size: 340, weight: 900, color: C.crimson, anchor: 'middle'}); text(face, 0, -112, 'STEP', {font: F.mono, size: 34, weight: 700, color: C.ink, anchor: 'middle', track: .3});
  // ---- input bar
  const IB = n.append('g'); rr(IB, -380, 6, 760, 96, 48, C.ink, {op: .15}); rr(IB, -380, 0, 760, 96, 48, C.card, {stroke: C.fog, sw: 3});
  const typedT = text(IB, -340, 63, '', {font: F.grot, size: 44, weight: 600, color: C.ink}), cur = rr(IB, -340, 22, 6, 52, 3, C.crimson);
  const snd = IB.append('g'); circ(snd, 332, 48, 34, C.crimson); path(snd, 'M 318 48 H 346 M 336 36 L 348 48 L 336 60', {stroke: C.card, sw: 7});
  const PH = ['tell', 'it', 'what', 'you', 'want'], full = PH.join(' '), chars = [];
  PH.forEach((w, j) => { const t0 = tw(w) - (j === 0 ? 0 : 0), t1 = j < PH.length - 1 ? tw(PH[j + 1]) : tClip - .55; const dur = Math.min(.42, t1 - t0) * .95; for (let c = (j ? -1 : 0); c < w.length; c++) chars.push(t0 + dur * (c + 1) / (w.length + 1)); });
  // ---- TOPIC sticky note
  const TP = n.append('g'), tpi = TP.append('g'); rr(tpi, -250, -214, 500, 460, 10, C.ink, {op: .16}); rr(tpi, -250, -230, 500, 460, 10, C.blush); rr(tpi, -80, -258, 160, 44, 6, C.card, {op: .85});
  text(tpi, -208, -112, 'TOPIC', {font: F.grot, size: 100, weight: 900, color: C.ink});
  const sq1 = path(tpi, 'M -208 -78 q 28 -34 56 0 t 56 0 t 56 0 t 56 0 t 56 0 t 56 0 t 56 0', {stroke: C.crimson, sw: 9});
  const sc1 = path(tpi, 'M ' + scribbleD(150, 92, 3).slice(2), {stroke: C.ink, sw: 6}).attr('transform', 'translate(0 68)'); text(tpi, 0, 84, 'your idea', {font: F.grot, size: 50, weight: 700, color: C.ink, anchor: 'middle'});
  const st1 = path(tpi, 'M 170 -150 l 12 -30 l 12 30 l 30 6 l -24 20 l 8 32 l -26 -18 l -26 18 l 8 -32 l -24 -20 z', {stroke: C.crimson, sw: 6}).attr('transform', 'translate(0 120) scale(.9)');
  // ---- SCRIPT page
  const SP = n.append('g'), spi = SP.append('g'); rr(spi, -260, -274, 520, 580, 16, C.ink, {op: .14}); rr(spi, -260, -290, 520, 580, 16, C.card, {stroke: C.fog, sw: 3});
  text(spi, -222, -196, 'SCRIPT', {font: F.grot, size: 80, weight: 900, color: C.crimson}); path(spi, 'M -222 -164 H 222', {stroke: C.ink, sw: 4});
  const LW = [430, 380, 430, 300, 410, 350, 220], bars = LW.map((w, i) => ({r: rr(spi, -222, -120 + i * 58, w, 26, 13, i === 0 ? C.crimson : C.ink, {op: .8}), w, i}));
  const scur = rr(spi, -222, -124, 8, 34, 3, C.crimson);
  // ---- CLIP phone
  const PN = n.append('g'), pni = PN.append('g'); rr(pni, -170, -300, 340, 640, 54, C.ink, {op: .2}).attr('transform', 'translate(0 16)'); rr(pni, -170, -310, 340, 640, 54, NIGHT.bg, {stroke: NIGHT.line, sw: 5}); rr(pni, -50, -292, 100, 24, 12, NIGHT.bg2);
  text(pni, 0, -190, 'CLIP', {font: F.grot, size: 72, weight: 900, color: NIGHT.ink, anchor: 'middle'});
  const rec = circ(pni, -110, -246, 14, C.crimson), tmr = text(pni, 0, 238, '00:00', {font: F.mono, size: 40, weight: 500, color: NIGHT.ink, anchor: 'middle'}); text(pni, -86, -234, 'REC', {font: F.mono, size: 28, weight: 700, color: C.crimson});
  const WV = Array.from({length: 17}, (_, i) => rr(pni, -128 + i * 16, -10, 10, 40, 5, i % 4 === 3 ? NIGHT.ink : C.crimson));
  rr(pni, -120, 250, 240, 12, 6, NIGHT.line); const tprog = rr(pni, -120, 250, 8, 12, 6, C.crimson);
  // ---- YOU tag, arrow, ring
  const YT = n.append('g'); rr(YT, -90, 6, 180, 80, 40, C.ink, {op: .2}); rr(YT, -90, 0, 180, 80, 40, C.ink); text(YT, 0, 56, 'YOU', {font: F.grot, size: 46, weight: 900, color: C.card, anchor: 'middle', track: .06});
  const arr = path(n, 'M 250 905 Q 300 840 372 905', {stroke: C.crimson, sw: 9}), arh = path(n, 'M 350 880 L 376 908 L 342 916', {stroke: C.crimson, sw: 9});
  const ring = path(n, 'M ' + scribbleD(235, 385, 2).slice(2), {stroke: C.crimson, sw: 10}), rec2 = n.append('g'); const rs = stamp(rec2, 'RECORDING', {size: 56});
  const typedAt = T => chars.filter(t => T >= t).length;
  // a card goes main -> parked with a spring (overshoots), enters from an offset
  function card(node, T, tIn, tOut, o) {
    const q = span(T, tIn, .38), e = POP(q), u = POP(span(T, tOut, .42));
    const x = o.x + (1 - e) * o.fx + (o.px - o.x) * u, y = o.y + (1 - e) * o.fy + (o.py - o.y) * u, s = (o.s ?? 1) * (.3 + .7 * e) * (1 + (o.ps - 1) * u), r = o.rot + (1 - e) * o.frot + (o.prot - o.rot) * u + Math.sin(T * 1.9 + o.ph) * 1.6 * (1 - u * .8);
    tf(node, x, y + Math.sin(T * 1.6 + o.ph) * 7 * (1 - u), s, s, r); vis(node, clamp(q * 6)); return q;
  }
  return {
    seek(T) {
      bg.seek(T); cf.seek(T, a - .02, 540, 1030); conf2.seek(T, tTopic, 540, 1000);
      // badge: slam, then hop to the corner
      const q = span(T, a - .06, .4), e = POP(q), u = POP(span(T, tTell - .08, .4));
      tf(BD, lerp(540, 140, u), lerp(1020, 668, u), lerp(.35 + .65 * e, .3, u), lerp(.35 + .65 * e, .3, u), lerp(-12 * (1 - e) - 3, 8, u)); vis(BD, clamp(q * 6));
      tf(ray, 0, 0, 1, 1, T * 20); ray.attr('opacity', (1 - clamp(u * 2.5)).toFixed(3));
      // input bar
      const iq = span(T, tTell - .08, .4), ie = POP(iq), k = typedAt(T); const bu = POP(span(T, tTopic - .12, .4)), bs = lerp(1.18, 1, bu); tf(IB, 640 + (1 - ie) * 500 - 100 * (1 - bu) + (1 - bu) * Math.sin(T * 2.5) * 8, lerp(1010, 670, bu), (.5 + .5 * ie) * bs, (.5 + .5 * ie) * bs, (1 - ie) * 6 + (1 - bu) * Math.sin(T * 2) * 1.5); vis(IB, clamp(iq * 6));
      typedT.text(full.slice(0, k)); const w = measure(full.slice(0, k), 44, {font: F.grot, weight: 600}); cur.attr('x', -338 + w + 4).attr('opacity', Math.floor(T * 5) % 2 === 0 || k < full.length ? 1 : .3);
      const sp = POP(span(T, tTopic - .2, .3)); tf(snd, 0, 0, 1 + .22 * Math.sin(sp * Math.PI), 1 + .22 * Math.sin(sp * Math.PI), 0).attr('transform', `translate(${332 * (1 - (1 + .22 * Math.sin(sp * Math.PI)))} ${48 * (1 - (1 + .22 * Math.sin(sp * Math.PI)))}) scale(${1 + .22 * Math.sin(sp * Math.PI)})`);
      // TOPIC
      card(TP, T, tTopic, tScript, {...MAIN, fx: 0, fy: -520, frot: 40, rot: -5, ps: .5, px: 190, py: 1370, prot: -16, ph: 0});
      drawOn(sq1, ease(span(T, tTopic + .12, .35))); drawOn(sc1, ease(span(T, tTopic + .3, .4))); drawOn(st1, ease(span(T, tTopic + .5, .3)));
      // SCRIPT
      const sq = card(SP, T, tScript, tClip, {...MAIN, fx: 760, fy: 0, frot: -30, rot: 3, ps: .45, px: 800, py: 1380, prot: 13, ph: 2});
      bars.forEach(({r, w, i}) => { const p = clamp((T - (tScript + .12 + i * .09)) / .2); r.attr('width', Math.max(.01, w * p)); }); const ci = Math.min(6, Math.max(0, Math.floor((T - tScript - .12) / .09)));
      scur.attr('x', -222 + LW[ci] * clamp((T - (tScript + .12 + ci * .09)) / .2) + 6).attr('y', -124 + ci * 58).attr('opacity', T < tClip && Math.floor(T * 6) % 2 === 0 ? 1 : 0);
      // CLIP phone
      card(PN, T, tClip, 99, {...MAIN, y: 1090, fx: 0, fy: 700, frot: -30, rot: -8, ps: 1, px: MAIN.x, py: 1090, prot: -8, ph: 4, s: 1});
      const ph2 = Math.max(0, T - tClip), hold = Math.sin(T * 2.4) * 2.5; PN.attr('transform', PN.attr('transform')); WV.forEach((r, i) => { const hh = 28 + 120 * Math.abs(Math.sin(T * 8 + i * .8) * Math.cos(T * 3.1 + i * .37)); r.attr('y', -hh / 2).attr('height', hh); });
      rec.attr('opacity', Math.floor(T * 3.4) % 2 ? .25 : 1); tmr.text('00:' + String(Math.floor(3 + ph2 * 1.7)).padStart(2, '0')); tprog.attr('width', 8 + 230 * clamp(ph2 / 2.4));
      // YOU, arrow, ring, REC stamp
      const yq = span(T, tYou - .05, .38), ye = POP(yq); tf(YT, 170 + (1 - ye) * -240, 940 + (1 - ye) * 100, .3 + .7 * ye, .3 + .7 * ye, -7 + (1 - ye) * -40 + Math.sin(T * 2.2) * 2); vis(YT, clamp(yq * 6));
      drawOn(arr, ease(span(T, tStr, .3))); const hq = POP(span(T, tStr + .2, .25)); arh.attr('opacity', T > tStr + .2 ? 1 : 0).attr('transform', `translate(${376 * (1 - hq)} ${908 * (1 - hq)}) scale(${hq})`);
      drawOn(ring, ease(span(T, tPhone, .35))); stampSet(rs, T, tPhone + .1, 760, 1380, -8);
    },
    metric(T) { return {label: 'input', value: T >= tClip ? 'clip' : T >= tScript ? 'script' : T >= tTopic ? 'topic' : '...', hot: T >= tPhone}; },
  };
}
