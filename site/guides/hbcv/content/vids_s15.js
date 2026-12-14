/* Narrated videos for Session 15-16 (NexaGroup): reading the case, the idea behind each question, and the FY27-FY29 projection.
   Exhibit index: 0 Ex1 group, 1 Ex2 businesses, 2 Ex3 position, 3 Ex4 growth, 4 Ex5 margin, 5 Ex6 capital, 6 Ex7 multiples, 7 Ex7 feedback.
   lit cells are [exhibit, row, column]. */
HB.vids = HB.vids || {};
HB.vidIdea = HB.vidIdea || {};
(function () {
  const P = 'p';
  HB.vids.s15 = HB.vids.s15 || {};

  /* ---------- How to read this case ---------- */
  HB.vids.s15.read = () => [
    { ch: 'Reading the case', clear: true, cap: 'Before we touch a single number, let us read this case slowly, the way a detective reads a story. NexaGroup is one big company that owns four smaller businesses: Consumer Products, B2B Services, Digital Solutions and Infrastructure. Think of it as one family that runs four different shops.',
      l: [['How to read the NexaGroup case', 'h'], ['One company, four businesses: Consumer, B2B Services, Digital, Infrastructure.', P]] },
    { cap: 'The story has a puzzle in it. Sales keep going up, so at first the company looks healthy. But the profit margin is shrinking, the company keeps putting in more money, and its shareholders have earned less than the market. The Chair sums it up: NexaGroup does not have a growth problem, it has a value creation problem.',
      l: [['The puzzle', 'h'], ['Sales are growing, but margins are falling, more money is being put in, and shareholders are unhappy.', P], ['"Not a growth problem. A value creation problem."', 'v p']] },
    { cap: 'What does value creation mean? Imagine you borrow 100 rupees from your parents and promise to pay them 10 rupees a year for using it. If your lemonade stand earns 15 rupees a year with that money, you created value. If it earns only 5 rupees, you lost value, even though you did earn something. In this case the 10 percent is called the WACC, the cost of the money.',
      l: [['What value creation means', 'h'], ['Money has a cost. Here it is 10% a year (the WACC).', P], ['Earn more than 10% on the money used: value is created.', 'v p'], ['Earn less than 10%: value is destroyed, even if there is a profit.', 'x p']] },
    { ch: 'Exhibit 1', cap: 'Now open Exhibit 1. Read it left to right, from FY24 to FY26. Revenue grows from 44,000 crore to 50,000 crore. EBIT, the operating profit, also grows, from 5,720 to 6,000 crore. So far, good news.',
      lit: [[0, 0, 1], [0, 0, 3], [0, 1, 1], [0, 1, 3]], l: [['Exhibit 1: the whole group', 'h'], ['Revenue 44,000 → 50,000 Cr (up)'], ['EBIT 5,720 → 6,000 Cr (up)']] },
    { cap: 'But look lower down. Invested capital, the money tied up in factories, stock and equipment, jumped from 29,000 to 35,000 crore. That is much faster than profit grew. So the return on that money, ROIC, fell from 14.8 percent to 12.9 percent.',
      lit: [[0, 3, 1], [0, 3, 3], [0, 5, 1], [0, 5, 3]], l: [['Invested capital 29,000 → 35,000 Cr (up a lot)', 'x'], ['ROIC 14.8% → 12.9% (down)', 'x']] },
    { cap: 'And the last line is the most important one. Economic profit is the profit left after paying the 10 percent cost of all that money. It fell from 1,390 crore to 1,000 crore. So the company is still creating value, but less and less each year. That is why the Board is worried.',
      lit: [[0, 7, 1], [0, 7, 2], [0, 7, 3], [0, 6, 3]], l: [['Economic profit 1,390 → 1,206 → 1,000 Cr (falling)', 'x'], ['Still positive, but shrinking every year.', 'p']] },
    { ch: 'Exhibit 2', cap: 'Exhibit 2 breaks the group into its four businesses. The trick here is to ask one question for each business: how much money is tied up in it, and how much does it earn on that money? Notice the case tells you to use a 25 percent tax rate throughout.',
      lit: [[1, 4, 1], [1, 4, 2], [1, 4, 3], [1, 4, 4]], l: [['Exhibit 2: the four businesses', 'h'], ['For each one ask: how much money is tied up, and what does it earn on it?', P]] },
    { cap: 'Consumer earns 24 percent on its money, B2B earns 21 percent, and Digital earns 30 percent. All three are well above the 10 percent cost of money. These are the good shops.',
      lit: [[1, 5, 1], [1, 5, 2], [1, 5, 3]], l: [['Consumer 24%, B2B 21%, Digital 30%: all above 10%', 'v']] },
    { cap: 'Now look at Infrastructure. It has 16,000 crore of capital, the biggest pile of money in the whole group, yet its return is only 1.7 percent. It is like a huge, expensive shop that barely makes anything. This single business is the heart of the problem.',
      lit: [[1, 4, 4], [1, 5, 4], [1, 2, 4]], l: [['Infrastructure: 16,000 Cr of capital earning 1.7%', 'x'], ['Biggest pile of money, smallest return.', 'x p']] },
    { cap: 'Also compare each business with its market. Digital is growing 18 percent while its market grows 15 percent, so it is winning. Consumer, B2B and Infrastructure are all growing a little slower than their markets.',
      lit: [[1, 1, 3], [1, 6, 3], [1, 1, 4], [1, 6, 4]], l: [['Digital grows 18% in a 15% market: winning share', 'v'], ['The others grow slower than their markets.', P]] },
    { ch: 'Exhibit 3', cap: 'Exhibit 3 tells you why the numbers look the way they do. Digital has high pricing power and a platform with data, so customers stay, 94 percent of them. Infrastructure has low pricing power, a weak cost position and needs a very large amount of capital. Management itself says: invest in Digital, and fix or reconsider Infrastructure.',
      lit: [[2, 2, 3], [2, 1, 3], [2, 2, 4], [2, 3, 4], [2, 5, 4], [2, 6, 3], [2, 6, 4]], l: [['Exhibit 3: why the numbers look like this', 'h'], ['Digital: high pricing power, platform and data.', 'v p'], ['Infrastructure: low pricing power, weak cost, very high capital.', 'x p']] },
    { ch: 'Exhibits 4 to 6', cap: 'Exhibits 4, 5 and 6 are three menus of things the new CEO could do. Exhibit 4 is the growth menu: spend money to sell more. Exhibit 5 is the margin menu: spend a one-time amount to save costs every year. Exhibit 6 is the capital menu: free up money that is stuck in the business.',
      lit: [[3, 0, 1], [4, 0, 1], [5, 0, 1]], l: [['Three menus of choices', 'h'], ['Exhibit 4: growth (spend money to sell more)', P], ['Exhibit 5: margin (cut costs every year)', P], ['Exhibit 6: capital (free money that is stuck)', P]] },
    { cap: 'The rule for every menu item is the same. Ask: what extra profit after tax does it bring, and how much money does it need? If the extra profit is more than 10 percent of the money, it creates value. Bigger sales alone never decide it.',
      l: [['One rule for every choice', 'h'], ['Extra NOPAT ÷ extra money > 10% → it creates value', 'v']] },
    { ch: 'Exhibit 7', cap: 'Finally, Exhibit 7 tells you what investors think. NexaGroup trades at 12 times EBIT while similar companies trade at 15 times, because investors do not trust how it spends money. Investors even say it plainly: put money into Digital, not Infrastructure, and become a smaller company that earns more on each rupee.',
      lit: [[6, 0, 1], [6, 0, 2], [7, 0, 0], [7, 1, 0], [7, 2, 0]], l: [['Exhibit 7: what investors think', 'h'], ['NexaGroup 12× EBIT, peers 15×', 'x'], ['"A smaller, higher-return NexaGroup."', 'p']] },
    { cap: 'So here is the whole case in one breath. Three businesses earn far more than their cost of money. One very large business earns far less. The answers to every question will come from moving money away from what earns too little and towards what earns a lot, and then checking the result with numbers.',
      l: [['The case in one breath', 'h'], ['Move money away from what earns less than 10%, towards what earns much more, and prove it with numbers.', 'v p']] }
  ];

  /* ---------- The idea behind each question (spoken before the working) ---------- */
  HB.vidIdea.s15 = [
    [{ cap: 'Here is the idea in simple words. Imagine a friend whose lemonade stand sells more cups every year. That sounds great. But she also keeps buying bigger and costlier stalls with borrowed money. If her sales grow a little but the stall costs grow a lot, she earns less on every rupee she borrowed. That is exactly what is happening to NexaGroup. So we must compare how fast the money put in grows with how fast the profit grows.',
       l: [['The idea', 'h'], ['Growing sales is not enough. Profit must grow faster than the money put in.', P]] }],
    [{ cap: 'Here is the idea. Capital turns tell us how many rupees of sales each rupee of capital produces, like how many cups a stall sells for each rupee it cost. Economic profit tells us what is left after paying 10 percent rent on that capital. And comparing each business\'s share of capital with its share of profit shows who is using a lot of money but bringing in little.',
       l: [['The idea', 'h'], ['Capital turns = sales from each ₹1 of capital.', P], ['Economic profit = profit left after paying 10% rent on the capital.', P]] }],
    [{ cap: 'Here is the idea. Capital is trapped when it sits in a business that earns less than its cost. It is like keeping money in a piggy bank that charges you a fee. We find value by looking for positive economic profit, and trapped capital by looking for large capital with a return below 10 percent.',
       l: [['The idea', 'h'], ['Trapped capital = a big amount of money earning less than its 10% cost.', P]] }],
    [{ cap: 'Here is the idea. Suppose you have 5,000 rupees to lend to friends. You would give it first to the friend who pays back the most per rupee, and never to a friend who pays back less than what the money costs you. We do the same: rank each choice by the economic profit it adds, and skip anything that earns below 10 percent.',
       l: [['The idea', 'h'], ['Give money to the ideas that return the most per rupee, and none to ideas below 10%.', P]] }],
    [{ cap: 'Here is the idea. Incremental means only the new part. For each initiative we ask four simple questions. How much profit does each rupee of new sales bring? That is the margin. How much is left after tax? That is NOPAT. What return does it make on the new money? That is ROIC. And how much is left after paying 10 percent on the new money? That is economic profit.',
       l: [['The idea', 'h'], ['Margin = EBIT ÷ revenue', P], ['NOPAT = EBIT × 0.75', P], ['ROIC = NOPAT ÷ investment', P], ['EP = NOPAT − 10% × investment', P]] }],
    [{ cap: 'Here is the idea. Some growth is like a shop that sells more but has to pay so much rent for its new space that it ends up worse off. Revenue and EBIT go up, but after paying the cost of the money, the company is poorer. We look for the option whose return is below 10 percent.',
       l: [['The idea', 'h'], ['More sales can still destroy value if the return is below the 10% cost of money.', P]] }],
    [{ cap: 'Here is the idea. Real value creation changes how the business works for good, like learning to buy supplies more cleverly every time. Short-term cost cutting is like skipping the servicing of your bicycle: you save money today, but it may hurt later. We check how quickly each saving pays back its one-time cost and whether it fixes a business that is broken.',
       l: [['The idea', 'h'], ['Lasting improvement changes how the work is done.', P], ['Short-term cutting saves now but does not fix the business.', P]] }],
    [{ cap: 'Here is the idea. If you give back 1 rupee that you borrowed, you stop paying 10 paise of rent on it every year. But if you earn 1 extra rupee of profit every year, you are better off by a whole rupee every year. So one rupee of profit is worth about ten times more than one rupee of freed capital. Freeing capital still matters when the amount is very large.',
       l: [['The idea', 'h'], ['Freeing ₹1 of capital saves about ₹0.10 a year.', P], ['Earning ₹1 more NOPAT adds ₹1 a year.', P]] }],
    [{ cap: 'Here is the idea. A good plan is short and clear. For each choice we say what we will do, why, how much money it needs or frees, and what result we expect. Just as important, we say what we will stop doing.',
       l: [['The idea', 'h'], ['For each choice: what, why, how much money, what result, and what we stop.', P]] }],
    [{ cap: 'Here is the idea. ROIC has two parts that multiply together: the margin, how much profit we keep from each rupee of sales, and capital turns, how many rupees of sales each rupee of capital makes. A good plan should improve both parts.',
       l: [['The idea', 'h'], ['ROIC = margin × capital turns. The plan should improve both.', P]] }],
    [{ cap: 'Here is the idea. A projection is a careful guess about the future, built from clear rules. We start from today\'s numbers, remove what we sell, and add each new initiative a little at a time, because new projects take time to grow, like a plant. The separate projection video shows this table being built row by row.',
       l: [['The idea', 'h'], ['Start from FY26, remove what is sold, add new initiatives one-third each year.', P]] }],
    [{ cap: 'Here is the idea. Enterprise value is the price of the whole company. Buyers usually pay a number of years of profit for it, called the multiple. If NexaGroup earns 6,000 crore of EBIT and buyers pay 12 times, the company is worth 72,000 crore. If EBIT grows, the price grows too.',
       l: [['The idea', 'h'], ['Enterprise value = EBIT × multiple', P]] }],
    [{ cap: 'Here is the idea. A company\'s value can rise for two reasons. First, because the business really gets better and earns more. Second, because investors feel more cheerful and pay a higher multiple. Management controls the first reason, not the second, so it should rely mainly on the first.',
       l: [['The idea', 'h'], ['Better business: management controls it.', 'v p'], ['Higher multiple: depends on investors\' mood.', P]] }],
    [{ cap: 'Here is the idea. Investors believe actions, not promises. A good answer links the plan to exactly what investors asked for, and then names proof that anyone can check after 12 months, such as a signed sale, savings that show up in the accounts, and rising returns.',
       l: [['The idea', 'h'], ['Link the plan to what investors asked for, then show proof they can check.', P]] }]
  ];

  /* ---------- How the FY27 to FY29 projection works ---------- */
  const ROWS = ['Revenue', 'EBIT', 'EBIT margin', 'NOPAT', 'Invested capital', 'ROIC', 'Capital charge (10%)', 'Economic profit'];
  const DATA = {
    FY26: ['50,000', '6,000', '12.0%', '4,500', '35,000', '12.9%', '3,500', '1,000'],
    FY27: ['40,833', '6,450', '15.8%', '4,837.5', '21,800', '22.2%', '2,180', '2,657.5'],
    FY28: ['43,667', '7,260', '16.6%', '5,445', '21,800', '25.0%', '2,180', '3,265'],
    FY29: ['46,500', '8,070', '17.4%', '6,052.5', '21,800', '27.8%', '2,180', '3,872.5']
  };
  const YRS = ['FY26', 'FY27', 'FY28', 'FY29'];
  // filled: list of "row:year" keys shown; fresh: keys to highlight
  function board(filled, fresh, calc, note) {
    const has = k => filled.includes(k) || filled.includes('*:' + k.split(':')[1]) || filled.includes(k.split(':')[0] + ':*');
    let h = '<table><thead><tr><th>₹ Cr</th>' + YRS.map(y => `<th>${y}${y === 'FY26' ? ' (actual)' : ''}</th>`).join('') + '</tr></thead><tbody>';
    ROWS.forEach((r, ri) => { h += `<tr><td>${r}</td>` + YRS.map(y => { const k = ri + ':' + y; const on = has(k); return `<td class="${on ? (fresh.includes(k) ? 'new' : '') : 'blank'}">${on ? DATA[y][ri] : '·'}</td>`; }).join('') + '</tr>'; });
    h += '</tbody></table>';
    if (calc) h += `<div class="calc">${calc}</div>`;
    if (note) h += `<div class="note">${note}</div>`;
    return h;
  }
  const all = y => ROWS.map((_, ri) => ri + ':' + y);
  const upTo = (rows, yrs) => rows.flatMap(ri => yrs.map(y => ri + ':' + y));
  HB.vids.s15.proj = () => {
    const S = []; let F = [];
    const add = (o) => S.push(o);
    add({ ch: 'What a projection is', clear: true, cap: 'In Session 16 we must show what NexaGroup will look like in FY27, FY28 and FY29 if the CEO follows our plan. This is called a projection. A projection is not magic guessing. It is like planning your savings: you start from what you have today, and you apply a few clear rules, one year at a time.',
      board: board([], [], null, 'We will fill this table one cell at a time. Every number will come from today\'s figures plus a clear rule.') });
    F = all('FY26');
    add({ ch: 'Start: FY26', cap: 'Step one. We always begin with the last real year, FY26, straight from Exhibit 1. Revenue is 50,000 crore, EBIT is 6,000, NOPAT is 4,500, invested capital is 35,000, ROIC is 12.9 percent, and economic profit is 1,000 crore. This is our starting point.',
      lit: [[0, 0, 3], [0, 1, 3], [0, 3, 3], [0, 4, 3], [0, 7, 3]], board: board(F, all('FY26'), 'FY26 is copied from Exhibit 1. Nothing is calculated yet.') });
    add({ ch: 'The rules', cap: 'Step two. Before calculating, we write down our rules, called assumptions. Rule one: we sell Infrastructure at the start of FY27, so its revenue, EBIT and capital leave the group. Rule two: the plan\'s initiatives are the Digital AI suite, Digital geographic expansion, B2B cross-sell, and procurement consolidation. Rule three: these initiatives grow slowly, reaching one third of their full benefit in year one, two thirds in year two and the full benefit in year three, just like a new plant grows a little each year.',
      board: board(F, [], 'Rule 1: Infrastructure is sold at the start of FY27.\nRule 2: Plan = AI suite + geographic expansion + B2B cross-sell + procurement.\nRule 3: Benefits build up 1/3, 2/3, 3/3 over FY27, FY28, FY29.\nRule 4: Growth money (₹2,800 Cr) is spent in FY27.\nRule 5: The ₹150 Cr procurement one-off is a one-time cost, kept out of yearly EBIT.') });
    add({ cap: 'Why do we keep the 150 crore one-off procurement cost out of the yearly EBIT line? Because it happens only once and does not repeat. The table shows the business\'s normal, recurring earnings. If you prefer to subtract it in FY27, FY27 EBIT becomes 6,300 crore instead of 6,450. Either way, write your choice clearly in the exam.',
      board: board(F, [], 'If included in FY27: 6,450 − 150 = 6,300 Cr', 'State this assumption in one line in your answer.') });
    add({ ch: 'Remove Infrastructure', cap: 'Step three. Take Infrastructure out. Its revenue is 12,000 crore and its EBIT is 360 crore, from Exhibit 2. So the group that remains starts with 50,000 minus 12,000, which is 38,000 crore of revenue, and 6,000 minus 360, which is 5,640 crore of EBIT. Revenue will drop in FY27. That is not a mistake. We sold a business on purpose.',
      lit: [[1, 0, 4], [1, 3, 4]], board: board(F, [], 'Revenue base = 50,000 − 12,000 = 38,000\nEBIT base = 6,000 − 360 = 5,640') });
    add({ ch: 'Revenue', say: 'Step four, revenue. The three growth projects add 8,500 crore of sales once they are fully grown. Procurement saves costs but adds no sales.', cap: 'Step four, revenue. From Exhibit 4, the full extra revenue by year three is 3,000 for the AI suite, 4,000 for geographic expansion and 1,500 for B2B cross-sell. That adds up to 8,500 crore. Procurement saves costs but adds no revenue.',
      lit: [[3, 3, 2], [3, 4, 2], [3, 2, 2]], board: board(F, [], 'Full extra revenue = 3,000 + 4,000 + 1,500 = 8,500') });
    F = F.concat(['0:FY27']);
    add({ say: 'In the first year, only one third of the new sales arrive, so revenue rises a little above the 38,000 crore base.', cap: 'In FY27 we get one third of 8,500, which is about 2,833. So FY27 revenue is 38,000 plus 2,833, which is 40,833 crore.', board: board(F, ['0:FY27'], 'FY27 = 38,000 + 8,500 × 1/3 = 38,000 + 2,833 = 40,833') });
    F = F.concat(['0:FY28']);
    add({ say: 'In the second year, two thirds of the new sales have arrived.', cap: 'In FY28 we get two thirds of 8,500, which is about 5,667. So FY28 revenue is 38,000 plus 5,667, which is 43,667 crore.', board: board(F, ['0:FY28'], 'FY28 = 38,000 + 8,500 × 2/3 = 38,000 + 5,667 = 43,667') });
    F = F.concat(['0:FY29']);
    add({ say: 'By the third year the projects are fully grown, so revenue reaches 46,500 crore.', cap: 'In FY29 we get the full 8,500. So FY29 revenue is 38,000 plus 8,500, which is 46,500 crore.', board: board(F, ['0:FY29'], 'FY29 = 38,000 + 8,500 = 46,500') });
    add({ ch: 'EBIT', say: 'Step five, EBIT, the operating profit. The four initiatives add 2,430 crore of profit once fully grown, so one third of that is 810 crore a year.', cap: 'Step five, EBIT, the operating profit. From Exhibits 4 and 5, the full extra EBIT by year three is 900 from the AI suite, 800 from geographic expansion, 330 from cross-sell, and 400 from procurement. Together that is 2,430 crore. One third of it is 810 crore.',
      lit: [[3, 3, 3], [3, 4, 3], [3, 2, 3], [4, 0, 1]], board: board(F, [], 'Full extra EBIT = 900 + 800 + 330 + 400 = 2,430\nOne third = 2,430 ÷ 3 = 810') });
    F = F.concat(upTo([1], ['FY27', 'FY28', 'FY29']));
    add({ say: 'We add one third of that extra profit each year. So EBIT climbs from about 6,450 crore in the first year to 8,070 crore in the third.', cap: 'So FY27 EBIT is 5,640 plus 810, which is 6,450. FY28 is 5,640 plus 1,620, which is 7,260. And FY29 is 5,640 plus the full 2,430, which is 8,070 crore.',
      board: board(F, upTo([1], ['FY27', 'FY28', 'FY29']), 'FY27 = 5,640 + 810 = 6,450\nFY28 = 5,640 + 1,620 = 7,260\nFY29 = 5,640 + 2,430 = 8,070') });
    F = F.concat(upTo([2], ['FY27', 'FY28', 'FY29']));
    add({ ch: 'Margin', say: 'Step six, the EBIT margin. It tells us how many paise of profit we keep from each rupee of sales. It climbs every year, from 12 percent today to about 17 percent by FY29, so every rupee of sales now leaves more profit.', cap: 'Step six, the EBIT margin. Margin tells us how many paise of profit we keep from each rupee of sales. We divide EBIT by revenue. FY27 is 6,450 divided by 40,833, which is 15.8 percent. FY28 is 16.6 percent, and FY29 is 17.4 percent. In FY26 it was only 12 percent, so every rupee of sales now leaves more profit.',
      board: board(F, upTo([2], ['FY27', 'FY28', 'FY29']), 'FY27 = 6,450 ÷ 40,833 = 15.8%\nFY28 = 7,260 ÷ 43,667 = 16.6%\nFY29 = 8,070 ÷ 46,500 = 17.4%') });
    F = F.concat(upTo([3], ['FY27', 'FY28', 'FY29']));
    add({ ch: 'NOPAT', say: 'Step seven, NOPAT, the profit after tax. Tax takes a quarter, so we keep three quarters of EBIT each year.', cap: 'Step seven, NOPAT, the profit after tax. Tax is 25 percent, so we keep 75 percent of EBIT. FY27 NOPAT is 6,450 times 0.75, which is 4,837.5. FY28 is 5,445, and FY29 is 6,052.5 crore.',
      board: board(F, upTo([3], ['FY27', 'FY28', 'FY29']), 'NOPAT = EBIT × (1 − 0.25)\nFY27 = 6,450 × 0.75 = 4,837.5\nFY28 = 7,260 × 0.75 = 5,445\nFY29 = 8,070 × 0.75 = 6,052.5') });
    F = F.concat(upTo([4], ['FY27', 'FY28', 'FY29']));
    add({ ch: 'Capital', say: 'Step eight, invested capital, the money tied up in the business. Selling Infrastructure removes a large pile of capital, and the three growth projects add a smaller amount. So the capital falls from 35,000 crore to 21,800 crore and then stays there. We assume the cash from the sale is paid out to shareholders, so it does not sit in the business.', cap: 'Step eight, invested capital, the money tied up in the business. We start with 35,000. Selling Infrastructure removes its 16,000 crore of capital. The three growth projects add 1,000, 1,500 and 300, which is 2,800 crore, all spent in FY27. So capital is 35,000 minus 16,000 plus 2,800, which is 21,800 crore, and it stays the same in FY28 and FY29. We assume the 12,000 crore received from the sale is returned to shareholders, so it does not sit in the business.',
      lit: [[1, 4, 4], [3, 3, 1], [3, 4, 1], [3, 2, 1]], board: board(F, upTo([4], ['FY27', 'FY28', 'FY29']), 'Capital = 35,000 − 16,000 + (1,000 + 1,500 + 300)\n        = 35,000 − 16,000 + 2,800 = 21,800') });
    F = F.concat(upTo([5], ['FY27', 'FY28', 'FY29']));
    add({ ch: 'ROIC', say: 'Step nine, ROIC, the return on the money. We divide profit after tax by the money tied up. It rises from 12.9 percent today to almost 28 percent by FY29. It more than doubles, because profit went up while the money tied up went down.', cap: 'Step nine, ROIC, the return on the money. We divide NOPAT by invested capital. FY27 is 4,837.5 divided by 21,800, which is 22.2 percent. FY28 is 25 percent, and FY29 is 27.8 percent. Remember, it started at 12.9 percent. The return has more than doubled, because profit went up while the money tied up went down.',
      board: board(F, upTo([5], ['FY27', 'FY28', 'FY29']), 'ROIC = NOPAT ÷ Invested capital\nFY27 = 4,837.5 ÷ 21,800 = 22.2%\nFY28 = 5,445 ÷ 21,800 = 25.0%\nFY29 = 6,052.5 ÷ 21,800 = 27.8%') });
    F = F.concat(upTo([6], ['FY27', 'FY28', 'FY29']));
    add({ ch: 'Economic profit', cap: 'Step ten, the rent on the money, called the capital charge. It is 10 percent of invested capital: 10 percent of 21,800 is 2,180 crore each year. In FY26 it was 3,500, because much more money was tied up.',
      board: board(F, upTo([6], ['FY27', 'FY28', 'FY29']), 'Capital charge = 21,800 × 10% = 2,180') });
    F = F.concat(upTo([7], ['FY27', 'FY28', 'FY29']));
    add({ say: 'Step eleven, economic profit. We take the rent on the money away from the profit after tax. It grows each year, reaching about 3,870 crore by FY29.', cap: 'Step eleven, economic profit. It is NOPAT minus the capital charge. FY27 is 4,837.5 minus 2,180, which is 2,657.5. FY28 is 3,265, and FY29 is 3,872.5 crore.',
      board: board(F, upTo([7], ['FY27', 'FY28', 'FY29']), 'EP = NOPAT − Capital charge\nFY27 = 4,837.5 − 2,180 = 2,657.5\nFY28 = 5,445 − 2,180 = 3,265\nFY29 = 6,052.5 − 2,180 = 3,872.5') });
    add({ ch: 'Reading the result', cap: 'Now read the finished table like a story. Revenue in FY29 is lower than in FY26, because we sold a whole business. But economic profit rose from 1,000 crore to 3,872.5 crore, almost four times as much. ROIC more than doubled. The company is smaller, but it earns much more on every rupee. That is exactly what the investors asked for.',
      board: board(F, ['0:FY29', '5:FY29', '7:FY29'], 'Revenue: 50,000 → 46,500 (smaller)\nROIC: 12.9% → 27.8% (more than double)\nEconomic profit: 1,000 → 3,872.5 (almost 4 times)') });
    add({ ch: 'Value', say: 'Last, what is the company worth? Enterprise value is EBIT times the multiple. At the same multiple of 12, the company rises from 72,000 crore today to about 96,800 crore in FY29. Counting the cash from the sale, and taking away the money we spent, shareholders end up roughly 33,900 crore better off.', cap: 'Last, what is the company worth? Enterprise value is EBIT times the multiple. Today it is 6,000 times 12, which is 72,000 crore. In FY29, at the same multiple of 12, it is 8,070 times 12, which is 96,840 crore. That is 24,840 crore more. To see the full gain for shareholders, add the 12,000 crore of cash from selling Infrastructure, and take away the 2,800 crore of growth money and the 150 crore one-off cost. That leaves about 33,890 crore of extra value.',
      board: board(F, ['1:FY26', '1:FY29'], 'Today: 6,000 × 12 = 72,000\nFY29: 8,070 × 12 = 96,840\nIncrease = 96,840 − 72,000 = 24,840\nShareholder gain = 24,840 + 12,000 − 2,800 − 150 = 33,890') });
    add({ say: 'To check your table, do two quick sums, shown on the board: one for FY29 revenue and one for FY29 EBIT. If both match, your projection is built correctly.', cap: 'To check your table, do two quick sums. FY29 revenue should equal 50,000 plus 3,000, 4,000 and 1,500, minus 12,000, which is 46,500. FY29 EBIT should equal 6,000 plus 900, 800, 330 and 400, minus 360, which is 8,070. If both match, your projection is built correctly.',
      board: board(F, ['0:FY29', '1:FY29'], 'Check revenue: 50,000 + 3,000 + 4,000 + 1,500 − 12,000 = 46,500\nCheck EBIT: 6,000 + 900 + 800 + 330 + 400 − 360 = 8,070') });
    return S;
  };
})();
