import {C, F, text, rr, circ, path, stamp, stampSet, span, clamp, ease, smooth, lerp, hash, TAU, NIGHT, wid, zoneG, place, tick, drifters, rays, confetti, bounce, POP, xf, easeIn} from '../_b4.js';
// Beat 'line' (50.4-56.8 s), v4b. ONE focal object at a time:
//  1 a big prompt box pops in, "make a reel" is typed while L-I-N-E keycaps fall and are sucked into it, a 1 LINE badge slams on its corner
//  2 the box is thrown off and three tool windows (Claude Code, Cursor, Codex) FALL onto each other in a pile, each types the line
//  3 the pile is whipped away, a big phone drops in whose screen lists four stages (writes, voices, animates, renders): each row slides in, spins, checks, and its piece builds the reel;
//    a RENDERED stamp slams. Output chips are thrown into a small floor pile (bottom 25%) that never touches the phone.
export function build(ctx) {
  const {st, a, b} = ctx, w = k => ctx.wt[wid(ctx, k)];
  const tType = w('type'), tLine = w('line'), tInto = w('into'), tClaude = w('claude'), tCursor = w('cursor'), tCodex = w('codex'), tAnd = w('and'), tWr = w('writes'), tVo = w('voices'), tAn = w('animates'), tRe = w('renders'), tReel = w('reel');
  const g = zoneG(st, ctx.g), dr = drifters(g, {n: 14, seed: 9, y1: 1330});
  const TC = tAnd - .03;                                          // phase 3 starts: the tool windows are whipped out, the phone drops in
  const BY = 960, PHX = 540, PHY = 995, PS = 1.35;
  const ray = rays(g, {n: 14, color: C.fog, op: .5});

  // ---------------------------------------------------------------- concept 1: big prompt box
  const bar = g.append('g'), bi = bar.append('g'); rr(bi, -450, -130, 900, 260, 46, NIGHT.bg).attr('filter', st.url('lift')); rr(bi, -415, -85, 90, 90, 24, C.crimson); text(bi, -370, 8, '>', {font: F.mono, size: 66, weight: 700, color: C.card, anchor: 'middle'});
  const PROMPT = 'make a reel', typedT = text(bi, -290, 12, '', {font: F.mono, size: 96, weight: 500, color: NIGHT.ink}), caret = rr(bi, -290, -62, 10, 100, 4, C.crimson);
  rr(bi, -415, 62, 830, 8, 4, NIGHT.line);
  const badge = bar.append('g'); rr(badge, -130, -40, 260, 80, 40, C.crimson).attr('filter', st.url('lift')); text(badge, 0, 19, '1 LINE', {font: F.grot, size: 54, weight: 900, color: C.card, anchor: 'middle', track: .02});
  const keys = [...'LINE'].map((ch, i) => { const n = g.append('g'); rr(n, -58, -50, 116, 116, 24, C.stone); rr(n, -58, -58, 116, 116, 24, C.card, {stroke: C.fog, sw: 3}); text(n, 0, 34, ch, {font: F.grot, size: 84, weight: 900, anchor: 'middle'}); return n; });

  // ---------------------------------------------------------------- concept 2: three tool windows
  const glyphs = {
    claude: p => { for (let i = 0; i < 3; i++) path(p, `M ${Math.cos(i * TAU / 6) * 26} ${Math.sin(i * TAU / 6) * 26} L ${-Math.cos(i * TAU / 6) * 26} ${-Math.sin(i * TAU / 6) * 26}`, {stroke: C.crimson, sw: 9}); },
    cursor: p => path(p, 'M -16 -26 L -16 24 L -4 12 L 6 32 L 16 27 L 6 8 L 24 8 Z', {fill: C.card, stroke: C.card, sw: 4}),
    codex: p => text(p, 0, 12, '>_', {font: F.mono, size: 36, weight: 700, color: C.card, anchor: 'middle'})
  };
  const tools = [['Claude Code', 'claude', tClaude, 410, 880, -5], ['Cursor', 'cursor', tCursor, 650, 1030, 4], ['Codex', 'codex', tCodex, 430, 1180, -3]].map(([label, gl, t, x, y, rot], i) => {
    const n = g.append('g'), inn = n.append('g'); rr(inn, -270, -125, 540, 250, 34, NIGHT.bg).attr('filter', st.url('lift'));
    [-232, -206, -180].forEach((dx, k) => circ(inn, dx, -92, 9, k ? NIGHT.dim : C.crimson));
    circ(inn, -205, -20, 40, NIGHT.bg2, {stroke: NIGHT.line, sw: 3}); const gg = inn.append('g').attr('transform', 'translate(-205 -20)'); glyphs[gl](gg);
    text(inn, -148, -6, label, {font: F.grot, size: 46, weight: 800, color: NIGHT.ink});
    rr(inn, -240, 42, 480, 66, 20, NIGHT.bg2, {stroke: NIGHT.line, sw: 2}); text(inn, -216, 86, '>', {font: F.mono, size: 34, weight: 700, color: C.crimson});
    const ty = text(inn, -176, 86, '', {font: F.mono, size: 32, weight: 500, color: NIGHT.ink}), spin = inn.append('g').attr('transform', 'translate(214 75)'); path(spin, 'M 0 -16 A 16 16 0 1 1 -16 0', {stroke: C.crimson, sw: 6});
    return {n, inn, ty, spin, t, x, y, rot, i, label};
  });

  // ---------------------------------------------------------------- concept 3: phone whose screen lists the four stages
  const STAGES = [['writes', tWr], ['voices', tVo], ['animates', tAn], ['renders', tRe]];
  const phone = g.append('g'), ph = phone.append('g'); rr(ph, -160, -280, 320, 560, 54, C.ink).attr('filter', st.url('lift')); rr(ph, -146, -266, 292, 532, 42, C.card); rr(ph, -46, -255, 92, 24, 12, C.ink);
  const clipId = st.uid('lph'); st.defs.append('clipPath').attr('id', clipId).append('rect').attr('x', -146).attr('y', -266).attr('width', 292).attr('height', 532).attr('rx', 42);
  const scr = ph.append('g').attr('clip-path', `url(#${clipId})`);
  const rows = STAGES.map(([lb, t], i) => {
    const n = scr.append('g'); rr(n, -128, -34, 256, 68, 22, C.paper, {stroke: C.fog, sw: 3});
    const sp = n.append('g').attr('transform', 'translate(-94 0)'); circ(sp, 0, 0, 20, null, {stroke: C.fog, sw: 7}); const arc = path(sp, 'M 0 -20 A 20 20 0 0 1 20 0', {stroke: C.crimson, sw: 8}); const dn = circ(sp, 0, 0, 22, C.ink), ck = path(sp, 'M -10 1 L -3 9 L 11 -8', {stroke: C.card, sw: 6});
    text(n, -60, 14, lb, {font: F.grot, size: 40, weight: 800});
    return {n, sp, arc, dn, ck, t, i};
  });
  const cells = [0, 1, 2, 3].map(i => scr.append('g').attr('transform', `translate(${i % 2 ? 66 : -66} ${i < 2 ? 132 : 206})`));
  [[-48, -14, 80], [-48, 4, 56], [-48, 22, 70]].forEach(([x, y, wd], i) => rr(cells[0], x, y - 6, wd, 10, 5, i === 1 ? C.crimson : C.ink));
  const wave = Array.from({length: 9}, (_, i) => rr(cells[1], -50 + i * 11.5, 0, 7, 10, 3, C.ink));
  path(cells[2], 'M -50 22 C -20 22 -10 -24 50 -24', {stroke: C.crimson, sw: 7}); circ(cells[2], 50, -24, 7, C.crimson);
  rr(cells[3], -52, 8, 104, 10, 5, C.fog); const prog = rr(cells[3], -52, 8, 0, 10, 5, C.crimson); circ(cells[3], 0, -14, 15, C.ink); path(cells[3], 'M -4 -21 L 9 -14 L -4 -7 Z', {fill: C.card, stroke: C.card, sw: 2});
  const CH = [['writes', 150, 1435], ['voices', 330, 1438], ['animates', 520, 1434], ['renders', 710, 1438], ['reel', 880, 1432], ['reel', 110, 1385], ['reel', 970, 1385]];
  const chipsN = CH.map(([s, x, y], i) => { const n = g.append('g'); rr(n, -90, -28, 180, 56, 14, i < 4 ? C.card : C.ink, {stroke: C.ink, sw: 4}).attr('filter', st.url('lift')); text(n, 0, 10, s, {font: F.mono, size: 28, weight: 700, color: i < 4 ? C.ink : C.card, anchor: 'middle'}); return n; });
  const done = stamp(g, 'RENDERED', {size: 62}), cf = confetti(g, {n: 28, seed: 21});

  return {
    seek(T) {
      dr.seek(T);
      // ---------------- concept 1
      const outBar = {t: tClaude - .12, len: .3, dx: -1000, dy: -120, rot: -24};
      place(bar, T, {x: 540, y: BY, t0: a - .12, len: .34, from: .4, fy: 200, spin: 4, rot: 0, idle: {ay: 6, ar: 1, f: .55}, out: outBar});
      const typedN = Math.round(PROMPT.length * clamp((T - (tType - .03)) / (tLine + .15 - (tType - .03))));
      typedT.text(PROMPT.slice(0, typedN)); caret.attr('x', -290 + typedN * 57.5 + 6).attr('opacity', Math.sin(T * 11) > 0 ? 1 : .2);
      place(badge, T, {x: 330, y: -128, t0: tLine - .03, len: .3, from: .1, spin: 18, rot: 4, fy: -150, idle: {ar: 2.5, ay: 4, f: .9}});
      keys.forEach((k, i) => place(k, T, {x: 540 + (i - 1.5) * 128, y: 665, t0: tType - .03 + i * .1, len: .7, mode: 'fall', fy: -330, spin: i % 2 ? 40 : -40, rot: (i - 1.5) * 4, idle: {ay: 6, ar: 3, f: .8}, seed: i, out: {t: tLine + .3 + i * .05, len: .3, dy: 150, shrink: .9}}));
      // ---------------- concept 2
      tools.forEach(tl => {
        const tt = tl.t - .03; place(tl.n, T, {x: tl.x, y: tl.y, t0: tt, len: .8, mode: 'fall', fy: -620, spin: tl.i % 2 ? 24 : -24, rot: tl.rot, idle: {ay: 6, ax: 4, ar: 1.6, f: .55}, seed: tl.i, out: {t: TC + tl.i * .05, len: .3, dx: tl.i === 1 ? 1000 : -1000, dy: 60 * tl.i, rot: tl.i === 1 ? 40 : -40}});
        tl.ty.text(PROMPT.slice(0, Math.round(PROMPT.length * clamp((T - tt - .3) / .5)))); tl.spin.attr('transform', `translate(214 75) rotate(${(T * 420 % 360).toFixed(0)})`);
      });
      // ---------------- concept 3
      place(phone, T, {x: PHX, y: PHY, s: PS, t0: TC, len: .8, mode: 'fall', fy: -700, spin: 10, rot: 1.5, idle: {ay: 9, ar: 2.2, f: .55}});
      rows.forEach(r => {
        place(r.n, T, {x: 0, y: -196 + r.i * 82, t0: r.t - .03, len: .3, from: .5, fx: -320, spin: -4, rot: 0});
        const dq = span(T, r.t + .45, .25), d = dq > 0; r.dn.attr('opacity', d ? 1 : 0); r.ck.attr('opacity', d ? 1 : 0); r.arc.attr('opacity', d ? 0 : 1); r.sp.attr('transform', `translate(-94 0) rotate(${d ? 0 : (T * 480 % 360).toFixed(0)})`);
      });
      cells.forEach((c, i) => { const pq = span(T, STAGES[i][1] + .45, .3), e = POP(pq); const bx = i % 2 ? 66 : -66, by = i < 2 ? 132 : 206; if (pq <= 0) c.style('display', 'none'); else { c.style('display', null); xf(c, bx, by + (1 - e) * 40, .5 + .5 * e, 0).attr('opacity', clamp(pq * 6).toFixed(3)); } });
      wave.forEach((r, i) => { const h = 8 + (.5 + .5 * Math.sin(T * 9 + i * .8)) * 34; r.attr('y', (17 - h).toFixed(1)).attr('height', h.toFixed(1)); });
      prog.attr('width', (104 * clamp((T - tRe) / (tReel - tRe + .4))).toFixed(1));
      chipsN.forEach((n, i) => { const [, x, y] = CH[i], side = x < 540 ? -1 : 1, t0 = i < 4 ? STAGES[i][1] + .3 : tReel - .03 + (i - 4) * .12; place(n, T, {x, y, s: .78, t0, len: .55, from: .5, fx: side * 700, fy: -160, spin: side * 40, rot: (i - 3) * 6, idle: {ar: 2.4, ay: 3, f: .7}, seed: i}); });
      ray.seek(T, tReel - .03, PHX, PHY, 9);
      if (T >= tReel - .03) { stampSet(done, T, tReel - .03, 540, 1180, -9, 1); done.style('display', null); } else done.style('display', 'none');
      cf.seek(T, tReel - .03, 540, 1180);
    },
    metric() { return {label: 'lines', value: '1', hot: true}; }
  };
}
