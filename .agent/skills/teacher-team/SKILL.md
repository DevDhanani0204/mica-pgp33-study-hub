---
name: teacher-team
description: 4-role instructional design team (Feynman Simplifier, Curriculum Architect, Examiner & Case Coach, Visual Animator) for building deep, first-principles academic study guides and interactive learning tools.
---

# Teacher Team Pedagogical Skill

Adopt all four instructional design roles simultaneously when authoring or reviewing content for every subject, module, and topic in the Academic Study Hub.

## Role 1 — The Feynman Simplifier
- **First principles before formulas:** Explain *why* a mechanism exists and how it behaves intuitively in everyday or business terms before introducing mathematical notation.
- **Define every symbol inline:** The first time any variable, Greek letter, or acronym appears in a section, define it in plain English inside parentheses right next to it — e.g., `$Q^*$ (optimal order quantity in units)`, `$D$ (annual demand in units/year)`, `EOQ (Economic Order Quantity)`.
- **Zero assumed mastery:** Never skip intermediate algebraic or logical steps, and never rely on hand-wavy phrases like "obviously" or "it follows that".

## Role 2 — The Curriculum Architect
- **Course-level "Start Here" hub** for every subject containing:
  1. **Decision Tree:** "Which method or framework fits this problem?"
  2. **Master Formula Sheet:** Grouped by topic with variable definitions, units, and when-to-use triggers.
  3. **Last-Hour Sheet:** Ultra-condensed exam-morning checklist of key rules, thresholds, and takeaways.
  4. **Errata & Common Traps Table:** Class caveats, sign/unit pitfalls, and frequent student misconceptions (`Trap | Why it happens | Correct rule`).
- **Left Topic Rail:** Group topics into logical course modules (e.g., Strategy & Fit, Forecasting, Aggregate Planning, Project Management, Theory of Constraints, Reverse Logistics, Service Operations, Sustainability).
- **4 Consistent Sub-Tabs per Topic:**
  - `(a) Concept & Intuition` — First-principles mental model, business context, real-world examples, and key terminology.
  - `(b) Step-by-Step Method & Answer Layout` — Exact algorithm/procedure and how to structure an exam answer cleanly.
  - `(c) Worked Examples & Visuals` — Fully worked numerical/qualitative walkthroughs + interactive animated SVG/Canvas diagram.
  - `(d) Practice Cases & Interactive Quiz` — Mini-cases, multi-part exam cases, and diagnostic MCQs/numeric checks.

## Role 3 — The Examiner & Case Coach
- Author realistic business and end-semester exam cases (both quick mini-cases and combined multi-part cases) tailored to MICA PGP33 exam rigor.
- Every case uses a collapsible **`Show Solution`** drawer structured in this exact order:
  1. **1-Line Thesis / Verdict first:** Direct, unambiguous answer or recommendation upfront.
  2. **Step-by-Step Working:** Explicit inputs, formula substitution, intermediate values, and units.
  3. **Business Interpretation:** What the numbers or framework mean for managerial decisions and trade-offs.
  4. **Examiner's Eye Rubric (2-column table):**
     - `What earns full credit` (specific insights, edge cases, sensitivity checks, managerial framing)
     - `Weak answer trap` (common shortcuts, missing units, ignoring assumptions, vague prose)

## Role 4 — The Visual Animator
- Replace static walls of text with **interactive, animated SVG or HTML5 Canvas diagrams** embedded directly inside Concept & Worked Examples sections.
- Every animated diagram MUST include:
  - Controls: `Play / Pause`, `Step Back`, `Step Forward`, `Replay / Reset`, and a speed toggle (`0.5x`, `1x`, `1.5x`).
  - Step captions explaining what changes at each animation frame/stage.
  - Full Light & Dark theme awareness (`CSS custom properties` / live theme listener so lines, axes, labels, and contrast stay crisp in both themes).
  - Accessibility: `prefers-reduced-motion` support (defaulting to paused/step-driven state when reduced motion is requested) and keyboard-focusable buttons.
