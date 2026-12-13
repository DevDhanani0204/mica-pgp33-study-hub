# Design System — MICA PGP33 Academic Study Hub

This design system consolidates three live browser-inspected references into a single coherent token specification (`design/tokens.css`), using **Google Antigravity** as the primary aesthetic anchor while adopting proven pedagogical ergonomics from **Brilliant.org** and **Distill.pub**. No third-party logos, wordmarks, or proprietary assets are copied.

---

## 1. Source Attribution Matrix

| Design Layer | Primary Source | Adopted Traits |
|---|---|---|
| **Visual Language & Surfaces** | `https://antigravity.google` | `#ffffff` / `#f8f9fc` light palette & `#121317` / `#181a20` dark palette, architectural dot-grid canvas, frosted glassmorphic sticky top bar (`backdrop-filter: blur`), `9999px` pill tabs/buttons, `1px` hairline borders (`rgba(33,34,38,0.12)`), and subtle ambient radial corner glows (`--glow-primary`, `--glow-alt`). |
| **Typography & Technical Clarity** | `https://antigravity.google` + Spec | `Plus Jakarta Sans` & `Inter` geometric sans for headings and UI, paired with `JetBrains Mono` (`tabular-nums`) for formulas, Z-scores, badges, and live calculator readouts. |
| **Learning Workspace & Feedback** | `https://brilliant.org` | Persistent `~296px` Left Topic Rail with module accordions & completion indicators, top segmented progress tile strip, segmented pill toggles, color-coded variable-to-diagram mapping, and **stateful quiz feedback drawers** (neutral prompt → blush rose `Try again` nudge → mint-emerald `Correct`, plus amber retry indicator). |
| **Academic Readability & Popovers** | `https://distill.pub` | Comfortable `~68ch` prose measure for theory explanations paired with `1080px` breakout zones for interactive diagrams & Formula Lab, calm ink hierarchy so color carries informational meaning, and crisp floating **Concept Card Popovers** with `1px` border + subtle shadow. |

---

## 2. Conflict Resolution Decisions

1. **Serif Headlines (Brilliant) vs Geometric Sans (Antigravity):**
   - *Resolution:* Kept **Antigravity's geometric sans (`Plus Jakarta Sans` / `Inter`)** across headings and UI so mathematical notation, tables, and multi-subject badges stay unified and razor-sharp, while borrowing Brilliant's crisp uppercase micro-labels (`11px`, `0.06em` tracking) and clean section spacing.
2. **Warm Cream Cards (Brilliant) vs Cool Neutral Surfaces (Antigravity):**
   - *Resolution:* Used Antigravity's cool architectural neutrals (`#ffffff` canvas, `#f8f9fc` container, `#eff2f7` chip surface) as the base, and reserved Brilliant's warm/cool semantic tints strictly for **interactive feedback states** (`--feedback-neutral-bg`, `--feedback-success-bg`, `--feedback-error-bg`, `--feedback-retry-bg`).
3. **Zero Left Rail (Distill) vs Persistent Topic Rail (Brilliant):**
   - *Resolution:* Adopted Brilliant's **Left Topic Rail** on desktop (`≥ 960px`) for fast course navigation across 10+ modules, collapsing cleanly into a keyboard-accessible slide-over drawer on mobile (`390px`), while honoring Distill's `68ch` reading measure inside prose columns and `1080px` breakout frames for interactive diagrams.
4. **Light-Only Landing (Antigravity) vs Full Dual Theme:**
   - *Resolution:* Extended Antigravity's docs dark tokens (`#121317` canvas, `#8ab4f8` blue accent) across the entire app via `:root[data-theme="dark"]` with `prefers-color-scheme` auto-detection and `localStorage` persistence, ensuring WCAG 2.2 AA contrast (`≥ 4.5:1`) on text, formulas, SVG diagrams, and popovers in both themes.
