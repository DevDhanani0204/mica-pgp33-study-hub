/* Class cases, Sessions 8–16. Every number from model.py */
(function () {
  const C = HB.cases;

  C.s8 = {
    id: 's8', title: 'NexaTech: restoring margin without breaking the brand', src: 'Session 8 case · Cost transformation · £m',
    brief: `<p>NexaTech, a UK maker of smart-home hubs, Wi-Fi extenders and premium chargers (£420m revenue, ~3,160 staff), saw EBITDA fall from 18% to 0% in three years. The board wants <b>10–12% EBITDA within 24 months</b>, without harming the brand or customer experience. R&amp;D (£21m) is protected, CSAT must stay ≥ 90%, and digital marketing must be funded from savings.</p>`,
    ex: [
      { t: 'Cost base (£m)', head: ['Category', 'Total', '% rev', 'Headcount £m', 'Non-HC £m', 'Notes'], rows: [['Direct materials', '168', '40%', '–', '168', 'Each plant buys its own'], ['Direct labour', '63', '15%', '63', '–', '2,100 shop-floor'], ['Manufacturing overheads', '42', '10%', '9', '33', 'UK plant 65% utilised, highest cost'], ['Logistics & warehousing', '34', '8%', '5', '29', 'Freight up, poor routing'], ['Sales & marketing', '46', '11%', '18', '28', 'Trade shows vs digital'], ['After-sales & warranty', '29', '7%', '20', '9', 'Claims 2.5% → 4%'], ['R&D', '21', '5%', '17', '4', 'Protected'], ['G&A / HQ', '17', '4%', '12', '5', 'ERP outdated'], ['Total', '420', '100%', '144', '276', '≈3,160 FTE']] }
    ],
    qs: [
      { q: 'The board\'s first brief is "just cut headcount". How many people would that take, and what is wrong with it?', mk: '6 marks', neg: true,
        thesis: 'Reaching a 10% margin (£42m) through headcount alone means cutting 29% of the £144m people cost, roughly 920 of 3,160 staff. It would hit the plants, warranty desk and sales force that protect the brand.',
        work: `Target EBITDA at 10% = 420 × 10% = <b>£42m</b> (at 12%: £50.4m)
Average cost per FTE = £144m ÷ 3,160 = <b>£45.6k</b>
FTE to cut for £42m = 42 ÷ 0.0456 = <b>≈ 920 people</b> = 29% of the people cost`,
        interp: `<p>Headcount is only a third of costs (£144m of £420m); materials alone are £168m. Blanket cuts treat the symptom: the real drivers are fragmented buying, an under-used high-cost plant, rising warranty failures, freight inefficiency and misallocated marketing. Cuts in after-sales would worsen CSAT; cuts in R&amp;D are ruled out. Good costs fund differentiation; bad costs add nothing customers value.</p>`,
        full: ['Quantifies the headcount route', 'Shows people cost is a minority of the base', 'Links to brand and CSAT constraints'], trap: ['Accepts the brief', 'Rejects it without numbers'] },
      { q: 'Propose 3–4 priority initiatives with rough savings, split into quick wins (0–12 months) and structural changes (12–24 months), with risks and mitigations.', mk: '14 marks',
        thesis: 'A balanced programme reaches roughly £38–55m of EBITDA (9–13%): procurement consolidation and logistics re-routing as quick wins; warranty quality, UK plant consolidation and an ERP upgrade as structural changes; marketing shifted from trade shows to digital and partly reinvested.',
        work: `Initiative (savings are estimates; state your %)          Base £m   Range       Timing
1 Consolidate procurement across 3 plants (3–5%)          168       £5.0–8.4m   Quick win
2 Re-route freight, renegotiate 3PL (10–15%)                29       £2.9–4.4m   Quick win
3 Trade shows → digital; cut 25–35%, reinvest part           28       £4–6m net   Quick win
4 Fix quality: claims 4% → 2.5% (−37.5% of warranty cost)    29       £5–8m       Structural
5 Consolidate UK plant into Poland/Vietnam (labour+OH)    63+42      £10–15m     Structural
6 Replace ERP; remove manual reconciliation (25% of G&A HC) 12      £2–3m       Structural
Indicative total ≈ £29–45m + price/mix recovery → 10–12% target is reachable`,
        interp: `<ul><li><b>Risks and mitigations:</b> supplier concentration (dual-source critical chips); UK plant exit (redundancy costs, union relations, "designed in Britain" brand story; phase it and redeploy); ERP disruption (pilot one plant first); losing trade-show relationships (keep the two highest-ROI shows).</li><li><b>What not to cut:</b> R&amp;D, after-sales staffing until quality improves, and design.</li><li><b>Metrics to track:</b> EBITDA margin (monthly), materials cost per unit, warranty claim rate, freight cost per unit, UK plant utilisation, CSAT, digital marketing cost per lead, net savings realised vs plan.</li><li>Executive sponsorship and benefits tracking matter as much as the ideas: name an owner per initiative.</li></ul>`,
        full: ['Each initiative tied to a cost line and a driver from the case', 'Savings stated as % of a base, not plucked', 'Quick wins vs structural', 'Protects R&D and CSAT', 'KPIs and owners'], trap: ['Generic cost-cutting list', 'No numbers', 'Cuts warranty staff while claims are rising'] }
    ]
  };

  C.s9 = {
    id: 's9', title: 'PE deal returns: where does the money come from?', src: 'Session 9 · Deals, transactions and deal structuring · £m',
    brief: `<p>A private equity fund buys a company, improves it and sells after five years. The class worksheet gives one completed example; the session then asks you to strip out leverage and re-rating to see how much of the return came from a better business.</p>`,
    ex: [
      { t: 'Worksheet sample', head: ['Item', 'Value'], rows: [['Purchase price (EV)', '£160m'], ['EBITDA at entry', '£20m'], ['Debt at entry', '£100m'], ['Equity at entry', '£60m'], ['Exit year', 'Year 5'], ['EBITDA at exit', '£30m'], ['Exit multiple', '10×'], ['Debt at exit', '£60m']] },
      { t: 'Exit routes and timing', head: ['Route / year', 'Multiple', 'Note'], rows: [['Strategic sale', '8–12×', 'Fast, often highest price'], ['Secondary to PE', '7–10×', 'Less integration risk'], ['IPO', '9–14×', 'Costly, market risk'], ['Year 3 / 5 / 7 market', '8× / 10× / 9×', 'Timing matters']] }
    ],
    qs: [
      { q: 'Calculate the entry multiple, exit EV, equity proceeds, equity multiple and IRR.', mk: '8 marks',
        thesis: 'Equity grows from £60m to £240m: a 4.0× multiple and about 32% IRR over five years.',
        work: `Entry multiple = 160 ÷ 20 = <b>8.0×</b>
Exit EV = 30 × 10 = <b>£300m</b>
Equity proceeds = EV − debt = 300 − 60 = <b>£240m</b>
MOIC = 240 ÷ 60 = <b>4.0×</b>
IRR = 4.0^(1/5) − 1 = <b>31.95% ≈ 32%</b>`,
        full: ['Equity = EV − debt at both ends', 'IRR from MOIC with the right exponent'], trap: ['Divides exit EV by entry EV (ignores debt)', 'IRR = (MOIC − 1) ÷ 5 = 60% (simple average)'] },
      { q: 'Split the £180m equity gain into EBITDA growth, multiple expansion and deleveraging.', mk: '8 marks',
        thesis: 'Of the £180m gain, £80m (44%) came from EBITDA growth, £60m (33%) from multiple expansion and £40m (22%) from paying down debt. Only the £80m reflects a better business.',
        work: `EBITDA growth   = (30 − 20) × entry multiple 8  = <b>£80m</b>
Multiple change = (10 − 8) × exit EBITDA 30     = <b>£60m</b>
Deleveraging    = debt 100 − 60                   = <b>£40m</b>
Check: 60 + 80 + 60 + 40 = £240m ✓`,
        interp: `<p>Re-rating depends on market conditions and buyer appetite (Year 5 at 10× vs Year 7 at 9×), and deleveraging is financial engineering paid for by the company's own cash. Investors, and the McKinsey reading for Session 1, now expect value from operations: measurable EBITDA uplift and cash conversion.</p>`,
        full: ['Bridge adds back to equity out', 'Labels which part management controls'], trap: ['Splits the gain in proportion to EV'] },
      { q: 'Run the three scenarios: (1) all equity, only EBITDA growth; (2) all equity, multiple +5×, no EBITDA growth; (3) 80% debt, debt halved, nothing else changes. What do they teach?', mk: '9 marks',
        thesis: 'Leverage alone triples equity (3.0×, 24.6% IRR) without improving anything; EBITDA growth alone gives 1.5× (8.5%); a 5-turn re-rating gives 1.6× (10.2%). Leverage magnifies returns, and losses.',
        work: `(1) Equity 160; exit EV 30 × 8 = 240; MOIC <b>1.50×</b>; IRR 1.5^0.2 − 1 = <b>8.4%</b>
(2) Equity 160; exit EV 20 × 13 = 260; MOIC <b>1.63×</b>; IRR <b>10.2%</b>
(3) Debt 128, equity 32; exit EV 20 × 8 = 160; debt 64; equity 96
    MOIC 96 ÷ 32 = <b>3.0×</b>; IRR <b>24.6%</b>`,
        interp: `<p>Scenario 3 shows why PE uses debt, and why the class warns against relying on it: interest costs reduce resilience, covenant breaches can wipe out equity even when the business is sound, and if EBITDA falls the same leverage multiplies the loss. Sustainable value comes from the operating levers: pricing, cross-selling, SG&amp;A, supply chain, add-ons, management upgrade.</p>`,
        full: ['All three computed', 'Connects scenario 3 to risk, not just reward'], trap: ['Concludes "use more debt"'] }
    ],
    theatre: [
      { cap: 'Entry: £160m for £20m of EBITDA, funded £100m debt and £60m equity.', lit: [[0, 0, 1], [0, 1, 1], [0, 2, 1], [0, 3, 1]], l: [['Entry multiple = 160 ÷ 20 = 8×']] },
      { cap: 'Exit: £30m EBITDA at 10× gives £300m. Subtract the £60m of debt still owed.', lit: [[0, 5, 1], [0, 6, 1], [0, 7, 1]], l: [['Exit EV = 300; equity = 240'], ['MOIC 4.0×; IRR ≈ 32%', 'v']] },
      { cap: 'Where did £180m come from? First, the better business, valued at the entry multiple.', lit: [[0, 1, 1], [0, 5, 1]], l: [['Bridge', 'h'], ['EBITDA growth: (30 − 20) × 8 = £80m']] },
      { cap: 'Then the higher multiple on exit EBITDA.', lit: [[0, 6, 1], [1, 3, 1]], l: [['Multiple: (10 − 8) × 30 = £60m']] },
      { cap: 'Then the debt the company paid down from its own cash.', lit: [[0, 2, 1], [0, 7, 1]], l: [['Deleveraging: 100 − 60 = £40m'], ['Only £80m of £180m is a better business', 'x']] }
    ]
  };

  C.s10 = {
    id: 's10', title: 'AlphaCare: entering UK childcare', src: 'Session 10 case · Build vs buy vs partner · £m',
    brief: `<p>AlphaCare runs 85 premium nurseries in Australia. The board has approved up to £50m for the UK and asks: is the market attractive enough, which entry route creates the most value (build, acquire a 25-site chain, or franchise), what could undermine it, and should it spend the full £50m?</p>`,
    ex: [
      { t: 'Exhibit 2: Economics of one UK nursery', head: ['Item', 'Value'], rows: [['Licensed capacity', '90 children'], ['Target occupancy', '85%'], ['Revenue per child', '£14,000 a year'], ['Annual revenue', '£1.08m'], ['Labour cost', '62% of revenue'], ['Total operating costs', '91% of revenue'], ['EBITDA margin', '9%'], ['Development cost / time to open / to fill', '£2.5m / 12 months / 3 years']] },
      { t: 'Occupancy sensitivity', head: ['Occupancy', 'EBITDA margin'], rows: [['70%', '2%'], ['75%', '5%'], ['80%', '7%'], ['85%', '9%'], ['90%', '12%'], ['95%', '15%']] },
      { t: 'Exhibit 3: Options at Year 5', head: ['Metric', 'Build', 'Acquire', 'Franchise'], rows: [['Initial investment', '£50m', '£50m', '£10m'], ['Sites', '20', '25', '50'], ['Revenue', '£24m', '£33m', '£7m'], ['EBITDA (margin)', '£3.0m (12.5%)', '£4.6m (14%)', '£2.1m (30%)'], ['NPV', '£8m', '£12m', '£6m'], ['IRR', '12%', '18%', '22%'], ['Payback', '8 yrs', '6 yrs', '4 yrs'], ['Control / integration risk', 'High / Low', 'Medium / High', 'Low / Low'], ['EBITDA hit if labour +5 pts (30% chance)', '−25%', '−20%', '−10%']] }
    ],
    qs: [
      { q: 'Is the UK market attractive enough to justify entry?', mk: '7 marks',
        thesis: 'Yes on demand, but only selectively on returns: the market is growing (£5.8bn → £7.2bn, about 4.4% a year) and fragmented, but a typical nursery earns just 9% EBITDA and is highly sensitive to occupancy and wages.',
        work: `Market CAGR 2021–26 = (7.2 ÷ 5.8)^(1/5) − 1 = <b>4.4%</b>
Nursery: 90 × 85% ≈ 77 children × £14,000 = £1.08m revenue; 9% EBITDA ≈ <b>£0.10m</b>
Occupancy 85% → 75%: margin 9% → 5% (−44%)`,
        interp: `<p>Fragmentation (65% single-site independents) is an opportunity for a disciplined operator with scale in hiring, training and procurement. But demand attractiveness does not guarantee returns: labour is 62% of revenue, there are staff shortages, and government-funded places squeeze fees. Prioritise high-growth regions (London &amp; South East, East of England).</p>`,
        full: ['Separates market attractiveness from return attractiveness', 'Uses the occupancy sensitivity'], trap: ['"Big growing market, so enter"'] },
      { q: 'Which entry strategy creates the most shareholder value? Which metric should decide: NPV, IRR or payback?', mk: '10 marks',
        thesis: 'Acquire. It has the highest NPV (£12m), and NPV should decide between mutually exclusive uses of the same £50m. Franchise has the highest IRR (22%) and fastest payback but creates only £6m on a small base, with the least control over quality.',
        work: `                Build     Acquire    Franchise
NPV             £8m       <b>£12m</b>       £6m
NPV per £ invested 0.16   0.24       <b>0.60</b>
Y5 EBITDA ÷ investment 6.0%  9.2%     21.0%
Expected Y5 EBITDA with labour risk
  = EBITDA × (1 + 30% × hit)
                3.0 × 0.925 = 2.78   4.6 × 0.94 = <b>4.32</b>   2.1 × 0.97 = 2.04`,
        interp: `<ul><li>IRR ranks franchise first because it is small and fast; IRR ignores scale. NPV is the value created in pounds.</li><li>Acquire gives immediate scale and occupancy, the fastest route to share in a market where filling a new site takes three years.</li><li>Its risks: overpaying, culture and systems integration, legacy issues. Its Year-5 14% margin implies about 92% occupancy (vs 85% target), so question the plan.</li><li>In childcare, control of quality is central to the brand (premium positioning, educational outcomes), which weighs against franchising.</li></ul>`,
        full: ['Chooses NPV for mutually exclusive options and says why', 'Notes IRR\'s scale bias', 'Brings in labour risk and occupancy assumptions'], trap: ['Picks franchise on IRR alone', 'Averages the three metrics'] },
      { q: 'Should AlphaCare invest the full £50m? What would you do?', mk: '8 marks',
        thesis: 'Acquire the regional chain (£50m), but stage the commitment: price the deal on today\'s occupancy, use an earn-out or retention package for site managers, and treat franchising as a later, capital-light extension once the UK operating model is proven.',
        interp: `<ul><li>Due diligence focus: occupancy by site, staff turnover and wage rates, regulatory ratings, lease terms.</li><li>Labour shock (30% chance of +5 points) cuts Acquire\'s EBITDA 20%: protect with training academies and retention pay, and stress-test NPV at 75–80% occupancy.</li><li>KPIs: occupancy, staff-to-child ratio and turnover, fee per child, EBITDA per site, inspection ratings, parent NPS.</li><li>Alternative a strong answer may defend: franchise (£10m) plus a smaller build programme, if control can be secured through tight franchise standards. Any answer must justify the trade-off between value (NPV), return (IRR) and control.</li></ul>`,
        full: ['Clear decision on the £50m', 'Concrete risk controls tied to the case data', 'KPIs'], trap: ['No recommendation on how much to invest'] }
    ]
  };

  C.s11 = {
    id: 's11', title: 'Brewster Coffee: build or buy BeanCraft?', src: 'Session 11 case + workbook · Build vs buy, M&A synergies · £m',
    brief: `<p>Brewster, a 230-store UK specialty coffee chain, wants international growth. <b>Build:</b> 20 micro-roaster cafés in Europe for £15m, reaching £50m revenue at 9% EBITDA by Year 5. <b>Buy:</b> BeanCraft, a 45-store Dutch premium brand, for £65m plus £5m integration. WACC 8%.</p>`,
    ex: [
      { t: 'Brewster P&L (£m)', head: ['£m', '2022', '2023', '2024'], rows: [['Revenue', '220', '250', '265'], ['COGS', '75', '90', '100'], ['Labour', '55', '70', '82'], ['Rent & utilities', '40', '46', '52'], ['Marketing & loyalty', '10', '12', '14'], ['Other opex', '12', '13', '14'], ['Operating profit', '28', '19', '3'], ['Closing stores', '190', '210', '230'], ['Transactions / store / month', '11,000', '10,800', '10,600']] },
      { t: 'FY2025 synergy view (£m)', head: ['Line', 'Brewster', 'BeanCraft', 'Synergy note'], rows: [['Revenue', '265', '55', '–'], ['COGS', '100', '18', '2–3% procurement'], ['Brand advertising', '4.5', '0.8', '30%'], ['Digital & social', '3.5', '1.0', '40%'], ['Loyalty / CRM', '3.0', '0.7', 'Moderate'], ['Finance & accounting', '7.0', '3.0', '50%'], ['HR & training', '2.5', '0.5', '40%'], ['IT & systems', '2.0', '0.4', '30%'], ['Procurement & logistics', '2.5', '0.5', '40%'], ['EBITDA', '3.0', '7.6', '–']] }
    ],
    qs: [
      { q: 'Diagnose Brewster\'s own business before any deal. What is happening?', mk: '8 marks', neg: true,
        thesis: 'Brewster\'s core is in trouble: operating margin collapsed from 12.7% to 1.1% as store traffic fell and costs rose faster than revenue. It is expanding a business whose unit economics are deteriorating.',
        work: `                    2022    2023    2024
Operating margin    12.7%   7.6%    <b>1.1%</b>
COGS % revenue      34.1%   36.0%   37.7%
Labour % revenue    25.0%   28.0%   <b>30.9%</b>
Rent % revenue      18.2%   18.4%   19.6%
Revenue per store*  £1.22m  £1.25m  £1.20m   (*average of opening and closing stores)
Average ticket**    £9.26   £9.65   £9.47    (**revenue ÷ (avg stores × transactions × 12))
Transactions per store per month: 11,000 → 10,600 (−3.6%)`,
        interp: `<p>New stores are cannibalising or under-performing (traffic per store down), and wage, input and rent inflation are not being passed on in price. Fix the core first: pricing, labour scheduling, procurement, and a pause on new UK stores. A deal does not solve this and adds financing strain: £3m of operating profit cannot carry a £70m acquisition.</p>`,
        full: ['Ratios by year', 'Separates traffic (volume) from ticket (price)', 'Links to the deal decision'], trap: ['Jumps straight to build vs buy'] },
      { q: 'Estimate cost synergies from combining with BeanCraft. What is the most Brewster should pay?', mk: '9 marks',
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
        interp: `<p>The deal can create value only if the premium over BeanCraft's standalone value is below PV(synergies) − £5m integration. Most synergies are back-office and procurement (reliable); store labour and rent offer little (local markets). Pay for synergies you control, never for revenue synergies you hope for. Note the inconsistency in the case on EBITDA and state your basis.</p>`,
        full: ['States the base each % applies to', 'Values synergies and compares with premium and integration cost', 'Flags the 10.8× vs £7.6m inconsistency'], trap: ['Applies % to combined costs (≈£15m, implausible)', 'Ignores integration costs'] },
      { q: 'Build or buy? Recommend.', mk: '8 marks',
        thesis: 'Fix the core first, then build small. Build costs £15m for £4.5m of Year-5 EBITDA (3.3× investment) vs buy at £70m for about £13.4m including synergies (5.2×), but buying a stronger-margin brand while your own margin is 1% concentrates risk.',
        work: `Build: 15 ÷ (50 × 9% = 4.5) = <b>3.3×</b> EBITDA (by Year 5, slow ramp)
Buy:   70 ÷ (7.6 + 5.8 = 13.4) = <b>5.2×</b> EBITDA (immediate, if synergies land)
Buy without synergies: 70 ÷ 7.6 = 9.2×`,
        interp: `<ul><li><b>Buy</b> gives immediate scale, a sustainability-led premium brand and capability Brewster lacks; risks are culture, integration and overpaying, and financing it from a weak P&amp;L.</li><li><b>Build</b> is cheaper per £ of EBITDA and keeps control, but is slow and repeats Brewster\'s current problem (new stores with falling traffic) in unfamiliar markets.</li><li>A defensible exam answer may choose either, provided it uses: the core diagnosis, capital per £ of EBITDA, synergy value vs premium, time to scale, and execution risk. Name the KPIs: same-store transactions, labour %, synergy capture vs plan, store payback.</li></ul>`,
        full: ['Compares capital per £ of EBITDA', 'Connects recommendation to the core diagnosis', 'Gives conditions under which the other choice wins'], trap: ['Picks buy because BeanCraft has higher margins, ignoring price'] }
    ]
  };

  C.s12 = {
    id: 's12', title: 'ServeQuick: does automation create value?', src: 'Session 12 case · Digital transformation · £',
    brief: `<p>ServeQuick (B2B software, revenue £42m, WACC 12%, tax 25%) handles 180,000 support contacts a year at £8 each. Phase 1 adds a rule-based chatbot; Phase 2 adds an AI layer. <b>Which phases should the board approve?</b> The licence is an operating cost; implementation is the capital.</p>`,
    ex: [
      { t: 'Exhibit 1: Phase 1, chatbot', head: ['Item', 'Value'], rows: [['Total annual contacts', '180,000'], ['Automated (65%)', '117,000'], ['Cost per automated contact', '£1.50'], ['Cost per manual contact', '£8.00'], ['Saving per automated contact', '£6.50'], ['Annual licence', '£180,000'], ['Implementation capital', '£1,200,000']] },
      { t: 'Exhibit 2: Phase 2, AI layer', head: ['Item', 'Value'], rows: [['Additional automated (17%)', '30,600'], ['Additional gross saving', '£198,900'], ['Incremental licence', '£120,000'], ['Implementation capital', '£800,000']] }
    ],
    qs: [
      { q: 'Phase 1: calculate gross saving, net saving, NOPAT, ROIC and payback. What if only 50% is automated?', mk: '9 marks',
        thesis: 'Phase 1 creates value: £580,500 net saving, ROIC 36.3% against a 12% WACC, payback about 2.1 years. At 50% automation ROIC falls to 25.3%, still above WACC.',
        work: `Gross saving = 117,000 × £6.50 = <b>£760,500</b>
Net saving   = 760,500 − 180,000 licence = <b>£580,500</b>
NOPAT        = 580,500 × (1 − 25%) = <b>£435,375</b>
ROIC         = 435,375 ÷ 1,200,000 = <b>36.3%</b>  &gt; 12%
Payback      = 1,200,000 ÷ 580,500 = <b>2.07 years</b> (pre-tax, from go-live)
At 50%: 90,000 × 6.50 − 180,000 = £405,000 → NOPAT £303,750 → ROIC <b>25.3%</b>
ROIC = WACC needs ≈ 31.8% automation`,
        interp: `<p>The most important assumption is the automation rate, and whether savings are real cash. They come from natural attrition and avoided hiring, not from redeploying agents (that is capacity, not saving, unless headcount actually falls).</p>`,
        full: ['Deducts the licence before tax', 'Uses implementation as capital', 'Sensitivity to automation rate'], trap: ['Treats the licence as capital', 'Counts redeployment as a cash saving'] },
      { q: 'Phase 2: calculate marginal ROIC on Phase 2 alone, then combined ROIC. Should ServeQuick add the AI layer?', mk: '9 marks', neg: true,
        thesis: 'Not on these numbers. Phase 2 on its own earns 7.4%, below the 12% WACC; the combined 24.7% only looks good because Phase 1 carries it.',
        work: `Phase 2 net saving = 198,900 − 120,000 = <b>£78,900</b>
NOPAT = 78,900 × 0.75 = <b>£59,175</b>
Marginal ROIC = 59,175 ÷ 800,000 = <b>7.4%</b>  &lt; 12% ✗
Combined: net 580,500 + 78,900 = 659,400; NOPAT 494,550; capital 2.0m
Combined ROIC = 494,550 ÷ 2,000,000 = <b>24.7%</b>
Phase 2 reaches 12% only if total automation ≥ <b>86.2%</b>`,
        interp: `<p>Always calculate the marginal return before the blended one; the order matters. A blended ROIC can hide a value-destroying increment. The AI layer may still be worth it for reasons outside the cost case: faster resolution, 24/7 service and lower churn. Quantify those (for example retention gains) before approving, or negotiate the licence and implementation cost down.</p>`,
        full: ['Marginal before combined', 'Break-even automation rate', 'Mentions non-cost benefits as a condition'], trap: ['Approves on 24.7%'] },
      { q: 'Complete the comparison table and recommend.', mk: '7 marks',
        thesis: 'Approve Phase 1 now; hold Phase 2 until adoption data or a revenue benefit (retention, upsell) lifts its own return above 12%.',
        work: `                     No automation   Phase 1     Phase 1 + 2
Contacts automated   0               117,000     147,600
Avg cost per contact £8.00           <b>£4.78</b>       <b>£4.34</b>
Net annual saving    –               £580,500    £659,400
ROIC                 n/a             36.3%       24.7% (Phase 2 alone 7.4%)
Creates value?       –               Yes         Phase 2 no
Avg cost = (auto × 1.50 + manual × 8 + licences) ÷ 180,000`,
        interp: `<p>Automation turns a variable cost into a mostly fixed one, so economics improve with volume: if contacts grow, Phase 2's saving grows with no extra licence. Risks: automating a bad process ("a faster bad process"), poor data, no path to a human agent, and savings that never reach the P&amp;L. KPIs: automation rate, cost per contact, escalation rate, CSAT, agent headcount vs plan.</p>`,
        full: ['Correct average cost per contact including licence', 'Clear phased recommendation', 'Execution risks and KPIs'], trap: ['Leaves out the licence in cost per contact'] }
    ],
    theatre: [
      { cap: 'Phase 1. Each automated contact saves £8.00 − £1.50.', lit: [[0, 1, 1], [0, 4, 1]], l: [['Phase 1', 'h'], ['Gross = 117,000 × 6.50 = £760,500']] },
      { cap: 'The licence is an operating cost: take it off before tax.', lit: [[0, 5, 1]], l: [['Net = 760,500 − 180,000 = £580,500'], ['NOPAT = 580,500 × 0.75 = £435,375']] },
      { cap: 'Implementation is the capital.', lit: [[0, 6, 1]], l: [['ROIC = 435,375 ÷ 1.2m = 36.3% > 12%', 'v'], ['Payback = 1.2m ÷ 580,500 = 2.1 yrs']] },
      { cap: 'Phase 2 on its own: 30,600 more contacts, a bigger licence, £800k more capital.', lit: [[1, 1, 1], [1, 2, 1], [1, 3, 1]], l: [['Phase 2 alone', 'h'], ['Net = 198,900 − 120,000 = £78,900'], ['ROIC = 59,175 ÷ 800,000 = 7.4% < 12%', 'x']] },
      { cap: 'Now blend them. The average looks fine because Phase 1 carries Phase 2.', l: [['Combined = 494,550 ÷ 2.0m = 24.7%'], ['Approve Phase 1; hold Phase 2', 'v']] }
    ]
  };

  C.s13 = {
    id: 's13', title: 'NovaBite Foods: funding an innovation portfolio', src: 'Session 13 case · Innovation & disruption · ₹ Cr',
    brief: `<p>NovaBite (revenue ₹800 Cr, EBIT margin 14%, WACC 12%, tax 25%) has a ₹30 Cr innovation budget and three ideas. Net value in each scenario = total 5-year NOPAT − investment (undiscounted, as in class).</p>`,
    ex: [
      { t: 'Idea A: premium snacks (₹10 Cr)', head: ['Outcome', 'Probability', '5-yr NOPAT'], rows: [['Success', '70%', '₹20 Cr'], ['Failure', '30%', 'write-off']] },
      { t: 'Idea B: health drinks (₹15 Cr)', head: ['Scenario', 'Probability', '5-yr NOPAT'], rows: [['Upside', '25%', '₹30 Cr'], ['Base', '50%', '₹18 Cr'], ['Downside', '25%', '₹5 Cr']] },
      { t: 'Idea C: plant protein (₹20 Cr full)', head: ['Outcome', 'Probability', '5-yr NOPAT'], rows: [['Success', '20%', '₹75 Cr'], ['Failure', '80%', 'write-off']] }
    ],
    qs: [
      { q: 'Idea A: net value in each scenario, expected value, and the break-even probability.', mk: '6 marks',
        thesis: 'EV = +₹4 Cr. Idea A breaks even at a 50% success probability; the case assumes 70%.',
        work: `Success: 20 − 10 = +₹10 Cr;  Failure: −₹10 Cr
EV = 0.7 × 10 + 0.3 × (−10) = 7 − 3 = <b>+₹4 Cr</b>
Break-even p: p × 20 = 10 → p = <b>50%</b>`, full: ['Net value, not gross NOPAT', 'Break-even p'], trap: ['EV = 0.7 × 20 = 14'] },
      { q: 'Idea B: net value in each scenario and EV. Compare with A.', mk: '7 marks',
        thesis: 'EV = +₹2.75 Cr, below A\'s ₹4 Cr. Both have the same worst case (−₹10 Cr), but B reaches it only 25% of the time vs A\'s 30%.',
        work: `Upside 30 − 15 = +15;  Base 18 − 15 = +3;  Downside 5 − 15 = −10
EV = 0.25 × 15 + 0.5 × 3 + 0.25 × (−10) = 3.75 + 1.5 − 2.5 = <b>+₹2.75 Cr</b>`,
        interp: `<p>A wins on expected value and fits existing capabilities and channels (core). B needs new manufacturing and new retail relationships (adjacent) but its three scenarios show a less binary risk. With budget for both, fund both; if only one, A on value, unless the board weights downside probability heavily.</p>`, full: ['Three-scenario EV', 'Compares risk shape, not just EV'], trap: ['Ignores that both have −10 worst case'] },
      { q: 'Idea C: EV at full investment. Should NovaBite use the remaining ₹5 Cr for a pilot?', mk: '8 marks',
        thesis: 'At full investment C has EV −₹5 Cr (break-even needs 26.7% success vs 20%). A ₹5 Cr pilot is still worth considering: it caps the loss at ₹5 Cr and buys information that could raise the success probability before the remaining ₹15 Cr is committed.',
        work: `Success 75 − 20 = +55;  failure −20
EV = 0.2 × 55 + 0.8 × (−20) = 11 − 16 = <b>−₹5 Cr</b>
Break-even p = 20 ÷ 75 = <b>26.7%</b>
Budget: A 10 + B 15 + pilot 5 = 30 ✓`,
        interp: `<ul><li>The case gives no pilot probabilities, so the pilot's EV cannot be calculated; this is a judgement on the value of learning (compare the Vayu SwapGrid example, where staging turned −₹10 Cr into +₹13.5 Cr).</li><li>Before the pilot: write the hypothesis, the scale milestone (e.g. repeat purchase rate, unit cost at volume) and the stop rule.</li><li>Portfolio: A core, B adjacent, C transformational: ₹10/15/5 Cr = 33/50/17%, heavier on adjacent than the illustrative 70/20/10.</li></ul>`,
        full: ['Negative EV at full scale', 'Explains option value qualitatively', 'Milestones and stop rule', 'Portfolio classification'], trap: ['"Negative EV, never invest"', 'Invents pilot probabilities without saying so'] }
    ],
    theatre: [
      { cap: 'Idea A: net value is NOPAT minus the ₹10 Cr investment.', lit: [[0, 0, 1], [0, 0, 2], [0, 1, 1]], l: [['A: +10 (70%) or −10 (30%)'], ['EV = 7 − 3 = +₹4 Cr', 'v']] },
      { cap: 'Idea B: three scenarios on ₹15 Cr.', lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2], [1, 2, 1], [1, 2, 2]], l: [['B: +15, +3, −10'], ['EV = 3.75 + 1.5 − 2.5 = +₹2.75 Cr']] },
      { cap: 'Idea C at full scale: a big prize, a small chance.', lit: [[2, 0, 1], [2, 0, 2], [2, 1, 1]], l: [['C: +55 (20%) or −20 (80%)'], ['EV = 11 − 16 = −₹5 Cr', 'x'], ['Break-even p = 20 ÷ 75 = 26.7%']] },
      { cap: 'Budget: A + B + a ₹5 Cr pilot of C = ₹30 Cr. The pilot buys information before the other ₹15 Cr.', l: [['Fund A and B; pilot C with stop rules', 'v']] }
    ]
  };

  C.s14 = {
    id: 's14', title: 'Four companies, one question', src: 'Session 14 case · Measuring value creation · ₹ Cr',
    brief: `<p>Four illustrative Indian companies in the same year, each with its own WACC. <b>Which created the most value for shareholders, and how do you measure it?</b></p>`,
    ex: [
      { t: 'Exhibit 1: Company data', head: ['Company', 'Revenue', 'NOPAT', 'Invested capital', 'WACC', 'P/E', '5-yr TSR'], rows: [['InfraCore', '8,000', '640', '8,000', '10%', '12×', '8%'], ['SwiftRetail', '6,000', '180', '1,500', '12%', '22×', '22%'], ['PharmaNova', '4,000', '720', '3,000', '11%', '18×', '14%'], ['DataFlow', '2,000', '300', '750', '13%', '35×', '35%']] }
    ],
    qs: [
      { q: 'Calculate ROIC for each, split into NOPAT margin × capital turns, and rank.', mk: '8 marks',
        thesis: 'ROIC ranking: DataFlow 40%, PharmaNova 24%, SwiftRetail 12%, InfraCore 8%. They get there by very different routes.',
        work: `             NOPAT margin   Capital turns   ROIC
InfraCore    640/8,000 = 8%   8,000/8,000 = 1.0×   <b>8%</b>
SwiftRetail  180/6,000 = 3%   6,000/1,500 = 4.0×   <b>12%</b>
PharmaNova   720/4,000 = 18%  4,000/3,000 = 1.33×  <b>24%</b>
DataFlow     300/2,000 = 15%  2,000/750 = 2.67×    <b>40%</b>`,
        interp: `<p>InfraCore's 1.0× turns are typical of a capital-heavy business (plant, long-life assets). SwiftRetail runs on razor-thin margins and very fast turns (retail). PharmaNova earns through margin (patents, pricing power). DataFlow combines good margin and good turns. Two businesses can reach the same ROIC by opposite routes; most revenue (InfraCore) says nothing about value.</p>`,
        full: ['Both levers for all four', 'Interprets the route, not just the rank'], trap: ['Ranks by revenue or NOPAT'] },
      { q: 'Calculate economic profit for each and re-rank. Why does the ranking change?', mk: '8 marks',
        thesis: 'By EP the order is PharmaNova ₹390 Cr, DataFlow ₹202.5 Cr, SwiftRetail ₹0, InfraCore −₹160 Cr. PharmaNova creates the most value: a smaller spread on four times DataFlow\'s capital.',
        work: `EP = (ROIC − WACC) × IC
InfraCore    (8% − 10%) × 8,000  = <b>−₹160 Cr</b>   value destroyed
SwiftRetail  (12% − 12%) × 1,500 = <b>₹0</b>         value preserved (ROIC = WACC)
PharmaNova   (24% − 11%) × 3,000 = <b>₹390 Cr</b>
DataFlow     (40% − 13%) × 750   = <b>₹202.5 Cr</b>`,
        interp: `<p>ROIC is a rate; EP is an amount. Value depends on the spread and on how much capital earns it. A board evaluating a CEO should look at EP (it rewards growing capital at returns above WACC and penalises growing below it), while watching ROIC so EP is not bought by over-investing. <i>Note: the Session 14 deck says InfraCore has ROIC = WACC; it is SwiftRetail.</i></p>`,
        full: ['Uses each company\'s own WACC', 'Explains spread × scale', 'Identifies the ROIC = WACC company correctly'], trap: ['Uses one WACC for all', 'Calls InfraCore "value preserved"'] },
      { q: 'Compare ROIC with TSR and the P/E multiples. What is the market saying?', mk: '9 marks',
        thesis: 'TSR rewards beating expectations, not current returns. SwiftRetail (EP 0) delivered 22% TSR because the market expects a turnaround; PharmaNova (ROIC 24%) gave only 14% because its quality was already priced in. DataFlow\'s 35× P/E prices long-lasting high ROIC with growth.',
        interp: `<ul><li><b>Biggest divergence:</b> SwiftRetail (12% ROIC, 22% TSR) and DataFlow (40% ROIC, 35% TSR); InfraCore is consistent: weak returns, weak TSR (8%), low multiple (12×).</li><li><b>Multiples are expectations:</b> driven by ROIC, growth (ROIC &gt; WACC on new capital), duration of the advantage, and risk. DataFlow 35× vs InfraCore 12×: investors expect DataFlow to reinvest at high returns for years; they expect InfraCore to stay below its cost of capital.</li><li><b>SwiftRetail: buy or be cautious?</b> Cautious: the price already assumes improvement that today\'s EP (0) does not show. Track same-store sales and gross margin (margin lever), inventory days and working capital (turns lever).</li><li><b>One metric for a CEO:</b> economic profit over a multi-year period, with TSR as a check; TSR alone rewards luck and expectation shifts.</li></ul>`,
        full: ['Separates business quality from investment return', 'Uses the four multiple drivers', 'Names two KPIs per lever for one company'], trap: ['"Highest TSR = best business"'] }
    ],
    theatre: [
      { cap: 'ROIC is NOPAT over invested capital. InfraCore has the most revenue but earns 8%.', lit: [[0, 0, 2], [0, 0, 3]], l: [['InfraCore 640/8,000 = 8% (turns 1.0×)']] },
      { cap: 'SwiftRetail: thin margin, fast turns.', lit: [[0, 1, 1], [0, 1, 2], [0, 1, 3]], l: [['SwiftRetail 180/1,500 = 12% (3% × 4.0×)']] },
      { cap: 'PharmaNova and DataFlow.', lit: [[0, 2, 2], [0, 2, 3], [0, 3, 2], [0, 3, 3]], l: [['PharmaNova 720/3,000 = 24%'], ['DataFlow 300/750 = 40%']] },
      { cap: 'Now charge each its own WACC.', lit: [[0, 0, 4], [0, 1, 4], [0, 2, 4], [0, 3, 4]], l: [['EP', 'h'], ['InfraCore (8 − 10)% × 8,000 = −160', 'x'], ['SwiftRetail (12 − 12)% × 1,500 = 0'], ['PharmaNova (24 − 11)% × 3,000 = 390', 'v'], ['DataFlow (40 − 13)% × 750 = 202.5']] },
      { cap: 'TSR tells a different story: it rewards beating expectations.', lit: [[0, 1, 6], [0, 2, 6], [0, 3, 5]], l: [['SwiftRetail EP 0 but TSR 22%: turnaround priced in'], ['PharmaNova creates the most value', 'v']] }
    ]
  };

  C.s15 = {
    id: 's15', title: 'NexaGroup: the CEO value-creation challenge', src: 'Sessions 15–16 · Measuring value + CEO plan · ₹ Cr, tax 25%, WACC 10%',
    brief: `<p>NexaGroup has four businesses. Revenue grew from ₹44,000 Cr to ₹50,000 Cr in two years, but ROIC fell from 14.8% to 12.9% and economic profit from ₹1,390 Cr to ₹1,000 Cr. The new CEO's mandate: <b>"We do not have a growth problem. We have a value creation problem."</b> Build a three-year plan with no more than five initiatives.</p>`,
    ex: [
      { t: 'Exhibit 2: Businesses, FY26', head: ['₹ Cr', 'Consumer', 'B2B Services', 'Digital', 'Infrastructure'], rows: [['Revenue', '18,000', '12,000', '8,000', '12,000'], ['Growth / market growth', '5% / 6%', '3% / 5%', '18% / 15%', '2% / 4%'], ['EBIT (margin)', '2,880 (16%)', '1,680 (14%)', '1,600 (20%)', '360 (3%)'], ['Invested capital', '9,000', '6,000', '4,000', '16,000'], ['ROIC after tax', '24.0%', '21.0%', '30.0%', '1.7%'], ['Management view', 'Defend', 'Improve', 'Invest', 'Fix / reconsider']] },
      { t: 'Exhibit 4: Growth opportunities', head: ['Initiative', 'Investment', 'Y3 revenue', 'Y3 EBIT'], rows: [['Consumer: Tier 2/3 cities', '1,500', '+4,000', '+480'], ['Consumer: premium range', '500', '+1,500', '+300'], ['B2B: cross-sell', '300', '+1,500', '+330'], ['Digital: AI product suite', '1,000', '+3,000', '+900'], ['Digital: geographic expansion', '1,500', '+4,000', '+800'], ['Infrastructure: capacity', '3,000', '+3,500', '+280']] },
      { t: 'Exhibits 5–6: Margin and capital levers', head: ['Initiative', 'EBIT effect', 'One-off cost / capital released'], rows: [['Procurement consolidation', '+400', '150 cost'], ['Shared services', '+300', '250 cost'], ['Automation / AI', '+350', '400 cost'], ['Portfolio simplification', '+250', '75 cost'], ['Infra workforce restructuring', '+300', '500 cost'], ['Reduce group inventory', 'nil', '700 released'], ['Tighten receivables', 'nil', '500 released'], ['Dispose surplus property', '−20', '400 released'], ['Reduce Infra capex', '−100', '1,000 released'], ['Divest Infrastructure', '−360', '12,000 proceeds (IC 16,000)']] }
    ],
    qs: [
      { q: 'Revenue and EBIT are growing. Why is the board concerned? Calculate capital turns, EP by division, and share of capital vs share of EBIT.', mk: '12 marks',
        thesis: 'Because capital is growing faster than profit: invested capital rose 21% (₹29,000 → ₹35,000 Cr) while NOPAT rose 5%. Infrastructure holds 46% of the capital, earns 1.7%, and destroys ₹1,330 Cr of EP a year.',
        work: `              NOPAT (×0.75)  ROIC    Turns   EP = NOPAT − 10% × IC   IC share  EBIT share*
Consumer        2,160        24.0%   2.0×    2,160 − 900  = <b>1,260</b>   25.7%     44.2%
B2B Services    1,260        21.0%   2.0×    1,260 − 600  = <b>660</b>     17.1%     25.8%
Digital         1,200        30.0%   2.0×    1,200 − 400  = <b>800</b>     11.4%     24.5%
Infrastructure    270         1.7%   0.75×     270 − 1,600 = <b>−1,330</b>  45.7%      5.5%
*of divisional EBIT ₹6,520 Cr; group EBIT is ₹6,000 Cr (₹520 Cr corporate cost)`,
        interp: `<p>Three businesses create ₹2,720 Cr of EP; one destroys ₹1,330 Cr. Capital is trapped in Infrastructure, whose capital turns (0.75×) and margin (3%) are both weak, and whose relative cost position is weak in a 4%-growth market. Digital is the opposite: the highest ROIC, fastest growth and the least capital.</p>`,
        full: ['Divisional EP with tax at 25%', 'Share of capital vs share of EBIT', 'Notes the corporate-cost gap'], trap: ['Uses pre-tax ROIC', 'Concludes "growth problem"'] },
      { q: 'Evaluate each growth initiative on incremental margin, NOPAT, ROIC and Year-3 EP. Which growth would you not pursue even though it adds revenue and EBIT?', mk: '10 marks',
        thesis: 'Reject Infrastructure capacity expansion: ₹3,000 Cr for 7% ROIC, EP −₹90 Cr. Best value: Digital AI suite (+₹575 Cr EP), Digital geo-expansion (+₹450 Cr), B2B cross-sell (+₹217.5 Cr, 82.5% ROIC).',
        work: `Initiative               Margin  NOPAT    ROIC    EP (NOPAT − 10% × inv)
Consumer Tier 2/3         12%    360      24.0%   <b>210</b>
Consumer premium          20%    225      45.0%   <b>175</b>
B2B cross-sell            22%    247.5    82.5%   <b>217.5</b>
Digital AI suite          30%    675      67.5%   <b>575</b>
Digital geo-expansion     20%    600      40.0%   <b>450</b>
Infra capacity             8%    210       7.0%   <b>−90</b>  ✗`, full: ['Uses incremental EP to rank', 'Rejects the sub-WACC project explicitly'], trap: ['Ranks by revenue impact'] },
      { q: 'Which margin initiatives are genuine value creation and which are just cost cutting? Is releasing ₹1 of capital as valuable as ₹1 of extra profit?', mk: '8 marks',
        thesis: 'All five margin levers pay back their one-off cost within 2.2 years; procurement and portfolio simplification are the most efficient. Releasing ₹1 of capital is worth about ₹0.10 of EP a year (the WACC), so ₹1 of recurring NOPAT is worth about ten times ₹1 of one-off capital release.',
        work: `Margin lever           NOPAT/yr   One-off   Payback (yrs)
Procurement            300        150       0.5
Shared services        225        250       1.1
Automation / AI        262.5      400       1.5
Portfolio simplif.     187.5       75       0.4
Infra workforce        225        500       2.2

Capital lever          Released   ΔEBIT   ΔEP = 10% × released + 0.75 × ΔEBIT
Inventory              700        0        <b>+70</b>
Receivables            500        0        <b>+50</b>
Surplus property       400       −20       40 − 15 = <b>+25</b>
Cut Infra capex        1,000     −100      100 − 75 = <b>+25</b>
Divest Infrastructure  16,000    −360      1,600 − 270 = <b>+1,330</b>`,
        interp: `<p>Genuine value creation changes the economics permanently (procurement scale, simpler portfolio, automation that removes cost without hurting customers). Short-term cost cutting that weakens capability (for example cutting the Infra workforce while keeping a business that will never earn WACC) treats symptoms. Divesting Infrastructure removes the whole −₹1,330 Cr drag even though the ₹12,000 Cr proceeds are below its ₹16,000 Cr book capital: the book loss is sunk; what matters is the EP going forward and whether ₹12,000 Cr beats its value in NexaGroup's hands (₹270 Cr NOPAT capitalised at 10% ≈ ₹2,700 Cr).</p>`,
        full: ['Payback or EP for each lever', 'Correct EP logic for capital release', 'Explains why a below-book sale can create value'], trap: ['Rejects divestment because of the ₹4,000 Cr book loss'] },
      { q: 'Build a five-initiative plan. Show FY29 revenue, EBIT, NOPAT, invested capital, ROIC, EP and EV at 12× and 15× EV/EBIT. How much of the gain is a better business vs a re-rating?', mk: '20 marks',
        thesis: 'Plan: Digital AI suite, Digital geo-expansion, B2B cross-sell, procurement consolidation, divest Infrastructure. FY29 ROIC 27.8% and EP ₹3,873 Cr (from 12.9% and ₹1,000 Cr). EV rises from ₹72,000 Cr to ₹96,840 Cr at today\'s 12×, or ₹1,21,050 Cr if re-rated to the 15× peer multiple, plus ₹12,000 Cr of sale proceeds.',
        work: `                       FY26      Plan effect                         FY29
Revenue               50,000   +3,000 +4,000 +1,500 −12,000             <b>46,500</b>
EBIT                   6,000   +900 +800 +330 +400 −360                <b>8,070</b> (17.4%)
NOPAT (×0.75)          4,500                                           <b>6,052.5</b>
Invested capital      35,000   +1,000 +1,500 +300 −16,000              <b>21,800</b>
ROIC                   12.9%                                           <b>27.8%</b>
EP (NOPAT − 10% × IC)  1,000                                           <b>3,872.5</b>
EV = EBIT × multiple  72,000 (12×)    12×: <b>96,840</b>   15×: <b>1,21,050</b>
Better business = (8,070 − 6,000) × 12 = <b>24,840</b>
Re-rating to 15× = 8,070 × (15 − 12) = <b>24,210</b>
(Procurement one-off ₹150 Cr expensed; ignores organic growth of the base)`,
        interp: `<ul><li><b>What we stop doing:</b> Infrastructure capacity spending; owning a business that cannot earn its cost of capital.</li><li><b>Sequencing:</b> Year 1 procurement and B2B cross-sell (quick, low capital), start the Infrastructure sale process, launch the AI suite; Years 2–3 geographic expansion as Digital capability scales.</li><li><b>Risks:</b> divestment price and timing; Digital execution at scale (#4 market position); integration of AI products; dis-synergies from separating Infrastructure.</li><li><b>Investor narrative:</b> "a smaller, higher-return NexaGroup", exactly what investors asked for. Evidence after 12 months: signed sale of Infrastructure, procurement savings banked, Digital revenue growth and margin, group ROIC trend.</li><li>Half the EV gain depends on investors re-rating the stock; the other half management controls. Lead with the half you control.</li></ul>`,
        full: ['A full FY26 → FY29 table with every line', 'Splits EV gain into business vs re-rating', 'Names what to stop', 'Sequencing, owners, KPIs, investor proof points'], trap: ['Picks the five biggest revenue initiatives', 'No capital line', 'Reports EV without the split'] }
    ],
    theatre: [
      { cap: 'Divisions first: tax EBIT at 25%, then compare with capital.', lit: [[0, 2, 1], [0, 2, 2], [0, 2, 3], [0, 2, 4], [0, 3, 1], [0, 3, 2], [0, 3, 3], [0, 3, 4]], l: [['Divisional EP', 'h'], ['Consumer 2,160 − 900 = 1,260'], ['B2B 1,260 − 600 = 660'], ['Digital 1,200 − 400 = 800']] },
      { cap: 'Infrastructure: 46% of the capital, 1.7% ROIC.', lit: [[0, 2, 4], [0, 3, 4], [0, 4, 4]], l: [['Infrastructure 270 − 1,600 = −1,330', 'x']] },
      { cap: 'Growth options: rank by incremental EP, not revenue.', lit: [[1, 3, 1], [1, 3, 3], [1, 4, 1], [1, 4, 3], [1, 5, 1], [1, 5, 3]], l: [['Growth', 'h'], ['AI suite +575 · geo +450 · B2B +217.5'], ['Infra capacity 7% ROIC → −90', 'x']] },
      { cap: 'Capital release: each rupee freed saves 10% a year.', lit: [[2, 9, 1], [2, 9, 2]], l: [['Divest Infra: +1,600 − 270 = +1,330 EP', 'v']] },
      { cap: 'Roll up the plan: AI, geo, B2B, procurement, divest.', lit: [[2, 0, 1]], l: [['FY29', 'h'], ['EBIT 8,070 · IC 21,800 · ROIC 27.8%'], ['EP 3,872.5 (from 1,000)', 'v']] },
      { cap: 'Value it: EBIT × multiple. Split the gain into what management controls and what investors decide.', l: [['EV 72,000 → 96,840 at 12× (+24,840 better business)'], ['+24,210 more if re-rated to 15×']] }
    ]
  };
})();
