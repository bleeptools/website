# pritoki landing page: spec

Part of the bleeptools website (see `SPEC.md`). Lives at `/pritoki/`.


Landing page for **pritoki**, a rhythmic synthesizer by bleeptools for iPhone, iPad and Mac (standalone app and AUv3 plugin).
Goals: explain the instrument, send people to the beta, and collect emails for the launch.

Status: draft v2 (Swiss Style), 2026-11-01

---

## 1. Scope

**In scope**
- One responsive page, designed mobile-first.
- Button to join the beta, linking to TestFlight: https://testflight.apple.com/join/NV3zgBBt
- Mailing list signup form, not connected to any service yet (UI and client-side validation only).
- Footer links for Impressum, privacy policy and social channels.

**Out of scope for now**
- Analytics, cookies, or any third-party requests on page load (the only exception is the YouTube player, see 5.6).
- A light theme. The page is dark only, like the instrument.

## 2. Tech

- Plain HTML, CSS and a small amount of vanilla JS. No build step and no framework.
- File layout (paths relative to the site root):
  ```
  pritoki/
    index.html
    texts.md            # source copy
    css/style.css
    js/main.js          # form handling, small enhancements
    img/                # optimized images, kebab-case names
    assets/             # original source files, not referenced by the page
  fonts/                # shared: Inter, self-hosted (woff2)
  img/                  # shared: logo-bleeptools.png, favicon.svg
  ```
- Self-host Inter (variable woff2, Latin subset) so the page makes no requests to Google Fonts (GDPR).
- Must work as plain static files on any host.

## 3. Design language and tokens

Style: **Swiss Style** (International Typographic Style). Strict grid, hairline rules, oversized flush-left type, square corners, generous space, orange as the only signal color.

| Token              | Value     | Use                                              |
|--------------------|-----------|--------------------------------------------------|
| `--c-navy`         | `#212431` | Page background                                  |
| `--c-slate`        | `#2A2F3F` | Reserved (not used on the page yet)              |
| `--c-accent`       | `#FC5C02` | Section numbers, primary button, focus ring, input focus |
| `--c-muted`        | `#878787` | Hairline rules, meta row, captions, secondary text |
| `--c-ivory`        | `#F2EDE0` | Main text; strong rules; top bar background      |

