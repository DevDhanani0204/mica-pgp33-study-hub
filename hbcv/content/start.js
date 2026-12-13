HB.formulas = [
  ['NOPAT', 'EBIT × (1 − tax rate)', 'After-tax operating profit, before financing. Always the numerator for ROIC and EP.'],
  ['ROIC', 'NOPAT ÷ Invested capital', 'The rate the business earns on capital. Compare with WACC.'],
  ['ROIC tree', 'ROIC = NOPAT margin × Capital turns = (NOPAT ÷ Revenue) × (Revenue ÷ IC)', 'Tells you whether returns come from margin or from capital efficiency.'],
  ['Economic profit', 'EP = NOPAT − IC × WACC = (ROIC − WACC) × IC', 'The amount of value created in a year. Scale matters.'],
  ['Incremental ROIC', 'ΔNOPAT ÷ ΔInvested capital', 'Judge growth, automation, capacity on the new money only.'],
  ['Incremental EP', 'ΔNOPAT − ΔIC × WACC', 'Value added by one initiative. Rank initiatives by this, or per rupee of cash.'],
  ['Profit pool', 'Σ segment revenue × segment margin', 'Where in the value chain the profit sits.'],
  ['Contribution', 'Revenue − variable costs (per unit, order or customer)', 'Whether one more unit adds or loses money.'],
  ['CAC', 'Sales & marketing spend ÷ new customers', 'Use marginal CAC (extra spend ÷ extra customers) for a growth proposal.'],
  ['LTV', 'Contribution per period × lifetime (periods)', 'Undiscounted, as in class. With retention r and discount d: m × r ÷ (1 + d − r).'],
  ['LTV ÷ CAC', 'LTV ÷ CAC', '>1 pays back; ~3× is a healthy benchmark.'],
  ['CAC payback', 'CAC ÷ contribution per period', 'Months to recover the cost of winning a customer.'],
  ['Break-even volume', 'Fixed costs ÷ contribution per unit', 'Orders or units needed before a store or product makes money.'],
  ['Price elasticity', 'ε = %ΔQ ÷ %ΔP', '−1.6: a 10% price rise loses 16% of volume.'],
  ['Break-even volume loss for a price rise', '−Δp ÷ (CM% + Δp)', 'If volume falls less than this, the price rise adds contribution.'],
  ['Market at CAGR', 'Size_t = Size_0 × (1 + g)^t', 'Project a market forward before applying a share target.'],
  ['NPV', 'Σ CFₜ ÷ (1 + WACC)ᵗ − investment', 'Accept if > 0. Best test when options are mutually exclusive.'],
  ['IRR', 'Rate where NPV = 0', 'Accept if IRR > WACC. Favours small, fast projects; ignores scale.'],
  ['Payback (project)', 'Investment ÷ annual cash flow', 'Liquidity and risk check, not a value measure.'],
  ['Enterprise value', 'EBITDA (or EBIT) × multiple;  or market cap + net debt', 'Value of the whole business to debt and equity.'],
  ['Equity value', 'EV − net debt', 'What belongs to shareholders.'],
  ['Equity multiple (MOIC)', 'Equity at exit ÷ equity invested', 'PE scorecard alongside IRR.'],
  ['IRR from a multiple', 'MOIC^(1/years) − 1', '4.0× over 5 years ≈ 32%.'],
  ['PE value bridge', 'ΔEBITDA × entry multiple + Δmultiple × exit EBITDA + debt paid down', 'Splits the gain into operations, re-rating and leverage.'],
  ['Max bid (M&A)', 'Standalone value + PV(synergies) − integration costs', 'Premium paid must be less than PV(synergies) − integration costs.'],
  ['PV of a perpetuity', 'Annual amount ÷ discount rate', 'Quick value of recurring synergies or savings.'],
  ['Automation net saving', 'Automated contacts × (manual cost − automated cost) − licence', 'Licence is opex; implementation is capital.'],
  ['Expected value', 'Σ p × (NOPAT − investment)', 'Undiscounted, as in class.'],
  ['Break-even probability', 'Investment ÷ NOPAT if successful', 'Minimum success chance for EV = 0 (write-off case).'],
  ['Staged EV', '−pilot + P(milestones) × Stage-2 EV', 'Stage-2 EV = p₂ × (NOPAT − I₂) + (1 − p₂) × (−I₂).'],
  ['Option value of staging', 'Staged EV − EV of full commitment', 'What the right to stop is worth.'],
  ['TSR (annualised)', '((P_end + dividends) ÷ P_start)^(1/n) − 1', 'What shareholders actually received.'],
  ['P/E', 'Market cap ÷ net profit', 'n/m when profit is negative.'],
  ['EV/EBITDA, EV/Revenue', 'EV ÷ EBITDA;  EV ÷ Revenue', 'EV/Revenue works for loss-makers.'],
  ['Value from a better business', '(EBIT_end − EBIT_now) × today\'s multiple', 'The part management controls.'],
  ['Value from re-rating', 'EBIT_end × (exit multiple − today\'s multiple)', 'The part investors decide.'],
  ['EP change from releasing capital', 'Capital released × WACC − NOPAT lost', 'Why selling a sub-WACC unit can raise EP.']
];

