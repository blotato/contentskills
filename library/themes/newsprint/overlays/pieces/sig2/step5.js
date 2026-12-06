import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, measure} from './_rep.js';
import {chan, kick, popIn, grid, pointer, typed, hatch} from './_rep.js';
import {stamp, stampSet, wid, drifters, confetti, rays, easeIn} from '../_b4.js';
import {drawOn, shake} from '../sig/_fx4.js';
// Beat 'step5' (29.50-33.76): "Step five, hit make my video. It checks that no text covers your face."
// LITERAL SCENE A (world x 540): an app window with a 5-step stepper (5 lights up), a big MAKE MY VIDEO button that a mouse pointer clicks, a render progress bar that fills with film frames
//   riding its head, and a my_video.mp4 file card that pops out of the bar.
// LITERAL SCENE B (world x 1060, 520 px to the right): a portrait video frame with a face; the checker draws the face box and scans; caption boxes land, two of them cover the face (hatched
//   OVERLAP flags) and are nudged down out of the face box; CHECK stamp on 'face'.
// CAMERA: push into the button on 'hit', hold-push along the progress bar, pull back to reveal the file, whip-pan 520 px to the face frame, slow push on the face check with a tilt kick on 'covers'.
const BX = 1060;                       // centre of scene B
const FACE = {x: BX, y: 870};
export function build(ctx) {
  const {st, wt} = ctx, tw = (s, nth = 0) => wt[wid(ctx, s, nth)] - .03;
  const tStep = tw('step'), tFive = tw('five'), tHit = tw('hit'), tMake = tw('make'), tMy = tw('my'), tVideo = tw('video'), tIt = tw('it'), tChecks = tw('checks'), tThat = tw('that'), tNo = tw('no'), tText = tw('text'), tCov = tw('covers'), tYour = tw('your'), tFace = tw('face');
  const g = ctx.g.append('g'), bg = grid(g, -640, 1760, 480, 1560, 90, .13), dr = drifters(g, {n: 22, seed: 9, x0: -420, x1: 1500, y0: 570, y1: 1470});
  // ================= SCENE A: the app window =================
  const A = g.append('g');
  const win = A.append('g'); rr(win, 90, 610, 900, 820, 26, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(win, 90, 610, 900, 70, 26, C.ink); rr(win, 90, 650, 900, 30, 0, C.ink);
  [C.crimson, C.fog, C.fog].forEach((c, i) => circ(win, 135 + i * 40, 645, 12, c)); text(win, 540, 656, 'new video · step 5 of 5', {font: F.mono, size: 26, weight: 500, color: C.card, anchor: 'middle'});
  // stepper
  const SX = [190, 365, 540, 715, 890], SY = 790, steps = SX.map((x, i) => { const n = A.append('g'); if (i < 4) { circ(n, 0, 0, 40, C.ink); path(n, 'M-16 2 L-5 14 L18 -12', {stroke: C.card, sw: 9}); } else { circ(n, 0, 0, 46, C.card, {stroke: C.crimson, sw: 9}); text(n, 0, 17, '5', {font: F.grot, size: 56, weight: 900, color: C.crimson, anchor: 'middle'}); } return n; });
  const lines = [0, 1, 2, 3].map(i => rr(A, SX[i] + 46, SY - 4, SX[i + 1] - SX[i] - 92, 8, 4, i < 3 ? C.ink : C.crimson));
  const pulse = circ(A, SX[4], SY, 46, 'none', {stroke: C.crimson, sw: 8}), stepLbl = text(A, 540, 888, 'STEP 5', {font: F.mono, size: 30, weight: 700, color: C.crimson, anchor: 'middle', track: .1});
  // button
  const BTN = A.append('g'), BY = 975;
  const btnShadow = rr(BTN, -390, -62, 780, 150, 44, C.ink), btnTop = BTN.append('g'); rr(btnTop, -390, -75, 780, 150, 44, C.crimson); rr(btnTop, -370, -64, 740, 44, 24, C.card, {op: .16}); text(btnTop, 0, 28, 'MAKE MY VIDEO', {font: F.grot, size: 84, weight: 900, color: C.card, anchor: 'middle', track: .01});
  const ripple = [0, 1].map(() => circ(A, 700, BY, 10, 'none', {stroke: C.crimson, sw: 9})), cur = pointer(A, 1.7);
  // progress
  const PG = A.append('g'), PX = 150, PW = 780, PY = 1142;
  text(PG, PX, PY - 22, 'RENDERING', {font: F.mono, size: 30, weight: 700, color: C.ink, track: .08}); const pct = text(PG, PX + PW, PY - 22, '0%', {font: F.mono, size: 34, weight: 700, color: C.crimson, anchor: 'end'});
  rr(PG, PX, PY, PW, 52, 26, C.stone, {stroke: C.ink, sw: 4}); const fill = rr(PG, PX + 4, PY + 4, 10, 44, 22, C.crimson), cl = st.uid('pgc'); st.defs.append('clipPath').attr('id', cl).append('rect').attr('x', PX + 4).attr('y', PY + 4).attr('width', PW - 8).attr('height', 44).attr('rx', 22);
  const stripes = PG.append('g').attr('clip-path', `url(#${cl})`); let sd = ''; for (let k = -2; k < 40; k++) sd += `M${PX + k * 36} ${PY + 50} l22 -46`; const strp = path(stripes, sd, {stroke: C.card, sw: 9, op: .35});
  const frames = Array.from({length: 5}, (_, j) => { const n = PG.append('g'); rr(n, -26, -34, 52, 68, 7, C.card, {stroke: C.ink, sw: 4}); rr(n, -16, -24, 32, 28, 3, [C.crimson, C.ink, C.fog][j % 3]); rr(n, -16, 10, 22, 7, 3, C.ink); return n; });
  // file card
  const FL = A.append('g'); rr(FL, -290, -105, 580, 210, 24, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(FL, -262, -78, 150, 156, 12, C.ink); path(FL, 'M-215 -38 L-215 38 L-160 0 Z', {fill: C.card}); rr(FL, -262, 56, 150, 22, 0, C.crimson, {op: .0});
  text(FL, -92, -14, 'my_video.mp4', {font: F.mono, size: 38, weight: 700, color: C.ink}); rr(FL, -92, 18, 190, 52, 26, C.crimson); text(FL, 3, 56, 'READY', {font: F.mono, size: 30, weight: 700, color: C.card, anchor: 'middle', track: .1});
  const fcf = confetti(g, {n: 22, seed: 14, colors: [C.crimson, C.ink, C.fog]}), rays1 = rays(g, {n: 14, color: C.fog, op: .55});
  // ================= SCENE B: portrait frame + checker =================
  const B = g.append('g'), FX = BX - 230, FY = 610, FW = 461, FH = 820;
  const fr = B.append('g'); rr(fr, FX - 12, FY - 12, FW + 24, FH + 24, 52, C.ink).attr('filter', st.url('lift')); rr(fr, FX, FY, FW, FH, 40, C.stone);
  const fcl = st.uid('frc'); st.defs.append('clipPath').attr('id', fcl).append('rect').attr('x', FX).attr('y', FY).attr('width', FW).attr('height', FH).attr('rx', 40);
  const scr = B.append('g').attr('clip-path', `url(#${fcl})`);
  // sun burst behind head, shoulders, neck, head, hair, features
  rr(scr, FX, FY, FW, FH, 0, C.fog, {op: .7}); circ(scr, FACE.x, FACE.y - 20, 230, C.blush, {op: .5});
  path(scr, `M${FX - 20} ${FY + FH} L${FX - 20} 1250 Q${FACE.x} 1130 ${FX + FW + 20} 1250 L${FX + FW + 20} ${FY + FH} Z`, {fill: C.ink}); rr(scr, FACE.x - 52, FACE.y + 140, 104, 130, 30, C.blush, {stroke: C.ink, sw: 5});
  const head = B.append('g'); path(head, `M${FACE.x} ${FACE.y - 185} C${FACE.x + 150} ${FACE.y - 185} ${FACE.x + 140} ${FACE.y + 100} ${FACE.x} ${FACE.y + 190} C${FACE.x - 140} ${FACE.y + 100} ${FACE.x - 150} ${FACE.y - 185} ${FACE.x} ${FACE.y - 185}Z`, {fill: C.blush, stroke: C.ink, sw: 7});
  path(head, `M${FACE.x - 150} ${FACE.y - 40} C${FACE.x - 170} ${FACE.y - 230} ${FACE.x + 170} ${FACE.y - 230} ${FACE.x + 150} ${FACE.y - 40} C${FACE.x + 120} ${FACE.y - 120} ${FACE.x - 100} ${FACE.y - 140} ${FACE.x - 150} ${FACE.y - 40}Z`, {fill: C.ink});
  const feat = head.append('g'); circ(feat, FACE.x - 52, FACE.y - 20, 12, C.ink); circ(feat, FACE.x + 52, FACE.y - 20, 12, C.ink); path(feat, `M${FACE.x - 6} ${FACE.y} L${FACE.x - 18} ${FACE.y + 50} L${FACE.x + 6} ${FACE.y + 54}`, {stroke: C.ink, sw: 6}); path(feat, `M${FACE.x - 50} ${FACE.y + 100} Q${FACE.x} ${FACE.y + 140} ${FACE.x + 50} ${FACE.y + 100}`, {stroke: C.crimson, sw: 9});
  // checker overlay
  const CK = B.append('g'), FBX = FACE.x - 190, FBY = 685, FBW = 380, FBH = 410;
  const fbox = rr(CK, FBX, FBY, FBW, FBH, 30, 'none', {stroke: C.crimson, sw: 7}).attr('stroke-dasharray', '26 14'), corners = [[FBX, FBY, 1, 1], [FBX + FBW, FBY, -1, 1], [FBX, FBY + FBH, 1, -1], [FBX + FBW, FBY + FBH, -1, -1]].map(([x, y, a, b]) => path(CK, `M${x} ${y + 60 * b} L${x} ${y} L${x + 60 * a} ${y}`, {stroke: C.crimson, sw: 14}));
  const ftag = CK.append('g'); const ftagBg = rr(ftag, 0, -26, 150, 50, 10, C.crimson), ftagTx = text(ftag, 75, 11, 'FACE', {font: F.mono, size: 30, weight: 700, color: C.card, anchor: 'middle', track: .08});
  const scan = rr(B, FX, FY, FW, 10, 5, C.crimson), scanG = rr(B, FX, FY - 60, FW, 120, 0, C.crimson, {op: .15});
  const BOXES = [
    {s: 'BIG TITLE', y0: 655, y1: 655, t: tThat, over: false}, {s: 'CAPTION', y0: 1375, y1: 1375, t: tNo, over: false},
    {s: 'HOOK TEXT', y0: 880, y1: 1215, t: tText, over: true, x0: FACE.x - 6}, {s: 'SUBTITLE', y0: 1062, y1: 1297, t: tText + .14, over: true, x0: FACE.x + 22}];
  const boxes = BOXES.map((b, i) => { const n = B.append('g'), gp = n.append('g'); rr(gp, -190, -36, 380, 72, 14, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(gp, -190, -36, 14, 72, 7, C.crimson); text(gp, 8, 11, b.s, {font: F.mono, size: 30, weight: 700, color: C.ink, anchor: 'middle'});
    const hz = b.over ? hatch(st, n, -190, -36, 380, 72, C.crimson, 16, .6) : null, bad = b.over ? n.append('g') : null; if (bad) { circ(bad, 190, -36, 26, C.crimson); text(bad, 190, -24, '!', {font: F.grot, size: 38, weight: 900, color: C.card, anchor: 'middle'}); }
    const ok = b.over ? null : n.append('g'); if (ok) { circ(ok, 190, -36, 26, C.ink); path(ok, 'M178 -36 L187 -27 L204 -46', {stroke: C.card, sw: 6}); }
    return {n, gp, hz, bad, ok, b, i}; });
  const arrows = [2, 3].map(() => path(B, 'M0 0 L0 90 M-26 62 L0 94 L26 62', {stroke: C.crimson, sw: 12}));
  const chk = stamp(B, 'CHECK', {size: 74}), flash = circ(B, FACE.x, FACE.y, 10, 'none', {stroke: C.crimson, sw: 10});
  // ================= camera =================
  const cx = chan([[29.5, 0], [31.40, 0], [31.88, -520, 'io']]), cy = chan([[29.5, 0], [30.12, 0], [30.55, 45, 'o'], [31.0, 40], [31.40, 0, 'io'], [31.88, 0], [33.5, 60, 'io']]);
  const cs = chan([[29.5, 1], [30.12, 1.03, 'io'], [30.55, 1.22, 'o'], [31.0, 1.26, 'io'], [31.40, 1.05, 'io'], [31.62, .96, 'io'], [31.90, 1.0, 'o'], [33.55, 1.18, 'io']]);
  const crot = T => kick(T, tHit, -1.4, 9, 16) + kick(T, tCov, 2.4, 7, 15) + chan([[31.4, 0], [31.62, -2.2, 'io'], [31.9, 0, 'o']])(T);
  const cam = T => ({x: cx(T), y: cy(T), s: cs(T), r: crot(T)});
  return {
    cam,
    seek(T) {
      dr.seek(T); A.style('display', T > 32.0 ? 'none' : null);
      // ---------- A: window, stepper, button, cursor
      popIn(win, T, tStep - .05, {px: 540, py: 1020, from: .9, len: .4, dy: 60});
      steps.forEach((n, i) => { const t0 = i < 4 ? tStep + i * .06 : tFive; popIn(n, T, t0, {x: SX[i], y: SY, from: .2, len: .34, spin: i < 4 ? 0 : 40}); if (i === 4) xf(n, SX[4], SY, (.2 + .8 * POP(span(T, tFive, .34))) * (1 + .06 * Math.sin(T * 8)), 0); });
      lines.forEach((l, i) => l.attr('opacity', T >= tStep + i * .06 ? 1 : 0));
      const pq = span(T, tFive, .6); pulse.attr('r', 46 + pq * 80).attr('opacity', pq > 0 && pq < 1 ? (.8 * (1 - pq)).toFixed(3) : 0); stepLbl.attr('opacity', T >= tFive + .06 ? 1 : 0);
      // button: pops in on 'five', pressed on 'hit'
      const pr = T >= tHit ? Math.exp(-(T - tHit) * 7) * Math.abs(Math.cos((T - tHit) * 20)) : 0, held = T >= tHit ? 1 : 0, dip = 12 * Math.max(pr, held * .5);
      popIn(BTN, T, tFive + .08, {x: 540, y: BY, from: .5, len: .42, dy: 120}); BTN.attr('transform', (BTN.attr('transform') ?? '') + ` scale(${(1 + .02 * pr).toFixed(3)} ${(1 - .05 * pr).toFixed(3)})`);
      btnTop.attr('transform', `translate(0 ${dip.toFixed(1)})`); btnShadow.attr('opacity', T >= tFive ? 1 : 0);
      // pointer glides in from lower right to the button, taps on 'hit', then leaves
      const cm = POP(span(T, tFive + .1, .3)), arrive = ease(span(T, tFive + .15, tHit - tFive - .15)), cpos = [lerp(980, 700, arrive), lerp(1290, BY + 20, arrive)], leave = easeIn(span(T, tVideo, .4));
      if (T < tFive + .1 || leave >= 1) cur.style('display', 'none'); else { cur.style('display', null); xf(cur, cpos[0] + leave * 400 + Math.sin(T * 9) * (T < tHit ? 5 : 1), cpos[1] + dip * .8 + leave * 300, (.5 + .5 * cm) * (1 - .12 * pr), -8 + 8 * arrive).attr('opacity', clamp(cm * 5)); }
      ripple.forEach((r, j) => { const q = span(T, tHit + j * .1, .5); r.attr('r', 20 + q * 330).attr('opacity', q > 0 && q < 1 ? (.75 * (1 - q)).toFixed(3) : 0); });
      // progress
      const pf = ease(span(T, tMake, tVideo + .26 - tMake + .0)), fw = Math.max(10, (PW - 8) * pf); popIn(PG, T, tMake - .05, {px: 540, py: 1090, from: .8, len: .3, dy: 40}); fill.attr('width', fw); strp.attr('transform', `translate(${((T * 90) % 36).toFixed(1)} 0)`);
      pct.text(T >= tVideo + .26 ? 'DONE' : `${Math.round(pf * 100)}%`);
      frames.forEach((n, j) => { const u = (T - tMake - j * .13); if (u < 0 || u > .75) { n.style('display', 'none'); return; } n.style('display', null); const q = u / .75; xf(n, PX + 4 + fw - 20 + 40 * q, PY - 4 - 130 * Math.sin(q * Math.PI) + 14 * q, .5 + .7 * Math.sin(q * Math.PI * .8), (j % 2 ? 1 : -1) * 70 * q).attr('opacity', clamp(Math.sin(q * Math.PI) * 3)); });
      // file card
      popIn(FL, T, tVideo, {x: 540, y: 1310, from: .25, len: .36, dy: -90, spin: -12, idle: {ay: 5, ar: 1, f: .6}}); rays1.seek(T, tVideo, 540, 1310, 7); if (T >= tIt) rays1.node.style('display', 'none'); fcf.seek(T, tVideo, 540, 1250);
      // ---------- B visible when the camera arrives
      const showB = T >= 31.15; B.style('display', showB ? null : 'none');
      if (showB) {
        popIn(fr, T, 31.18, {px: BX, py: 1020, from: .88, len: .45, dx: 160}); const fq = POP(span(T, tIt, .4)); xf(head, 0, 0, 1, 0); head.attr('opacity', clamp(fq * 6)); feat.attr('opacity', clamp(POP(span(T, tIt + .12, .3)) * 5));
        // scan band
        const sc = span(T, tChecks, .62), sy = FY + (FH) * smooth(sc); scan.attr('y', sy - 5).attr('opacity', sc > 0 && sc < 1 ? 1 : 0); scanG.attr('y', sy - 60).attr('opacity', sc > 0 && sc < 1 ? 1 : 0);
        // face box
        const bq = span(T, tChecks, .4); drawOn(fbox, ease(bq)); const bp = POP(span(T, tChecks + .1, .4)); corners.forEach(c => { c.attr('opacity', clamp(bp * 6)); drawOn(c, ease(span(T, tChecks + .1, .3))); });
        popIn(ftag, T, tChecks + .12, {x: FBX, y: FBY - 6, from: .4, len: .3, dy: -20}); const clear = T >= tFace;
        ftagBg.attr('width', clear ? 250 : 150).attr('fill', clear ? C.ink : C.crimson); ftagTx.attr('x', clear ? 125 : 75).text(clear ? 'FACE CLEAR' : 'FACE'); fbox.attr('stroke', clear ? C.ink : C.crimson); corners.forEach(c => c.attr('stroke', clear ? C.ink : C.crimson));
        const ft = clear ? 0 : Math.sin(T * 10) * 3; xf(CK, 0, 0, 1, 0); CK.attr('transform', `translate(${ft.toFixed(1)} 0)`);
        // text boxes
        boxes.forEach(({n, gp, hz, bad, ok, b, i}) => {
          const tn = b.t, nq = span(T, tYour + (i - 2) * .09, .55), mv = b.over ? POP(nq) : 0, y = lerp(b.y0, b.y1, b.over ? mv : 0), x = b.over ? lerp(b.x0, BX, ease(nq)) : BX;
          const q = popIn(n, T, tn, {x, y, from: .35, len: .34, dy: b.over ? -60 : 0, dx: b.over ? (i % 2 ? 90 : -90) : 0, spin: i % 2 ? 10 : -10, rot: b.over ? (nq > 0 ? 0 : -3) : (i % 2 ? 2 : -2)});
          if (q <= 0) return; const flagged = b.over && T >= tCov && T < tYour + (i - 2) * .09 + .18, moved = b.over && T >= tYour + (i - 2) * .09 + .3;
          if (hz) hz.attr('opacity', flagged ? 1 : 0); if (bad) { bad.attr('opacity', flagged ? 1 : 0); bad.attr('transform', `translate(190 -36) scale(${(flagged ? 1 + .12 * Math.sin(T * 24) : 1).toFixed(3)}) translate(-190 36)`); }
          if (b.over && flagged) gp.attr('transform', `translate(${(Math.sin(T * 50 + i) * 5).toFixed(1)} 0)`); else gp.attr('transform', null);
          if (ok) ok.attr('opacity', T >= tn + .3 ? 1 : 0); if (b.over && moved) { gp.attr('opacity', 1); }
        });
        arrows.forEach((a, k) => { const t0 = tYour + (k) * .09 - .02, q = span(T, t0, .5); xf(a, BX + (k ? 120 : -90), 1090 + (k ? 20 : 0), .9, 0).attr('opacity', q > 0 && q < 1 ? (Math.sin(q * Math.PI)).toFixed(3) : 0); });
        const fk = span(T, tCov, .5); flash.attr('r', 60 + fk * 440).attr('opacity', fk > 0 && fk < 1 ? (.7 * (1 - fk)).toFixed(3) : 0);
        stampSet(chk, T, tFace, BX + 20, 1100, -8, .86); if (T < tFace) chk.attr('opacity', 0);
      }
    },
    metric(T) { return T < tIt ? {label: 'render', value: T < tHit ? 'READY' : T >= tVideo + .26 ? 'DONE' : 'MAKING', hot: true} : {label: 'text on face', value: T < tFace ? 'SCANNING' : 'NONE', hot: true}; },
  };
}
