# AI Slop

A small interactive site that argues the opposite of its name: **maybe AI isn’t slop at all.**

It opens on a choice — two sides, two buttons. **AI is slop** is a parody social feed full of AI slop (some invented for this site, some real and sourced), plus how to spot it and why it happens. **AI is not slop** makes the case with six sourced exhibits, the fine print, and the things in the chests. Both lead to a vault of six chests, and opening all six ends on a better answer.

No backend, no sign-up, no tracking. Everything runs in the browser.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Build and preview the production bundle:

```bash
npm run build      # type-checks with tsc, then bundles with Vite
npm run preview    # http://localhost:4173
```

Tests:

```bash
npm test           # vitest, 38 tests
```

## Deploy it

The site deploys with GitHub Pages using the **Deploy from a branch** source:
the built bundle lives in `docs/` on the `arena/cdb296ae-ai-slop` branch.
The live site is at **https://the-creative-master.github.io/AI-Slop/**.

To publish content changes:

```bash
npm run build
rm -rf docs && mkdir docs && cp -r dist/. docs/
git add docs && git commit -m "Publish site" && git push
```

GitHub Pages configuration (repo **Settings → Pages**):

- Source: **Deploy from a branch**
- Branch: `arena/cdb296ae-ai-slop`, folder **`/docs`**

(The first enable has to be clicked in the GitHub UI — the API refuses
first-time Pages enablement to integration tokens.)

## What’s inside

| Route | What it is |
| --- | --- |
| `#/` | The opening: two sides, two buttons — “AI is slop” / “AI is not slop”. |
| `#/slop` | The slop side: the feed (15 posts, 8 real and sourced), how to spot it, why it happens, the damage in six exhibits, the words, and being fair. |
| `#/not-slop` | The other side: the case for AI — six sourced exhibits with fine print, the chests, and its limits. |
| `#/vault` | Six chests. Slop drains as you open them. |
| `#/chest/stories` | Three short tales, a branching story with four endings, and a human-or-AI poem test. |
| `#/chest/images` | Nine generated pieces with the exact prompts, plus a careful-vs-lazy comparison slider. |
| `#/chest/games` | Moonbeam (mirror puzzle, 8 levels) and Orbit Hopper (canvas flight game). |
| `#/chest/tools` | Slop Detector, Better Ask prompt builder, Palette Picker. |
| `#/chest/music` | Four original pieces, synthesised live with Web Audio. No audio files, no voices. |
| `#/chest/discoveries` | Six real AI-assisted breakthroughs, guess-first, with the fine print. |
| `#/finale` | Unlocks once all six chests are open. |

Progress is stored locally under `ai-slop:progress:v1` as
`{"visited":["stories", …],"seenIntro":true,"seenFinale":false}`.

## How it’s built

- **React 19 + TypeScript + Vite 8.** Hash routing in `src/lib/router.ts`, no router dependency.
- **All logic is pure and tested.** Game rules, music scoring, prompt building, palette extraction and progress parsing live in plain modules under `src/lib` and `src/chests/*`, with tests in `tests/`.
- **Everything is generated in the browser.** The music is a hand-written Web Audio synthesiser (`src/chests/music/engine.ts`) playing scores from `score.ts`. The palette picker samples pixels with a canvas. The slop detector is a local phrase list. Nothing is uploaded.
- **Images** are generated artwork in `public/img` (WebP, with `-sm` thumbnails for the gallery).
- **Accessibility:** keyboard-operable puzzles and dialogs, aria labels on interactive art, visible focus, `prefers-reduced-motion` support, and no autoplaying audio.

## Content notes

- The feed mixes parody posts (labelled “Parody · made for this site”) with real incidents (labelled “This really happened”, each with a source link).
- Every discovery card links to its source and carries a “fine print” caveat. Claims were checked against the linked sources in December 2026.
- The poem test uses public-domain poems and clearly-labelled AI-written ones.

## Scripts

```bash
node scripts/make-levels.ts   # regenerates the Moonbeam levels (seeded, ~90 s)
```
