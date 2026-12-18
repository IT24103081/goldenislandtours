# Golden Island Tours: convert the site to React (design)

Date: 2026-12-18 · Branch: `react-migration`

## Intent

The site is 20 static HTML pages plus one 2,200-line `js/script.js`. Header, footer and splash are copied into every page. The owner wants the whole site built in React. The hard requirement: **nothing a visitor can see or do changes**. Same pages, same addresses, same look at every screen size, same behaviour (sliders, maps, forms, menus), same third-party services.

## Goals

- Every page is a React component. Header, footer, splash, WhatsApp button, route map, accordion, sliders and forms are each written once and reused.
- Map route stops, trip-day details, reviews and other repeated lists live in data files (`src/data/`).
- Every page is prerendered to a complete static HTML file, so search engines see the full content just as they do now.
- Deploys to the same cPanel host through `.cpanel.yml`.
- Verified against the current site by automated comparison: DOM, screenshots and scripted interactions.

## Non-goals

- No redesign, no content edits, no CSS refactor. `css/styles.css` stays byte-for-byte, except for one added rule (see Splash).
- No client-side routing (SPA). Links stay full page loads, exactly as today.
- No changes to the images, videos or other files under `assets/`.
- No fixes to existing quirks. For example, `.cta-button` links still also send visitors to `inquire.html`, and the honeymoon "children" lock still survives a form reset.

## Anti-goals (would be a failure even if it "works")

- Any visible difference at desktop, tablet or phone width.
- Content only appearing after JavaScript runs, which would hurt SEO.
- A broken URL: `/tours`, `/tours.html`, `/trip-details?day=07` and `/other-packages#five-tour-package-tab` must all behave as before.
- Real Web3Forms submissions during testing.

## Constraints

- Hosting is cPanel and copies plain files; no Node runs on the server. The build runs locally and its output (`dist/`) is committed.
- `.htaccess` maps `/x` to `x.html`, so the build must emit flat `x.html` files.
- Third-party libraries stay on the same CDNs and versions, with the same `integrity` attributes: Leaflet 1.9.4, intl-tel-input 25.12.2, Font Awesome 6.4.0, Google Fonts (through the CSS).
- The Web3Forms access key, the OpenRouteService key, and the OSRM and Open-Meteo endpoints stay unchanged.

## Approaches considered

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| A | **Vite + React 19, multi-page, build-time prerender** (`renderToString` per page, `hydrateRoot` on the client) | Full control of the output HTML, so each page can match the original exactly. Full page loads keep today's behaviour. About 60 lines of build glue. | **Chosen** |
| B | Next.js static export | Heavier framework that owns `<head>`, adds runtime scripts and wrappers, and pushes towards client routing. Harder to make byte-faithful. | Rejected |
| C | Vite single-page app with React Router | Content renders only in the browser, which hurts SEO and needs SPA fallback rewrites on cPanel. Page transitions would feel different. | Rejected |

## Architecture

```
package.json            react, react-dom; dev: vite, @vitejs/plugin-react
vite.config.js          react plugin + dev middleware that server-renders a page per request
scripts/prerender.mjs   build: client bundle + SSR bundle -> dist/<page>.html
src/
  main.jsx              client entry: cache-clear, splash guard, hash scroll, hydrate the page named in #root[data-page]
  document.jsx          renderPage(name, entryTags) -> full HTML string (shared by dev and build)
  pages/<name>.jsx      one per original page (index, tours, trip-details, ... tour1..tour5, five-tour-package)
                        each exports Head (that page's original <head> contents), Scripts (its CDN <script> tags) and default Page
  components/           Splash, Header, Footer, WhatsAppButton, RouteMap, ItineraryAccordion, FeatureSlider,
                        HeroSlider, DestSlideshow, HeroVideo, VideoClips, ReviewsCarousel, SelectableTourCard,
                        ContactForm, InquiryForm, ...
  data/                 routes.js (all 11 maps), tripDetails.js, reviews.js, ...
css/, assets/, .htaccess, robots.txt, sitemap.xml   unchanged, served and deployed as today
dist/                   build output, committed: 20 *.html + js/*.js
```

Page HTML shape:

```
<!DOCTYPE html><html lang="en"><head>{Head}</head>
<body><div id="root" data-page="tours" style="display:contents">{Page}</div>{Scripts}<script type="module" src="js/main-[hash].js"></script></body></html>
```

