/* Workbook solutions: Session 5 LearnFast. Index-aligned with HB.cases.s5.qs */
HB.wb = HB.wb || {};
HB.wb["s5"] = [
 {
  "find": "We need to find five things for one LearnFast customer: the contribution each month, the cost of winning the customer (CAC), the lifetime value (LTV), the ratio LTV ÷ CAC, and the payback period.",
  "given": [
   [
    "Monthly subscription fee",
    "₹1,500",
    "Exhibit 1 says each customer pays ₹1,500 every month."
   ],
   [
    "Variable cost per customer",
    "₹300 a month",
    "Exhibit 1 says serving one customer costs ₹300 every month."
   ],
   [
    "Average customer lifetime",
    "24 months",
    "Exhibit 1 says a customer stays for 24 months on average."
   ],
   [
    "Annual sales and marketing spend",
    "₹60 Cr",
    "Exhibit 1 gives the yearly sales and marketing budget."
   ],
   [
    "New customers acquired",
    "50,000",
    "Exhibit 1 says that spend won 50,000 new customers."
   ]
  ],
  "steps": [
   {
    "t": "Find the contribution from one customer each month",
    "s": [
     "Contribution is the money left from a customer's fee after paying the costs that come with serving that customer.",
     "The customer pays ₹1,500 and costs ₹300 to serve, so we subtract the cost from the fee."
    ],
    "calc": "Contribution = 1,500 − 300 = ₹1,200 a month (1,200 ÷ 1,500 = 80% of the fee)",
    "from": [
     [
      "₹1,500",
      "is the monthly fee from Exhibit 1"
     ],
     [
      "₹300",
      "is the variable cost from Exhibit 1"
     ]
    ],
    "so": "So, each customer adds ₹1,200 every month towards fixed costs and profit."
   },
   {
    "t": "Change ₹60 Cr into rupees",
    "s": [
     "One crore is 1,00,00,000 rupees (ten million). So ₹60 Cr is 60 times that amount."
    ],
    "calc": "₹60 Cr = 60 × 1,00,00,000 = ₹60,00,00,000",
    "from": [
     [
      "60",
      "is the spend in crore from Exhibit 1"
     ],
     [
      "1,00,00,000",
      "is the number of rupees in one crore"
     ]
    ],
    "so": "So, LearnFast spent ₹60,00,00,000 on sales and marketing."
   },
   {
    "t": "Find the cost of winning one customer (CAC)",
    "s": [
     "CAC means customer acquisition cost. We share the total sales and marketing spend equally over the customers it won."
    ],
    "calc": "CAC = 60,00,00,000 ÷ 50,000 = ₹12,000",
    "from": [
     [
      "60,00,00,000",
      "is the spend from Step 2"
     ],
     [
      "50,000",
      "is the number of new customers from Exhibit 1"
     ]
    ],
    "so": "So, LearnFast spends ₹12,000 to win each new customer."
   },
   {
    "t": "Find the lifetime value of one customer (LTV)",
    "s": [
     "LTV is all the contribution a customer brings while they stay. The customer gives ₹1,200 a month and stays 24 months, so we multiply the two."
    ],
    "calc": "LTV = 1,200 × 24 = ₹28,800",
    "from": [
     [
      "₹1,200",
      "is the monthly contribution from Step 1"
     ],
     [
      "24",
      "is the average lifetime in months from Exhibit 1"
     ]
    ],
    "so": "So, one customer brings in ₹28,800 of contribution over their life."
   },
   {
    "t": "Compare what a customer brings with what it costs",
    "s": [
     "LTV ÷ CAC tells us how many rupees come back for every rupee spent winning the customer."
    ],
    "calc": "LTV ÷ CAC = 28,800 ÷ 12,000 = 2.4×",
    "from": [
     [
      "₹28,800",
      "is the LTV from Step 4"
     ],
     [
      "₹12,000",
      "is the CAC from Step 3"
     ]
    ],
    "so": "So, every ₹1 spent winning a customer comes back as ₹2.40 of contribution."
   },
   {
    "t": "Find the payback period",
    "s": [
     "Payback is the number of months it takes for the monthly contribution to repay the cost of winning the customer."
    ],
    "calc": "Payback = CAC ÷ monthly contribution = 12,000 ÷ 1,200 = 10 months",
    "from": [
     [
      "₹12,000",
      "is the CAC from Step 3"
     ],
     [
      "₹1,200",
      "is the monthly contribution from Step 1"
     ]
    ],
    "so": "So, a customer repays their acquisition cost after 10 months."
   }
  ],
  "answer": "Each customer gives a contribution of <b>₹1,200 a month</b>, costs <b>₹12,000</b> to win, brings an LTV of <b>₹28,800</b>, so <mark>LTV ÷ CAC is 2.4×</mark> and the payback period is <b>10 months</b>.",
  "check": "Multiply back: 10 months × ₹1,200 = ₹12,000, which is exactly the CAC."
 },
 {
  "find": "We need to decide whether LearnFast's unit economics are attractive, whether each new customer creates value, and which measure matters most.",
  "given": [
   [
    "Contribution per month",
    "₹1,200",
    "Analytical Exercise 1, Step 1."
   ],
   [
    "CAC",
    "₹12,000",
    "Analytical Exercise 1, Step 3."
   ],
   [
    "LTV",
    "₹28,800",
    "Analytical Exercise 1, Step 4."
   ],
   [
    "LTV ÷ CAC",
    "2.4×",
    "Analytical Exercise 1, Step 5."
   ],
   [
    "Payback",
    "10 months",
    "Analytical Exercise 1, Step 6."
   ]
  ],
  "steps": [
   {
    "t": "Check whether a customer pays back",
    "s": [
     "A customer pays back if the LTV is bigger than the CAC. ₹28,800 is bigger than ₹12,000, so each customer more than repays what it cost to win."
    ],
    "calc": "Value left after CAC = 28,800 − 12,000 = ₹16,800",
    "from": [
     [
      "₹28,800",
      "is the LTV"
     ],
     [
      "₹12,000",
      "is the CAC"
     ]
    ],
    "so": "So, each new customer creates about ₹16,800 of contribution before fixed costs."
   },
   {
    "t": "Check the timing",
    "s": [
     "The customer repays the CAC in 10 months, and the average customer stays 24 months. That leaves 14 months in which the customer adds contribution after paying back."
    ],
    "calc": "Months after payback = 24 − 10 = 14 months",
    "from": [
     [
      "24",
      "is the average lifetime"
     ],
     [
      "10",
      "is the payback period"
     ]
    ],
    "so": "So, the payback comes well inside the customer's life."
   },
   {
    "t": "Compare with the usual benchmark",
    "s": [
     "Many subscription businesses look for LTV ÷ CAC of about 3×, because the contribution must also cover fixed costs such as content, the platform and salaries, and money received later is worth less than money today.",
     "LearnFast's 2.4× is above 1× but below about 3×."
    ],
    "so": "So, the unit economics are positive but the margin of safety is thin."
   },
   {
    "t": "Choose the measure that matters most",
    "s": [
     "LTV ÷ CAC matters most because it puts the money coming in from a customer next to the money spent to get that customer. Payback is a useful second check because it shows how long the money is tied up."
    ],
    "so": "So, LTV ÷ CAC is the main measure, and payback is the check on timing."
   }
  ],
  "answer": "Yes, but only modestly. Each new customer creates value (LTV ₹28,800 against CAC ₹12,000, payback 10 months of a 24-month life), but <mark>2.4× is below the 3× benchmark</mark>. LTV ÷ CAC is the measure that matters most, with payback as a check."
 },
 {
  "find": "We need to recalculate CAC, LTV ÷ CAC and payback if LearnFast doubles its marketing spend, and also look at the extra customers on their own.",
  "given": [
   [
    "Monthly subscription fee",
    "₹1,500",
    "Exhibit 1 says each customer pays ₹1,500 every month."
   ],
   [
    "Variable cost per customer",
    "₹300 a month",
    "Exhibit 1 says serving one customer costs ₹300 every month."
   ],
   [
    "Average customer lifetime",
    "24 months",
    "Exhibit 1 says a customer stays for 24 months on average."
   ],
   [
    "Proposed sales and marketing spend",
    "₹120 Cr",
    "Exhibit 2, Proposed column."
   ],
   [
    "Proposed new customers",
    "80,000",
    "Exhibit 2, Proposed column."
   ],
   [
    "Current spend and customers",
    "₹60 Cr and 50,000",
    "Exhibit 2, Current column."
   ],
   [
    "LTV",
    "₹28,800",
    "Analytical Exercise 1 (unchanged, because fee, cost and lifetime stay the same)."
   ],
   [
    "Monthly contribution",
    "₹1,200",
    "Analytical Exercise 1."
   ]
  ],
  "steps": [
   {
    "t": "Find the new average CAC",
    "s": [
     "₹120 Cr is 120 × 1,00,00,000 = ₹1,20,00,00,000. We divide it over the 80,000 customers it is expected to win."
    ],
    "calc": "Average CAC = 1,20,00,00,000 ÷ 80,000 = ₹15,000",
    "from": [
     [
      "₹120 Cr",
      "is the proposed spend from Exhibit 2"
     ],
     [
      "80,000",
      "is the proposed number of new customers"
     ]
    ],
    "so": "So, the average customer would now cost ₹15,000 to win."
   },
   {
    "t": "Find the new LTV ÷ CAC",
    "s": [
     "The fee, cost and lifetime do not change, so the LTV stays at ₹28,800. We divide it by the new CAC."
    ],
    "calc": "LTV ÷ CAC = 28,800 ÷ 15,000 = 1.92×",
    "from": [
     [
      "₹28,800",
      "is the LTV from Analytical Exercise 1"
     ],
     [
      "₹15,000",
      "is the new CAC from Step 1"
     ]
    ],
    "so": "So, each rupee of marketing now returns only ₹1.92."
   },
   {
    "t": "Find the new payback period",
    "s": [
     "We divide the new CAC by the monthly contribution of ₹1,200."
    ],
    "calc": "Payback = 15,000 ÷ 1,200 = 12.5 months",
    "from": [
     [
      "₹15,000",
      "is the new CAC"
     ],
     [
      "₹1,200",
      "is the monthly contribution"
     ]
    ],
    "so": "So, payback stretches from 10 months to 12.5 months."
   },
   {
    "t": "Look only at the extra spend and the extra customers (marginal CAC)",
    "s": [
     "The plan adds ₹60 Cr of spend (120 − 60) and 30,000 customers (80,000 − 50,000). Dividing the extra spend by the extra customers shows what each additional customer really costs."
    ],
    "calc": "Marginal CAC = (120 − 60) Cr ÷ (80,000 − 50,000) = 60,00,00,000 ÷ 30,000 = ₹20,000\nMarginal LTV ÷ CAC = 28,800 ÷ 20,000 = 1.44×\nMarginal payback = 20,000 ÷ 1,200 = 16.7 months",
    "from": [
     [
      "120 and 60",
      "are the proposed and current spend in crore"
     ],
     [
      "80,000 and 50,000",
      "are the proposed and current customers"
     ],
     [
      "₹28,800",
      "is the LTV"
     ]
    ],
    "so": "So, each extra customer costs ₹20,000 and returns only 1.44×."
   }
  ],
  "answer": "Under the proposal the average CAC becomes <b>₹15,000</b>, LTV ÷ CAC falls to <b>1.92×</b> and payback rises to <b>12.5 months</b>. The extra customers alone cost <mark>₹20,000 each and return only 1.44×</mark>."
 },
 {
  "find": "We need to decide whether LearnFast should approve the growth proposal, whether growth is becoming more or less attractive, and when acquisition stops creating value.",
  "given": [
   [
    "Marginal CAC",
    "₹20,000",
    "Analytical Exercise 2, Step 4."
   ],
   [
    "Marginal LTV ÷ CAC",
    "1.44×",
    "Analytical Exercise 2, Step 4."
   ],
   [
    "LTV",
    "₹28,800",
    "Analytical Exercise 1."
   ]
  ],
  "steps": [
   {
    "t": "Judge the extra spend on the extra customers",
    "s": [
     "The first ₹60 Cr already wins the cheapest customers. The next ₹60 Cr wins 30,000 more customers at ₹20,000 each, so each extra customer leaves only ₹8,800 before fixed costs."
    ],
    "calc": "Value per extra customer = 28,800 − 20,000 = ₹8,800",
    "from": [
     [
      "₹28,800",
      "is the LTV"
     ],
     [
      "₹20,000",
      "is the marginal CAC"
     ]
    ],
    "so": "So, the extra customers are much less valuable than the existing ones."
   },
   {
    "t": "Decide if growth is becoming more or less attractive",
    "s": [
     "Each new rupee of marketing buys fewer customers than the one before, so the marginal CAC rises. Growth is therefore becoming less attractive."
    ],
    "so": "So, growth is becoming less attractive, because each extra rupee of marketing wins fewer customers."
   },
   {
    "t": "Find where acquisition stops creating value",
    "s": [
     "A customer stops creating any value when its cost equals its lifetime value. If we use the 3× benchmark instead, we divide the LTV by 3.",
     "Today's average CAC is ₹12,000, which is already above ₹9,600. So even today LearnFast does not meet the 3× target, and adding more expensive customers moves it further away."
    ],
    "calc": "Break-even CAC = LTV = ₹28,800\nCAC at the 3× benchmark = 28,800 ÷ 3 = ₹9,600",
    "from": [
     [
      "₹28,800",
      "is the LTV"
     ],
     [
      "3",
      "is the benchmark ratio"
     ]
    ],
    "so": "So, acquisition creates no value once marginal CAC reaches ₹28,800, and on the 3× standard it already stopped at ₹9,600."
   }
  ],
  "answer": "<mark>LearnFast should not approve the proposal as it stands.</mark> Growth is becoming less attractive because the extra customers cost ₹20,000 each and return only 1.44×. Acquisition stops creating value when marginal CAC reaches the LTV of ₹28,800, and on a 3× standard it already stopped at ₹9,600."
 },
 {
  "find": "We need to find the contribution, LTV, LTV ÷ CAC and payback for Segment A (university students) and Segment B (working professionals).",
  "given": [
   [
    "Segment A fee and variable cost",
    "₹800 and ₹200 a month",
    "Exhibit 3, Segment A."
   ],
   [
    "Segment A CAC and lifetime",
    "₹5,000 and 18 months",
    "Exhibit 3, Segment A."
   ],
   [
    "Segment B fee and variable cost",
    "₹2,500 and ₹500 a month",
    "Exhibit 3, Segment B."
   ],
   [
    "Segment B CAC and lifetime",
    "₹25,000 and 36 months",
    "Exhibit 3, Segment B."
   ]
  ],
  "steps": [
   {
    "t": "Find the monthly contribution for each segment",
    "s": [
     "For each segment we subtract the monthly variable cost from the monthly fee."
    ],
    "calc": "Segment A: 800 − 200 = ₹600 a month\nSegment B: 2,500 − 500 = ₹2,000 a month",
    "from": [
     [
      "₹800 and ₹200",
      "are Segment A's fee and cost"
     ],
     [
      "₹2,500 and ₹500",
      "are Segment B's fee and cost"
     ]
    ],
    "so": "So, a professional gives more than three times the monthly contribution of a student."
   },
   {
    "t": "Find the LTV for each segment",
    "s": [
     "We multiply the monthly contribution by the number of months the customer stays."
    ],
    "calc": "Segment A: 600 × 18 = ₹10,800\nSegment B: 2,000 × 36 = ₹72,000",
    "from": [
     [
      "₹600 and ₹2,000",
      "are the contributions from Step 1"
     ],
     [
      "18 and 36",
      "are the lifetimes from Exhibit 3"
     ]
    ],
    "so": "So, a professional is worth ₹72,000 and a student ₹10,800 over their life."
   },
   {
    "t": "Find LTV ÷ CAC for each segment",
    "s": [
     "We divide each LTV by that segment's CAC."
    ],
    "calc": "Segment A: 10,800 ÷ 5,000 = 2.16×\nSegment B: 72,000 ÷ 25,000 = 2.88×",
    "from": [
     [
      "₹10,800 and ₹72,000",
      "are the LTVs from Step 2"
     ],
     [
      "₹5,000 and ₹25,000",
      "are the CACs from Exhibit 3"
     ]
    ],
    "so": "So, professionals return more for every rupee of acquisition spend."
   },
   {
    "t": "Find the payback period for each segment",
    "s": [
     "We divide each CAC by that segment's monthly contribution."
    ],
    "calc": "Segment A: 5,000 ÷ 600 = 8.3 months\nSegment B: 25,000 ÷ 2,000 = 12.5 months",
    "from": [
     [
      "₹5,000 and ₹25,000",
      "are the CACs"
     ],
     [
      "₹600 and ₹2,000",
      "are the contributions from Step 1"
     ]
    ],
    "so": "So, students pay back faster, in 8.3 months, against 12.5 months for professionals."
   }
  ],
  "answer": "Students: contribution <b>₹600</b>, LTV <b>₹10,800</b>, LTV ÷ CAC <b>2.16×</b>, payback <b>8.3 months</b>. Professionals: contribution <b>₹2,000</b>, LTV <b>₹72,000</b>, LTV ÷ CAC <mark>2.88×</mark>, payback <b>12.5 months</b>."
 },
 {
  "find": "We need to choose which segment to prioritise, which creates more value, and which carries more risk.",
  "given": [
   [
    "Segment A LTV, CAC, ratio, payback",
    "₹10,800, ₹5,000, 2.16×, 8.3 months",
    "Analytical Exercise 3."
   ],
   [
    "Segment B LTV, CAC, ratio, payback",
    "₹72,000, ₹25,000, 2.88×, 12.5 months",
    "Analytical Exercise 3."
   ]
  ],
  "steps": [
   {
    "t": "Find the value each customer leaves after paying for itself",
    "s": [
     "We subtract the CAC from the LTV for each segment."
    ],
    "calc": "Segment A: 10,800 − 5,000 = ₹5,800\nSegment B: 72,000 − 25,000 = ₹47,000",
    "from": [
     [
      "₹10,800 and ₹72,000",
      "are the LTVs"
     ],
     [
      "₹5,000 and ₹25,000",
      "are the CACs"
     ]
    ],
    "so": "So, each professional leaves about eight times more value than each student."
   },
   {
    "t": "Compare the return per rupee",
    "s": [
     "Professionals return 2.88× against 2.16× for students, so each rupee of marketing also works harder in Segment B."
    ],
    "so": "So, Segment B also gives a better return on each rupee of marketing."
   },
   {
    "t": "Compare the risk",
    "s": [
     "More money is at stake for each professional (₹25,000 against ₹5,000), and it takes 12.5 months to recover instead of 8.3. Segment B's value also depends on customers staying 36 months. If professionals left after 24 months, their LTV would fall to 2,000 × 24 = ₹48,000 and the ratio to 1.92×."
    ],
    "calc": "If lifetime fell to 24 months: 2,000 × 24 = ₹48,000; 48,000 ÷ 25,000 = 1.92×",
    "from": [
     [
      "₹2,000",
      "is Segment B's monthly contribution"
     ],
     [
      "24",
      "is a test lifetime in months"
     ],
     [
      "₹25,000",
      "is Segment B's CAC"
     ]
    ],
    "so": "So, Segment B carries the greater risk."
   }
  ],
  "answer": "<mark>Prioritise working professionals.</mark> They create more value (₹47,000 per customer against ₹5,800, and 2.88× against 2.16×). They also carry more risk, because ₹25,000 is at stake per customer, payback takes 12.5 months, and the value depends on the 36-month lifetime holding."
 },
 {
  "find": "We need to find the contribution, LTV and LTV ÷ CAC for Option A (keep the current price) and Option B (raise the price), using the current CAC of ₹12,000.",
  "given": [
   [
    "Option A fee, cost, lifetime",
    "₹1,500, ₹300, 24 months",
    "Exhibit 4, Option A."
   ],
   [
    "Option B fee, cost, lifetime",
    "₹1,800, ₹300, 20 months",
    "Exhibit 4, Option B (the higher price causes more cancellations)."
   ],
   [
    "Current CAC",
    "₹12,000",
    "Analytical Exercise 1."
   ]
  ],
  "steps": [
   {
    "t": "Find the monthly contribution for each option",
    "s": [
     "We subtract the ₹300 variable cost from each fee."
    ],
    "calc": "Option A: 1,500 − 300 = ₹1,200\nOption B: 1,800 − 300 = ₹1,500",
    "from": [
     [
      "₹1,500 and ₹1,800",
      "are the fees in Exhibit 4"
     ],
     [
      "₹300",
      "is the variable cost"
     ]
    ],
    "so": "So, the higher price adds ₹300 of contribution every month."
   },
   {
    "t": "Find the LTV for each option",
    "s": [
     "We multiply each monthly contribution by the number of months a customer stays under that option."
    ],
    "calc": "Option A: 1,200 × 24 = ₹28,800\nOption B: 1,500 × 20 = ₹30,000",
    "from": [
     [
      "₹1,200 and ₹1,500",
      "are from Step 1"
     ],
     [
      "24 and 20",
      "are the lifetimes in Exhibit 4"
     ]
    ],
    "so": "So, even with 4 fewer months, the higher price gives a larger LTV."
   },
   {
    "t": "Find LTV ÷ CAC and payback for each option",
    "s": [
     "We divide each LTV by the current CAC of ₹12,000, and the CAC by each monthly contribution."
    ],
    "calc": "Option A: 28,800 ÷ 12,000 = 2.4×; payback 12,000 ÷ 1,200 = 10 months\nOption B: 30,000 ÷ 12,000 = 2.5×; payback 12,000 ÷ 1,500 = 8 months",
    "from": [
     [
      "₹28,800 and ₹30,000",
      "are the LTVs from Step 2"
     ],
     [
      "₹12,000",
      "is the current CAC"
     ]
    ],
    "so": "So, Option B improves both the ratio and the payback."
   }
  ],
  "answer": "Option A: contribution <b>₹1,200</b>, LTV <b>₹28,800</b>, LTV ÷ CAC <b>2.4×</b>. Option B: contribution <b>₹1,500</b>, LTV <b>₹30,000</b>, LTV ÷ CAC <mark>2.5×</mark>, with payback falling from 10 to 8 months."
 },
 {
  "find": "We need to decide whether the price increase is attractive, whether raising the price creates more value than buying more customers, and what this shows about pricing power.",
  "given": [
   [
    "Option A and B LTV",
    "₹28,800 and ₹30,000",
    "Analytical Exercise 4."
   ],
   [
    "Option A and B payback",
    "10 and 8 months",
    "Analytical Exercise 4."
   ],
   [
    "Marginal CAC of extra customers",
    "₹20,000",
    "Analytical Exercise 2."
   ]
  ],
  "steps": [
   {
    "t": "Check whether the price rise helps",
    "s": [
     "The LTV rises from ₹28,800 to ₹30,000 even though customers stay 4 months less, and payback shortens from 10 to 8 months."
    ],
    "calc": "Gain in LTV = 30,000 − 28,800 = ₹1,200 per customer",
    "from": [
     [
      "₹30,000 and ₹28,800",
      "are the LTVs of Options B and A"
     ]
    ],
    "so": "So, the price increase is attractive."
   },
   {
    "t": "Compare pricing with buying more customers",
    "s": [
     "A price rise improves every customer at no extra acquisition cost. Buying extra customers costs ₹20,000 each and returns only 1.44×. Improving each customer is therefore the stronger lever here."
    ],
    "so": "So, raising the price is the stronger lever than buying more customers here."
   },
   {
    "t": "Explain what this says about pricing power",
    "s": [
     "Pricing power means being able to raise prices without losing many customers. LearnFast can raise the fee by 20% (from ₹1,500 to ₹1,800) while lifetime falls only from 24 to 20 months, which is evidence that customers value the product."
    ],
    "calc": "Price change = (1,800 − 1,500) ÷ 1,500 = 20%",
    "from": [
     [
      "₹1,800 and ₹1,500",
      "are the new and current fees"
     ]
    ],
    "so": "So, a 20% price rise that loses only 4 months of customer life shows that LearnFast has some pricing power."
   }
  ],
  "answer": "<mark>Yes, the price increase is attractive:</mark> LTV rises to ₹30,000 and payback falls to 8 months. Raising price improves every customer at no extra CAC, which is worth more than buying extra customers at a marginal ₹20,000 each. Keeping most customers after a 20% price rise is evidence of pricing power."
 },
 {
  "find": "We need to estimate the effect of the three board options (growth, retention, pricing) on LTV, LTV ÷ CAC, payback and the value created.",
  "given": [
   [
    "Monthly contribution today",
    "₹1,200",
    "Analytical Exercise 1."
   ],
   [
    "Current CAC and LTV",
    "₹12,000 and ₹28,800",
    "Analytical Exercise 1."
   ],
   [
    "Retention option",
    "Lifetime 24 → 36 months for ₹20 Cr a year",
    "Exhibit 5, Option 2."
   ],
   [
    "Pricing option",
    "₹1,800 fee, 20-month lifetime",
    "Exhibit 4, Option B."
   ],
   [
    "Growth option",
    "Marginal CAC ₹20,000",
    "Analytical Exercise 2."
   ],
   [
    "New customers each year",
    "50,000",
    "Exhibit 1 (one yearly group, or cohort)."
   ]
  ],
  "steps": [
   {
    "t": "Option 1, growth: look at the extra customers",
    "s": [
     "Doubling marketing keeps LTV at ₹28,800 but the extra customers cost ₹20,000 each."
    ],
    "calc": "Marginal LTV ÷ CAC = 28,800 ÷ 20,000 = 1.44×; payback = 20,000 ÷ 1,200 = 16.7 months",
    "from": [
     [
      "₹28,800",
      "is the LTV"
     ],
     [
      "₹20,000",
      "is the marginal CAC"
     ],
     [
      "₹1,200",
      "is the monthly contribution"
     ]
    ],
    "so": "So, growth adds customers that barely pay back."
   },
   {
    "t": "Option 1, growth: value for one year of extra customers",
    "s": [
     "The growth plan wins 30,000 extra customers a year. Each one brings ₹28,800 over its life and costs ₹20,000 to win, so each leaves ₹8,800.",
     "Across 30,000 customers that is about ₹26.4 Cr of value. But it needs ₹60 Cr of extra marketing every year, and it returns only 1.44× on that money, far below the 3× usually needed to also cover fixed costs and the wait for the money."
    ],
    "calc": "Value per extra customer = 28,800 − 20,000 = ₹8,800\nValue for 30,000 customers = 8,800 × 30,000 = ₹26,40,00,000 = ₹26.4 Cr",
    "from": [
     [
      "28,800",
      "is the LTV from Analytical Exercise 1"
     ],
     [
      "20,000",
      "is the marginal CAC from Analytical Exercise 2"
     ],
     [
      "30,000",
      "is 80,000 − 50,000 new customers from Exhibit 2"
     ]
    ],
    "so": "So, growth adds about ₹26.4 Cr a year, but at a thin 1.44× return on ₹60 Cr of extra spending, so a small rise in CAC or fall in lifetime would wipe it out."
   },
   {
    "t": "Option 2, retention: find the new LTV",
    "s": [
     "If customers stay 36 months instead of 24, each still gives ₹1,200 a month."
    ],
    "calc": "LTV = 1,200 × 36 = ₹43,200; LTV ÷ CAC = 43,200 ÷ 12,000 = 3.6×; payback still 12,000 ÷ 1,200 = 10 months",
    "from": [
     [
      "₹1,200",
      "is the monthly contribution"
     ],
     [
      "36",
      "is the new lifetime from Exhibit 5"
     ],
     [
      "₹12,000",
      "is the current CAC"
     ]
    ],
    "so": "So, retention raises the ratio to 3.6× without changing payback."
   },
   {
    "t": "Option 2, retention: value for one yearly group of customers",
    "s": [
     "Each customer gains ₹43,200 − ₹28,800 = ₹14,400. For a group of 50,000 new customers this is ₹72 crore, against a cost of ₹20 crore a year."
    ],
    "calc": "Gain = (43,200 − 28,800) × 50,000 = 14,400 × 50,000 = ₹72,00,00,000 = ₹72 Cr\nNet gain after the programme cost = 72 − 20 = ₹52 Cr a year",
    "from": [
     [
      "₹43,200 and ₹28,800",
      "are the new and current LTV"
     ],
     [
      "50,000",
      "is one year's new customers"
     ]
    ],
    "so": "So, retention adds about ₹72 Cr per yearly group for ₹20 Cr a year, a net gain of about ₹52 Cr, and it also helps customers LearnFast already has."
   },
   {
    "t": "Option 3, pricing: value for one yearly group",
    "s": [
     "With the price rise, LTV is ₹30,000, the ratio is 2.5× and payback is 8 months (from Analytical Exercise 4). Each customer gains ₹1,200.",
     "The price rise needs no extra spending, so all of the ₹6 Cr is a gain, and it applies to every customer who pays the new price, not only the new ones."
    ],
    "calc": "Gain = (30,000 − 28,800) × 50,000 = 1,200 × 50,000 = ₹6,00,00,000 = ₹6 Cr",
    "from": [
     [
      "₹30,000 and ₹28,800",
      "are the pricing and current LTV"
     ],
     [
      "50,000",
      "is one year's new customers"
     ]
    ],
    "so": "So, pricing adds about ₹6 Cr per yearly group."
   }
  ],
  "answer": "Growth: LTV ₹28,800, marginal <b>1.44×</b>, payback 16.7 months, about +₹26.4 Cr a year for ₹60 Cr of extra spend. Retention: LTV <b>₹43,200</b>, <mark>3.6×</mark>, payback 10 months, about <b>+₹72 Cr</b> per yearly group for ₹20 Cr a year (net about ₹52 Cr). Pricing: LTV <b>₹30,000</b>, 2.5×, payback 8 months, about <b>+₹6 Cr</b> per yearly group with no extra spending."
 },
 {
  "find": "We need to recommend a strategy to the board and choose the one measure to track.",
  "given": [
   [
    "Retention value",
    "about +₹72 Cr per yearly group for ₹20 Cr a year",
    "Analytical Exercise 5."
   ],
   [
    "Pricing value",
    "about +₹6 Cr per yearly group",
    "Analytical Exercise 5."
   ],
   [
    "Growth",
    "marginal LTV ÷ CAC 1.44×",
    "Analytical Exercise 5."
   ]
  ],
  "steps": [
   {
    "t": "Rank the three options by value",
    "s": [
     "Retention adds the most value: about ₹72 Cr per yearly group for ₹20 Cr a year, a net gain of about ₹52 Cr, and its LTV ÷ CAC of 3.6× is the only one above the 3× target.",
     "Acquisition adds about ₹26.4 Cr a year, which is more than pricing in rupees, but it needs ₹60 Cr of extra marketing every year and returns only 1.44×, so it carries the most risk and the thinnest safety margin.",
     "Pricing adds about ₹6 Cr per yearly group with no extra spending, raises LTV ÷ CAC to 2.5× and shortens payback to 8 months."
    ],
    "so": "So, judged by value for each rupee spent and by risk, the order is retention, then pricing, then acquisition."
   },
   {
    "t": "Turn the ranking into a plan",
    "s": [
     "First, fund the retention programme now, because it improves every customer, including those already acquired. Second, test the price rise on new customers to confirm how many cancel. Third, cap marketing spend at the point where marginal LTV ÷ CAC falls below about 3×."
    ],
    "so": "So, the plan is: retention first, a tested price rise second, and acquisition spending capped."
   },
   {
    "t": "Choose one measure to track",
    "s": [
     "LTV ÷ CAC for the marginal customer is the best single measure, because it shows whether the next rupee of marketing still earns more than it costs."
    ],
    "so": "So, the Board should track LTV ÷ CAC for the marginal customer."
   }
  ],
  "answer": "<mark>Pursue retention first</mark>, then test pricing, and limit acquisition. Retention creates the most value, then pricing, then acquisition. If only one measure can be tracked, it should be <b>LTV ÷ CAC on the marginal customer</b>."
 }
];
