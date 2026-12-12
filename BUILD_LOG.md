# BUILD LOG — MICA PGP33 Academic Study Hub

## Timeline & Fallbacks
- **2026-12-13 · Step 0 (Setup & Extraction):**
  - Created `.agent/skills/teacher-team/SKILL.md` encoding the 4-role pedagogical framework.
  - Extracted 11 root files + 26 archived files from the user's local `Term2` OSCM folder into `_sources/` (excluded from Git via `.gitignore` so raw copyrighted decks/articles are never pushed publicly).
  - Extracted captions/transcripts for all 4 unlisted OSCM YouTube sessions (`BuhbcrwR6qU`, `WjF4AhVtRso`, `To4C9AT3NzE`, `664em32M-ws`).
- **2026-12-13 · Phase 1 Reference Inspection:**
  - Inspected `https://antigravity.google` (`Design DNA Inspector` subagent) for primary design tokens.
  - Inspected `https://brilliant.org` and `https://distill.pub` (`Academic UX Reference Inspector` subagent) for academic learning UX, left-rail architecture, stateful quiz feedback, and marginalia/popover conventions.
- **2026-12-13 · Phase 4 Visual Assets (Fallback Note):**
  - Instead of automating a logged-in `gemini.google.com` browser session, used Antigravity's native Nano Banana `image-generator` pipeline directly to produce `hero` and `subject-*` icons, then generated `.webp` + `.png` pairs via Pillow.

## Copyright & Content Safeguard Review (Delta 2)
- All source readings (`Fisher 1997 HBR`, `Lee/Padmanabhan/Whang 1997 Sloan`, `Malik/Niemeyer/Ruwadi 2011 McKinsey`, RMG PDFs, and Siddharth Joshi Seminar/Studio decks) are synthesized in **original explanatory prose** with proper academic attribution and first-principles explanations.
- Classroom numerical cases and practice paper prompts are rewritten in original wording while preserving the analytical structure, formulas, and exam-relevant traps (`0.20` vs `20`, non-cumulative carrying cost, Ex-works in-transit stock, critical-path-only PERT variance, Level-plan August shortage check).
- **Flagged for user awareness before sharing publicly:**
  - The 4 YouTube lecture URLs in `oscm.json` (`BuhbcrwR6qU`, `WjF4AhVtRso`, `To4C9AT3NzE`, `664em32M-ws`) are **unlisted** class recordings provided by the user. Including their URLs/embeds on a public site makes those unlisted links discoverable; if you prefer keeping the video links private/class-only, remove or toggle off `youtubeSessions` in `site/content/oscm.json`.
  - Numerical scenarios derived from Studio/Seminar/RMG slides use standard textbook parameters (e.g., Fisher's Campbell Soup / Sport Obermeyer contrast, Lee et al.'s Bullwhip taxonomy) summarized cleanly rather than reproduced verbatim.
