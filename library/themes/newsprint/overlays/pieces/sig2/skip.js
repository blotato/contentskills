import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, hash, POP, lerp, TAU, stamp, draw, tf, vis, shake, wid, confetti, drifters, scribbleD, camKeys, zoneW, person} from './_h2.js';
// BEAT 02 "skipped step" (3.44-7.12 s): "And the step that makes your videos look good, it's the one almost everyone skips."
// A staircase of five checklist steps (wide scene). A plain grey video thumbnail hops up the steps and is POLISHED on the crimson step three (colour, captions, sparkles, "look good");
// then a crowd of little people, each carrying a plain thumbnail, climbs the same stairs and jumps OVER step three (it stays unticked): scribble on "almost", SKIPPED stamp on "skips".
// Camera: follows the thumbnail from step one to step three and pushes in on the polish, pulls back and pans with the crowd, stops on the skipped step and pushes in on the stamp.
const SX = [-20, 260, 540, 820, 1100], TOP = [1330, 1235, 1140, 1045, 950], BW = 250, KEY = 2;
const sparkleD = r => `M0 ${-r} Q${r * .1} ${-r * .1} ${r} 0 Q${r * .1} ${r * .1} 0 ${r} Q${-r * .1} ${r * .1} ${-r} 0 Q${-r * .1} ${-r * .1} 0 ${-r} Z`;
// positions along a list of segments [t0, t1, xa, ya, xb, yb, h]; holds the last end
function along(segs, u) {
  let p = [segs[0][2], segs[0][3], 0];
  for (const [t0, t1, xa, ya, xb, yb, h] of segs) {
    if (u < t0) break; const f = clamp((u - t0) / (t1 - t0)); p = [lerp(xa, xb, f), lerp(ya, yb, f) - h * 4 * f * (1 - f) - (h === 0 && f > 0 && f < 1 ? Math.abs(Math.sin(u * 34)) * 9 : 0), f > 0 && f < 1 ? (xb - xa) / (t1 - t0) : 0];
  }
  return p;
}
export function build(ctx) {
  const {st, g, wt} = ctx, root = g.append('g'), Z = zoneW(st, root), tw = s => wt[wid(ctx, s)] - .03;
  const tStep = tw('step'), tMakes = tw('makes'), tVid = tw('videos'), tLook = tw('look'), tGood = tw('good'), tAlmost = tw('almost'), tSkips = tw('skips');
  const dr = drifters(Z, {n: 12, seed: 9, x0: -200, x1: 1300});
  // ---- ground slabs + steps
  rr(Z, -900, TOP[0], 900 + SX[0], 1490 - TOP[0], 0, C.stone); rr(Z, SX[4] + BW / 2 - 10, TOP[4], 900, 1490 - TOP[4], 0, C.stone);
  rr(Z, -900, TOP[0] - 14, 900 + SX[0], 14, 0, C.ink); rr(Z, SX[4] + 100, TOP[4] - 14, 900, 14, 0, C.ink);
  const steps = SX.map((x, i) => {
    const c = Z.append('g'), ground = 1490, top = TOP[i];
    rr(c, x - BW / 2, top, BW, ground - top, 6, C.stone, {stroke: C.ink, sw: 3});
    rr(c, x - BW / 2 - 4, top - 14, BW + 8, 16, 5, i === KEY ? C.crimson : C.ink);
    const card = c.append('g'); rr(card, x - 106, top + 18, 212, 112, 18, i === KEY ? C.crimson : C.card, {stroke: C.ink, sw: 3}).attr('filter', st.url('lift'));
    text(card, x - 52, top + 120, String(i + 1), {font: F.grot, size: 96, weight: 900, color: i === KEY ? '#fff' : C.ink, anchor: 'middle'});
    circ(card, x + 52, top + 74, 32, i === KEY ? '#fff' : C.paper, {stroke: i === KEY ? '#fff' : C.ink, sw: 4}).attr('stroke-dasharray', i === KEY ? '0' : '9 7');
    const tk = card.append('g'); circ(tk, x + 52, top + 74, 32, C.ink); path(tk, `M${x + 36} ${top + 76} L${x + 48} ${top + 88} L${x + 70} ${top + 60}`, {stroke: '#fff', sw: 9});
    if (i === KEY) path(card, 'M0 0', {}); // placeholder keeps structure simple
    return {c, tk, x, top};
  });
  // sparkle icon on the key step's card (instead of a tick) and the flag
  const KS = steps[KEY]; const ks = Z.append('g').attr('transform', `translate(${SX[KEY] + 52} ${TOP[KEY] + 74})`); path(ks, sparkleD(30), {fill: C.crimson});
  const flag = Z.append('g'); path(flag, `M${SX[KEY] + 100} ${TOP[KEY] - 14} V 960`, {stroke: C.ink, sw: 6}); rr(flag, SX[KEY] + 100, 960, 220, 60, 8, C.crimson); text(flag, SX[KEY] + 210, 1002, 'the step', {font: F.grot, size: 34, weight: 800, color: '#fff', anchor: 'middle'});
  // ---- the thumbnail (raw + polished)
  const TH = Z.append('g'), raw = TH.append('g'), pol = TH.append('g');
  rr(raw, -100, -120, 200, 120, 12, C.stone, {stroke: C.mute, sw: 4}); path(raw, 'M-18 -84 L22 -60 L-18 -36 Z', {fill: C.mute}); rr(raw, -80, -22, 120, 10, 5, C.fog);
  rr(pol, -104, -124, 208, 128, 14, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); circ(pol, 44, -88, 22, C.crimson); path(pol, 'M-100 -4 L-100 -52 Q-50 -90 0 -52 T100 -60 L100 -4 Z', {fill: C.ink}); rr(pol, -70, -34, 140, 18, 6, C.crimson);
  const sp = [[-96, -112, 22], [100, -118, 18], [110, -40, 15], [-110, -34, 14]].map(([x, y, r], i) => { const s = Z.append('g'); path(s, sparkleD(r * 1.6), {fill: i % 2 ? C.ink : C.crimson}); return {s, x, y}; });
  const tSegs = [[0, .17, SX[0], TOP[0], SX[1], TOP[1], 70], [.18, .36, SX[1], TOP[1], SX[2], TOP[2], 70]];
  const th0 = tMakes + .0, T0 = th0 - .08;  // thumbnail appears on step one just before "makes"
  const hopT = [[T0, SX[0], TOP[0]], [T0 + .12, SX[0], TOP[0]]];
  const tPath = [[0, .0, SX[0], TOP[0], SX[0], TOP[0], 0], [.14, .31, SX[0], TOP[0], SX[1], TOP[1], 80], [.32, .5, SX[1], TOP[1], SX[2], TOP[2], 80], [1.04, 1.22, SX[2], TOP[2], SX[3], TOP[3], 80], [1.24, 1.4, SX[3], TOP[3], SX[4], TOP[4], 80], [1.42, 1.62, SX[4], TOP[4], 1800, TOP[4], 0]];
  // adjust start so landing on step three happens at "videos"
  const tA = tVid - .5;
  const polishSweep = Z.append('g'); rr(polishSweep, -18, -140, 36, 170, 12, '#fff', {op: .8});
  const look = Z.append('g'); rr(look, -190, -70, 380, 120, 20, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); text(look, 0, 28, 'look good', {font: F.italic, size: 92, color: C.crimson, anchor: 'middle'});
  // ---- the crowd
  const NP = 9, crowd = Array.from({length: NP}, (_, k) => {
    const {g: pg, legs} = person(Z.append('g'), k % 3 === 1 ? C.crimson : C.ink), th = pg.append('g'); rr(th, -42, -190, 84, 52, 7, C.stone, {stroke: C.mute, sw: 3}); path(th, 'M-8 -176 L10 -164 L-8 -152 Z', {fill: C.mute});
    return {pg, th, t0: tAlmost - .65 + k * .13, legs};
  });
  const cSegs = [[0, .28, -330, TOP[0], SX[0], TOP[0], 0], [.32, .5, SX[0], TOP[0], SX[1], TOP[1], 70], [.52, .9, SX[1], TOP[1], SX[3], TOP[3], 240], [.94, 1.12, SX[3], TOP[3], SX[4], TOP[4], 70], [1.14, 1.7, SX[4], TOP[4], 1800, TOP[4], 0]];
  // ---- scribble + stamp
  const SC = Z.append('g').attr('transform', `translate(${SX[KEY]} ${TOP[KEY] + 76})`), s1 = path(SC, scribbleD(190, 205, 3), {stroke: C.crimson, sw: 12}), s2 = path(SC, scribbleD(205, 220, 7), {stroke: C.ink, sw: 5});
  const SK = Z.append('g'), sk = stamp(SK, 'SKIPPED', {size: 116}); rr(sk, -300, -88, 600, 176, 10, C.card, {op: .94}).lower();
  const ring = circ(Z, SX[KEY], 1150, 10, 'none', {stroke: C.crimson, sw: 9}), conf = confetti(Z, {n: 24, seed: 5, spd: 720, life: 1.1});
  const tickAt = [tA + .14 + .17, tA + .32 + .17, 1e9, tA + 1.04 + .17, tA + 1.24 + .16];
  const cam = camKeys([[3.3, 0, 0, 1], [3.8, 180, 0, 1], [4.1, 40, -60, 1.12], [4.38, 0, -90, 1.3], [4.55, 0, -90, 1.3, -1.4], [4.95, 0, -90, 1.3, 0], [5.3, 280, 0, 1], [6.3, -230, 0, 1.04], [6.5, 0, -50, 1.0], [6.7, 0, -60, 1.22, -1.0], [7.0, 0, 0, 1.02, 0], [7.1, 0, 0, 1, 0]]);
  return {
    cam,
    seek(T) {
      dr.seek(T);
      const [sdx, sdy] = shake(T, tSkips + .02, 12, .6);
      steps.forEach((s, i) => {
        const q = span(T, tStep - .12 + i * .075, .36), pw = POP(q), done = T >= tickAt[i];
        tf(s.c, sdx, (1 - pw) * -520 + sdy, 1, 1, 0); vis(s.c, clamp(q * 8));
        s.tk.attr('opacity', done ? 1 : 0).attr('transform', done ? `translate(${s.x + 52} ${s.top + 74}) scale(${(1 + .5 * Math.max(0, Math.sin(clamp((T - tickAt[i]) / .3) * Math.PI))).toFixed(3)}) translate(${-s.x - 52} ${-s.top - 88})` : null);
      });
      const kq = span(T, tStep + .1, .36); ks.attr('opacity', clamp(kq * 6) * (1 - 0) ).attr('transform', `translate(${SX[KEY] + 52 + sdx} ${TOP[KEY] + 74 + sdy}) rotate(${T * 40}) scale(${(.2 + .8 * POP(kq)).toFixed(3)})`);
      // flag
      const fq = span(T, tStep, .32); flag.attr('opacity', clamp(fq * 6)).attr('transform', `translate(${sdx} ${(1 - POP(fq)) * -120 + sdy}) `);
      // thumbnail
      const u = T - tA, pth = along(tPath, u), pq = span(T, tMakes, .24), on = T >= tMakes && u < 1.62;
      const pk = clamp((T - tVid) / (tGood - tVid)), pe = ease(pk), polished = T >= tVid ? pe : 0, bob = u > .5 && u < 1.04 ? Math.sin(T * 9) * 6 : 0;
      const pulse = 1 + (T >= tVid && T < tGood + .3 ? .06 * Math.sin((T - tVid) * 18) : 0);
      tf(TH, pth[0] + sdx, pth[1] + bob + sdy, (.3 + .7 * POP(pq)) * pulse, (.3 + .7 * POP(pq)) * pulse, (u > .5 && u < 1.04 ? Math.sin(T * 5) * 4 : (pth[2] > 0 ? 8 : 0))); vis(TH, on ? clamp(pq * 6) : 0);
      raw.attr('opacity', 1 - polished); pol.attr('opacity', polished);
      const sw = span(T, tVid, .5); polishSweep.attr('transform', `translate(${SX[KEY] + sdx} ${TOP[KEY] - 0 + sdy}) translate(${lerp(-120, 120, sw)} 0) rotate(18)`).attr('opacity', sw > 0 && sw < 1 ? 1 : 0);
      sp.forEach((s, i) => { const q = span(T, tLook + i * .06, .3), e = POP(q); const rot = T * 60 + i * 40, on2 = q > 0 && u < 1.04 + .0 && T < tA + 1.04; tf(s.s, SX[KEY] + s.x * 1.1 + sdx, TOP[KEY] + s.y - 4 + sdy + Math.sin(T * 5 + i) * 6, e, e, rot); vis(s.s, on2 ? 1 : 0); });
      const lq = span(T, tLook, .32), le = POP(lq), lOut = span(T, tA + 1.0, .2);
      tf(look, 400 + (1 - le) * -60, 880 + sdy, (.3 + .7 * le) * (1 - lOut), (.3 + .7 * le) * (1 - lOut), -6 + (1 - le) * 20 + Math.sin(T * 3) * 2); vis(look, lq > 0 && lOut < 1 ? clamp(lq * 6) : 0);
      // crowd
      crowd.forEach((c, k) => {
        const uc = T - c.t0, p = along(cSegs, uc), q = span(T, c.t0 - .02, .12), onc = T >= c.t0 - .02 && uc < 1.8;
        tf(c.pg, p[0] + sdx, p[1] + sdy, 1, 1, p[2] > 0 ? 6 : 0); vis(c.pg, onc ? clamp(q * 8) : 0);
        c.th.attr('transform', `translate(0 ${(Math.sin(T * 10 + k) * 3).toFixed(1)})`);
      });
      const q1 = span(T, tAlmost, .45), q2 = span(T, tAlmost + .12, .45);
      draw(s1, ease(q1)).attr('opacity', q1 > 0 ? 1 : 0); draw(s2, ease(q2)).attr('opacity', q2 > 0 ? 1 : 0);
      const sq = span(T, tSkips, .3), sk2 = 1 + 1.2 * (1 - POP(sq));
      tf(SK, SX[KEY] + 20 + sdx, 1010 + sdy, sk2, sk2, -8); vis(SK, clamp(sq * 5) * .98);
      const rq = span(T, tSkips, .5); ring.attr('r', 60 + 480 * ease(rq)).attr('opacity', rq > 0 && rq < 1 ? .7 * (1 - rq) : 0); conf.seek(T, tSkips, SX[KEY], 1010);
    },
    metric(T) { return T >= tSkips ? {label: 'skipped', value: '1', hot: true} : {label: 'steps ticked', value: tickAt.filter(t => T >= t).length + ' / 5'}; },
  };
}
