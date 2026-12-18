# React Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the 20-page static site as a prerendered React 19 multi-page app with no visible or behavioural change.

**Architecture:** Each page is a React component. A build script prerenders each one to `dist/<page>.html` using `renderToString`, and one client bundle hydrates it (`hydrateRoot`). Links stay full page loads. `css/` and `assets/` are served untouched. An automated differential harness compares every page against the original (`main`): the DOM after scripts run, full-page screenshots, and scripted interactions.

**Tech Stack:** React 19, Vite 8, @vitejs/plugin-react 6, Node 24. Harness only: Playwright (system Chrome), pixelmatch, pngjs, parse5, prettier. All harness code lives in the scratchpad.

**Spec:** `docs/superpowers/specs/2026-12-18-react-migration-design.md`

## Global Constraints

- `css/styles.css` unchanged except one appended rule: `.splash-seen .splash-screen{display:none}`.
- Page files emitted flat: `dist/index.html`, `dist/tours.html`, … (20 total: contact, east-coast, five-tour-package, honeymoon-1, honeymoon-2, honeymoon-packages, index, inquire, north-coast, other-packages, privacy-policy, terms-conditions, tour1–tour5, tours, transport, trip-details).
- CDN tags copied verbatim per page (Leaflet 1.9.4 with/without integrity exactly as each page had it, intl-tel-input 25.12.2, Font Awesome 6.4.0).
- Root wrapper: `<div id="root" data-page="<name>" style="display:contents">`.
- Client bundle output dir: `dist/js/`.
- Web3Forms key `25ce49e8-3285-431c-9b70-ccd280aa516e` and ORS key copied unchanged.
- The harness never lets a request reach `api.web3forms.com`. It is always stubbed.

## Review Focus

1. **Whitespace between inline elements** (header contact links, review stars, `DAY 01 | GALLE <span class="icon">`). JSX drops newline whitespace, so spacing could change. Pinned by the harness's rendered-whitespace DOM compare and the pixel diff (Task 2), on every page.
2. **`trip-details?day=XX` for all 14 days and for an unknown day.** Content is chosen after hydration. Pinned in Task 6 by DOM-comparing `?day=01…14` and `?day=99` (falls back to day 01).
3. **Repeat visit in the same tab: the splash must not show or flash.** Pinned in Task 4 by a two-navigation scenario that checks `.splash-screen` is absent and the computed `overflow` of `body` is not `hidden`.
4. **Inquiry form edge inputs:** past date, 0 travellers, honeymoon package then reset, invalid phone. Pinned in Task 5 by scenarios comparing status text and `validationMessage` between original and new.
5. **Phone/tablet widths (390, 820) with the mobile menu open.** Body scroll lock and the `nav-open` class. Pinned in Task 4 by a scenario at 390px.

---

### Task 1: Build pipeline + first page (privacy-policy)

**Files:**
- Create: `package.json`, `vite.config.js`, `src/document.jsx`, `src/main.jsx`, `scripts/prerender.mjs`, `src/pages/privacy-policy.jsx`, `.gitignore` (`node_modules/`)

