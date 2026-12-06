import {C, F, text, rr, path, circ, pop, draw, stamp, span, clamp, ease, smooth, lerp, measure} from '../_sig.js';
// Beat 16 'cta': SKILL typed into a comment box, then a DM thread delivers system.zip with a 0 -> 221 files counter.
export function build(ctx) {
  const {st, g, a, wt} = ctx, tw = i => wt[i];
  const gid = `${st.id}-${ctx.beat.id}-glow`, f = st.defs.append('filter').attr('id', gid).attr('x', '-30%').attr('y', '-40%').attr('width', '160%').attr('height', '180%');
  f.append('feDropShadow').attr('dx', 0).attr('dy', 0).attr('stdDeviation', 9).attr('flood-color', C.crimson).attr('flood-opacity', .75);
  const tType = tw(204) + .12, tTypeEnd = tw(205) + .1, tSend = tw(205) + .38, tDots = tw(207), tMsg = tw(209), tName = tw(209) + .1, tCnt = tw(211) - .05, tCntEnd = tw(211) + 1.0, tDone = tCntEnd + .12;
  // --- input box
  const box = g.append('g'); rr(box, 60, 590, 960, 150, 4, C.card, {stroke: C.rule, sw: 2});
  path(box, 'M60 612V590H82M998 590H1020V612M1020 718V740H998M82 740H60V718', {stroke: C.crimson, sw: 3});
  text(box, 90, 634, 'COMMENT', {font: F.mono, size: 24, weight: 700, color: C.umber, track: .08});
  text(box, 92, 708, '>', {font: F.mono, size: 64, weight: 700, color: C.crimson});
  const SK = 'SKILL', typed = text(box, 150, 708, '', {font: F.mono, size: 64, weight: 700, color: C.ink, track: .06}), cur = rr(box, 0, 658, 30, 56, 0, C.crimson);
  const sendG = box.append('g'), sendBg = rr(sendG, 790, 640, 200, 68, 3, C.crimson).attr('opacity', 0); rr(sendG, 790, 640, 200, 68, 3, 'none', {stroke: C.crimson, sw: 3});
  const sendT = text(sendG, 890, 686, 'SEND', {font: F.mono, size: 30, weight: 700, color: C.crimson, anchor: 'middle', track: .1});
  // --- link down
  const link = path(g, 'M540 740V790', {stroke: C.crimson, sw: 3}).attr('stroke-dasharray', '6 6');
  // --- DM thread
  const th = g.append('g'); rr(th, 60, 790, 960, 680, 4, C.card, {stroke: C.rule, sw: 2});
  path(th, 'M60 812V790H82M998 790H1020V812M1020 1448V1470H998M82 1470H60V1448', {stroke: C.crimson, sw: 3});
  circ(th, 104, 840, 22, 'none', {stroke: C.crimson, sw: 3}); text(th, 144, 850, 'DM  ·  INBOX', {font: F.mono, size: 26, weight: 700, color: C.umber, track: .06});
  const dots = th.append('g'); rr(dots, 90, 884, 150, 60, 30, 'none', {stroke: C.rule, sw: 2}); const dd = [0, 1, 2].map(k => circ(dots, 132 + k * 36, 914, 8, C.umber));
  const msg = g.append('g'); rr(msg, 90, 884, 900, 250, 6, C.card, {stroke: C.crimson, sw: 3});
  path(msg, 'M130 920H200L228 948V1060H130ZM200 920V948H228', {stroke: C.crimson, sw: 4});
  path(msg, 'M164 975H196M164 1000H196M164 1025H196', {stroke: C.crimson, sw: 3});
  const name = text(msg, 270, 986, '', {font: F.mono, size: 52, weight: 700, color: C.ink}), ncur = rr(msg, 0, 948, 20, 44, 0, C.crimson);
  const sub = text(msg, 270, 1044, 'ZIP  ·  0 FILES', {font: F.mono, size: 28, weight: 700, color: C.umber, track: .04});
  rr(msg, 270, 1076, 680, 26, 3, 'none', {stroke: C.rule, sw: 2}); const bf = rr(msg, 273, 1079, 674, 20, 1, C.crimson);
  const sw = path(msg, 'M0 884V1134', {stroke: C.crimson, sw: 3});
  const big = g.append('g'), num = text(big, 540, 1330, '0', {font: F.grot, size: 200, weight: 800, color: C.ink, anchor: 'middle'}).attr('filter', `url(#${gid})`);
  text(big, 540, 1174, 'FILES', {font: F.mono, size: 28, weight: 700, color: C.umber, anchor: 'middle', track: .2});
  const dn = g.append('g'); stamp(dn, 'DELIVERED', {size: 44});
  return {
    seek(T) {
      pop(box, T, a + .02, {len: .22});
      const tq = span(T, tType, tTypeEnd - tType), n = Math.floor(tq * SK.length + 1e-6); typed.text(SK.slice(0, n));
      cur.attr('x', 150 + measure(SK.slice(0, n), 64, {font: F.mono, weight: 700, track: .06}) + 6).attr('opacity', T < a + .1 ? 0 : (T >= tSend ? 0 : (Math.floor(T * 3.4) % 2 === 0 || tq > 0 && tq < 1 ? 1 : .15)));
      const sq = span(T, tSend, .25), flash = T >= tSend && T < tSend + .18; sendBg.attr('opacity', flash ? 1 : 0); sendT.attr('fill', flash ? C.paper : C.crimson).attr('opacity', T >= tTypeEnd ? 1 : .35);
      link.attr('opacity', T >= tSend ? 1 : 0).attr('stroke-dashoffset', -(T * 40) % 12);
      pop(th, T, tSend + .1, {len: .25});
      const dotsOn = T >= tDots && T < tMsg; dots.attr('opacity', dotsOn ? 1 : 0); dd.forEach((c, k) => c.attr('opacity', (Math.floor(T * 5) + k) % 3 === 0 ? 1 : .3));
      pop(msg, T, tMsg, {len: .25, dy: 12});
      const nq = span(T, tName, .45), nn = Math.floor(nq * 10 + 1e-6), NM = 'system.zip'; name.text(NM.slice(0, nn));
      ncur.attr('x', 270 + measure(NM.slice(0, nn), 52, {font: F.mono, weight: 700}) + 6).attr('opacity', T >= tName && (nq < 1 || Math.floor(T * 3.4) % 2 === 0) && T < tCnt ? 1 : 0);
      const cq = span(T, tCnt, tCntEnd - tCnt), c = Math.round(221 * ease(cq));
      sub.text(`ZIP  ·  ${c} FILES`); bf.attr('width', Math.max(1, 674 * ease(cq)));
      pop(big, T, tCnt - .05, {len: .25}); num.text(String(c)).attr('fill', cq >= 1 ? C.crimson : C.ink);
      sw.attr('transform', `translate(${(90 + ((T * 1.2) % 1) * 900).toFixed(1)} 0)`).attr('opacity', T >= tMsg + .3 && T < tCnt ? .8 : (T >= tDone ? .5 : 0));
      pop(dn, T, tDone, {x: 540, y: 1418, len: .3});
    },
    metric(T) { return T < tMsg ? {label: 'comment', value: T >= tType ? SK.slice(0, Math.floor(span(T, tType, tTypeEnd - tType) * 5 + 1e-6)) || '_' : '_'} : {label: 'files', value: String(Math.round(221 * ease(span(T, tCnt, tCntEnd - tCnt))))}; },
  };
}
