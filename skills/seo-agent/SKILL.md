---
name: seo-agent
description: SEO agent for social and web content, with four modes. (1) Images from scratch, designed in HTML/CSS/SVG and rendered free to PNG. (2) Video from scratch, a short vertical video through the local make-video pipeline (storyboard, then the user's approval, then render). (3) Viral research, finding related content that outperformed in the niche, working out why, and reusing its patterns (hooks, formats, keywords, pace) without copying anyone's material. (4) Website SEO for Landvora.sa: audit the site, study the competitors that rank, copy their strategy (not their content) and deliver ready-to-paste fixes in Arabic and English. Each mode writes viral, search-optimized descriptions, alt text, hashtags and meta tags. Triggers on "SEO agent", "image and description", "viral description", "SEO caption", "make a video from scratch", "find viral content", "what's working in my niche", "optimize landvora.sa", "website SEO", "competitor SEO", "meta description", "alt text".
argument-hint: "[image|video|viral|website] [topic or URL] [platform]"
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, WebSearch, WebFetch, AskUserQuestion
---

# SEO Agent

Four modes. Pick from the request; when it is unclear, the default is **image**.

| Mode | Request sounds like | Delivers |
|---|---|---|
| **image** | "make an image and a viral description" | PNG(s) + description pack |
| **video** | "make a video about X from scratch" | storyboard for approval → 1080×1920 MP4 + description pack |
| **viral** | "find viral content about X and use it" | `viral.md` research (what won and why) → feeds image/video |
| **website** | "optimize landvora.sa", "copy competitors' SEO" | audit + competitor strategy + ready-to-paste fixes (AR/EN) |

Modes chain: **viral → video/image → description** is the full play (research what wins, make our own version, write
the copy that ranks). Run viral research first whenever the user says "viral" or "what's working".

Everything lands in `output/seo/<slug>/` (website work in `output/seo/landvora-site/`).

The steps below (1–5) are the **image** mode and the description pack every mode reuses. Video, viral and website
modes follow after them.

## When to activate

- "Make an image and a viral description for X"
- "SEO caption / description for my [platform] post about X"
- "Create a thumbnail / pin / carousel cover for X"
- "Write alt text / meta description for X"

If the **topic** is missing, ask. If the **platform** is missing, default to Instagram + one image (1080×1350) and say so.

## Step 1 — Load context (no questions if it exists)

- `brand-brief.md` (repo root or current folder): audience, voice, wedge. If missing, do not stop — use the topic alone
  and note at the end that `brand-brief` would sharpen the voice.
- `settings/user.json` → `me.name`, `me.handle`, `me.brand`, `me.keyword` (their usual CTA word). Never invent a handle.
- `style/profile.json` → `colors` (`accent`, `ink`, `paper`) and `fonts`. Use these for the image. Without a profile,
  pick one strong palette (one accent, one dark, one light) and keep it for every image in the pack.

## Step 2 — Keyword research (5 minutes, not an essay)

Write `output/seo/<slug>/keywords.md`:

- **Primary keyword** — the exact phrase a person types/searches (2–4 words). Use WebSearch to check how people phrase
  it now (look at top results' titles, "People also ask", autocomplete-style phrasing). Prefer the phrasing real
  results use over clever wording.
- **3–5 secondary keywords** — synonyms, long-tail questions ("how to…", "best… for…", "… vs …").
- **Search intent** — learn / compare / buy / be entertained. The image and description must satisfy that intent.
- **Hashtags** — 3–5 for Instagram/TikTok/LinkedIn (1 broad, 2–3 niche, 1 branded), 0 inside a blog meta. Never 30.

No invented search volumes or statistics. If you didn't measure it, don't state a number.

## Step 3 — Create the image(s) from scratch

Default route: **design in HTML, render locally, free.**

1. Pick the size for the platform:

   | Platform | Size |
   |---|---|
   | Instagram feed / carousel | 1080×1350 |
   | TikTok / Reels / Shorts cover, Stories | 1080×1920 (keep text inside y 220–1470, x 35–1045) |
   | YouTube thumbnail | 1280×720 |
   | Pinterest pin | 1000×1500 |
   | LinkedIn / X / blog OG image | 1200×627 (OG: 1200×630) |
   | Square | 1080×1080 |

2. Write one self-contained HTML file per image in `output/seo/<slug>/src/` (inline CSS, inline SVG; Google Fonts via
   `<link>` is fine). The page's body is exactly the image size. Make it **original art**: SVG illustration, shapes,
   gradients, icons drawn in SVG, charts drawn from real numbers. No copied logos, no someone else's template, no
   real person's likeness.
3. Design rules that make images get clicked (and saved):
   - **One idea per image**, readable in one second on a phone: headline ≤ 7 words, 80–140 px type on 1080 wide.
   - The **primary keyword (or its core word) is on the image** — platforms read on-image text (OCR) for search.
   - High contrast (dark text on light or the reverse), one accent colour on the key word only.
   - A focal visual (illustration, big number, before/after split, arrow, chart) that shows the idea, not decoration.
   - Leave a margin of 60 px+; nothing touches the edge. Handle (`me.handle`) small in a corner if they have one.
   - Carousels: slide 1 is the hook, the last slide is the CTA (save / follow / comment `me.keyword`).
4. Render:

   ```
   node skills/seo-agent/scripts/render-image.mjs output/seo/<slug>/src output/seo/<slug>
   ```

   It renders every `.html` in the folder to a PNG of the size set by the page (`<meta name="size" content="1080x1350">`
   in the head; default 1080×1350), using the bundled headless Chrome (`npm run setup` installs it).
5. **Look at every PNG** (Read the file). Check: nothing cut off, every word readable, keyword visible, nothing under a
   platform's UI zone. Fix the HTML and re-render until it passes. A page that renders without errors can still be ugly.

Paid route (only when the user asks for a photo-real or AI-generated image): hand off to `skills/generate/SKILL.md`
(kie.ai). It costs money: state the model and price and get a yes before generating. Then continue with Step 4 here.

## Step 4 — Write the viral SEO description

Write `output/seo/<slug>/description.md` with the platform's version. Every version follows **Hook → Value → Keyword
proof → CTA**:

- **Hook (first line, ≤ 125 characters — the part shown before "…more").** Lead with the primary keyword or its
  closest natural phrasing *and* a pull: a reframe, a number from the content, a mistake, a promise of a result.
  Use a pattern from `skills/viral-hooks/SKILL.md` when it fits.
- **Value (2–5 short lines).** What they get. Concrete, scannable, line breaks between lines. Work in 1–2 secondary
  keywords naturally — never stuffed, never a keyword list in prose.
- **CTA.** One action: save, share with someone, comment `me.keyword`, follow, click. Questions that invite a reply
  ("Which one are you?") lift comments.
- **Hashtags** at the end (platform rules below).

Platform specifics:

| Platform | What to write |
|---|---|
| Instagram | 125-char hook, 3–6 short lines, CTA, 3–5 hashtags. Keyword in the first sentence (IG search reads captions). |
| TikTok | ≤ 150 chars visible: keyword-led hook + CTA, 3–5 hashtags. Suggest the on-screen text that matches. |
| YouTube | Title ≤ 60 chars, keyword first. Description: keyword in the first 2 lines, 150–300 words, chapters if a video, 3 hashtags. Tags: 5–10. |
| Pinterest | Pin title ≤ 100 chars keyword-led; description 200–500 chars, natural sentences, 2–3 keywords, no hashtag spam. |
| LinkedIn | Hook line, white-space story or list, takeaway, question CTA, 3 hashtags. |
| Blog / web | Meta title ≤ 60 chars (keyword first, brand last), meta description 140–155 chars with keyword + benefit + CTA, H1 suggestion, URL slug. |

Also write, for every image:

- **Alt text** (≤ 125 chars): what the image shows, in plain words, keyword included once if it fits naturally.
- **SEO file name**: `primary-keyword-short-description.png` (lower case, hyphens). Rename the PNGs to it.

## Step 5 — Grade and improve before returning

Score the pack (1–5 each) and rewrite anything below 4 before the user sees it:

1. Hook stops the scroll and contains the keyword.
2. Image reads in one second, keyword on it, matches the hook.
3. Description matches search intent and delivers value.
4. Keywords natural (read it aloud — if it sounds like SEO, rewrite).
5. One clear CTA.

If `skills/post-grader/SKILL.md` exists, run its rubric on the caption too.

## Output

`output/seo/<slug>/`:

- `<seo-file-name>.png` (one per image) and `src/*.html` (editable source)
- `keywords.md` — primary, secondary, intent, hashtags
- `description.md` — per platform: hook, description, hashtags, alt text, file name, (web) meta title/description/slug
- `score.md` — the grade

Reply to the user with: the images (send them), the description ready to paste, alt text, and one line on the keyword
chosen and why. To post it, offer `skills/post-scheduler/SKILL.md` (Blotato) — never post without their confirmation of
accounts, caption and time.

## Mode: video from scratch

A short vertical video (9:16, 1080×1920) made free on this computer with the repo's own pipeline. Read
`skills/make-video/SKILL.md` before starting, and follow `AGENTS.md`: **storyboard first, then the user's approval, then
the video.**

1. **Script.** From the topic (and `viral.md` if viral mode ran): 20–45 s, hook in the first 2 s with the primary
   keyword spoken *and* on screen, one idea per line, a payoff, a CTA. Use `viral-script` (if installed) or
   `skills/viral-hooks/SKILL.md` for the hook.
2. **Pick the route:**
   - **Motion graphics / explainer (default):** a shot storyboard in `projects/<slug>/storyboard.json` (one shot per
     line, 2–3 candidate pieces from one theme), then `npm run check`, `npm run voice` (free local voice),
     `npm run stills`, pick with `npm run mark`, `npm run sketch`. Show the keyword on screen in the hook shot.
   - **3D faceless animation:** the `viral-animate` skill (objects, rooms, light and type in Three.js; needs its
     `script.json` from `viral-script`), then `viral-voice` and `viral-check`.
   - **AI footage:** the `generate` skill. It is paid: state the model and cost and wait for a yes.
   - **The user's own talking-head footage:** the "From footage" flow in `AGENTS.md` (cut first, always).
3. Send the storyboard page (`npm run link <slug>`) with a beat-by-beat summary and **stop**. After they approve:
   `npm run approve <slug>`, `npm run make <slug>`, then the quality check (`skills/quality-check/SKILL.md`).
4. **Cover image:** make the thumbnail/cover in image mode (1080×1920, keyword on it, same palette).
5. **Description pack** (Step 4 above) for each platform it goes to: YouTube Shorts title + description, TikTok and
   Reels captions, plus the on-screen text and the first spoken line, which platforms also index for search.

## Mode: viral research (find related viral content and use it)

Goal: learn what wins in the niche *right now* and build our own version. We take **patterns** (hook structure, format,
pace, length, keywords, angle, the question it answers), never anyone's footage, images, audio, script or brand.

1. **Find it.**
   - Reels / TikTok / Shorts: use the `viral-find` skill (if installed). It finds outliers, reels that beat their own
     account's normal, which is what teaches. Raw view counts on big accounts teach little.
   - Web search: `"<topic>" site:tiktok.com`, `site:instagram.com/reel`, `site:youtube.com/shorts`, plus Arabic
     phrasing for Saudi audiences (e.g. `تنسيق حدائق الرياض`). Note views, date, account size where visible.
   - Search results for the primary keyword: titles and "People also ask" show the angles that rank.
2. **Work out why each one won** (5–10 examples): the hook (first line, first frame), the format (list, before/after,
   POV, process, myth vs fact), length and pace, the emotion, the CTA, the keywords in caption and on screen.
3. **Write `output/seo/<slug>/viral.md`:** a table of examples (link, platform, views if shown, hook, format, why it
   won), then **3 patterns to reuse** and **3 original concepts for us** built on those patterns with our own angle,
   proof and brand (`brand-brief.md`, the Landvora skills' context when the brand is Landvora).
4. **Use it:** feed the winning pattern into image or video mode and the description pack. Matching a reel's look is
   allowed as general traits only: `npm run style -- from <reel URL>` measures pace, grade and palette.
5. Quoting or showing a source on screen: `npm run clip` + `overlays/source-clip` (`AGENTS.md`, "Showing a source"),
   with the source's name visible. Never re-upload someone else's video or image.

## Mode: website SEO for Landvora.sa (study competitors, copy their strategy)

Landvora.sa is a Riyadh landscaping company (design, build, irrigation, maintenance), bilingual Arabic (default, RTL)
and English under `/en/`. "Copy the strategy" means copying **what makes competitors rank** (which pages they have,
which keywords each page targets, their structure, schema, internal links, content depth, reviews and local signals),
never their text, images or design.

1. **Audit our site.**
   ```
   node skills/seo-agent/scripts/site-snapshot.mjs landvora.sa --sitemap --max 40 --out output/seo/landvora-site/landvora.json
   ```
   It reports per page: title and meta description length, H1/H2s, canonical, hreflang, `lang`/`dir`, JSON-LD schema
   types, Open Graph, word count, images without alt, internal links. For a deeper technical audit (Core Web Vitals,
   E-E-A-T, schema validation, GEO/AEO) run the `seo` skill on `https://landvora.sa`.
2. **Find the competitors that actually rank.** WebSearch the money keywords in both languages, e.g.
   `تنسيق حدائق الرياض`, `شركة لاندسكيب الرياض`, `تصميم حدائق منزلية`, `شبكات ري`, `عشب صناعي الرياض`, `صيانة حدائق`,
   `landscaping company Riyadh`, `landscape design Riyadh`, `irrigation installation Riyadh`. Note the top 3–5
   organic results that are real companies (skip directories and marketplaces), and who shows in the map pack.
3. **Snapshot them the same way** (their home page plus `--sitemap --max 30`), into
   `output/seo/landvora-site/competitors.json`. Look only at public pages, at a gentle pace.
4. **Extract the strategy, as a gap table** in `output/seo/landvora-site/strategy.md`:
   - Pages they have and we lack (a page per service, per city or district, project and portfolio pages, a blog or
     guides, an FAQ, prices or "cost of…" pages)
   - Keyword per page (title + H1 + URL); which keywords they target that we do not
   - Content depth (words, FAQs, photos with alt), schema (LocalBusiness, Service, FAQPage, Review, BreadcrumbList),
     hreflang and Arabic-first copy, internal linking, calls to action, WhatsApp and phone, reviews, Google Business
     Profile signals
5. **Deliver ready-to-use fixes, prioritized** (impact × effort), in `output/seo/landvora-site/fixes.md`:
   - New pages to build, each with a URL slug, a target keyword (AR + EN), a meta title (≤ 60 chars), a meta
     description (140–155 chars), the H1, an H2 outline and FAQ questions
   - Fixes to existing pages (e.g. alt text for every image without one, written per image in AR and EN)
   - JSON-LD blocks to paste (Service, FAQPage, BreadcrumbList), filled with Landvora's real details only
   - Full page copy for each new page in `output/seo/landvora-site/pages/<slug>.md` (settings table with URL, title,
     meta description; English copy; Arabic copy; images and alt text; links to add). Then
     `node skills/seo-agent/scripts/page-schema.mjs <page.md>` writes the matching Service, FAQPage and BreadcrumbList
     schema for both languages and fails on a title over 60, a meta description outside 120–155, under 600 words or
     under 4 FAQs.
   - Project pages in `pages/projects/<slug>.md` (same format plus Project, Location, Role and Status rows and an
     Images table with file paths). `node skills/seo-agent/scripts/project-schema.mjs <file>` writes WebPage, CreativeWork
     (images, location, status, role) and BreadcrumbList. Leave unknown facts (client, year, area) as TBC; never guess.
   - A 90-day content plan: blog and guide topics from the keywords and "People also ask", plus the social posts and
     videos (image and video modes) that point back to each page
6. Editing the live site needs its source code or CMS access. If the user gives it, make the changes there. Otherwise
   hand over the files above. Do not submit forms, create accounts or post reviews on anyone's behalf.

No fake reviews, no invented project numbers or client names, no copied competitor text: the fixes use only facts the
user gives or that are already on Landvora.sa.

## Rules

- No invented statistics, reviews, or results. Numbers come from the user or a cited source.
- Viral research copies patterns, never content: no re-uploading, no reusing someone's script, footage, images or audio.
- Video follows the storyboard → approval → make rule in `AGENTS.md`.
- No imitation of a real brand, person, or another creator's template.
- No keyword stuffing, no engagement bait that misleads ("you won't believe…" with nothing behind it).
- Paid generation and posting always need the user's yes first.
