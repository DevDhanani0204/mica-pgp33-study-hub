/* Topics 1–5 */
(function () {
  const T = HB.topics, C = HB.cases, Q = HB.quiz;
  const def = (h, d, w) => `<div class="defcard"><h4>${h}</h4><p class="d">${d}</p><p class="why">${w}</p></div>`;

  /* ================= 1 VALUE ================= */
  C.p_value = { id: 'p_value', title: 'Practice: BeanBar cafés', src: 'Practice · original case · ₹ Cr', brief: '<p>BeanBar earns EBIT of ₹12 Cr on invested capital of ₹60 Cr. Tax 25%, WACC 12%. It plans 10 new cafés costing ₹40 Cr in total, adding ₹4 Cr of EBIT a year.</p>',
    qs: [{ q: 'Is BeanBar creating value today? Should it open the new cafés?', mk: '10 marks', neg: true, thesis: 'Today yes (ROIC 15%, EP ₹1.8 Cr). The cafés no: they earn 7.5% on ₹40 Cr, destroying ₹1.8 Cr a year and dragging group ROIC down to exactly WACC.',
      work: `Today: NOPAT = 12 × 0.75 = <b>9</b>;  ROIC = 9 ÷ 60 = <b>15%</b>;  EP = 9 − 60 × 12% = <b>₹1.8 Cr</b>
New cafés: NOPAT = 4 × 0.75 = 3;  ROIC = 3 ÷ 40 = <b>7.5%</b>;  EP = 3 − 4.8 = <b>−₹1.8 Cr</b>
After: NOPAT 12 on IC 100 → ROIC <b>12%</b> = WACC → EP <b>0</b>
Break-even EBIT for the cafés: 40 × 12% ÷ 0.75 = ₹6.4 Cr`, full: ['Incremental ROIC vs WACC', 'Shows group EP falls to zero', 'Break-even EBIT'], trap: ['Approves because profit rises from 9 to 12'] }] };
  T.push({ id: 'value', mod: 'm1', n: 1, title: 'What is value creation?', src: 'Session 1 deck, pre-read, RetailCo vs QuickShop case; McKinsey reading',
    lede: 'Value is created when a business earns more on its capital than that capital costs. Revenue and profit can grow while value falls.',
    side: { f: ['NOPAT = EBIT × (1 − t)', 'ROIC = NOPAT ÷ Invested capital', 'EP = NOPAT − IC × WACC', 'EP = (ROIC − WACC) × IC'], k: ['ROIC &gt; WACC: value created', 'ROIC = WACC: preserved', 'ROIC &lt; WACC: destroyed', 'Create value first, then capture it'], t: ['Dividing EBIT (pre-tax) by capital', 'Calling EP = 0 "destroyed"', 'Judging growth on blended ROIC'] },
    tabs: {
      concept: `<div class="zero"><p class="zl">Start from zero</p><p>Imagine you and a friend each open a tea stall. You spend ₹1 lakh on a cart and stock and make ₹20,000 profit a year. Your friend spends ₹5 lakh on a small shop and makes ₹40,000. Your friend earns more profit, but you earn 20 paise on every rupee you put in, while your friend earns 8 paise. If a bank deposit pays 10%, your friend would have done better leaving the money in the bank. The gap between what the money earns and what it could have earned elsewhere is what this course calls value creation.</p><p class="zw"><b>Why this matters in the exam:</b> Every case in the paper ends with this test. Whatever the question (growth, pricing, an acquisition, automation), the marks go to showing whether the return on the capital used is higher than the cost of that capital.</p></div>
<h2>What value is and who receives it</h2>
<p>The Session 1 definition: <b>value is the benefit created for a stakeholder minus the resources used to create it</b>. Customers get value when utility exceeds price; employees through pay, development and purpose; investors when returns exceed the capital they put in; society through wider economic and social benefits.</p>
<p>Businesses create customer value first; there is no business without it. They create <b>shareholder</b> value only if they capture part of that customer value as profit and earn returns above their cost of capital. So value creation is an economics and strategy idea before it is a finance one.</p>
<div data-viz="createCapture"></div>
<p>Creating value and capturing it are different. With willingness to pay (WTP) of £100 and cost of £40, the product creates £60 whatever the price. The price only decides the split: at £50 the company keeps £10; at £90 it keeps £50. Long-term winners create a large gap and capture a fair share of it.</p>
<h2>Profit versus return on capital (slides 11–14)</h2>
<p>Company A earns £50m on £1bn of revenue; B earns £30m on £500m. A looks better until you add the capital each used: A tied up £1bn, B £100m. B earns 30p per pound invested; A earns 5p. Profit tells you how much; returns tell you how well.</p>
<div class="layout">Revenue  →  Profit  →  Returns  →  Value creation
            (how much)   (per £ of capital)   (returns above what investors require)</div>
${def('NOPAT (net operating profit after tax)', 'Operating profit after tax, before interest: <code>NOPAT = EBIT × (1 − tax rate)</code>, where EBIT is earnings before interest and taxes.', 'Both lenders and shareholders fund the business, so we measure the profit available to all of them. Leaving out interest keeps the measure independent of how the business is financed.')}
${def('Invested capital (IC)', 'The money tied up to run the business: property, plant and equipment, plus working capital (inventory and receivables minus payables).', 'Profit has to be judged against what it took to earn it. A store chain and a software firm with the same profit can use wildly different amounts of capital.')}
${def('ROIC (return on invested capital)', '<code>ROIC = NOPAT ÷ Invested capital</code>: profit earned per rupee of capital.', 'It combines profitability and capital efficiency in one rate, which makes it a better measure of business quality than revenue or profit alone.')}
${def('WACC (weighted average cost of capital)', 'The minimum return investors require: lenders expect interest; shareholders expect a return for bearing risk. WACC weights the two by how much each provides.', 'A 30% ROIC is only "good" relative to what investors could earn elsewhere at that risk. WACC is that benchmark, the hurdle every rupee must clear.')}
${def('Economic profit (EP)', '<code>EP = NOPAT − (Invested capital × WACC)</code>, equivalently <code>(ROIC − WACC) × IC</code>. EP &gt; 0: value created; = 0: preserved; &lt; 0: destroyed.', 'ROIC is a rate and WACC is a rate; EP turns the gap into an amount of money, so it captures profitability, capital used and investor expectations together.')}
<h2>ROIC tree: RetailCo vs QuickShop</h2>
<div data-viz="roicTree"></div>
<h2>When growth destroys value</h2>
<p>Growth creates value only when the <b>new</b> money earns more than WACC. RetailCo's expansion adds 60% to revenue and 72% to NOPAT, yet earns 5.76% on £500m: EP falls by £21.2m a year. A bigger company is not necessarily a more valuable one.</p>

<h2>Why businesses exist (Session 1, slides 6–7)</h2>
<ul><li><b>To solve customer problems.</b> Without customer value there is no business.</li><li><b>To put scarce resources to their most productive use.</b> In a well-working market, firms that create more value from the same resources are rewarded.</li><li><b>To earn a return for the people who provide capital.</b> Lenders expect interest; shareholders expect a return for taking risk.</li></ul>
<p>Put together: a business creates value when it delivers benefits to customers that are worth more than the resources needed to produce them, and it creates value for investors only when it captures enough of that as profit to beat its cost of capital.</p>
<h2>Creating the most value or capturing the most? (slide 10)</h2>
<p>A business must create value before it can capture any. A firm that charges more than its product is worth loses customers; a firm that creates a lot of value but gives it all away in low prices cannot pay its investors. Long-term winners do both: they create a large gap between willingness to pay and cost, and keep a fair share of it.</p>
<h2>McKinsey reading: value comes from delivered results, not plans</h2>
<ul><li><b>The setting has changed.</b> Higher interest rates, pressured valuations and geopolitical shocks mean financial engineering and portfolio reshaping no longer carry returns. A company\'s own operations are now the most controllable source of value.</li><li><b>Investors want proof.</b> Hold periods are longer and exit multiples less predictable, so measurable EBITDA uplift, better cash conversion and resilience are now minimum expectations. Funds that focus on operational value creation have earned up to 2–3 percentage points more IRR.</li><li><b>Execute from day one.</b> Every initiative needs a quantified hypothesis of its EBITDA or cash impact, an accountable owner, weekly (not quarterly) reviews and live data. The first 100 days are for early wins, not new plans.</li><li><b>Three levers that work most often:</b> working capital and cash discipline (receivables, payables, inventory; often 5–10% of sales released as cash), commercial and pricing excellence, and procurement with a cost reset (procurement typically delivers over 20% of total financial impact).</li><li><b>Make it last.</b> Discipline on capital spending (every project tied to strategy and tracked against its promised return), a workforce trained to deliver improvements, and a culture of continuous improvement. Firms that build these into normal planning are about twice as likely to sustain impact.</li><li><b>Prepare the exit early:</b> run a mid-cycle value-creation plan and a structured scan 12–18 months before selling.</li></ul>
<div class="callout brass"><b>Session 1 summary (slide 26)</b><ul><li>Bigger companies do not necessarily create more value.</li><li>Growth can destroy value.</li><li>The test of value creation is ROIC &gt; WACC.</li></ul></div>`,
      method: `<h2>How to test whether a business creates value</h2>
<ol class="steps"><li><b>NOPAT.</b> EBIT × (1 − tax). If given EBIT margin, first EBIT = revenue × margin.</li><li><b>ROIC.</b> NOPAT ÷ invested capital. Optionally split into NOPAT margin × capital turns to show the lever.</li><li><b>Compare with WACC</b> and state the spread in percentage points.</li><li><b>Economic profit</b> in currency units, and the verdict word: created, preserved or destroyed.</li><li><b>For any proposal,</b> repeat on the incremental numbers only, and give the break-even (margin, capital or volume) that would make it work.</li></ol>
<h2>Answer layout</h2>
<div class="layout">Verdict: QuickShop creates more value (EP £12m vs £0m).
               RetailCo     QuickShop
NOPAT          50×0.8=40    30×0.8=24
ROIC           40/400=10%   24/120=20%
EP             40−40=0      24−12=12
Why: QuickShop turns capital 2.08× vs 1.25×.
Expansion: ΔROIC 5.76% &lt; 10% → ΔEP −£21.2m → reject.</div>
<div data-calc="ep"></div><div data-calc="inc"></div>`,
      worked: `<p>Solve before you open each solution. Then press <b>Watch the solution</b> for a narrated walk-through.</p><div data-case="s1"></div>`,
      practice: `<div data-case="p_value"></div>`
    } });
  Q.push({ t: 'value', q: 'A company has EBIT ₹100 Cr, tax 25%, invested capital ₹500 Cr, WACC 12%. Its economic profit is:', o: ['₹15 Cr', '₹40 Cr', '₹75 Cr', '−₹5 Cr'], a: '0', e: 'NOPAT = 100 × 0.75 = 75; capital charge = 500 × 12% = 60; EP = 75 − 60 = ₹15 Cr.' },
    { t: 'value', q: 'ROIC equals WACC. The business is:', o: ['Preserving value: EP is zero', 'Destroying value', 'Creating value because profit is positive', 'Impossible to judge without revenue'], a: '0', e: 'When ROIC = WACC the spread is zero, so EP = 0: investors earn exactly what they require.' },
    { t: 'value', q: 'A product has WTP £80 and cost £30. Price is raised from £50 to £70. Value created:', o: ['Stays £50; capture shifts to the company', 'Rises by £20', 'Falls by £20', 'Becomes £40'], a: '0', e: 'Value created = WTP − cost = £50, independent of price. Price only moves the split between customer and company.' });

  /* ================= 2 MODELS ================= */
  C.p_models = { id: 'p_models', title: 'Practice: GymCo vs FitApp', src: 'Practice · original case · ₹ Cr', brief: '<p>Both have revenue ₹200 Cr. GymCo (EBIT margin 12%, invested capital ₹180 Cr) runs physical gyms; FitApp (EBIT margin 18%, capital ₹40 Cr) sells app subscriptions. Tax 25%, WACC 10%. Each plans ₹100 Cr more revenue at the same margin: GymCo needs ₹90 Cr more capital, FitApp ₹10 Cr.</p>',
    qs: [{ q: 'Compare value created today and from the growth.', mk: '10 marks', thesis: 'FitApp creates ₹23 Cr of EP today and ₹12.5 Cr more from growth; GymCo earns exactly its WACC and its growth adds nothing.',
      work: `Today      NOPAT            ROIC            EP
GymCo      24 × 0.75 = 18   18/180 = 10%    18 − 18 = <b>0</b>
FitApp     36 × 0.75 = 27   27/40 = 67.5%   27 − 4 = <b>23</b>
Growth     ΔNOPAT           ΔROIC           ΔEP
GymCo      12 × 0.75 = 9    9/90 = 10%      9 − 9 = <b>0</b>
FitApp     18 × 0.75 = 13.5 13.5/10 = 135%  13.5 − 1 = <b>12.5</b>`, full: ['Uses incremental capital', 'Links to capital intensity and scalability'], trap: ['Compares margins only'] }] };
  T.push({ id: 'models', mod: 'm2', n: 2, title: 'Why some business models create more value', src: 'Session 2 deck, pre-read (Netflix, Costco, Adobe), StoreCo/StreamCo/LicenseCo case',
    lede: 'Two businesses with the same revenue can create completely different value. The business model decides how much capital growth needs and how much profit each extra sale brings.',
    side: { f: ['ΔROIC = ΔNOPAT ÷ ΔIC', 'ΔEP = ΔNOPAT − ΔIC × WACC', 'Capital intensity = IC ÷ Revenue'], k: ['Four components: revenue model, cost structure, capital requirements, scalability', 'Capital-light, low-marginal-cost models add the most value from growth'], t: ['Equal revenue ≠ equal value', 'Ignoring the capital growth requires'] },
    tabs: {
      concept: `<div class="zero"><p class="zl">Start from zero</p><p>Think of three ways to earn ₹100 crore of sales a year. You could run a chain of grocery shops, which means renting stores and keeping shelves full. You could run a streaming app, which means buying shows once and charging each viewer a monthly fee. Or you could write accounting software once and sell licences. The sales are the same, but the shops need far more money tied up to earn them, and need still more to grow. The business model decides how much money you must put in for every rupee of sales.</p><p class="zw"><b>Why this matters in the exam:</b> Cases often give companies with equal revenue and ask which is more attractive. The answer comes from capital intensity and scalability, shown through ROIC, incremental ROIC and economic profit.</p></div>
${def('Business model', 'How a company creates value for customers, captures it as revenue and profit, and sustains it. Session 2 breaks it into four parts: <b>revenue model</b> (how it gets paid), <b>cost structure</b> (which costs, fixed or variable), <b>capital requirements</b> (what assets it needs) and <b>scalability</b> (what happens when revenue doubles).', 'These four parts determine margins, capital turns and the capital that growth needs, which is to say they determine ROIC and whether growth creates value.')}
<h2>Three models side by side</h2>
<div class="tw"><table><thead><tr><th></th><th>Transaction (Costco)</th><th>Subscription (Netflix)</th><th>Licensing / software (Adobe)</th></tr></thead><tbody>
<tr><td>How it gets paid</td><td>Each purchase; plus membership fees</td><td>Recurring monthly fee</td><td>Licences, increasingly subscriptions</td></tr>
<tr><td>Cost structure</td><td>Mostly variable (goods sold)</td><td>Large fixed content cost, low cost per extra subscriber</td><td>High up-front development, near-zero marginal cost</td></tr>
<tr><td>Capital intensity</td><td>High: stores, inventory, supply chain</td><td>Medium</td><td>Low</td></tr>
<tr><td>Scalability</td><td>Moderate</td><td>High</td><td>Very high</td></tr>
<tr><td>Margins</td><td>Lower</td><td>Higher</td><td>Highest</td></tr>
<tr><td>Strengths</td><td>Predictable demand, scale</td><td>Recurring revenue, high LTV, engagement, valuation premium</td><td>Build once, sell many times; switching costs</td></tr>
<tr><td>Weaknesses</td><td>Capital-hungry growth</td><td>Churn, high CAC, long payback, must keep delivering</td><td>Big up-front bets; innovation must continue</td></tr></tbody></table></div>
<h2>Why investors value recurring revenue</h2>
<p>Subscriptions turn one sale into a stream: revenue is predictable, customers are worth more over their lifetime, and each extra subscriber costs little to serve. The drawbacks: churn erodes value quickly, acquisition costs come first and pay back slowly, and the product must keep justifying renewal.</p>
<div data-viz="growthEP"></div>
${def('Incremental ROIC', 'Return on the <b>new</b> money only: <code>ΔNOPAT ÷ ΔInvested capital</code>.', 'Averages hide the economics of growth. StoreCo\'s growth earns 10% (= WACC) and adds nothing; LicenseCo\'s earns 600%. The model decides the increment.')}
<div class="callout brass"><b>If all three companies doubled revenue</b>StoreCo would add no value (growth at ROIC = WACC); StreamCo and LicenseCo would add large amounts because extra revenue needs little extra capital. That is why scalable models trade at higher valuations.</div>
<h2>Transaction model: Costco (slide 4)</h2>
<p>The customer buys products, so revenue moves with transaction volume. The model needs physical assets (warehouses, stores, trucks) and inventory, and growth needs fresh investment in both. Costco also charges an annual membership fee and sells at low margins in bulk.</p>
<div class="grid2"><div class="card"><h4>Strengths</h4><p>Predictable demand; scale in buying and distribution.</p></div><div class="card"><h4>Weaknesses</h4><p>Capital intensive; lower scalability. To double revenue, Costco must roughly double its stores, stock and working capital.</p></div></div>
<h2>Subscription model: Netflix (slides 5–6)</h2>
<div class="grid2"><div class="card"><h4>Strengths</h4><p>Predictable recurring revenue and cash flow; higher lifetime value from repeat payments; highly scalable once the platform and content exist; stronger customer relationships; usually valued higher because revenue is visible in advance.</p></div><div class="card"><h4>Weaknesses</h4><p>Churn can erode value quickly; high upfront acquisition cost; longer payback than one-off sales; must keep delivering value to earn each renewal; growth slows as the market becomes saturated.</p></div></div>
<h2>Licensing and software: Adobe (slide 7)</h2>
<p>Build once, sell many times. Development is a large fixed cost; serving one more user costs almost nothing, and the business needs little physical capital. When revenue doubles, costs rise far less, so profit more than doubles. Adobe has moved from one-off licences to subscriptions (Creative Cloud), adding recurring revenue to high switching costs for professional users.</p>
<h2>Questions from the pre-read</h2>
<ol><li>Which model is likely to earn the highest ROIC? (Software: low capital, high margin.)</li><li>Which needs the most invested capital to grow? (Transaction retail.)</li><li>Which benefits most from scale? (Software, then subscription.)</li><li>If all three earned £100m of revenue, would they create the same value? (No: see the StoreCo, StreamCo and LicenseCo case.)</li></ol>`,
      method: `<h2>Comparing business models in an exam</h2>
<ol class="steps"><li>For each company: EBIT = revenue × margin; NOPAT; ROIC; EP.</li><li>Capital turns (revenue ÷ IC) to show capital intensity.</li><li>For growth: incremental EBIT, NOPAT, ROIC and EP on the added revenue and added capital.</li><li>Explain the differences with the four components, naming the one that matters most.</li><li>Recommend using ROIC, EP, capital intensity, scalability and growth economics, plus one risk (price paid, churn, obsolescence).</li></ol>
<div class="layout">              StoreCo  StreamCo  LicenseCo
ROIC           10%      80%       240%
EP             0        14        23
ΔROIC (growth) 10%      160%      600%
ΔEP            0        7.5       11.8
→ Acquire LicenseCo: capital-light, scalable; risk = valuation.</div><div data-calc="inc"></div>`,
      worked: `<div data-case="s2"></div>`,
      practice: `<div data-case="p_models"></div>`
    } });
  Q.push({ t: 'models', q: 'Which business is most likely to create value from rapid growth?', o: ['One with low capital needed per extra £ of revenue and ROIC well above WACC', 'One with the highest revenue', 'One with the most stores', 'One whose ROIC equals WACC'], a: '0', e: 'Growth adds value when the new capital earns above WACC; capital-light models need little new capital per £ of revenue.' },
    { t: 'models', q: 'StoreCo adds £50m revenue at 10% EBIT margin, tax 20%, needing £40m capital, WACC 10%. Incremental EP:', o: ['£0m', '£4m', '£1m', '−£4m'], a: '0', e: 'ΔNOPAT = 5 × 0.8 = 4; capital charge 40 × 10% = 4; ΔEP = 0. Growth at ROIC = WACC adds no value.' },
    { t: 'models', q: 'The biggest risk to a subscription model\'s value is usually:', o: ['Churn eroding customer lifetime', 'Too much recurring revenue', 'Low marginal cost', 'High switching costs'], a: '0', e: 'Churn shortens lifetime and lowers LTV, while acquisition costs are paid up front.' });

  /* ================= 3 INDUSTRY ================= */
  C.p_industry = { id: 'p_industry', title: 'Practice: the smartphone value chain', src: 'Practice · original data · ₹ thousand Cr', brief: '<p>Component makers: revenue 40, margin 20%. Phone assemblers: 100, 3%. OS and app stores: 20, 45%. Retailers: 60, 4%.</p>',
    qs: [{ q: 'Calculate the profit pool and each stage\'s share of revenue and profit. Where would you play, and why?', mk: '10 marks', thesis: 'The pool is 22.4 on 220 of revenue. OS and app stores earn 40% of the profit on 9% of the revenue; assemblers earn 13% on 45%. Play in OS/app stores or components.',
      work: `Stage          Revenue  Rev share  Profit         Profit share
Components      40       18.2%      40×20% = 8.0   35.7%
Assemblers     100       45.5%     100×3%  = 3.0   13.4%
OS/app stores   20        9.1%      20×45% = 9.0   <b>40.2%</b>
Retailers       60       27.3%      60×4%  = 2.4   10.7%
Total          220                  <b>22.4</b>`, interp: '<p>Network effects (developers and users), switching costs and IP protect the OS layer; assemblers face powerful suppliers and buyers, and rivalry is intense.</p>', full: ['Totals right', 'Explains with forces'], trap: ['Picks the largest revenue stage'] }] };
  T.push({ id: 'industry', mod: 'm2', n: 3, title: 'Industry structure and profit pools', src: 'Session 3 deck, Airlines vs Software case; Seminar 2 (Asian Paints vs Birla Opus)',
    lede: 'Companies compete with rivals, but industries decide how deep the profit pool is. Market size tells you the revenue opportunity; the profit pool tells you where the money is.',
    side: { f: ['Profit pool = Σ segment revenue × margin', 'Profit share = segment profit ÷ total pool'], k: ['Market size → profit pool → Five Forces → barriers → attractiveness', 'Strong forces = thin profits', 'Attractive industries attract entrants'], t: ['Treating market size as attractiveness', 'Listing five forces without weighing them'] },
    tabs: {
      concept: `<div class="zero"><p class="zl">Start from zero</p><p>Two friends start businesses near the same airport. One opens a ticket agency, competing with dozens of websites, so it can barely raise its fee. The other runs the only car park next to the terminal, so travellers pay whatever it charges. Both are well managed, yet the car park earns far more on every rupee of sales. Where you sit in an industry can matter more than how well you run your own firm.</p><p class="zw"><b>Why this matters in the exam:</b> Industry questions ask you to calculate a profit pool, explain it with the Five Forces, and say where in the value chain you would invest.</p></div>
<p>Would you rather own the best airline in the world or an average software company? Most investors pick software, because even a well-run airline competes in an industry that hands most of the value to others.</p>
<h2>Market size vs profit pool</h2>
${def('Profit pool', 'The total profit earned across all stages of an industry\'s value chain. Each stage\'s share of profit can be very different from its share of revenue.', 'Managers chase market size (revenue opportunity); investors care where profit is made. The deepest pools often sit away from where revenue is largest.')}
<div data-viz="profitPool"></div>
<h2>Five Forces: why profits concentrate</h2>
${def('Porter\'s Five Forces', 'Industry profitability depends on five pressures: rivalry among existing competitors, the threat of new entrants, buyer power, supplier power and the threat of substitutes.', 'When a force is strong it captures value that would otherwise be industry profit: buyers push prices down, suppliers push costs up, entrants and substitutes cap prices. When most forces are weak, the average firm earns above its cost of capital.')}
<div class="tw"><table><thead><tr><th>Force</th><th>Airlines</th><th>Software</th></tr></thead><tbody><tr><td>Rivalry</td><td class="neg">High</td><td>Moderate</td></tr><tr><td>Buyer power</td><td class="neg">High (fare comparison)</td><td>Moderate</td></tr><tr><td>Supplier power</td><td class="neg">High (2 aircraft makers, airports)</td><td class="pos">Low</td></tr><tr><td>New entrants</td><td>Moderate</td><td class="pos">Low</td></tr><tr><td>Substitutes</td><td>Moderate</td><td>Moderate</td></tr></tbody></table></div>
${def('Barriers to entry', 'What stops newcomers competing profits away: scale, brand, network effects, capital requirements, switching costs, regulation.', 'Airlines need huge capital but customers switch easily, so barriers are weak. Software has switching costs, network effects and near-zero marginal cost, so barriers are strong.')}
<h2>Industry attractiveness framework (slide 12)</h2>
<div class="layout">How big is the market?           (market size)
Where are the profits?           (profit pool by segment)
Why are they concentrated there? (Five Forces)
Can they be defended?            (barriers to entry)
→ Is the industry attractive, and where in it should we play?</div>
<div class="callout brass"><b>Seminar 2: an attractive industry attracts entrants</b>Indian decorative paints rewarded its leaders for decades (Asian Paints pre-tax ROCE 42% in FY15). That attractiveness drew Birla Opus, which spent about ₹9,700 Cr on plants and bought its way to about 10% share in two years. Leader ROCE fell to 26%. Capital can buy plants; it cannot quickly buy a dealer network and replenishment system.</div>
<h2>Can good management overcome a bad industry? (slides 3–4)</h2>
<p>Only partly. Good management can earn above-average returns within an industry, but the industry sets how much profit is available. The best airline still faces powerful suppliers (two aircraft makers, airport monopolies), price-comparing buyers and heavy capital needs; an average software firm benefits from switching costs and low marginal costs. Not all industries offer the same profit opportunity.</p>
<h2>The five forces one by one</h2>
<div class="tw"><table><thead><tr><th>Force</th><th>Strong when…</th><th>Effect on industry profit</th></tr></thead><tbody>
<tr><td>Rivalry</td><td>Many similar competitors, slow growth, high fixed costs, little differentiation</td><td>Price wars push margins down</td></tr>
<tr><td>Threat of new entrants</td><td>Low capital needs, weak brands, easy access to channels, no switching costs</td><td>Entrants cap prices and take share</td></tr>
<tr><td>Buyer power</td><td>Few large buyers, standard products, easy price comparison</td><td>Buyers push prices down</td></tr>
<tr><td>Supplier power</td><td>Few suppliers, unique inputs, high cost of switching supplier</td><td>Suppliers push input costs up</td></tr>
<tr><td>Threat of substitutes</td><td>Another product meets the same need cheaply</td><td>Sets a ceiling on price</td></tr></tbody></table></div>
<h2>Barriers to entry compared (slide 11)</h2>
<div class="tw"><table><thead><tr><th>Barrier</th><th>Airlines</th><th>Software</th></tr></thead><tbody><tr><td>Scale</td><td>Matters, but many large rivals</td><td>Strong: fixed development cost spread over users</td></tr><tr><td>Brand</td><td>Weak; customers book on price</td><td>Moderate to strong</td></tr><tr><td>Network effects</td><td>Few</td><td>Often strong (users, developers, integrations)</td></tr><tr><td>Capital requirements</td><td>High (aircraft), yet entry keeps happening</td><td>Low for a product, high to reach scale</td></tr><tr><td>Switching costs</td><td>Weak</td><td>High (data, training, integrations)</td></tr><tr><td>Regulation</td><td>Slots and licences</td><td>Limited</td></tr></tbody></table></div>
<p>Strong barriers help an industry keep its profits; high capital needs alone are not enough if customers can switch easily.</p>
<h2>Questions to ask about any industry (Seminar 2)</h2>
<ul><li>How much of the industry\'s past profitability came from the market itself, and how much from the absence of serious rivals?</li><li>Which of the leader\'s advantages come from cost, which from differentiation, and which can a well-funded newcomer simply buy?</li><li>Where do switching costs and network effects sit: with the end customer, the installer or the dealer?</li><li>When the newcomer\'s discounts end, who keeps the profit?</li></ul>`,
      method: `<h2>Answering an industry question</h2>
<ol class="steps"><li>Industry returns: EBIT, NOPAT, ROIC, EP for the industry as a whole.</li><li>Profit pool: profit = revenue × margin for each segment; total; % of revenue and % of profit side by side.</li><li>Five Forces with case evidence, then say which force matters most and why.</li><li>Barriers to entry: which protect the pool, which can be bought.</li><li>Where to play: the segment with the deepest, best-defended pool.</li></ol>
<div class="callout trap"><b>Common errors</b><ul><li>Adding margins across segments instead of profits.</li><li>Saying "the market is large, so it is attractive".</li><li>Listing five forces without weighing them.</li></ul></div>`,
      worked: `<div data-case="s3"></div><div data-case="paints"></div>`,
      practice: `<div data-case="p_industry"></div>`
    } });
  Q.push({ t: 'industry', q: 'In the Session 3 airline chain, which segment earns the largest profit per £ of revenue?', o: ['Loyalty programmes (40%)', 'Airlines (5%)', 'Aircraft manufacturers (12%)', 'Airports (25%)'], a: '0', e: 'Loyalty programmes earn a 40% margin on £5bn of revenue.' },
    { t: 'industry', q: 'Strong supplier power in an industry usually means:', o: ['Suppliers capture value that would otherwise be industry profit', 'Higher industry margins', 'Lower capital needs', 'More switching costs for customers'], a: '0', e: 'Powerful suppliers raise input costs or capture margin, shrinking the industry profit pool.' },
    { t: 'industry', q: 'The airline industry (revenue £100bn, EBIT 5%, tax 20%, IC £120bn, WACC 10%) has economic profit of:', o: ['−£8bn', '£4bn', '−£4bn', '£0bn'], a: '0', e: 'NOPAT = 5 × 0.8 = 4; charge = 120 × 10% = 12; EP = −£8bn.' });

  /* ================= 4 ADVANTAGE ================= */
  C.p_adv = { id: 'p_adv', title: 'Practice: StayCo vs LiteInn hotels', src: 'Practice · original case · ₹ Cr', brief: '<p>StayCo owns its hotels: revenue ₹1,000 Cr, NOPAT margin 9%, invested capital ₹1,500 Cr. LiteInn leases and franchises: revenue ₹600 Cr, NOPAT margin 6%, capital ₹300 Cr. WACC 10%.</p>',
    qs: [{ q: 'Which earns the better return, through which lever? Which creates more value?', mk: '8 marks', thesis: 'LiteInn: ROIC 12% vs StayCo\'s 6%, despite a lower margin, because it turns capital 2.0× vs 0.67×. LiteInn creates ₹6 Cr of EP; StayCo destroys ₹60 Cr.',
      work: `StayCo: NOPAT 90; ROIC = 9% × (1,000/1,500 = 0.67×) = <b>6%</b>; EP = 90 − 150 = <b>−₹60 Cr</b>
LiteInn: NOPAT 36; ROIC = 6% × (600/300 = 2.0×) = <b>12%</b>; EP = 36 − 30 = <b>₹6 Cr</b>`, interp: '<p>Asset-light models win on the capital-turns lever. StayCo\'s better margin cannot overcome owning the buildings.</p>', full: ['Decomposition', 'EP sign'], trap: ['Picks StayCo for its margin'] }] };
  T.push({ id: 'advantage', mod: 'm2', n: 4, title: 'Competitive advantage and the ROIC tree', src: 'Session 4 deck, ColorCo vs PrimePaint case; Seminar 2',
    lede: 'Industry structure decides how much value is available; competitive advantage decides who captures it. Every advantage shows up in one of two places: margin or capital turns.',
    side: { f: ['ROIC = NOPAT margin × Capital turns', 'NOPAT margin = NOPAT ÷ Revenue', 'Capital turns = Revenue ÷ IC'], k: ['Only two ways to raise ROIC: margins or capital turns', 'Advantages last only if protected by a moat'], t: ['Assuming the higher-priced firm is more profitable', 'Confusing copyable differentiation with a moat'] },
    tabs: {
      concept: `<div class="zero"><p class="zl">Start from zero</p><p>Two paint shops sit side by side. One buys in huge volumes, owns its delivery vans and restocks every morning, so it can sell a litre cheaper and still make more on it. The other sells a brand that architects like and charges more. Both do well, until a new rival copies the fancy brand at a lower price. Then only the first shop's advantage survives. Competitive advantage is about who earns more in the same market, and for how long.</p><p class="zw"><b>Why this matters in the exam:</b> Diagnosis questions ask why one firm earns more than another. Full marks need the ROIC split into margin and capital turns, the advantage behind each lever, and whether a rival could copy it.</p></div>
<p>Why do some companies earn superior returns in the same industry, selling similar products to similar customers? Because they either produce more cheaply or offer something customers will pay more for, and something stops rivals copying it.</p>
<h2>The sources of advantage</h2>
<div class="grid2">
<div class="card"><h4>Cost leadership</h4><p>Lowest-cost producer; can earn higher margins or charge less (Costco, Ryanair, Walmart). Shows up as higher margin and often higher capital turns.</p></div>
<div class="card"><h4>Differentiation</h4><p>Customers willingly pay more for brand, quality, innovation or experience (Apple, Rolex). Shows up as pricing power and higher margin.</p></div>
<div class="card"><h4>Economies of scale</h4><p>Unit costs fall with volume: purchasing, distribution, fixed-cost spread (Amazon, Walmart). Better margins and asset utilisation.</p></div>
<div class="card"><h4>Network effects</h4><p>The product gets more valuable as more people use it (LinkedIn). Pricing power and high entry barriers.</p></div>
<div class="card"><h4>Switching costs</h4><p>Leaving is costly or painful (Microsoft Office, SAP, Salesforce). Higher retention and pricing power.</p></div>
</div>
<h2>ROIC = NOPAT margin × capital turns (slides 11–13)</h2>
<div class="eq">ROIC = NOPAT ÷ IC = (NOPAT ÷ Revenue) × (Revenue ÷ IC) = NOPAT margin × Capital turns<small>NOPAT margin: profit on each rupee of sales. Capital turns: sales generated from each rupee invested.</small></div>
<div class="grid2"><div class="card"><h4>Improve margins</h4><p>Higher prices · lower costs · better product mix</p></div><div class="card"><h4>Improve capital turns</h4><p>Less inventory · better utilisation · faster delivery · better distribution · lower working capital</p></div></div>
${def('Moat', 'Whatever protects an advantage from imitation: economies of scale, switching costs, network effects, brand, or simply time.', 'High returns attract competitors. Without a moat, rivals copy the advantage and returns fall back towards WACC.')}
<div class="callout good"><b>ColorCo vs PrimePaint: cost advantage beats a price premium</b>It charges ₹40 a litre less than PrimePaint yet makes ₹15 a litre more, because scale lowers production cost by ₹45 and dealer margin by ₹10. Cost advantage beats a price premium that rivals can copy.</div>
<h2>How each advantage shows up in ROIC (slides 6–10)</h2>
<div class="tw"><table><thead><tr><th>Advantage</th><th>Examples</th><th>Effect on ROIC</th></tr></thead><tbody>
<tr><td>Differentiation</td><td>Apple, Rolex</td><td>Pricing power → higher margin</td></tr>
<tr><td>Economies of scale</td><td>Amazon, Walmart, Costco</td><td>Lower unit cost → higher margin; better asset use → higher capital turns</td></tr>
<tr><td>Network effects</td><td>LinkedIn</td><td>Pricing power and high entry barriers</td></tr>
<tr><td>Switching costs</td><td>Microsoft Office, SAP, Salesforce</td><td>Higher retention and pricing power</td></tr>
<tr><td>Cost leadership</td><td>Costco, Ryanair, Walmart</td><td>Higher margin and often higher capital turns</td></tr></tbody></table></div>
<h2>Which advantages are hardest to copy? (slide 5)</h2>
<p>Network effects and switching costs are usually the hardest: a rival must persuade customers to give up a network or absorb the cost of moving. Scale takes years of volume and capital to match. Cost leadership built on processes is copied slowly. Differentiation based on features or a brand position is the easiest to imitate unless it rests on protected technology or long heritage. In the paint case, a well-funded entrant can match PrimePaint\'s premium product, but not quickly ColorCo\'s 75,000-dealer network, plant utilisation and delivery speed.</p>
<div class="callout brass"><b>Session 4 summary (slide 22)</b>Higher margins plus higher capital turns give higher ROIC. Cost leadership lowers costs and raises margin; differentiation gives pricing power and margin; scale lowers costs and improves distribution.</div>`,
      method: `<h2>Diagnosing a performance gap</h2>
<ol class="steps"><li>ROIC for each firm.</li><li>Split into NOPAT margin and capital turns: which lever explains the gap?</li><li>Use operating data (share, plants, dealers, delivery time, unit costs) to name the advantage behind each lever.</li><li>Per-unit economics: price, cost, channel margin, profit per unit.</li><li>Durability: which advantages can an entrant buy or copy, and which are protected?</li></ol>
<div data-calc="ep"></div>`,
      worked: `<div data-case="s4"></div>`,
      practice: `<div data-case="p_adv"></div>`
    } });
  Q.push({ t: 'advantage', q: 'A firm has NOPAT margin 5% and capital turns 4×. Its ROIC is:', o: ['20%', '9%', '1.25%', '80%'], a: '0', e: 'ROIC = margin × turns = 5% × 4 = 20%.' },
    { t: 'advantage', q: 'Which change raises ROIC through capital turns?', o: ['Cutting inventory days', 'Raising prices', 'Lowering raw material cost', 'Better product mix'], a: '0', e: 'Less inventory lowers invested capital for the same revenue, so revenue ÷ IC rises.' },
    { t: 'advantage', q: 'An entrant can match PrimePaint\'s product and undercut its price by 15%. PrimePaint is vulnerable because:', o: ['Its advantage is a price premium that can be copied, while its costs are higher', 'It has too many dealers', 'Its capital turns are too high', 'It sells too many SKUs'], a: '0', e: 'Differentiation that an entrant can replicate is a weak moat; PrimePaint also carries a ₹45/litre cost disadvantage.' });

  /* ================= 5 UNIT ================= */
  C.p_unit = { id: 'p_unit', title: 'Practice: a meal-kit subscription', src: 'Practice · original case · ₹', brief: '<p>Price ₹2,400 a month; variable cost ₹1,700 a month; monthly churn 10%; CAC ₹4,000. Option 1: improve onboarding so churn falls to 6.25%. Option 2: raise price by ₹200, which raises churn to 11%.</p>',
    qs: [{ q: 'Calculate contribution, lifetime, LTV, LTV/CAC and payback today, then evaluate both options.', mk: '10 marks', thesis: 'Today LTV/CAC is 1.75× (payback 5.7 months of a 10-month life): thin. Retention wins: lifetime 16 months, LTV ₹11,200, 2.8×. The price rise gives 2.05×.',
      work: `Contribution = 2,400 − 1,700 = <b>₹700</b>; lifetime = 1 ÷ 10% = <b>10 months</b>
LTV = 700 × 10 = <b>₹7,000</b>; LTV/CAC = <b>1.75×</b>; payback = 4,000 ÷ 700 = <b>5.7 months</b>
Option 1: lifetime 1 ÷ 6.25% = 16 → LTV 11,200 → <b>2.8×</b>
Option 2: contribution 900; lifetime 1 ÷ 11% = 9.09 → LTV 8,182 → <b>2.05×</b>; payback 4.4 months`, full: ['Lifetime = 1/churn', 'Compares both options on one basis'], trap: ['Uses price instead of contribution'] }] };
  T.push({ id: 'unit', mod: 'm3', n: 5, title: 'Unit economics: is each customer worth it?', src: 'Session 5 deck, LearnFast case; Seminar 3 (Blinkit vs Instamart) and workbook',
    lede: 'Growth creates value only if each extra customer brings in more contribution than it cost to win and serve. Unit economics measure that one customer at a time.',
    side: { f: ['Contribution = Revenue − Variable cost', 'CAC = S&M spend ÷ new customers', 'LTV = contribution × lifetime', 'Payback = CAC ÷ monthly contribution', 'Lifetime ≈ 1 ÷ churn'], k: ['LTV/CAC &gt; 1 pays back; ~3× is healthy', 'Judge a growth plan on marginal CAC', 'Retention and price often beat more acquisition'], t: ['LTV on revenue, not contribution', 'Crore conversion errors in CAC', 'Average vs marginal CAC'] },
    tabs: {
      concept: `<div class="zero"><p class="zl">Start from zero</p><p>A tuition centre spends ₹2,000 on ads and a free trial to sign up each new student. Each student pays ₹1,000 a month and costs ₹400 a month in materials and teacher pay, so the centre keeps ₹600 a month per student. It gets its ₹2,000 back after a little over three months. If students stay a year, each is worth ₹7,200 to the centre. If they leave after two months, every new student loses money. Unit economics is this arithmetic, done one customer at a time.</p><p class="zw"><b>Why this matters in the exam:</b> Unit-economics questions (LearnFast, quick commerce) ask for contribution, CAC, LTV, LTV/CAC and payback, and then which lever to pull: acquisition, retention or price.</p></div>
<p>Company A grows revenue 40%; Company B grows 15%. Which is better? You cannot tell until you know whether each new customer is creating value or destroying it.</p>
${def('Contribution margin', '<code>Revenue − Variable costs</code>, per unit, order or customer: the cash each one adds towards fixed costs and profit.', 'A company can be loss-making overall but have excellent contribution margins: then growth spreads fixed costs and is attractive. With weak contribution, growth makes losses bigger.')}
${def('CAC (customer acquisition cost)', '<code>Total sales & marketing spend ÷ new customers acquired</code>. Includes ad spend, sales salaries and commissions, tools, agency and event costs.', 'Every customer is an investment made up front. The question is always: are we paying too much for growth? Heavy launch discounts in food delivery and quick commerce often bought market share rather than value.')}
${def('LTV (customer lifetime value)', '<code>Contribution per period × customer lifetime</code>, the total contribution expected from a customer. With retention rate r and discount rate d, a discounted version is <code>m × r ÷ (1 + d − r)</code> (course outline, Customer Value).', 'It is the return side of the CAC investment. Because lifetime ≈ 1 ÷ churn, small improvements in retention lengthen lifetime a lot.')}
${def('LTV/CAC and payback', '<code>LTV ÷ CAC</code>: above 1 the customer repays acquisition; around 3× is a common healthy benchmark. <code>Payback = CAC ÷ monthly contribution</code>.', 'LTV/CAC shows the return on acquisition spend; payback shows how long cash is tied up and how exposed you are if customers leave early.')}
<div data-viz="payback"></div>
<h2>Four ways to improve unit economics</h2>
<div class="grid2"><div class="card"><h4>Raise price</h4><p>Lifts contribution on every month of every customer, if churn rises only a little: a test of pricing power.</p></div><div class="card"><h4>Cut variable cost</h4><p>Same effect through cost: rider, packaging, servers, content per user.</p></div><div class="card"><h4>Improve retention</h4><p>Longer lifetime raises LTV without raising CAC.</p></div><div class="card"><h4>Acquire more efficiently</h4><p>Lower CAC; watch marginal CAC, which rises as cheap customers run out.</p></div></div>
<h2>Store economics in quick commerce (Seminar 3)</h2>
<p>Quick commerce adds a fixed-cost layer: a dark store costs the same whether it ships 500 or 2,000 orders a day. Break-even orders = fixed costs ÷ contribution per order. With ₹30 contribution and ₹15 lakh monthly fixed cost, a store needs 50,000 orders a month before it makes a rupee. Blinkit (contribution +5.3%, adjusted profit ₹102 Cr) and Instamart (−0.2%, loss ₹778 Cr) show the difference that a few rupees per order makes at scale.</p>
<h2>Why revenue growth alone tells you nothing (slides 3–6)</h2>
<p>Most people celebrate revenue growth. The better question is whether each new customer creates or destroys value. Growth creates value only when each extra customer generates more profit than the cost of acquiring and serving them.</p>
<h2>Contribution margin and current profit (slides 9–10)</h2>
<p>Would you rather own a company with a 90% contribution margin that is currently loss-making, or one with a 10% contribution margin that is currently profitable? The first may be the better business: each extra sale adds a lot towards fixed costs, so growth leads towards profit. The second may destroy value by growing, because each extra sale adds very little.</p>
<h2>Reading LTV/CAC (slides 15–16)</h2>
<p>Above 1×, a customer repays the cost of acquisition; below 1×, each new customer destroys value. CAC ₹5,000 against LTV ₹50,000 (10×) looks excellent, but check the assumptions behind it (is the lifetime realistic?) and whether the company is spending too little on growth.</p>
<h2>Discount-led acquisition (slide 13)</h2>
<p>Food-delivery and quick-commerce firms first won customers with heavy discounts. Whether that created value depends on whether those customers stayed and paid full price later, or left when the discounts ended. A customer who stays only for discounts is buying market share, not creating value.</p>`,
      method: `<h2>Unit-economics answer sequence</h2>
<ol class="steps"><li>Contribution per customer per period (and margin %).</li><li>CAC, converting crore carefully (₹1 Cr = ₹1,00,00,000).</li><li>Lifetime (given, or 1 ÷ churn) and LTV.</li><li>LTV/CAC and payback; compare with 1× and ~3×.</li><li>For a growth plan, <b>marginal</b> CAC = extra spend ÷ extra customers.</li><li>Compare acquisition, retention and pricing levers on the same basis, add any cost of the lever, recommend, name one metric to track.</li></ol>
<div data-calc="unit"></div>`,
      worked: `<div data-case="s5"></div><div data-case="qcom"></div>`,
      practice: `<div data-case="p_unit"></div>`
    } });
  Q.push({ t: 'unit', q: 'Spend ₹30 Cr wins 25,000 customers. CAC is:', o: ['₹12,000', '₹1,200', '₹1,20,000', '₹833'], a: '0', e: '₹30 Cr = 30,00,00,000; ÷ 25,000 = ₹12,000.' },
    { t: 'unit', q: 'Monthly churn is 5%. Approximate average lifetime:', o: ['20 months', '5 months', '95 months', '12 months'], a: '0', e: 'Lifetime ≈ 1 ÷ churn = 1 ÷ 0.05 = 20 months.' },
    { t: 'unit', q: 'Marketing doubles from ₹60 Cr to ₹120 Cr; customers rise from 50,000 to 80,000. Marginal CAC:', o: ['₹20,000', '₹15,000', '₹12,000', '₹24,000'], a: '0', e: 'Extra ₹60 Cr ÷ extra 30,000 customers = ₹20,000.' });
})();