- Text: ivory on navy. Muted grey only for small, secondary text (#878787 on #212431 is about 4.6:1, passes AA).
- Rules: `--rule` 1px muted (between feature blocks, meta row, footer), `--rule-strong` 2px ivory (under the title, above signup, input underline).
- Corners: square everywhere (buttons, inputs, snapshot slots). The only round shapes are the app's knobs and rings.
- Buttons: rectangular. Primary: orange with navy text, turns ivory on hover. Secondary: 2px ivory outline, fills ivory on hover.
- Typography: Inter only, flush left, ragged right.
  - Wordmark "pritoki": 700, lowercase, letter-spacing -0.065em, line-height 0.8, up to about 19rem (nearly full content width).
  - Tagline and h2: 700, line-height 1.05, letter-spacing -0.03em.
  - Meta labels: 12px, 600, uppercase, letter-spacing 0.06em.
  - Body: 400, line-height 1.5, max width about 46–52ch.

## 4. Breakpoints and grid (mobile-first)

| Name    | Min width | Grid                                                      |
|---------|-----------|-----------------------------------------------------------|
| base    | 0         | 4 columns, 16px gutters and column gap; everything stacks |
| `md`    | 768px     | 24px gutters and column gap; meta row in 4 columns; form input and button side by side |
| `lg`    | 1024px    | 12 columns, 40px gutters; content max width 1200px        |

No horizontal scrolling at 320px width.

## 5. Page structure

### 5.1 Top bar (ivory)
- Thin full-width bar, background `--c-ivory`, about 48px tall on mobile.
- Left: BLEEPTOOLS logo (`../img/logo-bleeptools.png`, 500×191). The dark letters and orange B read well on ivory. Shown at about 28–32px height and linked to the bleeptools home page (`../`).
- Right: a small "Guide" text link to `guide/` (always shown), and from `md` up a "Join the beta" text link.
- Not sticky. It scrolls away with the page.

### 5.2 Hero
- Source copy: `# pritoki` and the lines below it in `texts.md`.
- Order:
  1. Meta row: "Rhythmic synthesizer / iPhone, iPad & Mac / Standalone + AUv3 / Beta 2026". Each item has a hairline rule on top. 2 columns on mobile, 4 from `md`, 3 grid columns each on `lg`.
  2. Wordmark **pritoki** (h1), nearly full width.
  3. Strong ivory rule, then a row with:
     - Tagline on three lines: "One voice. / Three tracks. / Endless in-betweens." (`lg`: columns 1–6)
     - Intro paragraph ("Every hit is a blend…") and CTAs: **Watch a video tour** (secondary, opens the video overlay, see 5.6) on its own line, then **Join the beta →** (primary) and **Get notified** (secondary, jumps to `#signup`) (`lg`: columns 8–12)
  4. Hero image: `screen 1.png` (iPad screenshot in a device frame with transparent corners, 2615×1864), full content width.

### 5.3 Feature blocks
There are 7 blocks, in the order of `texts.md`. Each one is a `<section>` with an h2 and a paragraph, plus a visual.

| # | Heading                                         | Visual                                   | Notes |
|---|-------------------------------------------------|------------------------------------------|-------|
| 1 | Generate a groove. Then make it yours.          | `Generate a groove.png` (563×563)        | Sequencer ring. Show at no more than 280px wide. |
| 2 | Blend and shape.                                | `img/blend-and-shape.png` (660×450, cut out of `screen 1.png` with a transparent background) + **animated SVG overlay** (see 6.3) | XY pad with blend modes, Tone and Pitch knobs. |
| 3 | Capture a moment. Morph to the next.            | **SVG/CSS rebuild** (see 6.1)            | Morph knob plus S1–S4. |
| 4 | Change the model. Change the character.         | **SVG/CSS rebuild** (see 6.2)            | Large Model knob. |
| 5 | Play it like an instrument.                     | `Play it like an instrument.png` (344×798) | Tall image. On mobile, show it 180×260px, cropped from the top with `object-fit: cover; object-position: top`. |
| 6 | Add grit. Let it ring.                          | None for now (asset to come)             | Text only. |
| 7 | Play it on its own. Plug it into your setup.    | None for now (asset to come)             | Text only. |

Layout:
- Each block starts with a 1px muted rule across the full content width.
- base: number, heading, text, then the visual (centered, no panel).
- `lg`: the same columns for every block (no alternating): number in columns 1–2, heading and text in 3–7, visual in 8–12 (centered in its columns), all top-aligned.
- Visuals sit directly on the navy background. Image max width 320px (sequencer ring 280px).
- Orange index number ("01" to "07") above/left of each heading.
- Vertical rhythm: 16px from rule to content; 32px after each block on mobile, 48px on desktop.

### 5.4 Signup (`#signup`)
- Starts with a strong ivory rule. Uses the feature grid: "→" in the number column, heading and subline in columns 3–7, form in 8–12.
- Heading: "Stay in the loop". Subline (muted): "Occasional news about pritoki and future bleeptools instruments. No spam."
- Form:
  - Visible label "EMAIL" (meta style), `<input type="email" required autocomplete="email">` styled as an underline only (2px ivory, orange on focus).
  - Button: **Notify me** (primary).
  - Consent note under the form (small, muted): "By subscribing you agree to our [privacy policy]." (links to `../legal/privacy-en.html`)
- Behavior: the form posts to a CleverReach signup form (`https://flow.cleverreach.com/fl/88aec855-248c-4b65-8b26-6b7c831bde7d/confirm`, field `email`). CleverReach handles double opt-in: it sends the confirmation email and logs consent. No CleverReach script is loaded; nothing goes to CleverReach until someone submits.
  - The form submits normally (no `fetch`): CleverReach ignored background requests sent with `fetch`, so the browser posts the form itself and CleverReach's confirmation page opens in a new tab (`target="_blank"`); the pritoki page stays open.
  - JS only adds the inline message in the `aria-live="polite"` region ("Almost there! Check your inbox and confirm your email.") and clears the field after the request has gone out. Without JS, everything works the same minus the message.
  - Spam: a hidden honeypot field `email_confirm` (CleverReach's own name for it). If it is filled in, JS pretends the signup worked and sends nothing.
- Below, after a hairline rule: "Want to try it now? **Join the beta →**" (text link).

### 5.6 Video overlay
- Video: https://www.youtube.com/watch?v=d3cqOHQAK_I (bleeptools channel).
- Opened from the hero button and from a **Video** button under the text of feature blocks 1–5, each starting at its own time:

  | Block | Start |
  |-------|-------|
  | Hero: Watch a video tour | 0:00 |
  | 1 Generate a groove | 0:44 |
  | 2 Blend and shape | 7:10 |
  | 3 Capture a moment | 9:34 |
  | 4 Change the model | 11:47 |
  | 5 Play it like an instrument | 14:46 |

- Buttons are plain links to YouTube, so they still work without JS. With JS they open a native `<dialog>` (focus trap, Esc to close). Close button, Esc or a backdrop click closes it, removes the player and returns focus to the button.
- Privacy: nothing loads from YouTube until the visitor clicks **Play video** in the overlay. Before that, the overlay shows a thumbnail hosted on this site (`img/video-thumbnail`, never YouTube's own image URL, which would contact Google) with the button in its bottom-right corner, clear of the thumbnail's words, and a short note under it linking to the privacy policy. The whole thumbnail is clickable. That choice is kept in memory for the page view only, so later buttons play straight away; nothing is stored. The embed uses `youtube-nocookie.com`. See section 6 of the privacy policy.

### 5.5 Footer
- Hairline rule on top. On the 12-column grid: "bleeptools" (1–2), social links (3–4), legal links (5–6), fine print (8–12). Stacks on mobile.
- Social links as text links, ivory, turning orange on hover: Instagram (https://www.instagram.com/bleeptools/). YouTube and Discord are commented out in the markup until those channels exist.
- Links: Impressum · Privacy policy · App privacy (`../legal/imprint-en.html`, `../legal/privacy-en.html`, `privacy/`).
- Fine print (muted): "© 2026 bleeptools. iPhone, iPad, Mac, GarageBand and Logic are trademarks of Apple Inc."

## 6. Rebuilt visuals (SVG/CSS)

Both rebuilds must match the app's style: ivory knobs (`#F2EDE0`) with a short dark tick running in from the edge as the indicator, labels in Inter, on the navy page background. Snapshot slots have square corners.

### 6.1 Snapshots (block 3)
- Contents: a "Morph" label with its value ("1/2") in larger type underneath (no knob, as in the app), and four snapshot buttons S1–S4. The selected snapshot is orange and shows a copy icon (two pages) instead of its label, as in the app; the others are `#3A3F50` with ivory text.
- base: lay it out **horizontally** (Morph on the left, the four slots in a row). The source image is very tall and narrow, which wastes space on a phone.
- `lg`: vertical column, as in the app.
- Animation: the selection moves S1 → S2 → S3 → S4, 2.5s each, crossfading the orange and swapping label and icon. Turned off under `prefers-reduced-motion`.

### 6.2 Model knob (block 4)
- One large knob (110–140px) with the label "Model" and a "FUSED ↔ LAYERED" scale underneath.
- Optional animation: the knob slowly turns back and forth, with a faint label underneath showing the change ("tones bend into one" ↔ "layered voices"). Turned off under `prefers-reduced-motion`.
- Either inline SVG or CSS with a `rotate` transform on the indicator.

### 6.3 Blend pad cursor (block 2)
- The screenshot stays; an inline SVG with the same `viewBox` (660×450, the image's pixels) sits on top of it and scales with it.
- A disc in `--c-slate` (`#2A2F3F`, r 185 at 291.5/191.75; the pad's radius is 186) covers the dot and hairlines baked into the screenshot.
- On top: the hairlines (2px, `#525560`) and the orange dot (r 24), clipped to the pad, plus a small static ivory dot (r 2) at the pad's center, under the orange dot.
- Animation: the cursor drifts on X (7s) and Y (5s) separately, `ease-in-out alternate`, within ±105px of the center, so the dot never touches the edge. Turned off under `prefers-reduced-motion` (the cursor then rests on the center).

## 7. Images

- Rename to kebab-case in `img/` (no spaces): `hero-ipad`, `generate-a-groove`, `blend-and-shape`, `play-it-like-an-instrument`, `logo-bleeptools`.
- Export AVIF with a PNG fallback through `<picture>` (WebP skipped: no encoder available locally, and AVIF is smaller).
  - AVIFs come from macOS `sips`. Chrome shows its output as transparent when a dimension is odd, so keep both width and height even (e.g. the hero is exported at 800×570, 1400×998 and 2000×1426).
- Hero (681 KB source, 2615px): responsive `srcset` at 800, 1400 and 2000w. Target under 200 KB for the mobile size.
- Every `<img>` has `width`/`height` set to prevent layout shift. Use `loading="lazy"` for everything except the logo and hero (hero gets `fetchpriority="high"`).
- Alt text describes what the screenshot shows, e.g. "pritoki on iPad: three circular sequencer rings around an XY blend pad".

## 8. Accessibility

- Semantic landmarks: `header`, `main`, `section` (each labelled by its h2), `footer`.
- One h1 (pritoki), and an h2 for each block.
- Visible focus ring: 2px orange outline with an offset.
- All interactive targets at least 44×44px.
- Decorative SVG rebuilds: `aria-hidden="true"`, or `role="img"` with a short label.
- Respect `prefers-reduced-motion`.
- Checked with keyboard only and with VoiceOver on iOS Safari.

## 9. Meta / SEO

- `<title>`: "pritoki: rhythmic synthesizer for iPhone, iPad & Mac (AUv3) · bleeptools"
- Meta description based on the tagline and the intro.
- Open Graph and Twitter card tags. The OG image is a 1200×630 crop of the hero, generated once and stored in `img/og.png`.
- `lang="en"`, `theme-color` set to `#212431`, favicon (a pritoki app icon if one exists; otherwise the orange "B" circle from the logo).

## 10. Performance budget

- Total page weight on the first mobile view: under 500 KB.
- No render-blocking third-party resources.
- Lighthouse mobile score of 95 or higher for Performance, Accessibility, Best Practices and SEO.

## 11. Placeholders and open items

| Item                         | Current value  | Owner |
|------------------------------|----------------|-------|
| YouTube and Discord channels | hidden         | you   |
| Asset: Add grit              | text only      | you   |
| Asset: Play it on its own    | text only      | you   |
| App icon / favicon           | logo fallback  | you   |
