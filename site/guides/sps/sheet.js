/* SPS & HDT: the four permitted reference sheets (eight sides), dense enough to use in the hall.
   Each side: { t, c: [column, column] }, columns are lists of {h}|{p}|{ul}|{table}. */
window.SPS_SHEET = [
  { t: "1 · Abductive reasoning  ·  2 · Hypothesis tree", c: [
    [
      { h: "Abduction Loop: Notice → Explain → Predict → Test → Rank" },
      { ul: ["**Notice:** the surprise in one line: specific, observed, compared (“fell 20% in 2 months after X, while rivals gained”).", "**Explain:** 3 genuinely different rivals (A/B/C).", "**Predict:** “If A, we would also see…”; pick predictions that separate them.", "**Test:** cheapest first; write the **kill criterion before** looking.", "**Rank:** most facts · fewest assumptions · fits what we know · cheap to test."] },
      { table: { head: ["Rival", "If true, also see", "Kill if", "Case shows", "Survives"], rows: [["A", "", "", "", ""], ["B", "", "", "", ""], ["C", "", "", "", ""]] } },
      { p: "**Close:** Best available ___ · Runner-up ___ · Still live ___ · Confidence L/M/H · Changes if ___" },
      { p: "**Tropicana:** A recognition / B economy / C season → rivals gained → A. **AI slowdown:** C coordination trap best, A safety runner-up, B hedge live." },
      { p: "**Traps:** headline not surprise · 3 versions of 1 idea · no runner-up · writing as if proven." }
    ],
    [
      { h: "Hypothesis tree: answer first, then test" },
      { p: "**Key question precise:** who, what, how much, by when (“Why did Netflix lose 200k subs in Q1 2022 when it forecast +2.5m?”)." },
      { table: { head: ["Governing hypothesis", "Supporting (SH1–3)", "Analysis", "Evidence → Verdict"], rows: [["Claim that can be wrong, “likely…”", "SH1 why", "named data/comparison", "Confirmed"], ["", "SH2 why now", "", "Partially"], ["", "SH3 why this", "", "Rejected"]] } },
      { p: "**Three tests:** MECE (no overlap, no gaps) · Necessary & sufficient (all hold → governing holds) · Falsifiable (each could be disproved)." },
      { p: "**Always:** list alternatives parked (Tata: values split, lost confidence in management)." },
      { p: "**Hypothesis vs issue tree:** hypothesis starts with an **answer**; issue tree starts with a **question**." },
      { p: "**Netflix:** sharing caps growth. SH1 100m+ sharers ✓ · SH2 still only +0.5m ex-Russia ✓ · SH3 sharers won’t pay ✗ (+5.9m, +8.8m). **Tata:** control → veto ✓ / RBI now ◐ / chairman ✓. **Byju’s:** environment / costs / compliance." }
    ]
  ] },
  { t: "3 · Assumptions and biases (biases, triangulation, assumption mapping)", c: [
    [
      { h: "Five biases" },
      { table: { head: ["Bias", "Meaning", "Peloton"], rows: [["Confirmation", "seek/recall what agrees", "$400m factory as workouts fell 24.7→19.9"], ["Overconfidence", "over-trust own judgement", "called CPSC warning misleading; then $1bn+ share sale"], ["False patterning", "trend in noise/one-off", "lockdown surge → $5.4bn guidance, 6× supply"], ["Prestige", "copy high-status", "record $49.3bn valuation"], ["Hindsight", "“I knew it”", "trap for the analyst: judge at the time"]] } },
      { p: "**Write:** bias · decision + date from case · what it overlooked." },
      { h: "Triangulation" },
      { p: "Data · Method · Investigator · Theory. **All agree → act. Two agree → check the outlier. Conflict → trust no single number.** Same claim, different weaknesses, proportionate conclusion." },
      { p: "**Fading-moment check:** sentiment (reviews, resale) · competitors (gyms, $9.99 Apple) · financials (growth, inventory)." }
    ],
    [
      { h: "Assumption mapping" },
      { p: "Decision → assumptions → **map (impact × uncertainty)** → critical → hypothesis → test → evidence." },
      { p: "**Good entry:** one claim · supports the decision · challengeable · examinable. Start “We assume that…”." },
      { table: { head: ["", "Low uncertainty", "High uncertainty"], rows: [["High impact", "monitor", "**CRITICAL: test first**"], ["Low impact", "ignore", "watch"]] } },
      { p: "**Hypothesis quality bar:** one assumption · specific prediction (who, outcome, conditions) · measure + threshold + timeframe set **before** · comparison group · decide what supports / challenges / unresolved." },
      { p: "**Twitter→X critical:** advertisers stay (~90% of $5.1bn) · everything app deliverable · subs offset ads (~10%). Test: ≥10% US MAU try payments in 6 months." },
      { p: "**Traps:** mixing impact with uncertainty · agreement in room = evidence · no threshold." }
    ]
  ] },
  { t: "4 · Problem Statement Canvas  ·  5 · Pareto 80:20", c: [
    [
      { h: "Problem Statement Canvas (7 boxes)" },
      { table: { head: ["Context", "Root problem", "Alternatives"], rows: [["when, where, conditions", "underlying difficulty, user’s view; not cause, not solution", "what they already do"], ["**Customer type**", "**Emotional impact**", "**Disadvantages of alternatives**"], ["traits that matter, consistent", "reported feelings", "linked to each alternative"]] } },
      { p: "**Quantifiable impact:** measure + unit + population + period, or “to be measured”." },
      { p: "**Statement:** When (context), (customer) has (root problem). Because of this, they feel (emotion) and experience (impact). Currently, they use (alternatives) despite (disadvantages)." },
      { p: "**IndiGo:** passengers could no longer rely on a confirmed booking (2,507 cancellations + 1,852 delays, 3–5 Dec 2025). “Not enough pilots” = airline’s cause, not passenger’s problem." },
      { p: "**Byju’s (employees):** paying for growth bets they did not make while brand spend continues." }
    ],
    [
      { h: "Pareto (heuristic, not law)" },
      { p: "**0. Choose ONE outcome + ONE measure** (“more important for what?”). Then List → Measure → Sort ↓ → Add shares (cumulative) → Select ~80% → Prioritise." },
      { table: { head: ["Category", "Count", "Share", "Cum."], rows: [["Slow service", "12", "60%", "60%"], ["Wrong order", "4", "20%", "80%"], ["Cold food", "3", "15%", "95%"], ["Dirty tables", "1", "5%", "100%"]] } },
      { p: "**Amazon:** revenue e-com 79% / AWS 21%; op. income AWS 60% / e-com 40%. Controversies 4 of 5 e-com = 80%." },
      { p: "**Then:** counts ≠ severity or cause → turn into a hypothesis → randomised two-group test (0–10 scale, same questions, compare)." },
      { p: "**Traps:** not sorting · mixing measures · insisting on 80:20 · treating it as root cause." }
    ]
  ] },
  { t: "6 · MECE  ·  7a · Issue tree", c: [
    [
      { h: "MECE" },
      { p: "**ME:** each item in only one bucket at that level. **CE:** every item has a bucket. One question per level." },
      { p: "**Amul 40% first-time / 35% gyms / 25% website** = not MECE (who vs where). Re-cut by buyer history, then by channel, each = 100%." },
      { ul: ["Split by one attribute (buyer, channel, region)", "Number line (0 / 1 / 2+ visits; days 1–23 / 24–30)", "Reason type (safety / need / enjoyment)", "Internal vs external", "Process stages (purchase / cancellation / payment)"] },
      { p: "**WeWork:** Internal: business model · hype · governance · leadership & culture. External: investor diligence · environment." },
      { p: "**Boundary rule:** founder gains personally → governance; conduct at work → culture." },
      { p: "**Close with:** ME check + CE check, one line each." }
    ],
    [
      { h: "Issue tree (starts with a question)" },
      { p: "Question at top → one MECE way to split → branches as **questions** → go deeper on one → stop when you can name the evidence." },
      { p: "**Stop test:** “If we found ___, our team could ___.” Branches may end at different depths." },
      { p: "**Byju’s trust:** sales practices · product & teaching · endorsements · governance → refunds: at purchase / at cancellation / after approval." },
      { p: "**Act on (2021):** sample disputed sales; if terms inconsistent, send price, trial, cancellation steps before payment; track disputes per 100 enrolments." },
      { p: "**Traps:** topics not questions · overlap · no evidence at the leaves." }
    ]
  ] },
  { t: "7b · Decision tree  ·  8 · Root cause (5 Whys)", c: [
    [
      { h: "Decision tree" },
      { p: "□ root = decision · lines = options · ○ chance · □ later decision · leaves = outcomes." },
      { p: "**Build:** decision → uncertainties (separate from choices) → each path to an outcome → compare and recommend + the assumption that flips it. Include bad outcomes; mark unknowns." },
      { p: "**EV** at ○ = Σ p × payoff; roll back; check the worst case." },
      { p: "**Twitter→X:** Rebrand now / Keep Twitter / **Test first** (cheap, reversible). **Byju’s Messi:** Sign now / Defer / Don’t; chance = financial health, employee & brand perception. Took “sign now” → ₹8,245 cr loss, insolvency Jul 2024." }
    ],
    [
      { h: "5 Whys" },
      { p: "**Use when:** a specific failure keeps recurring + process evidence exists. **Describe → Ask why → Check evidence → Test fix** (predict impact, monitor). Stop when actionable (3 or 7)." },
      { p: "**Mark each link:** Fact / Interpretation / Guess. “Can I point to a line in the case?”" },
      { p: "**Patanjali:** W1 ad team not told (fact) · W2 founders didn’t treat as binding (fact) · W3 believed law “archaic” (fact) · W4 cure claims are the brand (interp.) · W5 no one could overrule (~94%, unlisted, “post office”) (guess). Turn at **W3**: compliance → trust. Catcher: legal team." },
      { p: "**GitLab:** two chains; root = nobody owned restore tests." },
      { p: "**Close:** root cause · fix · owner · monitor." }
    ]
  ] },
  { t: "9 · Theory of Change  ·  10 · Pre-mortem", c: [
    [
      { h: "Theory of Change" },
      { p: "Problem → Inputs → Activities → **Outputs** → **Outcomes** → Impact + Assumptions." },
      { p: "**Output** = we control & can count when work ends. **Outcome** = depends on what others do." },
      { p: "**Link:** If (specific action, audience) → Then (observable change + time) → Because (the assumption to test)." },
      { p: "**Duolingo 2026:** inputs (budget off TikTok ads, owl, Reddit/WhatsApp) → creators, events → wholesome content → DAU +29% to 64.9M → default language app. Work done by **outputs→outcomes = reminder**, not fame. Tell apart: split new vs returning · 2025 pause (49→40→36%) · country test." },
      { p: "**Measure every step:** reach is needed, not proof; outcomes prove it; DAU +29% vs revenue +14% → test habit→paid." }
    ],
    [
      { h: "Pre-mortem" },
      { p: "“It is [date]. It failed. Why?” Prospective hindsight: ~30% better at finding causes (Klein)." },
      { p: "**1** Define · **2** Assume failure · **3** Reasons · **4** Group + rate (L, I, ease) · **5** Mitigation, contingency, owner, monitor." },
      { table: { head: ["Risk", "L", "I", "Ease", "Pri", "Action", "Owner"], rows: [["Another crash", "M", "H", "M", "1", "crisis plan, 24h", "CEO"], ["Airbus “safer”", "H", "H", "L", "2", "3rd-party review", "CEO+board"], ["Factory lapse", "M", "H", "M", "3", "quarterly audits", "COO"]] } },
      { p: "**New Coke:** backlash · bad data · no way back · Pepsi. Classic back in 79 days." },
      { p: "**Traps:** vague risks · “the company” as owner · no contingency." }
    ]
  ] },
  { t: "Beyond the ten: OODA · SCQA · Pyramid · AI pitch", c: [
    [
      { h: "OODA (Boyd)" },
      { p: "**Observe** facts · **Orient** what it means (mental models, a new reading) · **Decide** option + test + decision rule · **Act** and loop." },
      { p: "**Lunch:** 5% subscribed → not price but **commitment** → 10-lunch pack test (go ≥15%, back to Orient <8%) → 14%. **Exporters:** dependence on buyer’s label; Europe = certifications, varied specs, 18–20 months; Gulf = 21–22 ct, partnerships. Speed comes from orienting faster." },
      { h: "Expected value / decision rule" },
      { p: "Write the rule before acting: “Go if ≥X; stop if <Y; else re-orient.”" }
    ],
    [
      { h: "SCQA + Pyramid (Minto)" },
      { p: "**S** accepted context · **C** what changed · **Q** question it raises · **A** your recommendation (<30 words)." },
      { p: "Answer on top → 3 non-overlapping arguments → evidence under each. **Think bottom-up, write top-down.**" },
      { p: "**Corus by audience:** board = strategy (5th largest, fit) · shareholders = value ($450m synergies, $4.1bn equity) · rating agencies = cash & recourse ($6.14bn non-recourse)." },
      { p: "**AI red-team:** ask for 3 objections one at a time; check each against the case; show accepted and rejected critiques." }
    ]
  ] },
  { t: "Exam method: 3 hours · 50 marks · 6 questions (4–14)", c: [
    [
      { h: "Time" },
      { p: "Read 20 min → 160 min for 50 marks ≈ **3 min a mark** (14 m ≈ 40 min; 4 m ≈ 12). Last 10 min: check case facts in every answer. Obey word limits." },
      { h: "Question → tool" },
      { table: { head: ["Asks", "Use"], rows: [["Why did it happen?", "Abduction / hypothesis tree / 5 Whys"], ["Define the problem", "Canvas"], ["Prioritise", "Pareto"], ["Structure / classify", "MECE / issue tree"], ["Should they…?", "Decision tree + assumptions"], ["What must be true?", "Assumption map + test"], ["Biases?", "Bias · decision · overlooked"], ["Will it work / measure?", "Theory of Change"], ["Risks?", "Pre-mortem"], ["Recommend / pitch", "SCQA + Pyramid"]] } }
    ],
    [
      { h: "Answer skeleton" },
      { ul: ["Name the framework, draw it (table or tree).", "Fill every box with a case number or date.", "Mark Fact / Inference / Guess.", "Verdict + runner-up or caveat.", "So-what: decision, owner, next test."] },
      { h: "Marks → length" },
      { p: "4 m: one framework + one-line so-what. 6–8 m: full framework + verdict + caveat. 10–12 m: + evidence column + recommendation + assumption that flips it. 14 m: two linked frameworks, answer first, owners and measures." },
      { p: "**Stay in the case’s moment:** no hindsight." }
    ]
  ] }
];
