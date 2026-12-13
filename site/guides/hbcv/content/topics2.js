/* Topics 6–10 */
(function () {
  const T = HB.topics, C = HB.cases, Q = HB.quiz;
  const def = (h, d, w) => `<div class="defcard"><h4>${h}</h4><p class="d">${d}</p><p class="why">${w}</p></div>`;

  /* ================= 6 PRICING ================= */
  C.p_pricing = { id: 'p_pricing', title: 'Practice: a price rise and a price cut', src: 'Practice · original case · ₹', brief: '<p>A product sells 10,000 units at ₹500 with variable cost ₹300 (contribution margin 40%). Price elasticity is −1.5.</p>',
    qs: [{ q: 'Should the firm raise price 10%? Should it cut price 10%?', mk: '8 marks', thesis: 'Raise: volume can fall up to 20% before contribution drops, and elasticity predicts −15%, so contribution rises ₹1.25 lakh. Cut: volume would need to rise 33.3%, but elasticity predicts +15%, so contribution falls ₹2.75 lakh.',
      work: `Base contribution = (500 − 300) × 10,000 = <b>₹20.0 lakh</b>
+10%: break-even Δvolume = −10% ÷ (40% + 10%) = <b>−20%</b>; expected −1.5 × 10% = −15%
      (550 − 300) × 8,500 = <b>₹21.25 lakh</b> (+1.25)
−10%: break-even Δvolume = +10% ÷ (40% − 10%) = <b>+33.3%</b>; expected +15%
      (450 − 300) × 11,500 = <b>₹17.25 lakh</b> (−2.75)`, full: ['Break-even volume both ways', 'Contribution, not revenue'], trap: ['Concludes from revenue alone'] }] };
  T.push({ id: 'pricing', mod: 'm3', n: 6, title: 'Pricing for value', src: 'Session 6 BrewLeaf case; Seminar 3 pricing (willingness to pay, platform fees); course outline',
    lede: 'Price is the most powerful lever on profit because a price change falls straight to the bottom line. The art is knowing how much volume you can afford to lose.',
    side: { f: ['ε = %ΔQ ÷ %ΔP', 'Break-even Δvolume (price rise) = −Δp ÷ (CM% + Δp)', 'Customer surplus = WTP − price'], k: ['Revenue-maximising price ≠ profit-maximising price', 'Pricing power is the clearest sign of a real advantage', 'Discounts come straight off contribution'], t: ['Optimising revenue instead of profit', 'Inventing a unit cost without stating it'] },
    tabs: {
      concept: `<p class="lead">A 1% price rise with no lost volume adds 1% of revenue straight to profit. For a business with a 10% margin, that is a 10% jump in profit. Nothing else moves profit as fast, or backfires as fast.</p>
${def('Willingness to pay (WTP) and value-based pricing', 'WTP is the most a customer would pay. Value-based pricing sets price from what the product is worth to the customer, rather than from cost (cost-plus) or from rivals (competitive pricing). <code>Customer surplus = WTP − price</code>.', 'WTP is the ceiling; cost is the floor. Any price between them splits the value created. Snacks for a study group at 11 p.m. are worth more than the same basket on a lazy Sunday, so WTP depends on context.')}
${def('Price elasticity of demand', '<code>ε = % change in quantity ÷ % change in price</code>. BrewLeaf: −1.6, so a 10% price rise cuts volume about 16%. Urban low-to-middle-income buyers −1.9; upper-income −0.8.', 'Elasticity tells you how much volume you give up for price. When |ε| &gt; 1, revenue falls as price rises, but profit may still rise because each lost unit only carried its contribution.')}
${def('Pricing power', 'The ability to raise price without losing many customers.', 'It is the most reliable evidence of a real competitive advantage (differentiation, switching costs, network effects). The LearnFast price test and Instamart\'s fee rise are pricing-power tests.')}
<div data-viz="priceVolume"></div>
<h2>How much volume can a price rise afford to lose?</h2>
<div class="eq">Break-even volume change = −Δp ÷ (CM% + Δp)<small>CM% = contribution margin before the change; Δp = price change as a fraction. With CM 30% and a 10% price rise: −0.10 ÷ 0.40 = −25%. Lose less than 25% of volume and contribution rises.</small></div>
<p>Price cuts are the mirror image and much harder to justify: with a 40% contribution margin, a 10% price cut needs a 33% volume gain just to stand still.</p>
<h2>Discounts and fees (Seminar 3)</h2>
<p>A ₹20 discount on a ₹30-contribution order leaves ₹10: payback on a ₹400 customer stretches from 3.3 to 10 months. A ₹10 fee rise lifts contribution to ₹40 and pays unless more than 25% of orders leave; customers still keep ₹15 of surplus against a ₹40 willingness to pay. Every rupee off the bill comes off contribution, and customers learn to wait for discounts.</p>`,
      method: `<h2>Pricing question checklist</h2>
<ol class="steps"><li>Current contribution per unit and margin.</li><li>For each price: volume (from elasticity or a table), revenue (P × Q) and contribution ((P − VC) × Q).</li><li>Break-even volume change for the move, compared with the expected change.</li><li>WTP and customer surplus: is the price still below the value to the customer?</li><li>Strategic fit: share targets, segment elasticity, competitor response, brand positioning.</li></ol>
<div data-calc="price"></div>`,
      worked: `<div data-case="s6"></div>`,
      practice: `<div data-case="p_pricing"></div>`
    } });
  Q.push({ t: 'pricing', q: 'Contribution margin 25%. A 5% price rise breaks even if volume falls by:', o: ['16.7%', '5%', '20%', '25%'], a: '0', e: '−Δp ÷ (CM + Δp) = −0.05 ÷ 0.30 = −16.7%.' },
    { t: 'pricing', q: 'Elasticity of −0.8 means a 10% price rise:', o: ['Cuts volume about 8% and raises revenue', 'Cuts volume 80%', 'Raises volume 8%', 'Leaves revenue unchanged'], a: '0', e: '|ε| < 1 is inelastic: volume falls 8%, revenue rises (1.10 × 0.92 = 1.012).' },
    { t: 'pricing', q: 'At BrewLeaf, revenue peaks at USD 0.60 but gross profit (assumed cost 0.36) peaks near 0.70 because:', o: ['Each bottle lost at a higher price carried only a thin margin', 'Elasticity is positive', 'Costs fall at higher prices', 'Market share rises'], a: '0', e: 'Higher price lifts the margin on every remaining unit more than it loses on the units no longer sold.' });

  /* ================= 7 GROWTH ================= */
  C.p_growth = { id: 'p_growth', title: 'Practice: SpiceRoute\'s two growth options', src: 'Practice · original case · ₹ Cr', brief: '<p>Tax 25%, WACC 11%. Option 1: enter the Gulf (market development), revenue ₹50 Cr at 10% EBIT margin, capital ₹30 Cr. Option 2: launch a ready-to-cook range to existing customers (product development), revenue ₹30 Cr at 15% EBIT margin, capital ₹10 Cr, but 20% of its revenue cannibalises existing products at a similar margin.</p>',
    qs: [{ q: 'Which option creates more value?', mk: '8 marks', thesis: 'Option 2: EP ₹1.6 Cr (ROIC 27%) vs ₹0.45 Cr (12.5%) for the Gulf, even after cannibalisation, and it builds on known customers.',
      work: `Option 1: EBIT 5.0 → NOPAT 3.75; ROIC 3.75 ÷ 30 = <b>12.5%</b>; EP 3.75 − 3.3 = <b>₹0.45 Cr</b>
Option 2: net revenue 30 × 80% = 24; EBIT 24 × 15% = 3.6 → NOPAT 2.7
          ROIC 2.7 ÷ 10 = <b>27%</b>; EP 2.7 − 1.1 = <b>₹1.6 Cr</b>`, full: ['Nets cannibalisation', 'Ansoff risk comment'], trap: ['Picks the bigger revenue'] }] };
  T.push({ id: 'growth', mod: 'm4', n: 7, title: 'Organic growth: which growth is worth having?', src: 'Session 7 deck, FreshBite case; Seminar: Eternal, exploring ways to grow',
    lede: 'The most attractive growth opportunity is rarely the one with the most revenue. It is the one that creates the most value, judged on profitability, capital, fit, risk and whether the advantage can last.',
    side: { f: ['Net revenue = revenue × (1 − cannibalisation)', 'ΔEP = ΔNOPAT − ΔIC × WACC'], k: ['Ansoff: risk rises away from known products and customers', 'Five criteria: profitability, capital, fit, risk, sustainable advantage', 'Rank on EP; highest ROIC ≠ most value'], t: ['Gross revenue for a cannibalising product', 'Treating one-off launch spend as recurring without saying so'] },
    tabs: {
      concept: `<p class="lead">Growth is one of management's most important jobs, and not all growth is equal. Some builds on what the company already does well; some takes it into products and customers it does not know.</p>
${def('Ansoff matrix', 'Two questions, four paths: existing or new products × existing or new markets. <b>Market penetration</b> (more of the same to the same customers), <b>product development</b> (new products for existing customers), <b>market development</b> (existing products to new segments, geographies or channels), <b>diversification</b> (new products for new customers).', 'Risk climbs the further a move goes from what the company knows, so bolder paths need more confidence before committing. Ansoff tells you what kind of growth a move is, not whether it is worth making.')}
<div class="tw"><table><thead><tr><th>Path</th><th>Key question</th><th>Examples</th></tr></thead><tbody><tr><td>Market penetration</td><td>How can we get more from what we already do well?</td><td>Share, distribution, usage, retention; FreshBite D</td></tr><tr><td>Product development</td><td>What else can we sell to current customers?</td><td>Launches, extensions; FreshBite A; Bistro, Legends</td></tr><tr><td>Market development</td><td>Who else might value what we offer?</td><td>New segments, geographies, channels; FreshBite B; Blinkit in small cities</td></tr><tr><td>Diversification</td><td>Where else can we compete?</td><td>New industries; Blinkit acquisition, District, dark.ai</td></tr></tbody></table></div>
<div data-viz="ansoff"></div>
<h2>Five criteria for any growth move</h2>
<div class="grid2"><div class="card"><h4>Expected profitability</h4><p>Will it make money, not just sales? Incremental EBIT after cannibalisation.</p></div><div class="card"><h4>Capital requirements</h4><p>How much, for how long, before it pays back? Incremental ROIC.</p></div><div class="card"><h4>Strategic fit</h4><p>Does it use capabilities the company already has?</p></div><div class="card"><h4>Risk</h4><p>How likely is failure, and how much would it hurt?</p></div><div class="card"><h4>Sustainable advantage</h4><p>Can rivals copy it once it works?</p></div></div>
${def('Cannibalisation', 'Sales a new product takes from the company\'s own existing products.', 'Only net new revenue creates value. FreshBite\'s £80m protein-bar opportunity is £60m once a quarter is taken from its own snacks.')}`,
      method: `<h2>Comparing growth options</h2>
<ol class="steps"><li>For each option: net revenue (after cannibalisation), gross profit, less recurring costs, EBIT.</li><li>NOPAT, incremental ROIC on the option's capital, and incremental EP.</li><li>Separate one-off launch costs from recurring ones; state your treatment.</li><li>Score on the board's criteria (often equal weights); place on Ansoff for risk.</li><li>Recommend one; say which to reject and why; define profitable growth (ROIC &gt; WACC on the new capital).</li></ol>
<div data-calc="inc"></div>`,
      worked: `<div data-case="s7"></div><div data-case="eternal"></div>`,
      practice: `<div data-case="p_growth"></div>`
    } });
  Q.push({ t: 'growth', q: 'Selling an existing product through a new channel to new customer segments is:', o: ['Market development', 'Market penetration', 'Product development', 'Diversification'], a: '0', e: 'Existing product, new market or segment: market development.' },
    { t: 'growth', q: 'Option D has ROIC 160% and EP £7.5m; Option B has ROIC 80% and EP £10.5m. On value created:', o: ['B creates more value', 'D creates more value', 'They are equal', 'Cannot compare without revenue'], a: '0', e: 'EP measures absolute value; B creates £3m more despite the lower rate.' },
    { t: 'growth', q: 'A launch promises £80m revenue with 25% cannibalisation. Net new revenue:', o: ['£60m', '£80m', '£100m', '£20m'], a: '0', e: '80 × (1 − 0.25) = £60m.' });

  /* ================= 8 COST ================= */
  T.push({ id: 'cost', mod: 'm4', n: 8, title: 'Cost transformation', src: 'Session 8 deck, NexaTech case',
    lede: 'Cost transformation shifts spend from bad costs to good costs. It is not the same as cutting: the aim is to restore margin while protecting what customers pay for.',
    side: { f: ['Target EBITDA = revenue × target margin', 'Saving = base cost × % reduction'], k: ['Good costs fund strategy, differentiation, growth, capability', 'Bad costs add no customer value, or are redundant or inefficient', 'Quick wins (0–12 months) vs structural (12–24)', 'Sponsorship, metrics, benefits tracking matter as much as ideas'], t: ['"Just cut headcount"', 'Cutting the costs that protect the brand'] },
    tabs: {
      concept: `<p class="lead">When margins collapse, the instinct is to cut headcount. The better question is which costs create value for customers and which do not.</p>
${def('Good costs and bad costs', '<b>Good costs</b> directly support strategy, differentiation, growth or long-term capability. <b>Bad costs</b> add no customer value, are redundant or are inefficient.', 'Across-the-board cuts remove both. A transformation removes bad costs and reinvests part of the saving in good ones, so margins recover without weakening the business.')}
<h2>Classifying costs (from the Session 8 slides)</h2>
<div class="tw"><table><thead><tr><th>Cost</th><th>Usually</th><th>Why</th></tr></thead><tbody>
<tr><td>Next-generation R&amp;D</td><td class="pos">Good</td><td>Future products and differentiation</td></tr><tr><td>Cybersecurity upgrades</td><td class="pos">Good</td><td>Protects the business; a capability</td></tr><tr><td>Supplier quality audits</td><td class="pos">Good</td><td>Prevents warranty cost and brand damage</td></tr><tr><td>Customer loyalty incentives</td><td class="pos">Good, if retention pays back</td><td>Raises lifetime value</td></tr><tr><td>Retention bonuses for top engineers</td><td class="pos">Good</td><td>Protects capability</td></tr>
<tr><td>Duplicate IT systems across units</td><td class="neg">Bad</td><td>Redundant</td></tr><tr><td>Corporate hospitality boxes</td><td class="neg">Bad, usually</td><td>Little customer value</td></tr><tr><td>Executive offsite retreats</td><td class="neg">Bad, usually</td><td>Low return</td></tr><tr><td>Freight for rush shipments</td><td class="neg">Bad</td><td>Symptom of poor planning</td></tr>
<tr><td>Trade-show sponsorships, case competitions, charity events</td><td class="hur">Depends</td><td>Judge on measured return (leads, hiring, brand)</td></tr></tbody></table></div>
<h2>Why "just cut headcount" fails</h2>
<p>At NexaTech, headcount is £144m of a £420m cost base. Reaching a 10% margin (£42m) through people alone means removing about 920 of 3,160 staff, including the plant, warranty and sales teams that protect the brand. Meanwhile the real drivers sit elsewhere: fragmented procurement (£168m of materials), an under-used high-cost UK plant, rising warranty claims, inefficient freight, trade-show-heavy marketing and an outdated ERP.</p>
<div class="callout brass"><b>Questions the board should ask</b><ul><li>How do we balance savings with brand differentiation?</li><li>Which initiatives are least and most disruptive to culture?</li><li>Where do we reinvest savings (digital, R&amp;D, channels)?</li><li>Which go first, and which can be piloted?</li></ul></div>`,
      method: `<h2>Building a cost-transformation answer</h2>
<ol class="steps"><li>Size the gap: target EBITDA − current EBITDA.</li><li>Map the cost base: by category, headcount vs non-headcount, and the driver behind each increase.</li><li>Pick 3–4 initiatives; estimate savings as <b>% of a stated base</b>.</li><li>Classify each: quick win (0–12 months) or structural (12–24).</li><li>Risks and mitigations for each; what you will protect.</li><li>KPIs and owners: margin, unit cost, warranty rate, freight per unit, CSAT, savings realised vs plan.</li></ol>
<div class="layout">Initiative              Base   %       Saving   Timing     Risk → mitigation
Procurement consol.     168    3–5%    5–8      Quick      single-source → dual-source
UK plant consolidation  105    10–15%  10–15    Structural brand/redundancy → phase, redeploy
KPI: materials cost/unit, plant utilisation, EBITDA margin (monthly)</div>`,
      worked: `<div data-case="s8"></div>`,
      practice: `<h2>Practice: classify and size</h2><p>A firm with ₹300 Cr revenue and 3% EBITDA wants 9% within 18 months. Materials are ₹120 Cr (bought by three plants separately), logistics ₹25 Cr, and marketing ₹18 Cr of which ₹10 Cr is trade shows with falling return.</p><div class="q"><p class="qt">Size the gap and propose three initiatives with savings.</p><button class="reveal" aria-expanded="false" aria-controls="sol-cost-p">Show solution</button><div class="sol" id="sol-cost-p" hidden><div class="thesis">Gap = ₹18 Cr (from ₹9 Cr to ₹27 Cr). Procurement consolidation, freight optimisation and a trade-show-to-digital shift can deliver roughly ₹8–12 Cr; the rest needs structural work (SKU or plant rationalisation) or price.</div><div class="work">Target EBITDA = 300 × 9% = 27; current 9 → gap <b>₹18 Cr</b>
Procurement 3–5% × 120 = ₹3.6–6.0 Cr   (quick win)
Freight 10–15% × 25    = ₹2.5–3.8 Cr   (quick win)
Trade shows −30% × 10  = ₹3.0 Cr, reinvest ₹1 Cr in digital → net ₹2 Cr
Subtotal ≈ ₹8–12 Cr → remaining gap needs structural levers</div></div></div>`
    } });
  Q.push({ t: 'cost', q: 'Which is a "bad cost" in the Session 8 framing?', o: ['Duplicate IT systems across business units', 'Supplier quality audits', 'Cybersecurity upgrades', 'Next-generation R&D'], a: '0', e: 'Duplicate systems are redundant: they add no customer value.' },
    { t: 'cost', q: 'NexaTech needs £42m more EBITDA. Average cost per FTE is £45.6k. Headcount alone would require cutting about:', o: ['920 people', '420 people', '144 people', '2,100 people'], a: '0', e: '42 ÷ 0.0456 ≈ 920, about 29% of the people cost.' },
    { t: 'cost', q: 'The best description of cost transformation is:', o: ['Shifting spend from bad costs to good costs', 'Cutting every budget by the same percentage', 'Cutting headcount first', 'Deferring all capital spending'], a: '0', e: 'Session 8: transformation is about shifting spend, not just cutting.' });

  /* ================= 9 DEALS ================= */
  C.p_deals = { id: 'p_deals', title: 'Practice: a mid-market buyout', src: 'Practice · original case · £m', brief: '<p>A fund buys a business with EBITDA £15m at 9× (EV £135m), using 60% debt. In Year 5, EBITDA is £21m, the exit multiple is still 9×, and debt has fallen to £41m.</p>',
    qs: [{ q: 'Calculate equity in, equity out, MOIC, IRR and the value bridge.', mk: '8 marks', thesis: 'Equity grows from £54m to £148m: 2.74×, IRR about 22.3%. £54m from EBITDA growth, nothing from multiple change, £40m from debt paydown.',
      work: `Debt 81, equity <b>54</b>; exit EV 21 × 9 = 189; equity 189 − 41 = <b>148</b>
MOIC = 148 ÷ 54 = <b>2.74×</b>; IRR = 2.74^(1/5) − 1 = <b>22.3%</b>
Bridge: (21 − 15) × 9 = 54;  (9 − 9) × 21 = 0;  81 − 41 = 40;  54 + 54 + 0 + 40 = 148 ✓`, full: ['Bridge reconciles'], trap: ['Ignores debt at exit'] }] };
  T.push({ id: 'deals', mod: 'm4', n: 9, title: 'Deals, private equity and returns', src: 'Session 9 deck, PE teaser pack, screening template, value-creation menu, exit IRR worksheet; McKinsey reading',
    lede: 'Private equity buys businesses, improves them and sells them. Its returns come from three places: a better business, a higher multiple and paying down debt. Only the first is value creation in the operating sense.',
    side: { f: ['EV = EBITDA × multiple', 'Equity = EV − debt', 'MOIC = equity out ÷ equity in', 'IRR = MOIC^(1/n) − 1', 'Bridge: ΔEBITDA × entry multiple + Δmultiple × exit EBITDA + debt repaid'], k: ['Leverage magnifies gains and losses', 'Exit timing changes the multiple (8× / 10× / 9×)'], t: ['IRR as (MOIC − 1) ÷ years', 'Exit EV ÷ entry EV as the equity return'] },
    tabs: {
      concept: `<p class="lead">A PE fund raises money from investors for about ten years, buys companies, holds them four to six years, and is judged on IRR. The deal cycle: fundraising, sourcing, screening and due diligence, bidding and structuring, closing, value creation, exit.</p>
<h2>Screening a target</h2>
<div class="tw"><table><thead><tr><th>Metric</th><th>Why it matters</th><th>Question</th></tr></thead><tbody><tr><td>EBITDA size and margin</td><td>Scale and profitability; mid-market looks for €5–50m EBITDA with double-digit margins</td><td>Big and profitable enough?</td></tr><tr><td>Revenue growth</td><td>Momentum; faster growth commands higher multiples</td><td>Is the top line growing?</td></tr><tr><td>Cash conversion</td><td>High capex or working capital erodes returns</td><td>How much EBITDA is real cash?</td></tr><tr><td>Ownership / seller motivation</td><td>Founder succession, carve-out, VC-backed: complexity and leverage</td><td>Clean sale?</td></tr><tr><td>Fragmentation and position</td><td>Buy-and-build potential</td><td>Can this be the platform?</td></tr><tr><td>Exit potential</td><td>Routes and multiple arbitrage</td><td>Who buys it in 5 years?</td></tr></tbody></table></div>
<p>The teaser pack applies this: for example FleetTrack (SaaS, 90% gross margin, 40% growth, low capex) screens well for a growth fund; Atlas Lift &amp; Crane (25% margin but capex 35% of EBITDA, 6% growth) converts less EBITDA into cash.</p>
${def('Enterprise value and equity value', '<code>EV = EBITDA × multiple</code> (or market cap + net debt). <code>Equity = EV − debt</code>.', 'Debt holders are paid first; equity owns what is left. That is why paying down debt raises equity value even if EV is unchanged.')}
${def('MOIC and IRR', '<code>MOIC = equity proceeds ÷ equity invested</code>. <code>IRR</code> is the annualised return; from a single entry and exit, <code>MOIC^(1/years) − 1</code>.', 'MOIC shows how much; IRR shows how fast. Funds are paid on IRR, so they care about time held.')}
<div data-viz="evBridge"></div>
<h2>Value-creation levers (class menu)</h2>
<div class="tw"><table><thead><tr><th>Lever</th><th>Typical EBITDA impact</th><th>Cost</th></tr></thead><tbody><tr><td>Pricing optimisation</td><td>+3–8%</td><td>Low (&lt;1% of revenue)</td></tr><tr><td>SG&amp;A reduction</td><td>+5–10%</td><td>Low (one-off 1–2% of EBITDA)</td></tr><tr><td>Supply chain savings</td><td>+3–8%</td><td>Low–moderate</td></tr><tr><td>Cross-selling</td><td>+2–6%</td><td>Moderate</td></tr><tr><td>Channel expansion; digital</td><td>+3–7%</td><td>Moderate–high (2–4% of revenue)</td></tr><tr><td>Process automation</td><td>+2–6%</td><td>Moderate (2–3% of revenue)</td></tr><tr><td>Facilities consolidation</td><td>+3–7%</td><td>High one-off (3–5% of EBITDA)</td></tr><tr><td>Add-on acquisition</td><td>+10–20% + multiple expansion</td><td>High (20–50% of equity)</td></tr><tr><td>Management upgrade</td><td>Indirect: execution and exit multiple</td><td>Moderate</td></tr></tbody></table></div>
<div class="callout trap"><b>Why not only financial engineering?</b>Debt adds interest cost and reduces resilience; breaching covenants can wipe out equity even when the business is fine. Leverage boosts IRR when things go right and magnifies losses when they do not. With higher rates, investors now expect operational value creation (Session 1 reading).</div>`,
      method: `<h2>PE returns: the exam sequence</h2>
<ol class="steps"><li>Entry: EV (EBITDA × multiple), debt and equity split.</li><li>Exit: EBITDA at exit × exit multiple → EV; less debt outstanding → equity proceeds.</li><li>MOIC and IRR (state years).</li><li>Bridge: EBITDA growth at entry multiple, multiple change on exit EBITDA, deleveraging; check the sum.</li><li>Comment on quality: how much is operations vs re-rating vs leverage; timing and exit route.</li></ol>
<div data-calc="lbo"></div>`,
      worked: `<div data-case="s9"></div>`,
      practice: `<div data-case="p_deals"></div>`
    } });
  Q.push({ t: 'deals', q: 'Equity invested £50m; equity at exit £150m after 5 years. IRR is closest to:', o: ['24.6%', '40%', '30%', '15%'], a: '0', e: 'MOIC 3.0×; 3^(0.2) − 1 = 24.6%. Not (3 − 1) ÷ 5 = 40%.' },
    { t: 'deals', q: 'EBITDA rises from 20 to 30 with an unchanged 8× multiple. Value from EBITDA growth:', o: ['£80m', '£10m', '£240m', '£60m'], a: '0', e: '(30 − 20) × 8 = £80m.' },
    { t: 'deals', q: 'Which part of a PE gain reflects a better business?', o: ['EBITDA growth', 'Multiple expansion', 'Debt paydown', 'All three equally'], a: '0', e: 'Only EBITDA growth reflects improved operations; re-rating and deleveraging are market and financing effects.' });

  /* ================= 10 BUILD/BUY ================= */
  C.p_bb = { id: 'p_bb', title: 'Practice: build or buy a regional brand', src: 'Practice · original case · ₹ Cr, WACC 10%', brief: '<p>Build: invest ₹20 Cr now; cash flows of 3, 5, 6, 7, 8 in Years 1–5. Buy: pay ₹40 Cr now for cash flows of ₹9 Cr a year for 5 years, plus ₹2 Cr a year of synergies if integration works.</p>',
    qs: [{ q: 'Compare NPV and IRR. Which would you choose?', mk: '9 marks', thesis: 'Without synergies, buying destroys ₹5.9 Cr; with full synergies it edges ahead (NPV ₹1.7 Cr vs ₹1.1 Cr) but only if integration delivers every rupee. Build is the safer value creator; buy only if synergies are reliable.',
      work: `Build NPV = −20 + 3/1.1 + 5/1.1² + 6/1.1³ + 7/1.1⁴ + 8/1.1⁵ = <b>+₹1.1 Cr</b>; IRR ≈ <b>11.9%</b>
Buy NPV  = −40 + 9 × 3.791 = <b>−₹5.9 Cr</b>
Buy + synergies = −40 + 11 × 3.791 = <b>+₹1.7 Cr</b>; IRR ≈ <b>11.6%</b>`, full: ['NPV as the decision rule', 'Synergy dependence'], trap: ['Picks buy on cash flow size'] }] };
  T.push({ id: 'buildbuy', mod: 'm4', n: 10, title: 'Build, buy, partner or franchise; M&A synergies', src: 'Session 10 AlphaCare case; Session 11 Brewster case and synergy workbook; course outline (capital allocation, M&A)',
    lede: 'The same growth goal can be reached by building, buying, partnering or franchising. Choose on value (NPV), then test capital, control, speed and execution risk. In an acquisition, pay for synergies you control, never for hope.',
    side: { f: ['NPV = Σ CFₜ ÷ (1 + WACC)ᵗ', 'IRR: NPV = 0', 'Payback = investment ÷ annual cash flow', 'Max price = standalone + PV(synergies) − integration', 'PV perpetuity = annual ÷ r'], k: ['NPV decides between mutually exclusive options', 'IRR favours small, fast projects', 'Cost synergies are more reliable than revenue synergies'], t: ['Choosing on IRR alone', 'Applying synergy % to the combined cost base', 'Ignoring integration cost'] },
    tabs: {
      concept: `<p class="lead">AlphaCare has £50m for the UK. It can build nurseries from scratch, buy a 25-site chain, or franchise. Each answers the same question at a different price, speed and level of control.</p>
<div class="tw"><table><thead><tr><th></th><th>Build</th><th>Buy</th><th>Partner / franchise</th></tr></thead><tbody><tr><td>Capital</td><td>High, phased</td><td>High, up front, includes a premium</td><td>Low (partners fund sites)</td></tr><tr><td>Speed</td><td>Slow (sites, licences, ramp-up)</td><td>Immediate scale</td><td>Fast</td></tr><tr><td>Control</td><td>Full</td><td>High after integration</td><td>Low</td></tr><tr><td>Key risk</td><td>Execution, slow ramp</td><td>Overpaying, integration, culture</td><td>Quality, brand dependence</td></tr><tr><td>Return profile</td><td>Highest long-term if it works</td><td>Depends on price vs synergies</td><td>High ROIC, small absolute value</td></tr></tbody></table></div>
${def('NPV (net present value)', 'Today\'s value of future cash flows discounted at WACC, minus the investment. <code>NPV = Σ CFₜ ÷ (1 + r)ᵗ − I₀</code>.', 'A pound next year is worth less than a pound today because it could be invested at WACC. Positive NPV means the project earns more than investors require, in pounds. Between mutually exclusive options using the same capital, choose the highest NPV.')}
${def('IRR and payback', 'IRR is the discount rate that makes NPV zero; accept if IRR &gt; WACC. Payback is how long until cumulative cash repays the investment.', 'IRR ignores scale (a 22% return on £10m creates less than 18% on £50m) and can mislead with unusual cash flows; payback ignores everything after the payback date. Use both as checks on risk and efficiency, not as the decision.')}
<div data-viz="occupancy"></div>
<h2>Acquisitions: synergies vs premium</h2>
${def('Synergies', 'Extra value from combining: cost synergies (procurement, overheads, systems, marketing) and revenue synergies (cross-selling, pricing). Value them as a present value, net of integration costs.', 'The buyer usually pays a premium over standalone value. The deal creates value for the buyer only if PV(synergies) − integration costs exceeds that premium. Cost synergies sit within management\'s control; revenue synergies depend on customers.')}
<div class="eq">Maximum price = standalone value + PV(synergies) − integration costs<small>Brewster/BeanCraft: about £5.8m a year of cost synergies (applied to BeanCraft\'s duplicated costs) ≈ £72m as a perpetuity at 8%, before take-up risk; integration £5m.</small></div>
<div class="callout trap"><b>Fix the core first</b>Brewster\'s own operating margin fell from 12.7% to 1.1% as store traffic dropped and costs rose. Buying a better-margin brand does not fix that, and £3m of operating profit cannot carry a £70m deal.</div>`,
      method: `<h2>Build-vs-buy answer sequence</h2>
<ol class="steps"><li>Market attractiveness (separate demand from returns).</li><li>Economics of the unit (nursery, store, plant): revenue, cost structure, margin, sensitivity to the key driver.</li><li>Options table: investment, NPV, IRR, payback, scale, control, risks.</li><li>Decide on NPV; explain why IRR or payback rank differently.</li><li>Stress-test: risk-weighted EBITDA (e.g. 30% chance of a labour shock), required occupancy or synergy capture.</li><li>For M&amp;A: synergies with stated base, PV, integration cost, maximum price vs price asked.</li><li>Recommendation with staging, deal protections and KPIs.</li></ol>
<div data-calc="npv"></div>`,
      worked: `<div data-case="s10"></div><div data-case="s11"></div>`,
      practice: `<div data-case="p_bb"></div>`
    } });
  Q.push({ t: 'buildbuy', q: 'AlphaCare: Acquire NPV £12m IRR 18%; Franchise NPV £6m IRR 22%. Using the same budget, value-maximising choice is:', o: ['Acquire, highest NPV', 'Franchise, highest IRR', 'Either, they are equivalent', 'Build, longest life'], a: '0', e: 'For mutually exclusive uses of capital, NPV measures the value created; IRR ignores scale.' },
    { t: 'buildbuy', q: 'Synergies of £4m a year forever at 8%, integration £10m. Maximum premium over standalone value:', o: ['£40m', '£50m', '£4m', '£32m'], a: '0', e: 'PV = 4 ÷ 0.08 = £50m; minus £10m integration = £40m.' },
    { t: 'buildbuy', q: 'A nursery\'s margin falls from 9% to 5% when occupancy drops from 85% to 75% mainly because:', o: ['Labour (62% of revenue) is largely fixed by staffing ratios', 'Rent rises with occupancy', 'Fees fall automatically', 'Food costs are fixed'], a: '0', e: 'High fixed costs give high operating leverage, so revenue falls faster than costs.' });
})();
