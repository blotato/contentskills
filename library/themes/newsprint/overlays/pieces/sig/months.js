import {C, F, text, rr, circ, path, pop, stamp, stampSet, xf, NIGHT, span, clamp, ease, glide, smooth, hash, draw, TAU, POP} from '../_sig.js';
// BEAT 03 "three months" (6.4-9.0 s), v4 re-author: "because in three months everyone will be doing this"
// concept 1: the calendar sheet (carried from the hand-off) flips 1 -> 2 -> 3, each torn page tumbles away, rows of X marks scribble across 3 rows of days, "months" slams in
// concept 2: on "everyone" the calendar is shoved into the corner and a CROWD of phones (REC dots) rises row after row, pushing earlier rows up, an EVERYONE tape slaps across, a red scribble circles the crowd on "this"
// concept 3: one big black phone rises over the crowd (hand-off to the early beat)
const idx = (c, s, from = c.w0) => { for (let i = from; i < c.w1; i++) if (c.words[i].toLowerCase().startsWith(s)) return i; return c.w0; };
const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
const slide = (n, T, t0, {x, y, dx = -760, dy = 0, rot = 0, s = 1, len = .34, tilt = -9}) => { const q = span(T, t0, len), e = POP(q); xf(n, x + (1 - e) * dx, y + (1 - e) * dy, s * (.7 + .3 * e), rot + (1 - e) * tilt).attr('opacity', clamp(q * 8)); return q; };
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = g.append('g'), tw = s => wt[idx(ctx, s)] - .03, tm = s => wt[idx(ctx, s)];
  const tIn = tw('in'), tThree = tw('three'), tMonths = tw('months'), tEvery = tw('everyone'), tWill = tw('will'), tDoing = tw('doing'), tThis = tw('this');
  // ---- floor: torn pages
  const FL = n.append('g'), torn = [[1, 100, 1370, tIn], [2, 960, 1350, tThree]].map(([v, x1, y1, t]) => { const c = FL.append('g'); rr(c, -120, -140, 240, 280, 16, '#fff', {stroke: C.ink, sw: 3}).attr('filter', st.url('lift')); rr(c, -120, -140, 240, 56, 16, C.crimson); rr(c, -120, -110, 240, 26, 0, C.crimson); text(c, 0, 80, String(v), {font: F.italic, size: 190, color: C.crimson, anchor: 'middle'}); return {c, x1, y1, t, H: 260}; });
  // ---- calendar
  const Cn = n.append('g'), cb = Cn.append('g'); rr(cb, -320, -280, 640, 560, 36, '#fff').attr('filter', st.url('lift')); rr(cb, -320, -280, 640, 96, 36, C.crimson); rr(cb, -320, -224, 640, 40, 0, C.crimson); text(cb, -280, -214, '// months', {font: F.mono, size: 30, weight: 700, color: '#fff'}); [-190, 190].forEach(x => rr(cb, x - 12, -302, 24, 70, 12, C.ink));
  const pg = cb.append('g'), num = text(pg, -170, 21, '1', {font: F.italic, size: 270, color: C.crimson, anchor: 'middle'});
  const mon = cb.append('g'); text(mon, 0, 0, 'months', {font: F.grot, size: 72, weight: 800, anchor: 'middle'});
  const cells = [], xs = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) { const x = -280 + c * 56, y = 84 + r * 58; rr(cb, x, y, 50, 50, 8, C.stone); xs.push({p: path(cb, `M${x + 10} ${y + 10}L${x + 40} ${y + 40}M${x + 40} ${y + 10}L${x + 10} ${y + 40}`, {stroke: C.crimson, sw: 7}), r, c}); }
  // ---- crowd of phones, 4 rows; each new row pushes the older ones up
  const RT = [tEvery - .4, tWill - .1, tDoing - .05, tThis], PH = n.append('g'), rowsG = [0, 1, 2, 3].map(r => PH.append('g'));
  const phones = rowsG.flatMap((G, r) => { const cnt = r % 2 ? 6 : 7; return Array.from({length: cnt}, (_, k) => { const c = G.append('g'); rr(c, -56, -105, 112, 210, 20, NIGHT.bg, {stroke: '#4a4a52', sw: 4}).attr('filter', st.url('lift')); rr(c, -46, -92, 92, 184, 14, NIGHT.bg2); path(c, 'M-12 -10L-12 34L24 12Z', {fill: '#fff'}); const rec = circ(c, -30, -72, 8, C.crimson); text(c, 4, -63, 'REC', {font: F.mono, size: 24, weight: 700, color: '#fff'}); return {c, rec, r, k, x: (r % 2 ? 196 : 128) + k * 136, t: RT[r] + k * .032}; }); });
  const band = n.append('g'); rr(band, -230, -46, 460, 92, 4, C.crimson).attr('filter', st.url('lift')); text(band, 0, 22, 'EVERYONE', {font: F.grot, size: 64, weight: 900, color: '#fff', anchor: 'middle'});
  const ring = path(n, 'M64 1100C50 700 1020 700 1016 1100C1012 1500 78 1500 64 1100Z', {stroke: C.crimson, sw: 11});
  return {
    seek(T) {
      // calendar: thump in, flip on 'in' and 'three', X rows, 'months'
      const ev = span(T, tEvery - .3, .35), evp = POP(ev), tilt = Math.sin(T * 2.2) * 2.5;
      const cs = (.5 + .5 * POP(span(T, a - .05, .35))) * (1 - ease(ev)), cx = 540, cy = 1000;
      xf(Cn, cx, cy + (T < tEvery - .3 ? Math.sin(T * 2.4) * 8 : 0), cs, tilt * (1 - ev) + 300 * ev).attr('opacity', T >= a - .06 && ev < 1 ? 1 : 0);
      let v = 1, last = -9; [tIn, tThree].forEach((t, i) => { if (T >= t) { v = i + 2; last = t; } });
      const fq = span(T, last, .32), sy = last < -1 ? 1 : fq < .5 ? 1 - ease(fq * 2) : POP((fq - .5) * 2), shown = last > -1 && fq < .5 ? v - 1 : v; num.text(shown);
      pg.attr('transform', `translate(0 -184) scale(1 ${Math.max(.02, sy).toFixed(3)}) translate(0 184)`);
      torn.forEach(({c, x1, y1, t, H}) => { const q = span(T, t, .95), e = POP(span(T, t, .22)), px = 370 + (x1 - 370) * ease(q * 1.1), py = 1010 + (y1 - 1010) * q * q - H * 4 * q * (1 - q); xf(c, px, py, (.35 + .65 * e) * .8, 560 * (1 - q) + (x1 < 500 ? -14 : 14) * q).attr('opacity', q > 0 ? 1 - ease(span(T, t + .5, .25)) : 0); });
      const mq = span(T, tMonths, .32), me = POP(mq); xf(mon, -20 + 110, -34 + (1 - me) * -50, .4 + .6 * me, (1 - me) * -10).attr('opacity', clamp(mq * 5));
      xs.forEach(({p, r, c}) => { const t = [tIn + .12, tThree + .1, tMonths][r] + c * .028, q = span(T, t, .16); draw(p, glide(q)).attr('opacity', q > 0 ? 1 : 0); });
      // crowd
      phones.forEach(({c, rec, r, k, x, t}) => { let up = 0; for (let j = r + 1; j < 4; j++) up += glide(span(T, RT[j] - .05, .32)); const q = span(T, t, .42), e = bounce(q), y = 1290 - up * 130 + (1 - e) * 560 + Math.sin(T * 3 + k * 1.7 + r) * 7;
        xf(c, x, y, 1, Math.sin(T * 3.1 + k * 2.3 + r) * 3 + (1 - e) * (k % 2 ? 18 : -18)).attr('opacity', q > 0 ? 1 : 0); rec.attr('opacity', (Math.sin(T * 9 + k) > -.4 ? 1 : .15).toFixed(2)); });
      slide(band, T, tEvery + .2, {x: 700, y: 700, dx: 900, dy: -40, rot: -6, len: .34, tilt: 12});
      const rq = span(T, tThis, .55); draw(ring, glide(rq)).attr('opacity', rq > 0 ? 1 : 0);
    },
    metric(T) { return {label: 'months', value: `${T >= tThree ? 3 : T >= tIn ? 2 : 1}/3`}; },
  };
}
