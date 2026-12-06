# Newsprint rules (and its variants blueprint, notebook, phosphor, stickerbomb)

Source of truth: each theme's `theme.json` (`colors` and `fonts` as roles, same role names in every variant). `kit.js` reads it (`C`, `F`). Never write a hex or a font name in a piece: use `C.<role>` / `F.<role>`. A new variant is a new `theme.json` plus its own motion and object language, not a recolour.

- Structure: ONE `overlays/pieces/world.js` mounted by every shot with `props.base`; one lazy beat scene per idea in `overlays/pieces/sig/<id>.js` (`build(ctx) -> {seek(T), metric(T)}`).
- Motion model: one beat on screen at a time, camera whip between beats, objects fully in frame on the first frame of their spoken word, every entrance overshoots, lists overflow instead of emptying, one focal object at a time, unique SVG ids via `st.uid()`.
- Safe zone: nothing above y 220 or below y 1470, right edge 945 below y 1160. Picture zone x 60-1020, y 560-1480.
- Skill, brief for the scene authors and the overshoot lint: `.claude/skills/newsprint/` (`template/BRIEF-beats.md`, `template/check-overshoot.mjs`).
