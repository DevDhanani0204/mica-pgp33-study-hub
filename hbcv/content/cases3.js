/* Seminar cases (Section A & B). Numbers from model.py and the seminar workbooks */
(function () {
  const C = HB.cases;

  C.paints = {
    id: 'paints', title: 'Asian Paints vs Birla Opus: same walls, different returns', src: 'Seminar 2 · Industry structure + competitive advantage · ₹ Cr',
    brief: `<p>India's decorative paint market (₹72,000–80,000 Cr, growing 8–10%) was a quiet club for decades. In January 2024 Grasim launched Birla Opus at full scale. Asian Paints still holds about half the market; Birla Opus reached about 10% in two years while losing roughly ₹300 Cr before tax every quarter.</p>`,
    ex: [
      { t: 'Two positions at a glance', head: ['Item', 'Asian Paints', 'Birla Opus'], rows: [['Share of decorative sales', '~50% (59% in 2023)', '~10% (Mar 2026)'], ['FY26 results', 'Revenue ₹35,584 Cr; net profit ₹4,325 Cr', 'Revenue doubled; ~₹300 Cr pre-tax loss a quarter'], ['Capacity', '~2.9m kilolitres, 26 plants', '1,332m litres, 6 plants (~₹9,700 Cr capex)'], ['Reach', '169,000+ outlets, tinting machines', '8,000+ towns'], ['Pre-tax ROCE', '42% (FY15) · 38% (FY24) · 26% (FY26)', 'Negative'], ['How it competes', 'Availability, service, brand, new products', 'Dealer incentives, 10% discounts, premium range']] }
    ],
    qs: [
      { q: 'What made decorative paints an attractive industry, and what changed?', mk: '8 marks',
        thesis: 'Weak forces protected a high profit pool: few rivals, fragmented buyers who choose rarely and on a painter\'s advice, and a costly distribution system that deterred entry. A deep-pocketed entrant has now raised rivalry, and the leader\'s ROCE fell from 38% to 26% in two years.',
        interp: `<ul><li><b>Rivalry:</b> low (four players) until 2024; now high (Birla Opus, JSW + Akzo Nobel).</li><li><b>Buyers:</b> households buy every 5–6 years, guided by painters and dealers, so they rarely shop on price: weak buyer power.</li><li><b>Suppliers:</b> titanium dioxide and petrochemicals swing in price (+20–25% in FY26), a moderate force.</li><li><b>Entry:</b> barriers were scale, the dealer and tinting network, and forecasting skill. Grasim showed that capital can buy plants and reach fast. What it cannot buy quickly is the dealer relationships and replenishment system.</li><li>The attractiveness itself invited entry: high industry returns are a signal to outsiders.</li></ul>`,
        full: ['Uses at least four forces with case evidence', 'Quantifies the ROCE fall', 'Notes that attractiveness invites entry'], trap: ['Treats market size as attractiveness'] },
      { q: 'Which of Asian Paints\' advantages are about cost, which about differentiation, and which can a rich entrant buy?', mk: '9 marks',
        thesis: 'Plants, capacity and advertising are buyable (Birla matched them within two years). The harder-to-copy advantages are the dealer network with tinting machines and the forecasting and replenishment system that keeps thousands of shades in stock, plus the painter relationships behind household choices.',
        interp: `<div class="tw"><table><thead><tr><th>Advantage</th><th>Type</th><th>Buyable?</th></tr></thead><tbody><tr><td>Scale in procurement and plants</td><td>Cost</td><td>Partly: capex buys capacity, but utilisation takes volume</td></tr><tr><td>169,000 outlets with tinting machines</td><td>Cost + switching costs at the dealer</td><td>Slowly: dealers must be paid to switch</td></tr><tr><td>Forecasting and replenishment</td><td>Cost (capital turns: less stock, fewer stock-outs)</td><td>Hard: learned over years</td></tr><tr><td>Brand and new products (16% of sales)</td><td>Differentiation</td><td>Partly: advertising and sponsorship can be bought</td></tr></tbody></table></div><p>Switching costs and network-like effects sit with the <b>dealer and painter</b>, not the household: the painter recommends what the dealer stocks and can tint. That is why Birla Opus attacks with dealer margins and contractor schemes, and why the competition authority is examining dealer practices.</p>`,
        full: ['Classifies each advantage', 'Locates switching costs in the channel'], trap: ['"Brand" as the only moat'] },
      { q: 'When the discounts end, who keeps the profit? What should each player do?', mk: '8 marks',
        thesis: 'Probably a still-concentrated industry earning lower returns than before: Asian Paints keeps the largest share but at lower ROCE; Birla Opus must reach scale (its ₹10,000 Cr revenue goal) before discounts stop, or its ₹9,700 Cr of capital will not earn its cost.',
        interp: `<ul><li><b>Asian Paints:</b> defend the channel (service, availability, painter programmes) rather than match discounts across the board; push premium and new products; protect capital turns.</li><li><b>Birla Opus:</b> roughly ₹1,200 Cr of annual pre-tax losses on about ₹9,700 Cr of capex means value is being destroyed today; the bet is that No. 2 scale will bring utilisation and margin. Track utilisation, dealer retention after incentives end, and premium mix.</li><li>A market's size is where judging an industry starts, not where it ends.</li></ul>`,
        full: ['Discusses the end-state industry structure', 'Gives one action and one KPI per player'], trap: ['Declares a winner without economics'] }
    ]
  };

  C.qcom = {
    id: 'qcom', title: 'Blinkit vs Instamart: same basket, different bill', src: 'Seminar 3 + workbook · Unit economics and pricing · ₹',
    brief: `<p>Blinkit made an adjusted operating profit of ₹102 Cr in April–June 2026 (contribution 5.3% of order value); Instamart lost ₹778 Cr (contribution −0.2%). The seminar workbook builds the economics of one illustrative ₹500 order, one dark store and one customer.</p>`,
    ex: [
      { t: 'One ₹500 order', head: ['Item', '₹'], rows: [['Product margin (18%)', '90'], ['Platform fee', '5'], ['Other customer fees', '10'], ['Brand advertising per order', '15'], ['Rider', '45'], ['Picking & packing', '15'], ['Packaging & payment', '10'], ['Discount', '20']] },
      { t: 'One store and one customer', head: ['Item', 'Value'], rows: [['Fixed costs a month', '₹15,00,000'], ['Orders a day', '2,000'], ['Cost to open a store', '₹2.5 Cr'], ['CAC', '₹400'], ['Orders a month', '4'], ['Months retained', '18'], ['Extra discount to keep a deal-seeker', '₹20'], ['Fee rise / willingness to pay for fees', '+₹10 / ₹40']] }
    ],
    qs: [
      { q: 'Calculate contribution per order and margin, store break-even, store profit and payback.', mk: '8 marks',
        thesis: 'Each order contributes ₹30 (6% of the basket). A store needs 50,000 orders a month (about 1,667 a day) to break even; at 2,000 a day it earns ₹3 lakh a month, so a ₹2.5 Cr store takes about 83 months to pay back.',
        work: `Revenue per order = 90 + 5 + 10 + 15 = <b>₹120</b>
Variable cost      = 45 + 15 + 10 + 20 = <b>₹90</b>
Contribution       = <b>₹30</b>  → 30 ÷ 500 = <b>6.0%</b> of basket
Orders a month = 2,000 × 30 = 60,000
Break-even = 15,00,000 ÷ 30 = <b>50,000 orders/month ≈ 1,667/day</b>
Store profit = 60,000 × 30 − 15,00,000 = <b>₹3,00,000 a month</b>
Store payback = 2,50,00,000 ÷ 3,00,000 = <b>83.3 months (~7 years)</b>`,
        interp: `<p>Positive contribution is necessary, not sufficient: dark stores are fixed-cost boxes, so volume per store decides profit. A 6% contribution comparable to Blinkit's 5.3% still gives a seven-year store payback, which is why Eternal targets about ₹11 lakh of orders a day per mature store.</p>`,
        full: ['Separates variable from fixed', 'Store payback'], trap: ['Treats rider cost as fixed'] },
      { q: 'Calculate CAC payback, LTV and LTV/CAC for one customer. What does a further ₹20 discount do?', mk: '7 marks',
        thesis: 'A normal customer pays back in 3.3 months with LTV/CAC 5.4×. A ₹20 retention discount cuts contribution to ₹10 an order: payback stretches to 10 months and LTV/CAC falls to 1.8×.',
        work: `Monthly contribution = 4 × 30 = ₹120 → payback 400 ÷ 120 = <b>3.3 months</b>
LTV = 120 × 18 = <b>₹2,160</b>;  LTV ÷ CAC = <b>5.4×</b>
With ₹20 extra discount: contribution 10/order → ₹40/month
Payback 400 ÷ 40 = <b>10 months</b>;  LTV 720;  LTV ÷ CAC = <b>1.8×</b>`,
        interp: `<p>Every rupee of discount comes straight off contribution, so a customer who stays only for the discount is barely a customer. Instamart chose to stop serving about 4 million such customers.</p>`, full: ['Shows discount effect explicitly'], trap: ['Applies the discount to revenue only once instead of every order'] },
      { q: 'Should the platform raise its fee by ₹10? Use willingness to pay and the volume break-even.', mk: '7 marks',
        thesis: 'Yes. Contribution rises from ₹30 to ₹40 an order, so the fee rise pays unless more than 25% of orders are lost; at the expected 10% loss, contribution per original order rises to ₹36. Customers still keep ₹15 of surplus (WTP ₹40 vs fees ₹25).',
        work: `New contribution = 30 + 10 = <b>₹40</b>
Break-even order loss = 1 − 30 ÷ 40 = <b>25%</b>
At 10% loss: 40 × 0.9 = <b>₹36</b> per original order (vs ₹30)
Customer surplus: before 40 − 15 = ₹25; after 40 − 25 = <b>₹15</b>`,
        interp: `<p>This is pricing power in action: the service is still priced below what it is worth to a hungry study group at 11 p.m. The risk is competitive: Flipkart Minutes and Amazon Now have every reason to discount, which raises the elasticity customers show.</p>`, full: ['Break-even volume loss', 'Uses WTP / customer surplus'], trap: ['Compares the fee only with cost'] }
    ],
    theatre: [
      { cap: 'What the platform earns on a ₹500 basket: product margin, fees, advertising.', lit: [[0, 0, 1], [0, 1, 1], [0, 2, 1], [0, 3, 1]], l: [['Revenue per order = 90 + 5 + 10 + 15 = ₹120']] },
      { cap: 'What each order costs to deliver.', lit: [[0, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]], l: [['Variable cost = 45 + 15 + 10 + 20 = ₹90'], ['Contribution = ₹30 (6%)', 'v']] },
      { cap: 'The store: fixed costs need volume.', lit: [[1, 0, 1], [1, 1, 1], [1, 2, 1]], l: [['Break-even = 15 lakh ÷ 30 = 50,000/month'], ['Profit ₹3 lakh/month → payback 83 months', 'x']] },
      { cap: 'The customer: CAC against monthly contribution.', lit: [[1, 3, 1], [1, 4, 1], [1, 5, 1]], l: [['Payback 3.3 months; LTV/CAC 5.4×', 'v']] },
      { cap: 'A ₹20 discount to keep them comes off every order.', lit: [[1, 6, 1]], l: [['Payback 10 months; LTV/CAC 1.8×', 'x']] },
      { cap: 'A ₹10 fee rise pays unless more than a quarter of orders go.', lit: [[1, 7, 1]], l: [['Break-even loss 25%; at 10% loss, ₹36 per order', 'v']] }
    ]
  };

  C.eternal = {
    id: 'eternal', title: 'Eternal: exploring ways to grow', src: 'Seminar · Organic growth and Ansoff · ₹ Cr',
    brief: `<p>Eternal (formerly Zomato) runs food delivery, Blinkit, District and Hyperpure, and is betting on dark.ai, a privacy-first AI assistant. September 2026 quarter: revenue ₹24,138 Cr (+78%), net profit ₹125 Cr. Blinkit earned ₹184 Cr EBITDA on ₹19,152 Cr revenue; District grew order value 58% but lost ₹64 Cr.</p>`,
    qs: [
      { q: 'Place each of Eternal\'s moves on the Ansoff matrix.', mk: '8 marks',
        thesis: 'Penetration: food delivery reaching first-time and price-sensitive users. Product development: Legends (closed), Bistro, Blinkit range 80k → 100k items. Market development: overseas listings (mostly closed), Blinkit in smaller cities, District in the UAE. Diversification: Blinkit (acquired), District (Paytm ticketing), Hyperpure (partly related), dark.ai.',
        interp: `<div class="tw"><table><thead><tr><th></th><th>Existing products</th><th>New products</th></tr></thead><tbody><tr><td><b>Existing customers</b></td><td>Food delivery growth (monthly users +16% to 28m)</td><td>Legends (shut 2024), Xtreme (shut), Bistro, wider Blinkit range</td></tr><tr><td><b>New customers / markets</b></td><td>Overseas (wound down), Blinkit in small cities, District UAE</td><td>Blinkit grocery (acquired 2022), District, Hyperpure to restaurants, dark.ai for "power users"</td></tr></tbody></table></div><p>Hyperpure sells new products to customers Zomato already knows (restaurants), so it sits between product development and diversification; say which you choose and why.</p>`,
        full: ['Places every named move', 'Justifies borderline cases'], trap: ['Puts Blinkit in penetration'] },
      { q: 'Judge the moves on Ansoff\'s five criteria: expected profitability, capital needs, strategic fit, risk and sustainable advantage.', mk: '10 marks',
        thesis: 'The moves that built on Eternal\'s delivery network and customer base (Blinkit, Bistro, Hyperpure) are the strongest on fit and advantage; dark.ai scores weakly on fit and advantage, which is why management calls it a "zero-one bet".',
        interp: `<ul><li><b>Profitability:</b> food delivery is 16% of revenue but reliably profitable; Blinkit is 79% of revenue and only just turned EBITDA-positive.</li><li><b>Capital:</b> quick commerce is heavy (2,751 stores → ~5,000 by March 2028, ~₹2.5 Cr each); District cost ₹2,048 Cr up front; dark.ai is light at first.</li><li><b>Fit:</b> Blinkit and Bistro use the delivery network and app users; dark.ai shares little.</li><li><b>Risk:</b> Legends and the overseas push were shut; District is exposed to AI shopping agents.</li><li><b>Sustainable advantage:</b> real-time coordination of stores, stock and riders is hard to copy; a privacy chatbot has no physical base to defend.</li></ul>`,
        full: ['Each criterion with case evidence'], trap: ['Judges only on revenue growth'] },
      { q: 'As CEO, which path creates the most value next?', mk: '7 marks',
        thesis: 'Deepen Blinkit (market development into smaller cities plus product range) because it uses Eternal\'s hardest-to-copy capability, but release capital store by store only where new stores reach mature order volumes; keep dark.ai small and staged.',
        interp: `<p>The test is incremental ROIC: new small-city stores reaching ~1,000 orders a day and 85–90% of metro basket size is promising evidence. KPIs: orders per store per day, contribution margin, store payback, CAC payback by city tier. The best move is often the one that creates the most value, not the most revenue.</p>`, full: ['A clear choice with the value test and KPIs'], trap: ['Chooses dark.ai for its upside without staging'] }
    ]
  };

  C.vayu = {
    id: 'vayu', title: 'Vayu Motors: betting on the future, measuring the present', src: 'Seminar + formula workbook · Innovation and measuring value · ₹ Cr',
    brief: `<p>Vayu, a Pune petrol two-wheeler maker, grew revenue 9% and net profit 15%. An independent director asks: is Vayu creating value, and is it investing enough in what could replace it? The strategy team has a ₹120 Cr innovation budget and three ideas; it also benchmarks Vayu against three peers.</p>`,
    ex: [
      { t: 'Innovation ideas', head: ['Idea', 'Investment', 'Outcomes (5-yr NOPAT)'], rows: [['Vayu 125 Neo (core)', '₹40 Cr', '80% → ₹70 Cr; else write-off'], ['Vayu Fleet EV (adjacent)', '₹50 Cr', '30% ₹110 · 50% ₹65 · 20% ₹20'], ['SwapGrid full (transformational)', '₹60 Cr', '25% → ₹200 Cr; else write-off'], ['SwapGrid staged', '₹15 pilot + ₹45', 'Pilot meets milestones 30%; then 70% success']] },
      { t: 'Benchmark (₹ Cr)', head: ['Item', 'Vayu', 'Prakash', 'Zipp', 'Shakti'], rows: [['Revenue', '6,000', '9,000', '1,500', '3,000'], ['NOPAT', '480', '1,080', '(60)', '450'], ['Invested capital', '4,000', '4,500', '1,200', '1,500'], ['WACC', '11%', '11%', '14%', '12%'], ['Net profit', '450', '1,100', '(90)', '430'], ['EBITDA', '875', '1,750', '(40)', '640'], ['Market cap', '6,300', '22,000', '7,200', '10,750'], ['Net debt', '700', '(1,000)', '300', '400'], ['Price 5 yrs ago / today (₹)', '400 / 520', '1,000 / 1,800', '100 / 320', '200 / 480'], ['Dividends per share (₹)', '40', '150', '0', '20']] }
    ],
    qs: [
      { q: 'Calculate the expected value of each idea, the staged EV and the option value of staging SwapGrid. Assess the draft portfolio.', mk: '12 marks',
        thesis: 'Neo EV ₹16 Cr; Fleet ₹19.5 Cr; SwapGrid −₹10 Cr in full but +₹13.5 Cr staged (option value ₹23.5 Cr). The draft plan (Neo + Fleet + pilot) has total EV ₹49 Cr on ₹105 Cr, leaving ₹15 Cr unallocated.',
        work: `Neo:   0.8 × (70 − 40) + 0.2 × (−40) = 24 − 8 = <b>₹16 Cr</b>; break-even p = 40 ÷ 70 = 57.1%
Fleet: 0.3 × 60 + 0.5 × 15 + 0.2 × (−30) = 18 + 7.5 − 6 = <b>₹19.5 Cr</b>; worst case −30 (20%)
SwapGrid full: 0.25 × 140 + 0.75 × (−60) = <b>−₹10 Cr</b>
Stage-2 EV = 0.7 × (200 − 45) + 0.3 × (−45) = 108.5 − 13.5 = ₹95 Cr
Staged EV = −15 + 0.3 × 95 = <b>+₹13.5 Cr</b>;  option value = 13.5 − (−10) = <b>₹23.5 Cr</b>
Portfolio: 40 / 50 / 15 = 38% / 48% / 14% (vs 70/20/10 heuristic); EV 16 + 19.5 + 13.5 = <b>₹49 Cr</b>`,
        interp: `<p>Staging turns a value-destroying bet into a value-creating one by letting Vayu stop after the pilot. The draft is heavier on adjacent than the heuristic, which is defensible given Vayu\'s exposure to electric disruption (2% EV mix vs Prakash 12%). The head of sales wants the spare ₹15 Cr on Neo marketing; the better use is probably holding it for a second pilot or Fleet scale-up, since the core is the business being disrupted.</p>`,
        full: ['All five EVs', 'Option value', 'Portfolio shares vs heuristic with a view'], trap: ['Rejects SwapGrid on full-bet EV'] },
      { q: 'Benchmark the four companies: ROIC split, EP, TSR, P/E and EV multiples. Is Vayu creating value, and what does the market expect?', mk: '13 marks',
        thesis: 'Vayu barely creates value: ROIC 12% vs WACC 11% (EP ₹40 Cr) and the lowest TSR (7%). Prakash (EP ₹585 Cr) and Shakti (₹270 Cr) create far more; Zipp destroys ₹228 Cr yet trades at 5× revenue because the market prices its future, not its present.',
        work: `            ROIC   Margin × Turns   EP           TSR     P/E   EV       EV/EBITDA  EV/Rev
Vayu        12%    8% × 1.5×        <b>40</b>        7.0%    14×   7,000    8.0×       1.17×
Prakash     24%    12% × 2.0×       <b>585</b>       14.3%   20×   21,000   12.0×      2.33×
Zipp        −5%    −4% × 1.25×      <b>−228</b>      26.2%   n/m   7,500    n/m        5.00×
Shakti      30%    15% × 2.0×       <b>270</b>       20.1%   25×   11,150   17.4×      3.72×
TSR = ((P_today + DPS) ÷ P_5yrs)^(1/5) − 1;  EV = market cap + net debt
Ranks: ROIC Shakti > Prakash > Vayu > Zipp;  EP Prakash > Shakti > Vayu > Zipp;  TSR Zipp > Shakti > Prakash > Vayu`,
        interp: `<ul><li>Profit up 15% did not answer the director's question: ROIC is only 1 point above WACC.</li><li>Market signals: Vayu's low multiples say investors expect its petrol franchise to shrink; Zipp's EV/revenue of 5× prices disruption; Shakti (supplier to EV makers, order book +40%) trades at 17× EBITDA as an "arms dealer" to the transition.</li><li>KPIs for Vayu: dealer inventory days (45 → 60, a capital-turns warning), EV share of units (2% vs 12%), discount and incentive spend per vehicle (margin).</li></ul>`,
        full: ['Correct TSR formula with dividends', 'Uses each company\'s WACC', 'Reads multiples as expectations'], trap: ['Concludes Vayu is fine because profit rose', 'Computes P/E for a loss-maker'] }
    ]
  };

  C.kaveri = {
    id: 'kaveri', title: 'Kaveri Home Appliances: a three-year value plan', src: 'Seminar + Excel walkthrough · CEO value plan · ₹ Cr, tax 25%, WACC 10%',
    brief: `<p>Kaveri has two businesses with the same revenue and very different returns. The board allows at most <b>₹500 Cr of new cash</b> and wants <b>ROIC of at least 14% by FY29</b>. Six ideas are on the table. Kaveri trades at about 10× EBIT; peers at about 14×.</p>`,
    ex: [
      { t: 'Exhibit 1: FY26', head: ['₹ Cr', 'Kitchen', 'Cooling', 'Group'], rows: [['Revenue', '4,000', '4,000', '8,000'], ['EBIT', '600', '200', '800'], ['Invested capital', '2,000', '3,000', '5,000']] },
      { t: 'Exhibit 2: Ideas (FY27 cash; FY29 lasting EBIT effect)', head: ['Idea', 'Lever', 'New cash', 'ΔIC', 'ΔEBIT FY27', 'ΔEBIT FY29'], rows: [['Kitchen premium built-in range', 'Growth', '200', '+200', '+30', '+80'], ['Cooling new AC factory', 'Growth', '500', '+500', '+10', '+40'], ['Consolidate purchasing', 'Margin', '40', '0', '+30', '+60'], ['Cut brand advertising', 'Margin', '0', '0', '+50', '−20'], ['Cut Cooling inventory 95 → 60 days', 'Capital', '0', '−400', '0', '0'], ['Sell idle Hosur land', 'Capital', '0', '−100', '0', '0']] }
    ],
    qs: [
      { q: 'Where does Kaveri create value today?', mk: '8 marks',
        thesis: 'Kitchen creates ₹250 Cr of EP (ROIC 22.5%); Cooling destroys ₹150 Cr (ROIC 5%) while holding 60% of the capital and earning 25% of the EBIT. Group ROIC 12%, EP ₹100 Cr.',
        work: `            NOPAT   Margin   Turns   ROIC    EP
Kitchen      450    11.25%   2.0×    <b>22.5%</b>   (22.5% − 10%) × 2,000 = <b>250</b>
Cooling      150     3.75%   1.33×   <b>5.0%</b>    (5% − 10%) × 3,000 = <b>−150</b>
Group        600     7.5%    1.6×    <b>12.0%</b>   <b>100</b>`,
        interp: `<p>Cooling loses on both levers: a thin margin and slow capital turns (95 days of inventory). Same revenue, opposite economics.</p>`, full: ['ROIC split for both', 'Share of capital vs EBIT'], trap: ['Treats equal revenue as equal performance'] },
      { q: 'Test each idea on its own: change in group EP, value per ₹ of new cash, and incremental ROIC for growth ideas.', mk: '10 marks',
        thesis: 'Best value per rupee: consolidate purchasing (+₹45 Cr EP for ₹40 Cr, 1.13 per ₹). Capital releases add EP for no cash (inventory +₹40 Cr, land +₹10 Cr). The AC factory destroys value (incremental ROIC 6%, −₹20 Cr EP); cutting advertising looks good in FY27 (+₹37.5 Cr) but destroys value by FY29 (−₹15 Cr).',
        work: `Lasting effect (FY29)       NOPAT after  IC after  ROIC     ΔEP    per ₹ cash  Incr. ROIC
Kitchen premium range       660          5,200     12.7%    <b>+40</b>    0.20        30%
Cooling AC factory          630          5,500     11.5%    <b>−20</b>    −0.04        6% ✗
Consolidate purchasing      645          5,000     12.9%    <b>+45</b>    <b>1.13</b>
Cut brand advertising       585          5,000     11.7%    <b>−15</b>    no cash
Cut Cooling inventory       600          4,600     13.0%    <b>+40</b>    no cash
Sell Hosur land             600          4,900     12.2%    <b>+10</b>    no cash
Year-one trap: cutting advertising shows ΔEP +37.5 in FY27, then −15 from FY29`,
        interp: `<p>Rank by value per rupee of scarce cash, not by size. Judge growth ideas by incremental ROIC against WACC: the AC factory adds revenue (+₹800 Cr) but earns 6% on ₹500 Cr. And look past year one: the advertising cut is short-term cost cutting that erodes share.</p>`, full: ['Lasting (FY29) vs year-one effect', 'Value per ₹ of cash', 'Rejects AC factory on incremental ROIC'], trap: ['Picks the advertising cut for its FY27 boost'] },
      { q: 'Build the plan within the board\'s conditions and value it under downside (9×), base (10×) and upside (12×) exit multiples.', mk: '12 marks',
        thesis: 'Plan A (premium range, purchasing, inventory, land) uses ₹240 Cr of cash, lifts FY29 ROIC to 15% (≥ 14%) and EP from ₹100 Cr to ₹235 Cr. EV rises from ₹8,000 Cr to ₹9,400 Cr at an unchanged 10×: ₹1,400 Cr from a better business; the multiple could add ₹1,880 Cr or subtract ₹940 Cr.',
        work: `FY29: EBIT 800 + 80 + 60 = <b>940</b>; NOPAT <b>705</b>; IC 5,000 + 200 − 400 − 100 = <b>4,700</b>
ROIC = 705 ÷ 4,700 = <b>15.0%</b> ✓ (≥ 14%);  cash 200 + 40 = <b>240</b> ✓ (≤ 500)
EP = (15% − 10%) × 4,700 = <b>235</b>  (2.35× FY26)
EV today = 800 × 10 = 8,000
                 Downside 9×   Base 10×   Upside 12×
FY29 EV          8,460         9,400      11,280
Increase         +460          +1,400     +3,280
Better business = (940 − 800) × 10 = <b>1,400</b> in every case
Re-rating       = 940 × (multiple − 10) = −940 / 0 / +1,880`,
        interp: `<ul><li>Adding the AC factory breaks the cash limit (₹740 Cr) and lowers ROIC.</li><li>What to stop: Cooling capacity growth until Cooling earns above WACC; consider whether Cooling belongs in the portfolio.</li><li>Investor proof after 12 months: purchasing savings banked, Cooling inventory at 60 days, premium range sell-through, ROIC trend.</li></ul>`,
        full: ['Checks both board conditions explicitly', 'Splits EV gain into business vs multiple', 'States what to stop'], trap: ['Includes every positive-revenue idea', 'Values only at the upside multiple'] }
    ],
    theatre: [
      { cap: 'Diagnose: same revenue, very different capital.', lit: [[0, 1, 1], [0, 2, 1], [0, 1, 2], [0, 2, 2]], l: [['Kitchen ROIC 450/2,000 = 22.5% → EP +250', 'v'], ['Cooling ROIC 150/3,000 = 5% → EP −150', 'x']] },
      { cap: 'Test the growth ideas on incremental ROIC.', lit: [[1, 0, 2], [1, 0, 5], [1, 1, 2], [1, 1, 5]], l: [['Premium range: 60 ÷ 200 = 30% ✓'], ['AC factory: 30 ÷ 500 = 6% ✗', 'x']] },
      { cap: 'Margin ideas: look at FY29, not FY27.', lit: [[1, 2, 2], [1, 2, 5], [1, 3, 4], [1, 3, 5]], l: [['Purchasing +45 EP for ₹40 Cr', 'v'], ['Ad cut: +37.5 in FY27, −15 by FY29', 'x']] },
      { cap: 'Capital ideas: release capital and save 10% on it.', lit: [[1, 4, 3], [1, 5, 3]], l: [['Inventory −400 → +40 EP; land −100 → +10 EP']] },
      { cap: 'Plan A: check the board\'s two conditions.', l: [['Plan A', 'h'], ['Cash 240 ≤ 500 ✓; ROIC 705 ÷ 4,700 = 15% ✓', 'v'], ['EP 100 → 235']] },
      { cap: 'Value it and split the gain.', l: [['EV 8,000 → 9,400 at 10×: +1,400 better business'], ['Re-rating: −940 at 9×, +1,880 at 12×']] }
    ]
  };

  HB.caseOrder = [
    { title: 'Define and measure value', ids: ['s1'] },
    { title: 'Sources of value', ids: ['s2', 's3', 's4', 'paints'] },
    { title: 'Value creation fundamentals', ids: ['s5', 'qcom', 's6'] },
    { title: 'Operational value creation', ids: ['s7', 'eternal', 's8', 's9', 's10', 's11', 's12'] },
    { title: 'Sustaining value', ids: ['s13', 'vayu', 's14', 's15', 'kaveri'] }
  ];
})();