`display:contents` makes the wrapper generate no box, so the layout is identical. No CSS rule targets `body > …`.

- One client bundle holds React and all pages. It is cached once and reused on every page. Shortcut: if the bundle grows large, split it per page.
- Asset and CSS URLs stay relative strings (`assets/…`, `css/styles.css`). Vite does not rewrite them.

## Behaviour port (from `js/script.js`)

| Original | React |
|---|---|
| 24h CacheStorage clear | same function, called in `main.jsx` |
| Splash once per session (1.4s, 3s failsafe, body scroll lock) | `Splash` state + effect. `main.jsx` adds `html.splash-seen` before hydration on repeat visits. The one CSS rule added is `.splash-seen .splash-screen{display:none}`, so the hydration delay never shows a splash flash. |
| 11 route maps (Leaflet, ORS → OSRM → dashed fallback, weather popups) | `RouteMap` (ref + effect, same code) with stops and centres from `data/routes.js` |
| Web3Forms AJAX + status box, inquiry validation, date min, traveller count, honeymoon locks children | `ContactForm` / `InquiryForm`: uncontrolled inputs, the same DOM-API validation in `onSubmit`, status box rendered from state with identical inline styles |
| intl-tel-input setup (inline script in inquire.html) | effect inside `InquiryForm` (same options; phone sync runs before the submit handler) |
| Accordion (`active` + max-height = scrollHeight) | `ItineraryAccordion` (state + refs, same close-others rule) |
| Feature slider (3s, pause on hover) / trip hero slider (3s, indicators) / destination slideshow (3s) | `FeatureSlider` / `HeroSlider` / `DestSlideshow` state + interval |
| Reviews carousel (clone 3 at +500ms, 2s step, seamless jump, resize reset) | `ReviewsCarousel`: clones rendered from state at +500ms, transform logic on a ref (same code) |
| Hero video tune + `is-ready` | `HeroVideo` |
| Video clips play/pause, click-outside pauses | `VideoClips` |
| Mobile menu (`open`, `body.nav-open`, scroll lock, close on link) | `Header` state + effect |
| `.cta-button` / `.header-cta` → `inquire.html`; `.view-tour-btn` → trip details; selectable tour cards | `onClick` / `onKeyDown` handlers |
| Trip details (`?day=`) | `trip-details` page: state set from URL after hydration, rendered from `data/tripDetails.js` |
| Hash scroll on load | same listener in `main.jsx` |
| Footer social icon rewrite | rendered final markup directly (already identical in the HTML) |
| Newsletter form, `#`-link active nav / smooth scroll | dropped: no page has these elements, so they never run |

## Deploy

`.cpanel.yml` keeps copying `assets/`, `css/`, `.htaccess`, `robots.txt` and `sitemap.xml`. It replaces the per-page `cp *.html` lines and `js/` with `cp -a dist/. $DEPLOYPATH`. It now deploys all 20 pages, including `tour1`–`tour5` and `five-tour-package`, which are live today from an earlier upload. Workflow: `npm run build`, commit, push.

## Verification (the "guarantee")

Run with Playwright against the original (`main`) and the new build, served side by side with the same clean-URL rules. All 20 pages, plus `trip-details?day=01…14` and the `#five-tour-package-tab` hash, at 1440, 820 and 390 px wide, with and without the splash:

1. **DOM equality** after the scripts settle, with a fixed fake clock and the same stubbed network (map tiles, weather, routing, Web3Forms). Compared: element tree, attributes (styles by parsed value), text, and the whitespace that actually renders. Ignored: comments and our own root/script tags.
2. **Pixel equality** of full-page screenshots, with videos masked.
3. **Interaction parity**: menu, dropdown, accordion, sliders and carousel over time, map markers and popups, both forms (invalid and valid with a stubbed submit), honeymoon children lock, CTA, card and view-tour navigation, hash scroll, splash once per session.
4. **Link and asset check**: every `href`/`src` in `dist` resolves.

Any difference found is fixed in the React code and the run repeated until all four are clean.

## Left to the builder

Exact component boundaries per page. Converting HTML to JSX is done with a one-off converter that keeps rendering whitespace, then refactored by hand. The verification tooling stays in the scratchpad and is not committed.
