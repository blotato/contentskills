import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, measure} from './_rep.js';
import {chan, kick, popIn, grid, pointer, typed} from './_rep.js';
import {NIGHT, wid, drifters, confetti, rays, easeIn} from '../_b4.js';
import {drawOn} from '../sig/_fx4.js';
// Beat 'comment' (38.32-41.44): "Comment edit, and I'll send you the link."   (last beat: it holds and exits late)
// LITERAL SCENE 1: a phone with an Instagram-style post (original shapes), its comment thread, the comment field and an on-screen keyboard; the keys e-d-i-t press, 'edit' types into the field,
//   send is tapped and the comment lands at the top of the thread.   LITERAL SCENE 2: a second phone below it: a DM thread; 'edit' as the incoming message, typing dots, then a LINK card arrives.
//   FINAL: a held card with a big 'edit' and a LINK chip.
// CAMERA: push into the comment field (keys visible), ease back to see the comment land, whip DOWN (about 1000 px, with a tilt) to the DM phone, push on the LINK card, settle slowly on the final card.
const PX = 290, PW = 500, P1Y = 580, P1H = 1140, P2Y = 1790, P2H = 860, CX = 540, FY = 1320, FIN_Y = 2070;
const KEYS = [[...'qwertyuiop'], [...'asdfghjkl'], [...'zxcvbnm']];
const COMMENTS = [['mia', 'love this'], ['jo', 'how do I?'], ['sam', 'need this']];
export function build(ctx) {
  const {st, wt} = ctx, tw = (s, nth = 0) => wt[wid(ctx, s, nth)] - .03;
  const tCom = Math.min(tw('comment'), ctx.a - .1), tEdit = tw('edit'), tAnd = tw('and'), tIll = tw("i'll"), tSend = tw('send'), tYou = tw('you'), tThe = tw('the'), tLink = tw('link'), tFin = tLink + .5;
  const g = ctx.g.append('g'), bg = grid(g, -640, 1760, 480, 2900, 90, .13), dr = drifters(g, {n: 40, seed: 33, x0: -420, x1: 1500, y0: 570, y1: 2700}), ray = rays(g, {n: 16, color: C.fog, op: .6}), cf = confetti(g, {n: 30, seed: 41});
  // ================= phone 1: post, thread, field, keyboard =================
  const P1 = g.append('g'), body1 = P1.append('g'); rr(body1, PX, P1Y, PW, P1H, 56, NIGHT.bg, {stroke: C.ink, sw: 6}).attr('filter', st.url('lift'));
  const pcl = st.uid('cp1'); st.defs.append('clipPath').attr('id', pcl).append('rect').attr('x', PX).attr('y', P1Y).attr('width', PW).attr('height', P1H).attr('rx', 56);
  const in1 = P1.append('g').attr('clip-path', `url(#${pcl})`);
  circ(in1, PX + 54, 632, 26, C.crimson); text(in1, PX + 96, 642, 'faceless', {font: F.mono, size: 28, weight: 700, color: NIGHT.ink}); [0, 1, 2].forEach(i => circ(in1, PX + PW - 60 + i * 0 , 620 + i * 12, 4, NIGHT.dim));
  rr(in1, PX + 20, 672, PW - 40, 236, 14, NIGHT.bg2); circ(in1, PX + 150, 760, 54, C.crimson); path(in1, `M${PX + 20} 908 L${PX + 150} 800 L${PX + 250} 860 L${PX + 330} 790 L${PX + PW - 20} 880 L${PX + PW - 20} 908 Z`, {fill: C.stone, op: .85}); path(in1, `M${PX + 330} 790 L${PX + 372} 826 L${PX + 300} 826 Z`, {fill: C.paper, op: .9});
  // action icons
  const heart = in1.append('g'); path(heart, 'M0 18 C-34 -6 -28 -34 -9 -32 C-2 -30 0 -22 0 -22 C0 -22 2 -30 9 -32 C28 -34 34 -6 0 18Z', {fill: 'none', stroke: NIGHT.ink, sw: 5}); xf(heart, PX + 54, 952, .9, 0);
  const bub = in1.append('g'), bubI = bub.append('g'); path(bubI, 'M-26 -4 A26 24 0 1 1 -8 18 L-30 30 Z', {stroke: NIGHT.ink, sw: 5, fill: 'none'}); const bubRing = circ(bub, 0, 0, 10, 'none', {stroke: C.crimson, sw: 6}); xf(bub, PX + 130, 952, 1, 0);
  const plane = in1.append('g'); path(plane, 'M-28 -6 L28 -24 L10 26 L2 6 Z M2 6 L28 -24', {stroke: NIGHT.ink, sw: 5}); xf(plane, PX + 208, 952, .9, 0);
  // thread (slots shift down by 90 when the new comment lands)
  const cm = COMMENTS.map(([n, t]) => { const k = in1.append('g'); circ(k, 0, 0, 26, NIGHT.bg2, {stroke: NIGHT.dim, sw: 3}); text(k, 0, 9, n[0].toUpperCase(), {font: F.grot, size: 26, weight: 800, color: NIGHT.ink, anchor: 'middle'}); text(k, 48, -6, n, {font: F.mono, size: 26, weight: 500, color: NIGHT.dim}); text(k, 48, 32, t, {font: F.grot, size: 32, weight: 600, color: NIGHT.ink}); return k; });
  const mine = in1.append('g'), mineBg = rr(mine, -36, -42, 480, 86, 16, C.crimson, {op: .28}); circ(mine, 0, 0, 26, C.crimson); text(mine, 0, 9, 'Y', {font: F.grot, size: 26, weight: 800, color: C.card, anchor: 'middle'}); text(mine, 48, -6, 'you', {font: F.mono, size: 26, weight: 500, color: NIGHT.dim}); text(mine, 48, 32, 'edit', {font: F.grot, size: 34, weight: 800, color: NIGHT.ink});
  // field + send + keyboard
  rr(in1, PX + 18, FY, PW - 36, 80, 40, NIGHT.bg2, {stroke: NIGHT.line, sw: 3}); circ(in1, PX + 58, FY + 40, 24, C.crimson); text(in1, PX + 58, FY + 50, 'Y', {font: F.grot, size: 26, weight: 800, color: C.card, anchor: 'middle'});
  const ph = text(in1, PX + 98, FY + 52, 'Add a comment…', {font: F.grot, size: 30, weight: 500, color: NIGHT.dim}), typedT = text(in1, PX + 98, FY + 56, '', {font: F.grot, size: 46, weight: 800, color: NIGHT.ink}), caret = rr(in1, PX + 98, FY + 18, 5, 46, 2, C.crimson);
  const sendB = in1.append('g'); circ(sendB, 0, 0, 30, C.crimson); path(sendB, 'M-12 12 L12 0 L-12 -12 L-8 0 Z', {fill: C.card}); xf(sendB, PX + PW - 62, FY + 40, 1, 0);
  rr(in1, PX, 1420, PW, 300, 0, NIGHT.bg2, {op: .55});
  const keyN = {}, keyG = in1.append('g');
  KEYS.forEach((row, r) => row.forEach((k, i) => { const kx = PX + 14 + (r === 1 ? 22 : r === 2 ? 66 : 0) + i * 48, ky = 1440 + r * 84, n = keyG.append('g'); rr(n, 0, 0, 44, 70, 9, NIGHT.line); text(n, 22, 46, k, {font: F.mono, size: 34, weight: 700, color: NIGHT.ink, anchor: 'middle'}); xf(n, kx, ky, 1, 0); n.attr('data-x', kx).attr('data-y', ky); keyN[k] = {n, kx, ky}; }));
  rr(in1, PX + 100, 1440 + 3 * 84, 300, 56, 12, NIGHT.line);
  // ================= phone 2: DM =================
  const P2 = g.append('g'), body2 = P2.append('g'); rr(body2, PX, P2Y, PW, P2H, 56, NIGHT.bg, {stroke: C.ink, sw: 6}).attr('filter', st.url('lift'));
  const pcl2 = st.uid('cp2'); st.defs.append('clipPath').attr('id', pcl2).append('rect').attr('x', PX).attr('y', P2Y).attr('width', PW).attr('height', P2H).attr('rx', 56);
  const in2 = P2.append('g').attr('clip-path', `url(#${pcl2})`); rr(in2, PX, P2Y, PW, 112, 0, NIGHT.bg2); circ(in2, PX + 62, P2Y + 62, 32, C.crimson); text(in2, PX + 62, P2Y + 73, 'ME', {font: F.grot, size: 26, weight: 900, color: C.card, anchor: 'middle'}); text(in2, PX + 112, P2Y + 56, 'me', {font: F.grot, size: 34, weight: 800, color: NIGHT.ink}); text(in2, PX + 112, P2Y + 92, 'direct message', {font: F.mono, size: 24, weight: 500, color: NIGHT.dim});
  const inA = in2.append('g'); rr(inA, 0, -46, 190, 92, 46, NIGHT.bg2, {stroke: NIGHT.line, sw: 3}); text(inA, 95, 14, 'edit', {font: F.grot, size: 48, weight: 800, color: NIGHT.ink, anchor: 'middle'});
  const dotsG = in2.append('g'); rr(dotsG, -110, -46, 220, 92, 46, C.crimson); const dts = [0, 1, 2].map(i => circ(dotsG, -50 + i * 50, 0, 12, C.card));
  const lnk = in2.append('g'); rr(lnk, -190, -120, 380, 240, 34, C.crimson).attr('filter', st.url('lift')); rr(lnk, -170, -100, 340, 118, 20, C.card, {op: .95}); const chain = lnk.append('g'); path(chain, 'M-18 8 a16 16 0 0 1 0 -32 h24 a16 16 0 0 1 0 32 Z', {stroke: C.ink, sw: 9}); xf(chain, 0, -42, 1.1, -30); text(lnk, -160, 82, 'LINK', {font: F.grot, size: 50, weight: 900, color: C.card, track: .04}); rr(lnk, 24, 62, 150, 14, 7, C.card, {op: .7}); rr(lnk, 24, 86, 100, 14, 7, C.card, {op: .45});
  const seen = text(in2, PX + PW - 30, P2Y + 600, 'delivered', {font: F.mono, size: 26, weight: 500, color: NIGHT.dim, anchor: 'end'});
  rr(in2, PX + 20, P2Y + P2H - 100, PW - 40, 70, 35, NIGHT.bg2, {stroke: NIGHT.line, sw: 3}); text(in2, PX + 54, P2Y + P2H - 54, 'Message…', {font: F.grot, size: 30, weight: 500, color: NIGHT.dim});
  // ================= final card =================
  const FIN = g.append('g'), Fi = FIN.append('g'); rr(Fi, -390, -300, 780, 600, 50, C.card).attr('filter', st.url('lift')); rr(Fi, -390, -300, 780, 96, 50, C.ink); rr(Fi, -390, -250, 780, 46, 0, C.ink); text(Fi, -350, -232, '// COMMENT', {font: F.mono, size: 38, weight: 700, color: C.card, track: .06}); circ(Fi, 340, -252, 14, C.crimson);
  text(Fi, 0, 90, 'edit', {font: F.italic, size: 340, color: C.crimson, anchor: 'middle'}); const ul = path(Fi, 'M-240 130 C-120 170 120 100 240 148', {stroke: C.ink, sw: 12}); const fc = Fi.append('g'); rr(fc, -165, 190, 330, 84, 42, C.ink); text(fc, 0, 249, 'LINK', {font: F.grot, size: 50, weight: 900, color: C.card, anchor: 'middle', track: .05});
  const cur = pointer(g, 1.6), ring = circ(g, 0, 0, 10, 'none', {stroke: C.crimson, sw: 8});
  // ================= camera =================
  const cy = chan([[38.3, 0], [38.84, -330, 'io'], [39.12, -330], [39.4, -170, 'io'], [39.98, -1050, 'io'], [40.5, -1050], [41.9, -1050]]);
  const cs = chan([[38.3, 1], [38.84, 1.3, 'io'], [39.12, 1.3], [39.4, 1.12, 'io'], [39.68, .94, 'io'], [40.0, 1.12, 'o'], [40.5, 1.1, 'io'], [41.9, 1.04, 'io']]);
  const cx = chan([[38.3, 0], [38.84, 0], [41.9, 0]]), cr = T => chan([[39.4, 0], [39.66, -2.6, 'io'], [40.0, 0, 'o']])(T) + kick(T, tFin, 1.6, 7, 15);
  const cam = T => ({x: cx(T), y: cy(T), s: cs(T) + kick(T, tFin, .04, 8, 16), r: cr(T)});
  const keyAt = {e: tEdit, d: tEdit + .13, i: tEdit + .26, t: tEdit + .39}, WORD = 'edit';
  return {
    cam,
    seek(T) {
      dr.seek(T);
      const hide1 = T > 40.05; P1.style('display', hide1 ? 'none' : null);
      const outP2 = easeIn(span(T, tFin - .1, .28)), p2on = outP2 < 1 && T >= tIll - .15; P2.style('display', p2on ? null : 'none');
      if (!hide1) {
        popIn(P1, T, tCom - .05, {px: 540, py: 1020, from: .88, len: .42, dy: 100});
        const bp = POP(span(T, tCom + .05, .3)); xf(bub, PX + 130, 952, 1 + .5 * (1 - bp) * (T >= tCom ? 1 : 0) + .1 * Math.sin(T * 6) * (T < tEdit ? 1 : 0), 0); bubRing.attr('r', 14 + span(T, tCom + .05, .5) * 60).attr('opacity', span(T, tCom + .05, .5) < 1 && T >= tCom ? .8 * (1 - span(T, tCom + .05, .5)) : 0);
        bubI.attr('stroke', T >= tCom ? C.crimson : NIGHT.ink);
        // keys press with each letter, 'edit' types in the field
        const nL = [...WORD].filter(l => T >= keyAt[l]).length;
        Object.entries(keyN).forEach(([k, {n, kx, ky}]) => { const t0 = keyAt[k], dt = t0 == null ? -1 : T - t0, on = dt >= 0 && dt < .2; n.select('rect').attr('fill', on ? C.crimson : NIGHT.line); xf(n, kx + 22 - 22 * (on ? 1.14 : 1), ky + 35 - 35 * (on ? 1.14 : 1) - (on ? 10 : 0), on ? 1.14 : 1, 0); });
        const posted = T >= tAnd; ph.attr('opacity', nL || posted ? 0 : 1); typedT.text(posted ? '' : WORD.slice(0, nL));
        caret.attr('x', PX + 98 + (posted ? 0 : measure(WORD.slice(0, nL), 46, {font: F.grot, weight: 800})) + 4).attr('opacity', Math.sin(T * 12) > -.2 ? 1 : .12);
        const sp = T >= tAnd ? Math.exp(-(T - tAnd) * 9) * Math.abs(Math.cos((T - tAnd) * 20)) : 0, ready = nL >= 4 ? 1 : 0;
        xf(sendB, PX + PW - 62, FY + 40, (1 + .08 * ready * Math.sin(T * 10)) * (1 - .22 * sp), 0);
        // pointer taps send at 'and'
        const ap = ease(span(T, tEdit + .4, tAnd - tEdit - .4)), pin = POP(span(T, tEdit + .3, .3));
        if (T < tEdit + .3 || T > tAnd + .5) cur.style('display', 'none'); else { cur.style('display', null); xf(cur, lerp(PX + PW + 20, PX + PW - 56, ap), lerp(FY + 200, FY + 56, ap) + 10 * sp, (.4 + .6 * pin) * (1 - .12 * sp), -8 * (1 - ap)).attr('opacity', clamp(pin * 5)); }
        const rq = span(T, tAnd, .45); ring.attr('cx', PX + PW - 62).attr('cy', FY + 40).attr('r', 14 + rq * 90).attr('opacity', rq > 0 && rq < 1 ? (.8 * (1 - rq)).toFixed(3) : 0);
        // thread: new comment lands, the rest shift down
        const sh = POP(span(T, tAnd - .02, .4)), base = 1040, ystep = 78;
        cm.forEach((k, i) => { const y = base + i * ystep + (T >= tAnd ? sh : 0) * ystep; popIn(k, T, tCom + .12 + i * .08, {x: PX + 58, y, from: .5, len: .34, dx: 80}); });
        const mq = popIn(mine, T, tAnd + .1, {x: PX + 58, y: base, from: .4, len: .36, dy: 300, dx: 100, spin: -8}); mineBg.attr('opacity', .28 + .12 * Math.sin(T * 6));
        popIn(heart, T, tCom + .1, {x: PX + 54, y: 952, from: .6, len: .3});
      }
      // ---- DM phone
      if (p2on) {
        popIn(P2, T, tIll - .12, {px: 540, py: P2Y + P2H / 2, from: .94, len: .4, dy: 120}); P2.attr('opacity', (1 - outP2).toFixed(3)); P2.attr('transform', (P2.attr('transform') ?? '') + ` translate(0 ${(outP2 * 160).toFixed(1)})`);
        popIn(inA, T, tIll, {x: PX + 50 + 95, y: P2Y + 190, from: .4, len: .34, dx: -80});
        const dq = T >= tSend && T < tLink; popIn(dotsG, T, tSend, {x: PX + PW - 50 - 110, y: P2Y + 330, from: .3, len: .32, dx: 80}); if (T >= tLink) dotsG.style('display', 'none');
        dts.forEach((d, i) => d.attr('transform', `translate(0 ${(-14 * Math.abs(Math.sin(T * 10 + i * .9))).toFixed(1)})`));
        popIn(lnk, T, tLink, {x: PX + PW - 30 - 190, y: P2Y + 400, from: .35, len: .36, dx: 120, spin: 8, idle: {ay: 4, ar: .8, f: .6}});
        seen.attr('opacity', T >= tLink + .35 ? 1 : 0); xf(chain, 0, -42, 1.1 + .06 * Math.sin(T * 5), -30);
      }
      // ---- final held card
      const fq = POP(span(T, tFin, .5)); FIN.style('display', T >= tFin ? null : 'none');
      xf(FIN, CX, FIN_Y + Math.sin(T * 2.4) * 8, .3 + .7 * fq, -2.2 + (1 - fq) * -12 + Math.sin(T * 1.7) * 1.4).attr('opacity', clamp(fq * 5));
      drawOn(ul, ease(span(T, tFin + .2, .3))); const lq = POP(span(T, tFin + .3, .36)); xf(fc, 0, 0, .3 + .7 * lq, (1 - lq) * 10).attr('opacity', clamp(lq * 5));
      ray.seek(T, tFin, CX, FIN_Y, 7); cf.seek(T, tFin, CX, FIN_Y);
    },
    metric(T) { return T < tEdit ? {label: 'comment', value: '...'} : T < tFin ? {label: 'comment', value: 'EDIT', hot: true} : {label: 'link', value: 'SENT', hot: true}; },
  };
}
