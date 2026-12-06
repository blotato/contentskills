import {C, F, text, rr, circ, path, xf, span, clamp, ease, smooth, lerp, hash, TAU, POP, measure} from './_rep.js';
import {chan, kick, popIn, grid, pointer, typed} from './_rep.js';
import {stamp, stampSet, wid, drifters, confetti, rays, easeIn} from '../_b4.js';
import {drawOn, shake} from '../sig/_fx4.js';
// Beat 'note' (33.76-38.32): "And if you want something different just leave a note. You're the director now, not the editor."
// LITERAL SCENE 1: a review player (video frame, scrubber with playhead, transport, clip lane) next to a NOTES sidebar. The video plays, pauses on 'different' at a timestamp, a pointer clicks +NOTE,
//   a comment pin drops on the scrubber and the sidebar card types 'make this punchier'; the picture then UPDATES (bigger sun, punchy caption).
// LITERAL SCENE 2: a clapperboard slams on 'director' with YOU on the slate. SCENE 3: a film strip is snipped by scissors, NOT stamp, EDITOR chip crossed out.
// CAMERA: slow push on the video, pan right (520) onto the sidebar as the note is typed, pan back left to see the update, tilt+punch kick on the slam, drift right/push on the scissors, settle.
const NOTE = 'make this punchier', PX0 = 130, PY0 = 640, PW = 660, PH = 410, SB = 830;   // player + sidebar origin
export function build(ctx) {
  const {st, wt} = ctx, tw = (s, nth = 0) => wt[wid(ctx, s, nth)] - .03;
  const tAnd = tw('and'), tIf = tw('if'), tSome = tw('something'), tDiff = tw('different'), tJust = tw('just'), tLeave = tw('leave'), tNote = tw('note'), tYou = tw("you're"), tDir = tw('director'), tNow = tw('now'), tNot = tw('not'), tEd = tw('editor');
  const tUpd = tYou - .02;
  const g = ctx.g.append('g'), bg = grid(g, -640, 1760, 480, 1560, 90, .13), dr = drifters(g, {n: 22, seed: 21, x0: -420, x1: 1500, y0: 570, y1: 1470}), cf = confetti(g, {n: 28, seed: 31}), ray = rays(g, {n: 14, color: C.fog, op: .6});
  // ================= scene 1: player + sidebar =================
  const P = g.append('g'), PL = P.append('g');
  rr(PL, PX0 - 14, PY0 - 14, PW + 28, PH + 28 + 360, 26, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift'));
  const vid = PL.append('g'), vcl = st.uid('nvc'); st.defs.append('clipPath').attr('id', vcl).append('rect').attr('x', PX0).attr('y', PY0).attr('width', PW).attr('height', PH).attr('rx', 14);
  const scr = vid.append('g').attr('clip-path', `url(#${vcl})`); rr(scr, PX0, PY0, PW, PH, 0, C.fog);
  const sky = rr(scr, PX0, PY0, PW, PH, 0, C.blush, {op: .0}), sun = circ(scr, 0, 0, 70, C.crimson);
  const hills = path(scr, `M${PX0} 1010 L${PX0} 930 Q${PX0 + 160} 840 ${PX0 + 320} 925 Q${PX0 + 480} 860 ${PX0 + PW} 920 L${PX0 + PW} 1010 Z`, {fill: C.ink});
  const bird = path(scr, 'M0 0 q 20 -22 40 0 q 20 -22 40 0', {stroke: C.ink, sw: 7});
  const cap = scr.append('g'), capBg = rr(cap, 0, 0, 10, 10, 10, C.card, {stroke: C.ink, sw: 4}), capTx = text(cap, 0, 0, 'plain caption', {font: F.grot, size: 40, weight: 700, color: C.ink, anchor: 'middle'});
  text(PL, PX0 + 16, PY0 + 40, 'TAKE 1', {font: F.mono, size: 26, weight: 700, color: C.ink}); rr(PL, PX0 + 10, PY0 + 10, 118, 40, 8, 'none', {stroke: C.ink, sw: 3, op: 0});
  const upTag = PL.append('g'); rr(upTag, 0, -26, 250, 52, 12, C.crimson); text(upTag, 125, 12, 'UPDATED', {font: F.mono, size: 30, weight: 700, color: C.card, anchor: 'middle', track: .1});
  const pauseI = PL.append('g'); circ(pauseI, 0, 0, 62, C.ink, {op: .86}); rr(pauseI, -22, -26, 16, 52, 4, C.card); rr(pauseI, 6, -26, 16, 52, 4, C.card);
  // scrubber
  const SX0 = 160, SX1 = 760, SY = 1135; rr(PL, SX0, SY - 8, SX1 - SX0, 16, 8, C.stone, {stroke: C.ink, sw: 3}); const prog = rr(PL, SX0, SY - 8, 4, 16, 8, C.crimson);
  const head = PL.append('g'); rr(head, -5, -42, 10, 84, 5, C.ink); circ(head, 0, -46, 16, C.ink); const tsChip = PL.append('g'); rr(tsChip, -62, -22, 124, 44, 22, C.ink); text(tsChip, 0, 11, '0:07', {font: F.mono, size: 30, weight: 700, color: C.card, anchor: 'middle'});
  const pin = PL.append('g'); path(pin, 'M0 0 C-44 -50 -46 -100 0 -104 C46 -100 44 -50 0 0Z', {fill: C.crimson, stroke: C.ink, sw: 4}); circ(pin, 0, -68, 14, C.card);
  // transport + lane
  const play = PL.append('g'); circ(play, PX0 + 60, 1228, 40, C.ink); const playTri = path(play, `M${PX0 + 50} 1208 L${PX0 + 50} 1248 L${PX0 + 82} 1228 Z`, {fill: C.card}); const pauseBars = play.append('g'); rr(pauseBars, PX0 + 44, 1210, 14, 36, 3, C.card); rr(pauseBars, PX0 + 64, 1210, 14, 36, 3, C.card);
  text(PL, PX0 + 140, 1240, 'preview', {font: F.mono, size: 30, weight: 500, color: C.umber}); const lane = [[SX0, 150, C.ink], [SX0 + 160, 230, C.crimson], [SX0 + 400, 200, C.stone]];
  lane.forEach(([x, w, c]) => rr(PL, x, 1290, w, 70, 10, c, {stroke: C.ink, sw: 3})); const laneHead = rr(PL, SX0, 1278, 6, 94, 3, C.crimson);
  // note tool + pointer
  const toolBtn = P.append('g'); rr(toolBtn, -120, -34, 240, 68, 34, C.crimson); text(toolBtn, 0, 12, '+ NOTE', {font: F.mono, size: 34, weight: 700, color: C.card, anchor: 'middle', track: .08});
  const cur = pointer(P, 1.6), ring = circ(P, 0, 0, 10, 'none', {stroke: C.crimson, sw: 8});
  // sidebar
  const SBG = P.append('g'); rr(SBG, SB, 610, 500, 830, 26, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); rr(SBG, SB, 610, 500, 74, 26, C.ink); rr(SBG, SB, 650, 500, 34, 0, C.ink);
  text(SBG, SB + 30, 660, 'NOTES', {font: F.mono, size: 32, weight: 700, color: C.card, track: .12}); const cnt = circ(SBG, SB + 440, 647, 22, C.crimson); const cntT = text(SBG, SB + 440, 658, '0', {font: F.mono, size: 28, weight: 700, color: C.card, anchor: 'middle'});
  [0, 1].forEach(i => { rr(SBG, SB + 30, 1030 + i * 120, 440, 90, 14, C.stone, {op: .6}); rr(SBG, SB + 54, 1056 + i * 120, 260, 12, 6, C.fog); rr(SBG, SB + 54, 1082 + i * 120, 180, 12, 6, C.fog); });
  const CARD = P.append('g'); rr(CARD, 0, 0, 440, 290, 16, C.blush, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); circ(CARD, 50, 50, 28, C.ink); text(CARD, 50, 61, 'Y', {font: F.grot, size: 30, weight: 800, color: C.card, anchor: 'middle'}); rr(CARD, 96, 26, 124, 44, 22, C.crimson); text(CARD, 158, 58, '0:07', {font: F.mono, size: 30, weight: 700, color: C.card, anchor: 'middle'});
  const l1 = text(CARD, 28, 150, '', {font: F.grot, size: 58, weight: 800, color: C.ink}), l2 = text(CARD, 28, 220, '', {font: F.grot, size: 58, weight: 800, color: C.crimson}), caret = rr(CARD, 28, 170, 8, 56, 3, C.ink); const sent = path(CARD, 'M370 236 L388 254 L418 214', {stroke: C.ink, sw: 9});
  const link = path(P, 'M 0 0', {stroke: C.crimson, sw: 7}).attr('stroke-dasharray', '14 12');
  // ================= scene 2: clapperboard =================
  const CBo = g.append('g'), CBi = CBo.append('g');
  rr(CBi, -350, -140, 700, 450, 24, C.ink).attr('filter', st.url('lift')); rr(CBi, -325, -115, 650, 400, 10, C.card);
  text(CBi, -300, -62, 'DIRECTOR', {font: F.mono, size: 40, weight: 700, color: C.mute}); const under = path(CBi, 'M-300 -42 L10 -42', {stroke: C.crimson, sw: 10});
  const you = text(CBi, 0, 0, 'YOU', {font: F.grot, size: 230, weight: 900, color: C.crimson, anchor: 'middle', track: .02});
  rr(CBi, -325, 205, 650, 5, 2, C.ink); text(CBi, -300, 262, 'SCENE 1', {font: F.mono, size: 36, weight: 700, color: C.ink}); text(CBi, 300, 262, 'TAKE 1', {font: F.mono, size: 36, weight: 700, color: C.ink, anchor: 'end'});
  const stick = CBi.append('g').attr('transform', 'translate(-350 -140)'), sk = stick.append('g'); rr(sk, 0, -100, 700, 96, 14, C.card, {stroke: C.ink, sw: 8}); [0, 1, 2, 3, 4, 5].forEach(i => path(sk, `M${i * 116 + 30} -96 L${i * 116 + 100} -96 L${i * 116 + 70} -8 L${i * 116} -8 Z`, {fill: C.ink}));
  const nowS = stamp(CBi, 'NOW', {size: 70}), flash = circ(g, 540, 1010, 10, 'none', {stroke: C.crimson, sw: 12});
  // ================= scene 3: film strip, scissors, NOT, EDITOR chip =================
  const SC3 = g.append('g'), STX = 800, STY = 960;
  const stripA = SC3.append('g'), stripB = SC3.append('g'); [stripA, stripB].forEach((s, k) => { const x0 = k ? 0 : -330, w = k ? 330 : 330; rr(s, x0, -80, w, 160, 8, C.ink); for (let i = 0; i < 6; i++) { rr(s, x0 + 12 + i * 54, -68, 30, 14, 3, C.card); rr(s, x0 + 12 + i * 54, 54, 30, 14, 3, C.card); } [0, 1].forEach(j => rr(s, x0 + 18 + j * 150, -44, 120, 88, 6, [C.blush, C.fog, C.crimson, C.stone][(j + k * 2)])); });
  const SCI = SC3.append('g'), bl = [1, -1].map(sg => { const h = SCI.append('g'); path(h, 'M0 -10 L180 -3 L194 0 L180 3 L0 10 Z', {fill: C.ink}); rr(h, -90, -9, 94, 18, 9, sg > 0 ? C.crimson : C.ink); circ(h, -126, 0, 36, 'none', {stroke: sg > 0 ? C.crimson : C.ink, sw: 15}); return h; }); circ(SCI, 0, 0, 12, C.card, {stroke: C.ink, sw: 5});
  const notS = stamp(g, 'NOT', {size: 84}), chip = g.append('g'); rr(chip, -170, -44, 340, 88, 22, C.card, {stroke: C.ink, sw: 5}).attr('filter', st.url('lift')); text(chip, 0, 15, 'EDITOR', {font: F.mono, size: 46, weight: 700, color: C.ink, anchor: 'middle', track: .06}); const strike = path(chip, 'M-190 8 L190 -6', {stroke: C.crimson, sw: 13});
  // ================= camera =================
  const cx = chan([[33.5, 0], [35.22, 0], [35.7, -500, 'io'], [35.95, -500], [36.45, 0, 'io'], [37.30, 0], [37.95, -95, 'io']]);
  const cy = chan([[33.5, 0], [35.5, 14, 'io'], [36.45, 0, 'io'], [37.30, 0], [37.95, 20, 'io']]);
  const cs = chan([[33.5, 1], [35.0, 1.1, 'io'], [35.3, 1.04, 'io'], [35.78, 1.14, 'io'], [35.95, 1.14], [36.45, 1.0, 'io'], [37.30, 1.0], [37.98, 1.1, 'io']]);
  const cr = T => kick(T, tDir, 3.4, 7, 16) + chan([[36.55, 0], [36.78, -2.2, 'io'], [36.86, 0, 'o']])(T);
  const cam = T => ({x: cx(T), y: cy(T), s: cs(T) + kick(T, tDir, .07, 8, 18) + kick(T, tNot, .03, 9, 16), r: cr(T)});
  const OUT = easeIn;
  return {
    cam,
    seek(T) {
      dr.seek(T);
      const out1 = OUT(span(T, tDir - .2, .26)); const p1 = out1 < 1 && T >= tAnd - .1;
      P.style('display', p1 ? null : 'none');
      if (p1) {
        popIn(PL, T, tAnd - .08, {px: 540, py: 1000, from: .88, len: .4, dy: 80}); P.attr('transform', `translate(${(out1 * -80).toFixed(1)} ${(out1 * 1300).toFixed(1)}) rotate(${(out1 * 14).toFixed(2)} 540 1000)`);
        // video content: sun, hills, bird, caption (the update bumps them)
        const up = POP(span(T, tUpd, .4)), play0 = clamp((T - tAnd) / (tDiff - tAnd)), playing = T < tDiff;
        sun.attr('cx', PX0 + 190 + 120 * ease(play0)).attr('cy', PY0 + 160 - 30 * Math.sin(play0 * 3) + 6 * Math.sin(T * 3)).attr('r', 70 + 62 * up + (playing ? 5 * Math.sin(T * 7) : 0));
        sky.attr('opacity', T >= tUpd ? .85 * Math.min(1, up) : 0);
        hills.attr('transform', `translate(${(playing ? -40 * play0 : -40).toFixed(1)} ${(-18 * up).toFixed(1)})`); bird.attr('transform', `translate(${(PX0 + 90 + 400 * play0 + (playing ? 0 : 0)).toFixed(1)} ${(PY0 + 100 + 16 * Math.sin(T * 6) - 30 * up).toFixed(1)}) rotate(${(-10 * up).toFixed(1)})`);
        const newCap = T >= tUpd, ct = newCap ? 'PUNCHY CAPTION' : 'plain caption', cw = measure(ct, newCap ? 46 : 40, {font: F.grot, weight: 700}) + 50;
        capTx.text(ct).attr('font-size', null).style('font-size', newCap ? '46px' : '40px').attr('fill', newCap ? C.card : C.ink).attr('y', 0).attr('x', 0); capBg.attr('x', -cw / 2).attr('y', -46).attr('width', cw).attr('height', 72).attr('fill', newCap ? C.crimson : C.card).attr('stroke', C.ink);
        xf(cap, PX0 + PW / 2 + (newCap ? 0 : 0), PY0 + PH - 52 + (1 - up) * 30 * (newCap ? 1 : 0), newCap ? .75 + .25 * up : 1, newCap ? (1 - up) * -8 : 0);
        const uq = POP(span(T, tUpd + .08, .34)); popIn(upTag, T, tUpd + .08, {x: PX0 + PW - 270, y: PY0 + 50, from: .3, len: .34, spin: -10});
        // playback state
        const hx = lerp(SX0, SX0 + 260, ease(play0)) + (T >= tDiff ? 0 : 0), moving = playing && T >= tAnd;
        const pg = hx - SX0; prog.attr('width', Math.max(4, pg)); xf(head, hx, SY, 1, 0); laneHead.attr('x', hx - 3);
        playTri.attr('opacity', playing ? 0 : 1); pauseBars.attr('opacity', playing ? 1 : 0);
        const pq = POP(span(T, tDiff, .34)); popIn(pauseI, T, tDiff, {x: PX0 + PW / 2, y: PY0 + PH / 2, from: .3, len: .34}); if (T > tDiff + .5) pauseI.attr('opacity', clamp(1 - (T - tDiff - .5) / .25) * .86); if (T > tDiff + .75) pauseI.style('display', 'none');
        popIn(tsChip, T, tDiff + .12, {x: hx, y: SY - 98, from: .4, len: .32, dy: 20});
        // tool button, pointer, pin
        popIn(toolBtn, T, tJust, {x: PX0 + PW - 130, y: PY0 + 60, from: .3, len: .34, dy: -40}); const tl = clamp((T - tNote) / .3); if (T > tLeave + .3) toolBtn.attr('opacity', clamp(1 - (T - tLeave - .3) / .2));
        const ar = ease(span(T, tJust, tLeave - tJust)), cpx = lerp(PX0 + PW + 40, PX0 + PW - 110, ar), cpy = lerp(PY0 + 330, PY0 + 76, ar), tap = T >= tLeave ? Math.exp(-(T - tLeave) * 8) : 0, cin = POP(span(T, tJust - .05, .3));
        if (T < tJust - .05 || T > tLeave + .6) cur.style('display', 'none'); else { cur.style('display', null); xf(cur, cpx, cpy + 10 * tap, (.4 + .6 * cin) * (1 - .12 * tap), -8 * (1 - ar)).attr('opacity', clamp(cin * 5)); }
        const rq = span(T, tLeave, .45); ring.attr('cx', PX0 + PW - 110).attr('cy', PY0 + 76).attr('r', 14 + rq * 90).attr('opacity', rq > 0 && rq < 1 ? (.8 * (1 - rq)).toFixed(3) : 0);
        popIn(pin, T, tLeave + .04, {x: hx, y: SY - 12, from: .2, len: .36, dy: -300, spin: 14, idle: {ay: 3, ar: 2.5, f: .9}});
        // sidebar card, typed note
        popIn(SBG, T, tAnd + .1, {px: 1080, py: 1020, from: .92, len: .4, dx: 120}); popIn(CARD, T, tLeave + .06, {x: SB + 30, y: 720, from: .5, len: .36, dx: 140, spin: 8});
        const n = typed({text: s => { const a = NOTE.slice(0, 9), b = NOTE.slice(9); l1.text(a.slice(0, Math.min(9, s.length))); l2.text(s.length > 10 ? s.slice(10) : ''); }}, NOTE, T, tLeave + .05, 30);
        caret.attr('x', 28 + (n > 10 ? measure(NOTE.slice(10, n), 58, {font: F.grot, weight: 800}) : measure(NOTE.slice(0, Math.min(n, 9)), 58, {font: F.grot, weight: 800}))).attr('y', n > 10 ? 168 : 98).attr('opacity', n < NOTE.length ? (Math.sin(T * 14) > -.2 ? 1 : .15) : 0);
        drawOn(sent, ease(span(T, tLeave + .05 + NOTE.length / 30, .25))); cntT.text(T >= tLeave + .06 ? '1' : '0');
        const lq = ease(span(T, tLeave + .1, .45)); link.attr('d', `M${hx} ${SY - 112} C ${hx + 160} ${SY - 300} ${SB - 80} ${SY - 520} ${SB + 30} 800`).attr('opacity', lq > 0 ? 1 : 0); drawOn(link, lq); link.attr('stroke-dasharray', lq >= 1 ? '14 12' : null);
      }
      // ---------- clapperboard (screen centre), then it makes room for the scissors
      const slide = POP(span(T, tNot, .42)), [sx, sy] = shake(T, tDir, 18);
      const cq = popIn(CBo, T, tDir - .3, {x: lerp(540, 300, slide) + sx, y: lerp(1010, 1020, slide) + sy, s: lerp(1, .72, slide), from: 1, len: .34, dy: -800, spin: 10, rot: -3 * slide + 0});
      const d = T - tDir, cl = d < 0 ? -34 + Math.sin(T * 5) * 4 + 34 * easeIn(span(T, tDir - .16, .16)) : -9 * Math.exp(-d * 11) * Math.abs(Math.cos(d * 24)); sk.attr('transform', `rotate(${Math.min(cl, d < 0 ? -1 : 9).toFixed(2)})`);
      const yq = POP(span(T, tDir - .1, .4)); xf(you, 0, 150, .5 + .5 * yq, 0).attr('opacity', clamp(yq * 5)); drawOn(under, ease(span(T, tDir, .3)));
      stampSet(nowS, T, tNow, 190, -72, -8); if (T < tNow) nowS.attr('opacity', 0);
      ray.seek(T, tDir, 540, 1010, 9); if (T >= tNot) ray.node.style('display', 'none'); cf.seek(T, tDir, 540, 1010);
      const fq = span(T, tDir, .5); flash.attr('r', 60 + fq * 560).attr('opacity', fq > 0 && fq < 1 ? (.7 * (1 - fq)).toFixed(3) : 0);
      // ---------- film strip + scissors
      const sq = popIn(SC3, T, tNot, {x: STX, y: STY, from: .5, len: .36, dx: 260, spin: 6, rot: -3});
      const cutP = ease(span(T, tNot + .1, tEd - tNot - .1)), sx2 = lerp(-440, -10, cutP), snip = 11 + 11 * Math.sin(T * 14), cutT = T >= tEd - .12, sep = cutT ? POP(span(T, tEd - .12, .4)) : 0;
      xf(SCI, sx2, 0, 1, 0); bl[0].attr('transform', `rotate(${snip.toFixed(1)})`); bl[1].attr('transform', `rotate(${(-snip).toFixed(1)})`);
      xf(stripA, -sep * 46, sep * 26, 1, -sep * 7); xf(stripB, sep * 46, -sep * 14, 1, sep * 6);
      if (T >= tEd + .42) { const de = T - tEd - .42; SCI.attr('transform', `translate(${(sx2 + 160 * de).toFixed(1)} ${(2200 * de * de).toFixed(1)}) rotate(${(de * 420).toFixed(1)})`); }
      stampSet(notS, T, tNot, 800, 740, -9, .9); if (T < tNot) notS.attr('opacity', 0);
      popIn(chip, T, tEd, {x: 800, y: 1250, from: .3, len: .38, spin: 18, rot: -4}); drawOn(strike, ease(span(T, tEd + .12, .24)));
    },
    metric(T) { return T < tYou ? {label: 'your note', value: T < tLeave ? 'WAITING' : T < tUpd ? 'WRITING' : 'APPLIED'} : {label: 'you are the', value: 'DIRECTOR', hot: true}; },
  };
}
