import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, NIGHT, measure, wid, zoneG, place, rays, confetti, drifters, easeIn} from '../_b4.js';
import {drawOn} from './_fx4.js';
// Beat 'comment' (38.32-41.44): "Comment edit, and I'll send you the link."  (the last beat: holds and exits late)
// concept 1: a dark comment bubble pops in and the word "edit" is typed into it letter by letter, cursor blinking.
// concept 2: a reply bubble with bouncing typing dots appears, a red reply arrow whips out (draw-on) carrying a LINK chip that rides the arrow and lands in the reply.
// concept 3: a halftone dot sweep covers the picture, and as it dissolves a held final card (comment EDIT, link chip) springs up on a turning sunburst.
const LET = [...'edit'], FS = 170;
export function build(ctx) {
  const {st, wt} = ctx, tw = (s, nth = 0) => wt[wid(ctx, s, nth)] - .03;
  const tCom = Math.min(tw('comment'), ctx.a - .1), tEdit = tw('edit'), tIll = tw("i'll"), tSend = tw('send'), tThe = tw('the'), tLink = tw('link'), tH = tLink + .32, tSwap = tH + .5;
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 14, seed: 33}), ray = rays(g, {n: 16, color: C.fog, op: .6}), cf = confetti(g, {n: 30, seed: 41});
  // ---------------- concept 1: comment bubble with typed "edit"
  const A = g.append('g'), Ai = A.append('g'); rr(Ai, -400, -150, 800, 300, 80, NIGHT.bg).attr('filter', st.url('lift')); path(Ai, 'M-300 140 L-350 215 L-200 145 Z', {fill: NIGHT.bg, stroke: NIGHT.bg, sw: 8});
  circ(Ai, -325, -90, 34, NIGHT.bg2, {stroke: C.crimson, sw: 5}); text(Ai, -325, -79, 'Y', {font: F.grot, size: 34, weight: 800, color: NIGHT.ink, anchor: 'middle'}); text(Ai, -270, -78, 'comment', {font: F.mono, size: 30, weight: 500, color: NIGHT.dim});
  const ph = text(Ai, -340, 70, 'Add a comment…', {font: F.grot, size: 50, weight: 500, color: NIGHT.dim});
  const X0 = -340, letters = LET.map((c, i) => { const x = X0 + measure(LET.slice(0, i).join(''), FS, {font: F.grot, weight: 900}), n = Ai.append('g'); text(n, 0, 0, c, {font: F.grot, size: FS, weight: 900, color: NIGHT.ink}); return {n, x, i}; });
  const cur = rr(Ai, X0, 8, 12, 118, 5, C.crimson);
  // ---------------- concept 2: reply bubble, dots, arrow, chip
  const B = g.append('g'), Bi = B.append('g'); rr(Bi, -380, -105, 760, 210, 60, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); path(Bi, 'M300 98 L350 165 L210 100 Z', {fill: C.card, stroke: C.ink, sw: 5}); rr(Bi, 240, 94, 80, 12, 0, C.card);
  circ(Bi, -300, 0, 42, C.crimson); text(Bi, -300, 13, 'ME', {font: F.grot, size: 34, weight: 900, color: C.card, anchor: 'middle'});
  const dots = [0, 1, 2].map(i => circ(Bi, -170 + i * 70, 0, 20, C.ink));
  const ARR = 'M 790 975 C 1020 985 1015 1175 800 1155', arrow = g.append('g'), ap = path(arrow, ARR, {stroke: C.crimson, sw: 30}), AL = ap.node().getTotalLength?.() ?? 500, ah = path(arrow, 'M 775 1155 L 840 1105 L 845 1200 Z', {fill: C.crimson, stroke: C.crimson, sw: 10});
  const chip = g.append('g'); rr(chip, -170, -62, 340, 124, 62, C.crimson).attr('filter', st.url('lift')); path(chip, 'M-120 14 a16 16 0 0 1 0 -28 h30 a16 16 0 0 1 0 28 Z M-96 -14 h60', {stroke: C.card, sw: 9}).attr('transform', 'translate(0 0)'); text(chip, 28, 20, 'LINK', {font: F.grot, size: 58, weight: 900, color: C.card, anchor: 'middle', track: .04});
  // ---------------- concept 3: halftone + final card
  const COLS = 19, ROWS = 16, hd = [];
  const HT = g.append('g'); for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) hd.push({c, r, n: circ(HT, c * 60 + (r % 2 ? 30 : 0), 556 + r * 60, 0, C.ink)});
  const FIN = g.append('g'), Fi = FIN.append('g'); rr(Fi, -410, -310, 820, 620, 50, C.card).attr('filter', st.url('lift')); rr(Fi, -410, -310, 820, 96, 50, C.ink); rr(Fi, -410, -260, 820, 46, 0, C.ink); text(Fi, -370, -240, '// COMMENT', {font: F.mono, size: 38, weight: 700, color: C.card, track: .06}); circ(Fi, 360, -262, 14, C.crimson);
  text(Fi, 0, 110, 'edit', {font: F.italic, size: 360, color: C.crimson, anchor: 'middle'}); const ul = path(Fi, 'M-250 150 C-120 190 120 120 250 168', {stroke: C.ink, sw: 12});
  const fc = Fi.append('g'); rr(fc, -165, 205, 330, 84, 42, C.ink); text(fc, 0, 264, 'LINK', {font: F.grot, size: 50, weight: 900, color: C.card, anchor: 'middle', track: .05});
  const pt = T => { const u = clamp((T - tThe) / (tLink - tThe)), p = ap.node().getPointAtLength?.(AL * ease(u)) ?? {x: 540, y: 1100}; return {x: p.x, y: p.y, u}; };
  return {
    seek(T) {
      dr.seek(T);
      const pre = T < tSwap;
      // ---- typed bubble
      place(A, T, {x: 540, y: 810, t0: tCom, len: .45, from: .3, fx: -120, fy: -200, spin: -9, rot: -2, idle: {ay: 9, ar: 1.6, f: .5}}); A.style('display', T >= tCom && pre ? null : 'none');
      const nL = LET.filter((c, i) => T >= tEdit + i * .09).length; ph.attr('opacity', nL ? 0 : 1);
      letters.forEach(({n, x, i}) => { const q = POP(span(T, tEdit + i * .09, .28)); xf(n, x, 70 + 62, .3 + .7 * q, (1 - q) * -14).attr('opacity', T >= tEdit + i * .09 ? clamp(q * 6) : 0); });
      const cx = X0 + measure(LET.slice(0, nL).join(''), FS, {font: F.grot, weight: 900}) + 6; cur.attr('x', cx).attr('opacity', Math.sin(T * 12) > -.2 ? 1 : .1);
      // ---- reply bubble, dots, arrow, chip
      place(B, T, {x: 540, y: 1240, t0: tIll, len: .45, from: .3, fx: 160, fy: 140, spin: 10, rot: 1.5, idle: {ay: 8, ar: 1.4, f: .6, ax: 5}}); B.style('display', T >= tIll && pre ? null : 'none');
      const landed = T >= tLink + .2; dots.forEach((d, i) => d.attr('transform', `translate(0 ${(-14 * Math.abs(Math.sin(T * 9 + i * .9))).toFixed(1)})`).attr('opacity', landed ? 0 : 1));
      const aq = span(T, tSend, .3); drawOn(ap, ease(aq)); const hq = POP(span(T, tSend + .2, .3)); xf(ah, 0, 0, 1, 0); ah.attr('transform', `translate(800 1155) scale(${(.2 + .8 * hq).toFixed(3)}) translate(-800 -1155)`).attr('opacity', aq > .6 ? 1 : 0); arrow.style('display', T >= tSend && pre ? null : 'none');
      const cp = pt(T), land = POP(span(T, tLink - .02 + .0, .32)), cpq = POP(span(T, tThe, .3));
      const cxp = cp.u < 1 ? cp.x : lerp(cp.x, 540, land), cyp = cp.u < 1 ? cp.y : lerp(cp.y, 1240, land);
      if (T < tThe || !pre) chip.style('display', 'none'); else { chip.style('display', null); xf(chip, cxp, cyp + Math.sin(T * 20) * (cp.u < 1 ? 5 : 0), (.35 + .65 * cpq) * (cp.u < 1 ? .7 : .7 + .5 * land), (cp.u < 1 ? -14 + 30 * cp.u : 0) + (1 - cpq) * 24).attr('opacity', clamp(cpq * 5)); }
      // ---- halftone sweep, then the held final card
      const live = T >= tH - .01 && T < tH + 1.3; HT.style('display', live ? null : 'none');
      if (live) hd.forEach(({c, r, n}) => { const sd = (c / COLS * .5 + r / ROWS * .5) * .25, k = ease((T - tH - sd) / .3) - ease((T - tH - .5 - sd) / .35); n.attr('r', (Math.max(0, k) * 31).toFixed(1)); });
      const fq = POP(span(T, tSwap, .5)); FIN.style('display', T >= tSwap ? null : 'none');
      xf(FIN, 540, 1020 + Math.sin(T * 2.4) * 10, .3 + .7 * fq, -2.5 + (1 - fq) * -12 + Math.sin(T * 1.7) * 1.8).attr('opacity', clamp(fq * 5));
      drawOn(ul, ease(span(T, tSwap + .2, .3))); const lq = POP(span(T, tSwap + .3, .36)); xf(fc, 0, 0, .3 + .7 * lq, (1 - lq) * 10).attr('opacity', clamp(lq * 5));
      ray.seek(T, tSwap, 540, 1020, 7); cf.seek(T, tSwap, 540, 1020);
    },
    metric(T) { return T < tEdit ? {label: 'comment', value: '...'} : T < tSwap ? {label: 'comment', value: 'EDIT', hot: true} : {label: 'link', value: 'SENT', hot: true}; },
  };
}
