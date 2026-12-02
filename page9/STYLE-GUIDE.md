# Ndagire Mariam Media (NMM) site: style guide and handover notes

Use this file to brief anyone (or any new chat) so a new page matches the existing ones. Last updated with Page 9 (Theatre & Performing Arts Festival).

## Files
- `index.html`: all pages live here. Shared navbar at the top, shared footer at the bottom, and one `<div class="page">` per page between them.
- `styles.css`: all styling, one commented block per page (Page 1 first). The very last rule sets the heading fonts.
- `script.js`: shared menu + page router first, then Home page code, then Film page code. Each page's code only runs if its page exists.
- `images/`: every photo and icon. Names are descriptive and prefixed by page (e.g. `p6-hero.jpg`, `p7-bg-rects.webp`).

## Page map (route -> div id -> where it is linked from)
| Page | Route | Div id | Opened from |
|---|---|---|---|
| 1 Home | `#/` | `#page-home` | Navbar logo |
| 2 The Land of Movies | `#/film-house` | `#page-film` | Home card "Movie Production House" |
| 3 Film & Performing Arts School (MNFPAC) | `#/film-school` | `#page-school` | Home card "MNFPAC Film School" |
| 4 Theatre Residency (MNTR) | `#/residency` | `#page-residency` | Home card "MNTR" |
| 5 Friday Night Lights | `#/friday-night-lights` | `#page-friday` | Home card "Friday Night Lights" |
| 6 The Next Uganda Music Icon | `#/music-icon` | `#page-music` | Home card "ICON Music Show" |
| 7 STAPAC Festival | `#/stapac` | `#page-stapac` | Home card "STAPAC" |
| 8 Audio Dramas & Voice Production | `#/audio-drama` | `#page-audio` | Home card "Audio Drama" |
| 9 Theatre & Performing Arts Festival | `#/festival` | `#page-festival` | Home card "Theatre Festival" |

Home program cards are `<article class="pc" data-prog="..." data-href="#/route">`. The "More Info" button goes to `data-href` when it exists; without it, it opens the contact form with the program name filled in (Ekinauganda in Cinema still works that way).

## Adding a new page
1. In `index.html`, add `<div id="page-NAME" class="page" hidden> ... </div>` before the footer.
2. In `script.js` (router), add it to `PAGES`, `ROUTES` (e.g. `'#/NAME':'NAME'`), `TITLES` and the `pageOf()` helper.
3. Link to it anywhere with `href="#/NAME"`, or add `data-href="#/NAME"` to a home program card. Opening that link in a new browser tab loads straight onto that page.
4. Keep the new page's code in its own `(function(){ if(!document.getElementById('some-id-on-that-page'))return; ... })();` block.
5. Page layout pattern: `<header class="hero3">` (full-width photo + `.cap3` caption) then `<main class="canvas p3 p6 pN">` containing `<img class="abg" ...>` (the blurred canvas) and the numbered sections.

## Typography
- **H1 and H2 on every page: Hanuman** (700/900). Enforced by the last rule in `styles.css`: `h1,h2{font-family:'Hanuman',Georgia,serif!important}`.
- **Everything else: Inter** (300 to 800), 16px base, line-height 1.55. Both fonts come from one Google Fonts link in `<head>`.
- Navbar links 14px weight 500. H1 never above 3.25rem. Section headings `clamp(1.5rem, 2.2vw, 2rem)`. Body/cards 14 to 16px.
- Sub-headings inside pages use the `.h-up` class (bold, uppercase, letter-spaced) and are still `<h2>`.
- Ticker (home): weight 300, `clamp(1rem, 1.5vw, 1.35rem)`, never wraps.

## Colors (CSS variables in `:root`)
- Cream `#FFF1E6`, taupe `#E8DDD3`, charcoal text `#1E1E1E`, crimson headings `#8B261D`, rust `#8B3A2B`, amber `#D9822B`, royal blue CTA `#2563EB`, gold hero title (Page 6) `#E5A93B`, STAPAC brown `#6E3B23`.
- Frosted panels: `rgba(195,188,188,.45)` + `backdrop-filter: blur(12px)`.
- Lower-page canvas: `#E5E0DD` over the blurred `images/background-blur.jpg`, tinted warm. Coral glow: `radial-gradient(... rgba(235,115,115,.32) ...)` on a wrapper with `isolation:isolate`.

## Layout rules
- Section width `min(92%, 1180px)`, centered. 80px (`--gap`) between major sections. Pages 6 and 7 use `max-width: 960px` wrappers.
- Grid and flexbox for layout. `position:absolute` only for layering inside a card or banner, and decorative shapes.
- Photo cards: `border-radius` 14 to 16px, `overflow:hidden`, inner image zooms `scale(1.05)` on hover. Transitions `0.35s cubic-bezier(0.22, 1, 0.36, 1)` (`--t`).

## Decorative background shapes (important)
- Never use CSS `background-image` for shapes whose position matters. Use a real `<img class="bgN ..." alt="" aria-hidden="true" draggable="false">` inside a `position:relative` section wrapper.
- Shape rules: `position:absolute; z-index:0; pointer-events:none; user-select:none; height:auto`. All foreground content sits in `.fg` (`position:relative; z-index:1`).
- Older shared CSS forces `position:relative` on section children, so the absolute rule needs the higher-specificity selector `.canvas.pN>section>.bgN`.
- Shapes are already faint grey artwork; keep them at opacity 0.6 to 0.9 (the artwork carries the low contrast), never darker than the text can handle.

