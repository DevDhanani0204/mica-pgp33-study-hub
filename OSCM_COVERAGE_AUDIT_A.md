# OSCM Coverage Audit — Part A (Worker 2)

**Scope (as narrowed by coordinator):** topics `strategy-fit`, `coordination-bullwhip`, `forecasting`, `sop-aggregate`, `eoq-carrying`, plus `startHere` and `sessionsOverview`.
**Sources checked:** Sessions 1–8 decks and workbooks; Studio 1 & 3; Seminar 1–3; Fisher (1997), Lee et al. (1997, "SidArticle2"), Malik et al. (McKinsey 2011); RMG Session 7 & 8 (Forecasting) and 9 & 10 (Aggregate Planning / S&OP); YouTube Session 2 and Extra Class transcripts.

All numbers below were recomputed in Python (`/home/claude/oscm_calc/verify.py`, `patch_a.py`), not copied from the slides.

## 1. Coverage matrix

Status key: **C** = covered and correct · **T** = thin · **M** = missing · **W** = wrong.

| Source item | Where in `oscm.json` | Before | After |
|---|---|---|---|
| Seminar 1 & 2: OE revenue lift vs cost cut (5% / 20% / 45% / 26% / 52.25%) | strategy-fit concept 1, example 2 | C | C |
| Studio 1: direct vs pooled (400 / −400 / 800) | strategy-fit example 1, case-studio1 | C | C |
| Fisher 2×2: functional vs innovative, physical vs market-mediation cost | strategy-fit concept 2, q-fisher-1, fc-1 | C | C |
| Decoupling point, push/pull, MTS → CTO → MTO → ETO, choke points | strategy-fit concept 3–4 | C | C |
| McKinsey: splintering (volume × volatility) | strategy-fit concept 3 (one sentence) | T | C — new concept section 5 with the 4-splinter table (8%/55%, 2%/10%, 65%/10%, 25%/25%) |
| McKinsey: results (COGS −15%, lead time 10 → 3 days), postponement, lean | — | M | C — concept 5 |
| McKinsey: network as a hedge (China vs Mexico, tariff ±20%, wage +20%, Nike/Vietnam) | — | M | C — concept 5, a-q-mckinsey-1, a-fc-1 |
| Seminar 3: double marginalisation (350 → 500) | coordination-bullwhip concept 1, example 1 | C | C |
| Lee et al.: 4 causes and remedies of bullwhip | coordination-bullwhip concept 2 table | C | C |
| Session 4: core competence / channel design | coordination-bullwhip concept 3 | C | C |
| RMG 7 & 8: demand components, qualitative methods, Delphi | forecasting concept 1 | C | C |
| RMG 7 & 8: MA / WMA / SES, MAD / MSE (n − 1) / MAPE table (MAD 2.6, MSE 9.75, MAPE 2.25%) | forecasting concept 2–3, example 1 | C | C |
| RMG 7 & 8: elements of a good forecast | — | M | C — concept 5 |
| RMG 7 & 8: 6-step forecasting process | — | M | C — concept 5, a-q-forecast-steps-1 |
| RMG 7 & 8: factors in choosing a technique | — | M | C — concept 5 |
| Session 4 Forecast Accuracy.xlsx (MAE 6.67, MSE 50, MAPE 25.56%, WAPE 20%) | WAPE defined in concept 4 only; workbook numbers absent | M | C — example 3, a-q-wape-1, a-fc-2, glossary "WAPE" |
| Session 7 Regression.xlsx (68,333 + 10,000t → 108,333; quarters 12,183 / 18,112 / 31,772 / 46,267) | forecasting example 2 | C | C |
| Forecasting practice question (topic had **no** practice case) | — | M | C — a-case-forecast-compare (accuracy vs bias, both MSE conventions) |
| Session 5 Aggplan.xlsx (Level $21,875 vs Chase $42,900; OT $987,953 vs subcontract $877,500) | sop-aggregate example 1 | C | C |
| Session 8 S&OP promo (9,625 → 28,500; Plan B 12,888) | sop-aggregate example 2 | C | C |
| RMG 9 & 10: pure vs mixed strategies, horizons | sop-aggregate concept 1 table | C | C |
| RMG 9 & 10: four-month example (Chase 8/10/12/9; Level inventory 200/200/0/100; Stable-8 unmet 700; Mixed 9 workers + OT 100/300) | — | M | C — example 3, a-q-aggplan-rmg-1, a-fc-3 |
| Practice A-Q3 (Chase ₹20,000; Level-11 20-unit August shortage; Level-12 ₹21,000) | case-q3 + errata | C | C |
| Session 2 Basic EOQ.xlsx (EOQ 979.8; 98,000 at Q = 1,000) | eoq-carrying example 1 | C | C |
| Extra Class transcript: Chhota's canteen (avg ₹3,500 = 35 cans), cost-of-policy table | eoq-carrying example 2 | C | C |
| Practice A-Q1 (EOQ 1,581.14; ₹14,230.25 each) | case-q1 | C | C |
| startHere errata | 10 entries, **one duplicated** | W | Fixed — duplicate removed, 3 entries added (12 total) |
| sessionsOverview (Sessions 9–16) | all 8 map links route correctly | C | C (no change) |

**Counts in my scope (27 items):** before: 17 covered, 1 thin, 8 missing, 1 wrong. After: all 27 covered.