HB.start = {};
HB.start.html = `
<section class="hero">
  <div>
    <h1><span class="strike">Profit</span> is not value.</h1>
    <p class="sub">A business creates value only when it earns more on its capital than that capital costs. Every HBCV session applies this test to a different decision, and the end-term cases do the same.</p>
    <div class="cta"><a class="btn" href="#/t/value">Start with topic 1</a><a class="btn ghost" href="#/cases">Open the Case Lab</a></div>
  </div>
  <div class="engine" id="engine"></div>
</section>

<h2 id="paper">What the paper expects</h2>
<p>The end-term is <b>100 marks of cases</b>, set in one of two formats. The same answer method works for both:</p>
<div class="grid2">
  <div class="card"><h4>2 cases × 50 marks</h4><p>Long, integrated cases like NexaGroup, Kaveri or AlphaCare. Expect four or five parts per case: diagnose where value is made, calculate, compare options, recommend, and give a plan with risks and KPIs.</p></div>
  <div class="card"><h4>4 cases × 25 marks</h4><p>Shorter cases like RetailCo, LearnFast, ServeQuick or NovaBite, each built around one or two tools. Expect two or three parts: calculate, interpret, recommend.</p></div>
</div>
<p>The course outline says the end-term asks you to <b>apply concepts and calculations to an unfamiliar business problem, compare alternatives, and recommend by calculating value and implementation risk</b> (CO1–CO3). In practice: show the calculations, then use them to compare the options and make a recommendation, with the risks stated.</p>
<div class="callout brass"><b>How to split your effort by marks</b>Spend time in proportion to marks: a 50-mark case gets half your time, a 25-mark case a quarter. Inside a case, read the whole thing once before calculating; most parts reuse the same NOPAT and capital figures.</div>

<h2 id="layout">How to lay out a case answer</h2>
<p>Use the same six parts for every question. Method carries marks, so show it even when the final number is obvious.</p>
<ol class="steps">
<li><b>Answer first.</b> One or two lines that answer the question asked, for example: "Prioritise Option B; it creates the most economic profit (£10.5m) and fits existing capabilities." The examiner should see your answer before your working.</li>
<li><b>Diagnose.</b> Where is value created or destroyed today? ROIC vs WACC by business, margin vs capital turns, where the profit pool sits. Name the lever that matters most.</li>
<li><b>Calculate.</b> Formula in words, then substitution, then the result with units (£m, ₹ Cr, %, months). Put several options in one table. Use incremental figures for any new investment.</li>
<li><b>Compare and decide.</b> Rank the options on the measure that fits the question (EP or NPV for value, ROIC for efficiency, payback for risk). Say why you chose that measure, and if the measures disagree, which one you follow and why.</li>
<li><b>Risks and assumptions.</b> The two or three assumptions that would flip the answer (occupancy, adoption rate, churn, cannibalisation, exit multiple), with the break-even value where you can compute it.</li>
<li><b>Plan and KPIs.</b> Sequencing (quick wins vs structural changes), owners, and two or three KPIs linked to margin or capital turns, so the board can check progress within 12 months.</li>
</ol>
<div class="layout">Q2 (12 marks)  VERDICT: Reject the AI layer for now; keep Phase 1.
Diagnose: Phase 1 earns 36.3% on £1.2m (WACC 12%) → creates value.
Calculate:  Phase 2 net saving = 30,600 × £6.50 − £120,000 = £78,900
            NOPAT = £78,900 × (1 − 25%) = £59,175
            Marginal ROIC = £59,175 ÷ £800,000 = 7.4%  &lt; 12% ✗
            Combined ROIC = £494,550 ÷ £2.0m = 24.7% (hides the weak increment)
Decide:   Judge the increment, not the blend.
Risks:    Needs ≥ 86.2% total automation for Phase 2 to reach 12%.
KPI:      Automation rate, cost per contact, escalation rate, CSAT.</div>

<h2 id="cos">What each course outcome needs in an answer</h2>
<div class="tw"><table><thead><tr><th>Course outcome</th><th>What a full-credit answer shows</th></tr></thead><tbody>
<tr><td><b>CO1</b> Analyse how business models, industry structure and competitive advantage drive value</td><td>Names the mechanism (capital intensity, profit pool, Five Forces, switching costs) and links it to a number: margin, capital turns, ROIC or EP.</td></tr>
<tr><td><b>CO2</b> Calculate and interpret unit economics, value metrics and returns</td><td>NOPAT, ROIC, EP, LTV/CAC, payback, NPV/IRR worked with units, then one sentence on what the number means for the decision.</td></tr>
<tr><td><b>CO3</b> Evaluate initiatives (growth, pricing, cost, digital, M&amp;A) using benefits, costs, capital and risk</td><td>Incremental returns on each option, compared on a stated criterion; risks quantified with a break-even or scenario.</td></tr>
<tr><td><b>CO4</b> Build and defend a three-year value-creation plan</td><td>Chosen initiatives with reasons, FY0 → FY3 revenue, EBIT, IC, ROIC, EP, EV; what you will stop doing; KPIs and owners. (Mainly in the viva, but the 50-mark case can ask for it.)</td></tr>
</tbody></table></div>

<h2 id="finder">Which method fits the question?</h2>
<p>Open the branch that matches the question. Each answer links to its topic.</p>
<details class="tree" open><summary>Is the business (or a division) creating value at all?</summary>
  <div class="leaf">NOPAT → ROIC → compare with WACC → economic profit. Split ROIC into margin × capital turns to find the lever. <a href="#/t/value">Topic 1</a> · <a href="#/t/advantage">Topic 4</a></div>
  <details><summary>Several companies or divisions, different sizes or WACCs?</summary><div class="leaf">Rank by EP, not ROIC: EP = spread × capital. Then check TSR and multiples for what the market expects. <a href="#/t/measure">Topic 13</a></div></details>
</details>
<details class="tree"><summary>Should we invest in growth (new stores, products, channels, capacity)?</summary>
  <div class="leaf">Incremental ROIC and incremental EP on the new capital only. Net out cannibalisation. Map the option on Ansoff for risk. <a href="#/t/growth">Topic 7</a> · <a href="#/t/models">Topic 2</a></div>
</details>
<details class="tree"><summary>Is customer growth worth it?</summary>
  <div class="leaf">Contribution per customer, CAC (marginal CAC for a growth plan), LTV, LTV/CAC, payback. Compare acquisition vs retention vs pricing levers. <a href="#/t/unit">Topic 5</a></div>
</details>
<details class="tree"><summary>Should we change price or enter at a price point?</summary>
  <div class="leaf">Price × volume (revenue) vs (price − cost) × volume (profit); break-even volume loss; elasticity; WTP and customer surplus. <a href="#/t/pricing">Topic 6</a></div>
</details>
<details class="tree"><summary>Where should an industry or value chain be entered?</summary>
  <div class="leaf">Market size → profit pool by segment → Five Forces explain why → barriers to entry. <a href="#/t/industry">Topic 3</a></div>
</details>
<details class="tree"><summary>Margins have fallen sharply: which costs should change?</summary>
  <div class="leaf">Good vs bad costs; cost drivers by category; quick wins vs structural; protect what differentiates; KPIs to track. <a href="#/t/cost">Topic 8</a></div>
</details>
<details class="tree"><summary>Build, buy, partner or franchise? A deal or an acquisition price?</summary>
  <div class="leaf">NPV first (absolute value), IRR and payback as checks; capital required; control and execution risk; synergies vs premium for M&amp;A. <a href="#/t/buildbuy">Topic 10</a></div>
  <details><summary>A PE buyer's view: entry, exit, returns?</summary><div class="leaf">EV = EBITDA × multiple; equity = EV − debt; MOIC and IRR; value bridge (EBITDA growth, multiple, deleveraging). <a href="#/t/deals">Topic 9</a></div></details>
</details>
<details class="tree"><summary>A digital, AI or automation investment?</summary>
  <div class="leaf">Net saving (licence as opex) → NOPAT → ROIC on implementation capital; payback; marginal ROIC for each phase; adoption break-even. <a href="#/t/digital">Topic 11</a></div>
</details>
<details class="tree"><summary>Uncertain bets: new products, disruption, pilots?</summary>
  <div class="leaf">Expected value, break-even probability, scenarios (downside first), staged EV and option value, 70/20/10 portfolio. <a href="#/t/innovation">Topic 12</a></div>
</details>
<details class="tree"><summary>A group with several businesses and limited capital: what should the three-year plan be?</summary>
  <div class="leaf">Divisional ROIC and EP, share of capital vs share of EBIT, rank growth by incremental EP, add margin and capital levers, roll up FY3 ROIC/EP/EV, split EV gain into better business vs re-rating. <a href="#/t/ceo">Topic 14</a></div>
</details>

<h2 id="formulas">Formula sheet</h2>
<p>Every formula used in the course. Calculators for each are in the <a href="#/lab">Formula Lab</a>.</p>
<div class="tw"><table><thead><tr><th>Measure</th><th>Formula</th><th>When to use it</th></tr></thead><tbody>
${HB.formulas.map(f => `<tr id="fs-${f[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)}"><td><b>${f[0]}</b></td><td><code>${f[1]}</code></td><td>${f[2]}</td></tr>`).join('')}
</tbody></table></div>

<h2 id="lasthour">Last-hour sheet</h2>
<div class="grid2">
<div class="card"><h4>Test for value creation</h4><p>ROIC &gt; WACC means value is created; EP &gt; 0 measures how much. Revenue or profit growth alone does not show value creation.</p></div>
<div class="card"><h4>Two levers of ROIC</h4><p>ROIC = NOPAT margin × capital turns. Every initiative works through one of them, or through growth at ROIC above WACC.</p></div>
<div class="card"><h4>Judge new investment on its own return</h4><p>Use incremental ROIC for new money. A good average can hide a project below WACC (RetailCo expansion 5.76%, ServeQuick Phase 2 7.4%).</p></div>
<div class="card"><h4>Rank companies by EP, not ROIC</h4><p>EP = spread × capital. PharmaNova (24% on ₹3,000 Cr) creates more than DataFlow (40% on ₹750 Cr).</p></div>
<div class="card"><h4>Unit economics order</h4><p>Contribution, then CAC, LTV, LTV/CAC and payback. In the LearnFast case, retention and price created more value than extra acquisition spend.</p></div>
<div class="card"><h4>Revenue-maximising vs profit-maximising price</h4><p>A price rise loses volume but still adds contribution if volume falls by less than −Δp ÷ (CM% + Δp).</p></div>
<div class="card"><h4>Choosing between options</h4><p>For mutually exclusive options, choose the highest NPV. Use IRR and payback as checks on efficiency and risk.</p></div>
<div class="card"><h4>Sources of a PE return</h4><p>Higher EBITDA, a higher exit multiple and debt repayment. Only the first reflects a better business.</p></div>
<div class="card"><h4>Acquisition price and synergies</h4><p>Maximum premium = PV(synergies) − integration costs. Cost synergies are more reliable than revenue synergies.</p></div>
<div class="card"><h4>Staging uncertain investments</h4><p>A bet with negative EV at full commitment can have positive EV when a pilot comes first. Option value = staged EV − full EV.</p></div>
<div class="card"><h4>Releasing capital</h4><p>Each ₹1 of capital released saves the WACC charge on it every year. Selling a unit earning below WACC can raise EP even at a book loss.</p></div>
<div class="card"><h4>Finish with KPIs</h4><p>Two or three KPIs, each linked to margin or capital turns, with an owner and a 12-month target.</p></div>
</div>

<h2 id="errata">Errors and ambiguities in the class material</h2>
<p>Every number in this guide was recomputed. These are the places where the class files are wrong or inconsistent, or where you need to state an assumption in the exam.</p>
<div class="tw"><table><thead><tr><th>Where</th><th>What the material says</th><th>What is correct / what to write</th></tr></thead><tbody>
<tr><td>Session 14 deck, slide 16 (Discussion Q2)</td><td>"InfraCore: ROIC equals WACC."</td><td>InfraCore ROIC = 640 ÷ 8,000 = 8% vs WACC 10%: EP −₹160 Cr. The company with ROIC = WACC is <b>SwiftRetail</b> (180 ÷ 1,500 = 12% = 12%, EP 0), as the case document says.</td></tr>
<tr><td>Session 11 Brewster case vs Session 11/12 workbook</td><td>Purchase price £65m "(10.8× EBITDA)" but the synergy sheet shows BeanCraft FY2025 EBITDA £7.6m.</td><td>10.8× implies EBITDA of £6.0m; on £7.6m the price is 8.6×. State which EBITDA you use. This guide uses the workbook's £7.6m and flags the gap.</td></tr>
<tr><td>Brewster workbook, synergy notes</td><td>"30% / 40% / 50% synergy" without saying on which cost base.</td><td>Apply the % to the <b>target's</b> duplicated cost (BeanCraft), and procurement savings to the combined COGS. Applying them to the combined base gives £15.4m of synergies on a business with £7.6m EBITDA, which is not credible.</td></tr>
<tr><td>Session 7 case document</td><td>Titled "Session 8: FreshBite".</td><td>It is taught in Session 7 (Organic growth). Session 8 is Cost transformation (NexaTech).</td></tr>
<tr><td>Session 7 FreshBite, Option A</td><td>Marketing launch spend £15m listed with recurring costs; cannibalisation "25% of revenue".</td><td>Read cannibalisation as 25% of the £80m (net £60m). Year 1 with launch spend: EBIT £4m, ROIC 10.7%. If launch spend is one-off and capitalised: NOPAT £15.2m on £45m, ROIC 33.8%. Show both and say which you assume.</td></tr>
<tr><td>Vayu Motors workbook, "Formula" column</td><td>Cell references are shifted one row (e.g. probability of failure shows =1-B7 when the input is in B6; rank by EP points at the TSR row).</td><td>The values are right; only the formula text labels are off. Use the formulas in the "Actual formula" column.</td></tr>
<tr><td>NexaGroup (Sessions 15–16)</td><td>Divisional EBIT adds to ₹6,520 Cr; group EBIT is ₹6,000 Cr.</td><td>The ₹520 Cr gap is unallocated corporate cost. Divisional EP adds to ₹1,390 Cr vs group ₹1,000 Cr for the same reason. Say so if you sum divisions.</td></tr>
<tr><td>AlphaCare (Session 10)</td><td>Year-5 EBITDA margins: Build 12.5%, Acquire 14%; nursery benchmark 9% at 85% occupancy.</td><td>From the occupancy table, 12.5% needs about 89% occupancy and 14% about 92%. Both plans assume above-target occupancy: flag it as the key risk.</td></tr>
<tr><td>Session 5 deck vs Seminar 3 sheet</td><td>Deck: "LTV/CAC &gt; 1 creating value". Seminar: "above 3× is a common rule of thumb".</td><td>Both are right for different things: &gt;1 means the customer repays CAC on undiscounted contribution; ~3× leaves room for fixed costs and the time value of money. Quote both.</td></tr>
<tr><td>Course outline vs decks</td><td>Outline: S6 Pricing, S7 Capital allocation, S8 Growth, S9 Cost, S10 Build/buy/partner, S11 Digital, S12 M&amp;A, S13 Customer value, S14 Innovation, S15 Measuring, S16 CEO.</td><td>Decks as taught: S7 Growth, S8 Cost, S9 Deals &amp; PE, S10 AlphaCare (build/buy/franchise), S11 Brewster (build vs buy, M&amp;A), S12 Digital, S13 Innovation, S14 Measuring, S15–16 CEO challenge. No decks were shared for S6, S10, S11; those topics are built from the case files.</td></tr>
</tbody></table></div>

<h2 id="map">Topic map</h2>
<div class="mapgrid" id="topicMap">${''}</div>
<h2 id="how">How to use this guide</h2>
<ol class="steps">
<li><b>Read the Concept tab, then explain it aloud without looking.</b> Any term with a dotted underline opens a definition card with its formula and a link to its topic.</li>
<li><b>Learn the steps in tab (b),</b> including the answer layout for that type of question.</li>
<li><b>Solve the class cases in tab (c) before opening the solution.</b> Then press <b>Watch the solution</b>: a narrated video plays the full working, highlighting the exhibit numbers as it uses them.</li>
<li><b>Do the practice in tab (d)</b> and the quick check. Mark the topic learned when you can solve the practice without help.</li>
<li>Press <kbd>Ctrl</kbd> <kbd>K</kbd> (or <kbd>/</kbd>) anywhere to search; use <b>Ask the guide</b> to run any formula with your own numbers.</li>
</ol>
<div class="foot">Prepared for PGP-33 from the HBCV course outline, session decks, case files and seminar workbooks (Section A &amp; B). Concepts are explained in original words; case data is used for study.</div>
`;
// topic map is filled after topics load (see topics3.js)
