# Brief: author the beat scenes (newsprint, busy fast-modern motion)

Give this file to one agent per ~4 beats. Each agent writes ONLY its own `overlays/pieces/sig/<id>.js`. Do not patch an old scene: write a new one with its own composition, objects and far more motion.
Open an old file only to see the `build(ctx)` contract. Edit the script lines and metaphors at the bottom for the new script.

## What every beat must do (each point is checked in review)
1. CHAOS AND MOTION BETWEEN ELEMENTS. Things overflow, spill, tumble, stack, swing, flip, splat, sweep. At least 4 different kinds of motion per beat (spring pop with overshoot, slide/whip,
   tumble/fall, flip, counter tick, scribble/draw-on, shake, drift) and something moving on EVERY frame (idle drift counts only if visible: >= 8 px or >= 2 deg per second).
2. CHANGING CONCEPTS INSIDE A BEAT. The picture changes concept 2-3 times (object A is pushed out, torn, flipped, covered by a stamp or sucked into object B). One focal object at a time:
   never two things fighting for the same message, and never a next-beat object peeking in early.
3. OVERFLOW, NEVER EMPTY. Lists, feeds and piles fill past their container and spill out. At every 0.25 s step of the beat the picture zone has content. Never a screen of only text.
4. IN FRAME ON THE WORD. The world runs the scene `AHEAD` seconds (0.03) ahead of the voice, and an object triggers at `wt[i] - .03`, so it is fully visible exactly when its word starts, never before
   and never after. Find the word index by text in `ctx.words`; never hard-code seconds. Stamps and counters land on the word.
5. OVERSHOOT EVERYWHERE. Every element that appears overshoots (elastic spring) and lands in <= 0.3 s. Run `node .claude/skills/newsprint/template/check-overshoot.mjs newsprint` before reporting.
6. TRANSCRIPT = PICTURE. Each object carries words or numbers from THE SCRIPT only, tied to the word that speaks it. Never invent figures.
7. NO DUPLICATES. Every SVG `id` (clipPath, gradient, filter) comes from `st.uid(prefix)`: the storyboard page and the draft player mount one world per shot in the same document, so a fixed id
   collides and a beat silently renders empty.

## Camera transitions between beats (done by `world.js`, not by you)
One beat is on screen at a time. The leaving beat whips off sideways (about 0.22 s, hidden before the cut) and the next whips in with an easeOutBack overshoot, so there is never a gap, an overlap or a doubled
element. Your scene just has to be complete (content from its first frame to its last) and hand the picture off to the next beat's first idea.

## Contract
Scene file `overlays/pieces/sig/<id>.js`: `export function build(ctx) -> {seek(T), metric(T)}`; `ctx = {st, g, a, b, wt, we, words, w0, w1, W, H, beat}`. T is absolute story seconds. `seek` is PURE (no Math.random,
timers or Date.now; seeded hash only). Before `a` hold the hidden state, after `b` hold the final state. `metric(T) -> {label, value, hot?}` is the live counter in the header strip.
Helpers: the theme's `kit.js` and `overlays/pieces/_sig.js`, plus `_b4.js` / `_fx4.js` (toss/bounce, put, fall, flip, shake, drawOn). Do not edit world.js, `_sig.js`, `kit.js` or another agent's file.
Picture zone x 60-1020, y 560-1480 ONLY; text >= 24 px; key numbers 90-200 px; red on paper, ink, white cards, NIGHT for phone UI. Header at the top is the world's.

## Look at your work
`node projects/<project>/shot.mjs <outdir in your scratchpad> <T...>` (run from `v2`, the dashboard server must run on port 4600; do NOT run make or stills). Take >= 10 frames per beat (every 0.3 s
from a-0.3 to b), open `sheet.png` and the pngs. Reject and redo: empty frames, two near-identical frames in a row, overlaps, text outside the zone, anything small.
Report in <= 150 words per beat: the 2-3 concepts, what overflows or tumbles, anything unresolved.

## Beats (replace with the new script: id, a-b seconds, spoken words, then a metaphor seed per beat)
Seed ideas, to improve on: a phone whose notification list fills and OVERFLOWS the screen while a counter ticks to the spoken number; a calendar whose pages flip to the spoken duration; a sealed
envelope stamped with a word and a sunburst; a prompt line typed that explodes into reel pieces; faded avatars with one spotlight; seats filling with a counter; a grey feed splatting against a clean card;
files raining down and piling up; four object families for four ideas; a score meter ticking with red circles on weak moments; one typed line, three tool tabs, pieces assembling; a views counter
and stacking cash; a comment bubble typing a word with a reply arrow whipping out. Match the beat's idea to a different object family every time.


## Camera and literal pictures (v2)
Draw the literal object each phrase names (editor timeline, terminal and file tree, phone preview with a tap, review player with a note, comment thread and DM), wide enough (1500-2200 px) to pan across. Export an optional `cam(T) -> {x, y, s, r}` from `build()`: push in on the detail named, pan along the wide scene, pull back to reveal, tilt on a stamp; s 0.92-1.35, eased keyframes, settled before the exit whip. Elements that must stay on screen while the camera moves compute their position from `cam(T)`. No clip inside the scene (the world clips the zone). The world also adds a gentle push/drift and a punch-in on key words, so do not duplicate that.
