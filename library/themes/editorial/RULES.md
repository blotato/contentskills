# Editorial: the laws of the style

Written from the theme's kit header (`kit.js`) and `theme.json`. Colours and fonts live only in `theme.json` (`colors`, `fonts`, roles, never hexes in pieces): call `C.<role>` / `F.<role>`.

## Look
1. **Magazine and editorial motion design.** One paper, one ink, one accent per surface. The palette was measured on the footage it was built for (cool daylight paper, aubergine ink, wine red, skin blush), so graphics look printed for that picture.
2. **Type:** Instrument Serif for headlines, its italic for the ONE word that matters (written `*like this*` in any text prop), Bodoni Moda for mastheads and big numerals, Inter Tight for small widely tracked capitals, DM Mono for folios, timecodes and figures. Sentence case; never all-caps serif except mastheads.
3. **Layout:** 72 px margins, a 12-column grid, hairline rules, folios, issue numbers.
4. **Avoid:** neon, glow, gradients on type, heavy drop shadows, outlines on type, emoji, script fonts, overshoot.

## Motion
5. Smooth and precise: text rises from behind a hairline (masked), rules draw, cards glide in on a quart-out curve and settle, letters fade up one by one, pictures push in slowly.
6. Arrivals 0.3-0.5 s; exits quicker (0.25 s) and go the way they came. Nothing bounces, flashes, glows or shakes.

## Placement and captions (global owner rules)
7. **Captions never move:** `"captionPlacement": "fixed"`, short phrases (`maxChars` ~13), never on the face; `captionTrack` `dy`/`hide` only to nudge or hide under a full-frame cutaway.
8. **No graphics on her face, none on the caption.** Graphics stay inside x 35-1045, y 220-1470 (right edge 945 below y 1160).
9. `seek(t)` depends only on `t`: no timers, no `Math.random`, no `Date.now`.
