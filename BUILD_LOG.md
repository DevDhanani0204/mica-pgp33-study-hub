# BUILD LOG — MICA PGP33 Academic Study Hub

## Timeline & Fallbacks
- **2026-12-13 · Step 0 (Setup & Extraction):**
  - Created `.agent/skills/teacher-team/SKILL.md` encoding the 4-role pedagogical framework.
  - Extracted 11 root files + 26 archived files from the user's local `Term2` OSCM folder into `_sources/` (excluded from Git via `.gitignore` so raw copyrighted decks/articles are never pushed publicly).
  - Extracted captions/transcripts for all 5 unlisted OSCM YouTube sessions (`BuhbcrwR6qU`, `WjF4AhVtRso`, `To4C9AT3NzE`, `664em32M-ws`, plus the newly added `hUfjDwI63vw` Risk Pooling & End-Term Exam Blueprint).
- **2026-12-13 · Phase 1 Reference Inspection:**
  - Inspected `https://antigravity.google` (`Design DNA Inspector` subagent) for primary design tokens.
  - Inspected `https://brilliant.org` and `https://distill.pub` (`Academic UX Reference Inspector` subagent) for academic learning UX, left-rail architecture, stateful quiz feedback, and marginalia/popover conventions.
- **2026-12-13 · Phase 4 Visual Assets (Fallback Note):**
  - Instead of automating a logged-in `gemini.google.com` browser session, used Antigravity's native Nano Banana `image-generator` pipeline directly to produce `hero` and `subject-*` icons, then generated `.webp` + `.png` pairs via Pillow.
- **2026-12-13 · Delta 6 Deployment Fallback (Cloudflare Login Unavailable → Live Public GitHub Pages):**
  - `wrangler whoami` returned unauthenticated, the `cloudflare` plugin reported sign-in required, and `https://dash.cloudflare.com` redirected to `/login` in the isolated browser pane.
  - Because `gh` CLI (`DevDhanani0204`) was already authenticated and the user requested an immediate publicly shareable website without manual browser steps, added `BASE_PATH`-aware pre-rendering (`scripts/build.mjs` + `site/app.js`) and deployed the static website publicly via **GitHub Pages** (`https://devdhanani0204.github.io/mica-pgp33-study-hub/`), while keeping `npm run build` (`dist/`) ready for Cloudflare Pages (`https://mica-pgp33-study-hub.pages.dev`) once Cloudflare sign-in is completed.

- **2026-12-13 · Content Rectification, 5th Lecture & Supplement Separation:**
  - Incorporated the 5th unlisted YouTube lecture (`hUfjDwI63vw` — Risk Pooling): 6-step extraction/pooling hierarchy, Boeing Nagpur vs Auto OEM spare-parts case, exact tie-breaker Risk Mitigation rule ("always prefer decentralized when total expected costs match"), and official MICA end-term blueprint (2 hours, 50 marks, 6 questions, Q1 compulsory on Seminar Sessions, choose 4 from Q2–Q6, no MCQs, calculator allowed, Z-table supplied).
  - Enriched main topics from local materials: added `RMG Session 15` (Slides 18–21) Waiting Lines taxonomy to Topic 4.3, `Session 11.xlsx` day-by-day 20-day transit profile to Topic 3.3, and `RMG Session 11 & 12` team dynamics / NGT / groupthink / WBS depth to Topic 4.1.
  - **Rectified errors:**
    - Fixed `case-q5` (Practice Q5 sequencing) thesis & working math (`CR = 5 days` total lateness [Job E = 4, Job F = 1] vs `SPT = 7 days` [Job D = 4, Job B = 3], replacing an erroneous `"0 days total lateness"` thesis and removing scratchpad `"Wait:"` strings in `case-q2` and `case-q5`).
    - Replaced raw LaTeX `\frac`, `\sqrt`, `_{\max}` wrappers across `oscm.json` with crisp Unicode/inline code (`√(...)`, `(A)/(B)`, `I_max`) so `$200`/`$100` currency values never collide with math delimiters.
    - Fixed `app.js` `handleGuideQuery` 3-arg `eoq` parser bug where `H <= 1` was erroneously multiplied by 100 (`eoq 1000 50 0.5` now treats `H = 0.5` literally).
  - **Strict Source Boundary:** Isolated 5 absent quantitative/diagram sub-topics (`M/M/1 & Little's Law`, `CPM Crash Cost Slope`, `Johnson's 2-Machine Rule & Flow Metrics`, `Single-Period Newsvendor & Fill Rate`, and `Tuckman 5-Stage Slide 46`) onto a dedicated `#oscm/supplements` (`/oscm/supplements/`) page linked cleanly from the main topics without mixing external material into class notes.
  - Added interactive **Mock Paper (50 Marks / 2h Timer) & Exam Z-Table Lookup** view (`#oscm/mock-exam` / `/oscm/mock-exam/`).

## Copyright & Content Safeguard Review (Delta 2)
- All source readings (`Fisher 1997 HBR`, `Lee/Padmanabhan/Whang 1997 Sloan`, `Malik/Niemeyer/Ruwadi 2011 McKinsey`, RMG PDFs, and Siddharth Joshi Seminar/Studio decks) are synthesized in **original explanatory prose** with proper academic attribution and first-principles explanations.
- Classroom numerical cases and practice paper prompts are rewritten in original wording while preserving the analytical structure, formulas, and exam-relevant traps (`0.20` vs `20`, non-cumulative carrying cost, Ex-works in-transit stock, critical-path-only PERT variance, Level-plan August shortage check).
- **Flagged for user awareness before sharing publicly:**
  - The 5 YouTube lecture URLs in `oscm.json` (`BuhbcrwR6qU`, `WjF4AhVtRso`, `To4C9AT3NzE`, `664em32M-ws`, `hUfjDwI63vw`) are **unlisted** class recordings provided by the user. Including their URLs/embeds on a public site makes those unlisted links discoverable; if you prefer keeping the video links private/class-only, remove or toggle off `youtubeSessions` in `site/content/oscm.json`.
  - Numerical scenarios derived from Studio/Seminar/RMG slides use standard textbook parameters (e.g., Fisher's Campbell Soup / Sport Obermeyer contrast, Lee et al.'s Bullwhip taxonomy) summarized cleanly rather than reproduced verbatim.

## Cloudflare Workers hosting (parallel to GitHub Pages)
- `wrangler.jsonc` + `worker/index.js`: the site also deploys to `https://mica-pgp33-study-hub.devdhanani0204.workers.dev` with `npx wrangler deploy` (runs `npm run build`, uploads `dist/`). New versions are live as soon as the deploy finishes; Workers assets revalidate HTML/JS by ETag instead of GitHub's fixed 10-minute cache.
- Only `/*/audio/*` runs through the Worker, which answers `Range` requests with 206 so audio seeking works in Safari/iOS. Everything else is served directly from the edge (free, no request cap).
- GitHub Pages is untouched; build it as before with `BASE_PATH=/mica-pgp33-study-hub`.
