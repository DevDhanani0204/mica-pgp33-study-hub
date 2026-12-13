/* Topics 11–14, Formula Lab, topic map */
(function () {
  const T = HB.topics, C = HB.cases, Q = HB.quiz;
  const def = (h, d, w) => `<div class="defcard"><h4>${h}</h4><p class="d">${d}</p><p class="why">${w}</p></div>`;

  /* ================= 11 DIGITAL ================= */
  C.p_digital = { id: 'p_digital', title: 'Practice: automating invoice processing', src: 'Practice · original case · ₹', brief: '<p>400,000 invoices a year cost ₹60 each to process by hand; automated ones cost ₹12. The system automates 70%, costs ₹40 lakh a year in licences and ₹1.5 Cr to implement. Tax 25%, WACC 12%.</p>',
    qs: [{ q: 'Does automation create value? What automation rate is needed to earn WACC?', mk: '8 marks', thesis: 'Yes: net saving ₹94.4 lakh, ROIC 47.2%, payback 1.6 years. It earns WACC at a 33.3% automation rate, so there is a wide safety margin.',
      work: `Gross = 280,000 × (60 − 12) = <b>₹1.344 Cr</b>; net = 1.344 − 0.40 = <b>₹0.944 Cr</b>
NOPAT = 0.944 × 0.75 = ₹0.708 Cr; ROIC = 0.708 ÷ 1.5 = <b>47.2%</b>; payback = 1.5 ÷ 0.944 = <b>1.6 yrs</b>
ROIC = 12% needs NOPAT 0.18 → net 0.24 → gross 0.64 Cr → 133,333 invoices = <b>33.3%</b>`, full: ['Licence as opex', 'Break-even rate'], trap: ['Licence as capital'] }] };
  T.push({ id: 'digital', mod: 'm4', n: 11, title: 'Digital transformation and automation', src: 'Session 12 deck, ServeQuick case (outline Session 11)',
    lede: 'A digital investment must pass the same test as any other: ROIC above WACC on the capital it uses. Automation changes the shape of costs, and the order in which you judge phases matters.',
    side: { f: ['Net saving = automated × (manual − auto cost) − licence', 'ROIC = net saving × (1 − t) ÷ implementation capital', 'Payback = capital ÷ net saving (pre-tax)'], k: ['Licence = opex; implementation = capital', 'Judge each phase on its marginal ROIC', 'Automating a bad process makes a faster bad process'], t: ['Approving on combined ROIC', 'Counting redeployed staff as cash savings'] },
    tabs: {
      concept: `<p class="lead">Automation asks one question about every task: does it need a human? If not, a system can do it faster, cheaper and the same way every time.</p>
${def('Automation', 'Replacing a manual task with a system. A human team\'s cost rises with every contact (4–8 minutes each, business hours, variable quality); an automated system has a high fixed cost and a very low cost per extra contact, runs 24/7 and gives consistent answers.', 'It turns variable cost into mostly fixed cost. After break-even, volume can grow with little extra cost: digital transformation changes economics, not just processes.')}
${def('Digital operating model', 'The process, data, roles, governance and customer experience redesigned around the technology.', 'Installing a chatbot is not transformation. Most programmes fail because only the technology changes and everything else stays the same.')}
<div data-viz="automation"></div>
<h2>Three ways digital creates value</h2>
<div class="grid2"><div class="card"><h4>Cost reduction</h4><p>Lower cost per transaction → NOPAT margin up.</p></div><div class="card"><h4>Revenue uplift</h4><p>Better retention and pricing (24/7 service, faster resolution) → NOPAT margin up.</p></div><div class="card"><h4>Capital efficiency</h4><p>Same output with less capital (e.g. AI forecasting cuts inventory) → capital turns up.</p></div></div>
<p>All three improve ROIC; the formula does not change. AI adds pattern recognition and exceptions handling on top of rule-based automation, but needs good data, monitoring and human oversight.</p>
<h2>Good digital spend, or bad?</h2>
<div class="tw"><table><tbody><tr><td>AI demand forecasting that cuts inventory 15%</td><td class="pos">Good: capital turns</td></tr><tr><td>Machine-learning pricing that lifts revenue 2%</td><td class="pos">Good: margin</td></tr><tr><td>A new app that copies the website</td><td class="neg">Bad: no new value</td></tr><tr><td>Software upgrade at 3 years and 4× budget</td><td class="neg">Bad: capital overrun kills ROIC</td></tr><tr><td>Automating a process being discontinued next year</td><td class="neg">Bad: no payback period</td></tr></tbody></table></div>
<div class="callout trap"><b>Where savings really come from</b>Cash savings arrive through natural attrition and avoided hiring as volumes grow. Redeploying agents to higher-value work is capacity, not a cost saving, unless headcount actually falls. Always keep a path to a human agent.</div>`,
      method: `<h2>Automation business case, in order</h2>
<ol class="steps"><li>Automated volume = total × automation rate.</li><li>Gross saving = automated volume × (manual − automated cost).</li><li>Net saving = gross − annual licence (opex).</li><li>NOPAT = net × (1 − tax); ROIC = NOPAT ÷ implementation capital; payback = capital ÷ net saving.</li><li>For a second phase: <b>marginal</b> ROIC on its own first, then combined.</li><li>Sensitivity: automation rate needed for ROIC = WACC; non-cost benefits; execution risks and KPIs.</li></ol>
<div data-calc="auto"></div>`,
      worked: `<div data-case="s12"></div>`,
      practice: `<div data-case="p_digital"></div>`
    } });
  Q.push({ t: 'digital', q: 'In the ServeQuick method, the annual platform licence is treated as:', o: ['An operating cost deducted before tax', 'Invested capital', 'Ignored', 'A one-off cost'], a: '0', e: 'The licence recurs every year, so it reduces the net saving; implementation is the capital.' },
    { t: 'digital', q: 'Phase 2 marginal ROIC is 7.4%, combined ROIC 24.7%, WACC 12%. The board should:', o: ['Not approve Phase 2 on these numbers', 'Approve because combined ROIC beats WACC', 'Cancel Phase 1 too', 'Approve because ROIC is positive'], a: '0', e: 'Each increment must clear WACC on its own; the blend hides a value-destroying phase.' },
    { t: 'digital', q: 'Automation mainly changes a cost structure from:', o: ['Variable to mostly fixed', 'Fixed to variable', 'Capital to labour', 'Opex to tax'], a: '0', e: 'High fixed cost, low marginal cost per transaction.' });

  /* ================= 12 INNOVATION ================= */
  C.p_innov = { id: 'p_innov', title: 'Practice: commit now or pilot first?', src: 'Practice · original case · ₹ Cr', brief: '<p>Full launch costs ₹30 Cr with a 40% chance of ₹90 Cr total NOPAT (else write-off). Alternatively a ₹6 Cr pilot: 50% chance it meets milestones; then ₹24 Cr more with a 70% chance of the same ₹90 Cr.</p>',
    qs: [{ q: 'Calculate EV of each route and the option value of staging.', mk: '8 marks', thesis: 'Full launch EV +₹6 Cr; staged EV +₹13.5 Cr. The pilot adds ₹7.5 Cr of option value, so stage it.',
      work: `Full: 0.4 × (90 − 30) + 0.6 × (−30) = 24 − 18 = <b>+₹6 Cr</b>; break-even p = 30 ÷ 90 = 33.3%
Stage 2: 0.7 × (90 − 24) + 0.3 × (−24) = 46.2 − 7.2 = ₹39 Cr
Staged: −6 + 0.5 × 39 = <b>+₹13.5 Cr</b>;  option value = 13.5 − 6 = <b>₹7.5 Cr</b>`, full: ['Stage-2 EV conditional on milestones', 'Option value'], trap: ['Adds pilot cost twice'] }] };
  T.push({ id: 'innovation', mod: 'm5', n: 12, title: 'Innovation, disruption and expected value', src: 'Session 13 deck, NovaBite case; Seminar: Vayu Motors (innovation portfolio)',
    lede: 'Uncertain bets cannot be judged on a single forecast. Use expected value, look hard at the downside, and stage investments so you can stop when you learn you are wrong.',
    side: { f: ['Net value = total NOPAT − investment', 'EV = Σ p × net value', 'Break-even p = investment ÷ NOPAT (write-off case)', 'Staged EV = −pilot + P(met) × Stage-2 EV', 'Option value = staged EV − full EV'], k: ['Disruption wins by being different first, not better', '70/20/10 is a heuristic', 'Positive EV is a starting point, not the only criterion'], t: ['EV = p × NOPAT (forgetting the investment)', '"Negative EV: never invest"'] },
    tabs: {
      concept: `<p class="lead">Nokia had 40% of the global phone market in 2007 and sold its phone business by 2013. Incumbents rarely miss disruption out of stupidity; they optimise for the wrong time horizon.</p>
${def('Sustaining vs disruptive innovation', '<b>Sustaining:</b> a better product for the same customers (iPhone 15 vs 14). <b>Disruptive:</b> starts simpler and cheaper, aimed at overlooked or new customers, improves and moves upmarket (Jio\'s free data; Zipp\'s fleet scooters).', 'Incumbents ignore disruptors because they start small, responding would cannibalise their margins, and every ROIC signal says "serve existing customers". By the time the threat is obvious, it is late.')}
${def('Expected value (EV)', '<code>EV = Σ (probability × net value)</code>, where net value = total NOPAT over the life − initial investment (undiscounted in class).', 'A single forecast hides the range. EV is what the bet is worth on average; scenarios show what can go wrong.')}
${def('Option value and staging', 'The right, but not the obligation, to invest more later. A small bet buys information; scale only on proof, stop otherwise.', 'Staging limits the downside while keeping the upside. Vayu\'s SwapGrid: −₹10 Cr as one bet, +₹13.5 Cr staged, so the option to stop is worth ₹23.5 Cr.')}
<div data-viz="evTree"></div>
<h2>Scenario analysis</h2>
<p>Base case is the decision basis, the upside shows the value at stake, and the <b>downside is the most important</b>: can the business survive if this fails?</p>
<h2>Portfolio thinking</h2>
<div class="grid2"><div class="card"><h4>Core ~70%</h4><p>Improve existing products for existing customers; known ROIC (NovaBite A, Vayu Neo).</p></div><div class="card"><h4>Adjacent ~20%</h4><p>New products or markets with related capabilities (NovaBite B, Vayu Fleet).</p></div><div class="card"><h4>Transformational ~10%</h4><p>New business models, future disruption bets (NovaBite C, SwapGrid).</p></div></div>
<p>70/20/10 is an illustrative heuristic, not a rule; the right mix depends on how exposed the core is to disruption.</p>
<div class="callout brass"><b>The experimentation mindset</b>Write the hypothesis before you start; set scale and stop thresholds up front (SwapGrid: 20,000 swaps a week at 60% utilisation); treat failure as data and stop before full capital is committed.</div>`,
      method: `<h2>Evaluating uncertain bets</h2>
<ol class="steps"><li>Net value in each scenario = NOPAT − investment (write-off = −investment).</li><li>EV = Σ p × net value; check probabilities add to 1.</li><li>Break-even probability; worst case and its probability.</li><li>Staged option: Stage-2 EV given milestones met; staged EV; option value.</li><li>Portfolio: classify core/adjacent/transformational; compare with budget and heuristic.</li><li>Beyond EV: capabilities, learning value, cost of not investing if a rival does, time value (NPV) and ROIC vs WACC.</li></ol>
<div data-calc="ev"></div>`,
      worked: `<div data-case="s13"></div>`,
      practice: `<div data-case="p_innov"></div>`
    } });
  Q.push({ t: 'innovation', q: 'Invest ₹10 Cr; 60% chance of ₹25 Cr total NOPAT, else write-off. EV:', o: ['₹5 Cr', '₹15 Cr', '₹9 Cr', '−₹4 Cr'], a: '0', e: '0.6 × 15 + 0.4 × (−10) = 9 − 4 = ₹5 Cr.' },
    { t: 'innovation', q: 'Break-even success probability for ₹20 Cr invested to earn ₹75 Cr NOPAT (else write-off):', o: ['26.7%', '20%', '75%', '37.5%'], a: '0', e: '20 ÷ 75 = 26.7%.' },
    { t: 'innovation', q: 'Incumbents often miss disruptive innovations because:', o: ['Responding would cannibalise current margins and the disruptor starts small', 'They lack money', 'Disruptors are always better products', 'Customers dislike cheap products'], a: '0', e: 'Session 13: they optimise for the wrong time horizon.' });

  /* ================= 13 MEASURE ================= */
  C.p_measure = { id: 'p_measure', title: 'Practice: two firms, one board question', src: 'Practice · original data · ₹ Cr', brief: '<p>AlphaTex: ROIC 18%, WACC 9%, invested capital ₹2,000 Cr. ByteWorks: ROIC 30%, WACC 12%, capital ₹500 Cr. ByteWorks\' share price went from ₹250 to ₹330 over 3 years with ₹20 of dividends per share; market cap ₹4,000 Cr, net debt ₹500 Cr, EBITDA ₹450 Cr.</p>',
    qs: [{ q: 'Which creates more value? Calculate ByteWorks\' TSR and EV/EBITDA.', mk: '8 marks', thesis: 'AlphaTex creates more value (EP ₹180 Cr vs ₹90 Cr) despite a lower ROIC. ByteWorks: TSR 11.9% a year; EV/EBITDA 10×.',
      work: `EP AlphaTex = (18% − 9%) × 2,000 = <b>₹180 Cr</b>;  ByteWorks = (30% − 12%) × 500 = <b>₹90 Cr</b>
TSR = ((330 + 20) ÷ 250)^(1/3) − 1 = <b>11.9%</b>
EV = 4,000 + 500 = 4,500;  EV/EBITDA = 4,500 ÷ 450 = <b>10×</b>`, full: ['EP not ROIC for amount', 'TSR with dividends and correct years'], trap: ['TSR without annualising'] }] };
  T.push({ id: 'measure', mod: 'm5', n: 13, title: 'Measuring value creation', src: 'Session 14 decks (both sections), four-company case; Seminar: Vayu benchmark',
    lede: 'No single number captures value. ROIC gives the rate, economic profit the amount, TSR what shareholders actually received, and multiples what the market expects next. KPIs tell you where they are heading.',
    side: { f: ['EP = (ROIC − WACC) × IC', 'TSR = ((P₁ + D) ÷ P₀)^(1/n) − 1', 'P/E = market cap ÷ net profit', 'EV = market cap + net debt', 'EV/EBITDA, EV/Revenue'], k: ['Value = spread × scale', 'A great business can be a poor investment', 'Multiples = ROIC, growth, duration, risk', 'Every KPI traces to margin or capital turns'], t: ['One WACC for all companies', 'P/E for a loss-maker', 'Highest TSR = best business'] },
    tabs: {
      concept: `<p class="lead">Two CEOs, same company, same year. "Profit is up 40%: great year." "ROIC is below WACC: we destroyed value." Both can be right about their numbers; only one is answering the right question.</p>
<h2>Four levels of measurement</h2>
<div class="tw"><table><thead><tr><th>Level</th><th>Metrics</th><th>What they tell us</th></tr></thead><tbody><tr><td>Investment appraisal</td><td>NPV, IRR, payback</td><td>Is a proposed investment attractive?</td></tr><tr><td>Operating value creation</td><td>ROIC, economic profit, free cash flow</td><td>Is the business generating economic value?</td></tr><tr><td>Business valuation</td><td>EV/EBITDA, EV/EBIT, P/E</td><td>What is the business worth relative to earnings?</td></tr><tr><td>Investor returns</td><td>TSR, MOIC, equity IRR</td><td>What did shareholders actually earn?</td></tr></tbody></table></div>
<div data-viz="epSpread"></div>
${def('Economic profit vs ROIC', 'ROIC is the rate; EP is the absolute value created: spread × capital.', 'A higher ROIC does not always mean more value. Value depends on the return spread and on how much capital earns it. A board judging a CEO should look at EP (with ROIC as a guard against over-investing).')}
${def('Total shareholder return (TSR)', 'Share-price gain plus dividends, annualised: <code>((P_end + dividends) ÷ P_start)^(1/n) − 1</code>.', 'TSR depends on beating expectations. A great business whose quality is already priced in can deliver modest TSR; a weak business the market expects to recover can deliver high TSR. You can be a great business and a poor investment.')}
${def('Valuation multiples', '<b>P/E</b> = price ÷ earnings per share (years of earnings paid for). <b>EV/EBITDA</b> compares across capital structures. <b>P/B</b> &gt; 1 implies expected returns above the cost of equity. EV/Revenue works for loss-makers.', 'A high multiple is not "expensive"; it is an expectation. Four drivers: ROIC well above WACC, growth at ROIC &gt; WACC, duration of the advantage, and risk.')}
<h2>KPIs: connecting operations to value</h2>
<div class="tw"><table><thead><tr><th>Business</th><th>Drives margin</th><th>Drives capital turns</th></tr></thead><tbody><tr><td>Infrastructure / projects</td><td>Order backlog, project margins</td><td>Asset utilisation, project delays</td></tr><tr><td>Retail</td><td>Same-store sales, gross margin %</td><td>Inventory days, working capital %</td></tr><tr><td>Pharma</td><td>R&amp;D pipeline, patent expiry risk</td><td>Receivables days, inventory turns</td></tr><tr><td>Technology</td><td>Churn, revenue per employee</td><td>CAC payback, working capital efficiency</td></tr></tbody></table></div>`,
      method: `<h2>Benchmarking several companies</h2>
<ol class="steps"><li>ROIC, NOPAT margin and capital turns for each.</li><li>EP using <b>each company's own WACC</b>; re-rank; explain changes (spread × scale).</li><li>TSR (with dividends, annualised), P/E (n/m if loss), EV = market cap + net debt, EV/EBITDA, EV/Revenue.</li><li>Read the gaps: where ROIC and TSR diverge, what the market expects (ROIC, growth, duration, risk).</li><li>Pick one metric for the purpose asked (CEO evaluation: EP over several years) and two KPIs per lever.</li></ol>
<div data-calc="tsr"></div>`,
      worked: `<div data-case="s14"></div><div data-case="vayu"></div>`,
      practice: `<div data-case="p_measure"></div>`
    } });
  Q.push({ t: 'measure', q: 'Company A: ROIC 40%, WACC 13%, IC ₹750 Cr. Company B: ROIC 24%, WACC 11%, IC ₹3,000 Cr. More economic profit:', o: ['B (₹390 Cr vs ₹202.5 Cr)', 'A (higher ROIC)', 'Equal', 'Cannot tell'], a: '0', e: 'EP = spread × capital: A 27% × 750 = 202.5; B 13% × 3,000 = 390.' },
    { t: 'measure', q: 'A strong business delivers only 5% TSR. The most likely reason:', o: ['Its strong returns were already priced in', 'It destroyed value', 'TSR excludes dividends', 'Its WACC is too low'], a: '0', e: 'TSR reflects performance against expectations.' },
    { t: 'measure', q: 'Share price ₹400 → ₹520 over 5 years with ₹40 dividends. Annualised TSR:', o: ['7.0%', '40%', '8%', '6.0%'], a: '0', e: '(560 ÷ 400)^(0.2) − 1 = 1.4^0.2 − 1 = 6.96%.' });

  /* ================= 14 CEO ================= */
  C.p_ceo = { id: 'p_ceo', title: 'Practice: a one-page value plan', src: 'Practice · original case · ₹ Cr, tax 25%, WACC 10%, EV/EBIT 11×', brief: '<p>EBIT ₹1,000 Cr, invested capital ₹6,000 Cr. Options: (a) growth: invest ₹800 Cr for +₹160 Cr EBIT; (b) release ₹500 Cr of working capital; (c) cost programme: +₹100 Cr EBIT for ₹120 Cr one-off; (d) capacity: ₹1,000 Cr for +₹90 Cr EBIT.</p>',
    qs: [{ q: 'Which options create value? Build the plan and value it at 11×.', mk: '12 marks', thesis: 'Do a, b and c; reject d (6.75% on new capital). ROIC rises from 12.5% to 15.0%, EP from ₹150 Cr to ₹315 Cr, and EV from ₹11,000 Cr to ₹13,860 Cr at an unchanged multiple.',
      work: `Today: NOPAT 750; ROIC 12.5%; EP 750 − 600 = <b>150</b>
(a) ΔNOPAT 120 on 800 → 15% → ΔEP +40     (b) 500 × 10% → ΔEP +50
(c) ΔNOPAT 75 → ΔEP +75 (one-off 120)       (d) 67.5 on 1,000 → <b>6.75%</b> → ΔEP −32.5 ✗
Plan a+b+c: EBIT 1,260; NOPAT 945; IC 6,000 + 800 − 500 = 6,300
ROIC = <b>15.0%</b>; EP = 945 − 630 = <b>315</b>
EV 1,000 × 11 = 11,000 → 1,260 × 11 = <b>13,860</b> (+2,860 better business)`, full: ['Rejects d explicitly', 'Full roll-up with IC', 'EV split'], trap: ['Includes everything with positive EBIT'] }] };
  T.push({ id: 'ceo', mod: 'm5', n: 14, title: 'The CEO value-creation plan', src: 'Sessions 15–16 decks, NexaGroup case; Seminar: Kaveri Home Appliances workbook',
    lede: 'Everything comes together: diagnose where value is made and destroyed, rank growth, margin and capital levers on economic profit, choose a few, roll them up into a three-year plan, and show what it is worth.',
    side: { f: ['Divisional EP = NOPAT − WACC × IC', 'ΔEP (capital release) = released × WACC − NOPAT lost', 'EV = EBIT × multiple', 'Better business = ΔEBIT × today\'s multiple', 'Re-rating = EBIT_end × Δmultiple'], k: ['Growth problem vs value-creation problem', 'Releasing ₹1 of capital saves ₹WACC a year', 'Say what you will stop doing', 'Lead with the value you control'], t: ['Ranking initiatives by revenue', 'Rejecting a divestment because of a book loss', 'Choosing a margin cut that looks good only in year one'] },
    tabs: {
      concept: `<p class="lead">"NexaGroup does not have a growth problem. It has a value creation problem." Revenue grew 14% in two years; invested capital grew 21%; economic profit fell 28%.</p>
<div data-viz="capitalMap"></div>
<h2>Three families of levers</h2>
<div class="grid2"><div class="card"><h4>Growth</h4><p>Invest where incremental ROIC &gt; WACC; rank by incremental EP (or EP per rupee when cash is scarce).</p></div><div class="card"><h4>Margin</h4><p>Procurement, shared services, automation, portfolio simplification. Prefer changes that last; beware cuts that boost year one and erode share later (Kaveri's advertising cut).</p></div><div class="card"><h4>Capital</h4><p>Inventory, receivables, idle assets, capex discipline, divestment. Each rupee released saves WACC on it every year.</p></div></div>
${def('Capital release and divestment', 'Freeing capital tied up in the business. <code>ΔEP ≈ capital released × WACC − NOPAT lost</code>.', 'A unit earning below WACC destroys value every year. Selling it can raise EP even if the price is below book value: the book loss is sunk; what matters is whether the price beats the unit\'s value in your hands and what the freed capital earns next.')}
${def('Better business vs re-rating', 'Split the EV gain: <code>(EBIT_end − EBIT_now) × today\'s multiple</code> is the part management controls; <code>EBIT_end × (exit multiple − today\'s)</code> is the part investors decide.', 'Plans that depend on a re-rating are hopes. Investors believe plans that show the controllable part first, with evidence after 12 months.')}
<h2>What a CEO plan must contain (Session 16)</h2>
<ol><li><b>Strategic priorities:</b> no more than five initiatives and why.</li><li><b>Financial outcomes:</b> FY26 vs FY29 revenue, margin, NOPAT, invested capital, ROIC, EP.</li><li><b>Enterprise value:</b> EV uplift with a multiple sensitivity (e.g. 10× / 12× / 14×).</li><li><b>Execution roadmap:</b> sequencing, dependencies, owners, risks.</li><li><b>Investor narrative:</b> why shareholders should believe it, what you will stop doing, and the evidence you will show after 12 months.</li></ol>`,
      method: `<h2>The full plan in seven moves</h2>
<ol class="steps"><li><b>Diagnose:</b> group trend (revenue vs capital vs NOPAT), divisional ROIC and EP, share of capital vs share of EBIT, competitive position.</li><li><b>Growth:</b> incremental margin, NOPAT, ROIC, EP for each; reject those below WACC.</li><li><b>Margin:</b> NOPAT gain vs one-off cost (payback); lasting vs year-one effects.</li><li><b>Capital:</b> EP from release; divestment logic.</li><li><b>Choose ≤ 5</b> within constraints (cash limit, ROIC target); state what you stop.</li><li><b>Roll up FY0 → FY3:</b> revenue, EBIT, NOPAT, IC, ROIC, EP; check constraints.</li><li><b>Value:</b> EV at today's multiple and a range; split into better business vs re-rating; KPIs, owners and 12-month proof points.</li></ol>
<div data-calc="evsplit"></div><div data-calc="ep"></div>`,
      worked: `<div data-case="s15"></div><div data-case="kaveri"></div>`,
      practice: `<div data-case="p_ceo"></div>`
    } });
  Q.push({ t: 'ceo', q: 'Releasing ₹700 Cr of inventory with no EBIT effect, WACC 10%, changes EP by:', o: ['+₹70 Cr a year', '+₹700 Cr once', '₹0', '+₹7 Cr'], a: '0', e: 'Capital charge falls by 700 × 10% = ₹70 Cr every year.' },
    { t: 'ceo', q: 'EBIT rises from 800 to 940; multiple stays 10×. Value from a better business:', o: ['₹1,400 Cr', '₹9,400 Cr', '₹140 Cr', '₹1,880 Cr'], a: '0', e: '(940 − 800) × 10 = ₹1,400 Cr.' },
    { t: 'ceo', q: 'A division earns NOPAT ₹270 Cr on ₹16,000 Cr of capital (WACC 10%). Selling it for ₹12,000 Cr (below book) changes group EP by about:', o: ['+₹1,330 Cr', '−₹4,000 Cr', '−₹270 Cr', '₹0'], a: '0', e: 'Removes a ₹1,600 Cr capital charge and ₹270 Cr of NOPAT: +₹1,330 Cr. The book loss is sunk.' },
    { t: 'ceo', q: 'Kaveri\'s brand-advertising cut adds ₹37.5 Cr of EP in FY27 but −₹15 Cr from FY29. It is:', o: ['Short-term cost cutting that destroys value', 'Genuine value creation', 'A capital lever', 'Neutral'], a: '0', e: 'Lost share outweighs the saving once it shows through: judge the lasting effect.' });

  /* ================= Formula Lab ================= */
  HB.lab = `<h2>Value: ROIC and economic profit</h2><div data-calc="ep"></div><div data-calc="inc"></div>
<h2>Customers and pricing</h2><div data-calc="unit"></div><div data-calc="price"></div>
<h2>Capital allocation</h2><div data-calc="npv"></div><div data-calc="lbo"></div><div data-calc="auto"></div>
<h2>Uncertainty</h2><div data-calc="ev"></div>
<h2>Measuring and valuing</h2><div data-calc="tsr"></div><div data-calc="evsplit"></div>`;

  /* topic map on the start page */
  HB.start.html = HB.start.html.replace('<div class="mapgrid" id="topicMap"></div>', `<div class="mapgrid" id="topicMap">${T.map(t => `<a href="#/t/${t.id}"><small>Topic ${t.n} · ${HB.modules.find(m => m.id === t.mod).sessions}</small><b>${t.title}</b><span>${t.lede.split('. ')[0]}.</span></a>`).join('')}</div>`);
})();
