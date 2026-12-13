/* Class cases, Sessions 1–7. Every number from model.py */
(function () {
  const C = HB.cases;

  C.s1 = {
    id: 's1', title: 'RetailCo vs QuickShop', src: 'Session 1 case · What is value creation? · £m',
    brief: `<p>You are an associate at Apex Capital. The investment committee must choose between two retailers and asks: <b>which company creates more value for its shareholders?</b> RetailCo's CEO also wants to double the store footprint.</p>`,
    ex: [
      { t: 'Exhibit 1: Financial summary, FY2026', head: ['£m', 'RetailCo', 'QuickShop'], rows: [['Revenue', '500', '250'], ['EBIT', '50', '30'], ['Tax rate', '20%', '20%'], ['Invested capital', '400', '120'], ['WACC', '10%', '10%']] },
      { t: 'Exhibit 2: RetailCo expansion proposal', head: ['Item', 'Value'], rows: [['Capital required', '£500m'], ['Additional revenue', '£300m'], ['EBIT margin on new revenue', '12%'], ['Tax rate', '20%']] }
    ],
    qs: [
      { q: 'Calculate NOPAT, ROIC and economic profit for both companies. Which creates more value?', mk: '10 marks',
        thesis: 'QuickShop creates more value: £12m of economic profit (ROIC 20%) against RetailCo\'s £0m (ROIC 10% = WACC), despite having half the revenue.',
        work: `                 RetailCo              QuickShop
NOPAT = EBIT×(1−t)  50 × 0.8 = <b>£40m</b>      30 × 0.8 = <b>£24m</b>
ROIC = NOPAT ÷ IC   40 ÷ 400 = <b>10.0%</b>      24 ÷ 120 = <b>20.0%</b>
Capital charge      400 × 10% = £40m       120 × 10% = £12m
EP = NOPAT − charge 40 − 40 = <b>£0m</b>         24 − 12 = <b>£12m</b>
ROIC split          8% margin × 1.25×      9.6% margin × 2.08×`,
        interp: `<p>RetailCo is bigger on revenue (2×) and profit (1.7×) but ties up 3.3 times the capital. It earns exactly its cost of capital, so it preserves value and creates none. QuickShop's advantage is mostly capital efficiency (2.08 turns vs 1.25), with a slightly better margin. Higher revenue and higher profit do not make a better business; returns on capital above WACC do.</p>`,
        full: ['Computes NOPAT before ROIC (does not divide EBIT by capital)', 'States EP in £ and says "value preserved" vs "value created"', 'Explains the gap through capital turns, not only margin', 'Answers the question asked: which creates more value, and why revenue misleads'],
        trap: ['Ranks by revenue or profit', 'Uses EBIT ÷ IC (pre-tax ROIC) against an after-tax WACC', 'Calls RetailCo value-destroying (EP is zero, not negative)', 'Numbers with no units or no conclusion'] },
      { q: 'RetailCo proposes the expansion in Exhibit 2. Calculate incremental EBIT, NOPAT and ROIC on the new investment. Should it go ahead?', mk: '8 marks', neg: true,
        thesis: 'No. The expansion earns 5.76% on £500m against a 10% WACC: it destroys £21.2m of value a year while raising revenue 60%.',
        work: `Incremental EBIT  = £300m × 12% = <b>£36m</b>
Incremental NOPAT = £36m × (1 − 20%) = <b>£28.8m</b>
Incremental ROIC  = £28.8m ÷ £500m = <b>5.76%</b>  &lt; WACC 10%
Incremental EP    = 28.8 − 500 × 10% = 28.8 − 50 = <b>−£21.2m</b>
After expansion: NOPAT 40 + 28.8 = £68.8m on IC 400 + 500 = £900m
                 ROIC = 7.6%;  EP = 68.8 − 90 = −£21.2m`,
        interp: `<p>Revenue rises from £500m to £800m and profit rises from £40m to £68.8m, so the CEO's slide will look good. But each new pound of capital earns 5.76p against a 10p cost. Growth destroys value whenever the new money earns less than WACC. To make the expansion work, the margin on new revenue would need to reach 20.8% (£50m charge ÷ 0.8 ÷ £300m), or the capital required would have to fall below £288m.</p>`,
        full: ['Uses incremental figures only', 'Shows revenue and profit up but EP down: the core paradox', 'Gives the break-even margin or capital that would make it work', 'Clear yes/no'],
        trap: ['Blends old and new to report ROIC 7.6% and stops there', 'Says "profit increases, so approve"', 'Forgets tax on the incremental EBIT'] },
      { q: 'Give a one-minute recommendation to the investment committee: which company, why, the greatest risk, and what management should focus on.', mk: '7 marks',
        thesis: 'Invest in QuickShop. It earns twice its cost of capital on a lean asset base; the key risk is whether it can keep that 20% ROIC as it grows.',
        interp: `<ul><li><b>Why:</b> £12m EP vs £0m; 20% ROIC vs 10%; it does more with less capital.</li><li><b>Greatest risk:</b> new investment earning below the current ROIC. The test for every new store is incremental ROIC &gt; 10%. A smaller risk is competitive response eroding margin.</li><li><b>Management focus:</b> grow only where new stores earn above WACC; protect capital turns (inventory days, store productivity); track ROIC and EP, not revenue.</li><li><b>On RetailCo:</b> if it were the target, the plan would be to fix capital efficiency (close or reformat weak stores, cut inventory) before any expansion, and to reject the doubling plan as proposed.</li></ul>`,
        full: ['Recommendation in the first line', 'Risk tied to incremental ROIC, not generic "competition"', 'Actions linked to margin or capital turns', 'Mentions what to track'],
        trap: ['A recommendation that ignores the numbers just computed', 'Generic risks with no link to returns'] }
    ],
    theatre: [
      { cap: 'Start with RetailCo. Operating profit is £50m and tax is 20%, so tax the EBIT first.', lit: [[0, 1, 1], [0, 2, 1]], l: [['RetailCo', 'h'], ['NOPAT = EBIT × (1 − t) = 50 × 0.8 = £40m']] },
      { cap: 'Divide by the £400m of capital it ties up. That is ROIC.', lit: [[0, 3, 1]], l: [['ROIC = 40 ÷ 400 = 10.0%']] },
      { cap: 'Charge that capital at the 10% WACC. What is left is economic profit.', lit: [[0, 4, 1]], l: [['EP = 40 − 400 × 10% = £0m  → value preserved, not created', 'x']] },
      { cap: 'Same three steps for QuickShop: half the revenue, a third of the capital.', lit: [[0, 1, 2], [0, 2, 2], [0, 3, 2], [0, 4, 2]], l: [['QuickShop', 'h'], ['NOPAT = 30 × 0.8 = £24m'], ['ROIC = 24 ÷ 120 = 20.0%'], ['EP = 24 − 12 = £12m  → value created', 'v']] },
      { cap: 'Now the expansion. Work only with the new money: £300m of revenue at 12%.', lit: [[1, 1, 1], [1, 2, 1], [1, 3, 1]], l: [['Expansion (incremental only)', 'h'], ['EBIT = 300 × 12% = £36m'], ['NOPAT = 36 × 0.8 = £28.8m']] },
      { cap: 'It needs £500m of capital. The new money earns well below its cost.', lit: [[1, 0, 1]], l: [['ROIC = 28.8 ÷ 500 = 5.76%  < 10%'], ['EP = 28.8 − 50 = −£21.2m a year', 'x']] },
      { cap: 'Revenue up 60%, profit up 72%, value down £21.2m a year. Growth below WACC destroys value. Verdict: back QuickShop; reject the expansion as proposed.', l: [['Verdict', 'h'], ['Invest in QuickShop (EP £12m). Reject RetailCo\'s plan.', 'v']] }
    ]
  };

  C.s2 = {
    id: 's2', title: 'StoreCo vs StreamCo vs LicenseCo', src: 'Session 2 case · Business models · £m',
    brief: `<p>Titan Capital can buy only one of three companies with the same £100m of revenue: a retailer, a streaming subscription and an enterprise-software licensor. Each now plans to add £50m of revenue. <b>Which business model creates the most value, and why?</b></p>`,
    ex: [
      { t: 'Exhibit 1: Today', head: ['£m', 'StoreCo', 'StreamCo', 'LicenseCo'], rows: [['Revenue', '100', '100', '100'], ['EBIT margin', '10%', '20%', '30%'], ['Tax rate', '20%', '20%', '20%'], ['Invested capital', '80', '20', '10'], ['WACC', '10%', '10%', '10%']] },
      { t: 'Exhibit 2: Growth plan, next year', head: ['£m', 'StoreCo', 'StreamCo', 'LicenseCo'], rows: [['Additional revenue', '50', '50', '50'], ['Additional capital', '40', '5', '2'], ['EBIT margin on new revenue', '10%', '20%', '30%']] }
    ],
    qs: [
      { q: 'Calculate NOPAT, ROIC and economic profit for each company today.', mk: '9 marks',
        thesis: 'LicenseCo creates the most value (EP £23m, ROIC 240%), then StreamCo (£14m, 80%); StoreCo earns exactly its WACC (EP £0m).',
        work: `            EBIT   NOPAT   IC   ROIC     EP = NOPAT − 10% × IC
StoreCo      10     <b>8</b>      80   <b>10%</b>      8 − 8.0 = <b>£0m</b>
StreamCo     20     <b>16</b>     20   <b>80%</b>      16 − 2.0 = <b>£14m</b>
LicenseCo    30     <b>24</b>     10   <b>240%</b>     24 − 1.0 = <b>£23m</b>
Capital turns: 1.25× · 5× · 10×`,
        interp: `<p>Identical revenue, very different businesses. The gap comes from all four parts of the business model: the revenue model (one-off transactions vs recurring fees vs licences), the cost structure (variable product cost vs fixed content or development cost), capital requirements (stores and stock vs platform vs code) and scalability (what each extra £ of revenue costs to serve).</p>`,
        full: ['Table across all three', 'Links ROIC differences to capital intensity and margin', 'Names the four business-model components'], trap: ['Treats equal revenue as equal value', 'Says LicenseCo wins "because of margins" and ignores capital'] },
      { q: 'Each plans £50m more revenue. Calculate incremental EBIT, NOPAT, ROIC and economic profit. Is £50m of growth equally valuable everywhere?', mk: '9 marks',
        thesis: 'No. The same £50m adds £0m of EP at StoreCo, £7.5m at StreamCo and £11.8m at LicenseCo, because the capital needed to grow differs 20-fold.',
        work: `            ΔEBIT  ΔNOPAT  ΔIC   ΔROIC     ΔEP = ΔNOPAT − 10% × ΔIC
StoreCo      5.0    <b>4.0</b>    40   <b>10%</b>       4.0 − 4.0 = <b>£0m</b>
StreamCo    10.0    <b>8.0</b>     5   <b>160%</b>      8.0 − 0.5 = <b>£7.5m</b>
LicenseCo   15.0   <b>12.0</b>     2   <b>600%</b>     12.0 − 0.2 = <b>£11.8m</b>`,
        interp: `<p>StoreCo must buy stores, stock and working capital to grow, so growth earns only its WACC and adds nothing. LicenseCo sells another copy of code it has already written. If all three doubled revenue, StoreCo would add no value while LicenseCo would roughly double its EP. That is why investors pay more for scalable, capital-light models.</p>`,
        full: ['Incremental table with ΔEP', 'States that growth adds value only when incremental ROIC > WACC', 'Connects to scalability and capital intensity'], trap: ['Compares ΔEBIT only', 'Ignores the added capital'] },
      { q: 'Which should Titan acquire? Support with ROIC, EP, capital intensity, scalability and growth economics.', mk: '7 marks',
        thesis: 'Acquire LicenseCo: highest ROIC (240%), highest EP (£23m) and the most value from each £ of growth (£11.8m EP on £2m capital).',
        interp: `<ul><li>Capital intensity 0.1 (vs 0.8 for StoreCo) means growth needs almost no new money.</li><li>Very low marginal cost, so margins hold or rise with scale.</li><li>Risks to price in: valuation (the market knows this, so the price will be high), technology obsolescence, and customer concentration in enterprise software. StreamCo is the runner-up, with churn and content-cost risk.</li></ul>`,
        full: ['Uses at least three of the five named criteria with numbers', 'Mentions what could make it a poor investment (price paid)'], trap: ['Picks on margin alone', 'No risks'] }
    ],
    theatre: [
      { cap: 'Same £100m of revenue for all three. Start with margins and taxes.', lit: [[0, 1, 1], [0, 1, 2], [0, 1, 3], [0, 2, 1]], l: [['Today', 'h'], ['NOPAT: 10 × 0.8 = 8 · 20 × 0.8 = 16 · 30 × 0.8 = 24']] },
      { cap: 'Now the capital each one needs: £80m, £20m, £10m.', lit: [[0, 3, 1], [0, 3, 2], [0, 3, 3]], l: [['ROIC: 8/80 = 10% · 16/20 = 80% · 24/10 = 240%']] },
      { cap: 'Charge 10% on that capital to get economic profit.', lit: [[0, 4, 1]], l: [['EP: £0m · £14m · £23m', 'v']] },
      { cap: 'Growth: £50m more each, at the same margins.', lit: [[1, 0, 1], [1, 0, 2], [1, 0, 3], [1, 2, 1], [1, 2, 2], [1, 2, 3]], l: [['Growth (incremental)', 'h'], ['ΔNOPAT: 4 · 8 · 12']] },
      { cap: 'But the capital needed to grow differs: £40m, £5m, £2m.', lit: [[1, 1, 1], [1, 1, 2], [1, 1, 3]], l: [['ΔROIC: 10% · 160% · 600%'], ['ΔEP: £0m · £7.5m · £11.8m', 'v']] },
      { cap: 'Verdict: LicenseCo. Capital-light, scalable growth compounds value; capital-heavy growth at ROIC = WACC adds none.', l: [['Acquire LicenseCo', 'v']] }
    ]
  };

  C.s3 = {
    id: 's3', title: 'Airlines vs Enterprise Software', src: 'Session 3 case · Industry structure · £bn',
    brief: `<p>Titan Capital can invest in commercial airlines or enterprise software. Both industries have £100bn of revenue. <b>Which offers the more attractive long-term value-creation opportunity, and where in each value chain would you play?</b></p>`,
    ex: [
      { t: 'Exhibit 1: Industry economics', head: ['Metric', 'Airlines', 'Software'], rows: [['Industry revenue (£bn)', '100', '100'], ['EBIT margin', '5%', '30%'], ['Invested capital (£bn)', '120', '40'], ['Tax rate', '20%', '20%'], ['WACC', '10%', '10%']] },
      { t: 'Exhibit 2A: Airline value chain', head: ['Segment', 'Revenue £bn', 'Margin'], rows: [['Aircraft manufacturers', '15', '12%'], ['Airlines', '100', '5%'], ['Airports', '20', '25%'], ['Loyalty programmes', '5', '40%']] },
      { t: 'Exhibit 2B: Software value chain', head: ['Segment', 'Revenue £bn', 'Margin'], rows: [['Infrastructure software', '20', '30%'], ['Application software', '50', '35%'], ['Implementation services', '20', '10%'], ['Resellers & distributors', '10', '5%']] },
      { t: 'Exhibit 3: Five Forces', head: ['Force', 'Airlines', 'Software'], rows: [['Rivalry', 'High', 'Moderate'], ['Buyer power', 'High', 'Moderate'], ['Supplier power', 'High', 'Low'], ['New entrants', 'Moderate', 'Low'], ['Substitutes', 'Moderate', 'Moderate']] }
    ],
    qs: [
      { q: 'Calculate EBIT, NOPAT, ROIC and economic profit for each industry.', mk: '8 marks',
        thesis: 'Software creates £20bn of economic profit (ROIC 60%); airlines destroy £8bn (ROIC 3.3%) on the same revenue.',
        work: `            EBIT        NOPAT      ROIC             EP
Airlines    100×5% = 5   5×0.8 = <b>4</b>    4÷120 = <b>3.3%</b>    4 − 12 = <b>−£8bn</b>
Software    100×30% = 30 30×0.8 = <b>24</b>  24÷40 = <b>60%</b>     24 − 4 = <b>£20bn</b>`,
        interp: `<p>Airlines combine thin margins with heavy capital (aircraft, slots), so the industry as a whole earns well below its cost of capital. Software has high margins and needs a third of the capital. Even the best airline faces an industry that hands most value to others.</p>`,
        full: ['All four measures for both', 'Uses the word "industry" correctly: average returns, not one firm'], trap: ['Stops at EBIT margins'] },
      { q: 'Calculate the total profit pool and each segment\'s share of revenue and of profit. Where is the deepest pool?', mk: '10 marks',
        thesis: 'Airline chain: £13.8bn pool; airlines and airports each earn 36% of it, but airports do so on 14% of revenue and loyalty earns 14.5% on 3.6%. Software chain: £26bn; application software takes 67% of profit on 50% of revenue.',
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
        interp: `<p>Revenue and profit sit in different places. In the airline chain, the deepest pools per £ of sales are loyalty programmes (40%) and airports (25%): both are protected (airports are local monopolies; loyalty schemes have network and switching benefits). Airlines carry 71% of the revenue but only 36% of the profit. In software, the application layer captures two-thirds of the profit; services and resellers are thin.</p>`,
        full: ['Correct totals (13.8 and 26.0)', 'Contrasts revenue share with profit share', 'Explains why with forces or barriers'], trap: ['Adds margins instead of profits', 'Confuses market size with profit pool'] },
      { q: 'Which industry has the more attractive structure, which force matters most, and where would you play?', mk: '7 marks',
        thesis: 'Software is structurally more attractive. In airlines the decisive force is supplier power (aircraft makers, airports) combined with buyer power; in software, low supplier power and high switching costs protect profits.',
        interp: `<ul><li><b>Airlines:</b> high rivalry, powerful buyers comparing fares, powerful suppliers (two aircraft makers, airport monopolies), high capital, weak switching costs. If forced into the chain, play in airports or loyalty programmes.</li><li><b>Software:</b> moderate rivalry, low supplier power, low entry threat (switching costs, network effects, scale), low marginal cost. Play in application software.</li><li>Good management cannot fully overcome a bad industry: industries set the size of the pool; companies compete for a share of it.</li></ul>`,
        full: ['Names the most important force and justifies it', 'Says where in the chain to play with numbers'], trap: ['Lists all five forces without weighing them'] }
    ],
    theatre: [
      { cap: 'Both industries have £100bn of revenue. Start with EBIT.', lit: [[0, 0, 1], [0, 1, 1], [0, 0, 2], [0, 1, 2]], l: [['Industry returns', 'h'], ['EBIT: airlines £5bn · software £30bn']] },
      { cap: 'Tax at 20%, divide by capital, charge 10%.', lit: [[0, 2, 1], [0, 2, 2], [0, 4, 1]], l: [['NOPAT: 4 · 24'], ['ROIC: 4/120 = 3.3% · 24/40 = 60%'], ['EP: −£8bn · +£20bn', 'v']] },
      { cap: 'Now the airline value chain: profit = revenue × margin for each segment.', lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2], [1, 2, 1], [1, 2, 2], [1, 3, 1], [1, 3, 2]], l: [['Airline profit pool', 'h'], ['1.8 + 5.0 + 5.0 + 2.0 = £13.8bn'], ['Airports 36% of profit on 14% of revenue', 'v']] },
      { cap: 'Same for software.', lit: [[2, 0, 2], [2, 1, 1], [2, 1, 2], [2, 2, 2], [2, 3, 2]], l: [['Software profit pool', 'h'], ['6 + 17.5 + 2 + 0.5 = £26bn'], ['Application software 67% of profit', 'v']] },
      { cap: 'Five Forces explain why: supplier and buyer power squeeze airlines; low supplier power and switching costs protect software.', lit: [[3, 0, 1], [3, 1, 1], [3, 2, 1], [3, 2, 2]], l: [['Verdict: software; play in applications', 'v']] }
    ]
  };

  C.s4 = {
    id: 's4', title: 'ColorCo vs PrimePaint', src: 'Session 4 case · Competitive advantage · ₹ Cr',
    brief: `<p>Two decorative paint companies sell similar products to similar customers in the same industry, yet one has consistently earned superior returns. <b>What explains the gap, and which is more exposed to a new entrant?</b></p>`,
    ex: [
      { t: 'Exhibit 1: Financial performance', head: ['Metric', 'ColorCo', 'PrimePaint'], rows: [['Revenue (₹ Cr)', '35,000', '12,000'], ['EBIT margin', '18%', '13%'], ['Invested capital (₹ Cr)', '12,000', '5,500'], ['Tax rate', '25%', '25%']] },
      { t: 'Exhibit 2: Market position', head: ['Metric', 'ColorCo', 'PrimePaint'], rows: [['Market share', '35%', '12%'], ['Dealers', '75,000', '25,000'], ['Plants', '27', '16'], ['SKUs', '2,000+', '1,200+'], ['Delivery time', '< 24 hours', '48–72 hours']] },
      { t: 'Exhibit 3: Unit economics per litre', head: ['₹ / litre', 'ColorCo', 'PrimePaint'], rows: [['Average selling price', '220', '260'], ['Production cost', '120', '165'], ['Dealer margin', '40', '50'], ['Profit per litre', '60', '45']] }
    ],
    qs: [
      { q: 'Calculate ROIC for both and decompose it into NOPAT margin × capital turns.', mk: '8 marks',
        thesis: 'ColorCo earns 39.4% ROIC vs PrimePaint\'s 21.3%. It wins on both levers: margin 13.5% vs 9.75% and capital turns 2.92× vs 2.18×.',
        work: `               EBIT                 NOPAT (×0.75)   ROIC
ColorCo   35,000 × 18% = 6,300      <b>4,725</b>          4,725 ÷ 12,000 = <b>39.4%</b>
PrimePaint 12,000 × 13% = 1,560     <b>1,170</b>          1,170 ÷ 5,500  = <b>21.3%</b>

ROIC = NOPAT margin × capital turns
ColorCo:    13.5%  × 2.92× = 39.4%
PrimePaint:  9.75% × 2.18× = 21.3%`,
        interp: `<p>There are only two ways to raise ROIC: better margins or more sales from each rupee of capital. ColorCo does both, so its advantage is not a single trick but a system: scale in buying and production (cost), plus a dense dealer and plant network that turns capital over faster (distribution).</p>`,
        full: ['Correct decomposition with both levers', 'Says which lever explains more'], trap: ['Only compares EBIT margins', 'Forgets tax (no WACC given, but NOPAT is still the right numerator)'] },
      { q: 'Is ColorCo winning because it charges more? Use Exhibit 3.', mk: '6 marks',
        thesis: 'No. ColorCo charges ₹40 a litre less but makes ₹15 a litre more, because its production cost is ₹45 lower and its dealer margin ₹10 lower. It wins on cost, not price.',
        work: `Profit per litre = price − production cost − dealer margin
ColorCo:    220 − 120 − 40 = <b>₹60</b>   (27.3% of price)
PrimePaint: 260 − 165 − 50 = <b>₹45</b>   (17.3% of price)`,
        interp: `<p>PrimePaint is differentiated (architects prefer it; customers will pay ₹40 more), yet its cost disadvantage (₹45 a litre) more than eats the premium. ColorCo's scale advantages are procurement, plant utilisation and distribution density, all of which are hard to copy quickly.</p>`,
        full: ['Per-litre arithmetic', 'Names cost leadership vs differentiation'], trap: ['Assumes the higher-priced firm must be more profitable'] },
      { q: 'An international entrant can match PrimePaint\'s products and undercut its price by 15%. Which company is more vulnerable?', mk: '6 marks',
        thesis: 'PrimePaint. A 15% undercut puts the entrant at about ₹221 a litre, which erases PrimePaint\'s price premium, its only advantage. ColorCo\'s cost and distribution moat is much harder to copy.',
        work: `Entrant price = 260 × (1 − 15%) = ₹221 ≈ ColorCo's ₹220
PrimePaint at ₹221: 221 − 165 − 50 = ₹6 per litre (if it matched)`,
        interp: `<p>Differentiation that a well-funded entrant can replicate is a weak moat. Scale-based cost advantages, a 75,000-dealer network with sub-24-hour delivery, and the tinting-machine installed base are barriers that take years and heavy capital to match (compare Birla Opus in Seminar 2, which spent about ₹9,700 Cr and still loses money).</p>`,
        full: ['Calculates the entrant price', 'Distinguishes copyable from hard-to-copy advantages'], trap: ['Says "the bigger firm is always safer" without the mechanism'] }
    ],
    theatre: [
      { cap: 'Start with operating profit: revenue × EBIT margin.', lit: [[0, 0, 1], [0, 1, 1], [0, 0, 2], [0, 1, 2]], l: [['EBIT: 6,300 · 1,560'], ['NOPAT (×0.75): 4,725 · 1,170']] },
      { cap: 'Divide by invested capital.', lit: [[0, 2, 1], [0, 2, 2]], l: [['ROIC: 39.4% · 21.3%', 'v']] },
      { cap: 'Split ROIC into its two levers.', lit: [[0, 0, 1], [0, 2, 1], [0, 0, 2], [0, 2, 2]], l: [['Margin 13.5% vs 9.75%'], ['Turns 2.92× vs 2.18× → ColorCo wins on both']] },
      { cap: 'Per litre: who really makes more?', lit: [[2, 0, 1], [2, 1, 1], [2, 2, 1], [2, 0, 2], [2, 1, 2], [2, 2, 2]], l: [['₹60 vs ₹45 per litre: cost advantage beats the price premium', 'v']] },
      { cap: 'The entrant undercuts PrimePaint by 15%: ₹221, roughly ColorCo\'s price. PrimePaint\'s premium is gone.', lit: [[2, 0, 2], [1, 4, 1]], l: [['PrimePaint is more vulnerable', 'x']] }
    ]
  };

  C.s5 = {
    id: 's5', title: 'LearnFast: growth at any cost?', src: 'Session 5 case · Unit economics · ₹',
    brief: `<p>LearnFast, an Indian online education platform, grew fast by buying subscribers through digital marketing. The CEO wants to accelerate; the board asks: <b>should LearnFast prioritise customer acquisition, retention, or pricing?</b></p>`,
    ex: [
      { t: 'Exhibit 1: Current customer economics', head: ['Metric', 'Value'], rows: [['Monthly subscription fee', '₹1,500'], ['Variable cost per customer (monthly)', '₹300'], ['Average customer lifetime', '24 months'], ['Annual sales & marketing spend', '₹60 Cr'], ['New customers acquired', '50,000']] },
      { t: 'Exhibit 2: Growth proposal', head: ['Metric', 'Current', 'Proposed'], rows: [['Sales & marketing spend', '₹60 Cr', '₹120 Cr'], ['New customers acquired', '50,000', '80,000']] },
      { t: 'Exhibit 3: New segments', head: ['Metric', 'A: Students', 'B: Professionals'], rows: [['Monthly fee', '₹800', '₹2,500'], ['Variable cost', '₹200', '₹500'], ['CAC', '₹5,000', '₹25,000'], ['Average lifetime', '18 months', '36 months']] },
      { t: 'Exhibit 4 & 5: Pricing and retention options', head: ['Option', 'Fee', 'Var. cost', 'Lifetime'], rows: [['Current price', '₹1,500', '₹300', '24 months'], ['Price increase', '₹1,800', '₹300', '20 months'], ['Retention (₹20 Cr/yr platform spend)', '₹1,500', '₹300', '36 months']] }
    ],
    qs: [
      { q: 'Calculate contribution per customer, CAC, LTV, LTV/CAC and payback. Is LearnFast creating value with each new customer?', mk: '8 marks',
        thesis: 'Yes, modestly: each customer costs ₹12,000 to win and returns ₹28,800 of contribution (LTV/CAC 2.4×), paying back in 10 months of a 24-month life.',
        work: `Contribution / month = 1,500 − 300 = <b>₹1,200</b>  (80% margin)
CAC = ₹60 Cr ÷ 50,000 = 60,00,00,000 ÷ 50,000 = <b>₹12,000</b>
LTV = 1,200 × 24 = <b>₹28,800</b>
LTV ÷ CAC = 28,800 ÷ 12,000 = <b>2.4×</b>
Payback = 12,000 ÷ 1,200 = <b>10 months</b>`,
        interp: `<p>Each customer repays its acquisition cost and then contributes ₹16,800 more. But 2.4× is below the ~3× benchmark that leaves room for fixed costs (content, platform, salaries) and for the time value of money. Growth is creating value, but not with a wide margin of safety.</p>`,
        full: ['All five metrics with ₹ units', 'Converts ₹ Cr correctly (1 Cr = 10 million)', 'Compares with a benchmark (>1, ~3×)'], trap: ['Uses revenue (₹1,500) instead of contribution in LTV', 'Gets CAC wrong by a factor of 10 on crore conversion'] },
      { q: 'Recalculate CAC, LTV/CAC and payback under the growth proposal. Should LearnFast approve it?', mk: '7 marks', neg: true,
        thesis: 'No. Average CAC rises to ₹15,000 (LTV/CAC 1.92×), but the extra ₹60 Cr buys only 30,000 extra customers at ₹20,000 each (LTV/CAC 1.44×): the marginal customer barely pays back.',
        work: `Average CAC = ₹120 Cr ÷ 80,000 = <b>₹15,000</b> → LTV/CAC = 28,800 ÷ 15,000 = <b>1.92×</b>; payback 12.5 months
Marginal CAC = (120 − 60) Cr ÷ (80,000 − 50,000) = 60 Cr ÷ 30,000 = <b>₹20,000</b>
Marginal LTV/CAC = 28,800 ÷ 20,000 = <b>1.44×</b>;  payback 16.7 months
Value per marginal customer = 28,800 − 20,000 = ₹8,800 (before fixed costs and discounting)`,
        interp: `<p>Doubling spend hits diminishing returns: the cheapest customers are already won. Acquisition stops creating value when marginal CAC reaches LTV (₹28,800); on a 3× standard it already stopped at ₹9,600. Judge the extra spend on the extra customers, not the average.</p>`,
        full: ['Computes marginal CAC, not just average', 'States the point at which acquisition stops creating value'], trap: ['Only reports average CAC ₹15,000 and approves because LTV/CAC > 1'] },
      { q: 'Compare the two new segments. Which would you prioritise, and which carries more risk?', mk: '6 marks',
        thesis: 'Prioritise working professionals: LTV/CAC 2.88× vs 2.16×, and ₹47,000 of value per customer vs ₹5,800. But they take 12.5 months to pay back and depend on 36-month retention.',
        work: `                 Contribution   LTV                 LTV/CAC   Payback
A Students       800 − 200 = 600   600 × 18 = 10,800    <b>2.16×</b>    5,000 ÷ 600 = 8.3 mo
B Professionals  2,500 − 500 = 2,000 2,000 × 36 = 72,000 <b>2.88×</b>   25,000 ÷ 2,000 = 12.5 mo`,
        interp: `<p>Professionals create more value per customer and per rupee of CAC. Students are lower risk (smaller CAC at stake, faster payback) but thinner. The risk in B is concentrated in the lifetime assumption: if professionals churn after 24 months, LTV falls to ₹48,000 and LTV/CAC to 1.92×.</p>`,
        full: ['Table across both segments', 'Names the specific assumption that carries the risk'], trap: ['Picks students for "faster payback" without comparing value'] },
      { q: 'The board compares three strategies: double marketing, retention (₹20 Cr a year, lifetime 24 → 36 months), or the price increase (₹1,800, lifetime 20 months). Which creates the most value?', mk: '9 marks',
        thesis: 'Retention. It lifts LTV from ₹28,800 to ₹43,200 (LTV/CAC 3.6×) at the same CAC: about ₹72 Cr of extra contribution per annual cohort of 50,000 for ₹20 Cr a year. Pricing adds ₹6 Cr per cohort; doubling marketing makes the marginal customer barely worthwhile.',
        work: `Price rise:  contribution 1,800 − 300 = 1,500; LTV = 1,500 × 20 = <b>₹30,000</b> (vs 28,800)
             LTV/CAC = 2.5×; payback 12,000 ÷ 1,500 = 8 months
             Gain per cohort = (30,000 − 28,800) × 50,000 = <b>₹6 Cr</b>
Retention:   LTV = 1,200 × 36 = <b>₹43,200</b>; LTV/CAC = <b>3.6×</b>; payback still 10 months
             Gain per cohort = (43,200 − 28,800) × 50,000 = <b>₹72 Cr</b> vs ₹20 Cr/yr cost
Growth:      marginal LTV/CAC 1.44× (above)`,
        interp: `<p>Retention works on every customer, including those already acquired, and costs far less per rupee of LTV gained. The price rise is still worthwhile (it shortens payback to 8 months and raises LTV despite 4 months less lifetime), which is a sign of pricing power, but it is a smaller lever. Recommendation: fund retention now, test the price rise on new customers, and cap acquisition spend where marginal LTV/CAC falls below about 3×. If you could track one metric: LTV/CAC on the marginal customer.</p>`,
        full: ['Puts all three options on the same basis (LTV, LTV/CAC, value per cohort)', 'Sets the retention cost against its gain', 'Gives a sequenced recommendation and one metric'], trap: ['Treats the ₹20 Cr as a one-off', 'Ignores that the price rise shortens lifetime'] }
    ],
    theatre: [
      { cap: 'First, what each customer adds a month: fee minus variable cost.', lit: [[0, 0, 1], [0, 1, 1]], l: [['Contribution = 1,500 − 300 = ₹1,200 a month']] },
      { cap: 'What it costs to win one: spend divided by new customers. Watch the crore conversion.', lit: [[0, 3, 1], [0, 4, 1]], l: [['CAC = ₹60 Cr ÷ 50,000 = ₹12,000']] },
      { cap: 'Lifetime value is contribution times months retained.', lit: [[0, 2, 1]], l: [['LTV = 1,200 × 24 = ₹28,800'], ['LTV/CAC = 2.4× · payback 10 months', 'v']] },
      { cap: 'The growth plan: judge the extra spend on the extra customers.', lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2]], l: [['Growth plan', 'h'], ['Average CAC = 120 Cr ÷ 80,000 = ₹15,000'], ['Marginal CAC = 60 Cr ÷ 30,000 = ₹20,000'], ['Marginal LTV/CAC = 1.44×', 'x']] },
      { cap: 'Retention: same CAC, 12 more months.', lit: [[3, 2, 3]], l: [['Retention', 'h'], ['LTV = 1,200 × 36 = ₹43,200 → 3.6×', 'v'], ['+₹72 Cr per cohort for ₹20 Cr a year']] },
      { cap: 'Price: more per month, fewer months.', lit: [[3, 1, 1], [3, 1, 3]], l: [['Price rise', 'h'], ['LTV = 1,500 × 20 = ₹30,000 → 2.5×; +₹6 Cr per cohort']] },
      { cap: 'Verdict: retention first, test pricing, cap acquisition where marginal LTV/CAC falls below about 3×.', l: [['Retention > pricing > acquisition', 'v']] }
    ]
  };

  C.s6 = {
    id: 's6', title: 'BrewLeaf: Vietnam market entry', src: 'Session 6 case · Pricing for value · USD',
    brief: `<p>BrewLeaf, an Indian premium cold-brew tea maker, is weighing entry into Vietnam's ready-to-drink tea market in 2026. Targets: break even within 3 years and reach 3% value share by end of Year 3. <b>Should it enter, and at what price?</b></p>`,
    ex: [
      { t: 'Market and company assumptions', head: ['Item', 'Value'], rows: [['Market size (2024)', 'USD 450m'], ['Forecast CAGR 2024–28', '~4%'], ['Median retail price (350 ml)', 'USD 0.60 (0.75 in 2020)'], ['Entry cost', 'USD 8m'], ['Annual fixed opex', 'USD 2m'], ['Gross margin target', '35%–45%']] },
      { t: 'Price–volume study (2020–23, elasticity −1.6)', head: ['Price USD', 'Volume index', 'Revenue index'], rows: [['0.45', '126', '56.7'], ['0.50', '118', '59.0'], ['0.55', '108', '59.4'], ['0.60', '100', '60.0'], ['0.65', '90', '58.5'], ['0.70', '80', '56.0'], ['0.75', '68', '51.0']] }
    ],
    qs: [
      { q: 'How big is the Year-3 share target in dollars, and what must BrewLeaf earn to break even within 3 years?', mk: '8 marks',
        thesis: 'A 3% share in 2028 is about USD 15.8m of sales. Break-even needs USD 14m of cumulative gross profit (USD 8m entry + 3 × USD 2m opex): about USD 31–40m of cumulative sales at a 35–45% margin.',
        work: `Market 2026 = 450 × 1.04² = USD 486.7m;  2027 = 506.2m;  2028 = 450 × 1.04⁴ = <b>USD 526.4m</b>
3% of 2028 = <b>USD 15.8m</b>
Costs to recover over 3 years = 8 + 2 × 3 = <b>USD 14m</b>
Cumulative sales needed = 14 ÷ GM:  at 45% → USD 31.1m;  at 40% → 35.0m;  at 35% → 40.0m
Illustrative ramp 1% → 2% → 3% share: 4.9 + 10.1 + 15.8 = <b>USD 30.8m</b>
Gross profit on that ramp: 35% → 10.8;  40% → 12.3;  45% → 13.9  (all &lt; 14)`,
        interp: `<p>Even hitting the share target on a reasonable ramp, BrewLeaf falls just short of break-even at the top of its margin range, and well short at 35%. The two targets pull against each other in a price-sensitive market: margin needs a premium price, share needs a low one. (The ramp is an assumption; state it.)</p>`,
        full: ['Projects the market to 2028 before applying 3%', 'Converts the break-even rule into required cumulative gross profit', 'States the ramp assumption'], trap: ['Applies 3% to the 2024 market', 'Compares revenue (not gross profit) with costs'] },
      { q: 'Using the price–volume table, at what price is revenue maximised? What changes when you consider profit?', mk: '9 marks',
        thesis: 'Revenue peaks at USD 0.60 (index 60.0). With an illustrative unit cost of USD 0.36 (40% margin at 0.60), gross profit peaks near USD 0.70 (index 27.2), because each bottle lost at a higher price carried only a thin margin.',
        work: `Revenue index = price × volume:  0.55 → 59.4;  <b>0.60 → 60.0</b>;  0.65 → 58.5;  0.70 → 56.0
Assume unit cost USD 0.36 (not in the case; 40% GM at 0.60)
Gross profit index = (price − 0.36) × volume
  0.60 → 0.24 × 100 = 24.0
  0.65 → 0.29 × 90  = 26.1
  <b>0.70 → 0.34 × 80  = 27.2</b>  (GM 48.6%)
  0.75 → 0.39 × 68  = 26.5
Elasticity check: 0.60 → 0.70 is +16.7% price, −20% volume (≈ −1.2 on this stretch)`,
        interp: `<p>Revenue-maximising and profit-maximising prices differ whenever variable costs exist. But a premium price conflicts with the share target and with the trend: prices have fallen from USD 0.75 to 0.60, low-to-middle income buyers have elasticity −1.9, and the study says premium above USD 0.75 stays niche. Pricing power is weak in this market.</p>`,
        full: ['Computes the revenue index', 'States the unit-cost assumption explicitly', 'Explains why profit-max price > revenue-max price'], trap: ['Picks the highest-volume price', 'Invents a cost without saying so'] },
      { q: 'Should BrewLeaf enter? Recommend a price point and entry approach.', mk: '8 marks',
        thesis: 'Enter only in a limited, premium-niche way (around USD 0.65–0.70 for urban upper-income buyers, where elasticity is −0.8), or not at all on the current targets: the case cannot deliver both 3% share and 3-year break-even.',
        interp: `<ul><li>The mass market rewards low prices, and BrewLeaf has no scale or local distribution advantage there.</li><li>The upper-income segment is far less price-sensitive (−0.8) and aligns with the low-sugar trend: a better place for a premium brand.</li><li>Reduce entry cost and risk: a distributor or co-packer partnership, or a city-level pilot, instead of USD 8m up front. Then the break-even target becomes reachable.</li><li>Revisit the targets: either relax "3% share by value" or relax "break-even in 3 years". Say which one you would give up and why.</li></ul>`,
        full: ['Recognises the conflict between the two targets', 'Uses the elasticity split by income segment', 'Offers a lower-capital entry structure'], trap: ['"Enter at USD 0.60 because revenue is highest" with no profit or break-even check'] }
    ]
  };

  C.s7 = {
    id: 's7', title: 'FreshBite: finding the next £100 million', src: 'Session 7 case · Organic growth · £m (case file titled "Session 8")',
    brief: `<p>FreshBite, a premium healthy-snacks company (revenue £400m, EBIT margin 15%, ROIC 18%, WACC 10%, growth 4%), must restore double-digit growth while keeping strong returns. Only <b>one</b> of four organic initiatives can be prioritised.</p>`,
    ex: [
      { t: 'Option A: Protein bars (product development)', head: ['Metric', 'Value'], rows: [['Revenue potential', '£80m'], ['Gross margin', '40%'], ['Marketing launch spend', '£15m'], ['Incremental SG&A', '£5m'], ['Capital required', '£30m'], ['Cannibalisation', '25% of revenue']] },
      { t: 'Option B: Schools & universities (market development)', head: ['Metric', 'Value'], rows: [['Addressable market', '£300m'], ['Revenue potential', '£60m'], ['Gross margin', '35%'], ['Dedicated sales team', '£6m'], ['Capital required', '£15m']] },
      { t: 'Option C: Direct-to-consumer, 10% → 40% of revenue', head: ['Per £100 sale', 'Supermarket', 'DTC'], rows: [['Selling price', '£100', '£100'], ['Retail margin given up', '£35', '–'], ['Distribution + digital marketing', '–', '£10 + £15'], ['FreshBite gross profit', '£25', '£45'], ['Platform investment / revenue impact / EBIT margin', '–', '£8m / £40m / 30%']] },
      { t: 'Option D: Accelerate the core (market penetration)', head: ['Metric', 'Value'], rows: [['Revenue growth', '£50m'], ['Incremental EBIT margin', '20%'], ['Capital required', '£5m']] }
    ],
    qs: [
      { q: 'For each option calculate net revenue, EBIT, NOPAT, ROIC and economic profit (tax 20%, WACC 10%).', mk: '16 marks',
        thesis: 'On economic profit B leads (£10.5m), then C (£8.8m), D (£7.5m); A barely covers its cost of capital in year 1 (£0.2m). On ROIC the order is D 160%, C 120%, B 80%, A 10.7%.',
        work: `A Protein bars: net revenue = 80 × (1 − 25%) = <b>£60m</b>; GP = 60 × 40% = 24
   EBIT (year 1) = 24 − 15 launch − 5 SG&A = <b>£4m</b>; NOPAT 3.2; ROIC 3.2 ÷ 30 = <b>10.7%</b>; EP 3.2 − 3.0 = <b>£0.2m</b>
   If launch spend is one-off and capitalised: EBIT 19, NOPAT 15.2 on £45m → ROIC 33.8%
B Schools: GP = 60 × 35% = 21; EBIT = 21 − 6 = <b>£15m</b>; NOPAT <b>12</b>; ROIC 12 ÷ 15 = <b>80%</b>; EP 12 − 1.5 = <b>£10.5m</b>
C DTC: EBIT = 40 × 30% = <b>£12m</b>; NOPAT <b>9.6</b>; ROIC 9.6 ÷ 8 = <b>120%</b>; EP 9.6 − 0.8 = <b>£8.8m</b>
   (Per £100 shifted, gross profit rises £25 → £45)
D Core: EBIT = 50 × 20% = <b>£10m</b>; NOPAT <b>8</b>; ROIC 8 ÷ 5 = <b>160%</b>; EP 8 − 0.5 = <b>£7.5m</b>`,
        interp: `<p>The highest ROIC (D) is not the most value: it is small and, as the board notes, has a limited runway with competitor and retailer pushback. B creates the most absolute economic profit with sticky contracts once won, though at lower prices and with longer sales cycles. A shows why cannibalisation and launch costs must be netted out: £80m of headline revenue becomes £60m, and year-1 returns only just clear WACC.</p>`,
        full: ['Nets cannibalisation from revenue', 'Separates one-off from recurring costs, or states the assumption', 'Ranks on EP as well as ROIC and explains the difference'], trap: ['Uses £80m gross revenue for A', 'Ranks only on ROIC and picks D without discussing scale or runway'] },
      { q: 'Which initiative should FreshBite prioritise and which should it reject? Use the board\'s four equally weighted criteria.', mk: '9 marks',
        thesis: 'Prioritise B (schools and universities): it scores well on growth (£60m), profitability (£15m EBIT, the highest) and returns (80%), and builds a new channel for existing products. Reject A on returns.',
        work: `Criterion (25% each)   A         B          C          D
Revenue growth         £60m net  £60m       £40m       £50m
Profitability (EBIT)   £4m       <b>£15m</b>      £12m       £10m
Return on capital      10.7%     80%        120%       <b>160%</b>
Strategic fit          Medium    High       Medium     High
                       (crowded) (sticky)   (channel   (limited
                                            conflict)   runway)
Economic profit        £0.2m     <b>£10.5m</b>     £8.8m      £7.5m`,
        interp: `<ul><li><b>C</b> is attractive on margin but risks a fight with supermarkets that carry 90% of revenue: a risk to the whole £400m base.</li><li><b>D</b> is worth doing anyway as a low-capital, operational programme, but it cannot restore double-digit growth by itself.</li><li>"Profitable growth" means revenue growth on which the incremental ROIC exceeds WACC, measured by economic profit, not by revenue.</li></ul>`,
        full: ['Scores all four options on all four criteria', 'Defines profitable growth', 'Names the risk to the existing channel for C'], trap: ['Picks the biggest revenue number', 'Ignores the board\'s weighting'] }
    ],
    theatre: [
      { cap: 'Option A: start with net revenue. A quarter of the £80m is taken from FreshBite\'s own products.', lit: [[0, 0, 1], [0, 5, 1]], l: [['A Protein bars', 'h'], ['Net revenue = 80 × 75% = £60m']] },
      { cap: 'Gross profit, then the launch and SG&A costs.', lit: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], l: [['GP = 60 × 40% = 24 → EBIT = 24 − 15 − 5 = £4m'], ['NOPAT 3.2 ÷ £30m = 10.7%; EP £0.2m', 'x']] },
      { cap: 'Option B: schools and universities.', lit: [[1, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1]], l: [['B Schools', 'h'], ['EBIT = 60 × 35% − 6 = £15m; NOPAT 12'], ['ROIC 80%; EP 12 − 1.5 = £10.5m', 'v']] },
      { cap: 'Option C: shifting sales from supermarkets to DTC lifts gross profit from £25 to £45 per £100.', lit: [[2, 3, 1], [2, 3, 2], [2, 4, 2]], l: [['C DTC', 'h'], ['EBIT = 40 × 30% = £12m; NOPAT 9.6 ÷ £8m = 120%; EP £8.8m']] },
      { cap: 'Option D: accelerate the core.', lit: [[3, 0, 1], [3, 1, 1], [3, 2, 1]], l: [['D Core', 'h'], ['EBIT = 50 × 20% = £10m; NOPAT 8 ÷ £5m = 160%; EP £7.5m']] },
      { cap: 'The highest ROIC is D, but the most value is B. Verdict: prioritise B; run D as an operational programme; reject A.', l: [['Prioritise B (EP £10.5m)', 'v']] }
    ]
  };
})();
