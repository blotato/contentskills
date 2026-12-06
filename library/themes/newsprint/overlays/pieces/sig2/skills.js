import {C, F, text, rr, circ, path, NIGHT, span, clamp, ease, hash, measure, POP, lerp, stamp, stampSet, tf, vis, shake, wid, drifters, confetti, camKeys, zoneW, appWin} from './_h2.js';
// BEAT "skills" (9.76-13.96): "and type set up Blotato content skills. It installs everything for you."
// A terminal window types the exact command on the spoken words ($ set up Blotato content skills) above a skills folder tree that waits as ghost rows;
// on "It" the terminal prints an installing bar and the folder tree installs by itself: rows light up and crimson checks tick down; INSTALLED stamp on "everything", FOR YOU sticker on "for".
// Camera: push in on the command and pan along it as it is typed, drop down to the tree as the checks tick, pull back on the stamp.
const CMD = ['set', 'up', 'Blotato', 'content', 'skills'];
const ROWS = [['skills/', 0, 'd'], ['blotato/', 1, 'd'], ['content/', 2, 'd'], ['captions.md', 3, 'f'], ['hooks.md', 3, 'f'], ['scripts.md', 3, 'f'], ['clips.md', 3, 'f'], ['music.md', 3, 'f'], ['titles.md', 3, 'f'], ['cta.md', 3, 'f'], ['b-roll.md', 3, 'f']];
const RY = 966, RH = 45, TX = 40, TW = 1000;
export function build(ctx) {
  const {st, g, wt} = ctx, Z = zoneW(st, g), tw = s => wt[wid(ctx, s)] - .03;
  const tE = tw('It'), tI = tw('installs'), tS = tw('everything'), tFor = tw('for'), tType = tw('type');
  const bg = drifters(Z, {n: 10, seed: 5, x0: 20, x1: 1060});
  // typing schedule
  const full = CMD.join(' '), chars = [];
  CMD.forEach((w, j) => { const t0 = tw(w), nxt = j < CMD.length - 1 ? tw(CMD[j + 1]) : tE - .1, dur = Math.min(.5, nxt - t0) * .92; for (let c = (j ? -1 : 0); c < w.length; c++) chars.push(t0 + dur * (c + 1) / (w.length + 1)); });
  const typedAt = T => chars.filter(t => T >= t).length;
  // ---- terminal
  const TG = Z.append('g'), TI = TG.append('g').attr('transform', 'translate(-500 -140)'), tm = appWin(st, TI, 1000, 280);
  text(tm, 500, 38, 'terminal', {font: F.mono, size: 26, color: NIGHT.dim, anchor: 'middle'});
  text(tm, 36, 148, '$', {font: F.mono, size: 40, weight: 700, color: C.crimson});
  const CW = 24.0, X0 = 36 + 40, typed = text(tm, X0, 148, '', {font: F.mono, size: 40, weight: 500, color: NIGHT.ink}), cur = rr(tm, X0, 114, 22, 46, 3, C.crimson);
  const out = tm.append('g'); text(out, 36, 222, 'installing', {font: F.mono, size: 28, weight: 500, color: NIGHT.dim}); const pct = text(out, 964, 226, '0%', {font: F.grot, size: 36, weight: 900, color: C.crimson, anchor: 'end'});
  rr(out, 220, 202, 600, 26, 13, NIGHT.line); const fill = rr(out, 220, 202, 6, 26, 13, C.crimson);
  // ---- tree panel
  const TP = Z.append('g'); rr(TP, TX, 910, TW, 560, 26, C.card, {stroke: C.ink, sw: 4}).attr('filter', st.url('lift'));
  const rows = ROWS.map(([name, ind, kind], i) => {
    const y = RY + i * RH, r = TP.append('g'), x = TX + 34 + ind * 44;
    const hi = rr(r, TX + 14, y + 1, TW - 28, RH - 4, 10, C.crimson, {op: 0});
    if (kind === 'd') { rr(r, x, y + 13, 38, 26, 5, C.ink); rr(r, x, y + 8, 18, 9, 3, C.ink); } else { rr(r, x + 5, y + 8, 28, 34, 4, C.card, {stroke: C.ink, sw: 3}); [0, 1, 2].forEach(k => rr(r, x + 10, y + 16 + k * 7, 18, 3, 1.5, C.mute)); }
    const nm = text(r, x + 56, y + 34, name, {font: F.mono, size: 28, weight: kind === 'd' ? 700 : 500, color: C.ink});
    const cx = TX + TW - 44, cy = y + 23, ghost = circ(r, cx, cy, 15, 'none', {stroke: C.mute, sw: 3}).attr('stroke-dasharray', '6 5');
    const spin = path(r, `M${cx - 15} ${cy} A15 15 0 0 1 ${cx} ${cy - 15}`, {stroke: C.crimson, sw: 5});
    const ok = r.append('g'); circ(ok, cx, cy, 19, C.crimson); path(ok, `M${cx - 9} ${cy + 1} L${cx - 2} ${cy + 8} L${cx + 10} ${cy - 8}`, {stroke: '#fff', sw: 5});
    return {r, hi, nm, spin, ok, ghost, cx, cy, t: tE + i * .06};
  });
  const stp = stamp(Z, 'INSTALLED', {size: 104}), card = rr(stp, -340, -96, 680, 192, 12, C.card, {op: .94}).lower();
  const flash = circ(Z, 540, 1190, 40, C.crimson), ring = circ(Z, 540, 1190, 60, null, {stroke: C.crimson, sw: 10});
  const stk = Z.append('g'); circ(stk, 0, 0, 84, C.crimson); circ(stk, 0, 0, 70, null, {stroke: C.card, sw: 3}); text(stk, 0, -4, 'FOR', {font: F.grot, size: 36, weight: 900, color: C.card, anchor: 'middle'}); text(stk, 0, 38, 'YOU', {font: F.grot, size: 36, weight: 900, color: C.card, anchor: 'middle'});
  const conf = confetti(Z, {n: 24, seed: 11, spd: 700, life: 1.1});
  const landed = T => rows.filter(r => T >= r.t).length;
  // camera: typed text spans X 76..~800
  const cam = camKeys([[9.7, 0, 0, 1], [10.15, 190, 240, 1.35], [10.9, 190, 240, 1.35], [12.3, -90, 240, 1.35], [12.62, 0, -130, 1.0], [13.2, 0, -150, 1.0], [13.55, 0, 0, 1.0, 0], [13.9, 0, 0, 1]]);
  return {
    cam,
    seek(T) {
      bg.seek(T);
      const q = span(T, -.0 + 9.76 - .35, .38), e = POP(q), im = Math.sin(T * 1.7) * 4, [sx, sy] = shake(T, tE - .05, 7, .3, 47);
      tf(TG, 540 + sx, 740 + (1 - e) * 200 + im + sy, .3 + .7 * e, .3 + .7 * e, Math.sin(T * 1.3) * .8); vis(TG, clamp(q * 6));
      const pq = span(T, tType - .1, .34), pe = POP(pq), im2 = Math.sin(T * 1.9 + 1) * 3; tf(TP, 0, (1 - pe) * 260 + im2, 1, 1, 0); vis(TP, clamp(pq * 6));
      const k = typedAt(T); typed.text(full.slice(0, k)); cur.attr('x', X0 + k * CW + 2).attr('opacity', Math.floor(T * 5) % 2 === 0 || (k > 0 && T - chars[k - 1] < .2) ? 1 : .2);
      // installing bar in the terminal
      const oq = span(T, tE, .3); out.attr('transform', `translate(0 ${((1 - POP(oq)) * 16).toFixed(1)})`).attr('opacity', clamp(oq * 6));
      const n = landed(T), p = n / rows.length; fill.attr('width', Math.max(6, 600 * p)); pct.text(Math.round(p * 100) + '%'); cur.attr('opacity', T >= tE ? 0 : cur.attr('opacity'));
      // rows tick down
      rows.forEach((r, i) => {
        const done = T >= r.t, u = T - r.t, cur_ = !done && T >= tE && (i === 0 || T >= rows[i - 1].t);
        r.ok.attr('opacity', done ? 1 : 0).attr('transform', done ? `translate(${r.cx} ${r.cy}) scale(${(.2 + .8 * POP(u / .25)).toFixed(3)}) translate(${-r.cx} ${-r.cy})` : null);
        r.ghost.attr('opacity', done ? 0 : 1); r.spin.attr('opacity', cur_ ? 1 : 0).attr('transform', `rotate(${(T * 600) % 360} ${r.cx} ${r.cy})`);
        r.hi.attr('opacity', done ? .22 * Math.exp(-u * 7) : 0); r.nm.attr('opacity', done || (T >= tE && false) ? 1 : .45);
      });
      // INSTALLED
      stampSet(stp, T, tS, 540, 1190, -6); const fq = span(T, tS, .45); ring.attr('r', 70 + fq * 520).attr('opacity', fq > 0 && fq < 1 ? (.7 * (1 - fq)).toFixed(3) : 0);
      flash.attr('r', 40 + fq * 480).attr('opacity', fq > 0 && fq < 1 ? (.4 * (1 - fq)).toFixed(3) : 0); conf.seek(T, tS, 540, 1190);
      const kq = span(T, tFor, .36), ke = POP(kq); tf(stk, 930 + (1 - ke) * 120, 905 + (1 - ke) * -100 + Math.sin(T * 3) * 5, .2 + .8 * ke, .2 + .8 * ke, 12 + (1 - ke) * 80 + Math.sin(T * 2.4) * 4); vis(stk, clamp(kq * 6));
    },
    metric(T) { return {label: 'skills installed', value: String(Math.max(0, landed(T) - 3)), hot: T >= tS}; },
  };
}
