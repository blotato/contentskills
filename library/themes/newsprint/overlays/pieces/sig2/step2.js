import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, smooth, hash, measure, POP, lerp, TAU, stamp, stampSet} from '../_sig.js';
import {wid, drifters, confetti, scribbleD} from '../_b4.js';
import {tf, vis, put, drawOn, outQ} from './_fx4.js';
import {camTrack} from './_ed.js';
// BEAT "step2" (13.96-18.62): "Step two, tell it what you want, a topic, a script, or a clip of you talking straight to your phone."
// WORLD is wide (x -300..1400): a chat input bar at the top, an on-screen keyboard whose keys light up as the request types, then a tray of three input cards that arrive as alternatives:
// TOPIC (sticky note, pencil writes a title), SCRIPT (a page that types), CLIP (a phone recording YOU, speech arcs, waveform). Camera: push on the typing, pull back, pan right across the three
// options, push into the phone on the last line, pull back out at the exit.
const BAR = {x: 60, y: 700, w: 960, h: 100}, TRAY = 1140;
const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g, tw = (s, k = 0) => wt[wid(ctx, s, k)] - .03;
  const tTell = tw('tell'), tTopic = tw('topic'), tScript = tw('script'), tOr = tw('or'), tClip = tw('clip'), tYou = tw('you', 1), tTalk = tw('talking'), tStr = tw('straight'), tPhone = tw('phone');
  const cam = camTrack([[a, 0, 0, 1, 0], [a + .4, 0, 0, 1, 0], [tTell + .35, 0, 70, 1.05, -.4], [tTopic - .12, 0, 70, 1.05, -.4], [tTopic + .45, 0, 0, 1, 0], [tScript + .5, -240, 0, 1.02, 0], [tClip + .3, -420, 0, 1.05, -.8], [tYou + .15, -500, -120, 1.3, 1.4], [b - .36, -500, -120, 1.3, 1.4], [b - .1, 0, 0, 1, 0]]);
  const bg = drifters(n, {n: 22, seed: 9, x0: -330, x1: 1400}), cf = confetti(n, {n: 26, seed: 4});
  // long desk rule under everything (gives the pan something to travel over)
  const rule = n.append('g'); for (let i = -6; i < 28; i++) rr(rule, i * 60, 1488, 30, 5, 2, C.fog);
  // ---- big 2 badge (slam, then it shrinks into the chat as the step tag)
  const BD = n.append('g'), ray = BD.append('g'), RAYN = 12;
  for (let i = 0; i < RAYN; i++) { const an = i * TAU / RAYN; path(ray, `M 0 0 L ${Math.cos(an) * 330} ${Math.sin(an) * 330} L ${Math.cos(an + .26) * 330} ${Math.sin(an + .26) * 330} Z`, {fill: C.blush, op: .75}); }
  const face = BD.append('g'); circ(face, 0, 12, 190, C.ink, {op: .15}); circ(face, 0, 0, 190, C.card, {stroke: C.crimson, sw: 10}); circ(face, 0, 0, 160, null, {stroke: C.crimson, sw: 3});
  text(face, 0, 118, '2', {font: F.grot, size: 340, weight: 900, color: C.crimson, anchor: 'middle'}); text(face, 0, -112, 'STEP', {font: F.mono, size: 34, weight: 700, color: C.ink, anchor: 'middle', track: .3});
  // ---- chat: assistant bubble + the input bar
  const CH = n.append('g'); rr(CH, 190, 590, 650, 76, 38, C.stone); path(CH, 'M 230 664 L 214 692 L 262 666 Z', {fill: C.stone}); text(CH, 224, 640, 'What should the video be?', {font: F.grot, size: 34, weight: 600, color: C.ink});
  const IB = n.append('g'); rr(IB, BAR.x, BAR.y + 7, BAR.w, BAR.h, 50, C.ink, {op: .15}); rr(IB, BAR.x, BAR.y, BAR.w, BAR.h, 50, C.card, {stroke: C.ink, sw: 3});
  const typedT = text(IB, BAR.x + 44, BAR.y + 66, '', {font: F.grot, size: 46, weight: 600, color: C.ink}), cur = rr(IB, BAR.x + 44, BAR.y + 24, 6, 54, 3, C.crimson);
  const snd = IB.append('g').attr('transform', `translate(${BAR.x + BAR.w - 56} ${BAR.y + 50})`), sndI = snd.append('g'); circ(sndI, 0, 0, 38, C.crimson); path(sndI, 'M -14 0 H 14 M 3 -13 L 16 0 L 3 13', {stroke: C.card, sw: 7});
  const PH = ['tell', 'it', 'what', 'you', 'want'], full = PH.join(' '), chars = [];
  PH.forEach((w, j) => { const t0 = tw(w), t1 = j < PH.length - 1 ? tw(PH[j + 1]) : tw('want') + .34, dur = Math.min(.42, t1 - t0) * .95; for (let c = (j ? -1 : 0); c < w.length; c++) chars.push({t: t0 + dur * (c + 1) / (w.length + 1), ch: c < 0 ? ' ' : w[c].toUpperCase()}); });
  // ---- keyboard
  const KB = n.append('g'), keys = [];
  ROWS.forEach((row, r) => { const x0 = 540 - (row.length * 90 - 10) / 2 + (r === 2 ? -0 : 0); [...row].forEach((ch, i) => { const k = KB.append('g').attr('transform', `translate(${x0 + i * 90} ${880 + r * 100})`); const bd = rr(k, 0, 0, 80, 84, 14, C.card, {stroke: C.ink, sw: 3}); rr(k, 0, 84, 80, 8, 4, C.ink, {op: .25}); const lt = text(k, 40, 56, ch, {font: F.mono, size: 34, weight: 700, color: C.ink, anchor: 'middle'}); keys.push({ch, bd, lt}); }); });
  { const k = KB.append('g').attr('transform', 'translate(250 1180)'); const bd = rr(k, 0, 0, 580, 84, 14, C.card, {stroke: C.ink, sw: 3}); const sl = text(k, 290, 56, 'space', {font: F.mono, size: 30, weight: 500, color: C.mute, anchor: 'middle'}); keys.push({ch: ' ', bd, lt: sl}); }
  // ---- TOPIC sticky note (cx 190)
  const TP = n.append('g'), tpi = TP.append('g'); rr(tpi, -170, -176, 340, 380, 8, C.ink, {op: .16}); rr(tpi, -170, -190, 340, 380, 8, C.blush); rr(tpi, -60, -214, 120, 40, 6, C.card, {op: .85});
  text(tpi, -138, -92, 'TOPIC', {font: F.grot, size: 84, weight: 900, color: C.ink});
  path(tpi, 'M -138 -60 H 138', {stroke: C.ink, sw: 3, op: .35});
  circ(tpi, -112, 4, 26, null, {stroke: C.crimson, sw: 6}); path(tpi, 'M -112 30 V 42 M -122 44 H -102', {stroke: C.crimson, sw: 6}); text(tpi, -60, 22, 'a big idea', {font: F.grot, size: 42, weight: 700, color: C.ink});
  const sq1 = path(tpi, 'M -138 74 q 24 -30 48 0 t 48 0 t 48 0 t 48 0 t 48 0 t 48 0', {stroke: C.crimson, sw: 8});
  const pen = tpi.append('g'); path(pen, 'M 0 0 L 12 -10 L 66 -64 L 78 -52 L 24 2 Z', {fill: C.ink}); path(pen, 'M 0 0 L 12 -10 L 24 2 Z', {fill: C.card, stroke: C.ink, sw: 3}); rr(pen, 56, -66, 28, 14, 4, C.crimson).attr('transform', 'rotate(45 70 -59)');
  text(tpi, -138, 150, 'your idea', {font: F.mono, size: 30, weight: 700, color: C.umber});
  // ---- SCRIPT page (cx 620)
  const SP = n.append('g'), spi = SP.append('g'); rr(spi, -190, -246, 380, 510, 14, C.ink, {op: .14}); rr(spi, -190, -260, 380, 510, 14, C.card, {stroke: C.ink, sw: 3});
  text(spi, -156, -190, 'SCRIPT', {font: F.grot, size: 68, weight: 900, color: C.crimson}); path(spi, 'M -156 -160 H 156', {stroke: C.ink, sw: 3}); path(spi, 'M -164 -140 V 230', {stroke: C.crimson, sw: 3, op: .6});
  const LW = [300, 250, 300, 190, 280, 240, 150], bars = LW.map((w, i) => ({r: rr(spi, -146, -120 + i * 52, w, 22, 11, i === 0 ? C.crimson : C.ink, {op: .8}), w, i}));
  const scur = rr(spi, -146, -122, 8, 28, 3, C.crimson);
  // ---- "or" pill
  const OR = n.append('g'); circ(OR, 0, 5, 40, C.ink, {op: .2}); circ(OR, 0, 0, 40, C.card, {stroke: C.ink, sw: 4}); text(OR, 0, 11, 'or', {font: F.grot, size: 32, weight: 800, color: C.ink, anchor: 'middle'});
  // ---- CLIP phone (cx 1050): self-view of YOU talking
  const PN = n.append('g'), pni = PN.append('g'); rr(pni, -170, -296, 340, 640, 52, C.ink, {op: .22}).attr('transform', 'translate(0 14)'); rr(pni, -170, -310, 340, 640, 52, NIGHT.bg, {stroke: '#3A3A42', sw: 5});
  const SCR = pni.append('g'); rr(SCR, -148, -282, 296, 560, 34, NIGHT.bg2); circ(SCR, 0, -266, 7, C.mute);
  circ(SCR, 0, 70, 175, '#2A2A31', {}).attr('opacity', .8);
  const body = SCR.append('g'); path(body, 'M -150 280 C -140 150 -90 110 0 110 C 90 110 140 150 150 280 Z', {fill: C.wine}); rr(body, -26, 70, 52, 60, 20, C.blush); circ(body, 0, 10, 70, C.blush); path(body, 'M -72 -4 C -76 -78 76 -78 72 -4 C 40 -42 -40 -42 -72 -4 Z', {fill: C.ink}); circ(body, -24, 6, 6, C.ink); circ(body, 24, 6, 6, C.ink);
  const mouth = body.append('ellipse').attr('cx', 0).attr('cy', 40).attr('rx', 16).attr('ry', 4).attr('fill', C.crimson);
  const arcs = [0, 1, 2].map(() => path(SCR, 'M -40 0 A 40 40 0 0 1 40 0', {stroke: C.crimson, sw: 6}));
  const rec = circ(pni, -126, -242, 13, C.crimson); text(pni, -102, -232, 'REC', {font: F.mono, size: 26, weight: 700, color: C.crimson}); const tmr = text(pni, 126, -232, '00:00', {font: F.mono, size: 26, weight: 500, color: NIGHT.ink, anchor: 'end'});
  const WV = Array.from({length: 17}, (_, i) => rr(pni, -128 + i * 15.5, 190, 9, 30, 4, i % 4 === 3 ? NIGHT.ink : C.crimson));
  circ(pni, 0, 296, 22, null, {stroke: NIGHT.ink, sw: 4}); circ(pni, 0, 296, 14, C.crimson);
  const lens = path(pni, 'M 0 -260 V 0', {stroke: C.crimson, sw: 6}).attr('stroke-dasharray', '14 12');
  const CLP = pni.append('g'); rr(CLP, 40, -330, 140, 52, 26, C.crimson); text(CLP, 110, -293, 'CLIP', {font: F.grot, size: 34, weight: 900, color: C.card, anchor: 'middle', track: .04});
  const YT = pni.append('g'); rr(YT, -140, 190, 120, 60, 30, C.ink, {op: .2}).attr('transform', 'translate(0 5)'); rr(YT, -140, 190, 120, 60, 30, C.card); text(YT, -80, 232, 'YOU', {font: F.grot, size: 36, weight: 900, color: C.ink, anchor: 'middle'});
  const ring = path(n, 'M ' + scribbleD(200, 340, 2).slice(2), {stroke: C.crimson, sw: 8}).attr("transform", `translate(1050 ${TRAY})`), RS = stamp(n, "RECORDING", {size: 40});
  const typedAt = T => chars.filter(c => T >= c.t).length;
  const act = ch => T => chars.some(c => c.ch === ch && T - c.t >= 0 && T - c.t < .16);
  return {
    cam,
    seek(T) {
      bg.seek(T); cf.seek(T, a - .02, 540, 1030);
      // badge: slam in the middle, then shrink into the chat as the step tag
      const q = span(T, a - .06, .4), e = POP(q), u = POP(span(T, tTell - .1, .4)), bs = lerp(.35 + .65 * e, .26, u);
      tf(BD, lerp(540, 120, u), lerp(1130, 631, u), bs, bs, lerp(-12 * (1 - e) - 3, 6, u)); vis(BD, clamp(q * 6)); tf(ray, 0, 0, 1, 1, T * 20); ray.attr('opacity', (1 - clamp(u * 2.5)).toFixed(3));
      // chat bubble + input bar
      const cq = span(T, tTell - .22, .32), ce = POP(cq); tf(CH, (1 - ce) * 120, (1 - ce) * 40, .6 + .4 * ce, .6 + .4 * ce, (1 - ce) * 4); CH.attr('transform', `translate(${(540 * (1 - (.6 + .4 * ce)) + (1 - ce) * 120).toFixed(1)} ${(630 * (1 - (.6 + .4 * ce)) + (1 - ce) * 40).toFixed(1)}) scale(${(.6 + .4 * ce).toFixed(3)})`); vis(CH, clamp(cq * 6));
      const iq = span(T, tTell - .1, .4), ie = POP(iq), k = typedAt(T);
      IB.attr('transform', `translate(${(540 * (1 - (.6 + .4 * ie)) + (1 - ie) * 500).toFixed(1)} ${(750 * (1 - (.6 + .4 * ie))).toFixed(1)}) scale(${(.6 + .4 * ie).toFixed(3)})`); vis(IB, clamp(iq * 6));
      typedT.text(full.slice(0, k)); const w = measure(full.slice(0, k), 46, {font: F.grot, weight: 600}); cur.attr('x', BAR.x + 44 + w + 4).attr('opacity', Math.floor(T * 5) % 2 === 0 || k < full.length ? 1 : .3);
      const sp = Math.sin(POP(span(T, tTopic - .3, .3)) * Math.PI) * .25; sndI.attr('transform', `scale(${1 + sp})`);
      // keyboard: rises with the first word, keys flash as the letters are typed, drops away as the cards arrive
      const kq = POP(span(T, tTell - .16, .36)), ko = clamp((T - (tTopic - .3)) / .3), kd = ko * ko * ko;
      tf(KB, 0, (1 - kq) * 480 + kd * 620, 1, 1, 0); vis(KB, kd >= 1 ? 0 : clamp(kq * 6));
      keys.forEach(({ch, bd, lt}) => { const on = act(ch)(T); bd.attr('fill', on ? C.crimson : C.card); lt?.attr('fill', on ? C.card : C.ink); });
      // TOPIC
      put(TP, T, tTopic, {x: 190, y: TRAY, fy: 520, frot: 30, rot: -5, from: .3, ph: 0, amp: 7, irot: 1.4});
      drawOn(sq1, ease(span(T, tTopic + .15, .4))); const pq = ease(span(T, tTopic + .15, .4)); pen.attr('transform', `translate(${(-138 + 288 * pq).toFixed(1)} ${(74 + Math.sin(pq * 18) * 10).toFixed(1)})`).attr('opacity', pq < 1 ? 1 : clamp(1 - (T - tTopic - .55) * 3));
      // SCRIPT
      put(SP, T, tScript, {x: 620, y: TRAY - 10, fy: 520, frot: -26, rot: 3, from: .3, ph: 2, amp: 7, irot: 1.4});
      bars.forEach(({r, w, i}) => r.attr('width', Math.max(.01, w * clamp((T - (tScript + .14 + i * .08)) / .18)))); const ci = Math.min(6, Math.max(0, Math.floor((T - tScript - .14) / .08)));
      scur.attr('x', -146 + LW[ci] * clamp((T - (tScript + .14 + ci * .08)) / .18) + 6).attr('y', -122 + ci * 52).attr('opacity', T < tClip + .4 && Math.floor(T * 6) % 2 === 0 ? 1 : 0);
      // or
      put(OR, T, tOr, {x: 853, y: TRAY + 40, fy: -200, frot: 60, s: 1, from: .3, ph: 1, amp: 6, irot: 3});
      // CLIP phone
      put(PN, T, tClip, {x: 1050, y: TRAY, fy: 520, frot: -26, rot: -4, s: .9, from: .3, ph: 4, amp: 6, irot: 1.2});
      const ph2 = Math.max(0, T - tClip), talking = T >= tTalk ? 1 : .35; WV.forEach((r, i) => { const hh = 14 + 56 * talking * Math.abs(Math.sin(T * 8 + i * .8) * Math.cos(T * 3.1 + i * .37)); r.attr('y', 205 - hh / 2).attr('height', hh); });
      rec.attr('opacity', Math.floor(T * 3.4) % 2 ? .25 : 1); tmr.text('00:' + String(Math.floor(2 + ph2 * 1.6)).padStart(2, '0'));
      const mo = T >= tClip ? 4 + 12 * Math.abs(Math.sin(T * 13 + Math.sin(T * 4))) * talking : 4; mouth.attr('ry', mo.toFixed(1));
      arcs.forEach((r, i) => { const u2 = span(T, tTalk + i * .2, .5), z = ((T - tTalk - i * .2) % .6 + .6) % .6 / .6; const on = T >= tTalk; r.attr('transform', `translate(0 ${(20 - z * 56).toFixed(1)}) scale(${(.6 + z * 1.6).toFixed(2)})`).attr('opacity', on ? (1 - z) * .9 : 0); });
      drawOn(lens, ease(span(T, tStr, .35)));
      const yq = POP(span(T, tYou - .05, .34)); tf(YT, 0, 0, .3 + .7 * yq, .3 + .7 * yq, (1 - yq) * -20); YT.attr('transform', `translate(${(-80 * (1 - (.3 + .7 * yq))).toFixed(1)} ${(220 * (1 - (.3 + .7 * yq))).toFixed(1)}) scale(${(.3 + .7 * yq).toFixed(3)})`); vis(YT, clamp(yq * 6));
      const cpq = POP(span(T, tClip + .1, .3)); CLP.attr('transform', `translate(${110 * (1 - cpq)} -300) scale(${cpq}) translate(0 300)`);
      drawOn(ring, ease(span(T, tPhone, .35))); stampSet(RS, T, tPhone + .08, 1050, 1420, -8);
    },
    metric(T) { return {label: 'input', value: T >= tClip ? 'clip' : T >= tScript ? 'script' : T >= tTopic ? 'topic' : '...', hot: T >= tPhone}; },
  };
}
