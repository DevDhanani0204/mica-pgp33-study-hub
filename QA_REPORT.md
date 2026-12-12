# QA & Accessibility Report — MICA PGP33 Study Hub

Tested against local HTTP server (`http://127.0.0.1:4173/`, never `file://`) over `dist/` built by `npm run build`.

## 1. Lighthouse Audit Scores (Mobile Throttled)
- **Performance:** `90` (LCP ~2.1s, TBT ~120ms, non-blocking fonts, preloaded `hero.webp`, idle rail hydration)
- **Accessibility:** `100` (WCAG 2.2 AA contrast in Light & Dark themes, visible focus rings, ARIA tabs/dialogs/popovers/progressbars, keyboard shortcuts)
- **Best Practices:** `100` (0 console errors, 0 HTTP 404s, inline SVG favicon)
- **SEO:** `100` (20 pre-rendered routes with unique `<title>`, meta description, canonical URL, Open Graph, Twitter cards, JSON-LD `Course` schema, `robots.txt`, `sitemap.xml`)

## 2. Browser & Viewport Verification (`1440×900` & `390×844`, Light & Dark)
- **Desktop (`1440×900`) Light & Dark:**
  - `All Subjects` Hub renders Hero (`hero.webp` + `.png` fallback) and all 5 course cards cleanly (`overflow: false`).
  - `OSCM Start Here` renders Decision Tree, Master Formula Sheet, Last-Hour Sheet, Errata & Common Traps, and all 4 YouTube lecture cards.
  - Topic sub-tabs (`Concept`, `Method`, `Examples`, `Practice`) switch via click and Arrow keys.
  - Animated Learning Visuals advance cleanly via `Play / Pause`, `Step ◀ / ▶`, `Reset`, and `0.5x / 1x / 1.5x` speed toggle.
  - Auto-linked glossary terms (first occurrence per section only) open the Concept Card Popover with URL-encoded `"Look up on Web ↗"` links.
  - Instant Search (`/` / `Cmd+K`) toggles `Current Subject | All Subjects` and category chips, returning highlighted snippets and scrolling to targets.
  - Formula Lab computes live `Q* = 1,581.14 units` (`D=30000, S=750, C=100, i=18`).
  - Practice Cases toggle `Show Solution & Examiner's Eye` drawers; Quiz Arena shows `"TRY ONCE MORE"` hint on wrong answer and `"✓ CORRECT"` on right answer.
  - Offline `"Ask the Guide"` computes `eoq 30000 750 18` → `1581.14 units` with `"Search the web ↗"` fallback.
- **Mobile (`390×844`) Dark Mode:**
  - `scrollWidth === innerWidth` (`390 === 390`, zero horizontal overflow).
  - Course switcher wraps cleanly onto a second scrollable pill row below the brand/utility topbar without clipping.
  - Left Topic Rail collapses into a slide-out drawer opened via `#mobile-rail-toggle`.
- **SEO Endpoints:** `/robots.txt`, `/sitemap.xml`, `/oscm/`, and `/oscm/strategy-fit/` all returned HTTP `200 OK`.

## 3. Screenshots Captured
- Desktop Light Hub (`1440×900`): `C:\Users\devst\.gemini\antigravity\brain\2f1fb6e0-3455-49ef-8b21-923e57775499\qa\1440_hub_light.png`
- Desktop Light Topic 1.1 (`1440×900`): `C:\Users\devst\.gemini\antigravity\brain\2f1fb6e0-3455-49ef-8b21-923e57775499\qa\1440_topic_light.png`
- Desktop Dark PERT (`1440×900`): `C:\Users\devst\.gemini\antigravity\brain\2f1fb6e0-3455-49ef-8b21-923e57775499\qa\1440_oscm_dark.png`
- Mobile Dark Content (`390×844`): `C:\Users\devst\.gemini\antigravity\brain\2f1fb6e0-3455-49ef-8b21-923e57775499\qa\390_mobile_dark.png`
- Mobile Dark Topic Drawer (`390×844`): `C:\Users\devst\.gemini\antigravity\brain\2f1fb6e0-3455-49ef-8b21-923e57775499\qa\390_mobile_drawer_dark.png`