## 2. Numbers verified

All existing worked examples and practice solutions in my five topics recompute exactly; none were wrong. Out-of-scope checks done earlier (A-Q2, A-Q4–A-Q8, Session 10/11/14/15 decks) also match, apart from the items handed off in section 5.

## 3. Changes made to `site/content/oscm.json`

Changes only add or correct content. Nothing was restructured, and no fields outside the existing schema were used.

- **forecasting:**
  - example 3 (Session 4 workbook, with table and hint);
  - concept section 5 (elements, 6 steps, choosing a technique);
  - practice case `a-case-forecast-compare`;
  - quizzes `a-q-wape-1` and `a-q-forecast-steps-1`.
- **sop-aggregate:** example 3 (RMG four-month, four-strategy table); quiz `a-q-aggplan-rmg-1`.
- **strategy-fit:** concept section 5 (McKinsey four-splinter table and hedge); quiz `a-q-mckinsey-1`.
- **Shared arrays (append-only, `a-` ids):**
  - flashcards `a-fc-1` to `a-fc-3`;
  - glossary "WAPE" and "Supply Chain Splintering".
- **startHere.errataTraps:**
  - Removed the duplicated "Session 14.2 ($12.625 …)" entry.
  - Added: Studio 3 slide 6 vs 7 (3,740 vs 3,744 km → exact ₹129,653 / ₹183,653; ranking unchanged).
  - Added: MSE divisor n vs n − 1 (Session 4 workbook vs RMG slides: 50 vs 75).
  - Added: Session 12–13 slide 13 rounded probabilities (exact 0.4332 / 0.0228 / 0.2417).

## 4. QA

- JSON is valid, and the original 2-space formatting is kept, so the diff contains only additions plus the removed duplicate.
- Build ran with `BASE_PATH=/mica-pgp33-study-hub node scripts/build.mjs`: 23 pre-rendered routes.
- Playwright run over 49 hash routes plus 4 pre-rendered paths, with **0 page errors**. Routes covered:
  - hub;
  - start-here, supplements, mock-exam, sessions-9-16, quiz, flashcards, glossary, cases;
  - all 10 topics × 4 subtabs.
- Spot-check screenshots: forecasting example 3 and sop-aggregate example 3. Both render with their tables, steps and insight.

## 5. Found but outside my scope (handed to the worker who owns these topics)

1. **project-cpm-pert, example 2:**
   - It shows `F(13→16, Slack 11d)`. Correct is LS 14, LF 16, **slack 9**.
   - It shows "C finishes min(11, 13)". This should be **min(11, 14)**.
   - The final sentence should read "Task F has 9 days slack".
2. **transport-network, example 3, step 1:** the text contains a leftover self-correction ("…₹129,792/yr wait: …"). Rewrite it cleanly. The errata entry for this is now in startHere.
3. **Duplicate concept sections** (the second copy of each should be removed):
   - safety-stock-pooling index 4;
   - transport-network index 3;
   - project-cpm-pert index 4;
   - services-reverse-esg index 4.
4. **Duplicate source:** "YouTube: Risk Pooling (hUfjDwI63vw)" appears twice in the safety-stock-pooling sources.
5. **Missing worked examples:**
   - Session 9 CPM network 1: 15 days, critical path A-C-D, B slack 5.
   - Session 9 CPM network 3: 19 days, critical path C-F-H, slack 2 on A, B, D, E and G.
   - RMG Project Delta PERT: TE 30.0 weeks on A-C-D-F-H; σ = √7.72 = 2.78; 95% due date ≈ 34.6 weeks. Note that the deck lists columns as Pessimistic / Most likely / Optimistic.
   - The 8 options for reducing the critical path; process vs project; AOA vs AON; merge/burst.
6. **Session 12–13 normal exercise** (mean 500 hours, σ 100) is absent. Session 14.2 EOQ primer is also absent: EOQ 400, 20 orders, 95% CSL, SS 42, ROP 196, total cost 529.
7. **Session 15.2:** add the full HE / ME / Std sea-vs-air table with safety stock. Results: HE → Air, ME → Air, Std → Sea.
8. **YouTube Session 2 transcript (about 88–101 min):**
   - Problem: the road-mode safety stock extension. Demand is 10/day with σ 2, lead time 6 days, CSL 95%.
   - Lead-time demand: μ = 60, σ = 2√6 = 4.90.
   - z = 1.65 gives x = 68.08, so SS ≈ 8 units, costing 8 × 100 × 0.25 = ₹200/yr.
   - Not in transport-network.
9. **Seminar 6 sequencing:** add the remaining rules for the same 6 jobs:
   - EDD: total lateness 6;
   - Minimum Slack: same order as EDD, total 6;
   - LPT: total 57.
   - Also add a static vs dynamic CR note for A-Q5.
10. **RMG 13 TOC example:** 100/60/90 → output 60; output 80 after elevating Assembly; Packaging becomes the constraint at Assembly 90. Also the order-fulfilment map (constraint: staging, 18 orders/hr) and process-map symbols.
11. **RMG 14–15 additions:**
    - service design table; McDonald's / ATM / Ritz-Carlton designs; 7 characteristics of a well-designed service system;
    - return reasons; centralised vs decentralised processing; reverse-logistics KPI table;
    - sustainability business-case questions.