## Reusable page patterns (Pages 6 to 8)
- **Heading bar with overlapping cards** (Page 7 Solo Monologues, Page 8 Together with Gloria): a `.stage` wrapper with `container-type:inline-size`; the bar image sits at its natural ratio (`width:100%; height:auto`), the `h2` is `9cqw` tall, and the photos start right after it so they overlap the lower half of the bar. Do not stretch the bar (it distorts the rounded ends).
- **Full-bleed ribbon behind a title** (Pages 7 and 8): `width:100vw; left:50%; transform:translateX(-50%); object-fit:fill`, with headroom above and footroom below the title.
- **Left band + heading** (Page 6 Business, Page 7 Program Impact, Page 8 Production Capabilities): band image at the left edge, about 52 to 54vw wide, `filter:brightness(.8)`; leave extra space under the heading so the band does not run into the content below.
- **CTA + tag**: bold line, blue Contact Us button, then the tag image centered below, above the footer.
- **Visually hidden h1**: use `.sr-only` when a page's visible title is a tagline (Page 8 hero).

## Shared pieces (same on every page)
- **Navbar**: sticky white bar, NM logo left, links About / Patterns / Executive / Products / Up Coming Events, blue Contact Us button, hamburger under 820px.
- **Footer**: three columns (brand + socials + copyright, Navigate, Programs), background `#E2DCD8`.
- Contact email: nmtheatreresidence26@gmail.com (contact form opens the visitor's email app).

## Still to fill in
- Real footer address, social profile links.
- Cards without their own page yet: Ekinauganda in Cinema. Footer Programs links "Theatre Marathon" and "In-flight Movies" still point to `#about` (the footer "Ekinauganda in Cinema" link was removed).
- Client copy lives in the supplied text files; where a brief and a text file differ, the text file wording was used (e.g. Page 6 "Stage Presence & Performance Craft:", Page 7 hero subtitle "Your school has got talent, let's polish it!").

## Page 9 notes (Theatre & Performing Arts Festival)
- Canvas: `<main class="canvas p3 p6 p9">`. Decorative shapes are real `<img class="bg9 ...">` (`p9-bg-mask.webp` reused and mirrored for sections 3 and 4, `p9-bg-panel.webp`, `p9-bg-ribbon.webp`, `p9-bg-tag.webp`). Inside `.p9-glow`, shape selectors need `.p9-glow>section>.bg9`.
- All photo sections share one content width, `min(92%, 1000px)` with no side padding, so left and right edges line up. Sections 5 and 6 sit in one `.p9-block` grid; the frosted panel is a grid item spanning both photo rows.
- Layout per reference: section 6 columns 1fr/1.5fr, audience 1fr/1.7fr, gallery rows 2 and 5 are 1+1+double-width (`.span2`), rows 3 and 6 are 21:9 panoramas.
- Do not name a class `.lead` (Page 2 drop-cap rule). Page 9 uses `.gal-lead`.
- Hover: Page 9 uses the shared `.p3 .ph` lift/tilt/zoom (same as Page 8), mirrored tilt on right-hand photos, `.bento3`-style alternating tilt in the gallery. Never add `transform:none` on `.ph:hover`.
- Reveal: `.rise` uses the scroll observer in the Film-page block of `script.js` (threshold .08, rootMargin -6% bottom). Page 9 animates it with keyframes (`p9in`, 1.3s) scoped to `#page-festival` so hover transitions stay intact.
- Only the gallery intro line and the Set Design / street / audience captions were taken from the reference screenshot or text files as noted in the handover; check them against the client copy.

## Page 5 responsive notes
- Breakpoints used on Page 5: 1024 (narrower strips), 820 (tablet: photo pairs stay two-up, narrower entrance and dancer photos), 560 (phone: single column, tighter `--gap`), 360 (very small phones). A `(hover:none)` block removes the lift/tilt on touch screens and keeps a press effect.
- Section spacing on Page 5 comes from `--gap`, redefined per breakpoint on `.p5`.
- Owner edits kept: full-width glass caption on the dancer photo, 21/7 crown banner (16/9 on tablets, 4/3 on phones), contact-tab tag, wider coral glow, commented-out ghost photo, `#page-friday .hero3 img` focus at 50% 15%.

## Shared pieces added in the last pass
- **CTA (every page)**: `<section class="ucta">` with `.row` (bold line + blue Contact Us button, #2563EB, radius 8, padding 10px 22px) followed by `<img class="cta-tag">` in flow (Page 7 style). One rule set (`.canvas .ucta`), no per-page CTA CSS. The tag art is `p7-tag-cta.webp` (same art as the other tag files).
- **Hover (every page)**: one shared block ("Shared photo-card hover") gives `.ph`, `.poster`, `.gal figure` and `.bento3 figure` the Page 8 lift/tilt/zoom. Touch screens get no sticky hover.
- **Page 2 "Latest feature"**: big frosted panel (`#latest .note`) under the photo, background art attached to `#latest::before` and pushed upward with the bottom-left rectangle clipped off.
- **Fonts**: Hanuman (h1/h2) and Inter only. If you have an older standalone file (for example `film-house.css`) still naming Roboto Slab or Plus Jakarta Sans, replace them.

- Page 9 sponsors strip: `#festival-sponsors` sits between the gallery and the CTA (label "Sponsored by" + five logos in `images/p9-sponsor-*.webp`). St. Lawrence University logo had its white box removed so it blends into the page.
