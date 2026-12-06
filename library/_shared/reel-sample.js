// What a reel "world" piece shows when it has no storyboard (the dashboard card): a small illustrative reel in the
// theme's own colours and fonts. A header strip, a headline arriving word by word, a picture zone building up and a
// caption pill. Pure seek(t). Real videos pass beats and never see this.
const clamp = x => Math.min(1, Math.max(0, x));
const out = x => 1 - Math.pow(1 - clamp(x), 3);

export function sampleReel(root, C, F) {
  const add = (parent, tag, attrs) => Object.entries(attrs).reduce((n, [k, v]) => n.attr(k, v), parent.append(tag));
  const box = (parent, x, y, width, height, fill, rx = 24) => add(parent, 'rect', {x, y, width, height, rx, fill});
  const say = (parent, x, y, string, size, fill, anchor = 'start', weight = 800) => add(parent, 'text', {x, y, fill, 'font-family': F.grot ?? F.sans, 'font-size': size, 'font-weight': weight, 'text-anchor': anchor}).text(string);
  const g = root.append('g'), card = C.card ?? C.stone;
  box(g, 0, 0, 1080, 1920, C.paper, 0);
  const head = g.append('g'); add(head, 'circle', {cx: 108, cy: 262, r: 16, fill: C.crimson}); say(head, 144, 274, 'illustrative reel', 36, C.ink, 'start', 600); box(head, 90, 304, 900, 4, C.ink, 2);
  const words = [['One idea.', 480, C.ink], ['One reel.', 620, C.ink], ['Done.', 760, C.crimson]].map(([w, y, c]) => { const n = g.append('g'); say(n, 90, y, w, 128, c); return n; });
  const zone = g.append('g'); box(zone, 90, 840, 900, 560, card, 44); add(zone, 'rect', {x: 90, y: 840, width: 900, height: 560, rx: 44, fill: 'none', stroke: C.rule ?? C.fog, 'stroke-width': 4});
  say(zone, 140, 920, 'views by post (sample)', 34, C.ink, 'start', 600);
  const heights = [120, 190, 160, 270, 360], bars = heights.map((h, i) => box(zone, 150 + i * 164, 1330, 118, 0, i === heights.length - 1 ? C.crimson : C.blush, 18));
  const pill = g.append('g'); box(pill, 250, 1450, 580, 100, C.ink, 50); say(pill, 540, 1515, 'captions follow the voice', 36, C.paper, 'middle', 700);
  const rise = (node, t, at, dy = 60) => { const q = out((t - at) / .4); node.attr('opacity', q).attr('transform', `translate(0 ${((1 - q) * dy).toFixed(1)})`); };
  return {seek(t) {
    rise(head, t, 0, 30); words.forEach((w, i) => rise(w, t, .2 + i * .3)); rise(zone, t, .9, 90);
    bars.forEach((b, i) => { const h = heights[i] * out((t - 1.1 - i * .12) / .5); b.attr('y', 1330 - h).attr('height', h); });
    rise(pill, t, 1.9);
  }};
}
