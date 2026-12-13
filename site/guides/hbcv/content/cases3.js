/* Seminar cases (Section A & B), laid out as handed out: article title, section headings,
   the article's own exhibit, then the questions in the order the material poses them.
   Numbers from model.py and the seminar workbooks. */
(function () {
  const C = HB.cases;
  const sec = (h, p) => `<h4>${h}</h4><p>${p}</p>`;

  /* ================= Seminar 2 ================= */
  C.paints = {
    id: 'paints', title: 'Same Walls, Different Returns: What Asian Paints and Birla Opus Reveal About Industries and Advantage', src: 'Seminar 2 (Section A & B) · Industry structure and competitive advantage · ₹ crore',
    brief: `<p>Walk into a paint dealer's shop almost anywhere in India and ask for premium interior emulsion: the dealer tints it in minutes from one of two brands. One has been on Indian walls since the 1940s; the other did not exist before 2024. The cans look alike and cost about the same; the businesses behind them do not. The article asks two questions: <b>What makes an industry worth being in? And once you are in, what keeps rivals from taking your profits away?</b></p>
${sec('Why some industries pay better than others', 'Start with the industry: its size and growth, who along the chain (chemical suppliers, factories, dealers, painters) keeps the profit, and Porter\'s Five Forces. When most forces are weak the average firm earns more than its cost of capital, and that attractiveness tempts outsiders to enter. Within an industry a firm wins through lower cost (cost leadership) or something customers pay more for (differentiation), and the advantage lasts only if a moat protects it: scale, switching costs, network effects or time.')}
${sec('The industry: a quiet club with a growing market', 'Decorative paint is worth about ₹72,000–80,000 crore and grows 8–10% a year on housing and incomes. For decades it was run by Asian Paints, Berger, Kansai Nerolac and Dulux. A household picks a brand perhaps once every five or six years, usually on the painter\'s or dealer\'s advice; each shop must stock thousands of shades, several can sizes and a tinting machine. Raw materials (titanium dioxide, petrochemicals) swing in price; in FY26 they rose 20–25%. In January 2024 the Aditya Birla Group launched Birla Opus; JSW Paints then agreed to buy AkzoNobel\'s Indian business (Dulux).')}
${sec('Asian Paints: the leader everyone knows', 'Founded in 1942, it holds roughly half of decorative sales (about 59% in 2023) through 169,000+ outlets, many with its tinting machines kept stocked by a long-refined forecasting and replenishment system. Pre-tax return on capital employed was about 42% in FY15, 38% in FY24, then about 26% in FY25 and FY26. FY26 revenue rose 5% to ₹35,584 crore; net profit ₹4,325 crore. Volumes have since recovered, and the Competition Commission of India is investigating whether it pressured dealers not to stock rivals.')}
${sec('Birla Opus: buying a way in', 'Grasim built at full scale from day one: about ₹9,700 crore on six plants with 1,332 million litres of capacity, about a quarter of the organised industry. It offered dealers higher margins and better terms, courted contractors and painters, sponsored cricket and ran a 10% discount scheme. Within two years it reached 8,000+ towns and about 10% revenue share (March 2026, company estimate); revenue doubled in FY26, about 65% from premium products. It lost roughly ₹300 crore before tax each quarter in FY26. Management\'s priority: become No. 2 and reach ₹10,000 crore of revenue, then focus on profit.')}
<p><small>Exhibit notes from the article: financial years end in March; figures rounded; Birla Opus does not report standalone accounts, so its figures come from Grasim disclosures and estimates.</small></p>`,
    ex: [
      { t: 'EXHIBIT | Two positions at a glance', head: ['', 'Asian Paints', 'Birla Opus'], rows: [
        ['Position', 'Market leader since the 1960s', 'New entrant, launched January 2024'],
        ['Owner', 'Listed; promoter families', 'Grasim Industries (Aditya Birla Group)'],
        ['Share of decorative paint sales', 'About half (about 59% in 2023)', 'About 10% (March 2026, company estimate)'],
        ['Latest full year', 'FY26 revenue ₹35,584 crore; net profit ₹4,325 crore', 'FY26 revenue doubled; pre-tax loss about ₹300 crore a quarter'],
        ['Capacity', 'About 2.9 million kilolitres, 26 plants worldwide', '1,332 million litres, 6 plants in India'],
        ['Reach', '169,000+ retail outlets', '8,000+ towns'],
        ['Pre-tax return on capital employed', '42% (FY15), 38% (FY24), 26% (FY26)', 'Negative'],
        ['How it competes', 'Availability, service, brand, new products', 'Dealer and contractor incentives, 10% discount scheme, premium range'],
        ['What it costs to grow', 'New outlets, products and adjacent categories', 'Filling new plants, paying the channel to switch'],
        ['Worth knowing', 'Under a competition investigation over dealer practices', 'Aims to be No. 2 with ₹10,000 crore revenue before focusing on profit']] }
    ],
    qs: [
      { q: '<b>What the paint war tests, question 1.</b> How much of the old industry\'s attraction came from the market itself, and how much from the absence of serious rivals?', mk: 'discussion',
        thesis: 'Mostly from the absence of serious rivals. The market grew 8–10% a year before and after 2024, yet the leader\'s pre-tax ROCE fell from 38% to 26% within two years of a well-funded entrant arriving.',
        interp: `<ul><li><b>The market itself:</b> steady 8–10% growth, buyers who choose rarely and on a painter's advice (weak buyer power), and a product sold through a complex tinting and stocking system.</li><li><b>The missing rivals:</b> four incumbents for decades; entry looked expensive because of the dealer network and replenishment system.</li><li><b>Evidence:</b> demand did not collapse after 2024, but returns did once rivalry rose. That points to industry structure (rivalry and entry), not market size, as the source of the old returns.</li><li>Attractive returns are themselves the signal that invites entry.</li></ul>`,
        full: ['Separates market growth from industry structure', 'Uses the ROCE path (42% → 38% → 26%) as evidence', 'Names rivalry and threat of entry as the forces that changed'], trap: ['Treats market size as attractiveness', 'Lists all five forces without saying which changed'] },
      { q: '<b>Question 2.</b> Which of Asian Paints\' advantages are about cost, which are about being different, and which can a rich newcomer simply buy?', mk: 'discussion',
        thesis: 'Plants, capacity and advertising are buyable (Birla matched them in two years). Harder to buy are the dealer network with tinting machines, the forecasting and replenishment system, and painter relationships.',
        interp: `<div class="tw"><table><thead><tr><th>Advantage</th><th>Type</th><th>Can a newcomer buy it?</th></tr></thead><tbody><tr><td>Scale in procurement and plants</td><td>Cost</td><td>Partly: capex buys capacity, but filling it needs volume</td></tr><tr><td>169,000 outlets with tinting machines</td><td>Cost and switching costs at the dealer</td><td>Slowly: dealers must be paid to switch</td></tr><tr><td>Forecasting and replenishment system</td><td>Cost (capital turns: less stock, fewer stock-outs)</td><td>Hard: learned over years</td></tr><tr><td>Brand and new products (about 16% of FY26 sales)</td><td>Being different</td><td>Partly: advertising and sponsorship can be bought</td></tr></tbody></table></div>`,
        full: ['Classifies each advantage as cost or differentiation', 'Distinguishes buyable from hard-to-copy'], trap: ['"Brand" as the only moat'] },
      { q: '<b>Question 3.</b> Where in the chain do switching costs and network effects really sit: with the household, the painter or the dealer?', mk: 'discussion',
        thesis: 'With the dealer and the painter, not the household. The household buys every five or six years on advice; the painter recommends what the dealer stocks and can tint.',
        interp: `<p>That is why Birla Opus attacks through dealer margins, payment terms and contractor schemes, and why the competition investigation concerns dealer practices. A dealer who has a tinting machine, stock and credit terms with one brand faces real switching costs; a dense dealer network that painters rely on works like a network effect.</p>`,
        full: ['Locates switching costs in the channel with case evidence'], trap: ['Assumes consumer loyalty drives share'] },
      { q: '<b>Question 4.</b> And when the discounts end, who will be left with the profit?', mk: 'discussion',
        thesis: 'Probably a still-concentrated industry earning lower returns than before: Asian Paints keeps the largest share at lower ROCE; Birla Opus must reach scale before the discounts stop, or its ₹9,700 crore will not earn its cost of capital.',
        interp: `<ul><li><b>Asian Paints:</b> defend the channel (service, availability, painter programmes) rather than match discounts across the board; push premium and new products; protect capital turns.</li><li><b>Birla Opus:</b> roughly ₹1,200 crore of annual pre-tax losses on about ₹9,700 crore of capex is value destroyed today; the bet is that No. 2 scale brings utilisation and margin. Track plant utilisation, dealer retention after incentives end, premium mix.</li><li>The article's last line: a market's size is a reasonable place to start judging an industry, and a poor place to stop.</li></ul>`,
        full: ['Describes the end-state industry structure', 'One action and one KPI per player'], trap: ['Declares a winner without economics'] }
    ]
  };

  /* ================= Seminar 3 ================= */
  C.qcom = {
    id: 'qcom', title: 'Same Basket, Different Bill', src: 'Seminar 3 (Section A & B) and the Seminar 3 workbook · Unit economics and pricing · ₹',
    brief: `<p>It is 11 p.m., the study group is three cases behind, and someone orders Maggi, chips and cold drinks. Blinkit and Swiggy Instamart deliver much the same basket at much the same price, yet one made an operating profit in April–June 2026 and the other lost ₹778 crore. The article asks: <b>How much does a single order, or a single customer, really earn? And how much can a company charge before customers walk away?</b></p>
${sec('Why some orders pay better than others', 'The platform earns a margin on products, fees from the customer and advertising from brands; it pays the rider, pickers and packers, packaging and any discount. What is left is contribution. Dark-store rent, staff and refrigeration are fixed. Winning a customer costs CAC; what they bring over all future orders is LTV; the months to earn back CAC is the payback period. On price: cost-based, competitor-based or value-based pricing; the ceiling is willingness to pay; price elasticity measures how orders fall when prices rise; discounting wins customers but comes straight off contribution.')}
${sec('The industry: a crowded race against the clock', 'Quick commerce sold about ₹1.15 lakh crore in FY26 (about 1% of Indian retail), roughly doubling each year, with 40–44 million monthly users; Google and Redseer expect five- to seven-fold growth by FY31. Blinkit holds roughly half the market, Instamart and Zepto about a fifth to a quarter each; Flipkart Minutes and Amazon Now are expanding fast.')}
${sec('Blinkit: scale first, then the margin', 'Blinkit (owned by Eternal) ran 2,443 dark stores at end-June 2026. Orders worth ₹17,132 crore after discounts (+86%); it owns most stock, so revenue was ₹15,664 crore; gross margin rose from 23.6% to 27.5% of order value. Contribution ₹907 crore (5.3%); adjusted operating profit ₹102 crore (0.6%), target 6%. A new store now costs about ₹2.5 crore; a mature store should handle about ₹11 lakh of orders a day.')}
${sec('Swiggy Instamart: charging more, chasing less', 'At its worst (January–March 2025) it lost 5.6 paise per rupee of orders before any store or head-office cost. It raised platform fees, sold more advertising, pushed bigger baskets (revenue per order ₹83 → ₹108) and stopped chasing about 4 million loss-making customers. April–June 2026: orders ₹7,907 crore before discounts (+40%), 1,171 stores, basket about ₹690, contribution −0.2%, loss ₹778 crore. It needs about ₹30 more contribution per order and two to three times today\'s volume to break even.')}`,
    ex: [
      { t: 'EXHIBIT | Two positions at a glance', head: ['', 'Blinkit', 'Swiggy Instamart'], rows: [
        ['Position', 'Market leader', 'Challenger'], ['Owner', 'Eternal (formerly Zomato)', 'Swiggy'],
        ['Share of quick commerce', 'Roughly half (industry estimates)', 'About a fifth to a quarter (industry estimates)'],
        ['Orders in April–June 2026', '₹17,132 crore after discounts, up 86%', '₹7,907 crore before discounts, up 40%'],
        ['Dark stores', '2,443', '1,171'], ['Contribution margin', '+5.3% of order value', '−0.2% of order value'],
        ['Adjusted operating result', 'Profit of ₹102 crore', 'Loss of ₹778 crore'],
        ['How it earns more per order', 'Owns its stock and keeps the full product margin', 'Higher fees, more advertising, bigger baskets'],
        ['What it costs to grow', 'New stores at about ₹2.5 crore each', 'About ₹30 more per order and two to three times today\'s volume'],
        ['Worth knowing', 'Long-term target of 6% operating margin; now 0.6%', 'Will let contribution dip to −1% to fund growth']] },
      { t: 'Seminar 3 workbook · Inputs: one ₹500 order', head: ['Item', 'Value (₹)'], rows: [['Basket value (what the customer buys)', '500'], ['Margin on products', '90'], ['Platform fee (paid by customer)', '5'], ['Other customer fees (handling, small cart)', '10'], ['Advertising from brands, per order', '15'], ['Rider cost', '45'], ['Picking and packing', '15'], ['Packaging and payment charges', '10'], ['Discount given', '20']] },
      { t: 'Inputs: one dark store', head: ['Item', 'Value'], rows: [['Fixed costs a month (rent, staff, power)', '₹15,00,000'], ['Orders a day', '2,000'], ['Days in a month', '30'], ['Cost to open the store', '₹2,50,00,000']] },
      { t: 'Inputs: one customer', head: ['Item', 'Value'], rows: [['Customer acquisition cost (CAC)', '₹400'], ['Orders a month', '4'], ['Months the customer stays', '18'], ['Extra discount needed to keep a discount-conscious customer', '₹20']] },
      { t: 'Inputs: pricing', head: ['Item', 'Value'], rows: [['New platform fee', '₹15'], ['Share of orders lost after the fee rise', '10%'], ['Customer\'s willingness to pay for 10-minute delivery (all fees)', '₹40']] }
    ],
    qs: [
      { q: '<b>Step 1: Contribution margin.</b> Calculate revenue per order, variable costs per order, contribution per order and contribution margin (% of basket).', mk: 'workbook',
        thesis: 'Each order contributes ₹30, 6% of the basket, comparable to Blinkit\'s 5.3% and well above Instamart\'s −0.2%.',
        work: `Revenue per order = product margin + fees + advertising = 90 + 5 + 10 + 15 = <b>₹120</b>
Variable costs     = rider + picking + packaging + discount = 45 + 15 + 10 + 20 = <b>₹90</b>
Contribution       = 120 − 90 = <b>₹30</b>
Contribution margin = 30 ÷ 500 = <b>6.0%</b>`,
        full: ['Counts advertising and fees as revenue', 'Counts the discount as a variable cost'], trap: ['Uses the ₹500 basket as revenue'] },
      { q: '<b>Step 2: Fixed vs. variable costs at the store.</b> Calculate orders a month, total contribution, break-even orders (a month and a day), store profit a month and store payback.', mk: 'workbook',
        thesis: 'Break-even is 50,000 orders a month (about 1,667 a day). At 2,000 a day the store earns ₹3 lakh a month, so the ₹2.5 crore store takes about 83 months to pay back.',
        work: `Orders a month = 2,000 × 30 = 60,000
Total contribution = 60,000 × 30 = ₹18,00,000
Break-even = 15,00,000 ÷ 30 = <b>50,000 orders a month</b> = 1,666.7 a day
Store profit = 18,00,000 − 15,00,000 = <b>₹3,00,000 a month</b>
Store payback = 2,50,00,000 ÷ 3,00,000 = <b>83.3 months</b>`,
        interp: `<p>The workbook's note: this is why 6% contribution may not be enough. Dark stores are fixed-cost boxes, so volume per store decides profit.</p>`, full: ['Separates fixed from variable', 'Store payback in months'], trap: ['Treats rider cost as fixed'] },
      { q: '<b>Step 3: CAC, LTV and payback for one customer.</b> Calculate monthly contribution, payback, LTV and LTV ÷ CAC; then repeat with the extra ₹20 discount.', mk: 'workbook',
        thesis: 'A normal customer pays back in 3.3 months with LTV/CAC 5.4×. With the extra ₹20 discount, contribution falls to ₹10 an order: payback 10 months, LTV/CAC 1.8×.',
        work: `Monthly contribution = 4 × 30 = ₹120 → payback = 400 ÷ 120 = <b>3.3 months</b>
LTV = 120 × 18 = <b>₹2,160</b>;  LTV ÷ CAC = 2,160 ÷ 400 = <b>5.4×</b> (above the 3× rule of thumb)
With extra discount: contribution 30 − 20 = ₹10 → ₹40 a month
Payback = 400 ÷ 40 = <b>10 months</b>;  LTV = 40 × 18 = ₹720;  LTV ÷ CAC = <b>1.8×</b>`,
        interp: `<p>Discounting comes straight off contribution, on every order.</p>`, full: ['Applies the discount to every order'], trap: ['Applies the discount only to the first order'] },
      { q: '<b>Step 4: Value-based pricing and willingness to pay.</b> Calculate fees charged today and customer surplus, then the same after the fee rise. Is the fee rise worth it if 10% of orders are lost?', mk: 'workbook',
        thesis: 'Yes. Fees rise from ₹15 to ₹25, customer surplus falls from ₹25 to ₹15 but stays positive, and contribution per original order rises from ₹30 to ₹36 even after losing 10% of orders. The rise pays unless more than 25% of orders are lost.',
        work: `Fees today = 5 + 10 = ₹15;  surplus = 40 − 15 = <b>₹25</b>
Fees after = 15 + 10 = ₹25;  surplus = 40 − 25 = <b>₹15</b> (still below willingness to pay)
New contribution = 30 + 10 = ₹40;  at 10% loss: 40 × 0.9 = <b>₹36</b> per original order
Break-even order loss = 1 − 30 ÷ 40 = <b>25%</b>`,
        full: ['Customer surplus before and after', 'Break-even volume loss'], trap: ['Compares the fee only with cost'] },
      { q: '<b>What the ten-minute war tests.</b> How much of each company\'s improvement came from customers paying more, and how much from brands paying for space on the screen? Is the right price for ten minutes set by what delivery costs, by what rivals charge, or by what a hungry study group would pay at 11 p.m.? Would those customers keep paying higher fees if Flipkart or Amazon started handing out discounts? And is a customer who only stays for the discount really a customer at all?', mk: 'discussion',
        thesis: 'Both companies improved per-order economics more than prices: Instamart through fees, advertising and bigger baskets (revenue per order ₹83 → ₹108); Blinkit through owning stock (gross margin 23.6% → 27.5%). The right price is value-based, capped by willingness to pay and by rivals\' discounting; a customer who stays only for a discount has near-zero or negative contribution.',
        interp: `<ul><li><b>Customers vs brands:</b> advertising is a large, growing share of revenue per order, so part of the gain is brands paying, which depends on traffic staying high.</li><li><b>How to price ten minutes:</b> cost sets the floor, rivals set the reference, willingness to pay sets the ceiling; the workbook shows ₹15 of surplus left after a ₹10 fee rise.</li><li><b>New entrants:</b> deep-pocketed discounting raises elasticity and squeezes surplus; fee rises become riskier.</li><li><b>Discount-only customers:</b> at ₹10 contribution an order, LTV/CAC is 1.8×; Instamart stopped serving about 4 million such customers.</li></ul>`,
        full: ['Answers each of the four questions', 'Uses workbook numbers as evidence'], trap: ['Declares a winner on size alone'] }
    ],
    theatre: [
      { cap: 'What the platform earns on a ₹500 basket: product margin, fees and advertising.', lit: [[1, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1]], l: [['Step 1', 'h'], ['Revenue per order = 90 + 5 + 10 + 15 = ₹120']] },
      { cap: 'What each order costs to deliver.', lit: [[1, 5, 1], [1, 6, 1], [1, 7, 1], [1, 8, 1]], l: [['Variable cost = 45 + 15 + 10 + 20 = ₹90'], ['Contribution = ₹30 (6% of basket)', 'v']] },
      { cap: 'The store: fixed costs need volume.', lit: [[2, 0, 1], [2, 1, 1], [2, 2, 1], [2, 3, 1]], l: [['Step 2', 'h'], ['Break-even = 15 lakh ÷ 30 = 50,000 a month'], ['Profit ₹3 lakh a month → payback 83 months', 'x']] },
      { cap: 'The customer: CAC against monthly contribution.', lit: [[3, 0, 1], [3, 1, 1], [3, 2, 1]], l: [['Step 3', 'h'], ['Payback 3.3 months; LTV/CAC 5.4×', 'v']] },
      { cap: 'A ₹20 discount to keep them comes off every order.', lit: [[3, 3, 1]], l: [['Payback 10 months; LTV/CAC 1.8×', 'x']] },
      { cap: 'Step 4: the fee rise pays unless more than a quarter of orders are lost.', lit: [[4, 0, 1], [4, 1, 1], [4, 2, 1]], l: [['Step 4', 'h'], ['Surplus ₹25 → ₹15; at 10% loss ₹36 per order', 'v']] }
    ]
  };

  /* ================= Eternal ================= */
  C.eternal = {
    id: 'eternal', title: 'Eternal: Exploring ways to grow', src: 'Seminar (Section A & B) · From putting restaurant menus online to ten-minute groceries, movie tickets and an AI assistant · ₹ crore',
    brief: `<p>Eternal (Zomato until February 2025) sent its shareholder letter on 21 October 2026. It now runs Zomato (food delivery), Blinkit (quick commerce), District (going out) and Hyperpure (restaurant supplies). In the September 2026 quarter the group's revenue was ₹24,138 crore, up 78%, with net profit of ₹125 crore. The letter opened with dark.ai, a privacy-focused AI assistant.</p>
${sec('Four paths to growth', 'Igor Ansoff (1957): every growth move answers two questions: are we selling an existing product or a new one, and to existing customers or new ones? Risk climbs the further a company moves from what it knows. Judge each path on five criteria: expected profitability, capital requirements, strategic fit, risk and the ability to sustain a competitive advantage.')}
${sec('The core: more food, for more people', 'Food delivery began in March 2015; Uber Eats India was bought in January 2020. In the September 2026 quarter food order value rose 21.5% to ₹11,445 crore and monthly ordering users rose 16% to 28 million, many outside the top eight cities. Food delivery is about 16% of group revenue and has been a steady earner.')}
${sec('New things for the same customers', 'Legends (2022) shipped famous dishes between cities and closed after two years without product-market fit; Xtreme (parcels) also shut. Bistro (10-minute fresh meals via Blinkit) and Nugget (AI support software) are running; smaller new businesses earned ₹132 crore in the quarter. Blinkit widened its range in Delhi NCR from about 80,000 to 100,000 items.')}
${sec('Same idea, new places', 'Listings in 20+ countries by 2015 and the Urbanspoon purchase were wound down; UAE delivery was sold to Talabat in 2019; by early 2024 more than ten overseas subsidiaries were liquidated. Now Blinkit is expanding into smaller Indian cities: 2,751 stores in September 2026, 3,500+ expected by March 2027 and about 5,000 by March 2028. New small-city stores reach about 1,000 orders a day as fast as metro stores, with average orders at 85–90% of metro. District opened in the UAE in 2025.')}
${sec('Unfamiliar ground', 'Blinkit (formerly Grofers) was bought in 2022 for about $568 million in shares: a far heavier business needing warehouses, dark stores and stock. It lost money for years; in the September 2026 quarter it earned ₹184 crore of EBITDA on ₹19,152 crore revenue (about 79% of the group) and owns 90–95% of what it sells. Hyperpure serves about 85,000 restaurants (from 62,000). District came from Paytm\'s ticketing business, bought for ₹2,048 crore in August 2024; its order value grew 58% to ₹3,259 crore but it lost ₹64 crore and targets break-even within four to six quarters of January 2026.')}
${sec('A zero-one bet, and a bet kept outside', 'dark.ai runs fine-tuned open-weight models on Eternal\'s servers with end-to-end encryption, aimed at "power users" (founders, researchers, enterprises, governments). There is no price or launch date and no outside check of its privacy claims; one brokerage expects modest initial capital. The CFO calls it a "zero one bet". Separately, Deepinder Goyal kept Temple, a brain blood-flow wearable that raised $54 million, outside Eternal by design.')}`,
    ex: [
      { t: 'Ansoff\'s four paths, as set out in the case', head: ['', 'Existing products', 'New products'], rows: [
        ['Existing customers or markets', 'Market penetration: sell more of what you sell to the customers you have (share, distribution, frequency, retention). Usually the lowest risk. How can we get more from what we already do well?', 'Product development: sell new products to existing customers (launches, extensions, adjacent categories). Uses customer relationships but needs innovation. What else can we sell to our current customers?'],
        ['New customers or markets', 'Market development: take existing products to new segments, geographies or channels. Who else might value what we already offer?', 'Diversification: sell new products to new customers, often in a new industry. The greatest potential and usually the greatest risk. Where else can we compete?']] }
    ],
    qs: [
      { q: '<b>Four paths to growth.</b> Every growth move answers two questions: are we selling an existing product or a new one, and to existing customers or new ones? Place each of Eternal\'s moves on Ansoff\'s matrix.', mk: 'discussion',
        thesis: 'Penetration: food delivery reaching first-time and price-sensitive users. Product development: Legends (closed), Xtreme (closed), Bistro, a wider Blinkit range. Market development: overseas listings (wound down), Blinkit in smaller cities, District in the UAE. Diversification: Blinkit (acquired), District (Paytm ticketing), dark.ai; Hyperpure sits between product development and diversification.',
        interp: `<p>Hyperpure sells new products (ingredients) to customers Zomato already knows (restaurants on the platform), so it can be argued as product development; say which you choose and why.</p>`,
        full: ['Places every move named in the case', 'Justifies borderline cases'], trap: ['Puts Blinkit under penetration'] },
      { q: '<b>Weighing the moves.</b> Ansoff\'s matrix tells you what kind of growth a move is, not whether it is worth making. Judge Eternal\'s moves on the five criteria: expected profitability, capital requirements, strategic fit, risk, and the ability to sustain a competitive advantage.', mk: 'discussion',
        thesis: 'The moves that built on Eternal\'s delivery network and existing users (Blinkit, Bistro, Hyperpure) score best on fit and advantage; dark.ai scores weakest on fit and advantage, which is why management calls it a zero-one bet.',
        interp: `<ul><li><b>Expected profitability:</b> food delivery is 16% of revenue but reliably profitable; Blinkit is 79% of revenue and only just EBITDA-positive (₹184 crore); District grew 58% and still lost ₹64 crore.</li><li><b>Capital requirements:</b> quick commerce is heavy (2,751 stores → ~5,000 by March 2028); District cost ₹2,048 crore up front; dark.ai is expected to need modest capital at first.</li><li><b>Strategic fit:</b> Blinkit and Bistro use the delivery network and app users; Hyperpure serves the same restaurants; dark.ai shares little.</li><li><b>Risk:</b> Legends and the overseas push were closed; District is seen as more exposed to AI shopping agents; dark.ai will go global or be shut.</li><li><b>Sustainable advantage:</b> real-time coordination of stores, stock and riders is hard to copy, and owning 90–95% of stock is a hedge against AI shopping agents; a chatbot has no such physical base.</li></ul>`,
        full: ['Each criterion with case evidence'], trap: ['Judges only on revenue growth'] },
      { q: '<b>Choosing the next move.</b> Of all the places Eternal could grow next, which will create the most value, and which will simply add revenue?', mk: 'discussion',
        thesis: 'Most value: deepen Blinkit through market development into smaller cities and a wider range, releasing capital store by store only where new stores reach mature order volumes. Likely to add revenue without matching value: District (loss-making, exposed to AI agents) and dark.ai unless it is staged with clear stop rules.',
        interp: `<p>The test is incremental return on new capital: new small-city stores reaching about 1,000 orders a day with baskets at 85–90% of metro is the evidence to watch. KPIs: orders per store per day, contribution margin, store payback, CAC payback by city tier. The best move is the one that creates the most value, which is not always the one that adds the most revenue.</p>`, full: ['A clear choice tested on value with KPIs'], trap: ['Chooses dark.ai for its upside without staging'] }
    ]
  };

  /* ================= Vayu Motors ================= */
  C.vayu = {
    id: 'vayu', title: 'Vayu Motors: Betting on the Future, Measuring the Present', src: 'Seminar pre-read (Section A & B) and Vayu_Motors_Formula_Walkthrough workbook · Innovation and measuring value · ₹ crore',
    brief: `${sec('A good year, on paper', 'March 2026: Vayu Motors, a Pune maker of petrol scooters and motorcycles, grew revenue 9% to ₹6,000 crore and net profit 15% to ₹450 crore. CEO Arjun Rao called it the best year in a decade. Independent director Kavita Menon noted the share price had moved only modestly in five years while a loss-making electric start-up was now worth more than Vayu. She asked: <b>Was Vayu actually creating value for its shareholders? And was it investing enough in the kind of business that might one day replace its own?</b> Strategy head Neha Kulkarni was asked to answer both.')}
${sec('The core business', 'About 1.1 million vehicles a year (mostly 110cc and 125cc petrol scooters) through 1,400 dealers in north and west India. NOPAT ₹480 crore on invested capital ₹4,000 crore; WACC 11%. Dealer inventory rose from 45 to 60 days in two years; electric vehicles were 2% of unit sales vs 12% at rival Prakash Auto; recent sales were won through discounts and dealer incentives.')}
${sec('The disruptor that started small', 'Zipp Electric (founded 2018) began with delivery fleets riding 100+ km a day, who cared about running cost more than styling. Vayu looked at the fleet market and passed: small orders, thin margins. By 2026 Zipp sold about 150,000 scooters a year, still at a loss, and was launching commuter models.')}
${sec('₹120 crore and three ideas', 'Each idea is judged on total NOPAT over a five-year life, undiscounted, against the initial investment. <b>Vayu 125 Neo</b>: refreshed petrol scooter, 15% better fuel efficiency, existing plants and dealers; ₹40 crore; 80% chance of ₹70 crore total NOPAT, else written off. <b>Vayu Fleet</b>: electric scooter for delivery fleets, leased via a financing partner, new battery supplier and sales team; ₹50 crore; three scenarios (table). <b>SwapGrid</b>: battery-swapping stations, earning per swap; full rollout ₹60 crore; 25% chance of ₹200 crore total NOPAT, else written off. The three together cost ₹150 crore. Neha\'s draft: fund Neo (₹40 crore) and Fleet (₹50 crore) in full, and a ₹15 crore SwapGrid pilot in one city for nine months, leaving ₹15 crore unallocated. Pilot hypothesis: riders will pay per swap if a station is within two kilometres of where they work. Scale trigger: at least 20,000 swaps a week with stations 60% utilised. 30% chance the pilot meets its milestones; then the remaining ₹45 crore needs separate board approval, with a 70% chance of success and the same ₹200 crore NOPAT; otherwise stop and lose ₹15 crore. The head of sales wants the spare ₹15 crore spent marketing Neo; the company\'s informal guideline is roughly 70% core, 20% adjacent, 10% transformational.')}
${sec('How Vayu compares', 'Peers for the same year: Prakash Auto (larger petrol maker that moved into electric earlier), Zipp Electric (the start-up) and Shakti Components (motors and battery packs for EV makers, including Zipp). Each faces a different cost of capital. Operating signals: Prakash dealers hold about 35 days of inventory and its electric models are profitable; Zipp sells 60% of scooters to fleets and loses about 2% of fleet customers a month; Shakti\'s order book from EV makers grew 40% and it signed a supply deal with Prakash.')}`,
    ex: [
      { t: 'Vayu Fleet scenarios', head: ['Vayu Fleet scenario', 'Probability', 'Total NOPAT over 5 years'], rows: [['Upside: fleets switch quickly', '30%', '₹110 crore'], ['Base: steady adoption', '50%', '₹65 crore'], ['Downside: fleets stay with rivals', '20%', '₹20 crore']] },
      { t: 'How Vayu compares (₹ crore unless stated)', head: ['₹ crore unless stated', 'Vayu Motors', 'Prakash Auto', 'Zipp Electric', 'Shakti Components'], rows: [['Revenue', '6,000', '9,000', '1,500', '3,000'], ['NOPAT', '480', '1,080', '(60)', '450'], ['Invested capital', '4,000', '4,500', '1,200', '1,500'], ['WACC', '11%', '11%', '14%', '12%'], ['Net profit', '450', '1,100', '(90)', '430'], ['EBITDA', '875', '1,750', '(40)', '640'], ['Market capitalisation', '6,300', '22,000', '7,200', '10,750'], ['Net debt (net cash in brackets)', '700', '(1,000)', '300', '400'], ['Share price five years ago (₹)', '400', '1,000', '100', '200'], ['Share price today (₹)', '520', '1,800', '320', '480'], ['Dividends per share over five years (₹)', '40', '150', '0', '20']] }
    ],
    qs: [
      { q: '<b>The meeting ahead, question 1.</b> Which of the three ideas should Vayu fund, and how: whether in full, in stages, or not at all? <span class="mk">(Worked Example A, parts 1–4)</span>', mk: 'seminar',
        thesis: 'Fund Neo (EV ₹16 crore) and Vayu Fleet (EV ₹19.5 crore) in full, and stage SwapGrid: −₹10 crore as a full bet but +₹13.5 crore as a pilot, an option value of ₹23.5 crore. The draft portfolio has total EV ₹49 crore on ₹105 crore allocated.',
        work: `<b>1. Vayu 125 Neo (core): success / write-off</b>
Probability of failure = 1 − 0.8 = 0.2
Net value if successful = 70 − 40 = 30;  if it fails = −40
EV = 0.8 × 30 + 0.2 × (−40) = <b>₹16 crore</b>
Break-even probability = 40 ÷ 70 = <b>57.1%</b>

<b>2. Vayu Fleet (adjacent): scenario analysis</b>
Net value: upside 110 − 50 = 60; base 65 − 50 = 15; downside 20 − 50 = −30
Weighted: 0.3 × 60 = 18; 0.5 × 15 = 7.5; 0.2 × (−30) = −6  (probabilities add to 1)
EV = <b>₹19.5 crore</b>;  worst case −30;  probability of losing money 20%

<b>3. SwapGrid (transformational): full commitment vs staged pilot</b>
EV (full) = 0.25 × (200 − 60) + 0.75 × (−60) = <b>−₹10 crore</b>
Stage-2 EV = 0.7 × (200 − 45) + 0.3 × (−45) = <b>₹95 crore</b>
Staged EV = −15 + 0.3 × 95 = <b>+₹13.5 crore</b>
Option value of staging = 13.5 − (−10) = <b>₹23.5 crore</b>

<b>4. Neha's draft portfolio</b>
Core 40 (38.1% vs 70%) · Adjacent 50 (47.6% vs 20%) · Transformational 15 (14.3% vs 10%)
Total allocated 105 of 120; unallocated 15
Total EV = 16 + 19.5 + 13.5 = <b>₹49 crore</b>`,
        interp: `<p>Staging turns a value-destroying bet into a value-creating one because Vayu can stop after the pilot. The draft is heavier on adjacent than the 70/20/10 guideline, which is defensible given Vayu's exposure to electric disruption (2% EV mix vs 12% at Prakash). The workbook notes 70/20/10 is an illustrative heuristic, not a rule. The spare ₹15 crore is better held for a second pilot or Fleet scale-up than spent marketing Neo, since the core is the business being disrupted.</p>`,
        full: ['All four workbook parts with net values and EV', 'Option value of staging', 'Portfolio shares vs the heuristic, with a view'], trap: ['Rejects SwapGrid on the full-bet EV', 'Adds the pilot cost twice'] },
      { q: '<b>The meeting ahead, question 2.</b> What does the benchmark say about whether Vayu is creating value for its shareholders, and what does the market expect from each of the four companies? <span class="mk">(Worked Example B: four-company benchmark)</span>', mk: 'seminar',
        thesis: 'Vayu barely creates value: ROIC 12% vs WACC 11% (economic profit ₹40 crore) and the lowest TSR (7.0%). Prakash (EP ₹585 crore) and Shakti (₹270 crore) create far more; Zipp destroys ₹228 crore yet is valued at 5× revenue because the market prices its future.',
        work: `Measure                Vayu     Prakash   Zipp      Shakti
ROIC                   12%      24%       −5%       30%
NOPAT margin           8%       12%       −4%       15%
Capital turns          1.5×     2.0×      1.25×     2.0×
Spread (ROIC − WACC)   +1%      +13%      −19%      +18%
Economic profit        <b>40</b>       <b>585</b>       <b>−228</b>      <b>270</b>
5-yr annualised TSR    7.0%     14.3%     26.2%     20.1%
P/E                    14×      20×       n/m       25×
Enterprise value       7,000    21,000    7,500     11,150
EV/EBITDA              8.0×     12.0×     n/m       17.4×
EV/Revenue             1.17×    2.33×     5.00×     3.72×
Rank by ROIC           3        2         4         1
Rank by EP             3        1         4         2
Rank by TSR            4        3         1         2
TSR = ((Price today + Dividends per share) ÷ Price 5 years ago)^(1/5) − 1;  EV = market cap + net debt`,
        interp: `<ul><li>A 15% rise in profit does not answer Kavita's question: ROIC is only one point above WACC.</li><li>Market signals: Vayu's low multiples imply investors expect its petrol franchise to shrink; Zipp's 5× EV/revenue prices disruption; Shakti, a supplier to the transition, trades at 17.4× EBITDA.</li><li>KPIs for Vayu: dealer inventory days (45 → 60, a capital-turns warning), EV share of units (2% vs 12%), discount and incentive spend per vehicle (margin).</li></ul>`,
        full: ['Correct TSR with dividends', 'Uses each company\'s own WACC', 'Reads multiples as expectations', 'Compares the three rankings'], trap: ['Concludes Vayu is fine because profit rose', 'Computes a P/E for a loss-maker'] }
    ]
  };

  /* ================= Kaveri ================= */
  C.kaveri = {
    id: 'kaveri', title: 'Kaveri Home Appliances', src: 'Seminar (Section A & B) · Kaveri_Excel_Walkthrough workbook, Steps 1–4 · ₹ crore',
    brief: `<p>Kaveri Home Appliances is an illustrative company; all figures come from the case. It has two businesses, Kitchen Appliances and Cooling, with the same revenue. Tax is 25% and WACC 10% for the whole company. The workbook takes you through four steps, one per question.</p>`,
    ex: [
      { t: 'Case data (Exhibit 1)', head: ['₹ crore, FY26', 'Kitchen Appliances', 'Cooling', 'Group'], rows: [['Revenue', '4,000', '4,000', '8,000'], ['EBIT', '600', '200', '800'], ['Invested capital', '2,000', '3,000', '5,000'], ['Tax rate', '25%', '25%', '25%'], ['WACC', '10%', '10%', '10%']] },
      { t: 'Case data (Exhibit 2)', head: ['₹ crore', 'Kitchen: premium built-in range', 'Cooling: new AC factory', 'Consolidate purchasing', 'Cut brand advertising', 'Cut Cooling inventory (95 to 60 days)', 'Sell idle Hosur land'], rows: [
        ['Lever', 'Growth', 'Growth', 'Margin', 'Margin', 'Capital', 'Capital'],
        ['New cash needed (FY27)', '200', '500', '40', '0', '0', '0'],
        ['Change in invested capital (FY27)', '+200', '+500', '0', '0', '(400)', '(100)'],
        ['Revenue impact FY27', '150', '200', '0', '0', '0', '0'],
        ['Revenue impact FY28', '300', '500', '0', '0', '0', '0'],
        ['Revenue impact FY29', '400', '800', '0', '(300)', '0', '0'],
        ['EBIT impact FY27', '30', '10', '30', '50', '0', '0'],
        ['EBIT impact FY28', '60', '25', '60', '50', '0', '0'],
        ['EBIT impact FY29 (lasting)', '80', '40', '60', '(20)', '0', '0']] },
      { t: 'Board conditions (case data)', head: ['Condition', 'Value'], rows: [['Maximum new cash', '₹500 crore'], ['Minimum ROIC by FY29', '14%']] },
      { t: 'Case data (Exhibit 3)', head: ['Multiple', 'Downside', 'Base', 'Upside'], rows: [['Today\'s EV/EBIT (Kaveri trades at about 10 times EBIT)', '10×', '10×', '10×'], ['Peer median EV/EBIT', '14×', '14×', '14×'], ['FY29 exit multiple (investors more doubtful / unchanged / more confident)', '9×', '10×', '12×']] }
    ],
    qs: [
      { q: '<b>Step 1: Where does Kaveri create value?</b> <span class="mk">(about 5 minutes)</span> Calculate NOPAT, NOPAT margin, capital turns, ROIC (and check it equals margin × turns), spread, economic profit, and each business\'s share of group invested capital and EBIT.', mk: 'workbook',
        thesis: 'Kitchen creates ₹250 crore of economic profit (ROIC 22.5%); Cooling destroys ₹150 crore (ROIC 5%) while holding 60% of the capital and earning 25% of the EBIT. Group ROIC 12%, EP ₹100 crore.',
        work: `               Kitchen      Cooling      Group
NOPAT          450          150          600
NOPAT margin   11.25%       3.75%        7.5%
Capital turns  2.0×         1.33×        1.6×
ROIC           <b>22.5%</b>        <b>5.0%</b>         <b>12.0%</b>
Check          11.25% × 2.0 = 22.5%; 3.75% × 1.33 = 5.0%
Spread         +12.5%       −5%          +2%
EP             <b>250</b>          <b>−150</b>         <b>100</b>
Share of IC    40%          60%
Share of EBIT  75%          25%`,
        interp: `<p>The workbook's three takeaways: (1) Cooling has the same revenue as Kitchen but earns 5% on capital that costs 10%, so its economic profit is negative. (2) The ROIC split shows Cooling loses on both margin and capital turns. (3) Cooling holds 60% of the capital and earns 25% of the EBIT.</p>`, full: ['ROIC split for both businesses', 'Share of capital vs share of EBIT'], trap: ['Treats equal revenue as equal performance'] },
      { q: '<b>Step 2: Test each idea on its own.</b> For each idea, calculate the lasting (FY29) NOPAT change, group NOPAT and invested capital after, group ROIC, group EP, change in EP, value per ₹ of new cash and incremental ROIC (growth ideas only). Then check how each looks in year one (FY27).', mk: 'workbook',
        thesis: 'Best value per rupee: consolidate purchasing (+₹45 crore EP for ₹40 crore, 1.125 per ₹). Capital releases add EP for no cash (inventory +₹40 crore, land +₹10 crore). The AC factory destroys value (incremental ROIC 6%, −₹20 crore EP); cutting advertising looks good in FY27 (+₹37.5 crore) but destroys value by FY29 (−₹15 crore).',
        work: `Lasting effect (FY29)   NOPAT Δ  NOPAT after  IC after  ROIC    EP after  ΔEP    per ₹ cash  Incr. ROIC
Kitchen premium range   60       660          5,200     12.7%   140       <b>+40</b>    0.20        30%
Cooling AC factory      30       630          5,500     11.5%   80        <b>−20</b>    −0.04       6%
Consolidate purchasing  45       645          5,000     12.9%   145       <b>+45</b>    <b>1.125</b>       n/a
Cut brand advertising   −15      585          5,000     11.7%   85        <b>−15</b>    no cash     n/a
Cut Cooling inventory   0        600          4,600     13.0%   140       <b>+40</b>    no cash     n/a
Sell idle Hosur land    0        600          4,900     12.2%   110       <b>+10</b>    no cash     n/a
Year one (FY27) ΔEP:    +2.5 · −42.5 · +22.5 · <b>+37.5</b> · +40 · +10`,
        interp: `<p>Rank by value per rupee of scarce cash, not by size. Judge growth ideas by incremental ROIC against WACC: the AC factory adds ₹800 crore of revenue but earns 6% on ₹500 crore. Look past year one: the advertising cut is short-term cost cutting that loses share (₹50 crore saved, ₹70 crore of EBIT lost from FY29).</p>`, full: ['Lasting vs year-one effect', 'Value per ₹ of cash', 'Rejects the AC factory on incremental ROIC'], trap: ['Picks the advertising cut for its FY27 boost'] },
      { q: '<b>Step 3: Build the three-year plan.</b> Choose initiatives (include = 1 or 0) and build FY26–FY29 revenue, EBIT, EBIT margin, NOPAT, invested capital, ROIC and economic profit. Check the board conditions.', mk: 'workbook',
        thesis: 'Plan A (premium range, consolidate purchasing, cut Cooling inventory, sell Hosur land) uses ₹240 crore of new cash and lifts FY29 ROIC to 15%, meeting both conditions; EP rises from ₹100 crore to ₹235 crore (2.35×).',
        work: `₹ crore              FY26     FY27     FY28     FY29
Revenue              8,000    8,150    8,300    8,400
EBIT                 800      860      920      940
EBIT margin          10.0%    10.6%    11.1%    11.2%
NOPAT                600      645      690      705
Invested capital     5,000    4,700    4,700    4,700
ROIC                 12.0%    13.7%    14.7%    <b>15.0%</b>
Economic profit      100      175      220      <b>235</b>
Board check: new cash 200 + 40 = <b>240</b> ≤ 500 ✓;  FY29 ROIC 15% ≥ 14% ✓;  EP FY29 ÷ FY26 = 2.35`,
        interp: `<ul><li>Adding the AC factory breaks the cash limit (₹740 crore) and lowers ROIC.</li><li>What to stop: Cooling capacity growth until Cooling earns above WACC.</li><li>Proof after 12 months: purchasing savings banked, Cooling inventory at 60 days, premium range sell-through, ROIC trend.</li></ul>`,
        full: ['Year-by-year table', 'Checks both board conditions explicitly', 'States what to stop'], trap: ['Includes every idea that adds revenue'] },
      { q: '<b>Step 4: What is the plan worth?</b> Using the plan from Step 3, calculate enterprise value today, FY29 enterprise value and the increase in value under the downside, base and upside multiples.', mk: 'workbook',
        thesis: 'EV rises from ₹8,000 crore to ₹9,400 crore at an unchanged 10×. ₹1,400 crore comes from a better business in every case; the multiple adds ₹1,880 crore in the upside or takes away ₹940 crore in the downside.',
        work: `                         Downside   Base     Upside
EV today = 800 × 10      8,000      8,000    8,000
FY29 EV = 940 × multiple 8,460      9,400    11,280
Increase in value        <b>+460</b>       <b>+1,400</b>   <b>+3,280</b>
Value from a better business = (940 − 800) × 10 = <b>1,400</b>
Value from re-rating = 940 × (exit multiple − 10) = −940 / 0 / +1,880`,
        interp: `<p>Lead with the part management controls (₹1,400 crore). Reaching the peer median of 14× would need investors to believe ROIC stays above WACC for years.</p>`,
        full: ['All three scenarios', 'Splits the gain into better business vs re-rating'], trap: ['Values only at the upside multiple'] }
    ],
    theatre: [
      { cap: 'Step 1: same revenue, very different capital.', lit: [[0, 1, 1], [0, 2, 1], [0, 1, 2], [0, 2, 2]], l: [['Step 1', 'h'], ['Kitchen ROIC 450 ÷ 2,000 = 22.5% → EP +250', 'v'], ['Cooling ROIC 150 ÷ 3,000 = 5% → EP −150', 'x']] },
      { cap: 'Step 2: test the growth ideas on incremental ROIC.', lit: [[1, 1, 1], [1, 8, 1], [1, 1, 2], [1, 8, 2]], l: [['Step 2', 'h'], ['Premium range: 60 ÷ 200 = 30%'], ['AC factory: 30 ÷ 500 = 6%', 'x']] },
      { cap: 'Margin ideas: look at FY29, not FY27.', lit: [[1, 1, 3], [1, 8, 3], [1, 6, 4], [1, 8, 4]], l: [['Purchasing +45 EP for ₹40 crore', 'v'], ['Advertising cut: +37.5 in FY27, −15 by FY29', 'x']] },
      { cap: 'Capital ideas release capital and save 10% on it every year.', lit: [[1, 2, 5], [1, 2, 6]], l: [['Inventory −400 → +40 EP; land −100 → +10 EP']] },
      { cap: 'Step 3: check the board\'s two conditions.', lit: [[2, 0, 1], [2, 1, 1]], l: [['Step 3', 'h'], ['Cash 240 ≤ 500; ROIC 705 ÷ 4,700 = 15% ≥ 14%', 'v'], ['EP 100 → 235']] },
      { cap: 'Step 4: value the plan and split the gain.', lit: [[3, 0, 2], [3, 2, 1], [3, 2, 2], [3, 2, 3]], l: [['Step 4', 'h'], ['EV 8,000 → 9,400 at 10×: +1,400 better business'], ['Re-rating: −940 at 9×, +1,880 at 12×']] }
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