**Interfaces:**
- Produces: `renderPage(name: string, entry: {scripts: string[]}) => string` in `src/document.jsx` returns the full HTML document. Each page module exports `Head(): JSX` (that page's original head children), `Scripts(): JSX` (body-end CDN scripts, may return null) and `default Page(): JSX`.
- Produces: `npm run dev` (SSR per request: `/x` and `/x.html` render page `x`; `/` renders `index`), `npm run build` (writes `dist/*.html` + `dist/js/*`).

- [ ] Step 1: `npm i react react-dom` and `npm i -D vite @vitejs/plugin-react`. Scripts: `dev: vite`, `build: node scripts/prerender.mjs`.
- [ ] Step 2: `src/document.jsx`: head through `renderToStaticMarkup(<Head/>)`, body through `renderToString(<Page/>)`, shape exactly as the spec's "Page HTML shape". Check whether React 19 reorders head tags. If it does, change `Head` to export an HTML string instead.
- [ ] Step 3: `src/main.jsx`: pages via `import.meta.glob('./pages/*.jsx', {eager: true})`, then `hydrateRoot(root, <Page/>)`.
- [ ] Step 4: `scripts/prerender.mjs`: `vite build` (client, manifest on, `assetsDir: 'js'`, input `src/main.jsx`), then `vite build --ssr src/document.jsx`, then import the SSR bundle and write `dist/<name>.html` for every file in `src/pages`, then delete the SSR output.
- [ ] Step 5: Convert `privacy-policy.html` by hand to `src/pages/privacy-policy.jsx`. `npm run build`. Expected: `dist/privacy-policy.html` exists and a browser shows it styled.

### Task 2: Differential harness (scratchpad)

**Files (scratchpad `verify/`):** `serve.mjs`, `compare.mjs`, `scenarios.mjs`, `orig/` (from `git archive main`)

**Interfaces:**
- Produces: `node compare.mjs [page...]` prints one line per page × viewport × splash-mode: `OK` or `DOM DIFF <path>` / `PIXELS <n>`. Exit code 0 only when everything is OK. `node scenarios.mjs` prints `OK`/`DIFF` per scenario.

- [ ] Step 1: `serve.mjs` serves a directory with the `.htaccess` rules (`/x` → `x.html`, `/` → `index.html`). Original on :4101, new on :4102. New = `dist/` overlaid on the repo's `assets/` and `css/`.
- [ ] Step 2: `compare.mjs`: Playwright with system Chrome; viewports 1440×900, 820×1180, 390×844. Install a clock with a fixed time; stub tiles (1×1 PNG), Open-Meteo (fixed JSON), ORS/OSRM (500, so both draw the dashed fallback), Web3Forms (fixed `{success:true}`). Wait for load, run the clock forward 4s, serialise the DOM: tags, attributes (`style` as `el.style.cssText`, boolean attributes normalised), text with collapsed whitespace, and whitespace-only text nodes kept only when `Range.getClientRects()` has width > 0. Drop comments, `#root`, our module script and `<link rel=modulepreload>`. Diff and report the first path. Full-page screenshot with `<video>` masked; pixelmatch at threshold 0.1, where any differing pixel counts as a diff.
- [ ] Step 3: Run on privacy-policy. Fix until `OK`.

### Task 3: Convert all pages to JSX

**Files:** Create `src/pages/<name>.jsx` × 20. Converter in scratchpad `convert.mjs`.

- [ ] Step 1: `convert.mjs` (parse5): body to JSX. Attribute map: class→className, for→htmlFor, tabindex→tabIndex, crossorigin→crossOrigin, http-equiv→httpEquiv, autocomplete→autoComplete, maxlength→maxLength, playsinline→playsInline, autoplay→autoPlay, SVG hyphenated→camelCase. `style` string becomes an object. `value`/`checked`/`selected` become `defaultValue`/`defaultChecked`. Comments become `{/* */}`. An element whose children include text or inline tags (a, span, strong, em, b, i, img, svg, button, input, select, label, small, br, video) is printed on one line with whitespace collapsed; otherwise children go on separate lines. Format with prettier.
- [ ] Step 2: Generate the 20 remaining pages, each with `Head`/`Scripts` from the original head and the CDN scripts at the end of the body.
- [ ] Step 3: `npm run build && node compare.mjs`. With script behaviour not yet ported, use a pre-JS mode (`--nojs`, JavaScript disabled in both) and expect all OK.

### Task 4: Shared layout + simple behaviours

**Files:** `src/components/{Splash,Header,Footer,WhatsAppButton}.jsx`, `src/main.jsx`, `css/styles.css` (+1 rule)

**Interfaces:**
- `Header({active: 'home'|'tours'|'transport'|'inquire'|'contact'|null, dropdownActive?: string, logoLinkStyle?: boolean, cta?: boolean, phone2?: {href, label}})`. Props cover only the variations found between pages.
- `Footer(props)`, with the variations found between pages as props.
- `WhatsAppButton({number = '94764734460'})`

- [ ] Step 1: Write the scenarios: menu toggle at 390px (classes on button, nav and body; body overflow), close on link click, `header-cta` click goes to `/inquire`, splash first visit (present and then gone after +1.9s, body overflow restored), splash repeat visit (never visible).
- [ ] Step 2: Run them. They fail on the new build.
- [ ] Step 3: Implement the components (state + effects ported from `script.js` lines 31–101 and 1011–1036). In `main.jsx`: cache clear (lines 1–29), hash scroll (995–1009), and the `html.splash-seen` guard. Replace the duplicated markup in all pages.
- [ ] Step 4: `compare.mjs` (with JS) on all pages, plus the scenarios: all OK.

### Task 5: Widgets + forms

**Files:** `src/data/{routes,reviews}.js`, `src/components/{RouteMap,ItineraryAccordion,FeatureSlider,DestSlideshow,HeroVideo,VideoClips,ReviewsCarousel,SelectableTourCard,ContactForm,InquiryForm}.jsx`

**Interfaces:**
- `RouteMap({id, className, center, zoom, stops})` with the same map setup as `initRouteMap`.
- `routes: Record<id, {center, zoom, stops}>`, values copied from `script.js` lines 307–522.
- `ItineraryAccordion({items: {title, icon?, content}[]})`

- [ ] Step 1: Scenarios: accordion click sequence (open 3, then click 3 again, then open 1; compare `style.maxHeight` and classes); feature slider at +3s/+6s, hover pause; dest slideshow at +3s; carousel at +2.5s/+4.5s/+20.5s plus resize (compare `transform`); video clip click plays and click-outside pauses; map marker count and popup HTML after clicking marker 1; selectable card click and Enter go to `/tour1`; `view-tour-btn` day 07 goes to `trip-details?day=07`; index `.cta-button` click resolves to the same URL as the original; contact submit empty/valid (status text and styles); inquiry: past date, 0 travellers, honeymoon disables children, invalid phone, valid submit.
- [ ] Step 2: Implement the components and replace the converted markup. Port the form logic from `script.js` 600–792 and 1060–1090, and the intl-tel-input init from `inquire.html`.
- [ ] Step 3: compare + scenarios: all OK.

### Task 6: Trip details

**Files:** `src/data/tripDetails.js`, `src/pages/trip-details.jsx`, `src/components/HeroSlider.jsx`

- [ ] Step 1: Add `trip-details?day=01…14` and `?day=99` to the compare list, plus a hero-indicator click scenario.
- [ ] Step 2: Implement with `day` state (initial `'01'`) set from `location.search` in an effect. Rendering follows `script.js` 1705–2141, including the generic `tripHighlights` being filled on every day.
- [ ] Step 3: compare + scenarios: all OK.

### Task 7: Deploy wiring + cleanup + full verification

**Files:** `.cpanel.yml`; delete the 20 root `*.html` and `js/script.js`; `dist/` committed.

- [ ] Step 1: `.cpanel.yml`: keep the assets/css/.htaccess/robots/sitemap lines and replace the html/js lines with `/bin/cp -a dist/. /home/mdxjvvvtl/goldenislandtours.com/`.
- [ ] Step 2: Link check: every `href`/`src`/`url()` in `dist/*.html` resolves to a file (or is external).
- [ ] Step 3: Full run of `compare.mjs` (all pages × 3 viewports × 2 splash modes, plus trip-details days) and `scenarios.mjs`: all OK. Record the output in the hand-off message.
