# pritoki guide: spec

Part of the bleeptools website (see `SPEC.md`). Lives at `/pritoki/guide/`.

The user guide for pritoki. It is built from the information architecture in
`information-architecture.md` (the Spotykach blueprint), adapted to pritoki.

Status: draft v1, 2026-12-11

---

## 1. Goals

The guide answers questions from three directions. It also points on from every page, so a reader never reaches a dead end.

| Entry | Question it answers | Facet |
|-------|--------------------|-------|
| By control | "What does this do?" | Control, grouped by panel section |
| By sound | "How do I make a kick / a bell / a square?" | Sound (recipe or multi-track setup) |
| By kind | "Where do I start for drums, melodies, noise, textures?" | Kind of sound |

There are two more entries: **Blend modes** (c x m l) and **Ideas** (background concepts).

## 2. Content model

All content is in `pritoki/guide/js/data.js`, the only file authors normally edit. Every id is unique across all types.

| Type | What it is | Notes |
|------|------------|-------|
| `sections` | Panel groups in screen order (Pitch fader, Warp, Tone, Amp, Ring, Blend…) | Each lists its controls; the order is the rail order |
| `controls` | One page per control | `summary` + `body` |
| `modes` | Ctrl, Cross, Max, Last | The blend modes, pritoki's real "mode" facet |
| `modeTopics` | One control in one mode, e.g. `blend-pad@cross` | Only for the controls in `modal` (Blend pad, Tone Blend, Pitch Blend) |
| `sounds` | Recipes and setups | `settings` rows `[control, value, note]`, `kinds`, optional `base` (a variation: "start from X, then change…"), `see`, `variants`, `setup`, `draft` |
| `kinds` | Kinds of sound | `controls` rows `[control, why]`, `steps`, `concepts` |
| `concepts` | Ideas used by many pages | One voice, blending, Euclidean rhythms, snapshots… |

**Atomicity**: a page answers one question. Anything else is a link, not repeated text. Mode differences live in mode topics, not on the control page.

**Links**: in any body, `[[id]]` or `[[id|label]]`. Links are authored once and indexed backwards when the page loads.

**Typed relations**, all generated from the data:

| Relation | From | Shown on the target as |
|----------|------|------------------------|
| `uses` | sound settings row | "Sounds that use it", with the value (e.g. Warp: Kick 0–2) |
| `key` | kind controls row | "Key control in", with the reason |
| `variant` | sound `base` | "Variations" |
| `in-kind` | sound `kinds` | Sound lists on the kind page |
| `see` | sound `see` | "Also try" |
| `mentions` | any `[[link]]` | "… that link here", grouped by type |

**Draft recipes**: `draft: true` marks recipes that are built from the documented ranges but are not tested sounds (Pluck, Bell, Feedback grit hit, Reverse swell). They show a "Draft" tag until someone checks them and removes the flag.

## 3. Sources

- `docs/manual/*.md` in the pritoki repo: track parameters, blending, sequencer, snapshots.
- The master row (Echo Time and FB, Crush/Fold and Amount, Stereo, Volume), Clock source and the global signal chain are not in the manual yet. They come from the engine and UI specs (01, 04, 06). Move them into the manual when it covers them.
- The editor notes in the manual (things like MIDI permanently retuning a track) are left out on purpose.

## 4. Pages and routes

Hash routes, so the guide runs as static files and from `file://`:

| Route | Page |
|-------|------|
| `#/` | Home: hero, then five numbered doors (controls, sounds, kinds, blend modes, ideas) |
| `#/control/<id>` | Control |
| `#/control/<id>/<mode>` | Control in a blend mode |
| `#/section/<id>` | Section overview (generated cards) |
| `#/mode/<id>` | Blend mode overview (generated from the mode topics) |
| `#/sound/<id>` | Sound or setup |
| `#/kind/<id>` | Kind of sound |
| `#/concept/<id>`, `#/concepts` | Idea, list of ideas |
| `#/search/<query>` | Search results |

Overview pages are never written by hand; they are generated from the entries.

## 5. Page template

```
Breadcrumb (meta label style)
─────────────────────────────── 2px ivory rule
RAIL (cols 1–3)  | MAIN (4–9)                  | RELATED (10–12)
siblings in the  | [mode rail: All · c x m l]  | typed backlink panels
current facet,   | kicker · h1 · lede          |
other groups     | body / settings table       |
collapsed        |                             |
─────────────────────────────── hairline
← Previous          Next →   (order of the facet)
```

- **Rail**: for controls, all sections, with the current one open (screen order). On a mode page the modal controls link to the same mode. For sounds, the kinds of the sound are open. Kinds, ideas and modes use a flat list. Sticky on `lg`.
- **Mode rail**: on the three modal controls. Pills for "All modes" and c x m l; the current one has an orange border and tint.
- **Related panel**: only what the main column and rail don't already show.
- **Mobile**: main, then related, then the rail (focused content first).

## 6. Design

Same Swiss style as the landing page. Loads `../css/style.css` (tokens, top bar, grid, footer, Inter) and then `css/guide.css`.

- Top bar: logo; "pritoki" and "Join the beta" (the latter from `md`).
- Guide bar: "pritoki guide" home link (orange "guide") and a search field styled like the signup input. `/` focuses it; Enter opens the first result.
- Home: "guide" wordmark in the hero style, then doors in the feature-block rhythm (orange index, hairline on top).
- Body text: max 60ch. Links in text are ivory with a muted underline and turn orange on hover.
- Tables: hairline rows, uppercase muted header labels, tabular numbers.
- Euclidean patterns (`x...x...`) in table cells are drawn as step blocks.
- Focus moves to the h1 on every page change; the page title updates.

## 7. Search

Client-side, across title, summary, body, steps and settings. Every word must match. Title matches rank first. Results are grouped by type.

## 8. Checks

`data.js` is checked when the page loads: unknown link targets, duplicate ids, controls missing from a section, and missing mode topics are logged to the console. Before publishing, open the console on the home page and make sure it is clean.

## 9. Open items

| Item | Current value | Owner |
|------|---------------|-------|
| Draft recipes (Pluck, Bell, Feedback grit hit, Reverse swell) | tagged "Draft" | you: test and remove `draft` |
| Master row and clock texts | from the specs | you: confirm, or add to the manual |
| Device image as the control entry (IA §9.2: pritoki has more than 7 controls per section group) | text rails only | later |
| Screenshots or audio per sound | none | later |
| In-app guide pages (`guide-*.html`) linking to the web guide | separate | later |
