/* Class cases, Sessions 1–7, laid out exactly as handed out in class:
   case document wording and exhibits, then the session deck's Analytical Exercises and
   Discussion Questions in the deck's order. Every number from model.py */
(function () {
  const C = HB.cases;
  const AE = (n, t) => `<b>Analytical Exercise ${n}.</b> ${t}`;
  const DQ = (n, t) => `<b>Discussion Question ${n}.</b> ${t}`;

  /* ======================= Session 1 ======================= */
  C.s1 = {
    id: 's1', title: 'Session 1 Case: RetailCo vs QuickShop', src: 'Session 1 case document + Session 1 deck (slides 19–25) · £m',
    brief: `<p>You are an Associate at Apex Capital, a private equity firm evaluating investment opportunities in the retail sector.</p>
<p>The firm is considering the acquisition of one of two companies: <b>RetailCo</b> and <b>QuickShop</b>.</p>
<p>Both management teams claim to have strong businesses and attractive growth prospects.</p>
<p>The Investment Committee has asked your team to determine: <b>"Which company creates more value for its shareholders?"</b></p>
<p><b>Exhibit 2: RetailCo Growth Proposal.</b> RetailCo's CEO proposes an aggressive expansion plan: "We should double our store footprint over the next three years." The proposed expansion has the following economics (table below).</p>`,
    ex: [
      { t: 'Exhibit 1: Financial Summary (RetailCo)', head: ['£m', 'FY2026'], rows: [['Revenue', '500'], ['EBIT', '50'], ['Tax Rate', '20%'], ['Invested Capital', '400'], ['Cost of Capital (WACC)', '10%']] },
      { t: 'Exhibit 1: Financial Summary (QuickShop)', head: ['£m', 'FY2026'], rows: [['Revenue', '250'], ['EBIT', '30'], ['Tax Rate', '20%'], ['Invested Capital', '120'], ['Cost of Capital (WACC)', '10%']] },
      { t: 'Exhibit 2: RetailCo Growth Proposal', head: ['Item', 'Value'], rows: [['Capital Required', '£500m'], ['Additional Revenue', '£300m'], ['EBIT Margin', '12%'], ['Tax Rate', '20%']] }
    ],
    qs: [
      { q: DQ(1, 'Without performing any calculations: Which company would you rather own?'),
        thesis: 'On first sight RetailCo looks stronger (twice the revenue, £50m vs £30m EBIT). The honest answer is that you cannot tell yet: size says nothing about how much capital each business needs to earn its profit.',
        interp: `<p>This question is there to expose the instinct to rank by revenue and profit. Note what Exhibit 1 also shows: RetailCo ties up £400m, QuickShop only £120m. Keep that in mind for Analytical Exercise 1.</p>`,
        full: ['Notices the invested capital line before answering', 'Says what extra information is needed (returns on capital vs WACC)'], trap: ['Picks RetailCo because it is bigger'] },
      { q: AE(1, 'Calculate the following: <b>NOPAT</b> (NOPAT = EBIT (1 − Tax Rate)); <b>ROIC</b> (ROIC = NOPAT / Invested Capital); <b>Economic Profit</b> (Economic Profit = NOPAT − (Invested Capital × WACC)).'),
        thesis: 'RetailCo: NOPAT £40m, ROIC 10%, economic profit £0m. QuickShop: NOPAT £24m, ROIC 20%, economic profit £12m.',
        work: `                 RetailCo              QuickShop
NOPAT = EBIT×(1−t)  50 × 0.8 = <b>£40m</b>      30 × 0.8 = <b>£24m</b>
ROIC = NOPAT ÷ IC   40 ÷ 400 = <b>10.0%</b>      24 ÷ 120 = <b>20.0%</b>
Capital charge      400 × 10% = £40m       120 × 10% = £12m
EP = NOPAT − charge 40 − 40 = <b>£0m</b>         24 − 12 = <b>£12m</b>
ROIC split          8% margin × 1.25×      9.6% margin × 2.08×`,
        full: ['Computes NOPAT before ROIC', 'States EP in £ with the verdict word (preserved / created)'], trap: ['Uses EBIT ÷ IC (pre-tax ROIC) against an after-tax WACC', 'Calls RetailCo value-destroying (EP is zero, not negative)'] },
      { q: DQ(2, 'Which company creates more value? (has anyone changed their mind?) Does higher revenue necessarily imply a better business? Does higher profit necessarily imply a better business? What metric should investors focus on?'),
        thesis: 'QuickShop creates more value: £12m of economic profit against RetailCo\'s £0m, on half the revenue. Neither higher revenue nor higher profit makes a better business; investors should focus on ROIC against WACC, and economic profit.',
        interp: `<p>RetailCo is bigger on revenue (2×) and profit (1.7×) but ties up 3.3 times the capital. It earns exactly its cost of capital, so it preserves value and creates none. QuickShop's edge is mostly capital efficiency (2.08 turns vs 1.25), with a slightly better margin. The fundamental test of value creation is ROIC &gt; WACC.</p>`,
        full: ['Answers all four sub-questions', 'Explains the gap through capital turns, not only margin', 'Names ROIC vs WACC / economic profit as the metric'], trap: ['Ranks by revenue or profit', 'Numbers with no conclusion'] },
      { q: AE(2, 'Calculate: <b>Incremental EBIT</b>; <b>Incremental NOPAT</b>; <b>ROIC on the New Investment</b>.'),
        thesis: 'Incremental EBIT £36m, incremental NOPAT £28.8m, ROIC on the new investment 5.76%, below the 10% WACC.',
        work: `Incremental EBIT  = £300m × 12% = <b>£36m</b>
Incremental NOPAT = £36m × (1 − 20%) = <b>£28.8m</b>
ROIC on new investment = £28.8m ÷ £500m = <b>5.76%</b>  &lt; WACC 10%
Incremental EP    = 28.8 − 500 × 10% = 28.8 − 50 = <b>−£21.2m</b>
After expansion: NOPAT 40 + 28.8 = £68.8m on IC 400 + 500 = £900m
                 ROIC = 7.6%;  EP = 68.8 − 90 = −£21.2m`,
        full: ['Uses incremental figures only', 'Taxes the incremental EBIT'], trap: ['Blends old and new to report ROIC 7.6% and stops there'] },
      { q: DQ(3, 'Should RetailCo pursue this expansion? Will the initiative increase revenue? Will the initiative increase profit? Will the initiative create value?'), neg: true,
        thesis: 'No. Revenue rises (+£300m) and profit rises (+£28.8m NOPAT), but the new money earns 5.76% against a 10% WACC, so the expansion destroys £21.2m of value a year.',
        interp: `<p>Revenue goes from £500m to £800m and NOPAT from £40m to £68.8m, so the CEO's slide will look good. But each new pound of capital earns 5.76p against a 10p cost. Growth destroys value whenever the new money earns less than WACC. To make the expansion work, the margin on new revenue would need to reach 20.8% (£50m charge ÷ 0.8 ÷ £300m), or the capital required would have to fall below £288m.</p>`,
        full: ['Answers revenue / profit / value separately', 'Shows revenue and profit up but EP down', 'Gives the break-even margin or capital'], trap: ['Says "profit increases, so approve"'] },
      { q: '<b>Final recommendation.</b> Prepare a one-minute recommendation to the Investment Committee: Which company would you invest in? Why? What is the greatest risk facing your chosen company? What should management focus on to create more value?',
        thesis: 'Invest in QuickShop. It earns twice its cost of capital on a lean asset base; the key risk is whether it can keep that 20% ROIC as it grows.',
        interp: `<ul><li><b>Why:</b> £12m EP vs £0m; 20% ROIC vs 10%; it does more with less capital.</li><li><b>Greatest risk:</b> new investment earning below the current ROIC. The test for every new store is incremental ROIC &gt; 10%. A smaller risk is competitive response eroding margin.</li><li><b>Management focus:</b> grow only where new stores earn above WACC; protect capital turns (inventory days, store productivity); track ROIC and EP, not revenue.</li><li><b>On RetailCo:</b> fix capital efficiency before any expansion and reject the doubling plan as proposed.</li></ul>`,
        full: ['Recommendation in the first line', 'Risk tied to incremental ROIC', 'Actions linked to margin or capital turns'], trap: ['A recommendation that ignores the numbers just computed'] }
    ],
    theatre: [
      { cap: 'Start with RetailCo. Operating profit is £50m and tax is 20%, so tax the EBIT first.', lit: [[0, 1, 1], [0, 2, 1]], l: [['RetailCo', 'h'], ['NOPAT = EBIT × (1 − t) = 50 × 0.8 = £40m']] },
      { cap: 'Divide by the £400m of capital it ties up. That is ROIC.', lit: [[0, 3, 1]], l: [['ROIC = 40 ÷ 400 = 10.0%']] },
      { cap: 'Charge that capital at the 10% WACC. What is left is economic profit.', lit: [[0, 4, 1]], l: [['EP = 40 − 400 × 10% = £0m  → value preserved, not created', 'x']] },
      { cap: 'Same three steps for QuickShop: half the revenue, a third of the capital.', lit: [[1, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1]], l: [['QuickShop', 'h'], ['NOPAT = 30 × 0.8 = £24m'], ['ROIC = 24 ÷ 120 = 20.0%'], ['EP = 24 − 12 = £12m  → value created', 'v']] },
      { cap: 'Now the expansion. Work only with the new money: £300m of revenue at 12%.', lit: [[2, 1, 1], [2, 2, 1], [2, 3, 1]], l: [['Expansion (incremental only)', 'h'], ['EBIT = 300 × 12% = £36m'], ['NOPAT = 36 × 0.8 = £28.8m']] },
      { cap: 'It needs £500m of capital. The new money earns well below its cost.', lit: [[2, 0, 1]], l: [['ROIC = 28.8 ÷ 500 = 5.76%  < 10%'], ['EP = 28.8 − 50 = −£21.2m a year', 'x']] },
      { cap: 'Revenue up 60%, profit up 72%, value down £21.2m a year. Growth below WACC destroys value. Recommendation: invest in QuickShop; reject the expansion as proposed.', l: [['Recommendation', 'h'], ['Invest in QuickShop (EP £12m). Reject RetailCo\'s plan.', 'v']] }
    ]
  };

  /* ======================= Session 2 ======================= */
  C.s2 = {
    id: 's2', title: 'Session 2 Case: StoreCo vs StreamCo vs LicenseCo', src: 'Session 2 case document + Session 2 deck (slides 10–19) · £m',
    brief: `<p><b>Background.</b> Titan Capital is evaluating three companies operating in different industries. While the businesses appear very different, they currently generate the same annual revenue. The investment committee wants to understand whether some business models are inherently more attractive than others.</p>
<p>Your task is to evaluate the three companies and determine: <b>Which business model creates the most value, and why?</b> The partners are particularly interested in understanding how revenue models, cost structures, capital intensity, and scalability influence value creation.</p>
<p><b>Company Profiles</b></p>
<ul><li><b>StoreCo</b> (Business Model: Transactional Retail). StoreCo operates a network of retail stores. Revenue is generated through the sale of consumer products to customers. Growth requires: new stores; additional inventory; increased working capital.</li>
<li><b>StreamCo</b> (Business Model: Subscription). StreamCo provides a digital streaming platform. Customers pay a monthly subscription fee for access to content. Growth requires: customer acquisition; content investment; platform maintenance.</li>
<li><b>LicenseCo</b> (Business Model: Software Licensing). LicenseCo develops enterprise software products. Customers purchase annual software licences and support contracts. Growth primarily comes from selling additional licences to new customers.</li></ul>
<p><b>Strategic Update.</b> One year later, management teams present growth plans. Each company expects to increase revenue by £50m next year. However, each business model requires different levels of investment to support growth.</p>`,
    ex: [
      { t: 'Exhibit 1', head: ['Metric (£m)', 'StoreCo', 'StreamCo', 'LicenseCo'], rows: [['Revenue', '100', '100', '100'], ['EBIT Margin', '10%', '20%', '30%'], ['Tax Rate', '20%', '20%', '20%'], ['Invested Capital', '80', '20', '10'], ['WACC', '10%', '10%', '10%']] },
      { t: 'Exhibit 2', head: ['Metric (£m)', 'StoreCo', 'StreamCo', 'LicenseCo'], rows: [['Additional Revenue', '50', '50', '50'], ['Additional Capital Required', '40', '5', '2'], ['EBIT Margin on New Revenue', '10%', '20%', '30%'], ['Tax Rate', '20%', '20%', '20%']] }
    ],
    qs: [
      { q: DQ(1, 'Without performing any calculations: All three companies generate the same revenue. Which company would you rather own and why?'),
        thesis: 'LicenseCo is the likely pick before any numbers: highest margin (30%) on the least capital (£10m). But the point is to say why: margin and capital intensity, not revenue, separate them.',
        full: ['Uses margin and capital lines from Exhibit 1', 'States a reason, not just a name'], trap: ['"They are the same because revenue is the same"'] },
      { q: AE(1, 'Calculate the following for each company: <b>NOPAT</b> (NOPAT = EBIT (1 − Tax Rate)); <b>ROIC</b> (ROIC = NOPAT / Invested Capital); <b>Economic Profit</b> (Economic Profit = NOPAT − (Invested Capital × WACC)).'),
        thesis: 'StoreCo: NOPAT £8m, ROIC 10%, EP £0m. StreamCo: £16m, 80%, £14m. LicenseCo: £24m, 240%, £23m.',
        work: `            EBIT   NOPAT   IC   ROIC     EP = NOPAT − 10% × IC
StoreCo      10     <b>8</b>      80   <b>10%</b>      8 − 8.0 = <b>£0m</b>
StreamCo     20     <b>16</b>     20   <b>80%</b>      16 − 2.0 = <b>£14m</b>
LicenseCo    30     <b>24</b>     10   <b>240%</b>     24 − 1.0 = <b>£23m</b>
Capital turns: 1.25× · 5× · 10×`,
        full: ['Table across all three', 'Correct EP for StoreCo (zero)'], trap: ['Treats equal revenue as equal value'] },
      { q: DQ(2, 'Why do businesses with identical revenue produce such different returns?'),
        thesis: 'Because of the four parts of the business model: revenue model, cost structure, capital requirements and scalability.',
        interp: `<ul><li><b>Revenue model:</b> one-off transactions (StoreCo) vs recurring fees (StreamCo) vs licences and support (LicenseCo).</li><li><b>Cost structure:</b> variable product cost vs fixed content cost vs fixed development cost with near-zero marginal cost.</li><li><b>Capital requirements:</b> stores, stock and working capital (£80m) vs platform (£20m) vs code (£10m).</li><li><b>Scalability:</b> what each extra £ of revenue costs to serve.</li></ul>`,
        full: ['Names the four components', 'Links each to margin or capital'], trap: ['"Software is better" with no mechanism'] },
      { q: DQ(3, 'Before calculating anything: Which company is likely to create the most value from growth?'),
        thesis: 'LicenseCo: its growth needs the least new capital (£2m for £50m of revenue) at the highest margin.',
        full: ['Reads Exhibit 2\'s capital line'], trap: ['Says "all equal, same £50m growth"'] },
      { q: AE(2, 'Calculate: <b>Incremental EBIT</b>; <b>Incremental NOPAT</b>; <b>ROIC on the New Investment</b>; <b>Incremental economic profit</b>.'),
        thesis: 'StoreCo adds £0m of EP (ROIC 10%), StreamCo £7.5m (160%), LicenseCo £11.8m (600%).',
        work: `            ΔEBIT  ΔNOPAT  ΔIC   ΔROIC     ΔEP = ΔNOPAT − 10% × ΔIC
StoreCo      5.0    <b>4.0</b>    40   <b>10%</b>       4.0 − 4.0 = <b>£0m</b>
StreamCo    10.0    <b>8.0</b>     5   <b>160%</b>      8.0 − 0.5 = <b>£7.5m</b>
LicenseCo   15.0   <b>12.0</b>     2   <b>600%</b>     12.0 − 0.2 = <b>£11.8m</b>`,
        full: ['Incremental table with ΔEP'], trap: ['Compares ΔEBIT only', 'Ignores the added capital'] },
      { q: DQ(4, 'Is £50m of growth equally valuable across all three companies? Why or why not?'),
        thesis: 'No. The same £50m of revenue adds £0m of value at StoreCo, £7.5m at StreamCo and £11.8m at LicenseCo, because the capital needed to grow differs 20-fold.',
        interp: `<p>StoreCo must buy stores, stock and working capital to grow, so its growth earns only its WACC and adds nothing. LicenseCo sells another copy of code it has already written. Growth adds value only when incremental ROIC &gt; WACC.</p>`,
        full: ['Uses ΔEP to answer', 'States the incremental ROIC > WACC rule'], trap: ['"Yes, all grow by £50m"'] },
      { q: '<b>To discuss</b> (Titan Capital can only acquire one business; the partners are not looking for the largest company, but the one with the strongest long-term value creation potential): Which business model is most attractive? Why do some business models generate higher ROIC than others? What role does capital intensity play in value creation? Why are scalable business models often valued more highly by investors? If all three companies doubled revenue, would they create the same amount of value?',
        thesis: 'Licensing is most attractive. High margins and low capital give high ROIC; low capital intensity means growth needs little new money; scalable models compound value as they grow, so investors pay more. If all three doubled revenue, StoreCo would add no value while LicenseCo would roughly double its EP.',
        full: ['Answers every prompt', 'Links valuation premium to growth at ROIC > WACC'], trap: ['Answers only the first prompt'] },
      { q: '<b>Final recommendation.</b> Should the firm acquire StoreCo, StreamCo, or LicenseCo? Support your recommendation using: ROIC; Economic Profit; Capital intensity; Scalability; Growth economics.',
        thesis: 'Acquire LicenseCo: highest ROIC (240%), highest EP (£23m) and the most value from each £ of growth (£11.8m EP on £2m capital).',
        interp: `<ul><li>Capital intensity 0.1 (vs 0.8 for StoreCo) means growth needs almost no new money.</li><li>Very low marginal cost, so margins hold or rise with scale.</li><li>Risks to price in: valuation (the price will be high), technology obsolescence, customer concentration in enterprise software. StreamCo is the runner-up, with churn and content-cost risk.</li></ul>`,
        full: ['Uses all five named criteria with numbers', 'Mentions the price paid as a risk'], trap: ['Picks on margin alone', 'No risks'] }
    ],
    theatre: [
      { cap: 'Same £100m of revenue for all three. Start with margins and taxes.', lit: [[0, 1, 1], [0, 1, 2], [0, 1, 3], [0, 2, 1]], l: [['Today', 'h'], ['NOPAT: 10 × 0.8 = 8 · 20 × 0.8 = 16 · 30 × 0.8 = 24']] },
      { cap: 'Now the capital each one needs: £80m, £20m, £10m.', lit: [[0, 3, 1], [0, 3, 2], [0, 3, 3]], l: [['ROIC: 8/80 = 10% · 16/20 = 80% · 24/10 = 240%']] },
      { cap: 'Charge 10% on that capital to get economic profit.', lit: [[0, 4, 1]], l: [['EP: £0m · £14m · £23m', 'v']] },
      { cap: 'Growth: £50m more each, at the same margins.', lit: [[1, 0, 1], [1, 0, 2], [1, 0, 3], [1, 2, 1], [1, 2, 2], [1, 2, 3]], l: [['Growth (incremental)', 'h'], ['ΔNOPAT: 4 · 8 · 12']] },
      { cap: 'But the capital needed to grow differs: £40m, £5m, £2m.', lit: [[1, 1, 1], [1, 1, 2], [1, 1, 3]], l: [['ΔROIC: 10% · 160% · 600%'], ['ΔEP: £0m · £7.5m · £11.8m', 'v']] },
      { cap: 'Recommendation: LicenseCo. Capital-light growth adds value; capital-heavy growth earning only WACC adds none.', l: [['Acquire LicenseCo', 'v']] }
    ]
  };

  /* ======================= Session 3 ======================= */
  C.s3 = {
    id: 's3', title: 'Session 3: Airlines vs Enterprise Software', src: 'Session 3 case document + Session 3 deck (slides 13–19) · £bn',
    brief: `<p>Titan Capital is considering a major investment. The firm can acquire companies operating in either: <b>Commercial Airlines</b> or <b>Enterprise Software</b>.</p>
<p>The partners want to understand: <b>Which industry offers the more attractive long-term value creation opportunity?</b></p>`,
    ex: [
      { t: 'Exhibit 1', head: ['Metric', 'Airlines', 'Software'], rows: [['Industry Revenue (£bn)', '100', '100'], ['EBIT Margin', '5%', '30%'], ['Invested Capital (£bn)', '120', '40'], ['Tax Rate', '20%', '20%'], ['WACC', '10%', '10%']] },
      { t: 'Exhibit 2A: Airline industry profit pool', head: ['Segment', 'Revenue (£bn)', 'Margin'], rows: [['Aircraft Manufacturers', '15', '12%'], ['Airlines', '100', '5%'], ['Airports', '20', '25%'], ['Loyalty Programs', '5', '40%']] },
      { t: 'Exhibit 2B: Software industry profit pool', head: ['Segment', 'Revenue (£bn)', 'Margin'], rows: [['Infrastructure Software', '20', '30%'], ['Application Software', '50', '35%'], ['Implementation Services', '20', '10%'], ['Resellers & Distributors', '10', '5%']] },
      { t: 'Exhibit 3: Industry structure', head: ['Force', 'Airlines', 'Software'], rows: [['Rivalry', 'High', 'Moderate'], ['Buyer Power', 'High', 'Moderate'], ['Supplier Power', 'High', 'Low'], ['New Entrants', 'Moderate', 'Low'], ['Substitutes', 'Moderate', 'Moderate']] }
    ],
    qs: [
      { q: DQ(1, 'Without performing any calculations: Which industry would you rather invest in?'),
        thesis: 'Software: a 30% margin on a third of the capital, against airlines\' 5% margin on £120bn. Revenue is the same, so the margin and capital lines decide.',
        full: ['Reads margin and capital, not revenue'], trap: ['"Airlines, because flying is a huge market"'] },
      { q: AE(1, 'Calculate the following for each industry: <b>EBIT</b>; <b>NOPAT</b> (NOPAT = EBIT (1 − Tax Rate)); <b>ROIC</b> (ROIC = NOPAT / Invested Capital); <b>Economic Profit</b> (Economic Profit = NOPAT − (Invested Capital × WACC)).'),
        thesis: 'Airlines: EBIT £5bn, NOPAT £4bn, ROIC 3.3%, EP −£8bn. Software: EBIT £30bn, NOPAT £24bn, ROIC 60%, EP £20bn.',
        work: `            EBIT          NOPAT       ROIC             EP
Airlines    100×5% = 5    5×0.8 = <b>4</b>    4÷120 = <b>3.3%</b>    4 − 12 = <b>−£8bn</b>
Software    100×30% = 30  30×0.8 = <b>24</b>  24÷40 = <b>60%</b>     24 − 4 = <b>£20bn</b>`,
        full: ['All four measures for both'], trap: ['Stops at EBIT margins'] },
      { q: DQ(2, 'Both industries generate £100bn of revenue. Why are the returns so different?'),
        thesis: 'Business model, competition, capital intensity and pricing power: airlines combine thin margins with heavy capital; software has high margins and needs a third of the capital.',
        interp: `<p>Airlines need aircraft and slots, compete hard on price with customers who compare fares, and face powerful suppliers. Software has switching costs, network effects and near-zero marginal cost, so prices hold and capital needs stay low. Even the best airline faces an industry that hands most value to others.</p>`,
        full: ['Covers the four discussion points (business model, competition, capital intensity, pricing power)'], trap: ['Restates the numbers without the reasons'] },
      { q: AE(2, 'For each industry: Calculate total profit pool; Calculate % of profits captured by each segment; Identify the deepest profit pool; Compare revenue concentration vs profit concentration.'),
        thesis: 'Airline chain: £13.8bn pool; airlines and airports each earn 36% of it, but airports on 14% of revenue and loyalty 14.5% on 3.6%. Software chain: £26bn; application software takes 67% of profit on 50% of revenue.',
        work: `Airline chain        Revenue  Rev share  Profit (rev × margin)  Profit share
Manufacturers          15      10.7%      15 × 12% = 1.8          13.0%
Airlines              100      71.4%     100 × 5%  = 5.0          36.2%
Airports               20      14.3%      20 × 25% = 5.0          36.2%
Loyalty programmes      5       3.6%       5 × 40% = 2.0          14.5%
Total                 140                          <b>13.8</b>

Software chain
Infrastructure         20      20%        20 × 30% = 6.0          23.1%
Application            50      50%        50 × 35% = 17.5         <b>67.3%</b>
Implementation         20      20%        20 × 10% = 2.0           7.7%
Resellers              10      10%        10 × 5%  = 0.5           1.9%
Total                 100                          <b>26.0</b>`,
        interp: `<p>Revenue and profit sit in different places. In the airline chain the deepest pools per £ of sales are loyalty programmes (40%) and airports (25%). Airlines carry 71% of the revenue but only 36% of the profit. In software, the application layer captures two-thirds of the profit; services and resellers are thin.</p>`,
        full: ['Correct totals (13.8 and 26.0)', 'Contrasts revenue share with profit share'], trap: ['Adds margins instead of profits'] },
      { q: DQ(3, 'If you could choose where to compete in each value chain, where would you play?'),
        thesis: 'Airline chain: airports or loyalty programmes, the protected, high-margin segments. Software chain: application software.',
        interp: `<p>Airports are local monopolies; loyalty schemes benefit from network effects and switching costs. Application software combines switching costs and the largest pool.</p>`,
        full: ['Names a segment per chain and the barrier protecting it'], trap: ['Chooses the largest revenue segment'] },
      { q: DQ(4, 'Which industry has the more attractive structure? Which force matters most?'),
        thesis: 'Software. In airlines the decisive force is supplier power (aircraft makers, airports) combined with buyer power; in software, low supplier power and high switching costs protect profits.',
        interp: `<ul><li><b>Airlines:</b> high rivalry, powerful buyers, powerful suppliers (two aircraft makers, airport monopolies), high capital, weak switching costs.</li><li><b>Software:</b> moderate rivalry, low supplier power, low entry threat (switching costs, network effects, scale).</li><li>Companies compete with rivals, but industries determine the size and depth of the profit pool available to compete for.</li></ul>`,
        full: ['Names the most important force and justifies it'], trap: ['Lists all five forces without weighing them'] }
    ],
    theatre: [
      { cap: 'Both industries have £100bn of revenue. Start with EBIT.', lit: [[0, 0, 1], [0, 1, 1], [0, 0, 2], [0, 1, 2]], l: [['Industry returns', 'h'], ['EBIT: airlines £5bn · software £30bn']] },
      { cap: 'Tax at 20%, divide by capital, charge 10%.', lit: [[0, 2, 1], [0, 2, 2], [0, 4, 1]], l: [['NOPAT: 4 · 24'], ['ROIC: 4/120 = 3.3% · 24/40 = 60%'], ['EP: −£8bn · +£20bn', 'v']] },
      { cap: 'Now the airline value chain: profit = revenue × margin for each segment.', lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2], [1, 2, 1], [1, 2, 2], [1, 3, 1], [1, 3, 2]], l: [['Airline profit pool', 'h'], ['1.8 + 5.0 + 5.0 + 2.0 = £13.8bn'], ['Airports 36% of profit on 14% of revenue', 'v']] },
      { cap: 'Same for software.', lit: [[2, 0, 2], [2, 1, 1], [2, 1, 2], [2, 2, 2], [2, 3, 2]], l: [['Software profit pool', 'h'], ['6 + 17.5 + 2 + 0.5 = £26bn'], ['Application software 67% of profit', 'v']] },
      { cap: 'Five Forces explain why: supplier and buyer power squeeze airlines; low supplier power and switching costs protect software.', lit: [[3, 0, 1], [3, 1, 1], [3, 2, 1], [3, 2, 2]], l: [['Answer: software; play in applications', 'v']] }
    ]
  };

  /* ======================= Session 4 ======================= */
  C.s4 = {
    id: 's4', title: 'Session 4: ColorCo vs PrimePaint', src: 'Session 4 case document + Session 4 deck (slides 14–21) · ₹ Cr',
    brief: `<p>An investment fund is evaluating two companies operating in the decorative paints industry.</p>
<p>Both companies: sell similar products; serve similar customers; operate in the same industry.</p>
<p>Yet one has consistently delivered superior returns.</p>
<p>The fund wants to understand: <b>What explains the difference in performance?</b></p>`,
    ex: [
      { t: 'Exhibit 1: Financial Performance', head: ['Metric', 'ColorCo', 'PrimePaint'], rows: [['Revenue (₹ Cr)', '35,000', '12,000'], ['EBIT Margin', '18%', '13%'], ['Invested Capital (₹ Cr)', '12,000', '5,500'], ['Tax Rate', '25%', '25%']] },
      { t: 'Exhibit 2: Market Position', head: ['Metric', 'ColorCo', 'PrimePaint'], rows: [['Market share', '35%', '12%'], ['Dealers', '75,000', '25,000'], ['Manufacturing Plants', '27', '16'], ['SKUs', '2,000+', '1,200+'], ['Delivery Time', '<24 Hours', '48-72 Hours']] },
      { t: 'Exhibit 3: Unit Economics (a typical dealer reports)', head: ['Metric', 'ColorCo', 'PrimePaint'], rows: [['Average Selling Price (₹/Litre)', '220', '260'], ['Production Cost (₹/Litre)', '120', '165'], ['Dealer Margin (₹/Litre)', '40', '50']] },
      { t: 'Exhibit 4: Other information', head: ['ColourCo', 'PrimePaint'], rows: [['Largest procurement scale', 'Premium positioning'], ['National distribution network', 'Preferred by architects'], ['Highest plant utilisation', 'Strong urban brand perception'], ['Lowest manufacturing cost per litre', 'Higher customer willingness to pay']] },
      { t: 'Exhibit 5: New Entrant Scenario', head: ['New Entrant Scenario'], rows: [['An international competitor plans to enter India.'], ['Management believes it can match PrimePaint\'s products and undercut prices by 15%']] }
    ],
    qs: [
      { q: AE(1, 'Calculate ROIC.'),
        thesis: 'ColorCo earns 39.4% ROIC; PrimePaint 21.3%.',
        work: `               EBIT                 NOPAT (×0.75)   ROIC
ColorCo   35,000 × 18% = 6,300      <b>4,725</b>          4,725 ÷ 12,000 = <b>39.4%</b>
PrimePaint 12,000 × 13% = 1,560     <b>1,170</b>          1,170 ÷ 5,500  = <b>21.3%</b>`,
        full: ['EBIT → NOPAT → ROIC with tax at 25%'], trap: ['Divides EBIT (pre-tax) by capital'] },
      { q: DQ(1, 'Why is ColorCo earning superior returns?'),
        thesis: 'From Exhibit 1 alone: a higher EBIT margin (18% vs 13%) and more revenue per rupee of capital. Analytical Exercise 2 splits the two.',
        full: ['Points to both margin and capital before calculating turns'], trap: ['"Because it is bigger"'] },
      { q: AE(2, 'Calculate capital turns.'),
        thesis: 'ColorCo turns its capital 2.92 times a year; PrimePaint 2.18 times.',
        work: `Capital turns = Revenue ÷ Invested capital
ColorCo:    35,000 ÷ 12,000 = <b>2.92×</b>   NOPAT margin 13.5%   → 13.5% × 2.92 = 39.4%
PrimePaint: 12,000 ÷ 5,500  = <b>2.18×</b>   NOPAT margin 9.75%  → 9.75% × 2.18 = 21.3%`,
        full: ['Shows ROIC = NOPAT margin × capital turns'], trap: ['Computes turns on EBIT'] },
      { q: DQ(2, 'Now, do we know why ColorCo is earning superior returns?'),
        thesis: 'Yes: ColorCo wins on both levers. Higher EBIT margins point to a cost advantage; higher capital turns point to a scale and distribution advantage.',
        interp: `<p>There are only two ways to raise ROIC: better margins or more sales from each rupee of capital. ColorCo does both, so its advantage is a system rather than a single trick.</p>`,
        full: ['Maps margin → cost advantage and turns → scale/distribution'], trap: ['Names only one lever'] },
      { q: DQ(2, 'Looking at exhibit 2: What competitive advantages could explain the performance gap?'),
        thesis: 'Scale and distribution: three times the dealers (75,000), more plants (27), a wider range (2,000+ SKUs) and delivery in under 24 hours. These lower unit cost and raise capital turns.',
        full: ['Links each Exhibit 2 line to cost or turns'], trap: ['Lists the data without naming the advantage'] },
      { q: DQ(3, 'Looking at exhibit 3: Is ColourCo winning because it charges more?'),
        thesis: 'No. ColorCo charges ₹40 a litre less but makes ₹15 a litre more, because its production cost is ₹45 lower and its dealer margin ₹10 lower. It wins on cost, not price.',
        work: `Profit per litre = price − production cost − dealer margin
ColorCo:    220 − 120 − 40 = <b>₹60</b>   (27.3% of price)
PrimePaint: 260 − 165 − 50 = <b>₹45</b>   (17.3% of price)`,
        interp: `<p>PrimePaint is differentiated (customers pay ₹40 more), yet its ₹45 cost disadvantage more than eats the premium.</p>`,
        full: ['Per-litre arithmetic', 'Names cost leadership vs differentiation'], trap: ['Assumes the higher-priced firm must be more profitable'] },
      { q: DQ(4, 'Looking at exhibit 4 and 5: Which company is more vulnerable to new entrants?'),
        thesis: 'PrimePaint. A 15% undercut puts the entrant at about ₹221 a litre, which erases PrimePaint\'s price premium, its only advantage. ColorCo\'s cost and distribution advantages are much harder to copy.',
        work: `Entrant price = 260 × (1 − 15%) = ₹221 ≈ ColorCo's ₹220
PrimePaint at ₹221: 221 − 165 − 50 = ₹6 per litre (if it matched)`,
        interp: `<p>Differentiation that a well-funded entrant can replicate is a weak moat. Scale-based cost advantages, a 75,000-dealer network with sub-24-hour delivery, and the lowest manufacturing cost per litre take years and heavy capital to match.</p>`,
        full: ['Calculates the entrant price', 'Distinguishes copyable from hard-to-copy advantages'], trap: ['"The bigger firm is always safer" without the mechanism'] }
    ],
    theatre: [
      { cap: 'Start with operating profit: revenue × EBIT margin.', lit: [[0, 0, 1], [0, 1, 1], [0, 0, 2], [0, 1, 2]], l: [['EBIT: 6,300 · 1,560'], ['NOPAT (×0.75): 4,725 · 1,170']] },
      { cap: 'Divide by invested capital.', lit: [[0, 2, 1], [0, 2, 2]], l: [['ROIC: 39.4% · 21.3%', 'v']] },
      { cap: 'Split ROIC into its two levers: capital turns is revenue over capital.', lit: [[0, 0, 1], [0, 2, 1], [0, 0, 2], [0, 2, 2]], l: [['Turns 2.92× vs 2.18×'], ['Margin 13.5% vs 9.75% → ColorCo wins on both']] },
      { cap: 'Per litre: who really makes more?', lit: [[2, 0, 1], [2, 1, 1], [2, 2, 1], [2, 0, 2], [2, 1, 2], [2, 2, 2]], l: [['₹60 vs ₹45 per litre: cost advantage beats the price premium', 'v']] },
      { cap: 'The entrant undercuts PrimePaint by 15%: ₹221, roughly ColorCo\'s price. PrimePaint\'s premium is gone.', lit: [[4, 1, 0], [2, 0, 2]], l: [['PrimePaint is more vulnerable', 'x']] }
    ]
  };

  /* ======================= Session 5 ======================= */
  C.s5 = {
    id: 's5', title: 'Session 5: Learn Fast — Growth at Any Cost?', src: 'Session 5 case document + Session 5 deck (slides 20–30) · ₹',
    brief: `<p><b>Background.</b> LearnFast is one of India's fastest-growing online education platforms. Over the past three years, it has expanded rapidly by acquiring subscribers through digital marketing.</p>
<p>The CEO believes the company should accelerate growth while competitors are still fragmented. The board, however, is concerned about whether growth is creating value.</p>
<p>You have been asked to evaluate the economics of the business and recommend the best growth strategy. The board's key question is: <b>Should LearnFast prioritize customer acquisition, retention, or pricing?</b></p>
<p><b>Exhibit 2: Growth Proposal.</b> Management proposes an aggressive growth plan. All other assumptions remain unchanged.</p>
<p><b>Exhibit 4: Pricing Decision.</b> The management team believes LearnFast may be underpriced. Two alternatives are being considered. Management expects the higher price will modestly increase cancellations.</p>
<p><b>Exhibit 5: Board Meeting.</b> The board is evaluating three strategic alternatives. Option 1: Growth (double marketing spend; focus on acquiring customers). Option 2: Retention (invest ₹20 Cr annually to improve the platform; expected result in the table below). Option 3: Pricing (implement the price increase from Exhibit 4).</p>`,
    ex: [
      { t: 'Exhibit 1: Current Customer Economics', head: ['Metric', 'Value'], rows: [['Monthly Subscription Fee', '₹1,500'], ['Variable Cost per Customer', '₹300'], ['Average Customer Lifetime', '24 months'], ['Annual Sales & Marketing Spend', '₹60 Cr'], ['New Customers Acquired', '50,000']] },
      { t: 'Exhibit 2: Growth Proposal', head: ['Metric', 'Current', 'Proposed'], rows: [['Sales & Marketing Spend', '₹60 Cr', '₹120 Cr'], ['New Customers Acquired', '50,000', '80,000']] },
      { t: 'Exhibit 3: New Customer Segment Opportunity — Segment A: University Students', head: ['Metric', 'Value'], rows: [['Monthly Fee', '₹800'], ['Variable Cost', '₹200'], ['CAC', '₹5,000'], ['Average Lifetime', '18 months']] },
      { t: 'Exhibit 3: Segment B: Working Professionals', head: ['Metric', 'Value'], rows: [['Monthly Fee', '₹2,500'], ['Variable Cost', '₹500'], ['CAC', '₹25,000'], ['Average Lifetime', '36 months']] },
      { t: 'Exhibit 4: Option A: Maintain Current Pricing', head: ['Metric', 'Value'], rows: [['Monthly Fee', '₹1,500'], ['Variable Cost', '₹300'], ['Customer Lifetime', '24 months']] },
      { t: 'Exhibit 4: Option B: Increase Pricing', head: ['Metric', 'Value'], rows: [['Monthly Fee', '₹1,800'], ['Variable Cost', '₹300'], ['Customer Lifetime', '20 months']] },
      { t: 'Exhibit 5: Option 2 (Retention), expected result', head: ['Metric', 'Current', 'New'], rows: [['Customer Lifetime', '24 months', '36 months']] }
    ],
    qs: [
      { q: AE(1, 'Calculate: <b>Contribution Margin per Customer</b>; <b>CAC</b>; <b>LTV</b>; <b>LTV/CAC</b>; <b>Payback Period</b>.'),
        thesis: 'Contribution ₹1,200 a month; CAC ₹12,000; LTV ₹28,800; LTV/CAC 2.4×; payback 10 months.',
        work: `Contribution / month = 1,500 − 300 = <b>₹1,200</b>  (80% margin)
CAC = ₹60 Cr ÷ 50,000 = 60,00,00,000 ÷ 50,000 = <b>₹12,000</b>
LTV = 1,200 × 24 = <b>₹28,800</b>
LTV ÷ CAC = 28,800 ÷ 12,000 = <b>2.4×</b>
Payback = 12,000 ÷ 1,200 = <b>10 months</b>`,
        full: ['The answer gives all five measures, each with its ₹ or month units.', 'The answer converts ₹60 Cr into rupees correctly, using 1 crore = 1,00,00,000.'], trap: ['Some students use the ₹1,500 fee in LTV, when LTV must use the ₹1,200 contribution.', 'Some students slip a zero when converting crore, which makes CAC ten times too big or too small.'] },
      { q: DQ(1, 'Do these appear to be attractive unit economics? Is LearnFast creating value with every new customer? Which metric matters most?'),
        thesis: 'Yes, modestly: each customer repays its ₹12,000 cost in 10 months of a 24-month life and returns ₹16,800 more. But 2.4× is below the ~3× benchmark. LTV/CAC (with payback as a check) matters most.',
        interp: `<p>When LTV ÷ CAC is above 1×, a customer repays the cost of winning them. A ratio of about 3× is the usual target, because the contribution must also pay for fixed costs such as content, the platform and salaries, and money received later is worth less than money today. LearnFast’s 2.4× means each new customer creates some value, but the safety margin is small.</p>`,
        full: ['The answer compares 2.4× with both 1× and the 3× target.', 'The answer names one measure and explains why it matters most.'], trap: ['Some students only say that LTV is bigger than CAC and never compare the ratio with a target.'] },
      { q: AE(2, 'Recalculate: <b>CAC</b>; <b>LTV/CAC</b>; <b>Payback Period</b>.'),
        thesis: 'Under the proposal: CAC ₹15,000, LTV/CAC 1.92×, payback 12.5 months. The extra spend buys customers at a marginal CAC of ₹20,000 (1.44×).',
        work: `Average CAC = ₹120 Cr ÷ 80,000 = <b>₹15,000</b> → LTV/CAC = 28,800 ÷ 15,000 = <b>1.92×</b>; payback <b>12.5 months</b>
Marginal CAC = (120 − 60) Cr ÷ (80,000 − 50,000) = 60 Cr ÷ 30,000 = <b>₹20,000</b>
Marginal LTV/CAC = 28,800 ÷ 20,000 = <b>1.44×</b>;  payback 16.7 months`,
        full: ['The answer works out the CAC of the extra customers (₹20,000) as well as the new average CAC.'], trap: ['Some students report only the average CAC of ₹15,000 and miss that the extra customers cost ₹20,000 each.'] },
      { q: DQ(2, 'Should LearnFast approve the proposal? Is growth becoming more or less attractive? At what point does customer acquisition stop creating value?'), neg: true,
        thesis: 'No. Growth is becoming less attractive: the marginal customer costs ₹20,000 and barely pays back (1.44×). Acquisition stops creating value when marginal CAC reaches LTV (₹28,800); on a 3× standard it already stopped at ₹9,600.',
        interp: `<p>When marketing spend doubles, each extra rupee wins fewer customers, because the easiest customers have already been won. For this reason the extra spend should be judged on the extra customers it brings in, and the average CAC hides this.</p>`,
        full: ['The answer states the CAC at which acquisition stops creating value, in rupees.'], trap: ['Some students approve the plan only because LTV ÷ CAC is still above 1.'] },
      { q: AE(3, 'For each segment calculate: <b>Contribution Margin</b>; <b>LTV</b>; <b>LTV/CAC</b>; <b>Payback Period</b>.'),
        thesis: 'Students: contribution ₹600, LTV ₹10,800, 2.16×, payback 8.3 months. Professionals: ₹2,000, ₹72,000, 2.88×, 12.5 months.',
        work: `                 Contribution       LTV                  LTV/CAC   Payback
A Students       800 − 200 = 600    600 × 18 = 10,800    <b>2.16×</b>    5,000 ÷ 600 = 8.3 mo
B Professionals  2,500 − 500 = 2,000 2,000 × 36 = 72,000  <b>2.88×</b>   25,000 ÷ 2,000 = 12.5 mo`,
        full: ['The answer sets out all four measures for both segments in one table.'], trap: ['Some students use the monthly fee in LTV when they should use the contribution.'] },
      { q: DQ(3, 'Which segment would you prioritize? Which segment creates more value? Which segment carries greater risk?'),
        thesis: 'Prioritise working professionals: LTV/CAC 2.88× vs 2.16× and ₹47,000 of value per customer vs ₹5,800. They also carry more risk: ₹25,000 at stake per customer, a 12.5-month payback, and dependence on 36-month retention.',
        interp: `<p>If working professionals stayed only 24 months, their LTV would fall to ₹48,000 and LTV ÷ CAC would fall to 1.92×. Students carry less risk, because only ₹5,000 is spent on each one, but each student also brings in much less value.</p>`,
        full: ['The answer replies to all three parts of the question.', 'The answer names the 36-month lifetime as the assumption that carries the risk.'], trap: ['Some students choose the student segment only because its payback is faster.'] },
      { q: AE(4, 'Calculate for each option: <b>Contribution Margin</b>; <b>LTV</b>; <b>LTV/CAC</b> (using current CAC).'),
        thesis: 'Option A: contribution ₹1,200, LTV ₹28,800, 2.4×. Option B: ₹1,500, ₹30,000, 2.5×.',
        work: `Option A: 1,500 − 300 = 1,200; LTV 1,200 × 24 = <b>₹28,800</b>; ÷ 12,000 = <b>2.4×</b>
Option B: 1,800 − 300 = 1,500; LTV 1,500 × 20 = <b>₹30,000</b>; ÷ 12,000 = <b>2.5×</b>; payback 8 months`,
        full: ['The answer uses the 20-month lifetime for Option B.'], trap: ['Some students keep the 24-month lifetime for Option B, which overstates its LTV.'] },
      { q: DQ(4, 'Is the price increase attractive? Is pricing more powerful than acquiring additional customers? What does this teach us about pricing power?'),
        thesis: 'Yes: LTV rises to ₹30,000 even with 4 months less lifetime, and payback falls to 8 months. A price rise improves every customer at no extra CAC, which is more powerful than buying customers at a marginal ₹20,000. Being able to raise price with only modest churn is evidence of pricing power.',
        full: ['The answer compares the price rise with the cost of the extra customers from the growth plan.'], trap: ['Some students reject the price rise only because the lifetime falls from 24 to 20 months.'] },
      { q: AE(5, 'Estimate the impact of each option on: <b>LTV</b>; <b>LTV/CAC</b>; <b>Payback</b>; <b>Value creation potential</b>.'),
        thesis: 'Growth: LTV ₹28,800, marginal LTV/CAC 1.44×, payback 16.7 months on the extra customers. Retention: LTV ₹43,200, 3.6×, payback 10 months, about +₹72 Cr per cohort for ₹20 Cr a year. Pricing: LTV ₹30,000, 2.5×, payback 8 months, about +₹6 Cr per cohort.',
        work: `Growth:     marginal LTV/CAC 1.44× (above)
Retention:  LTV = 1,200 × 36 = <b>₹43,200</b>; LTV/CAC = <b>3.6×</b>; payback still 10 months
            Gain per cohort = (43,200 − 28,800) × 50,000 = <b>₹72 Cr</b> vs ₹20 Cr/yr cost
Pricing:    LTV <b>₹30,000</b>; LTV/CAC 2.5×; payback 8 months
            Gain per cohort = (30,000 − 28,800) × 50,000 = <b>₹6 Cr</b>`,
        full: ['The answer measures all three options in the same way.', 'The answer sets the ₹20 Cr yearly cost of retention against the value it adds.'], trap: ['Some students treat the ₹20 Cr as a one-time cost, when it is spent every year.'] },
      { q: '<b>Final Discussion.</b> Which strategy should management pursue? What creates more value: acquisition, retention, or pricing? What would you recommend to the board? If you could track only one metric, would it be: CAC; LTV; LTV/CAC; Payback?',
        thesis: 'Retention creates the most value, then pricing, then acquisition. Recommend: fund retention now, test the price rise on new customers, and cap acquisition spend where marginal LTV/CAC falls below about 3×. Track LTV/CAC on the marginal customer.',
        interp: `<p>Retention improves every customer, including the ones LearnFast already has, and it costs much less for each rupee of LTV it adds. Spending more on growth creates value only when each new customer is worth clearly more than the cost of winning them.</p>`,
        full: ['The answer gives the recommendations in order: what to do first, second and third.', 'The answer names one measure to track and gives a reason.'], trap: ['Some students recommend growth because it makes revenue rise fastest.'] }
    ],
    theatre: [
      { cap: 'First, what each customer adds a month: fee minus variable cost.', lit: [[0, 0, 1], [0, 1, 1]], l: [['Contribution = 1,500 − 300 = ₹1,200 a month']] },
      { cap: 'What it costs to win one: spend divided by new customers. Watch the crore conversion.', lit: [[0, 3, 1], [0, 4, 1]], l: [['CAC = ₹60 Cr ÷ 50,000 = ₹12,000']] },
      { cap: 'Lifetime value is contribution times months retained.', lit: [[0, 2, 1]], l: [['LTV = 1,200 × 24 = ₹28,800'], ['LTV/CAC = 2.4× · payback 10 months', 'v']] },
      { cap: 'The growth plan: judge the extra spend on the extra customers.', lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2]], l: [['Growth plan', 'h'], ['Average CAC = 120 Cr ÷ 80,000 = ₹15,000'], ['Marginal CAC = 60 Cr ÷ 30,000 = ₹20,000'], ['Marginal LTV/CAC = 1.44×', 'x']] },
      { cap: 'Retention: same CAC, 12 more months.', lit: [[6, 0, 2]], l: [['Retention', 'h'], ['LTV = 1,200 × 36 = ₹43,200 → 3.6×', 'v'], ['+₹72 Cr per cohort for ₹20 Cr a year']] },
      { cap: 'Price: more per month, fewer months.', lit: [[5, 0, 1], [5, 2, 1]], l: [['Price rise', 'h'], ['LTV = 1,500 × 20 = ₹30,000 → 2.5×; +₹6 Cr per cohort']] },
      { cap: 'Recommendation: retention first, test pricing, cap acquisition where marginal LTV/CAC falls below about 3×.', l: [['Retention > pricing > acquisition', 'v']] }
    ]
  };

  /* ======================= Session 6 ======================= */
  C.s6 = {
    id: 's6', title: 'BrewLeaf Beverages – Vietnam Market Entry Case (2025)', src: 'Session 6 case PDF (no session deck was shared) · USD',
    brief: `<p>BrewLeaf is an Indian beverage company specializing in premium cold-brewed teas and sparkling herbal drinks. The company currently operates in India and exports small volumes to the UAE. It is evaluating entry into the Vietnam ready-to-drink (RTD) tea market in 2026.</p>
<p><b>Should BrewLeaf enter the Vietnamese market?</b></p>
<p>To achieve these goals in Vietnam, BrewLeaf will need to determine an optimal price point that balances consumer affordability with sufficient gross margins to recover its entry and operating costs.</p>
<p><b>Excerpt: Consumer Price Sensitivity in Vietnam's RTD Beverage Market, 2023.</b> Analysis of retail scanner data from 42,000 Vietnamese households between 2020 and 2023 reveals a strong inverse relationship between average retail price and purchase volume in the RTD tea category. Across all SKUs, the price elasticity of demand was estimated at –1.6, indicating that a 10% increase in retail price led to an average 16% decline in unit sales. Elasticity was higher among urban low- to middle-income consumers (–1.9) compared to upper-income consumers (–0.8), suggesting that affordability remains a critical purchase driver. The curve shows a steady decline in per-capita consumption as prices move above USD 0.60 per bottle. Market simulations suggest that maintaining prices below USD 0.60 is necessary to sustain category growth, while premium offerings above USD 0.75 are likely to remain niche.</p>`,
    ex: [
      { t: 'Market Overview', head: ['Item', 'Detail'], rows: [['Market Size (2024)', 'USD 450 million'], ['Forecast CAGR (2024–2028)', '~4%'], ['Market Structure', 'See attached data set'], ['Consumer Profile', 'Highly price-sensitive; median retail price ~USD 0.60 per 350 ml bottle, declining from ~USD 0.75 in 2020'], ['Trend', 'Gradual shift toward low-sugar, natural beverages, though price sensitivity is expected to remain strong over the next five years']] },
      { t: 'BrewLeaf Objectives (internal target for new market entries)', head: ['Objective', 'Target'], rows: [['Break-even', 'Within 3 years of launch (cumulative costs over a period minus cumulative profit over the same period)'], ['Market share', '3% by value by the end of Year 3']] },
      { t: 'Preliminary Financial and Operational Assumptions', head: ['Item', 'Value'], rows: [['Entry Year', '2026'], ['Entry Cost', 'USD 8 million (setup, marketing, distribution)'], ['Annual Fixed Opex', 'USD 2 million'], ['Gross Margin Target', '35%–45%']] },
      { t: 'Average price–volume relationship (study estimate)', head: ['Price (USD per 350 ml bottle)', 'Volume Index (Base = 100 at USD 0.60)'], rows: [['0.45', '126'], ['0.50', '118'], ['0.55', '108'], ['0.60', '100'], ['0.65', '90'], ['0.70', '80'], ['0.75', '68']] }
    ],
    qs: [
      { q: '<b>Case question, part 1 (market and targets).</b> How big is the Year-3 share target in dollars, and what must BrewLeaf earn to break even within 3 years?',
        thesis: 'A 3% share in 2028 is about USD 15.8m of sales. Break-even needs USD 14m of cumulative gross profit (USD 8m entry + 3 × USD 2m opex): about USD 31–40m of cumulative sales at a 35–45% margin.',
        work: `Market 2026 = 450 × 1.04² = USD 486.7m;  2027 = 506.2m;  2028 = 450 × 1.04⁴ = <b>USD 526.4m</b>
3% of 2028 = <b>USD 15.8m</b>
Costs to recover over 3 years = 8 + 2 × 3 = <b>USD 14m</b>
Cumulative sales needed = 14 ÷ GM:  at 45% → USD 31.1m;  at 40% → 35.0m;  at 35% → 40.0m
Illustrative ramp 1% → 2% → 3% share: 4.9 + 10.1 + 15.8 = <b>USD 30.8m</b>
Gross profit on that ramp: 35% → 10.8;  40% → 12.3;  45% → 13.9  (all &lt; 14)`,
        interp: `<p>Even hitting the share target on a reasonable ramp, BrewLeaf falls just short of break-even at the top of its margin range. The ramp is an assumption; state it.</p>`,
        full: ['Projects the market to 2028 before applying 3%', 'Converts the break-even rule into required gross profit'], trap: ['Applies 3% to the 2024 market', 'Compares revenue (not gross profit) with costs'] },
      { q: '<b>Case question, part 2 (price point).</b> Using the price–volume relationship, what is the optimal price point?',
        thesis: 'Revenue peaks at USD 0.60 (index 60.0). With an illustrative unit cost of USD 0.36 (40% margin at 0.60), gross profit peaks near USD 0.70 (index 27.2).',
        work: `Revenue index = price × volume:  0.55 → 59.4;  <b>0.60 → 60.0</b>;  0.65 → 58.5;  0.70 → 56.0
Assume unit cost USD 0.36 (not in the case; 40% GM at 0.60)
Gross profit index = (price − 0.36) × volume
  0.60 → 0.24 × 100 = 24.0
  0.65 → 0.29 × 90  = 26.1
  <b>0.70 → 0.34 × 80  = 27.2</b>  (GM 48.6%)
  0.75 → 0.39 × 68  = 26.5`,
        interp: `<p>Revenue-maximising and profit-maximising prices differ whenever variable costs exist. But a premium price conflicts with the share target and with the market: prices have fallen from USD 0.75 to 0.60, low-to-middle-income buyers have elasticity −1.9, and premium above USD 0.75 stays niche.</p>`,
        full: ['Computes the revenue index', 'States the unit-cost assumption explicitly'], trap: ['Picks the highest-volume price', 'Invents a cost without saying so'] },
      { q: '<b>Case question: Should BrewLeaf enter the Vietnamese market?</b>',
        thesis: 'Enter only in a limited, premium-niche way (around USD 0.65–0.70 for urban upper-income buyers, elasticity −0.8), or not at all on the current targets: the case cannot deliver both 3% share and 3-year break-even.',
        interp: `<ul><li>The mass market rewards low prices, and BrewLeaf has no scale or local distribution advantage there.</li><li>The upper-income segment is far less price-sensitive and fits the low-sugar trend.</li><li>Reduce entry cost and risk: a distributor or co-packer partnership, or a city pilot, instead of USD 8m up front.</li><li>Revisit the targets: say which one you would relax and why.</li></ul>`,
        full: ['Recognises the conflict between the two targets', 'Uses the elasticity split by income segment'], trap: ['"Enter at USD 0.60 because revenue is highest" with no break-even check'] }
    ]
  };

  /* ======================= Session 7 ======================= */
  C.s7 = {
    id: 's7', title: 'Session 8: FreshBite — Organic Growth: Finding the Next £100 Million', src: 'Case document (titled "Session 8", taught in Session 7) + Session 7 deck (slides 10–19) · £m',
    brief: `<p><b>Background.</b> FreshBite Foods is a leading premium healthy-snacks company. Over the last decade, the company has grown rapidly through a portfolio of protein snacks, nut mixes, and healthy breakfast products. However, growth has slowed.</p>
<p>The Board has challenged management: <b>"Restore double-digit growth while maintaining strong returns."</b></p>
<p>The executive committee has identified four organic growth opportunities. The Board has indicated that only one major initiative should be prioritized over the next three years.</p>
<p><b>Exhibit 2: Option A - New Product Launch.</b> FreshBite is considering launching protein bars under the FreshBite brand. Notes: strong customer demand for healthy protein products; category already crowded with competitors; existing manufacturing plants can be used with minor modifications.</p>
<p><b>Exhibit 3: Option B - Schools &amp; Universities.</b> FreshBite currently sells mainly through supermarkets. Management is considering targeting educational institutions. Notes: lower pricing than retail channels; longer procurement cycles; potentially sticky customers once contracts are won.</p>
<p><b>Exhibit 4: Option C - Direct-to-Consumer (DTC).</b> Management proposes increasing DTC to 40% of revenue.</p>
<p><b>Exhibit 5: Option D - Accelerate the Core Business.</b> Management believes the existing product portfolio still has room for growth. Proposed initiatives: better shelf positioning; improved promotional effectiveness; retail execution improvements; targeted price increases. Risks: competitor response; retailer resistance; limited long-term runway.</p>
<p><b>Exhibit 6: Strategic Evaluation Framework.</b> The Board asks management to evaluate each option across four dimensions.</p>`,
    ex: [
      { t: 'Exhibit 1', head: ['Metric', 'FY2026'], rows: [['Revenue', '£400m'], ['EBIT Margin', '15%'], ['EBIT', '£60m'], ['Tax Rate', '20%'], ['Invested Capital', '£267m'], ['ROIC', '18%'], ['WACC', '10%'], ['Market Share', '25%'], ['Revenue Growth', '4%']] },
      { t: 'Exhibit 1: Growth initiatives', head: ['Initiative', 'Description'], rows: [['A', 'Launch a new Protein Bar product line'], ['B', 'Expand into Schools & Universities'], ['C', 'Shift sales from Retailers to Direct-to-Consumer'], ['D', 'Accelerate Core Product Growth']] },
      { t: 'Exhibit 2: Option A - New Product Launch (management assumptions)', head: ['Metric', 'Value'], rows: [['Revenue Potential', '£80m'], ['Gross Margin', '40%'], ['Marketing Launch Spend', '£15m'], ['Incremental SG&A', '£5m'], ['Capital Required', '£30m'], ['Cannibalization of Existing Products', '25% of Revenue']] },
      { t: 'Exhibit 3: Option B - Schools & Universities', head: ['Metric', 'Value'], rows: [['Addressable Market', '£300m'], ['Revenue Potential', '£60m'], ['Gross Margin', '35%'], ['Dedicated Sales Team Cost', '£6m'], ['Capital Required', '£15m']] },
      { t: 'Exhibit 4: FreshBite currently sells', head: ['Channel', '% Revenue'], rows: [['Supermarkets', '90%'], ['Online DTC', '10%']] },
      { t: 'Exhibit 4: Current economics', head: ['Metric', 'Supermarket'], rows: [['Selling Price', '£100'], ['Retail Margin Given Up', '35%'], ['FreshBite Gross Profit', '£25']] },
      { t: 'Exhibit 4: Proposed DTC economics', head: ['Metric', 'DTC'], rows: [['Selling Price', '£100'], ['Distribution Cost', '£10'], ['Digital Marketing Cost', '£15'], ['FreshBite Gross Profit', '£45']] },
      { t: 'Exhibit 4: Investment required', head: ['Metric', 'Value'], rows: [['Platform Investment', '£8m'], ['Revenue Impact', '£40m'], ['Incremental EBIT Margin', '30%']] },
      { t: 'Exhibit 5: Option D economics', head: ['Metric', 'Value'], rows: [['Revenue Growth', '£50m'], ['Incremental EBIT Margin', '20%'], ['Capital Required', '£5m']] },
      { t: 'Exhibit 6: Strategic Evaluation Framework', head: ['Criterion', 'Weight'], rows: [['Revenue Growth Potential', '25%'], ['Profitability', '25%'], ['Return on Capital', '25%'], ['Strategic Fit', '25%']] }
    ],
    qs: [
      { q: AE(1, 'For Option A, calculate: <b>Net Revenue after cannibalization</b>; <b>EBIT</b>; <b>NOPAT</b>; <b>ROIC</b>. For Option B, calculate: <b>EBIT</b>; <b>NOPAT</b>; <b>ROIC</b>.'),
        thesis: 'Option A: net revenue £60m, EBIT £4m (year 1), NOPAT £3.2m, ROIC 10.7%, economic profit £0.2m. Option B: EBIT £15m, NOPAT £12m, ROIC 80%.',
        work: `A Protein bars: net revenue = 80 × (1 − 25%) = <b>£60m</b>; GP = 60 × 40% = 24
   EBIT (year 1) = 24 − 15 launch − 5 SG&A = <b>£4m</b>; NOPAT <b>3.2</b>; ROIC 3.2 ÷ 30 = <b>10.7%</b>; EP 3.2 − 3.0 = <b>£0.2m</b>
   If launch spend is one-off and capitalised: EBIT 19, NOPAT 15.2 on £45m → ROIC 33.8%
B Schools: GP = 60 × 35% = 21; EBIT = 21 − 6 = <b>£15m</b>; NOPAT <b>12</b>; ROIC 12 ÷ 15 = <b>80%</b>`,
        full: ['Nets cannibalisation from revenue', 'States the treatment of the launch spend'], trap: ['Uses £80m gross revenue for A'] },
      { q: DQ(1, 'Option A: Risks and opportunities.'),
        thesis: 'Opportunity: strong demand for protein products and existing plants with minor changes. Risks: a crowded category, a quarter of the revenue taken from FreshBite\'s own snacks, and £15m of launch spend that leaves year-1 returns only just above WACC.',
        full: ['Uses the exhibit notes', 'Links risks to the 10.7% ROIC'], trap: ['Lists generic risks'] },
      { q: AE(2, 'For Option B, calculate: <b>EBIT</b>; <b>NOPAT</b>; <b>ROIC</b>.'),
        thesis: 'EBIT £15m, NOPAT £12m, ROIC 80%; economic profit £10.5m.',
        work: `Gross profit = £60m × 35% = £21m
EBIT = 21 − 6 sales team = <b>£15m</b>
NOPAT = 15 × 0.8 = <b>£12m</b>
ROIC = 12 ÷ 15 = <b>80%</b>;  EP = 12 − 15 × 10% = <b>£10.5m</b>`,
        full: ['Deducts the sales team cost'], trap: ['Forgets the £6m team'] },
      { q: DQ(2, 'Is this a customer acquisition opportunity or a channel expansion opportunity?'),
        thesis: 'A channel expansion: the same products sold through a new institutional channel (market development), with new customers won through contracts rather than consumer marketing.',
        interp: `<p>Lower prices and longer procurement cycles are the cost; sticky contracts once won are the prize.</p>`,
        full: ['Places it on Ansoff (market development)'], trap: ['No classification'] },
      { q: AE(3, 'For Option C, calculate: <b>EBIT</b>; <b>NOPAT</b>; <b>ROIC</b>.'),
        thesis: 'EBIT £12m, NOPAT £9.6m, ROIC 120%; economic profit £8.8m.',
        work: `Per £100 sale: supermarket gross profit £25 vs DTC £45 (+£20)
EBIT = £40m × 30% = <b>£12m</b>
NOPAT = 12 × 0.8 = <b>£9.6m</b>
ROIC = 9.6 ÷ 8 = <b>120%</b>;  EP = 9.6 − 0.8 = <b>£8.8m</b>`,
        full: ['Uses the investment-required table'], trap: ['Uses supermarket margin for DTC sales'] },
      { q: DQ(3, 'Option C: Is this a growth initiative or a margin initiative? What is the value of owning the customer relationship? What risks emerge when customer acquisition costs rise?'),
        thesis: 'Mainly a margin initiative: it shifts existing sales to a channel that keeps £45 instead of £25 per £100. Owning the customer brings data, repeat purchase and pricing control. If digital acquisition costs rise above the £15 assumed, the margin gain shrinks, and moving 30 points of revenue risks retaliation from supermarkets that carry 90% of sales.',
        full: ['Classifies it as margin', 'Names channel-conflict risk'], trap: ['Treats the £40m as new demand'] },
      { q: AE(4, 'For Option D, calculate: <b>EBIT</b>; <b>NOPAT</b>; <b>ROIC</b>.'),
        thesis: 'EBIT £10m, NOPAT £8m, ROIC 160%; economic profit £7.5m.',
        work: `EBIT = £50m × 20% = <b>£10m</b>
NOPAT = 10 × 0.8 = <b>£8m</b>
ROIC = 8 ÷ 5 = <b>160%</b>;  EP = 8 − 0.5 = <b>£7.5m</b>`,
        full: ['Correct ROIC on £5m'], trap: ['Divides by group capital'] },
      { q: DQ(4, 'Risks and opportunities (Option D).'),
        thesis: 'Opportunity: the highest ROIC, low capital and low execution risk using what FreshBite already does well. Risks: competitor response, retailer resistance to price rises, and a limited long-term runway, so it cannot restore double-digit growth alone.',
        full: ['Uses the listed risks'], trap: ['Picks D on ROIC alone'] },
      { q: DQ(4, 'Which growth initiative should FreshBite prioritize? Which initiative should it reject? Which initiative would create the most value over the next three years? How should management define "profitable growth"?'),
        thesis: 'Prioritise B (schools and universities): the most economic profit (£10.5m) and the highest EBIT (£15m) with sticky contracts. Reject A on returns. Profitable growth = revenue growth on which incremental ROIC exceeds WACC, measured by economic profit.',
        work: `Criterion (25% each)   A         B          C          D
Revenue growth         £60m net  £60m       £40m       £50m
Profitability (EBIT)   £4m       <b>£15m</b>      £12m       £10m
Return on capital      10.7%     80%        120%       <b>160%</b>
Strategic fit          Medium    High       Medium     High
Economic profit        £0.2m     <b>£10.5m</b>     £8.8m      £7.5m`,
        interp: `<ul><li><b>C</b> risks a fight with supermarkets that carry 90% of revenue: a risk to the whole £400m base.</li><li><b>D</b> is worth doing anyway as an operational programme, but it cannot restore double-digit growth by itself.</li></ul>`,
        full: ['Scores all four options on the board\'s four criteria', 'Defines profitable growth'], trap: ['Picks the biggest revenue number'] }
    ],
    theatre: [
      { cap: 'Option A: start with net revenue. A quarter of the £80m is taken from FreshBite\'s own products.', lit: [[2, 0, 1], [2, 5, 1]], l: [['A Protein bars', 'h'], ['Net revenue = 80 × 75% = £60m']] },
      { cap: 'Gross profit, then the launch and SG&A costs.', lit: [[2, 1, 1], [2, 2, 1], [2, 3, 1]], l: [['GP = 60 × 40% = 24 → EBIT = 24 − 15 − 5 = £4m'], ['NOPAT 3.2 ÷ £30m = 10.7%; EP £0.2m', 'x']] },
      { cap: 'Option B: schools and universities.', lit: [[3, 1, 1], [3, 2, 1], [3, 3, 1], [3, 4, 1]], l: [['B Schools', 'h'], ['EBIT = 60 × 35% − 6 = £15m; NOPAT 12'], ['ROIC 80%; EP 12 − 1.5 = £10.5m', 'v']] },
      { cap: 'Option C: shifting sales from supermarkets to DTC lifts gross profit from £25 to £45 per £100.', lit: [[5, 2, 1], [6, 3, 1], [7, 0, 1], [7, 1, 1], [7, 2, 1]], l: [['C DTC', 'h'], ['EBIT = 40 × 30% = £12m; NOPAT 9.6 ÷ £8m = 120%; EP £8.8m']] },
      { cap: 'Option D: accelerate the core.', lit: [[8, 0, 1], [8, 1, 1], [8, 2, 1]], l: [['D Core', 'h'], ['EBIT = 50 × 20% = £10m; NOPAT 8 ÷ £5m = 160%; EP £7.5m']] },
      { cap: 'The highest ROIC is D, but the most value is B. Recommendation: prioritise B; run D as an operational programme; reject A.', lit: [[9, 0, 1], [9, 1, 1], [9, 2, 1], [9, 3, 1]], l: [['Prioritise B (EP £10.5m)', 'v']] }
    ]
  };
})();
