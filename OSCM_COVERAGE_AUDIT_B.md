# OSCM coverage audit B (modules 3–4, supplements, mock exam, Z-table)

Scope: safety-stock-pooling, transport-network, project-cpm-pert, toc-sequencing, services-reverse-esg, supplements, mockExam, zTable.
Every numerical in these topics was recomputed in Python (CPM/PERT passes, normal tables, EOQ, pooling, transport totals, sequencing rules).

## Coverage matrix
| Source item | Where in oscm.json | Status → action |
|---|---|---|
| S12-13/14.1 Normal curve, Chebyshev 75%/89%, CV (A 12.5% vs B 9.4%) | safety-stock-pooling §1 | covered |
| S12-13/14.1 Training programme 500 h, σ 100 (4 probabilities) | — | **missing → added WE5** (0.50, 0.4332, 0.0228, 0.2417) |
| S12-13/14.1 Dishwasher detergent 99% CSL (SS 51, ROP 301) | WE4 | covered, verified |
| S6 Mobile phones (cycle 900, SS 300) | WE3 | covered, verified |
| S14.1 Car dealership pooling (37 → 19) | WE1 | **wrong arithmetic → fixed** (4 × 9.05 = 36.2 ≈ 37; 18.1 ≈ 19) |
| S14.1 T-shirts (3,960 / 1,320 / 2,640 / 1,980 / 660) | WE1 | covered, verified |
| S14.2 EOQ primer 154/wk (EOQ 400, CSL 95%, SS 42, ROP 196, $529) | — | **missing → added WE6 + §5 CSL from acceptable stockouts** |
| S14.2 Online retailer 4 vs 1 ($546,000 break-even) | WE2 | covered, verified |
| Practice Q4 (4 regional vs 1 central, −₹46,868) | case-q4 | covered, verified |
| Risk-pooling lecture 6-input framework / tie-breaker | §4 | covered (exact duplicate section removed) |
| S10 / S15.2 Sea vs Air incl. safety stock flip for ME | transport WE1 | covered, verified against slide tables |
| S11 Rail vs Road ($1,088,000 vs $1,447,500) | transport WE2 | covered, verified |
| S11.xlsx day-by-day profile (avg 200 rail / 180 road) | transport §3 | covered (exact duplicate section removed) |
| Studio 3 Direct (₹1,83,792) | transport WE3 | **scratchpad text ("wait: …") → rewritten** |
| Studio 3 Milk Run (1,558 km, ₹1,80,032) | — | **missing → added to WE3** |
| Studio 3 Cross-dock (₹1,64,784) | WE3 | covered, verified |
| Studio 3 slide 18 unit cost ₹75 (Direct ₹1,50,042 wins) | — | **missing → added sensitivity + table** |
| Practice Q7 Rail vs Road with EOQ (Q* 268.33; $1,257,281 vs $1,544,334) | case-q7 | covered, verified |
| S9 CPM warm-up (A5 B3 C8 D2 → 15 d, B slack 5) | — | **missing → added WE3** |
| S9 CPM 8-activity (19 d, A-B-D-G-H) | project WE2 | **wrong: F slack 11 → corrected to 9 (LS 14)** |
| S15.1 PERT flagship (47 d, σ 3.50, 80.5%, 71.6%, 51.48 d) | project WE1 | covered, verified |
| Practice Q2 CPM (20 d) | case-q2 | covered, verified |
| Practice Q6 PERT (34 d, σ 2.603, 38.28 d, 1.06%) | case-q6 | covered, verified |
| RMG 11-12 life cycle, WBS, crashing/fast-tracking, types, teams, conflict, virtual teams | project §1, §4 | covered (exact duplicate §4 removed) |
| RMG 11-12 project vs process table, Charter, Statement of Work, "project or not?" | — | **thin → added §5** |
| S16 shirt line capacity, bottleneck, cycle time, takt 13.96, balancing 185/192 | toc §1, WE2 | covered, verified |
| S16 bottleneck types (demand/supply/financial/regulatory), utilisation table, VSM, pull | — | **missing → added §4** |
| RMG 13 TOC definitions, five focusing steps, DBR | toc §2 | covered |
| RMG 13 three-stage line (100/60/90) | — | **missing → added WE3** |
| Seminar 6 SPT (11) and CR (9) | toc WE1 | covered, verified |
| Seminar 6 EDD (6), LPT (57), Min Slack (6) results | rules table only | **thin → added results to WE1** |
| Practice Q5 CR (5) vs SPT (7) | case-q5 | covered, verified |
| Practice Q8 food line (75 → 100) | case-q8 | covered, verified |
| RMG 15 IHIP, service triangle, 5 variability types, 4 strategies, behavioural science, waiting-line elements, line structures | services §1, §4 | covered (exact duplicate §4 removed) |
| RMG 15 production vs service design decisions, design matrix uses, 3 contrasting designs, 7 traits | — | **missing → added §5** |
| RMG 14 7-step process, repair/refurbish/remanufacture, NRV ₹5,600 | services §2, WE1 | covered, verified |
| RMG 14 return reasons, grading table, policy trade-off, centralised vs decentralised, KPIs, industries | — | **missing → added §6** |
| RMG 16 TBL, scopes, linear→circular, carbon credits, packaging case | services §3, WE2 | covered |
| Section B Q4–Q7 (network, relocation, hotel, returns) | case-b4…b7 | covered |
| Seminar 5 "Decision under uncertainty" | — | slides contain no extractable text (images only); nothing to add from source |
| S12-13 "85% CSL" slides 16–17 | — | images only; method covered by z-table usage |
| Z-table | zTable | verified: all cells within 0.0005 of exact |
| Mock exam | mockExam | references verified cases only; fine |

Counts (54 items): covered 36 · thin 3 (filled) · missing 12 (11 filled, 2 image-only noted) · wrong 3 (fixed). Also removed 4 sections that were exact duplicates.

## Numbers corrected
1. safety-stock-pooling WE1: "≈ 9.2 (or 9.3) → 4 × 9.2 = 37" → 4 × 9.05 = 36.2 ≈ 37.
2. project-cpm-pert WE2: Task F "13→16, slack 11 d" → LS 14 → LF 16, slack 9 d.
3. transport-network WE3: removed scratch working; class slide prints 3,744 km where the link sum gives 3,740 km (noted; class totals kept).
