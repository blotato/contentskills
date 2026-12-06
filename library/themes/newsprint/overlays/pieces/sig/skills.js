import {C, F, text, rr, circ, path, xf, NIGHT, span, clamp, ease, smooth, hash, measure, TAU, POP, lerp, stamp, stampSet} from '../_sig.js';
import {wid, zoneG, drifters} from '../_b4.js';
import {tf, vis, put, shake, inQ, outQ, drawOn} from './_fx4.js';
// BEAT "skills" (9.76-13.96): "and type set up Blotato content skills. It installs everything for you."
// concept 1: a terminal on a dark surface, the command typed character by character on the spoken words, keycaps press under it
// concept 2: on "It" the terminal swells, shakes and EXPLODES into skill files that fly out, pile up and overflow the zone, a progress bar ticks to 100%
// concept 3: a red INSTALLED stamp slams on "everything" (the heap jolts), a FOR YOU sticker pops on "for"
const NAMES = ['captions', 'hooks', 'scripts', 'clips', 'music', 'sfx', 'b-roll', 'titles', 'voice', 'cuts', 'zooms', 'cta', 'thumbs', 'brand'];
const CMD = ['set', 'up', 'Blotato', 'content', 'skills'];
const KEYS = 'SETUPBL';
const NCH = 36, CW = 250, CH = 62;
export function build(ctx) {
  const {st, g, a, b, wt} = ctx, n = zoneG(st, g), tw = s => wt[wid(ctx, s)] - .03;
  const tE = tw('It'), tI = tw('installs'), tS = tw('everything'), tFor = tw('for');
  const bg = drifters(n, {n: 14, seed: 5});
  // ---- typing schedule: every character gets a time inside its spoken word
  const full = CMD.join(' '), chars = [];
  CMD.forEach((w, j) => {
    const t0 = tw(w === 'Blotato' ? 'Blotato' : w), nxt = j < CMD.length - 1 ? tw(CMD[j + 1]) : tE, dur = Math.min(.5, nxt - t0) * .92;
    for (let c = (j ? -1 : 0); c < w.length; c++) chars.push(t0 + dur * (c + 1) / (w.length + 1) - (c < 0 ? .0 : 0));
  });
  const typedAt = T => chars.filter(t => T >= t).length;
  // ---- the pile of skill files (back layer)
  const PG = n.append('g'), chips = Array.from({length: NCH}, (_, i) => {
    const c = PG.append('g'), k = c.append('g').attr('transform', `translate(${-CW / 2} ${-CH / 2})`);
    rr(k, 0, 8, CW, CH, 14, C.ink, {op: .16}); rr(k, 0, 0, CW, CH, 14, C.card, {stroke: C.fog, sw: 3}); rr(k, 0, 0, 16, CH, 8, i % 3 === 0 ? C.crimson : C.ink);
    text(k, 34, 42, NAMES[i % NAMES.length] + '.md', {font: F.mono, size: 27, weight: 500, color: C.ink});
    const col = i % 4, row = Math.floor(i / 4), out = i >= 26, side = i % 2 ? 1 : -1;
    const xL = out ? (side > 0 ? 1010 + (i % 3) * 20 : 70 - (i % 3) * 20) : 185 + col * 236 + (row % 2 ? 56 : 0) + (hash(i, 3) - .5) * 24;
    const yL = out ? 1420 - (i % 4) * 8 : 1440 - row * 60 - hash(i, 4) * 10;
    return {c, t0: tE + i * .02, len: .5 + hash(i, 6) * .14, x0: 540 + (hash(i, 1) - .5) * 80, y0: 840, xL, yL, rL: (hash(i, 5) - .5) * 24, spin: (hash(i, 7) < .5 ? -1 : 1) * (240 + hash(i, 8) * 360), arc: 60 + hash(i, 9) * 130, out, side};
  });
  // ---- terminal
  const TG = n.append('g'), tm = TG.append('g');
  rr(tm, -450, -160, 900, 320, 28, NIGHT.bg).attr('filter', st.url('lift')); rr(tm, -450, -160, 900, 320, 28, 'none', {stroke: NIGHT.line, sw: 3});
  circ(tm, -404, -118, 11, C.crimson); circ(tm, -372, -118, 11, NIGHT.dim); circ(tm, -340, -118, 11, NIGHT.dim);
  text(tm, 0, -108, 'terminal', {font: F.mono, size: 26, color: NIGHT.dim, anchor: 'middle'});
  path(tm, 'M -450 -80 H 450', {stroke: NIGHT.line, sw: 3});
  text(tm, -410, 38, '$', {font: F.mono, size: 46, weight: 700, color: C.crimson});
  const X0 = -410 + measure('$ ', 46, {font: F.mono, weight: 500}), typed = text(tm, X0, 38, '', {font: F.mono, size: 46, weight: 500, color: NIGHT.ink});
  const cur = rr(tm, X0, 4, 26, 52, 3, C.crimson);
  text(tm, -410, 120, 'ready', {font: F.mono, size: 26, color: NIGHT.dim});
  // ---- keycaps under the terminal
  const KG = n.append('g'), caps = Array.from({length: 7}, (_, i) => { const k = KG.append('g'); rr(k, -50, 8, 100, 84, 16, C.ink, {op: .2}); rr(k, -50, 0, 100, 84, 16, C.card, {stroke: C.fog, sw: 3}); text(k, 0, 56, KEYS[i], {font: F.grot, size: 40, weight: 800, color: C.ink, anchor: 'middle'}); return k; });
  // ---- progress bar
  const BG = n.append('g'), TRK = 900;
  text(BG, -450, 0, 'INSTALLING', {font: F.mono, size: 30, weight: 500, color: C.umber, track: .08});
  const pct = text(BG, 450, 4, '0%', {font: F.grot, size: 64, weight: 900, color: C.crimson, anchor: 'end'});
  rr(BG, -450, 28, TRK, 44, 22, C.fog); const fill = rr(BG, -450, 28, 4, 44, 22, C.crimson);
  const stripes = BG.append('g'); for (let i = 0; i < 24; i++) path(stripes, `M ${i * 46 - 450} 72 l 22 -44`, {stroke: C.card, sw: 9}).attr('opacity', .45);
  const sc = st.uid('sk'), sclip = BG.append('defs').append('clipPath').attr('id', sc); const cr = sclip.append('rect').attr('x', -450).attr('y', 28).attr('height', 44).attr('rx', 22).attr('width', 4);
  stripes.attr('clip-path', `url(#${sc})`);
  // ---- stamp, sticker, flashes
  const stp = stamp(n, 'INSTALLED', {size: 104}), flash = circ(n, 540, 800, 40, C.crimson), ring = circ(n, 540, 990, 60, null, {stroke: C.crimson, sw: 10});
  const stk = n.append('g'); circ(stk, 0, 0, 82, C.crimson); circ(stk, 0, 0, 68, null, {stroke: C.card, sw: 3}); text(stk, 0, -6, 'FOR', {font: F.grot, size: 36, weight: 900, color: C.card, anchor: 'middle'}); text(stk, 0, 36, 'YOU', {font: F.grot, size: 36, weight: 900, color: C.card, anchor: 'middle'});
  const landed = T => chips.filter(c => T >= c.t0 + c.len * .85).length;
  return {
    seek(T) {
      bg.seek(T);
      // terminal
      const q = span(T, a - .1, .4), e = POP(q), u = span(T, tE, .2), swell = 1 + .07 * smooth(span(T, tE - .3, .3)), [sx, sy] = shake(T, tE - .3, 9, .3, 47);
      const im = Math.sin(T * 1.7) * 8;
      tf(TG, 540 + sx, 800 + (1 - e) * 220 + im * .5 + sy - u * 60, (.25 + .75 * e) * swell * (1 - u * .85), (.25 + .75 * e) * swell * (1 - u * .85), -u * 24 + Math.sin(T * 1.3) * 1.4); vis(TG, T < tE + .2 ? clamp(q * 6) : 0);
      const k = typedAt(T); typed.text(full.slice(0, k)); const w = measure(full.slice(0, k), 46, {font: F.mono, weight: 500}); cur.attr('x', X0 + w + 4); cur.attr('opacity', Math.floor(T * 5) % 2 === 0 || T - chars[Math.max(0, k - 1)] < .25 ? 1 : .25);
      // keycaps press on every character, then fall away
      const ku = inQ(span(T, tE - .05, .4));
      caps.forEach((cp, i) => { let d = 0; chars.forEach((tc, j) => { if (j % 7 === i && T >= tc) d = Math.max(d, 16 * Math.exp(-(T - tc) * 12)); }); const q2 = span(T, a + .05 + i * .03, .35), e2 = POP(q2); tf(cp, (i - 3) * 124 + ku * (i - 3) * 160, d + (1 - e2) * 120 + ku * 700 + Math.sin(T * 2 + i) * 4, .3 + .7 * e2, .3 + .7 * e2, ku * (i - 3) * 22 + (i % 2 ? 2 : -2) * Math.sin(T * 1.6)); vis(cp, clamp(q2 * 6)); });
      KG.attr('transform', 'translate(540 1100)');
      // explosion flash
      const fq = span(T, tE, .4); flash.attr('r', 40 + fq * 520).attr('opacity', fq > 0 && fq < 1 ? (.55 * (1 - fq)).toFixed(3) : 0);
      // skill files
      const [px, py] = shake(T, tS, 18, .5, 38); PG.attr('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
      chips.forEach(ch => {
        const uu = (T - ch.t0) / ch.len;
        if (uu <= 0) { vis(ch.c, 0); return; }
        const f = clamp(uu), ex = POP(span(T, ch.t0, .22)), land = T - (ch.t0 + ch.len);
        let x = lerp(ch.x0, ch.xL, outQ(f * .85 + f * f * .15)), y = lerp(ch.y0, ch.yL, f * f * .8 + f * .2) - ch.arc * 4 * f * (1 - f) * (f < 1 ? 1 : 0);
        let r = ch.rL + (1 - outQ(f)) * ch.spin;
        if (land > 0) { y -= 16 * Math.exp(-land * 8) * Math.abs(Math.sin(land * 17)); r += 5 * Math.exp(-land * 5) * Math.sin(land * 18); if (ch.out) { x += ch.side * land * land * 90 + ch.side * land * 40; r += ch.side * land * 70; y += land * land * 120; } }
        tf(ch.c, x, y, .25 + .75 * ex, .25 + .75 * ex, r); vis(ch.c, clamp(uu * 10));
      });
      // progress bar
      const bq = span(T, tE, .4), be = POP(bq), p = clamp((T - tI) / (tS - tI)), pc = Math.round(100 * (T < tI ? 0 : p));
      tf(BG, 540, 640 + (1 - be) * -120, .6 + .4 * be, .6 + .4 * be, (1 - be) * -4); vis(BG, clamp(bq * 6));
      const bw = Math.max(4, TRK * (T < tI ? .03 + .03 * Math.sin(T * 9) ** 2 : .06 + .94 * p)); fill.attr('width', bw); cr.attr('width', bw); stripes.attr('transform', `translate(${((T * 90) % 46).toFixed(1)} 0)`); pct.text(pc + '%');
      // stamp
      const sq = stampSet(stp, T, tS, 540, 995, -6); const rq = span(T, tS, .45); ring.attr('r', 70 + rq * 520).attr('opacity', rq > 0 && rq < 1 ? (.7 * (1 - rq)).toFixed(3) : 0);
      // sticker
      const kq = span(T, tFor, .4), ke = POP(kq); tf(stk, 890 + (1 - ke) * 140, 880 + (1 - ke) * -120 + Math.sin(T * 3) * 5, .2 + .8 * ke, .2 + .8 * ke, 12 + (1 - ke) * 80 + Math.sin(T * 2.4) * 4); vis(stk, clamp(kq * 6));
    },
    metric(T) { return {label: 'skills installed', value: String(landed(T)), hot: T >= tS}; },
  };
}
