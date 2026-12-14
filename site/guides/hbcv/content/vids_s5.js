/* Narrated videos for Session 5 (LearnFast): reading the case, the idea behind each question, and one customer's money over 24 months.
   Exhibit index: 0 Ex1, 1 Ex2, 2 Ex3 Segment A, 3 Ex3 Segment B, 4 Ex4 Option A, 5 Ex4 Option B, 6 Ex5 retention. lit = [exhibit, row, column]. */
HB.vids = HB.vids || {};
HB.vidIdea = HB.vidIdea || {};
(function () {
  const P = 'p';
  HB.vids.s5 = HB.vids.s5 || {};
  HB.vids.s5.projLabel = 'One customer over 24 months';

  HB.vids.s5.read = () => [
    { ch: 'Reading the case', clear: true, cap: 'Let us read this case slowly before doing any sums. LearnFast is an online learning company. Students and working people pay it every month to use its courses, like paying a monthly fee for a music app. It has been growing very fast by spending on online advertising to win new customers.',
      l: [['How to read the LearnFast case', 'h'], ['An online learning company paid by monthly subscription.', P], ['It grows by spending on advertising to win customers.', P]] },
    { cap: 'The CEO wants to grow even faster. The Board is not sure that growing is actually making the company richer. So the big question the Board asks is: should LearnFast focus on winning new customers, on keeping the customers it has, or on charging a higher price? Every exhibit in the case gives you the numbers to answer this.',
      l: [['The Board\'s question', 'h'], ['Win new customers, keep customers longer, or raise the price?', 'v p']] },
    { cap: 'The whole case rests on one simple idea, called unit economics. Unit means one customer. We ask: how much does it cost to win one customer, and how much money will that one customer bring us over the whole time they stay? If a customer brings more than they cost, each new customer makes us richer.',
      l: [['The key idea: unit economics', 'h'], ['Cost to win one customer (CAC)', P], ['Money one customer brings over their life (LTV)', P], ['LTV bigger than CAC → each customer makes us richer.', 'v p']] },
    { ch: 'Exhibit 1', cap: 'Exhibit 1 is today\'s picture. Each customer pays 1,500 rupees a month. Serving that customer costs 300 rupees a month, for things like servers and support. So each customer leaves 1,200 rupees a month. A customer stays 24 months on average.',
      lit: [[0, 0, 1], [0, 1, 1], [0, 2, 1]], l: [['Exhibit 1: today', 'h'], ['Fee ₹1,500 − cost ₹300 = ₹1,200 a month kept'], ['Customer stays 24 months']] },
    { cap: 'The last two lines tell us what winning customers costs. LearnFast spent 60 crore rupees on sales and marketing in a year and won 50,000 new customers. Be careful with crore: one crore is one followed by seven zeros, 1,00,00,000. Mixing that up is the most common mistake in this case.',
      lit: [[0, 3, 1], [0, 4, 1]], l: [['₹60 Cr spent, 50,000 customers won'], ['1 crore = 1,00,00,000', 'x']] },
    { ch: 'Exhibit 2', cap: 'Exhibit 2 is the CEO\'s plan: double the marketing spend from 60 to 120 crore. But look at the customers. They rise only from 50,000 to 80,000, not to 100,000. Doubling the money does not double the customers. Keep this in mind, it matters later.',
      lit: [[1, 0, 1], [1, 0, 2], [1, 1, 1], [1, 1, 2]], l: [['Exhibit 2: the growth plan', 'h'], ['Spend ₹60 Cr → ₹120 Cr (double)'], ['Customers 50,000 → 80,000 (not double)', 'x']] },
    { ch: 'Exhibit 3', cap: 'Exhibit 3 offers two new groups of customers. University students pay less, 800 rupees a month, cost little to win, 5,000 rupees, and stay 18 months. Working professionals pay much more, 2,500 rupees a month, but cost 25,000 rupees to win, and stay 36 months. One is cheap and small, the other is expensive and big.',
      lit: [[2, 0, 1], [2, 2, 1], [2, 3, 1], [3, 0, 1], [3, 2, 1], [3, 3, 1]], l: [['Exhibit 3: two customer groups', 'h'], ['Students: ₹800 a month, CAC ₹5,000, 18 months'], ['Professionals: ₹2,500 a month, CAC ₹25,000, 36 months']] },
    { ch: 'Exhibit 4', cap: 'Exhibit 4 is about price. Option A keeps the price at 1,500 rupees. Option B raises it to 1,800 rupees, but some customers will leave sooner, so the average stay falls from 24 months to 20 months. We will have to see whether the higher price makes up for the shorter stay.',
      lit: [[4, 0, 1], [4, 2, 1], [5, 0, 1], [5, 2, 1]], l: [['Exhibit 4: price', 'h'], ['Option A: ₹1,500, 24 months'], ['Option B: ₹1,800, 20 months']] },
    { ch: 'Exhibit 5', cap: 'Exhibit 5 puts the three choices side by side for the Board. Growth means doubling the marketing. Retention means spending 20 crore every year to make the platform better, so customers stay 36 months instead of 24. Pricing means Option B from Exhibit 4.',
      lit: [[6, 0, 1], [6, 0, 2]], l: [['Exhibit 5: the three choices', 'h'], ['Growth: double marketing', P], ['Retention: ₹20 Cr a year, life 24 → 36 months', P], ['Pricing: ₹1,800 with a 20-month life', P]] },
    { cap: 'So here is the case in one breath. For every choice, work out what one customer costs and what one customer brings. Then compare. The best choice is the one that makes each customer worth the most for each rupee spent, not the one that brings the most customers.',
      l: [['The case in one breath', 'h'], ['Compare what one customer costs with what one customer brings, for every choice.', 'v p']] }
  ];

  HB.vidIdea.s5 = [
    [{ cap: 'Here is the idea in simple words. Think of a lemonade stand that hands out flyers to get new buyers. Contribution is what one buyer leaves after paying for the lemons and cups. CAC is how much the flyers cost for each new buyer. LTV is everything one buyer leaves over all the months they keep coming. Payback is how many months it takes for a buyer to repay the flyer money.',
       l: [['The idea', 'h'], ['Contribution = fee − cost of serving', P], ['CAC = marketing ÷ new customers', P], ['LTV = contribution × months', P], ['Payback = CAC ÷ monthly contribution', P]] }],
    [{ cap: 'Here is the idea. A customer is worth having if they bring back more than they cost. If LTV divided by CAC is 1, we only get our money back. Businesses usually want about 3, because the money each customer leaves must also pay for teachers, the website and office staff, and money that comes in later is worth a little less than money today.',
       l: [['The idea', 'h'], ['LTV ÷ CAC = 1: just break even.', P], ['About 3 is the usual target, to cover fixed costs and waiting.', P]] }],
    [{ cap: 'Here is the idea. When you spend more on advertising, the first customers are the easiest to win. Each extra rupee wins fewer new people. So we must look at two things: the average cost of all customers, and the cost of only the extra customers, called the marginal CAC.',
       l: [['The idea', 'h'], ['Average CAC = all spend ÷ all customers', P], ['Marginal CAC = extra spend ÷ extra customers', P]] }],
    [{ cap: 'Here is the idea. A plan should be judged on what the extra money buys, not on the average. If the extra customers barely pay back, the extra spending is not worth it. Acquisition stops making sense when one more customer costs about as much as they will ever bring.',
       l: [['The idea', 'h'], ['Judge extra spending on the extra customers it brings.', P]] }],
    [{ cap: 'Here is the idea. Different customers are worth different amounts. We use the same four measures for each group: what they leave each month, what they leave over their whole stay, how that compares with the cost of winning them, and how long it takes to get that cost back.',
       l: [['The idea', 'h'], ['Same four measures for each customer group.', P]] }],
    [{ cap: 'Here is the idea. The best customer group creates the most value after paying for itself. But big rewards often come with big risk. If an expensive customer leaves early, we lose a lot. So we check value and risk separately.',
       l: [['The idea', 'h'], ['Value: what is left after paying the CAC.', P], ['Risk: how much we lose if customers leave early.', P]] }],
    [{ cap: 'Here is the idea. Raising the price makes each month more profitable, but some customers leave sooner. We put both effects into one number, the LTV, and compare the two options using the same CAC.',
       l: [['The idea', 'h'], ['Higher price, shorter stay: LTV combines both.', P]] }],
    [{ cap: 'Here is the idea. A price rise helps every customer, including the ones we already have, and costs nothing extra to win them. Buying new customers costs money each time. When customers stay even after the price goes up, it shows they value the product. That is called pricing power.',
       l: [['The idea', 'h'], ['A price rise improves every customer at no extra CAC.', P], ['Customers staying after a price rise shows pricing power.', P]] }],
    [{ cap: 'Here is the idea. To compare three very different plans fairly, we measure them all the same way: LTV, LTV divided by CAC, payback, and the extra value for one year\'s group of 50,000 new customers. A yearly group of customers is called a cohort.',
       l: [['The idea', 'h'], ['Measure every option the same way, for a cohort of 50,000 customers.', P]] }],
    [{ cap: 'Here is the idea. A good recommendation puts the choices in order, from most value to least, says what to do first, and names the one number the Board should watch to know whether the plan is working.',
       l: [['The idea', 'h'], ['Rank the choices, give an order of action, and name one number to watch.', P]] }]
  ];

  /* One customer's money over 24 months: the payback "projection" */
  function board(month, note, calc) {
    const W = 460, H = 230, pad = 62, max = 30000, min = -12000;
    const x = m => pad + m / 24 * (W - pad - 10), y = v => 12 + (max - v) / (max - min) * (H - 40);
    let pts = []; for (let m = 0; m <= month; m++) pts.push(`${x(m).toFixed(1)},${y(-12000 + 1200 * m).toFixed(1)}`);
    const cur = -12000 + 1200 * month;
    let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Running total for one customer">`;
    svg += `<line x1="${pad}" x2="${W - 10}" y1="${y(0)}" y2="${y(0)}" stroke="currentColor" stroke-opacity=".5"/>`;
    [-12000, 0, 16800, 28800].forEach(v => { svg += `<text x="${pad - 4}" y="${y(v) + 4}" font-size="14" text-anchor="end" fill="currentColor" opacity=".7">${(v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-IN')}</text>`; });
    [0, 6, 10, 12, 18, 24].forEach(m => { svg += `<text x="${x(m)}" y="${H - 8}" font-size="14" text-anchor="middle" fill="currentColor" opacity=".7">${m}</text>`; });
    svg += `<line x1="${x(10)}" x2="${x(10)}" y1="${y(-12000)}" y2="${y(16800)}" stroke="currentColor" stroke-dasharray="3 4" stroke-opacity=".35"/>`;
    svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--green)" stroke-width="3"/>`;
    svg += `<circle cx="${x(month)}" cy="${y(cur)}" r="6" fill="${cur < 0 ? 'var(--red)' : 'var(--green)'}"/></svg>`;
    return `<div style="font:700 14px/1.3 var(--f-ui)">Running total for one customer (₹) after month ${month}: <span style="color:${cur < 0 ? 'var(--red-ink)' : 'var(--green-ink)'}">${cur.toLocaleString('en-IN')}</span></div>${svg}<div style="font:500 12px var(--f-ui);color:var(--ink3);text-align:center">months</div>` + (calc ? `<div class="calc">${calc}</div>` : '') + (note ? `<div class="note">${note}</div>` : '');
  }
  HB.vids.s5.proj = () => [
    { ch: 'Month 0', clear: true, cap: 'Let us follow one single LearnFast customer through time, month by month, like watching a savings jar. On day one, LearnFast has already spent 12,000 rupees on advertising to win this customer. So the jar starts at minus 12,000 rupees.',
      lit: [[0, 3, 1], [0, 4, 1]], board: board(0, 'We start below zero because the customer cost money before paying anything.', 'Start = − CAC = − 12,000') },
    { ch: 'Each month', cap: 'Every month the customer pays 1,500 rupees, and serving them costs 300 rupees. So 1,200 rupees goes into the jar each month. After 6 months the jar is at minus 12,000 plus 6 times 1,200, which is minus 4,800. We are still in the red.',
      lit: [[0, 0, 1], [0, 1, 1]], board: board(6, null, 'Each month: + (1,500 − 300) = + 1,200\nAfter 6 months: − 12,000 + 6 × 1,200 = − 4,800') },
    { ch: 'Payback', cap: 'After 10 months, the jar reaches exactly zero: minus 12,000 plus 10 times 1,200 is zero. This moment is called the payback point. The customer has now repaid what it cost to win them. That is why payback equals CAC divided by monthly contribution, 12,000 divided by 1,200, which is 10 months.',
      board: board(10, 'Payback = 12,000 ÷ 1,200 = 10 months', '− 12,000 + 10 × 1,200 = 0') },
    { cap: 'From month 11 onwards, every month is pure gain for LearnFast. After 18 months the jar holds 9,600 rupees.',
      board: board(18, null, '− 12,000 + 18 × 1,200 = 9,600') },
    { ch: 'Month 24', cap: 'The average customer leaves after 24 months. By then the jar holds 16,800 rupees. Look how this connects to the formulas. The total paid in, 24 times 1,200, is 28,800 rupees. That is the LTV. Take away the 12,000 rupee CAC and 16,800 is left. And 28,800 divided by 12,000 is 2.4, the LTV to CAC ratio.',
      lit: [[0, 2, 1]], board: board(24, 'LTV ÷ CAC = 28,800 ÷ 12,000 = 2.4×', 'LTV = 24 × 1,200 = 28,800\nValue left = 28,800 − 12,000 = 16,800') },
    { ch: 'What if', cap: 'Now you can see every choice in the case on this picture. Retention makes the line longer: the customer stays 36 months, so the jar keeps filling to 31,200 rupees. A higher price makes the line steeper, 1,500 rupees a month, but shorter, 20 months. Growth spending pushes the starting point lower, because each extra customer costs 20,000 rupees to win. The best plan is the one that ends with the most money in the jar for each rupee spent.',
      lit: [[6, 0, 2], [5, 0, 1], [5, 2, 1]], board: board(24, 'Longer line = retention. Steeper line = price. Lower start = more expensive customers.', 'Retention: − 12,000 + 36 × 1,200 = 31,200\nPrice: − 12,000 + 20 × 1,500 = 18,000\nExtra growth customer: − 20,000 + 24 × 1,200 = 8,800') }
  ];
})();
