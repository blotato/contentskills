import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, stamp, stampSet, wid, zoneG, place, rays, confetti, drifters, easeIn, scribbleD} from '../_b4.js';
import {drawOn, shake, tf, vis} from './_fx4.js';
// Beat 'note' (33.76-38.32): "And if you want something different just leave a note. You're the director now, not the editor."
// concept 1: a sticky note slaps in and is scribbled on with a pen (draw-on strokes), a red circle, more notes tumble in and heap past the bottom edge.
// concept 2: the notes are whipped away, a clapperboard falls in with its clapper open and SLAMS shut on "director" (shake, sunburst, YOU in the field).
// concept 3: the board slides aside, scissors (the editor's tool) snip, get a NOT stamp, then tumble off the bottom of the frame on "editor".
const wave = (len, seed, amp = 20, y0 = 0) => { let d = `M0 ${y0}`; for (let k = 0; k < len / 26; k++) d += ` Q${(k * 26 + 13)} ${(y0 + (k % 2 ? -1 : 1) * (amp * (.5 + hash(k, seed))) ).toFixed(1)} ${(k + 1) * 26} ${(y0 + (hash(k, seed + 2) - .5) * 14).toFixed(1)}`; return d; };
const LINES = [[0, 3, 22], [64, 8, 18], [128, 13, 24]];   // y offset, seed, amp (len from the width)
export function build(ctx) {
  const {st, wt} = ctx, tw = (s, nth = 0) => wt[wid(ctx, s, nth)] - .03;
  const tAnd = tw('and'), tIf = tw('if'), tSome = tw('something'), tDiff = tw('different'), tJust = tw('just'), tLeave = tw('leave'), tNote = tw('note'), tYou = tw("you're"), tDir = tw('director'), tNow = tw('now'), tNot = tw('not'), tEd = tw('editor');
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 12, seed: 21}), cf = confetti(g, {n: 28, seed: 31}), ray = rays(g, {n: 14, color: C.fog, op: .6});
  // ---------------- concept 1: the sticky note, pen, spill of notes
  const SN = g.append('g'), tape = rr(SN, -60, -300, 120, 44, 6, C.crimson, {op: .85});
  rr(SN, -280, -280, 560, 560, 14, C.blush).attr('filter', st.url('lift')); path(SN, 'M280 190 L280 280 L190 280 Z', {fill: C.crimson, op: .4});
  text(SN, -240, -218, '// NOTE', {font: F.mono, size: 34, weight: 700, color: C.ink}); rr(SN, -240, -196, 480, 5, 2, C.ink, {op: .6});
  const lns = LINES.map(([y, s, a]) => path(SN, wave(470, s, a, y - 100), {stroke: C.ink, sw: 9}).attr('transform', 'translate(-235 0)'));
  const circle = path(SN, scribbleD(150, 62, 4), {stroke: C.crimson, sw: 11}).attr('transform', 'translate(-20 112)');
  const pen = SN.append('g'); rr(pen, -14, -150, 28, 130, 10, C.ink); rr(pen, -14, -150, 28, 34, 10, C.crimson); path(pen, 'M-14 -20 L0 18 L14 -20 Z', {fill: C.card, stroke: C.ink, sw: 4}); circ(pen, 0, 14, 5, C.crimson);
  const Ls = lns.map(n => n.node().getTotalLength?.() ?? 500);
  const spill = Array.from({length: 6}, (_, j) => { const n = g.append('g'); rr(n, -120, -120, 240, 240, 10, [C.card, C.stone, C.blush][j % 3], {stroke: C.ink, sw: 4}).attr('filter', st.url('lift')); [0, 1, 2].forEach(k => path(n, wave(170, j * 5 + k, 14, -50 + k * 44), {stroke: j % 2 ? C.crimson : C.ink, sw: 7}).attr('transform', 'translate(-85 0)')); rr(n, -26, -134, 52, 28, 5, C.crimson, {op: .8}); return n; });
  const SP = [[130, 1410], [330, 1430], [545, 1420], [750, 1435], [930, 1415], [235, 1385]];
  // ---------------- concept 2: clapperboard
  const CBo = g.append('g'), CBi = CBo.append('g'), CP = st.uid('nclap');
  rr(CBi, -350, -140, 700, 450, 24, C.ink).attr('filter', st.url('lift')); rr(CBi, -325, -115, 650, 400, 10, C.card);
  text(CBi, -300, -62, 'DIRECTOR', {font: F.mono, size: 40, weight: 700, color: C.mute}); const under = path(CBi, 'M-300 -42 L10 -42', {stroke: C.crimson, sw: 10});
  const you = text(CBi, 0, 0, 'YOU', {font: F.grot, size: 230, weight: 900, color: C.crimson, anchor: 'middle', track: .02});
  rr(CBi, -325, 205, 650, 5, 2, C.ink); text(CBi, -300, 262, 'SCENE 1', {font: F.mono, size: 36, weight: 700, color: C.ink}); text(CBi, 300, 262, 'TAKE 1', {font: F.mono, size: 36, weight: 700, color: C.ink, anchor: 'end'});
  const stick = CBi.append('g').attr('transform', 'translate(-350 -140)'), sk = stick.append('g'); rr(sk, 0, -100, 700, 96, 14, C.card, {stroke: C.ink, sw: 8});
  [0, 1, 2, 3, 4, 5].forEach(i => path(sk, `M${i * 116 + 30} -96 L${i * 116 + 100} -96 L${i * 116 + 70} -8 L${i * 116} -8 Z`, {fill: C.ink}));
  const nowS = stamp(CBi, 'NOW', {size: 70}); const flash = circ(g, 540, 1010, 10, 'none', {stroke: C.crimson, sw: 12});
  // ---------------- concept 3: scissors
  const SC = g.append('g'), SCi = SC.append('g'), bl = [1, -1].map(sgn => { const h = SCi.append('g'); path(h, 'M0 -10 L210 -3 L224 0 L210 3 L0 10 Z', {fill: C.ink}); rr(h, -110, -9, 112, 18, 9, sgn > 0 ? C.crimson : C.ink); circ(h, -150, 0, 44, 'none', {stroke: sgn > 0 ? C.crimson : C.ink, sw: 18}); return h; });
  circ(SCi, 0, 0, 14, C.card, {stroke: C.ink, sw: 5});
  const notS = stamp(g, 'NOT', {size: 84}), chip = g.append('g'); rr(chip, -150, -42, 300, 84, 20, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); text(chip, 0, 14, 'EDITOR', {font: F.mono, size: 44, weight: 700, color: C.ink, anchor: 'middle', track: .05}); const strike = path(chip, 'M-170 8 L170 -4', {stroke: C.crimson, sw: 12});
  const OUT1 = {t: tYou, len: .34};
  return {
    seek(T) {
      dr.seek(T);
      // ---- sticky note + pen
      place(SN, T, {x: 540, y: 960, t0: tAnd, len: .45, from: .25, fx: 60, fy: -240, spin: -18, rot: -4, idle: {ay: 9, ar: 2, f: .5}, out: {...OUT1, dx: -1100, dy: 140, rot: -40}});
      const segs = [[tIf, tSome + .25], [tDiff - .05, tJust + .25], [tLeave - .05, tNote + .1]];
      lns.forEach((n, i) => drawOn(n, ease(span(T, segs[i][0], segs[i][1] - segs[i][0]))));
      let act = 0; segs.forEach((s, i) => { if (T >= s[0]) act = i; });
      const pr = clamp((T - segs[act][0]) / (segs[act][1] - segs[act][0])), ppt = lns[act].node().getPointAtLength?.(Ls[act] * ease(pr)) ?? {x: 0, y: 0};
      const pq = POP(span(T, tIf - .1, .35)); xf(pen, -235 + ppt.x + 18, LINES[act][0] - 100 + ppt.y - 6, .3 + .7 * pq, 28 + (pr > 0 && pr < 1 ? Math.sin(T * 40) * 3 : 0)).attr('opacity', clamp(pq * 5));
      drawOn(circle, ease(span(T, tNote, .35))); xf(tape, 0, 0, 1, 0);
      spill.forEach((n, j) => { const t0 = tJust + j * .13, [x, y] = SP[j], q = clamp((T - t0) / .6); if (T < t0) { n.style('display', 'none'); return; } n.style('display', null); const bo = POP(q), fall = q < .7 ? y - 900 * (1 - q / .7) ** 2 : y; const out = easeIn(span(T, tYou, .34)); xf(n, x + (j % 2 ? 1 : -1) * (1 - bo) * 160 + out * (j % 2 ? 1200 : -1200), fall + out * 160 + Math.sin(T * 2 + j) * 5, (.55 + .45 * bo) * .86, (hash(j, 5) - .5) * 40 + (1 - bo) * 200 * (j % 2 ? 1 : -1) + out * 60).attr('opacity', out >= 1 ? 0 : clamp(q * 8)); });
      // ---- clapperboard
      const slide = POP(span(T, tNot, .42)), [sx, sy] = shake(T, tDir, 18);
      place(CBi, T, {x: 0, y: 0, t0: tYou, len: .7, mode: 'fall', fy: -760, spin: 8, rot: 0, idle: {ay: 6, ar: 1, f: .55}});
      CBo.style('display', T >= tYou ? null : 'none'); xf(CBo, lerp(540, 345, slide) + sx, lerp(1010, 1030, slide) + sy, lerp(1, .72, slide), -3 * slide);
      const d = T - tDir, cl = d < 0 ? -34 + Math.sin(T * 5) * 4 + 34 * easeIn(span(T, tDir - .14, .14)) : -9 * Math.exp(-d * 11) * Math.abs(Math.cos(d * 24));
      sk.attr('transform', `rotate(${(d < 0 ? Math.min(cl, -1) : cl).toFixed(2)})`);
      const yq = POP(span(T, tYou + .12, .4)); xf(you, 0, 150, .5 + .5 * yq, 0).attr('opacity', clamp(yq * 5)); drawOn(under, ease(span(T, tDir, .3)));
      stampSet(nowS, T, tNow, 190, -72, -8); if (T < tNow) nowS.attr('opacity', 0);
      ray.seek(T, tDir, 540, 1010, 9); if (T >= tNot) ray.node.style('display', 'none'); cf.seek(T, tDir, 540, 1010);
      const fq = span(T, tDir, .5); flash.attr('r', 60 + fq * 560).attr('opacity', fq > 0 && fq < 1 ? (.7 * (1 - fq)).toFixed(3) : 0);
      // ---- scissors: snip, NOT stamp, tumble away on "editor"
      const sq = POP(span(T, tNot, .38)), de = Math.max(0, T - tEd), snip = 12 + 12 * Math.sin(T * 13);
      if (T < tNot) SC.style('display', 'none'); else { SC.style('display', null); xf(SC, 825 + 140 * de, 1010 + Math.sin(T * 3) * 8 + 180 * de + 2400 * de * de, (.3 + .7 * sq) * .85, -22 + (1 - sq) * 40 + Math.sin(T * 2.4) * 3 + de * 640).attr('opacity', clamp(sq * 5)); }
      bl[0].attr('transform', `rotate(${snip.toFixed(1)})`); bl[1].attr('transform', `rotate(${(-snip).toFixed(1)})`);
      stampSet(notS, T, tNot, 830, 760, -9); if (T < tNot) notS.attr('opacity', 0);
      const cq = POP(span(T, tEd, .38)); if (T < tEd) chip.style('display', 'none'); else { chip.style('display', null); xf(chip, 790, 1270, .3 + .7 * cq, -5 + (1 - cq) * 20 + Math.sin(T * 3) * 1.5).attr('opacity', clamp(cq * 5)); drawOn(strike, ease(span(T, tEd + .12, .22))); }
    },
    metric(T) { return T < tYou ? {label: 'your note', value: T < tNote ? 'WRITING' : 'SENT'} : {label: 'you are the', value: 'DIRECTOR', hot: true}; },
  };
}
