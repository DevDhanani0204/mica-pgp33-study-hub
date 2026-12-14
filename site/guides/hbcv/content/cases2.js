/* Class cases, Sessions 8–16, laid out as handed out in class (case documents + session decks).
   Every number from model.py / numbers.json */
(function () {
  const C = HB.cases;
  const tag = (t) => `<b>${t}</b> `;

  /* ===================== Session 8: NexaTech ===================== */
  C.s8 = {
    id: 's8', title: 'NexaTech Electronics: Cost transformation', src: 'Session 8 case document + Session 8 deck · £m',
    brief: `<h4>Company Overview</h4>
<p>NexaTech Electronics Ltd. ("NexaTech") is a mid-sized UK-based manufacturer of consumer electronics accessories, mainly smart-home hubs, Wi-Fi extenders and premium phone chargers. It has been in operation for 20 years, employs about 3,200 people across the UK, Eastern Europe and Southeast Asia, and generates £420 million in annual revenues.</p>
<p>For most of its history NexaTech differentiated itself on design quality and reliable after-sales service, commanding a 10–15% price premium over generic competitors. In the past three years, rising competition from Asian OEMs, faster product commoditisation and growing input costs (chipsets, plastics, freight) have squeezed margins severely, with EBITDA dropping to 0%.</p>
<h4>Strategic Context</h4>
<ul><li>Revenue growth has slowed to 1–2% per year (vs. historic 8–10%).</li><li>EBITDA margin has fallen from 18% to 0% over three years.</li><li>The Board has set a target to restore EBITDA margin to 10%–12% within 24 months, without harming the company's brand perception or customer experience.</li></ul>
<h4>Operational Highlights</h4>
<ul><li>Three manufacturing plants (Poland, Vietnam and UK). The UK plant runs at 65% utilisation but has the highest unit cost.</li><li>Procurement is fragmented: each plant sources its own components. Limited use of volume discounts.</li><li>Warranty claims have increased from 2.5% to 4% of units sold due to quality issues in new product lines.</li><li>Logistics costs rose sharply in the last 18 months due to freight volatility and sub-optimal routing.</li><li>Marketing spend is skewed to trade shows even though ROI is declining; digital channels show better conversion but are underfunded.</li><li>The ERP system is outdated and requires manual reconciliation across plants, causing errors and extra headcount in finance and supply chain.</li></ul>
<h4>Leadership Goals &amp; Constraints</h4>
<ul><li>Protect R&amp;D spend at £21m to sustain innovation.</li><li>Maintain customer satisfaction score ≥ 90%.</li><li>Fund digital marketing and e-commerce upgrade from savings.</li></ul>`,
    ex: [
      { t: 'Cost base', head: ['Category', 'Total £m', '% of Revenue', 'Headcount Costs (£m)', 'Non-Headcount Costs (£m)', 'Estimated Headcount (FTE)', 'Notes'], rows: [
        ['Direct Materials (COGS)', '168', '40%', '–', '168', '–', 'Chipsets, plastics, packaging (all purchased)'],
        ['Direct Labour (COGS)', '63', '15%', '63', '–', '2,100 shop-floor staff across 3 plants', 'Labour tied to production'],
        ['Manufacturing Overheads (OpEx)', '42', '10%', '9', '33', '150 (maintenance engineers, plant supervisors)', 'Plant energy, maintenance, depreciation'],
        ['Logistics & Warehousing (OpEx)', '34', '8%', '5', '29', '120 (warehouse, dispatch staff)', 'Container shipping, 3PL'],
        ['Sales & Marketing (OpEx)', '46', '11%', '18', '28', '200 (field sales, marketing team)', 'Trade shows vs. digital ads'],
        ['After-Sales Support & Warranty (OpEx)', '29', '7%', '20', '9', '400 (call centres UK & Philippines)', 'Warranty claims rising'],
        ['R&D & Product Design (OpEx)', '21', '5%', '17', '4', '120 (engineers, designers in Cambridge)', 'Protected spend'],
        ['G&A / HQ Overheads (OpEx)', '17', '4%', '12', '5', '70 (HR, Finance, Legal, IT staff)', 'ERP outdated'],
        ['Total', '420', '100%', '144', '276', '≈3,160 FTE', 'Revenue base £420m']] }
    ],
    qs: [
      { q: `${tag('Are these costs good or bad? (slide 4)')}Investment in next-generation R&amp;D project · Corporate hospitality boxes at sporting events · Cybersecurity upgrades · Supplier quality audits · Duplicate IT systems across business units · Executive offsite retreats`, mk: 'Session 8 deck, slide 4',
        thesis: 'Good: next-generation R&D, cybersecurity upgrades, supplier quality audits. Bad: hospitality boxes, duplicate IT systems, executive offsites (unless tied to a measurable return).',
        interp: `<p>Good costs directly support strategy, differentiation, growth or long-term capability; bad costs add no customer value, are redundant or are inefficient. R&amp;D builds future products; cybersecurity protects the business; supplier audits prevent the quality failures that drive warranty cost. Duplicate IT is redundant by definition; hospitality and offsites rarely show a customer or capability return.</p>` },
      { q: `${tag('Are these costs good or bad? (slide 5)')}Trade show sponsorships · Annual charity bike ride · B School case competitions · Customer loyalty program incentives · Freight paid for rush shipments · Retention bonuses for high-performing engineers`, mk: 'Session 8 deck, slide 5',
        thesis: 'Good: loyalty incentives (if they raise retention more than they cost) and retention bonuses for top engineers. Bad: freight for rush shipments (a symptom of poor planning). It depends: trade shows, charity rides and case competitions, judged on their measured return.',
        interp: `<p>At NexaTech, trade-show spend has falling ROI while digital converts better, so it moves towards "bad" here. Charity events and case competitions can be justified by brand or hiring return; ask for the evidence. Cost transformation is about shifting spend from bad to good, not just cutting.</p>` },
      { q: `${tag('Your Task.')}As a consulting team brought in by NexaTech's CEO, you have an hour to: (1) Identify 3–4 priority cost transformation initiatives (with rough savings estimates). (2) Classify them as quick wins (0–12 months) vs. structural changes (12–24 months). (3) Highlight risks &amp; mitigations for each initiative. (4) Suggest metrics the leadership team should track to ensure benefits are realised and sustained.`, mk: 'Session 8 deck, slide 7',
        thesis: 'A balanced programme reaches roughly £38–55m of EBITDA (9–13%): procurement consolidation and logistics re-routing as quick wins; warranty quality, UK plant consolidation and an ERP upgrade as structural changes; marketing shifted from trade shows to digital and partly reinvested.',
        work: `Target EBITDA = 420 × 10% = <b>£42m</b> (at 12%: £50.4m); today £0m
Initiative (savings are estimates; state your %)          Base £m   Range       Timing
1 Consolidate procurement across 3 plants (3–5%)          168       £5.0–8.4m   Quick win
2 Re-route freight, renegotiate 3PL (10–15%)                29       £2.9–4.4m   Quick win
3 Trade shows → digital; cut 25–35%, reinvest part           28       £4–6m net   Quick win
4 Fix quality: claims 4% → 2.5% (−37.5% of warranty cost)    29       £5–8m       Structural
5 Consolidate UK plant into Poland/Vietnam (labour+OH)    63+42      £10–15m     Structural
6 Replace ERP; remove manual reconciliation (25% of G&A HC) 12      £2–3m       Structural
Indicative total ≈ £29–45m + price/mix recovery → 10–12% target is reachable`,
        interp: `<ul><li><b>Risks and mitigations:</b> supplier concentration (dual-source critical chips); UK plant exit (redundancy costs, union relations, "designed in Britain" brand story; phase it and redeploy); ERP disruption (pilot one plant first); losing trade-show relationships (keep the two highest-ROI shows).</li><li><b>Protected:</b> R&amp;D (£21m), after-sales staffing until quality improves, design.</li><li><b>Metrics:</b> EBITDA margin (monthly), materials cost per unit, warranty claim rate, freight cost per unit, UK plant utilisation, customer satisfaction (≥ 90%), digital cost per lead, savings realised vs plan, with a named owner per initiative.</li></ul>`,
        full: ['Each initiative tied to a cost line and a driver from the case', 'Savings stated as % of a stated base', 'Quick wins vs structural', 'Protects R&D and CSAT', 'KPIs and owners'], trap: ['Generic cost-cutting list', 'No numbers', 'Cuts warranty staff while claims are rising'] },
      { q: `${tag('Brief #1 from the Board:')}Just cut headcount. (How many do we need to cut to drive up EBITDA to required margins?) What is good and bad about this approach? Who has used this recently?`, mk: 'Session 8 deck, slide 8', neg: true,
        thesis: 'Reaching a 10% margin (£42m) through headcount alone means cutting 29% of the £144m people cost, roughly 920 of 3,160 staff. It is fast and certain, but it would hit the plants, warranty desk and sales force that protect the brand.',
        work: `Target EBITDA at 10% = 420 × 10% = <b>£42m</b> (at 12%: £50.4m)
Average cost per FTE = £144m ÷ 3,160 = <b>£45.6k</b>
FTE to cut for £42m = 42 ÷ 0.0456 = <b>≈ 920 people</b> = 29% of the people cost
(at 12%: 50.4 ÷ 0.0456 ≈ 1,105 people)`,
        interp: `<p><b>Good:</b> quick, easy to measure, the saving is certain. <b>Bad:</b> headcount is only £144m of £420m (materials alone are £168m); it treats symptoms, not the drivers (fragmented buying, an under-used high-cost plant, rising warranty failures, freight, misallocated marketing, manual ERP work); cuts in after-sales would hurt the ≥ 90% satisfaction target, and R&amp;D is ruled out. Recent examples of large headcount-led programmes are common in big tech and consumer firms; name one you know and say whether the brand or service suffered.</p>`,
        full: ['Quantifies the headcount route', 'Good and bad sides', 'Links to brand and CSAT constraints'], trap: ['Accepts the brief', 'Rejects it without numbers'] },
      { q: `${tag('Key questions.')}How do you balance cost savings with maintaining brand differentiation? Which initiatives are least/most disruptive to culture? Where would you reinvest savings for growth (digital, R&amp;D, new channels)? Which initiatives first? Which can be pilots?`, mk: 'Session 8 deck, slide 10',
        thesis: 'Protect what customers pay the 10–15% premium for (design, reliability, service); start with procurement and freight (least disruptive), pilot the ERP and digital shift, and phase the UK plant change last; reinvest part of the savings in digital marketing and e-commerce as the board requires.',
        interp: `<ul><li><b>Brand:</b> cut costs customers do not see (duplicate buying, freight, manual reconciliation); fix quality, which is a brand issue as well as a cost.</li><li><b>Culture:</b> least disruptive: procurement, logistics, ERP. Most disruptive: plant consolidation and any headcount reduction.</li><li><b>Reinvest:</b> digital marketing and e-commerce (board constraint), and quality engineering.</li><li><b>Sequence and pilots:</b> quick wins first to fund the rest; pilot ERP at one plant and digital campaigns in one market. Executive sponsorship, metrics and benefits tracking matter as much as the ideas.</li></ul>` }
    ]
  };

  /* ===================== Session 9: Deals ===================== */
  C.s9 = {
    id: 's9', title: 'Deals, Transactions and Deal Structuring', src: 'Session 9 deck + teaser pack, deal sourcing game, value creation menu, PE exit IRR worksheet',
    brief: `<p>Today we practise sourcing and quick screening like a PE team: pick targets that fit a fund mandate, screen them, choose value-creation initiatives, and work out exit returns.</p>`,
    ex: [
      { t: 'Fund mandates', head: ['Fund', 'Fund size', 'Focus', 'Equity cheque', 'Sectors', 'Strategy'], rows: [
        ['1 European Mid-Market buyout fund', '€1.2 billion', 'Control buyouts of profitable, founder-owned businesses in Western Europe', '€40–120 million', 'Business services, healthcare, consumer staples', 'Buy and build in fragmented markets; hold 4–6 years'],
        ['2 North American Lower Mid-Market Growth Buyout Fund', '$500 million', 'Growth buyouts and recapitalisations of niche market leaders in the US and Canada', '$20–60 million', 'Tech-enabled services, industrials, specialty manufacturing', 'Support management teams with growth capital, light leverage'],
        ['3 Global Tech & Healthcare PE Fund', '$2.0 billion', 'Control or significant minority investments in software, IT services and healthcare globally', '$75–200 million', 'SaaS, cybersecurity, healthcare services & distribution', 'Platform investments plus add-ons; exit via IPO or strategic sale']] },
      { t: 'Teaser pack: 10 hypothetical targets', head: ['Target', 'Revenue', 'EBITDA', 'Growth (CAGR)', 'Capex % EBITDA', 'Ownership', 'Exit route'], rows: [
        ['BrewCo Craft Beverages (Manchester)', '£35m', '£6.3m (18%)', '12%', '15%', 'Founder-owned', 'Strategic sale to beverage major'],
        ['PureGlow Skincare (London)', '£20m', '£2.4m (12%)', '35%', '5%', 'VC-backed', 'IPO or strategic beauty brand'],
        ['MediServe Clinics (Munich)', '€60m', '€9m (15%)', '8%', '10%', 'Founder retiring', 'Strategic healthcare group'],
        ['VetPro Supplies (Chicago)', '$45m', '$6.8m (15%)', '10%', '3%', 'Family-owned', 'Sale to larger distributor'],
        ['FleetTrack Systems (Austin)', '$15m ARR', '$5m (est)', '40%', 'Low capex', 'Founder-owned', 'Strategic or PE growth partner'],
        ['SecureEdge Cyber (Boston)', '$80m', '$16m (20%)', '18%', '8%', 'VC-backed', 'PE platform with add-ons'],
        ['EcoPack Solutions (Leeds)', '£25m', '£3m (12%)', '15%', '20%', 'Founder-owned', 'Strategic packaging group'],
        ['Atlas Lift & Crane (Houston)', '$55m', '$13.8m (25%)', '6%', '35%', 'Founder-owned', 'Sale to infrastructure PE'],
        ['EduBridge Training (Birmingham)', '£30m', '£3.6m (12% est.)', '25%', '5%', 'VC-backed', 'PE roll-up'],
        ['GreenScape Facilities (Denver)', '$70m', '$10.5m (15%)', '9%', '12%', 'Founder-owned', 'Platform for consolidation']] },
      { t: 'Value Creation Initiatives Menu (apply the midpoints of the ranges)', head: ['Initiative', 'Typical impact on EBITDA', 'Approx. cost / investment'], rows: [
        ['Pricing Optimization', '+3–8% EBITDA', 'Low (<1% of revenue)'], ['Cross-Selling New Products', '+2–6% EBITDA', 'Moderate (1–2% of revenue)'], ['Channel Expansion', '+3–7% EBITDA', 'Moderate–High (2–4% of revenue)'], ['Salesforce Effectiveness', '+2–5% EBITDA', 'Moderate (1–2% of revenue)'], ['SG&A Reduction', '+5–10% EBITDA', 'Low (one-off 1–2% of EBITDA)'], ['Supply Chain Savings', '+3–8% EBITDA', 'Low–Moderate (<1–2% of revenue)'], ['Process Automation', '+2–6% EBITDA', 'Moderate (2–3% of revenue)'], ['Facilities Consolidation', '+3–7% EBITDA', 'High one-off (3–5% of EBITDA upfront)'], ['Add-On Acquisition', '+10–20% EBITDA + multiple expansion', 'High (20–50% of equity commitment)'], ['Management Upgrade', 'Indirect but boosts execution & exit multiple', 'Moderate (0.5–1% of revenue annually)'], ['Digital Transformation', '+3–7% EBITDA', 'Moderate–High (2–4% of revenue)']] },
      { t: 'Exit options menu', head: ['Exit route', 'Typical multiple', 'Pros', 'Cons'], rows: [['Strategic Sale', '8–12× EBITDA', 'Fast process, often highest price', 'Integration risk for buyer; need a clear synergy story'], ['Secondary Sale (to another PE)', '7–10× EBITDA', 'Less integration risk, known buyer universe', 'Buyer may discount if little growth left'], ['IPO', '9–14× EBITDA', 'Access to public capital, prestige', 'High cost, market risk, disclosure burden']] },
      { t: 'Timing', head: ['Year', 'Market multiple'], rows: [['Year 3', '8× EBITDA'], ['Year 5', '10× EBITDA'], ['Year 7', '9× EBITDA']] },
      { t: 'PE Exit IRR Worksheet (sample filled out): Entry Assumptions', head: ['Item', 'Value'], rows: [['Purchase Price (Enterprise Value)', '£160m'], ['EBITDA at Entry', '£20m'], ['Debt Financing at Entry', '£100m'], ['Equity Invested at Entry', '£60m']] },
      { t: 'Exit Assumptions', head: ['Item', 'Value'], rows: [['Exit Year', 'Year 5'], ['EBITDA at Exit', '£30m'], ['Exit Multiple', '10x'], ['Debt Outstanding at Exit', '£60m'], ['Enterprise Value at Exit (EBITDA x Exit Multiple)', '£300m']] },
      { t: 'Equity Proceeds & IRR', head: ['Item', 'Value'], rows: [['Equity Proceeds at Exit (Enterprise Value − Debt)', '£240m'], ['Equity Multiple (Equity Proceeds / Equity Invested)', '4.0x'], ['Estimated IRR (%)', '~32% IRR over 5 years']] }
    ],
    qs: [
      { q: `${tag('Hypothetical targets: review the list of targets.')}Choose 3 targets that fit your fund mandate. (5 min)`, mk: 'Session 9 deck, slides 5–6',
        thesis: 'Fund 1 (Europe, founder-owned, staples/healthcare/services): MediServe Clinics, BrewCo, EcoPack. Fund 2 (US/Canada, tech-enabled services and industrials): VetPro, Atlas Lift & Crane, GreenScape. Fund 3 (global software, cyber, healthcare, $75–200m cheques): SecureEdge, MediServe, FleetTrack (if the cheque can stretch).',
        interp: `<p>Match each target on geography, sector, ownership situation and cheque size. MediServe fits Fund 1 best (founder retiring, fragmented market, roll-up). Atlas and GreenScape fit Fund 2's industrial and services focus with founder exits. SecureEdge is the natural Fund 3 platform ($16m EBITDA supports a large equity cheque); FleetTrack is attractive but small for a $75m minimum cheque.</p>` },
      { q: `${tag('Apply Screening Template.')}You have a one-page teaser with high-level numbers for a target. Using your template, decide: pursue or pass, and write 3 diligence questions. 60-second pitches: whether you would pursue or pass.`, mk: 'Session 9 deck, slides 7–8',
        thesis: 'Example: pursue FleetTrack (40% growth, 90% gross margin, low capex, low churn); pass on Atlas Lift & Crane for a growth fund (6% growth, capex 35% of EBITDA, so only about 65% of EBITDA converts to cash).',
        work: `Cash conversion ≈ 1 − capex % of EBITDA
FleetTrack  low capex → most of $5m EBITDA is cash;   growth 40%
Atlas       1 − 35% = 65% → $13.8m × 65% ≈ $9.0m;   growth 6%
VetPro      1 − 3% = 97% → $6.8m × 97% ≈ $6.6m;     growth 10%`,
        interp: `<p><b>FleetTrack diligence questions:</b> How is ARR split by customer, and what is net revenue retention? Is the $5m EBITDA estimate after capitalised development? Can the founder's partial exit be structured without losing key product people?</p><p>Screen on EBITDA size and margin, growth, cash conversion, ownership situation, fragmentation and position, and exit potential.</p>` },
      { q: `${tag('Value creation drill.')}Each team picks one acquired company. Use the list of potential initiatives being handed out. Pick 3–4 initiatives and estimate impact on EBITDA.`, mk: 'Session 9 deck, slides 9–10',
        thesis: 'Example for BrewCo (£35m revenue, £6.3m EBITDA): pricing optimisation, SG&A reduction, channel expansion and supply chain savings at their midpoints add about 23.5%, lifting EBITDA to about £7.8m for roughly £1.8m of cost.',
        work: `Midpoints: pricing +5.5%, SG&A +7.5%, channel +5%, supply chain +5.5% = <b>+23.5%</b>
New EBITDA = 6.3 × 1.235 = <b>£7.78m</b> (+£1.48m)
Costs: pricing ~0.5% × 35 = 0.18; SG&A 1.5% × 6.3 = 0.09 (one-off)
       channel 3% × 35 = 1.05; supply chain ~1.25% × 35 = 0.44 → ≈ £1.8m`,
        interp: `<p>State the midpoint and the base for each estimate. Prefer levers with low cost and high certainty (pricing, SG&amp;A, supply chain) before costly ones (channel expansion, add-ons).</p>` },
      { q: `${tag('List the following metrics (15 min).')}Entry assumptions: purchase price (EV), EBITDA at entry, debt &amp; equity financing at entry split (assume 50/50). Exit assumptions: exit year, EBITDA at exit, exit multiple, debt outstanding at exit (assume 50% of debt paid down), EV at exit. …Then calculate: Equity Proceeds at Exit (Enterprise Value − Debt), Equity Multiple (Equity Proceeds / Equity Invested), IRR %.`, mk: 'Session 9 deck, slide 14 · worksheet sample',
        thesis: 'Using the filled worksheet: equity grows from £60m to £240m, a 4.0× multiple and about 32% IRR over five years.',
        work: `Entry multiple = 160 ÷ 20 = <b>8.0×</b>
Exit EV = 30 × 10 = <b>£300m</b>
Equity proceeds = EV − debt = 300 − 60 = <b>£240m</b>
MOIC = 240 ÷ 60 = <b>4.0×</b>
IRR = 4.0^(1/5) − 1 = <b>31.95% ≈ 32%</b>
(With the slide's 50/50 split: debt 80, equity 80; debt at exit 40 → equity 260, MOIC 3.25×, IRR 26.6%)`,
        full: ['Equity = EV − debt at both ends', 'IRR from MOIC with the right exponent'], trap: ['Divides exit EV by entry EV (ignores debt)', 'IRR = (MOIC − 1) ÷ 5 = 60%'] },
      { q: `${tag('Did you create value? (30 min)')}Estimate how much of your Equity multiple increase came from Leverage vs. EBITDA expansion vs. Multiple increase.`, mk: 'Session 9 deck, slide 15',
        thesis: 'Of the £180m gain, £80m (44%) came from EBITDA growth, £60m (33%) from multiple expansion and £40m (22%) from paying down debt. Only the £80m reflects a better business.',
        work: `EBITDA growth   = (30 − 20) × entry multiple 8  = <b>£80m</b>
Multiple change = (10 − 8) × exit EBITDA 30     = <b>£60m</b>
Deleveraging    = debt 100 − 60                   = <b>£40m</b>
Check: 60 + 80 + 60 + 40 = £240m ✓`,
        full: ['Bridge adds back to equity out', 'Labels which part management controls'], trap: ['Splits the gain in proportion to EV'] },
      { q: `${tag("Let's play with some scenarios.")}(1) All equity scenario, no EBITDA multiple increase, only EBITDA expansion. (2) All equity scenario, EBITDA multiple increase of 5x, no EBITDA expansion. (3) 80% debt, 20% equity, debt paid down 50% over 5 years, no EBITDA multiple increase, no EBITDA expansion.`, mk: 'Session 9 deck, slide 15',
        thesis: 'Leverage alone triples equity (3.0×, 24.6% IRR) without improving anything; EBITDA growth alone gives 1.5× (8.4%); a 5-turn re-rating gives 1.6× (10.2%).',
        work: `(1) Equity 160; exit EV 30 × 8 = 240; MOIC <b>1.50×</b>; IRR <b>8.4%</b>
(2) Equity 160; exit EV 20 × 13 = 260; MOIC <b>1.63×</b>; IRR <b>10.2%</b>
(3) Debt 128, equity 32; exit EV 20 × 8 = 160; debt 64; equity 96
    MOIC 96 ÷ 32 = <b>3.0×</b>; IRR <b>24.6%</b>`,
        full: ['All three computed', 'Connects scenario 3 to risk'], trap: ['Concludes "use more debt"'] },
      { q: `${tag("Why don't we use only financial engineering?")}`, mk: 'Session 9 deck, slide 16',
        thesis: 'Because leverage magnifies losses as much as gains: more debt means higher interest and less resilience, and breaching covenants can force a restructuring that wipes out equity even when the business is fundamentally OK.',
        interp: `<p>Sustainable returns come from the operating levers on the menu (pricing, SG&amp;A, supply chain, add-ons, management). With higher rates, investors now expect operational value creation (Session 1 reading).</p>` }
    ],
    theatre: [
      { cap: 'Entry: £160m for £20m of EBITDA, funded £100m debt and £60m equity.', lit: [[5, 0, 1], [5, 1, 1], [5, 2, 1], [5, 3, 1]], l: [['Entry multiple = 160 ÷ 20 = 8×']] },
      { cap: 'Exit: £30m EBITDA at 10× gives £300m. Subtract the £60m of debt still owed.', lit: [[6, 1, 1], [6, 2, 1], [6, 3, 1], [6, 4, 1]], l: [['Exit EV = 300; equity = 240'], ['MOIC 4.0×; IRR ≈ 32%', 'v']] },
      { cap: 'Where did £180m come from? First, the better business, valued at the entry multiple.', lit: [[5, 1, 1], [6, 1, 1]], l: [['Bridge', 'h'], ['EBITDA growth: (30 − 20) × 8 = £80m']] },
      { cap: 'Then the higher multiple on exit EBITDA. The timing table shows the market multiple changes with the exit year.', lit: [[6, 2, 1], [4, 1, 1]], l: [['Multiple: (10 − 8) × 30 = £60m']] },
      { cap: 'Then the debt the company paid down from its own cash.', lit: [[5, 2, 1], [6, 3, 1]], l: [['Deleveraging: 100 − 60 = £40m'], ['Only £80m of £180m is a better business', 'x']] }
    ]
  };

  /* ===================== Session 10: AlphaCare ===================== */
  C.s10 = {
    id: 's10', title: "Case: AlphaCare's UK Expansion Decision", src: 'Session 10 case document · £',
    brief: `<h4>Case Situation</h4>
<p>It is September 2026. AlphaCare Early Learning, one of Australia's fastest-growing childcare operators, has built a network of 85 centers across Australia over the last 15 years. The company operates premium-to-mid-market nurseries serving children aged 0–5 and has a reputation for strong educational outcomes, high occupancy rates and disciplined financial management.</p>
<p>After reviewing North America, Europe and Asia, management has identified the United Kingdom as the most attractive market. Demand has increased as labour-force participation among parents rises and the government has expanded funded childcare support. The market remains fragmented, with thousands of independent nurseries alongside a small number of national chains. But the sector is heavily regulated, staff shortages have increased labour costs, and operators debate whether government funding covers the true cost of care. Several well-known chains have struggled to maintain margins despite growing demand.</p>
<p>CEO Emma Richardson: <i>"The UK appears to be a large and growing market, but attractive demand does not automatically translate into attractive returns. We need to determine not only whether to enter, but how to enter."</i> The Board has approved up to £50 million.</p>
<div class="tw"><table><thead><tr><th>Option</th><th>Advantages</th><th>Challenges</th></tr></thead><tbody>
<tr><td><b>Option 1: Build a New Network</b> (wholly owned UK subsidiary; new nurseries from the ground up)</td><td>Full operational control; ability to implement AlphaCare's operating model; highest long-term value creation potential</td><td>Requires time to secure sites and licenses; centers may take several years to reach target occupancy; largest execution risk</td></tr>
<tr><td><b>Option 2: Acquire an Existing Operator</b> (regional UK chain with ~25 locations)</td><td>Immediate market presence; existing customer base and workforce; faster route to scale</td><td>High purchase price; potential integration issues; legacy systems and processes</td></tr>
<tr><td><b>Option 3: Franchise-Based Expansion</b></td><td>Lowest capital requirement; fastest geographic expansion; reduced operational exposure</td><td>Lower returns per site; less control over service quality; brand reputation depends on franchisees</td></tr></tbody></table></div>
<h4>The CEO's Challenge</h4>
<p>Management has six weeks to prepare a recommendation. The Board has asked four questions: (1) Is the UK childcare market attractive enough to justify entry? (2) Which entry strategy creates the greatest shareholder value? (3) What risks could undermine success? (4) Should AlphaCare invest the full £50 million or pursue a more limited entry strategy?</p>
<p><b>Your Role:</b> You are part of AlphaCare's Strategic Planning Team. Prepare a recommendation for the Board regarding whether AlphaCare should enter the UK market and, if so, which entry strategy it should pursue.</p>`,
    ex: [
      { t: 'Exhibit 1: UK Childcare Market Overview (2026): Market Size & Growth', head: ['Metric', '2021', '2026'], rows: [['UK Childcare Market Value (£bn)', '5.8', '7.2'], ["Children in Formal Childcare ('000)", '1,480', '1,720'], ['Working Mothers Participation Rate', '72%', '77%']] },
      { t: 'Exhibit 1: Market Structure', head: ['Operator Type', 'Share of Nurseries'], rows: [['Independent Single-Site Operators', '65%'], ['Small Regional Chains (2–10 sites)', '25%'], ['Large Chains (10+ sites)', '10%']] },
      { t: 'Exhibit 1: Largest Competitors', head: ['Operator', 'Number of Sites'], rows: [['Bright Horizons', '300'], ['Busy Bees', '390'], ['Kids Planet', '220'], ['Grandir', '80'], ['Monkey Puzzle (Franchise)', '75'], ['All Others', '12,000+']] },
      { t: 'Exhibit 1: Demand Drivers', head: ['Positive Factors', 'Challenges'], rows: [['Government expansion of funded childcare hours', 'Staff shortages and wage inflation'], ['Rising participation of working parents', 'Strict regulatory requirements'], ['Increasing demand for full-day childcare', 'Rising occupancy costs and rents'], ['Strong population growth in major urban areas', 'Pressure on profitability from government-funded places']] },
      { t: 'Exhibit 1: Regional Market Growth', head: ['Region', 'Demand Growth (Next 5 Years)'], rows: [['London & South East', 'High'], ['South West', 'Medium'], ['East of England', 'High'], ['Midlands', 'Medium'], ['North England', 'Medium'], ['Scotland & Wales', 'Low']] },
      { t: 'Exhibit 2: Economics of a Typical UK Nursery: Operating Economics (Per Nursery)', head: ['Metric', 'Value'], rows: [['Licensed Capacity', '90 children'], ['Target Occupancy', '85%'], ['Average Enrolled Children', '77'], ['Average Annual Revenue per Child', '£14,000'], ['Annual Revenue', '£1.08M']] },
      { t: 'Exhibit 2: Annual Operating Costs', head: ['Cost Category', '% of Revenue'], rows: [['Labor', '62%'], ['Facility Rent & Utilities', '15%'], ['Food & Supplies', '6%'], ['Marketing & Administration', '5%'], ['Other Costs', '3%'], ['Total Operating Costs', '91%']] },
      { t: 'Exhibit 2: Nursery-Level Profitability', head: ['Metric', 'Value'], rows: [['Revenue', '£1.08M'], ['Operating Costs', '£0.98M'], ['EBITDA', '£0.10M'], ['EBITDA Margin', '9%']] },
      { t: 'Exhibit 2: Occupancy Sensitivity', head: ['Occupancy', 'EBITDA Margin'], rows: [['70%', '2%'], ['75%', '5%'], ['80%', '7%'], ['85%', '9%'], ['90%', '12%'], ['95%', '15%']] },
      { t: 'Exhibit 2: Build Economics', head: ['Item', 'Value'], rows: [['Development Cost per Nursery', '£2.5M'], ['Time to Open', '12 Months'], ['Time to Reach Target Occupancy', '3 Years'], ['Expected Useful Life', '20+ Years']] },
      { t: 'Exhibit 3: Evaluation of Market Entry Options: Summary Comparison', head: ['Metric', 'Build New Nurseries', 'Acquire Regional Chain', 'Franchise Model'], rows: [['Initial Investment', '£50M', '£50M', '£10M'], ['Sites at Year 5', '20', '25', '50'], ['Time to Market', 'Slow (12–24 months)', 'Immediate', 'Fast'], ['Operational Control', 'High', 'Medium', 'Low'], ['Brand Control', 'High', 'Medium', 'Low'], ['Integration Risk', 'Low', 'High', 'Low'], ['Execution Risk', 'High', 'Medium', 'Medium'], ['Scalability', 'Medium', 'Medium', 'High']] },
      { t: 'Exhibit 3: Financial Projection (Year 5)', head: ['Metric', 'Build', 'Acquire', 'Franchise'], rows: [['Revenue', '£24M', '£33M', '£7M'], ['EBITDA', '£3.0M', '£4.6M', '£2.1M'], ['EBITDA Margin', '12.5%', '14.0%', '30.0%'], ['Estimated NPV', '£8M', '£12M', '£6M'], ['Estimated IRR', '12%', '18%', '22%'], ['Payback Period', '8 Years', '6 Years', '4 Years']] },
      { t: 'Exhibit 3: Key Advantages and Key Risks', head: ['Option', 'Key Advantages', 'Key Risks'], rows: [['Build', 'Full control over operations and quality; purpose-built facilities; strong long-term strategic position', 'Slow occupancy ramp-up; construction and licensing delays; significant capital at risk'], ['Acquire', 'Immediate scale and occupancy; existing workforce and customer base; fastest path to meaningful market share', 'Cultural integration challenges; potential overpayment; legacy operational issues'], ['Franchise', 'Lowest capital requirement; rapid geographic expansion; highest return on invested capital', 'Inconsistent customer experience; lower control over service quality; brand reputation dependent on franchisees']] },
      { t: 'Exhibit 3: Additional Information: ~30% probability that labor costs increase by a further 5 percentage points over the next three years. Estimated impact if this occurs:', head: ['Impact on EBITDA', 'Build', 'Acquire', 'Franchise'], rows: [['EBITDA Reduction', '-25%', '-20%', '-10%']] }
    ],
    qs: [
      { q: `${tag('Exhibit 1, CEO Discussion Question 1.')}Is the market attractive enough to enter?`, mk: 'Exhibit 1',
        thesis: 'Yes on demand, but only selectively on returns: the market is growing (£5.8bn → £7.2bn, about 4.4% a year) and fragmented, but a typical nursery earns just 9% EBITDA and is highly sensitive to occupancy and wages.',
        work: `Market CAGR 2021–26 = (7.2 ÷ 5.8)^(1/5) − 1 = <b>4.4%</b>
Children in formal care: 1,480k → 1,720k (+16%)
Nursery: 90 × 85% ≈ 77 children × £14,000 = £1.08m revenue; 9% EBITDA ≈ <b>£0.10m</b>`,
        interp: `<p>Separate demand attractiveness from return attractiveness. Demand drivers are strong (funded hours, working parents), but labour is 62% of revenue, staff are scarce and funded places squeeze fees.</p>`,
        full: ['Separates market attractiveness from return attractiveness', 'Uses the growth and nursery economics'], trap: ['"Big growing market, so enter"'] },
      { q: `${tag('Exhibit 1, CEO Discussion Question 2.')}Does fragmentation represent an opportunity or threat?`, mk: 'Exhibit 1',
        thesis: 'Mainly an opportunity: 65% of nurseries are single-site independents and only 10% are large chains, so a disciplined operator can gain share and scale benefits (hiring, training, procurement) or consolidate by acquisition.',
        interp: `<p>The threat side: fragmentation also signals low barriers to entry and local price competition, and the large chains (Busy Bees 390 sites, Bright Horizons 300) already have scale.</p>` },
      { q: `${tag('Exhibit 1, CEO Discussion Question 3.')}Which regions should AlphaCare prioritize?`, mk: 'Exhibit 1',
        thesis: 'London & South East and East of England (both "High" demand growth), where premium fees and urban population growth support high occupancy; Scotland & Wales last (Low).',
        interp: `<p>Watch the trade-off: the high-growth regions also have the highest rents and wages, so check fee levels against the 62% labour and 15% rent cost lines.</p>` },
      { q: `${tag('Exhibit 1, CEO Discussion Question 4.')}What are the biggest risks to profitability?`, mk: 'Exhibit 1',
        thesis: 'Staff shortages and wage inflation first (labour is 62% of revenue), then occupancy below target, rising rents, regulation, and fee pressure from government-funded places.' },
      { q: `${tag('Exhibit 1, CEO Discussion Question 5.')}Would you rather compete against large chains or independent operators?`, mk: 'Exhibit 1',
        thesis: 'Against independents: they lack scale in hiring, training, systems and marketing, and they hold 65% of sites. Large chains have the same scale advantages AlphaCare would bring.' },
      { q: `${tag('Exhibit 2, Discussion Question 1.')}Does a 9% EBITDA margin seem attractive?`, mk: 'Exhibit 2',
        thesis: 'Not on its own: £0.10m of EBITDA on a £2.5m build cost is about a 3.9% pre-tax return once a new nursery is full, and it takes three years to fill.',
        work: `EBITDA = £1.08m × 9% ≈ <b>£0.097m</b>
EBITDA ÷ development cost = 0.097 ÷ 2.5 = <b>3.9%</b>` },
      { q: `${tag('Exhibit 2, Discussion Question 2.')}What does the occupancy sensitivity tell you about operational risk?`, mk: 'Exhibit 2',
        thesis: 'Operating leverage is high: every 5 points of occupancy moves margin by 2–3 points, because labour is largely fixed by staff-to-child ratios. The business lives or dies on occupancy.' },
      { q: `${tag('Exhibit 2, Discussion Question 3.')}Is labor cost the biggest threat to profitability?`, mk: 'Exhibit 2',
        thesis: 'Yes. Labour is 62% of revenue, so a 5-point rise in the labour cost ratio would cut the 9% margin to about 4%, and the case puts a 30% probability on exactly that.' },
      { q: `${tag('Exhibit 2, Discussion Question 4.')}If occupancy falls from 85% to 75%, how significant is the impact?`, mk: 'Exhibit 2', neg: true,
        thesis: 'Very significant: margin falls from 9% to 5% and EBITDA roughly halves (−51%), from about £0.097m to £0.047m.',
        work: `85%: 76.5 children × £14,000 = £1.071m × 9% = <b>£0.096m</b>
75%: 67.5 children × £14,000 = £0.945m × 5% = <b>£0.047m</b>  (−51%)` },
      { q: `${tag('Exhibit 2, Discussion Question 5.')}Would these economics make you more or less interested in building new nurseries?`, mk: 'Exhibit 2',
        thesis: 'Less: a 3.9% EBITDA return on build cost, a 12-month build and a 3-year fill put a lot of capital at risk before any return. Buying sites that are already full avoids the ramp-up.' },
      { q: `${tag('Exhibit 3, Discussion Question 1.')}Which option creates the most shareholder value?`, mk: 'Exhibit 3',
        thesis: 'Acquire: the highest NPV (£12m), and it remains highest after the labour-shock risk is weighted in.',
        work: `                NPV     NPV per £   Y5 EBITDA ÷ inv   Expected Y5 EBITDA (30% shock)
Build           £8m     0.16        6.0%              3.0 × (1 − 0.3 × 25%) = 2.78
Acquire         <b>£12m</b>    0.24        9.2%              4.6 × (1 − 0.3 × 20%) = <b>4.32</b>
Franchise       £6m     <b>0.60</b>        21.0%             2.1 × (1 − 0.3 × 10%) = 2.04`,
        full: ['Uses NPV for value', 'Weights the labour shock'], trap: ['Picks franchise on IRR alone'] },
      { q: `${tag('Exhibit 3, Discussion Question 2.')}Which financial metric should matter most: NPV, IRR, or payback?`, mk: 'Exhibit 3',
        thesis: 'NPV, because the options are mutually exclusive uses of the same budget and NPV measures value created in pounds. IRR ranks franchise first only because it is small and fast; payback ignores everything after year 4–8.' },
      { q: `${tag('Exhibit 3, Discussion Question 3.')}Is the acquisition premium justified by faster scale?`, mk: 'Exhibit 3',
        thesis: 'On the numbers, yes: for the same £50m, Acquire beats Build by £4m of NPV and pays back two years sooner. But its Year-5 14% margin implies about 92% occupancy (vs the 85% target), so the premium is justified only if diligence confirms occupancy and staffing.' },
      { q: `${tag('Exhibit 3, Discussion Question 4.')}How important is operational control in childcare?`, mk: 'Exhibit 3',
        thesis: 'Very: safety, regulatory inspection ratings and educational outcomes are the brand. Weak control (franchise) risks one bad site damaging the whole brand, which weighs against the highest-IRR option.' },
      { q: `${tag('Exhibit 3, Discussion Question 5.')}If you were the CEO, where would you invest the £50M?`, mk: 'Exhibit 3',
        thesis: 'Acquire the regional chain (£50m), but stage the commitment: price the deal on today\'s occupancy, use an earn-out or retention package for site managers, and treat franchising as a later, capital-light extension once the UK operating model is proven.',
        interp: `<ul><li>Due diligence focus: occupancy by site, staff turnover and wage rates, regulatory ratings, lease terms.</li><li>Labour shock (30% chance of +5 points) cuts Acquire's EBITDA 20%: protect with training academies and retention pay, and stress-test NPV at 75–80% occupancy.</li><li>KPIs: occupancy, staff-to-child ratio and turnover, fee per child, EBITDA per site, inspection ratings, parent NPS.</li><li>A strong alternative answer: franchise (£10m) plus a smaller build programme, if control can be secured through tight franchise standards. Any answer must justify the trade-off between value (NPV), return (IRR) and control.</li></ul>`,
        full: ['Clear decision on the £50m', 'Concrete risk controls tied to the case data', 'KPIs'], trap: ['No recommendation on how much to invest'] },
      { q: `${tag("The Board's four questions (the case deliverable).")}(1) Is the UK childcare market attractive enough to justify entry? (2) Which entry strategy creates the greatest shareholder value? (3) What risks could undermine success? (4) Should AlphaCare invest the full £50 million or pursue a more limited entry strategy?`, mk: "The CEO's Challenge",
        thesis: '(1) Attractive on demand, thin on returns: enter selectively. (2) Acquire (NPV £12m). (3) Labour cost and staff shortages, occupancy below plan, overpaying, integration, regulation. (4) Commit to the acquisition, staged with deal protections; add franchising later.',
        interp: `<p>Answer in the Board's order, verdict first for each, using the exhibit numbers above. Close with the KPIs the Board should see in the first 12 months.</p>` }
    ]
  };

  /* ===================== Session 11: Brewster ===================== */
  C.s11 = {
    id: 's11', title: 'Brewster Coffee Co. – Brewing for Growth (M&A Case Study)', src: 'Session 11 case document + Brewster Coffee.xlsx (Sessions 11 and 12 sheets) · £m',
    brief: `<h4>Background</h4>
<p>Brewster Coffee Co., a 230-store UK specialty coffee chain, has reached maturity in its domestic market. Management now seeks international growth and is evaluating two paths:</p>
<ul><li><b>Build:</b> Launch Brewster-owned 'micro-roaster' cafés in select European cities.</li><li><b>Buy:</b> Acquire BeanCraft, a 45-store Dutch artisanal café brand known for sustainability and premium coffee.</li></ul>
<p>The company has engaged your consulting team to determine which path, Build or Buy, creates greater strategic and financial value.</p>`,
    ex: [
      { t: 'Acquisition and Financial Assumptions', head: ['Item', 'Value'], rows: [['Inorganic option: Purchase Price', '£65m (10.8× EBITDA)'], ['Inorganic option: Integration Cost', '£5m (one-time, Year 1)'], ['Organic Build Option', '20 new stores over 2 years, £15m upfront investment'], ['Organic Build Option: target', 'Reaching £50m revenue by Year 5 with 9% EBITDA margin'], ['Discount Rate (WACC)', '8%']] },
      { t: 'Brewster Coffee.xlsx · Sessions 11 · PnL: P&L (£m)', head: ['Year', '2022', '2023', '2024'], rows: [['Revenue', '220', '250', '265'], ['Cost of Goods Sold', '75', '90', '100'], ['Labor Costs', '55', '70', '82'], ['Rent & Utilities', '40', '46', '52'], ['Marketing & Loyalty Programs', '10', '12', '14'], ['Other Operating Expenses', '12', '13', '14'], ['Operating Profit', '28', '19', '3']] },
      { t: 'Sessions 11 · Op. Metrics', head: ['Year', 'Opening Stores', 'Closing Stores', 'Avg Transactions per Store per Month', 'Total Revenue (£m)'], rows: [['2022', '170', '190', '11,000', '220'], ['2023', '190', '210', '10,800', '250'], ['2024', '210', '230', '10,600', '265']] },
      { t: 'Sessions 12 · Synergies: FY2025 P&L (£m)', head: ['Line Item', 'Brewster Coffee Co.', 'BeanCraft', 'Synergy Potential / Notes'], rows: [['Revenue', '265', '55', '—'], ['Cost of Goods Sold (COGS)', '100', '18', '2–3% procurement savings on beans, milk, packaging'], ['Gross Profit', '165', '37', '—'], ['Labor Costs', '82', '13', 'Limited synergy — localized labor markets'], ['Rent & Utilities', '52', '8.5', 'Limited synergy — location dependent'], ['Marketing Expenses', '14', '3.5', '—'], ['• Brand Advertising (TV, Print, OOH)', '4.5', '0.8', '30% synergy — consolidate creative agencies'], ['• Digital & Social Media', '3.5', '1.0', '40% synergy — centralized campaigns'], ['• Local Store Promotions', '3.0', '1.0', 'Minimal synergy — must stay local'], ['• Loyalty Programs / CRM', '3.0', '0.7', 'Moderate synergy — shared platform possible'], ['G&A / Overheads', '14', '4.4', '—'], ['• Finance & Accounting', '7.0', '3.0', '50% synergy — merged corporate function'], ['• HR & Training', '2.5', '0.5', '40% synergy — shared recruitment & L&D'], ['• IT & Systems', '2.0', '0.4', '30% synergy — shared POS & data platforms'], ['• Procurement & Logistics', '2.5', '0.5', '40% synergy — joint sourcing & warehousing'], ['Operating Profit (EBITDA)', '3.0', '7.6', '—'], ['EBITDA Margin', '1.1%', '13.8%', '—']] }
    ],
    qs: [
      { q: `${tag('Session 11 workbook (PnL and Op. Metrics sheets).')}What is happening to Brewster's own business?`, mk: 'Sessions 11 sheets', neg: true,
        thesis: "Brewster's core is in trouble: operating margin collapsed from 12.7% to 1.1% as store traffic fell and costs rose faster than revenue. It is expanding a business whose unit economics are deteriorating.",
        work: `                    2022    2023    2024
Operating margin    12.7%   7.6%    <b>1.1%</b>
COGS % revenue      34.1%   36.0%   37.7%
Labour % revenue    25.0%   28.0%   <b>30.9%</b>
Rent % revenue      18.2%   18.4%   19.6%
Revenue per store*  £1.22m  £1.25m  £1.20m   (*average of opening and closing stores)
Average ticket**    £9.26   £9.65   £9.47    (**revenue ÷ (avg stores × transactions × 12))
Transactions per store per month: 11,000 → 10,600 (−3.6%)`,
        interp: `<p>New stores are cannibalising or under-performing (traffic per store down), and wage, input and rent inflation are not being passed on in price. Fix the core first: pricing, labour scheduling, procurement, and a pause on new UK stores. £3m of operating profit cannot carry a £70m acquisition.</p>`,
        full: ['Ratios by year', 'Separates traffic (volume) from ticket (price)', 'Links to the deal decision'], trap: ['Jumps straight to build vs buy'] },
      { q: `${tag('Session 12 workbook (Synergies sheet).')}Estimate the synergies from combining Brewster and BeanCraft. What is the most Brewster should pay?`, mk: 'Sessions 12 sheet',
        thesis: 'About £5.8m a year of cost synergies, worth roughly £72m as a perpetuity at 8%. On BeanCraft\'s £7.6m EBITDA the £65m price is 8.6× (not the 10.8× stated), and paying £70m all-in leaves little margin for synergies that fail to arrive.',
        work: `Synergy % applied to BeanCraft's duplicated cost; procurement to combined COGS:
Brand advertising   0.8 × 30% = 0.24      Finance   3.0 × 50% = 1.50
Digital             1.0 × 40% = 0.40      HR        0.5 × 40% = 0.20
Loyalty (25% assumed) 0.7 × 25% = 0.18    IT        0.4 × 30% = 0.12
Procurement & log.  0.5 × 40% = 0.20      COGS (100 + 18) × 2.5% = 2.95
Total ≈ <b>£5.8m a year</b>
PV as a perpetuity = 5.8 ÷ 8% ≈ <b>£72m</b> (pre-tax; take-up risk not included)
Price check: 65 ÷ 7.6 = <b>8.6×</b> EBITDA; the case's "10.8×" implies £6.0m EBITDA
Max price = standalone value + PV(synergies) − integration (£5m)`,
        interp: `<p>Most synergies are back-office and procurement (reliable); store labour and rent offer little (local markets). Pay for synergies you control, not for revenue synergies you hope for. State which EBITDA you use, since the case and workbook differ.</p>`,
        full: ['States the base each % applies to', 'Values synergies vs premium and integration cost', 'Flags the 10.8× vs £7.6m inconsistency'], trap: ['Applies % to combined costs (≈£15m, implausible)', 'Ignores integration costs'] },
      { q: `${tag('Case question.')}Determine which path, Build or Buy, creates greater strategic and financial value.`, mk: 'Case document',
        thesis: 'Fix the core first, then build small. Build costs £15m for £4.5m of Year-5 EBITDA (3.3× investment) vs buy at £70m for about £13.4m including synergies (5.2×), but buying while your own margin is 1% concentrates risk.',
        work: `Build: 15 ÷ (50 × 9% = 4.5) = <b>3.3×</b> EBITDA (by Year 5, slow ramp)
Buy:   70 ÷ (7.6 + 5.8 = 13.4) = <b>5.2×</b> EBITDA (immediate, if synergies land)
Buy without synergies: 70 ÷ 7.6 = 9.2×`,
        interp: `<ul><li><b>Buy</b> gives immediate scale, a sustainability-led premium brand and capability Brewster lacks; risks are culture, integration, overpaying, and financing it from a weak P&amp;L.</li><li><b>Build</b> is cheaper per £ of EBITDA and keeps control, but is slow and repeats Brewster's current problem (new stores with falling traffic) in unfamiliar markets.</li><li>Either answer can score if it uses: the core diagnosis, capital per £ of EBITDA, synergy value vs premium, time to scale, and execution risk. KPIs: same-store transactions, labour %, synergy capture vs plan, store payback.</li></ul>`,
        full: ['Compares capital per £ of EBITDA', 'Connects recommendation to the core diagnosis', 'Gives conditions under which the other choice wins'], trap: ['Picks buy because BeanCraft has higher margins, ignoring price'] }
    ]
  };

  /* ===================== Session 12: ServeQuick ===================== */
  C.s12 = {
    id: 's12', title: 'ServeQuick Technologies — Customer Service Automation Programme', src: 'Session 12 case document + deck · Digital Transformation · £',
    brief: `<h4>Background</h4>
<p>ServeQuick Technologies is a UK-based B2B software company providing workflow management tools to mid-size professional services firms. Revenue: £42 million. EBIT margin: 18%. WACC: 12%. Tax rate: 25%.</p>
<p>ServeQuick's customer support team handles 180,000 inbound contacts every year, a mix of phone calls, emails and live chats. Each contact currently costs £8.00 to handle (the variable cost per agent-handled contact, covering salary and benefits for the support team). Agents work standard business hours and quality varies depending on who answers.</p>
<p>The Head of Operations has proposed automating a large share of these contacts, first with a rule-based chatbot (Phase 1), then with an AI layer for more complex queries (Phase 2). The board wants to know whether automation creates value and which phases to approve.</p>
<p><b>Note on cost savings:</b> the £6.50 saving per automated contact is an avoidable variable cost. Actual cash savings arise from natural attrition (not replacing agents who leave) and avoided hiring as contact volumes grow. Redeployment of existing agents to higher-value tasks is a productivity and capacity benefit, not an automatic cost saving; it only reduces costs if total headcount is subsequently reduced.</p>
<p><b>Methodology:</b> ROIC uses after-tax NOPAT. Payback uses pre-tax net annual saving, measured from operational go-live. All calculations represent annualised steady-state benefits after go-live. The annual platform licence is an operating cost: deduct it from saving before calculating NOPAT. The one-time implementation cost is the capital investment.</p>
<p><b>Exhibit 1: Phase 1 — Chatbot.</b> A rule-based chatbot handles routine queries automatically (password resets, billing status, account FAQs). It follows fixed rules and gives the same answer every time. For anything it cannot handle, the contact is passed to a human agent.</p>
<p><b>Exhibit 2: Phase 2 — AI Layer.</b> An AI layer is added on top of the Phase 1 chatbot. It identifies patterns in past interactions and can resolve more complex queries (account changes, billing disputes, usage questions). It still escalates the most complex cases to a human agent. It requires good data, ongoing monitoring and human oversight to work well.</p>`,
    ex: [
      { t: 'Exhibit 1: Phase 1 — Chatbot', head: ['Item', 'Value', 'Note'], rows: [['Total annual contacts', '180,000', 'Current volume'], ['Contacts automated (Phase 1)', '65% = 117,000', 'Routine queries only'], ['Cost per automated contact', '£1.50', 'Platform usage per contact — excludes annual licence'], ['Cost per manual contact (now)', '£8.00', 'Variable cost per agent-handled contact'], ['Saving per automated contact', '£6.50', '£8.00 − £1.50'], ['Annual platform licence', '£180,000', 'Fixed annual cost — paid regardless of volume'], ['One-time implementation capital', '£1,200,000', 'Software, integration, training'], ['Expected go-live', 'Month 6', '6-month build and test']] },
      { t: 'Exhibit 2: Phase 2 — AI Layer', head: ['Item', 'Value', 'Note'], rows: [['Additional contacts automated', '17% = 30,600', 'Above Phase 1 — takes total to 82%'], ['Saving per additional automated contact', '£6.50', 'Same variable saving'], ['Additional gross saving', '£198,900', '30,600 × £6.50'], ['Incremental annual licence', '£120,000', 'AI layer — above Phase 1 licence'], ['One-time Phase 2 implementation capital', '£800,000', 'AI training, integration, testing'], ['Expected go-live', 'Month 12', 'Begins at Phase 1 go-live']] },
      { t: 'Exercise 3 table (to complete)', head: ['', 'No automation', 'Phase 1 only', 'Phase 1 + 2'], rows: [['Contacts automated', '0', '117,000', '147,600'], ['Cost per contact (avg)', '£8.00', '?', '?'], ['Net annual saving', '—', '?', '?'], ['ROIC', 'n/a', '?', '?'], ['Creates value? (ROIC vs WACC 12%)', '—', '?', '?']] }
    ],
    qs: [
      { q: `${tag('Exercise 1 — Phase 1: Does basic automation create value?')}Using Exhibit 1, calculate: (a) Gross annual saving = contacts automated × £6.50 (b) Net annual saving = gross saving − annual licence (c) Annual NOPAT = net saving × (1 − tax rate) (d) Automation ROIC = Annual NOPAT ÷ implementation capital (e) Payback = implementation capital ÷ net annual saving (pre-tax)`, mk: 'Case Exercise 1 · Deck Analytical Exercise 1',
        thesis: 'Phase 1 creates value: £580,500 net saving, ROIC 36.3% against a 12% WACC, payback about 2.1 years.',
        work: `(a) Gross saving = 117,000 × £6.50 = <b>£760,500</b>
(b) Net saving   = 760,500 − 180,000 licence = <b>£580,500</b>
(c) NOPAT        = 580,500 × (1 − 25%) = <b>£435,375</b>
(d) ROIC         = 435,375 ÷ 1,200,000 = <b>36.3%</b>  &gt; 12%
(e) Payback      = 1,200,000 ÷ 580,500 = <b>2.07 years</b> (pre-tax, from go-live)`,
        full: ['Deducts the licence before tax', 'Uses implementation as capital'], trap: ['Treats the licence as capital', 'Counts redeployment as a cash saving'] },
      { q: `${tag('Discussion Question 1.')}Does Phase 1 create value? What is the most important assumption in your calculation? What happens to ROIC if the chatbot only handles 50% of contacts instead of 65%?`, mk: 'Deck slide 13',
        thesis: 'Yes (36.3% vs 12%). The most important assumption is the automation rate, and whether savings become real cash. At 50% ROIC falls to 25.3%, still above WACC; ROIC = WACC needs about 31.8% automation.',
        work: `At 50%: 90,000 × 6.50 − 180,000 = £405,000 → NOPAT £303,750 → ROIC <b>25.3%</b>
ROIC = 12% needs NOPAT £144,000 → net £192,000 → gross £372,000 → 57,231 contacts = <b>31.8%</b>` },
      { q: `${tag('Exercise 2 — Phase 2: What happens when you add AI?')}Using Exhibit 2, calculate in this order: (a) Incremental net saving from Phase 2 alone (b) Marginal ROIC on Phase 2 = Phase 2 NOPAT ÷ £800,000 (c) Combined ROIC across Phase 1 + Phase 2 together. Why does the order matter? Calculate (b) before (c) and compare them.`, mk: 'Case Exercise 2 · Deck Analytical Exercise 2', neg: true,
        thesis: 'Phase 2 on its own earns 7.4%, below the 12% WACC; the combined 24.7% only looks good because Phase 1 carries it. That is why the order matters.',
        work: `(a) Phase 2 net saving = 198,900 − 120,000 = <b>£78,900</b>
(b) NOPAT = 78,900 × 0.75 = £59,175; marginal ROIC = 59,175 ÷ 800,000 = <b>7.4%</b>  &lt; 12% ✗
(c) Combined: net 580,500 + 78,900 = 659,400; NOPAT 494,550; capital 2.0m
    Combined ROIC = 494,550 ÷ 2,000,000 = <b>24.7%</b>
Phase 2 reaches 12% only if total automation ≥ <b>86.2%</b>`,
        full: ['Marginal before combined', 'Break-even automation rate'], trap: ['Approves on 24.7%'] },
      { q: `${tag('Discussion Question 2.')}Phase 2 marginal ROIC: 7.4% · WACC: 12% · Combined ROIC: 24.7%. Should ServeQuick add the AI layer? What does the marginal ROIC tell you that the combined ROIC hides?`, mk: 'Deck slide 15', neg: true,
        thesis: 'Not on these numbers: the AI layer destroys value on its own. The combined figure hides it because the strong Phase 1 return is averaged in.',
        interp: `<p>It may still be worth it for reasons outside the cost case (faster resolution, 24/7 service, lower churn). Quantify those, or negotiate the licence and implementation cost down, before approving.</p>` },
      { q: `${tag('Exercise 3 — What has automation changed?')}Complete the table using your answers from Exercises 1 and 2. Average cost per contact = (automated contacts × £1.50 + manual contacts × £8.00 + annual licence) ÷ 180,000`, mk: 'Case Exercise 3 · Deck Analytical Exercise 3',
        thesis: 'Average cost per contact falls from £8.00 to £4.78 (Phase 1) and £4.34 (Phase 1 + 2). Phase 1 creates value; Phase 2 does not on its own.',
        work: `                     No automation   Phase 1     Phase 1 + 2
Contacts automated   0               117,000     147,600
Avg cost per contact £8.00           <b>£4.78</b>       <b>£4.34</b>
Net annual saving    –               £580,500    £659,400
ROIC                 n/a             36.3%       24.7% (Phase 2 alone 7.4%)
Creates value?       –               Yes         Phase 2 no
Phase 1: (117,000 × 1.50 + 63,000 × 8 + 180,000) ÷ 180,000 = 859,500 ÷ 180,000 = 4.775
Both:    (147,600 × 1.50 + 32,400 × 8 + 300,000) ÷ 180,000 = 780,600 ÷ 180,000 = 4.337`,
        full: ['Correct average cost per contact including licence'], trap: ['Leaves out the licence in cost per contact'] },
      { q: `${tag('Discussion Question 3.')}Should ServeQuick invest in automation — and if so, which phases? How did automation change the economics compared to a pure human team? What is the one thing that could make this investment fail?`, mk: 'Deck slide 17',
        thesis: 'Approve Phase 1 now; hold Phase 2 until adoption data or a revenue benefit lifts its own return above 12%. Automation turned a variable cost into a mostly fixed one, so extra volume now costs little. The biggest failure risk: savings that never reach the P&L (headcount not reduced), or automating a bad process.',
        interp: `<p>Beyond cost: 24/7 availability, faster resolution, better retention, capacity to scale. Execution risks: poor data, no path to a human agent, weak governance. KPIs: automation rate, cost per contact, escalation rate, CSAT, agent headcount vs plan.</p>` }
    ],
    theatre: [
      { cap: 'Phase 1. Each automated contact saves £8.00 − £1.50.', lit: [[0, 1, 1], [0, 4, 1]], l: [['Phase 1', 'h'], ['Gross = 117,000 × 6.50 = £760,500']] },
      { cap: 'The licence is an operating cost: take it off before tax.', lit: [[0, 5, 1]], l: [['Net = 760,500 − 180,000 = £580,500'], ['NOPAT = 580,500 × 0.75 = £435,375']] },
      { cap: 'Implementation is the capital.', lit: [[0, 6, 1]], l: [['ROIC = 435,375 ÷ 1.2m = 36.3% > 12%', 'v'], ['Payback = 1.2m ÷ 580,500 = 2.1 yrs']] },
      { cap: 'Phase 2 on its own: 30,600 more contacts, a bigger licence, £800k more capital.', lit: [[1, 2, 1], [1, 3, 1], [1, 4, 1]], l: [['Phase 2 alone', 'h'], ['Net = 198,900 − 120,000 = £78,900'], ['ROIC = 59,175 ÷ 800,000 = 7.4% < 12%', 'x']] },
      { cap: 'Now blend them, and fill in the Exercise 3 table. The average looks fine because Phase 1 carries Phase 2.', lit: [[2, 1, 2], [2, 1, 3], [2, 3, 3]], l: [['Combined = 494,550 ÷ 2.0m = 24.7%'], ['Cost per contact: £8.00 → £4.78 → £4.34'], ['Approve Phase 1; hold Phase 2', 'v']] }
    ]
  };

  /* ===================== Session 13: NovaBite ===================== */
  C.s13 = {
    id: 's13', title: 'NovaBite Foods — New Product Portfolio', src: 'Session 13 case document + deck · Innovation & Disruption · ₹ crore',
    brief: `<h4>Background</h4>
<p>NovaBite Foods is an Indian packaged food company. Revenue: ₹800 crore. EBIT margin: 14%. WACC: 12%. Tax rate: 25%.</p>
<p>The company has been growing steadily in its core categories (salty snacks, biscuits and noodles) but faces increasing competition from both large FMCG players and direct-to-consumer startups. The board has asked the strategy team to identify new product opportunities that can sustain growth over the next five years.</p>
<p>The strategy team has identified three ideas. Each has a different investment requirement, risk profile and potential return. NovaBite has ₹30 crore of innovation budget available. The ideas are not all fundable simultaneously: the team must recommend a portfolio.</p>
<p><b>Methodology:</b> These exercises use simplified, undiscounted expected project value: net value in each scenario equals total cumulative NOPAT over the five-year project life minus the initial investment. Real investment decisions also account for the time value of money (NPV) and require ROIC to exceed WACC. Treat positive expected value as a useful starting point, not the only investment criterion.</p>
<p><b>Exhibit 1: Idea A — Premium Snack Range.</b> Premium, natural-ingredient snacks for urban consumers aged 25–40, using existing manufacturing with minor upgrades and NovaBite's existing retail distribution network.</p>
<p><b>Exhibit 2: Idea B — Health Drink Platform.</b> Fortified beverages in the fast-growing health drink category; needs new manufacturing capability and a different retail relationship (pharmacy and modern trade vs. general trade). Three scenarios are modelled on market adoption rate. <i>Note: Idea B does not carry a full write-off risk. Even in the downside scenario it generates ₹5 crore NOPAT, so the worst-case net loss is ₹10 crore — the same magnitude as Idea A's failure scenario, but with only a 25% probability of occurring compared to Idea A's 30%.</i></p>
<p><b>Exhibit 3: Idea C — Plant-Based Protein Range.</b> A new category for fitness-conscious consumers needing new ingredients, new manufacturing processes and significant consumer education; the market is nascent in India but growing rapidly. <i>Budget note: after funding Ideas A (₹10 crore) and B (₹15 crore), ₹5 crore remains, insufficient for the full ₹20 crore. The team is considering using the ₹5 crore for a structured pilot, the first stage of a staged investment; the remaining ₹15 crore would need a separate future budget allocation and board approval, released only if predefined pilot milestones are achieved.</i></p>`,
    ex: [
      { t: 'Exhibit 1: Idea A — Premium Snack Range', head: ['Item', 'Value', 'Note'], rows: [['Investment required', '₹10 crore', 'Product development, packaging, launch marketing'], ['Probability of success', '70%', 'Strong fit with existing capabilities and channel'], ['Total NOPAT if successful', '₹20 crore', 'Over 5 years — ₹4 crore per year'], ['Outcome if failure', 'Full write-off', 'Investment not recoverable — ₹10 crore loss']] },
      { t: 'Exhibit 2: Idea B — Health Drink Platform', head: ['Scenario', 'Probability', 'Total NOPAT (5 yrs)', 'Notes'], rows: [['Upside', '25%', '₹30 crore', 'Fast adoption — health trend accelerates'], ['Base', '50%', '₹18 crore', 'Moderate adoption — in line with plan'], ['Downside', '25%', '₹5 crore', 'Slow adoption — category stays niche']] },
      { t: 'Exhibit 2 (continued)', head: ['Item', 'Value'], rows: [['Investment required', '₹15 crore'], ['Worst-case net loss', '₹10 crore (downside NOPAT ₹5cr − ₹15cr investment)']] },
      { t: 'Exhibit 3: Idea C — Plant-Based Protein Range', head: ['Item', 'Value', 'Note'], rows: [['Full investment required', '₹20 crore', 'R&D, new manufacturing line, consumer marketing'], ['Probability of success', '20%', 'Unproven category — high execution risk'], ['Total NOPAT if successful', '₹75 crore', 'Over 5 years — large upside if category takes off'], ['Outcome if failure', 'Full write-off', 'Investment not recoverable — ₹20 crore loss']] }
    ],
    qs: [
      { q: `${tag('Exercise 1 — Idea A: Does the premium snack range create value?')}(a) Calculate the net value of Idea A in each scenario (success and failure) (b) Calculate the expected value of Idea A (c) Should NovaBite invest? At what success probability does Idea A break even?`, mk: 'Case Exercise 1 · Deck Analytical Exercise 1',
        thesis: 'EV = +₹4 crore: invest. Idea A breaks even at a 50% success probability; the case assumes 70%.',
        work: `(a) Success: 20 − 10 = +₹10 crore;  Failure: −₹10 crore
(b) EV = 0.7 × 10 + 0.3 × (−10) = 7 − 3 = <b>+₹4 crore</b>
(c) Break-even p: p × 20 = 10 → p = <b>50%</b>`, full: ['Net value, not gross NOPAT', 'Break-even p'], trap: ['EV = 0.7 × 20 = 14'] },
      { q: `${tag('Discussion Question 1.')}Does Idea A create value? What is the most important assumption — and how sensitive is EV to it? At what success probability does Idea A break even?`, mk: 'Deck slide 14',
        thesis: 'Yes (EV +₹4 crore). The key assumption is the 70% success probability: each 10 points of probability moves EV by ₹2 crore, and EV reaches zero at 50%.',
        work: `EV(p) = p × 10 + (1 − p) × (−10) = 20p − 10 → each +10 pts = +₹2 crore; EV = 0 at p = 50%` },
      { q: `${tag('Exercise 2 — Idea B: What does scenario analysis tell you?')}(a) Calculate the net value of Idea B in each of the three scenarios (b) Calculate the expected value of Idea B across all three scenarios (c) Compare Idea B to Idea A. Idea A has a higher expected value. Idea B has a lower probability of a worst-case outcome — though the same maximum loss of ₹10 crore. Which would you recommend — and why?`, mk: 'Case Exercise 2 · Deck Analytical Exercise 2',
        thesis: 'EV = +₹2.75 crore, below A\'s ₹4 crore. Both have the same worst case (−₹10 crore), but B reaches it only 25% of the time vs A\'s 30%.',
        work: `(a) Upside 30 − 15 = +15;  Base 18 − 15 = +3;  Downside 5 − 15 = −10
(b) EV = 0.25 × 15 + 0.5 × 3 + 0.25 × (−10) = 3.75 + 1.5 − 2.5 = <b>+₹2.75 crore</b>`,
        interp: `<p>(c) A wins on expected value and fits existing capabilities and channels (core). B needs new manufacturing and retail relationships (adjacent) but its three scenarios show a less binary risk. With budget for both, fund both; if only one, A on value, unless the board weights downside probability heavily.</p>`, full: ['Three-scenario EV', 'Compares risk shape, not just EV'], trap: ['Ignores that both have a −10 worst case'] },
      { q: `${tag('Discussion Question 2.')}Idea A has higher expected value. Idea B has a lower probability of a worst-case outcome — but the same maximum loss of ₹10 crore. Which would you fund? Idea B has three scenarios — not two. What does that tell you about how NovaBite modelled the risk? If you could only fund one — which would you choose, and why?`, mk: 'Deck slide 16',
        thesis: 'Fund both within the budget; if only one, Idea A (higher EV, better fit). Three scenarios mean NovaBite sees B\'s outcome as a range of adoption speeds rather than pass/fail: the risk is about how fast the category grows, not whether the product works.' },
      { q: `${tag('Exercise 3 — Idea C: High risk, high potential.')}(a) Calculate the net value of Idea C in each scenario (success and failure) (b) Calculate the expected value of Idea C at full investment (c) NovaBite has ₹5 crore remaining after funding A and B. Should it run a ₹5 crore pilot of Idea C, with the remaining ₹15 crore requiring a separate future budget allocation and board approval if milestones are met? Note: you do not have enough information to calculate the pilot's expected value. This is a qualitative judgement about the value of learning before committing.`, mk: 'Case Exercise 3 · Deck Analytical Exercise 3',
        thesis: 'At full investment C has EV −₹5 crore (break-even needs 26.7% success vs 20%). A ₹5 crore pilot is still worth considering: it caps the loss at ₹5 crore and buys information before the remaining ₹15 crore is committed.',
        work: `(a) Success 75 − 20 = +55;  failure −20
(b) EV = 0.2 × 55 + 0.8 × (−20) = 11 − 16 = <b>−₹5 crore</b>;  break-even p = 20 ÷ 75 = <b>26.7%</b>
Budget: A 10 + B 15 + pilot 5 = 30 ✓`,
        interp: `<p>(c) Before the pilot: write the hypothesis, the scale milestone (e.g. repeat purchase rate, unit cost at volume) and the stop rule.</p>`,
        full: ['Negative EV at full scale', 'Explains option value qualitatively', 'Milestones and stop rule'], trap: ['"Negative EV, never invest"', 'Invents pilot probabilities without saying so'] },
      { q: `${tag('Discussion Question 3.')}Idea C has negative EV at full investment. Does that mean NovaBite should never invest in it? The ₹5 crore pilot buys information — what specifically would NovaBite learn, and what milestones should trigger the remaining ₹15 crore? Which of the three ideas fits core, adjacent, or transformational in NovaBite's portfolio?`, mk: 'Deck slide 18',
        thesis: 'No: staging changes the bet. The pilot should test consumer acceptance (repeat purchase), price point, unit cost at scale and channel pull; release the ₹15 crore only if pre-set thresholds are met. A is core, B adjacent, C transformational: ₹10/15/5 crore = 33/50/17%, heavier on adjacent than the illustrative 70/20/10.' }
    ],
    theatre: [
      { cap: 'Idea A: net value is NOPAT minus the ₹10 crore investment.', lit: [[0, 0, 1], [0, 1, 1], [0, 2, 1]], l: [['A: +10 (70%) or −10 (30%)'], ['EV = 7 − 3 = +₹4 crore', 'v']] },
      { cap: 'Idea B: three scenarios on ₹15 crore.', lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2], [1, 2, 1], [1, 2, 2], [2, 0, 1]], l: [['B: +15, +3, −10'], ['EV = 3.75 + 1.5 − 2.5 = +₹2.75 crore']] },
      { cap: 'Idea C at full scale: a big prize, a small chance.', lit: [[3, 0, 1], [3, 1, 1], [3, 2, 1]], l: [['C: +55 (20%) or −20 (80%)'], ['EV = 11 − 16 = −₹5 crore', 'x'], ['Break-even p = 20 ÷ 75 = 26.7%']] },
      { cap: 'Budget: A + B + a ₹5 crore pilot of C = ₹30 crore. The pilot buys information before the other ₹15 crore.', l: [['Fund A and B; pilot C with stop rules', 'v']] }
    ]
  };

  /* ===================== Session 14: Measuring value creation ===================== */
  C.s14 = {
    id: 's14', title: 'Session 14: Measuring Value Creation — Illustrative Four-Company Benchmark Study', src: 'Session 14 case document + decks (both sections) · ₹ crore',
    brief: `<h4>The Situation</h4>
<p>Four illustrative Indian companies. Same financial year. Different sectors, business models and costs of capital. The board wants to know: <b>which of these companies created the most value for shareholders?</b> WACC is provided per company: do not use a single rate across all four.</p>
<p><b>Note on TSR:</b> ROIC is a current-year operating return. TSR is an annualised shareholder return measured over five years, including share price appreciation and reinvested dividends. They are different measures over different time periods.</p>`,
    ex: [
      { t: 'Exhibit 1 — Company Data', head: ['Company', 'Sector', 'Revenue (₹ crore)', 'NOPAT (₹ crore)', 'Invested Capital (₹ crore)', 'WACC', 'P/E (multiple)', '5-yr Annualised TSR'], rows: [['InfraCore', 'Infrastructure', '8,000', '640', '8,000', '10%', '12x', '8%'], ['SwiftRetail', 'Retail', '6,000', '180', '1,500', '12%', '22x', '22%'], ['PharmaNova', 'Pharma', '4,000', '720', '3,000', '11%', '18x', '14%'], ['DataFlow', 'Technology', '2,000', '300', '750', '13%', '35x', '35%']] },
      { t: 'Formulas', head: ['Formula', 'Expression'], rows: [['ROIC', 'NOPAT ÷ Invested Capital'], ['NOPAT Margin', 'NOPAT ÷ Revenue'], ['Capital Turns', 'Revenue ÷ Invested Capital'], ['Economic Profit', '(ROIC − WACC) × Invested Capital']] }
    ],
    qs: [
      { q: `${tag('Which metric — and why?')}CEO wants to know if this year's investments created value: ROIC or Economic Profit? Two companies in different industries — which created more value? ROIC or Economic Profit? Shareholder wants to know what return she received over five years: which metric? Bank at 18% ROIC, retailer at 18% ROIC: are they equally good? P/E falls from 30x to 20x: what might have changed?`, mk: 'Session 14 deck, slide 10',
        thesis: 'This year\'s investments: incremental ROIC vs WACC, with EP for the amount. Comparing companies across industries: EP (each with its own WACC). Five-year shareholder return: TSR. Same 18% ROIC is not equally good if WACC, risk or durability differ. A falling P/E means lower expectations for growth, duration of returns, or higher risk.' },
      { q: `${tag('Exercise 1 — ROIC (5 minutes).')}(a) Calculate ROIC for all four companies. Decompose into NOPAT margin × capital turns. (b) Rank by ROIC. Which company earns the highest rate? Which earns the lowest? (c) InfraCore has capital turns of 1.0x. What does that suggest about its business model?`, mk: 'Case Exercise 1 · Deck Analytical Exercise 1',
        thesis: 'ROIC ranking: DataFlow 40%, PharmaNova 24%, SwiftRetail 12%, InfraCore 8%. They get there by very different routes.',
        work: `(a)          NOPAT margin      Capital turns          ROIC
InfraCore    640/8,000 = 8%    8,000/8,000 = 1.0×     <b>8%</b>
SwiftRetail  180/6,000 = 3%    6,000/1,500 = 4.0×     <b>12%</b>
PharmaNova   720/4,000 = 18%   4,000/3,000 = 1.33×    <b>24%</b>
DataFlow     300/2,000 = 15%   2,000/750 = 2.67×      <b>40%</b>
(b) Highest DataFlow (40%); lowest InfraCore (8%)`,
        interp: `<p>(c) Capital turns of 1.0× mean ₹1 of sales per ₹1 of capital: a capital-heavy model (plant, long-life assets). SwiftRetail runs on razor-thin margins and very fast turns; PharmaNova earns through margin; DataFlow combines good margin and good turns.</p>`,
        full: ['Both levers for all four', 'Interprets the route, not just the rank'], trap: ['Ranks by revenue or NOPAT'] },
      { q: `${tag('Discussion Question 1.')}DataFlow has the highest ROIC at 40%. Does that make it the best business? InfraCore has the most revenue. Does revenue tell you anything about value creation? Can two businesses have the same ROIC through completely different routes?`, mk: 'Deck slide 14',
        thesis: 'Highest ROIC is the best rate, not necessarily the most value (that needs EP). Revenue says nothing about value: InfraCore has the most revenue and the lowest ROIC. Yes: ROIC = margin × turns, so a high-margin/low-turn firm and a low-margin/high-turn firm can reach the same ROIC.' },
      { q: `${tag('Exercise 2 — Economic Profit.')}(a) Calculate Economic Profit for all four companies. EP = (ROIC − WACC) × Invested Capital (b) Rank by Economic Profit. Does the ranking change from Exercise 1? (c) DataFlow has the highest ROIC but not the highest Economic Profit. PharmaNova has lower ROIC but creates more absolute Economic Profit. Why?`, mk: 'Case Exercise 2 · Deck Analytical Exercise 2',
        thesis: 'By EP the order is PharmaNova ₹390 crore, DataFlow ₹202.5 crore, SwiftRetail ₹0, InfraCore −₹160 crore. PharmaNova creates the most value: a smaller spread on four times DataFlow\'s capital.',
        work: `(a) InfraCore    (8% − 10%) × 8,000  = <b>−₹160 crore</b>   value destroyed
    SwiftRetail  (12% − 12%) × 1,500 = <b>₹0</b>         value preserved (ROIC = WACC)
    PharmaNova   (24% − 11%) × 3,000 = <b>₹390 crore</b>
    DataFlow     (40% − 13%) × 750   = <b>₹202.5 crore</b>
(b) Yes: PharmaNova moves to first; DataFlow to second`,
        interp: `<p>(c) ROIC is a rate; EP is an amount. Value depends on the spread and on how much capital earns it. <i>Note: the Session 14 deck (slide 16) says InfraCore has ROIC = WACC; it is SwiftRetail.</i></p>`,
        full: ["Uses each company's own WACC", 'Explains spread × scale', 'Identifies the ROIC = WACC company correctly'], trap: ['Uses one WACC for all', 'Calls InfraCore "value preserved"'] },
      { q: `${tag('Discussion Question 2.')}DataFlow: highest ROIC but not the highest Economic Profit. How is that possible? InfraCore: ROIC equals WACC [deck wording; in the data it is SwiftRetail]. The CEO says the company is performing well. Do you agree? ROIC or Economic Profit — which should a board use to evaluate the CEO?`, mk: 'Deck slide 16',
        thesis: 'DataFlow\'s capital base is small (₹750 crore), so a large spread produces less EP than PharmaNova\'s moderate spread on ₹3,000 crore. A company earning only its WACC is not creating value (EP = 0), whatever its revenue. A board should use EP over several years, with ROIC as a guard against over-investing.' },
      { q: `${tag('Exercise 3 — TSR, Multiples and Interpretation.')}(a) Compare each company's ROIC to its 5-year annualised TSR. Where do they diverge the most — and what might explain it? (b) PharmaNova: ROIC 24%, TSR 14%. SwiftRetail: Economic Profit = 0, TSR 22%. What is the market saying in each case? (c) DataFlow trades at 35x P/E, InfraCore at 12x. Using the four drivers — ROIC, growth, duration, risk — what might investors be expecting from DataFlow that they are not expecting from InfraCore?`, mk: 'Case Exercise 3 · Deck Analytical Exercise 3',
        thesis: 'TSR rewards beating expectations, not current returns. SwiftRetail (EP 0) delivered 22% TSR because the market expects a turnaround; PharmaNova (ROIC 24%) gave only 14% because its quality was already priced in. DataFlow\'s 35× P/E prices long-lasting high ROIC with growth.',
        interp: `<ul><li>(a) Biggest divergence: SwiftRetail (12% ROIC, 22% TSR) and PharmaNova (24% ROIC, 14% TSR). InfraCore is consistent: weak returns, weak TSR (8%), low multiple (12×).</li><li>(b) PharmaNova: a great business whose quality was already priced in. SwiftRetail: investors expect improvement that today's EP does not show.</li><li>(c) Investors expect DataFlow to reinvest at high returns for years (growth at ROIC &gt; WACC, a durable advantage, lower risk); they expect InfraCore to stay below its cost of capital.</li></ul>`,
        full: ['Separates business quality from investment return', 'Uses the four multiple drivers'], trap: ['"Highest TSR = best business"'] },
      { q: `${tag('Discussion Question 3.')}One metric to evaluate a CEO — ROIC, Economic Profit, or TSR. Which and why? SwiftRetail: zero Economic Profit, TSR 22%. Buy or be cautious? Pick one company. Name two KPIs. How does each connect to margin or capital turns?`, mk: 'Deck slide 18',
        thesis: 'Economic profit over a multi-year period (TSR alone rewards luck and expectation shifts). Be cautious on SwiftRetail: the price already assumes a turnaround that EP (0) does not show. SwiftRetail KPIs: same-store sales and gross margin % (margin lever); inventory days and working capital % (capital-turns lever).' }
    ],
    theatre: [
      { cap: 'ROIC is NOPAT over invested capital. InfraCore has the most revenue but earns 8%.', lit: [[0, 0, 3], [0, 0, 4]], l: [['InfraCore 640/8,000 = 8% (turns 1.0×)']] },
      { cap: 'SwiftRetail: thin margin, fast turns.', lit: [[0, 1, 2], [0, 1, 3], [0, 1, 4]], l: [['SwiftRetail 180/1,500 = 12% (3% × 4.0×)']] },
      { cap: 'PharmaNova and DataFlow.', lit: [[0, 2, 3], [0, 2, 4], [0, 3, 3], [0, 3, 4]], l: [['PharmaNova 720/3,000 = 24%'], ['DataFlow 300/750 = 40%']] },
      { cap: 'Now charge each its own WACC.', lit: [[0, 0, 5], [0, 1, 5], [0, 2, 5], [0, 3, 5]], l: [['EP', 'h'], ['InfraCore (8 − 10)% × 8,000 = −160', 'x'], ['SwiftRetail (12 − 12)% × 1,500 = 0'], ['PharmaNova (24 − 11)% × 3,000 = 390', 'v'], ['DataFlow (40 − 13)% × 750 = 202.5']] },
      { cap: 'TSR tells a different story: it rewards beating expectations.', lit: [[0, 1, 7], [0, 2, 7], [0, 3, 6]], l: [['SwiftRetail EP 0 but TSR 22%: turnaround priced in'], ['PharmaNova creates the most value', 'v']] }
    ]
  };

  /* ===================== Sessions 15–16: NexaGroup ===================== */
  C.s15 = {
    id: 's15', title: 'CEO Value Creation Challenge: NexaGroup', src: 'Sessions 15–16 case document + decks · ₹ Cr, assume 25% tax',
    brief: `<p>NexaGroup is a diversified Indian company with operations across Consumer Products, B2B Services, Digital Solutions and Infrastructure.</p>
<p>For much of the past decade, NexaGroup was regarded as a dependable compounder. More recently, performance has deteriorated. Revenue continues to grow, but margins have weakened, capital investment has increased and shareholder returns have significantly lagged the market.</p>
<p>A new CEO has been appointed and at her first Board meeting, the Chair gives her a clear mandate: <i>"NexaGroup does not have a growth problem. It has a value creation problem. You have three years to fix it."</i></p>
<p>Management believes there are opportunities across the portfolio, but resources are limited. Some executives advocate investing aggressively for growth. Others believe NexaGroup needs a major cost programme. Several Board members are questioning whether the group should continue owning all four businesses.</p>
<p>The CEO has asked your team to develop a three-year value creation plan.</p>`,
    ex: [
      { t: 'Exhibit 1: NexaGroup Financial Performance', head: ['₹ Cr', 'FY24', 'FY25', 'FY26'], rows: [['Revenue', '44,000', '47,000', '50,000'], ['EBIT', '5,720', '5,875', '6,000'], ['EBIT Margin', '13.0%', '12.5%', '12.0%'], ['Invested Capital', '29,000', '32,000', '35,000'], ['NOPAT', '4,290', '4,406', '4,500'], ['ROIC', '14.8%', '13.8%', '12.9%'], ['WACC', '10.0%', '10.0%', '10.0%'], ['Economic Profit', '1,390', '1,206', '1,000']] },
      { t: 'Exhibit 2: Performance by Business (assume 25% tax throughout the case)', head: ['FY26', 'Consumer', 'B2B Services', 'Digital', 'Infrastructure'], rows: [['Revenue (₹ Cr)', '18,000', '12,000', '8,000', '12,000'], ['Revenue Growth', '5%', '3%', '18%', '2%'], ['EBIT Margin', '16%', '14%', '20%', '3%'], ['EBIT (₹ Cr)', '2,880', '1,680', '1,600', '360'], ['Invested Capital (₹ Cr)', '9,000', '6,000', '4,000', '16,000'], ['ROIC after tax', '24.0%', '21.0%', '30.0%', '1.7%'], ['Market Growth', '6%', '5%', '15%', '4%']] },
      { t: 'Exhibit 3: Competitive Position', head: ['', 'Consumer', 'B2B Services', 'Digital', 'Infrastructure'], rows: [['Market Position', '#2', '#3', '#4', '#2'], ['Customer Retention', '72%', '88%', '94%', '96%'], ['Pricing Power', 'Medium', 'Medium', 'High', 'Low'], ['Capital Intensity', 'Medium', 'Low', 'Low', 'Very High'], ['Competitive Advantage', 'Brand + distribution', 'Switching costs', 'Platform + data', 'Scale'], ['Relative Cost Position', 'Strong', 'Average', 'Strong', 'Weak'], ['Management Assessment', 'Defend', 'Improve', 'Invest', 'Fix / reconsider']] },
      { t: 'Exhibit 4: The Growth Opportunities', head: ['Initiative', 'Investment', 'Year 3 Revenue Impact', 'Year 3 EBIT Impact'], rows: [['Consumer: enter Tier 2/3 cities', '₹1,500 Cr', '+₹4,000 Cr', '+₹480 Cr'], ['Consumer: premium product range', '₹500 Cr', '+₹1,500 Cr', '+₹300 Cr'], ['B2B: cross-sell into existing customers', '₹300 Cr', '+₹1,500 Cr', '+₹330 Cr'], ['Digital: launch AI product suite', '₹1,000 Cr', '+₹3,000 Cr', '+₹900 Cr'], ['Digital: geographic expansion', '₹1,500 Cr', '+₹4,000 Cr', '+₹800 Cr'], ['Infrastructure: capacity expansion', '₹3,000 Cr', '+₹3,500 Cr', '+₹280 Cr']] },
      { t: 'Exhibit 5: Margin Opportunities (three-year opportunities identified by management)', head: ['Initiative', 'Annual EBIT Benefit by Y3', 'One-off Cost'], rows: [['Procurement consolidation', '₹400 Cr', '₹150 Cr'], ['Shared-services transformation', '₹300 Cr', '₹250 Cr'], ['Automation / AI', '₹350 Cr', '₹400 Cr'], ['Product portfolio simplification', '₹250 Cr', '₹75 Cr'], ['Infrastructure workforce restructuring', '₹300 Cr', '₹500 Cr']] },
      { t: 'Exhibit 6: Capital Levers', head: ['Initiative', 'Capital Released', 'Annual EBIT Impact'], rows: [['Reduce group inventory', '₹700 Cr', 'Nil'], ['Tighten receivables', '₹500 Cr', 'Nil'], ['Dispose surplus property', '₹400 Cr', '-₹20 Cr'], ['Reduce Infrastructure capex', '₹1,000 Cr', '-₹100 Cr'], ['Divest Infrastructure', '₹12,000 Cr proceeds', '-₹360 Cr EBIT']] },
      { t: 'Exhibit 7: Investor Perspective. NexaGroup currently trades at:', head: ['Metric', 'NexaGroup', 'Peer Median'], rows: [['EV / EBIT', '12x', '15x'], ['ROIC', '12.9%', '17.0%'], ['Revenue Growth', '6%', '8%'], ['EBIT Margin', '12%', '14%']] },
      { t: 'Exhibit 7: Investor feedback', head: ['Investor feedback'], rows: [['"The market does not believe management will allocate capital rationally."'], ['"Digital deserves investment. Infrastructure does not."'], ['"We would rather see a smaller, higher-return NexaGroup."']] }
    ],
    qs: [
      { q: `${tag('Session 15, Discussion question 1.')}NexaGroup's revenue and EBIT are growing. Why might the Board still be concerned?`, mk: 'Session 15 deck, slide 2',
        thesis: 'Because capital is growing faster than profit: invested capital rose 20.7% (₹29,000 → ₹35,000 Cr) while NOPAT rose 4.9%, so ROIC fell from 14.8% to 12.9% and economic profit fell 28% (₹1,390 → ₹1,000 Cr).' },
      { q: `${tag('Session 15, Analytical exercise 1.')}Calculate: capital turns by division; economic profit by division; share of group invested capital vs share of group EBIT.`, mk: 'Session 15 deck, slide 3',
        thesis: 'Infrastructure holds 46% of the capital, turns it only 0.75×, earns 1.7%, and destroys ₹1,330 Cr of EP a year; the other three businesses create ₹2,720 Cr.',
        work: `              NOPAT (×0.75)  ROIC    Turns   EP = NOPAT − 10% × IC   IC share  EBIT share*
Consumer        2,160        24.0%   2.0×    2,160 − 900  = <b>1,260</b>   25.7%     44.2%
B2B Services    1,260        21.0%   2.0×    1,260 − 600  = <b>660</b>     17.1%     25.8%
Digital         1,200        30.0%   2.0×    1,200 − 400  = <b>800</b>     11.4%     24.5%
Infrastructure    270         1.7%   0.75×     270 − 1,600 = <b>−1,330</b>  45.7%      5.5%
*of divisional EBIT ₹6,520 Cr; group EBIT is ₹6,000 Cr (₹520 Cr corporate cost)`,
        full: ['The answer works out each division’s economic profit after 25% tax.', 'The answer compares each division’s share of capital with its share of EBIT.', 'The answer notes that the divisions’ EBIT adds up to ₹6,520 Cr, which is ₹520 Cr more than the group EBIT, because of corporate costs.'], trap: ['Some students work out ROIC from EBIT before tax instead of NOPAT.'] },
      { q: `${tag('Session 15, Discussion question 2.')}Where is NexaGroup actually creating value, and where is capital trapped?`, mk: 'Session 15 deck, slide 4',
        thesis: 'Value is created in Consumer (₹1,260 Cr), Digital (₹800 Cr) and B2B (₹660 Cr). Capital is trapped in Infrastructure: ₹16,000 Cr earning 1.7% with weak cost position, low pricing power and 4% market growth.' },
      { q: `${tag('Session 15, Discussion question 3.')}If you had ₹5,000 Cr of incremental capital, where would you put it?`, mk: 'Session 15 deck, slide 5',
        thesis: 'In the growth options with the highest incremental EP per rupee, none in Infrastructure: Digital AI suite (₹1,000 Cr), Digital geographic expansion (₹1,500 Cr), B2B cross-sell (₹300 Cr), Consumer premium range (₹500 Cr) and Consumer Tier 2/3 (₹1,500 Cr) use ₹4,800 Cr and add about ₹1,628 Cr of EP; keep ₹200 Cr in reserve.',
        work: `EP added: 575 + 450 + 217.5 + 175 + 210 = <b>₹1,627.5 Cr</b> on ₹4,800 Cr` },
      { q: `${tag('Session 15, Analytical exercise 2.')}Evaluate each initiative using: incremental EBIT margin, incremental NOPAT, incremental ROIC, economic profit at Year 3.`, mk: 'Session 15 deck, slide 6',
        thesis: 'Best value: Digital AI suite (+₹575 Cr EP), Digital geo-expansion (+₹450 Cr), B2B cross-sell (+₹217.5 Cr, 82.5% ROIC). Infrastructure capacity earns 7% and destroys ₹90 Cr.',
        work: `Initiative               Margin  NOPAT    ROIC    EP (NOPAT − 10% × inv)
Consumer Tier 2/3         12%    360      24.0%   <b>210</b>
Consumer premium          20%    225      45.0%   <b>175</b>
B2B cross-sell            22%    247.5    82.5%   <b>217.5</b>
Digital AI suite          30%    675      67.5%   <b>575</b>
Digital geo-expansion     20%    600      40.0%   <b>450</b>
Infra capacity             8%    210       7.0%   <b>−90</b>  ✗`, full: ['The answer ranks the initiatives by the economic profit they add.'], trap: ['Some students rank the initiatives by how much revenue they add.'] },
      { q: `${tag('Session 15, Discussion question 4.')}Which growth would you not pursue, even though it increases revenue and EBIT?`, mk: 'Session 15 deck, slide 7', neg: true,
        thesis: 'Infrastructure capacity expansion: +₹3,500 Cr revenue and +₹280 Cr EBIT, but 7% ROIC on ₹3,000 Cr against a 10% WACC, so EP falls by ₹90 Cr a year.' },
      { q: `${tag('Session 15, Discussion question 5.')}Which initiatives are genuine value creation versus simply short-term cost cutting?`, mk: 'Session 15 deck, slide 8',
        thesis: 'Genuine: procurement consolidation, shared services, product portfolio simplification and automation, which change the economics permanently and pay back within 0.4–1.5 years. Closer to short-term cutting: Infrastructure workforce restructuring (2.2-year payback) inside a business that still will not earn its WACC.',
        work: `Margin lever           NOPAT/yr   One-off   Payback (yrs)
Procurement            300        150       0.5
Shared services        225        250       1.1
Automation / AI        262.5      400       1.5
Portfolio simplif.     187.5       75       0.4
Infra workforce        225        500       2.2` },
      { q: `${tag('Session 15, Discussion question 5 (continued).')}Is releasing ₹1 of capital as valuable as generating ₹1 of additional profit?`, mk: 'Session 15 deck, slide 9',
        thesis: 'No: releasing ₹1 of capital saves about ₹0.10 of EP a year (the WACC), while ₹1 of recurring NOPAT adds ₹1 a year. But capital release can be large: divesting Infrastructure adds about ₹1,330 Cr of EP.',
        work: `Capital lever          Released   ΔEBIT   ΔEP = 10% × released + 0.75 × ΔEBIT
Inventory              700        0        <b>+70</b>
Receivables            500        0        <b>+50</b>
Surplus property       400       −20       40 − 15 = <b>+25</b>
Cut Infra capex        1,000     −100      100 − 75 = <b>+25</b>
Divest Infrastructure  16,000    −360      1,600 − 270 = <b>+1,330</b>`,
        interp: `<p>The ₹12,000 Cr sale price is below the ₹16,000 Cr of capital in the books. That ₹4,000 Cr gap is already spent and cannot be recovered whatever NexaGroup does. What matters is the economic profit from now on, and whether ₹12,000 Cr is more than the business is worth to NexaGroup. Infrastructure earns ₹270 Cr of NOPAT a year, and ₹270 Cr ÷ 10% is about ₹2,700 Cr, so selling for ₹12,000 Cr is better.</p>`,
        full: ['The answer works out the economic profit gained from each capital lever correctly.', 'The answer explains why selling below book value can still create value.'], trap: ['Some students reject the sale because of the ₹4,000 Cr book loss.'] },
      { q: `${tag('Session 15, Discussion question 6.')}Teams must choose no more than five initiatives. For each: What will you do? Why? How much capital is required or released? What financial outcome do you expect? What will you explicitly stop doing?`, mk: 'Session 15 deck, slide 10',
        thesis: 'Plan: Digital AI suite (₹1,000 Cr, +₹900 Cr EBIT), Digital geographic expansion (₹1,500 Cr, +₹800 Cr), B2B cross-sell (₹300 Cr, +₹330 Cr), procurement consolidation (₹150 Cr one-off, +₹400 Cr), divest Infrastructure (₹12,000 Cr proceeds, −₹360 Cr EBIT, ₹16,000 Cr capital released). Stop: Infrastructure capacity spending, and owning a business that cannot earn its cost of capital.' },
      { q: `${tag('Session 16, Exercise 1 – Board constraints.')}Does your combined plan improve both profitability and capital efficiency?`, mk: 'Session 16 deck, slide 5',
        thesis: 'Yes: EBIT margin rises from 12.0% to 17.4% and capital turns from 1.43× to 2.13×.',
        work: `Margin: 6,000 ÷ 50,000 = 12.0% → 8,070 ÷ 46,500 = <b>17.4%</b>
Turns:  50,000 ÷ 35,000 = 1.43× → 46,500 ÷ 21,800 = <b>2.13×</b>` },
      { q: `${tag('Session 16, Exercise 2 – Financial outcomes.')}Complete: Revenue, EBIT, EBIT Margin, NOPAT, Invested Capital, ROIC and Economic Profit for FY27–FY29 (FY26: 50,000 · 6,000 · 12.0% · 4,500 · 35,000 · 12.9% · 1,000).`, mk: 'Session 16 deck, slide 6',
        thesis: 'FY29: revenue ₹46,500 Cr, EBIT ₹8,070 Cr (17.4%), NOPAT ₹6,052.5 Cr, invested capital ₹21,800 Cr, ROIC 27.8%, EP ₹3,872.5 Cr (from ₹1,000 Cr).',
        work: `Assumptions: Infrastructure sold in FY27; growth and procurement benefits build up one-third a year;
growth capital (₹2,800 Cr) invested in FY27; procurement one-off expensed.
₹ Cr               FY26     FY27      FY28      FY29
Revenue            50,000   40,833    43,667    <b>46,500</b>
EBIT                6,000    6,450     7,260     <b>8,070</b>
EBIT Margin        12.0%    15.8%     16.6%     <b>17.4%</b>
NOPAT               4,500    4,837.5   5,445     <b>6,052.5</b>
Invested Capital   35,000   21,800    21,800    <b>21,800</b>
ROIC               12.9%    22.2%     25.0%     <b>27.8%</b>
Economic Profit     1,000    2,657.5   3,265     <b>3,872.5</b>
FY29 = FY26 + 3,000 + 4,000 + 1,500 − 12,000 (revenue); + 900 + 800 + 330 + 400 − 360 (EBIT);
       IC 35,000 + 1,000 + 1,500 + 300 − 16,000`,
        full: ['The answer gives a full FY26 to FY29 table with every line filled in.', 'The answer states how the benefits build up each year.'], trap: ['Some students leave out the invested capital line, so ROIC and economic profit cannot be worked out.'] },
      { q: `${tag('Session 16, Exercise 3 – Enterprise value.')}Step 1: Calculate FY29 Enterprise Value: FY29 EV = FY29 EBIT × Exit Multiple. Step 2: Calculate Enterprise Value Uplift: EV Uplift = FY29 EV − FY26 EV. Step 3: Sensitivity analysis at 10.0x, 12.0x and 14.0x.`, mk: 'Session 16 deck, slide 8',
        thesis: 'FY26 EV = ₹72,000 Cr (6,000 × 12×). FY29 EV is ₹80,700 / ₹96,840 / ₹1,12,980 Cr at 10× / 12× / 14×, an uplift of ₹8,700 / ₹24,840 / ₹40,980 Cr (plus ₹12,000 Cr of sale proceeds).',
        work: `Exit Multiple   FY29 EBIT   FY29 EV       EV Uplift
10.0x           8,070       80,700        8,700
12.0x           8,070       <b>96,840</b>        <b>24,840</b>
14.0x           8,070       1,12,980      40,980` },
      { q: `${tag('Session 16.')}How much of your value creation comes from improving the business versus investors paying a higher valuation multiple?`, mk: 'Session 16 deck, slide 9',
        thesis: 'At today\'s 12× the whole ₹24,840 Cr uplift is a better business: (8,070 − 6,000) × 12. Any re-rating is extra: to 14× adds 8,070 × 2 = ₹16,140 Cr; to the 15× peer median adds ₹24,210 Cr.',
        interp: `<p>Half or more of a headline gain in enterprise value can depend on investors paying a higher multiple. Management controls only the part that comes from higher EBIT, so the plan should be presented on that part first.</p>` },
      { q: `${tag('Session 16, Final board presentation.')}"Why should investors believe your plan, and what evidence would you show them after 12 months to demonstrate that it is working?"`, mk: 'Session 16 deck, slide 10',
        thesis: 'Because it is exactly what investors asked for: a smaller, higher-return NexaGroup that funds Digital and exits Infrastructure. Evidence after 12 months: a signed Infrastructure sale, procurement savings banked, Digital revenue growth and margin on plan, and group ROIC and EP trending up.',
        interp: `<p><b>Order of work.</b> In Year 1, NexaGroup should start procurement consolidation and B2B cross-selling, because both are quick and need little capital. In the same year it should begin the sale of Infrastructure and invest in the AI product suite and the geographic expansion. Their sales take three years to reach full size, so most of the Digital benefit arrives in Years 2 and 3.</p><p><b>Risks.</b> The Infrastructure sale may fetch a lower price or take longer than planned. Digital is only the number 4 player in its market, so growing it quickly may be hard. The AI products may be difficult to integrate. Separating Infrastructure may also raise some shared costs for the rest of the group.</p>`,
        full: ['The answer says what NexaGroup will stop doing.', 'The answer gives the order of work, who owns each initiative, the measures to track and the evidence investors will see.'], trap: ['Some students pick the five initiatives that add the most revenue.'] }
    ],
    theatre: [
      { cap: 'The group first: revenue and EBIT up, but capital up faster.', lit: [[0, 0, 1], [0, 0, 3], [0, 3, 1], [0, 3, 3], [0, 7, 1], [0, 7, 3]], l: [['Group trend', 'h'], ['Capital +20.7%, NOPAT +4.9%, EP 1,390 → 1,000', 'x']] },
      { cap: 'Divisions: tax EBIT at 25%, then compare with capital.', lit: [[1, 3, 1], [1, 3, 2], [1, 3, 3], [1, 4, 1], [1, 4, 2], [1, 4, 3]], l: [['Divisional EP', 'h'], ['Consumer 2,160 − 900 = 1,260'], ['B2B 1,260 − 600 = 660'], ['Digital 1,200 − 400 = 800']] },
      { cap: 'Infrastructure: 46% of the capital, 1.7% ROIC.', lit: [[1, 3, 4], [1, 4, 4], [1, 5, 4]], l: [['Infrastructure 270 − 1,600 = −1,330', 'x']] },
      { cap: 'Growth options: rank by incremental EP, not revenue.', lit: [[3, 3, 1], [3, 3, 3], [3, 4, 1], [3, 4, 3], [3, 5, 1], [3, 5, 3]], l: [['Growth', 'h'], ['AI suite +575 · geo +450 · B2B +217.5'], ['Infra capacity 7% ROIC → −90', 'x']] },
      { cap: 'Capital release: each rupee freed saves 10% a year.', lit: [[5, 4, 1], [5, 4, 2]], l: [['Divest Infra: +1,600 − 270 = +1,330 EP', 'v']] },
      { cap: 'Roll up the plan: AI, geo, B2B, procurement, divest.', lit: [[4, 0, 1], [4, 0, 2]], l: [['FY29', 'h'], ['EBIT 8,070 · IC 21,800 · ROIC 27.8%'], ['EP 3,872.5 (from 1,000)', 'v']] },
      { cap: 'Value it: EBIT × multiple. Split the gain into what management controls and what investors decide.', lit: [[6, 0, 1], [6, 0, 2]], l: [['EV 72,000 → 96,840 at 12× (+24,840 better business)'], ['+24,210 more if re-rated to 15×']] }
    ]
  };
})();
