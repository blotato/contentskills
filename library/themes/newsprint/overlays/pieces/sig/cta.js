import {C, F, text, rr, circ, path, draw, stamp, stampSet, span, clamp, ease, smooth, lerp, hash, TAU, NIGHT, wid, zoneG, place, tick, drifters, rays, confetti, bounce, POP, xf, easeIn} from '../_b4.js';
// Beat 'cta' (62.3-66.0 s), v4. Concept 1: the comment bar that the previous beat pushed up rises, S-K-I-L-L keycaps fall onto it one by one and are typed into it.
// Concept 2: a big red SKILL bubble SLAMS in (on the word), covering the bar (swept down) and keycaps (swept up); reply comments tumble out around it and spill past both screen edges.
// Concept 3: the bubble is thrown off and a DM window falls in, the message "the exact system" is typed, a folder counts 0 -> 221 files while file chips
// keep raining into a heap that overflows the window, and a THE SYSTEM stamp slams. Nothing is ever empty: the final state is the full heap.
export function build(ctx) {
  const {st, a, b} = ctx, w = k => ctx.wt[wid(ctx, k)];
  const tCom = w('comment'), tSk = w('skill'), tAnd = w('and'), tSend = w('send'), tExact = w('exact'), tSys = w('system');
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 14, seed: 17});
  const ray = rays(g, {n: 14, color: C.fog, op: .5});
  const LET = [...'SKILL'], BY = 905, TS = tSk - .03, T3 = tAnd - .03;
  const files = ['SKILL.md', 'patterns.md', 'motion.py', 'craft.py', 'rules.md', 'tts.py'];

  // ---------------------------------------------------------------- reply rows (spill past both edges), under everything
  const reps = Array.from({length: 4}, (_, i) => { const n = g.append('g'); rr(n, -300, -44, 600, 88, 26, NIGHT.bg).attr('filter', st.url('lift')); circ(n, -250, 0, 28, NIGHT.bg2, {stroke: C.crimson, sw: 4}); text(n, -250, 11, 'ABCDEFGH'[i], {font: F.grot, size: 28, weight: 800, color: NIGHT.ink, anchor: 'middle'}); text(n, -196, 12, 'skill', {font: F.grot, size: 42, weight: 800, color: NIGHT.ink}); path(n, 'M 250 6 C 236 -14 212 2 250 34 C 288 2 264 -14 250 6 Z', {fill: C.crimson}); return n; });

  // ---------------------------------------------------------------- comment bar + keys
  const bar = g.append('g'); rr(bar, -430, -60, 860, 120, 60, NIGHT.bg).attr('filter', st.url('lift')); circ(bar, -370, 0, 30, NIGHT.bg2, {stroke: NIGHT.line, sw: 3});
  const ph = text(bar, -320, 10, 'Add a comment…', {font: F.grot, size: 32, weight: 500, color: NIGHT.dim}), typed = text(bar, -320, 14, '', {font: F.grot, size: 56, weight: 800, color: NIGHT.ink}), caret = rr(bar, -320, -30, 7, 60, 3, C.crimson);
  circ(bar, 385, 0, 34, C.crimson); path(bar, 'M 385 14 V -12 M 373 -2 L 385 -14 L 397 -2', {stroke: C.card, sw: 7});
  const keys = LET.map((ch, i) => { const n = g.append('g'); rr(n, -58, -50, 116, 116, 24, C.stone); rr(n, -58, -58, 116, 116, 24, C.card, {stroke: C.fog, sw: 3}); text(n, 0, 34, ch, {font: F.grot, size: 84, weight: 900, anchor: 'middle'}); return n; });
  const KT = i => tCom - .03 + i * .08;

  // ---------------------------------------------------------------- the big bubble
  const bub = g.append('g'), bubIn = bub.append('g'), drawBub = (p, dx, dy, fill) => { const n = p.append('g').attr('transform', `translate(${dx} ${dy})`); rr(n, -350, -95, 700, 190, 70, fill); path(n, 'M -270 80 L -330 150 L -170 86 Z', {fill, stroke: fill, sw: 6}); return n; };
  drawBub(bubIn, 14, 14, C.ink); drawBub(bubIn, 0, 0, C.crimson); text(bubIn, 0, 56, 'SKILL', {font: F.grot, size: 156, weight: 900, color: C.card, anchor: 'middle', track: .01});
  const cf = confetti(g, {n: 26, seed: 41}), cf2 = confetti(g, {n: 24, seed: 43});

  // ---------------------------------------------------------------- DM window with the folder
  const dm = g.append('g'), di = dm.append('g'); rr(di, -380, -260, 760, 520, 40, NIGHT.bg).attr('filter', st.url('lift'));
  circ(di, -330, -212, 28, NIGHT.bg2, {stroke: C.crimson, sw: 4}); text(di, -285, -200, 'you', {font: F.grot, size: 40, weight: 800, color: NIGHT.ink}); rr(di, -285, -184, 90, 8, 4, NIGHT.line);
  const pill = di.append('g'); rr(pill, 0, -150, 350, 72, 36, C.crimson); const msg = text(pill, 28, -102, '', {font: F.grot, size: 38, weight: 800, color: C.card});
  const fold = di.append('g'); rr(fold, -340, -50, 680, 280, 34, C.card); const fi = fold.append('g').attr('transform', 'translate(-250 90)'); path(fi, 'M -60 -50 H -20 L 0 -30 H 60 V 50 H -60 Z', {fill: C.crimson, stroke: C.ink, sw: 7}); path(fi, 'M -60 -14 H 60', {stroke: C.ink, sw: 7});
  const cnt = text(fold, -150, 135, '0', {font: F.grot, size: 168, weight: 900, color: C.crimson}), cntL = text(fold, 220, 135, 'files', {font: F.grot, size: 56, weight: 800, color: C.ink, anchor: 'middle'}); text(fold, -200, -4, 'system', {font: F.mono, size: 32, weight: 700, color: '#8A857C'});
  const chips = Array.from({length: 14}, (_, i) => { const n = g.append('g'); rr(n, -100, -30, 200, 60, 16, i % 4 === 0 ? C.ink : C.card, {stroke: C.ink, sw: 4}).attr('filter', st.url('lift')); text(n, 0, 10, files[i % files.length], {font: F.mono, size: 28, weight: 700, color: i % 4 === 0 ? C.card : C.ink, anchor: 'middle'}); return n; });
  const sys = stamp(g, 'THE SYSTEM', {size: 66});

  return {
    seek(T) {
      dr.seek(T);
      // ---- concept 1: bar rises, keys fall and are typed
      const landed = LET.filter((c, i) => T >= KT(i) + .3).length;
      place(bar, T, {x: 540, y: BY, s: 1.1, t0: a - .12, len: .34, from: .4, fy: 220, spin: 4, rot: 0, idle: {ay: 6, ar: 1, f: .55}, out: {t: TS, len: .3, dy: 420, rot: 8}});
      typed.text(LET.slice(0, landed).join('').toLowerCase()); ph.attr('opacity', landed ? 0 : 1); caret.attr('x', -320 + landed * 34 + 4).attr('opacity', Math.sin(T * 11) > 0 ? 1 : .2);
      keys.forEach((k, i) => place(k, T, {x: 165 + i * 187.5, y: 700, t0: KT(i), len: .7, mode: 'fall', fy: -330, spin: i % 2 ? 40 : -40, rot: (i - 2) * 4, idle: {ay: 6, ar: 3, f: .8}, seed: i, out: {t: TS, len: .3, dy: -330, rot: (i - 2) * 30}}));
      // ---- concept 2: bubble slams, replies tumble out
      const bq = span(T, TS, .22), ob = easeIn(span(T, T3, .3));
      if (bq <= 0 || ob >= 1) bub.style('display', 'none'); else { bub.style('display', null); const k = 1 + (1 - ease(bq)) * 1.2; xf(bub, 540 + ob * 1000, 870 + Math.sin(T * 3.1) * 7 - ob * 100, 1.25 * k, -5 + Math.sin(T * 2.2) * 2.2 + ob * 30).attr('opacity', clamp(bq * 4).toFixed(3)); }
      ray.seek(T, TS, 540, 870, 8); cf.seek(T, TS, 540, 870);
      reps.forEach((n, i) => { const side = i % 2 ? 1 : -1; place(n, T, {x: i % 2 ? 840 : 240, y: 1425 - Math.floor(i / 2) * 90 + (i % 2) * 8, t0: tSk - .03 + i * .12, len: .55, from: .5, fx: side * 800, fy: -120, spin: side * 30, rot: side * 3, idle: {ar: 1.6, ay: 3, ax: 4, f: .6}, seed: i}); });
      // ---- concept 3: arrow, DM, folder, files
      place(dm, T, {x: 540, y: 955, s: 1.1, t0: T3, len: .8, mode: 'fall', fy: -700, spin: -10, rot: 1.2, idle: {ay: 6, ar: 1.1, f: .55}});
      msg.text('the exact system'.slice(0, Math.round(16 * clamp((T - (tExact - .3)) / .5))));
      const pq = POP(span(T, tExact - .35, .28)); xf(pill, 0, 0, .5 + .5 * pq, 0).attr('opacity', clamp(pq * 5).toFixed(3));
      xf(fi, -250, 90, 1 + .06 * Math.sin(T * 6), Math.sin(T * 3) * 4).attr('transform', `translate(-250 ${(90 + Math.sin(T * 5) * 8).toFixed(1)}) rotate(${(Math.sin(T * 3) * 5).toFixed(1)})`);
      const fc = Math.round(tick(T, tExact - .2, tExact + .85, 0, 221)); cnt.text(String(fc));
      chips.forEach((n, i) => { const row = i < 7 ? 0 : 1, c = row ? i - 7 : i, side = c % 2 ? 1 : -1; place(n, T, {x: row ? 170 + c * 135 : 105 + c * 135, y: row ? 1362 : 1428, s: .78, t0: tExact - .03 + i * .12, len: .55, from: .5, fx: side * 800, fy: -150, spin: side * 45, rot: (i - 7) * 4, idle: {ar: 2.4, ay: 3, f: .7}, seed: i}); });
      if (T >= tSys - .03) { stampSet(sys, T, tSys - .03, 540, 1215, -8, 1); sys.style('display', null); } else sys.style('display', 'none');
      cf2.seek(T, tSys - .03, 540, 1215);
    },
    metric(T) { return T < TS ? {label: 'comment', value: 'SKILL', hot: true} : {label: 'files sent', value: String(Math.round(tick(T, tExact - .2, tExact + .85, 0, 221))), hot: true}; }
  };
}
