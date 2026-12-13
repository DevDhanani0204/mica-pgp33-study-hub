# DELTA PLAN — MICA PGP33 Academic Study Hub

Project Slug & Base URL: `mica-pgp33-study-hub` → `https://mica-pgp33-study-hub.pages.dev`

## ✅ Already Done (Skip / Keep As-Is)
- **Pedagogical Skill:** `.agent/skills/teacher-team/SKILL.md` installed with all 4 instructional roles (Feynman Simplifier, Curriculum Architect, Examiner & Case Coach, Visual Animator).
- **Source Extraction (Local + YouTube):** All local Term 2 OSCM files (PDF, DOCX, PPTX, XLSX, ZIP) and all 5 unlisted YouTube playlist lecture transcripts (`BuhbcrwR6qU`, `WjF4AhVtRso`, `To4C9AT3NzE`, `664em32M-ws`, `hUfjDwI63vw`) extracted locally into `_sources/` (gitignored).
- **Priority Exam Topic Coverage + Strict Supplement Separation:** All 10 priority exam topics (`PERT`, `CPM`, `Scheduling`, `Transportation`, `Theory of Constraints`, `Centralization of inventory`, `Transit inventory`, `Logistics`, `Project mgmt`, `Service ops`) verified strictly from user materials, with 5 absent quant topics placed on a separate `#oscm/supplements` page linked from main topics, plus an interactive 50-mark Mock Paper & Z-Table (`#oscm/mock-exam`).
- **Visual Assets (Nano Banana):** `hero` and all 5 `subject-*` icons (`oscm`, `hbcv`, `semiotics`, `cbmd`, `scsd`) generated and saved into `site/assets/` in both `.png` and `.webp` formats.
- **Core OSCM Dataset:** `site/content/oscm.json` and `site/content/courses.json` generated with 10 OSCM topics across 4 modules, 20 master formulas, 11-item decision tree, Last-Hour sheet, 8 Errata/Traps, 43 glossary terms, 22 flashcards, 16 practice cases with Examiner's Eye rubrics, and 24 quiz items.
- **Design Reference Extraction:** Live browser inspections completed for `https://antigravity.google`, `https://brilliant.org`, and `https://distill.pub`.

## 🔧 Exists But Needs Improvement
- **Content Copyright & Originality Hardening (`site/content/*.json`):**
  - Audit and ensure all case prompts, worked examples, and prose in `site/content/oscm.json` are written in original paraphrased wording (no verbatim reproduction of slides, HBR/Sloan/McKinsey excerpts, or practice sheets).
  - Enrich `hbcv.json`, `semiotics.json`, `cbmd.json`, and `scsd.json` so every subject in the hub contains a complete `startHere` tab (decision tree, Master Formula/Framework Sheet, Last-Hour Sheet, Errata/Traps) and a structured orientation topic with all 4 sub-tabs and an Examiner's Eye rubric case (clearly labeled as Syllabus Preview awaiting user course files).
- **Design Tokens Consolidation:** Move collected design tokens from Antigravity + Brilliant + Distill into formal `design/tokens.css` and `design/DESIGN.md` before wiring app CSS.
- **Git Hygiene:** Ensure `.gitignore` covers `node_modules/`, `_sources/`, `dist/`, OS files, and secrets (completed in checkpoint).

## ➕ Missing (Build in Order: Delta 1 → Delta 6)
- **Delta 1 (`design/tokens.css`, `design/DESIGN.md`):** Unified Light/Dark token system merging Antigravity aesthetic (primary) with Brilliant.org (left rail, segmented progress, stateful quiz drawers, color-token binding) and Distill.pub (70ch measure, breakout playgrounds, marginalia, clean popovers).
- **Delta 2 (`content/SCHEMA.md` + content audit):** Document JSON schema in `site/content/SCHEMA.md` (and root pointer), paraphrase any verbatim phrasing in `oscm.json`, upgrade upcoming subject JSONs, and log review notes in `BUILD_LOG.md`.
- **Delta 3 (Web App & Hardening — `site/index.html`, `site/styles.css`, `site/app.js`, `site/diagrams.js`, `site/calculators.js`):**
  - Multi-subject pill switcher + sticky Left Topic Rail (desktop) / slide-out drawer (mobile) + `localStorage` mastery checkmarks + segmented progress strip.
  - Hash-based deep links (`#<subject>/<topic>/<subtab>`) synced with URL paths.
  - Prebuilt fuzzy client-side search index (`Cmd/Ctrl + K` or `/`) with `[Current Subject | All Subjects]` scope toggle, category filters, highlighted snippets, smooth scroll, and target flash ring.
  - Glossary auto-linking on **first occurrence per section only**, accessible floating Concept Card Popover with URL-encoded web lookup (`https://www.google.com/search?q=...`).
  - Interactive animated SVG/Canvas diagrams for every topic with `Play / Pause`, `Step ◀ / ▶`, `Reset`, `0.5x / 1x / 1.5x` speed toggle, and `prefers-reduced-motion` static stepped fallback.
  - 8 live Formula Lab calculators, 22 interactive flashcards, 16 `Show Solution` case drawers with Examiner's Eye rubrics, 24-question Quiz engine with Brilliant-style stateful drawers, and offline rule-based "Ask the Guide" drawer with natural-language calculators + `"Search the web ↗"` fallback.
  - `<picture>` tags serving `.webp` with `.png` fallback and meaningful `alt` text; full WCAG 2.2 AA compliance (contrast, `:focus-visible`, keyboard arrow navigation, ARIA attributes).
- **Delta 4 (SEO Pre-Render Pipeline — `package.json`, `scripts/build.mjs`):**
  - Pure Node ESM build script generating `dist/` with static pre-rendered HTML per subject and per topic, unique `<title>`, `<meta name="description">`, canonical URLs (`https://mica-pgp33-study-hub.pages.dev/...`), Open Graph + Twitter tags, JSON-LD `Course` schema, `search-index.json`, `robots.txt`, and `sitemap.xml`.
- **Delta 5 (QA — `QA_REPORT.md`):**
  - Serve `dist/` over local HTTP, test desktop (`1440px`) and mobile (`390px`) in Light & Dark modes, verify zero console errors/404s, verify all interactive features, run Lighthouse (≥90 across all 4 categories), and attach screenshots to `QA_REPORT.md`.
- **Delta 6 (GitHub → Cloudflare Pages Deploy):**
  - Create public GitHub repo `mica-pgp33-study-hub`, push `main`, connect in Cloudflare Dashboard (Pages → Connect to Git, `npm run build`, output `dist`), reconcile live `*.pages.dev` URL if needed, and smoke-test live site.
