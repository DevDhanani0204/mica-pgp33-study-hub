/* Workbook solutions: Session 15-16 NexaGroup. Index-aligned with HB.cases.s15.qs */
HB.wb = HB.wb || {};
HB.wb["s15"] = [
 {
  "find": "We need to explain why the Board may be worried even though revenue and EBIT are growing.",
  "given": [
   [
    "Revenue FY24 → FY26",
    "₹44,000 → ₹50,000 Cr",
    "Exhibit 1."
   ],
   [
    "EBIT FY24 → FY26",
    "₹5,720 → ₹6,000 Cr",
    "Exhibit 1."
   ],
   [
    "Invested capital FY24 → FY26",
    "₹29,000 → ₹35,000 Cr",
    "Exhibit 1."
   ],
   [
    "NOPAT FY24 → FY26",
    "₹4,290 → ₹4,500 Cr",
    "Exhibit 1 (EBIT × 0.75)."
   ],
   [
    "WACC",
    "10%",
    "Exhibit 1."
   ]
  ],
  "steps": [
   {
    "t": "Find how fast capital grew",
    "s": [
     "We compare FY26 invested capital with FY24."
    ],
    "calc": "Growth = (35,000 − 29,000) ÷ 29,000 = 6,000 ÷ 29,000 = 20.7%",
    "from": [
     [
      "35,000 and 29,000",
      "are the invested capital figures from Exhibit 1"
     ]
    ],
    "so": "So, invested capital grew by 20.7%."
   },
   {
    "t": "Find how fast after-tax profit grew",
    "s": [
     "NOPAT is EBIT after 25% tax. We compare FY26 with FY24."
    ],
    "calc": "Growth = (4,500 − 4,290) ÷ 4,290 = 210 ÷ 4,290 = 4.9%",
    "so": "So, NOPAT grew by only 4.9%."
   },
   {
    "t": "Find what happened to ROIC",
    "s": [
     "ROIC is NOPAT divided by invested capital."
    ],
    "calc": "FY24: 4,290 ÷ 29,000 = 14.8%\nFY26: 4,500 ÷ 35,000 = 12.9%",
    "so": "So, ROIC fell from 14.8% to 12.9% because capital grew much faster than profit."
   },
   {
    "t": "Find why ROIC fell: margin and capital turns",
    "s": [
     "ROIC is made of two parts multiplied together: the NOPAT margin (how many paise of after-tax profit we keep from each rupee of sales) and capital turns (how many rupees of sales each rupee of capital produces).",
     "If we check both parts for FY24 and FY26, we can see which one caused the fall.",
     "Revenue grew 13.6% (from ₹44,000 Cr to ₹50,000 Cr), but NOPAT grew only 4.9%, so the margin shrank. Capital grew 20.7%, faster than revenue, so each rupee of capital produced fewer sales."
    ],
    "calc": "NOPAT margin: FY24 4,290 ÷ 44,000 = 9.75%;  FY26 4,500 ÷ 50,000 = 9.0%\nCapital turns: FY24 44,000 ÷ 29,000 = 1.52×;  FY26 50,000 ÷ 35,000 = 1.43×\nROIC check: FY24 9.75% × 1.52 = 14.8%;  FY26 9.0% × 1.43 = 12.9%",
    "from": [
     [
      "4,290 and 4,500",
      "are NOPAT for FY24 and FY26 from Exhibit 1"
     ],
     [
      "44,000 and 50,000",
      "are revenue for FY24 and FY26 from Exhibit 1"
     ],
     [
      "29,000 and 35,000",
      "are invested capital for FY24 and FY26 from Exhibit 1"
     ]
    ],
    "so": "So, both parts got worse: the group keeps less profit from each rupee of sales, and it needs more capital for each rupee of sales."
   },
   {
    "t": "Find what happened to economic profit",
    "s": [
     "Economic profit is the profit left after paying a 10% yearly charge for all the money tied up in the business.",
     "The charge is 10% of invested capital: 10% of ₹29,000 Cr is ₹2,900 Cr in FY24, and 10% of ₹35,000 Cr is ₹3,500 Cr in FY26.",
     "We subtract each charge from that year's NOPAT."
    ],
    "calc": "FY24: 4,290 − 2,900 = 1,390\nFY26: 4,500 − 3,500 = 1,000\nChange = (1,000 − 1,390) ÷ 1,390 = −28%",
    "from": [
     [
      "2,900 and 3,500",
      "are 10% of 29,000 and 35,000"
     ]
    ],
    "so": "So, economic profit fell by <mark>28%</mark>, from ₹1,390 Cr to ₹1,000 Cr."
   }
  ],
  "answer": "Capital is growing faster than profit: invested capital rose <mark>20.7%</mark> while NOPAT rose only 4.9%. Both parts of ROIC weakened: the NOPAT margin fell from 9.75% to 9.0%, and capital turns fell from 1.52× to 1.43×. So ROIC fell from 14.8% to 12.9%, and economic profit fell 28%, from ₹1,390 Cr to ₹1,000 Cr. The group is growing in a way that creates less value each year."
 },
 {
  "find": "We need to find each division's capital turns, economic profit, and its share of group capital compared with its share of EBIT.",
  "given": [
   [
    "Revenue (₹ Cr)",
    "Consumer 18,000; B2B 12,000; Digital 8,000; Infra 12,000",
    "Exhibit 2."
   ],
   [
    "EBIT (₹ Cr)",
    "2,880; 1,680; 1,600; 360 (total 6,520)",
    "Exhibit 2."
   ],
   [
    "Invested capital (₹ Cr)",
    "9,000; 6,000; 4,000; 16,000 (total 35,000)",
    "Exhibit 2."
   ],
   [
    "Tax; WACC",
    "25%; 10%",
    "Exhibits 1 and 2."
   ]
  ],
  "steps": [
   {
    "t": "Find NOPAT for each division",
    "s": [
     "NOPAT is EBIT after 25% tax, so we multiply each EBIT by 0.75."
    ],
    "calc": "Consumer 2,880 × 0.75 = 2,160\nB2B 1,680 × 0.75 = 1,260\nDigital 1,600 × 0.75 = 1,200\nInfrastructure 360 × 0.75 = 270",
    "so": "So, NOPAT is ₹2,160, ₹1,260, ₹1,200 and ₹270 Cr."
   },
   {
    "t": "Find capital turns",
    "s": [
     "Capital turns are revenue divided by invested capital."
    ],
    "calc": "Consumer 18,000 ÷ 9,000 = 2.0×\nB2B 12,000 ÷ 6,000 = 2.0×\nDigital 8,000 ÷ 4,000 = 2.0×\nInfrastructure 12,000 ÷ 16,000 = 0.75×",
    "so": "So, three divisions turn their capital twice a year, and Infrastructure turns it only <mark>0.75×</mark>."
   },
   {
    "t": "Find economic profit",
    "s": [
     "Economic profit is NOPAT minus the capital charge, which is 10% of invested capital."
    ],
    "calc": "Consumer 2,160 − 900 = 1,260\nB2B 1,260 − 600 = 660\nDigital 1,200 − 400 = 800\nInfrastructure 270 − 1,600 = −1,330",
    "from": [
     [
      "900, 600, 400, 1,600",
      "are 10% of each division's capital"
     ]
    ],
    "so": "So, Infrastructure destroys <mark>₹1,330 Cr</mark> a year, and the other three create ₹2,720 Cr together."
   },
   {
    "t": "Find each share of group capital",
    "s": [
     "We divide each division's capital by the total of ₹35,000 Cr."
    ],
    "calc": "Consumer 9,000 ÷ 35,000 = 25.7%\nB2B 6,000 ÷ 35,000 = 17.1%\nDigital 4,000 ÷ 35,000 = 11.4%\nInfrastructure 16,000 ÷ 35,000 = 45.7%",
    "so": "So, Infrastructure holds almost half the group's capital."
   },
   {
    "t": "Find each share of EBIT",
    "s": [
     "We divide each division's EBIT by the divisional total of ₹6,520 Cr."
    ],
    "calc": "Consumer 2,880 ÷ 6,520 = 44.2%\nB2B 1,680 ÷ 6,520 = 25.8%\nDigital 1,600 ÷ 6,520 = 24.5%\nInfrastructure 360 ÷ 6,520 = 5.5%",
    "from": [
     [
      "6,520",
      "is 2,880 + 1,680 + 1,600 + 360; group EBIT is ₹6,000 Cr after ₹520 Cr of corporate cost"
     ]
    ],
    "so": "So, Infrastructure uses 45.7% of the capital and earns only 5.5% of the EBIT."
   },
   {
    "t": "Connect the divisions to the group total",
    "s": [
     "The four divisions' EBIT adds up to ₹6,520 Cr, but the group's EBIT in Exhibit 1 is only ₹6,000 Cr. The difference of ₹520 Cr is the cost of running the head office, called corporate cost.",
     "After 25% tax, that corporate cost reduces NOPAT by ₹390 Cr, and so it also reduces economic profit by ₹390 Cr.",
     "The four divisions' economic profit adds up to ₹1,390 Cr. Taking away the ₹390 Cr gives the group figure of ₹1,000 Cr from Exhibit 1, so our division numbers agree with the group."
    ],
    "calc": "Corporate cost = 6,520 − 6,000 = 520\nAfter tax = 520 × 0.75 = 390\nDivisional EP = 1,260 + 660 + 800 − 1,330 = 1,390\nGroup EP = 1,390 − 390 = 1,000",
    "from": [
     [
      "6,520",
      "is the sum of the four EBIT figures in Exhibit 2"
     ],
     [
      "6,000",
      "is group EBIT for FY26 in Exhibit 1"
     ],
     [
      "1,000",
      "is group economic profit for FY26 in Exhibit 1"
     ]
    ],
    "so": "So, the division figures add up to the group's ₹1,000 Cr once the ₹390 Cr after-tax head-office cost is taken off."
   }
  ],
  "answer": "Turns: Consumer, B2B and Digital 2.0×; Infrastructure <mark>0.75×</mark>. EP: Consumer ₹1,260 Cr, B2B ₹660 Cr, Digital ₹800 Cr, Infrastructure <mark>−₹1,330 Cr</mark>. Infrastructure holds 45.7% of capital and earns 5.5% of EBIT.",
  "check": "Check: 2,160 + 1,260 + 1,200 + 270 = 4,890 of divisional NOPAT; 4,890 − 390 = 4,500, which is group NOPAT in Exhibit 1."
 },
 {
  "find": "We need to say where NexaGroup creates value and where its capital is trapped.",
  "given": [
   [
    "Divisional EP",
    "Consumer ₹1,260; Digital ₹800; B2B ₹660; Infra −₹1,330 Cr",
    "From Analytical exercise 1."
   ],
   [
    "Infrastructure",
    "₹16,000 Cr capital; ROIC 1.7%; market growth 4%",
    "Exhibit 2."
   ],
   [
    "Infrastructure position",
    "weak cost position; low pricing power",
    "Exhibit 3."
   ]
  ],
  "steps": [
   {
    "t": "Find where value is created",
    "s": [
     "A division creates value when its economic profit is positive.",
     "Consumer, Digital and B2B all earn well above the 10% WACC."
    ],
    "so": "So, value is created in Consumer (₹1,260 Cr), Digital (₹800 Cr) and B2B (₹660 Cr)."
   },
   {
    "t": "Find where capital is trapped",
    "s": [
     "Infrastructure holds ₹16,000 Cr of capital and earns 1.7% on it.",
     "Its cost position is weak, its pricing power is low, and its market grows only 4% a year, so the return is unlikely to improve on its own."
    ],
    "so": "So, capital is trapped in <mark>Infrastructure</mark>."
   }
  ],
  "answer": "Value is created in Consumer (₹1,260 Cr), Digital (₹800 Cr) and B2B (₹660 Cr). Capital is trapped in <mark>Infrastructure</mark>: ₹16,000 Cr earning 1.7%, with a weak cost position, low pricing power and 4% market growth."
 },
 {
  "find": "We need to decide where to put ₹5,000 Cr of new capital.",
  "given": [
   [
    "EP added by each growth option (₹ Cr)",
    "AI suite 575; geo-expansion 450; B2B cross-sell 217.5; premium 175; Tier 2/3 210; Infra capacity −90",
    "From Analytical exercise 2."
   ],
   [
    "Investment needed (₹ Cr)",
    "1,000; 1,500; 300; 500; 1,500; 3,000",
    "Exhibit 4."
   ]
  ],
  "steps": [
   {
    "t": "Remove the option that destroys value",
    "s": [
     "Infrastructure capacity expansion earns 7% on ₹3,000 Cr, which is below the 10% WACC."
    ],
    "so": "So, none of the money goes to Infrastructure."
   },
   {
    "t": "Rank the options by value per rupee",
    "s": [
     "When money is limited, we should fund first the ideas that create the most economic profit for each rupee they need. We divide each option's Year 3 economic profit by its investment.",
     "B2B cross-sell creates 72.5 paise of economic profit a year for every rupee invested, the best of all. Tier 2/3 cities create only 14 paise per rupee, the lowest of the value-creating options, so it would be the first to drop if money ran short."
    ],
    "calc": "B2B cross-sell 217.5 ÷ 300 = 0.725\nAI suite 575 ÷ 1,000 = 0.575\nPremium range 175 ÷ 500 = 0.35\nGeographic expansion 450 ÷ 1,500 = 0.30\nTier 2/3 cities 210 ÷ 1,500 = 0.14\nInfrastructure capacity −90 ÷ 3,000 = −0.03",
    "from": [
     [
      "217.5, 575, 175, 450, 210, −90",
      "are the Year 3 economic profit figures from Analytical exercise 2"
     ],
     [
      "300, 1,000, 500, 1,500, 3,000",
      "are the investments in Exhibit 4"
     ]
    ],
    "so": "So, the order is B2B cross-sell, AI suite, premium range, geographic expansion and then Tier 2/3 cities, with Infrastructure capacity last because it loses value."
   },
   {
    "t": "Add up the value-creating options",
    "s": [
     "The other five options all have positive economic profit. We add their investments to see if they fit inside ₹5,000 Cr."
    ],
    "calc": "1,000 + 1,500 + 300 + 500 + 1,500 = 4,800",
    "so": "So, all five fit, using ₹4,800 Cr and leaving ₹200 Cr in reserve."
   },
   {
    "t": "Add up the economic profit",
    "s": [
     "We add the Year 3 economic profit of the five options."
    ],
    "calc": "575 + 450 + 217.5 + 175 + 210 = 1,627.5",
    "so": "So, the five options add about <mark>₹1,628 Cr</mark> of economic profit a year."
   }
  ],
  "answer": "Put it into the five options that earn above WACC: Digital AI suite (₹1,000 Cr), Digital geographic expansion (₹1,500 Cr), B2B cross-sell (₹300 Cr), Consumer premium range (₹500 Cr) and Consumer Tier 2/3 (₹1,500 Cr). They use ₹4,800 Cr and add about <mark>₹1,628 Cr</mark> of EP; keep ₹200 Cr in reserve and put nothing into Infrastructure."
 },
 {
  "find": "We need to find, for each growth initiative, the incremental EBIT margin, NOPAT, ROIC and Year 3 economic profit.",
  "given": [
   [
    "Tier 2/3 cities",
    "Invest ₹1,500; revenue +₹4,000; EBIT +₹480 Cr",
    "Exhibit 4."
   ],
   [
    "Premium range",
    "₹500; +₹1,500; +₹300 Cr",
    "Exhibit 4."
   ],
   [
    "B2B cross-sell",
    "₹300; +₹1,500; +₹330 Cr",
    "Exhibit 4."
   ],
   [
    "Digital AI suite",
    "₹1,000; +₹3,000; +₹900 Cr",
    "Exhibit 4."
   ],
   [
    "Digital geo-expansion",
    "₹1,500; +₹4,000; +₹800 Cr",
    "Exhibit 4."
   ],
   [
    "Infra capacity",
    "₹3,000; +₹3,500; +₹280 Cr",
    "Exhibit 4."
   ],
   [
    "Tax; WACC",
    "25%; 10%",
    "Exhibits 1 and 2."
   ]
  ],
  "steps": [
   {
    "t": "Learn the four measures",
    "s": [
     "Margin is extra EBIT divided by extra revenue. NOPAT is extra EBIT times 0.75.",
     "ROIC is NOPAT divided by the investment. Economic profit is NOPAT minus 10% of the investment.",
     "We use Year 3 figures, when each initiative has reached its full size."
    ],
    "so": "So, each initiative needs four short sums."
   },
   {
    "t": "Consumer: Tier 2/3 cities",
    "s": [
     "Consumer's Tier 2/3 cities needs ₹1,500 Cr of investment and, by Year 3, adds ₹4,000 Cr of revenue and ₹480 Cr of EBIT (Exhibit 4).",
     "Margin: every ₹100 of new sales brings ₹12 of EBIT. NOPAT: after 25% tax, ₹360 Cr of the ₹480 Cr is left.",
     "ROIC: ₹360 Cr on ₹1,500 Cr is 24%, which is above the 10% cost of money. Economic profit: the money costs 10% of ₹1,500 Cr, which is ₹150 Cr a year, so ₹360 Cr − ₹150 Cr leaves ₹210 Cr."
    ],
    "calc": "Margin = 480 ÷ 4,000 = 12%\nNOPAT = 480 × 0.75 = 360\nROIC = 360 ÷ 1,500 = 24%\nEP = 360 − 150 = 210",
    "so": "So, Tier 2/3 adds ₹210 Cr of EP."
   },
   {
    "t": "Consumer: premium range",
    "s": [
     "Consumer's premium product range needs ₹500 Cr of investment and, by Year 3, adds ₹1,500 Cr of revenue and ₹300 Cr of EBIT (Exhibit 4).",
     "Margin: every ₹100 of new sales brings ₹20 of EBIT. NOPAT: after 25% tax, ₹225 Cr of the ₹300 Cr is left.",
     "ROIC: ₹225 Cr on ₹500 Cr is 45%, which is above the 10% cost of money. Economic profit: the money costs 10% of ₹500 Cr, which is ₹50 Cr a year, so ₹225 Cr − ₹50 Cr leaves ₹175 Cr."
    ],
    "calc": "Margin = 300 ÷ 1,500 = 20%\nNOPAT = 300 × 0.75 = 225\nROIC = 225 ÷ 500 = 45%\nEP = 225 − 50 = 175",
    "so": "So, the premium range adds ₹175 Cr of EP."
   },
   {
    "t": "B2B: cross-sell",
    "s": [
     "B2B's cross-sell needs ₹300 Cr of investment and, by Year 3, adds ₹1,500 Cr of revenue and ₹330 Cr of EBIT (Exhibit 4).",
     "Margin: every ₹100 of new sales brings ₹22 of EBIT. NOPAT: after 25% tax, ₹247.5 Cr of the ₹330 Cr is left.",
     "ROIC: ₹247.5 Cr on ₹300 Cr is 82.5%, which is above the 10% cost of money. Economic profit: the money costs 10% of ₹300 Cr, which is ₹30 Cr a year, so ₹247.5 Cr − ₹30 Cr leaves ₹217.5 Cr."
    ],
    "calc": "Margin = 330 ÷ 1,500 = 22%\nNOPAT = 330 × 0.75 = 247.5\nROIC = 247.5 ÷ 300 = 82.5%\nEP = 247.5 − 30 = 217.5",
    "so": "So, cross-sell adds ₹217.5 Cr of EP and has the highest ROIC, <mark>82.5%</mark>."
   },
   {
    "t": "Digital: AI product suite",
    "s": [
     "Digital's AI product suite needs ₹1,000 Cr of investment and, by Year 3, adds ₹3,000 Cr of revenue and ₹900 Cr of EBIT (Exhibit 4).",
     "Margin: every ₹100 of new sales brings ₹30 of EBIT. NOPAT: after 25% tax, ₹675 Cr of the ₹900 Cr is left.",
     "ROIC: ₹675 Cr on ₹1,000 Cr is 67.5%, which is above the 10% cost of money. Economic profit: the money costs 10% of ₹1,000 Cr, which is ₹100 Cr a year, so ₹675 Cr − ₹100 Cr leaves ₹575 Cr."
    ],
    "calc": "Margin = 900 ÷ 3,000 = 30%\nNOPAT = 900 × 0.75 = 675\nROIC = 675 ÷ 1,000 = 67.5%\nEP = 675 − 100 = 575",
    "so": "So, the AI suite adds the most EP, <mark>₹575 Cr</mark>."
   },
   {
    "t": "Digital: geographic expansion",
    "s": [
     "Digital's geographic expansion needs ₹1,500 Cr of investment and, by Year 3, adds ₹4,000 Cr of revenue and ₹800 Cr of EBIT (Exhibit 4).",
     "Margin: every ₹100 of new sales brings ₹20 of EBIT. NOPAT: after 25% tax, ₹600 Cr of the ₹800 Cr is left.",
     "ROIC: ₹600 Cr on ₹1,500 Cr is 40%, which is above the 10% cost of money. Economic profit: the money costs 10% of ₹1,500 Cr, which is ₹150 Cr a year, so ₹600 Cr − ₹150 Cr leaves ₹450 Cr."
    ],
    "calc": "Margin = 800 ÷ 4,000 = 20%\nNOPAT = 800 × 0.75 = 600\nROIC = 600 ÷ 1,500 = 40%\nEP = 600 − 150 = 450",
    "so": "So, geographic expansion adds ₹450 Cr of EP."
   },
   {
    "t": "Infrastructure: capacity expansion",
    "s": [
     "Infrastructure's capacity expansion needs ₹3,000 Cr of investment and, by Year 3, adds ₹3,500 Cr of revenue and ₹280 Cr of EBIT (Exhibit 4).",
     "Margin: every ₹100 of new sales brings ₹8 of EBIT. NOPAT: after 25% tax, ₹210 Cr of the ₹280 Cr is left.",
     "ROIC: ₹210 Cr on ₹3,000 Cr is 7%, which is below the 10% cost of money. Economic profit: the money costs 10% of ₹3,000 Cr, which is ₹300 Cr a year, so ₹210 Cr − ₹300 Cr leaves minus ₹90 Cr."
    ],
    "calc": "Margin = 280 ÷ 3,500 = 8%\nNOPAT = 280 × 0.75 = 210\nROIC = 210 ÷ 3,000 = 7%\nEP = 210 − 300 = −90",
    "so": "So, capacity expansion earns 7%, below the 10% WACC, and <mark>reduces EP by ₹90 Cr</mark>."
   }
  ],
  "answer": "EP at Year 3: Digital AI suite <mark>+₹575 Cr</mark> (67.5% ROIC), Digital geo-expansion +₹450 Cr (40%), B2B cross-sell +₹217.5 Cr (82.5%), Consumer Tier 2/3 +₹210 Cr (24%), Consumer premium +₹175 Cr (45%). Infrastructure capacity earns 7% and <mark>destroys ₹90 Cr</mark>."
 },
 {
  "find": "We need to name the growth option that raises revenue and EBIT but should still be rejected.",
  "given": [
   [
    "Infrastructure capacity expansion",
    "Invest ₹3,000; revenue +₹3,500; EBIT +₹280 Cr",
    "Exhibit 4."
   ],
   [
    "Its ROIC and EP",
    "7%; −₹90 Cr",
    "From Analytical exercise 2."
   ],
   [
    "WACC",
    "10%",
    "Exhibit 1."
   ]
  ],
  "steps": [
   {
    "t": "Look at the growth it brings",
    "s": [
     "Capacity expansion adds ₹3,500 Cr of revenue and ₹280 Cr of EBIT, so on the income statement it looks like growth."
    ],
    "so": "So, it does raise revenue and EBIT."
   },
   {
    "t": "Compare its return with the cost of capital",
    "s": [
     "It needs ₹3,000 Cr and earns 7% after tax on it, while the money costs 10%.",
     "The capital charge is ₹300 Cr and the NOPAT is ₹210 Cr."
    ],
    "calc": "EP = 210 − 300 = −₹90 Cr a year",
    "so": "So, every year it makes the group ₹90 Cr worse off."
   }
  ],
  "answer": "<mark>Infrastructure capacity expansion</mark>. It adds ₹3,500 Cr of revenue and ₹280 Cr of EBIT, but it earns 7% on ₹3,000 Cr against a 10% WACC, so economic profit falls by ₹90 Cr a year."
 },
 {
  "find": "We need to sort the margin initiatives into genuine value creation and short-term cost cutting.",
  "given": [
   [
    "Procurement consolidation",
    "EBIT +₹400 Cr a year; one-off ₹150 Cr",
    "Exhibit 5."
   ],
   [
    "Shared-services transformation",
    "+₹300 Cr; ₹250 Cr",
    "Exhibit 5."
   ],
   [
    "Automation / AI",
    "+₹350 Cr; ₹400 Cr",
    "Exhibit 5."
   ],
   [
    "Product portfolio simplification",
    "+₹250 Cr; ₹75 Cr",
    "Exhibit 5."
   ],
   [
    "Infrastructure workforce restructuring",
    "+₹300 Cr; ₹500 Cr",
    "Exhibit 5."
   ]
  ],
  "steps": [
   {
    "t": "Find the yearly after-tax benefit",
    "s": [
     "We multiply each yearly EBIT benefit by 0.75 to get NOPAT."
    ],
    "calc": "Procurement 400 × 0.75 = 300\nShared services 300 × 0.75 = 225\nAutomation 350 × 0.75 = 262.5\nPortfolio 250 × 0.75 = 187.5\nInfra workforce 300 × 0.75 = 225",
    "so": "So, the yearly after-tax benefits range from ₹187.5 Cr to ₹300 Cr."
   },
   {
    "t": "Find the payback of each",
    "s": [
     "Payback is the one-off cost divided by the yearly NOPAT benefit."
    ],
    "calc": "Procurement 150 ÷ 300 = 0.5 years\nShared services 250 ÷ 225 = 1.1 years\nAutomation 400 ÷ 262.5 = 1.5 years\nPortfolio 75 ÷ 187.5 = 0.4 years\nInfra workforce 500 ÷ 225 = 2.2 years",
    "so": "So, four initiatives pay back within 1.5 years, and Infrastructure workforce takes 2.2 years."
   },
   {
    "t": "Sort them",
    "s": [
     "Procurement, shared services, portfolio simplification and automation change how the group buys, works and sells for good, and they pay back quickly.",
     "Infrastructure workforce restructuring cuts cost inside a business that still would not earn its WACC afterwards.",
     "There is a second reason to be careful. If NexaGroup sells Infrastructure, as the plan suggests, spending ₹500 Cr to restructure its workforce first would mostly help the buyer, not NexaGroup's shareholders."
    ],
    "so": "So, the first four are genuine value creation, and the Infrastructure cut is closer to short-term cost cutting."
   }
  ],
  "answer": "Genuine value creation: procurement consolidation, shared services, product portfolio simplification and automation, which change the economics permanently and pay back in 0.4–1.5 years. Closer to short-term cost cutting: <mark>Infrastructure workforce restructuring</mark>, with a 2.2-year payback inside a business that still will not earn its WACC."
 },
 {
  "find": "We need to decide whether releasing ₹1 of capital is worth as much as earning ₹1 more of profit.",
  "given": [
   [
    "WACC",
    "10%",
    "Exhibit 1."
   ],
   [
    "Inventory; receivables",
    "₹700 Cr; ₹500 Cr released, no EBIT change",
    "Exhibit 6."
   ],
   [
    "Surplus property",
    "₹400 Cr released; EBIT −₹20 Cr",
    "Exhibit 6."
   ],
   [
    "Cut Infrastructure capex",
    "₹1,000 Cr released; EBIT −₹100 Cr",
    "Exhibit 6."
   ],
   [
    "Divest Infrastructure",
    "₹16,000 Cr capital out; ₹12,000 Cr proceeds; EBIT −₹360 Cr",
    "Exhibits 2 and 6."
   ]
  ],
  "steps": [
   {
    "t": "Compare one rupee of each",
    "s": [
     "Releasing ₹1 of capital removes a capital charge of 10%, which is ₹0.10 of economic profit a year.",
     "Earning ₹1 more of after-tax profit adds the whole ₹1 of economic profit every year."
    ],
    "so": "So, one rupee of released capital is worth about one tenth of one rupee of recurring NOPAT."
   },
   {
    "t": "Find the EP gain from each capital lever",
    "s": [
     "Each lever saves 10% of the capital released and loses 75% of any EBIT given up."
    ],
    "calc": "Inventory: 10% × 700 = +70\nReceivables: 10% × 500 = +50\nProperty: 40 − 0.75 × 20 = 40 − 15 = +25\nInfra capex: 100 − 0.75 × 100 = 100 − 75 = +25\nDivest Infra: 10% × 16,000 − 0.75 × 360 = 1,600 − 270 = +1,330",
    "so": "So, the small levers add ₹25–70 Cr each, and divesting Infrastructure adds <mark>₹1,330 Cr</mark>."
   },
   {
    "t": "Think about the sale price",
    "s": [
     "The ₹12,000 Cr price is below the ₹16,000 Cr book value, but that loss is already sunk.",
     "What matters is whether ₹12,000 Cr beats the unit's value inside NexaGroup. Its ₹270 Cr of NOPAT, valued at 10%, is worth about ₹2,700 Cr."
    ],
    "calc": "Value kept = 270 ÷ 10% = ₹2,700 Cr, which is far below ₹12,000 Cr",
    "so": "So, selling at ₹12,000 Cr is better than keeping the business."
   }
  ],
  "answer": "No: releasing ₹1 of capital saves about <mark>₹0.10</mark> of EP a year, while ₹1 of recurring NOPAT adds ₹1 a year. Capital release can still be large: inventory +₹70, receivables +₹50, property +₹25, Infra capex +₹25, and divesting Infrastructure <mark>+₹1,330 Cr</mark>."
 },
 {
  "find": "We need to choose up to five initiatives and, for each, say what we will do, why, the capital involved, the expected outcome, and what we will stop.",
  "given": [
   [
    "Digital AI suite",
    "₹1,000 Cr; EBIT +₹900 Cr; EP +₹575 Cr",
    "Exhibit 4 and Analytical exercise 2."
   ],
   [
    "Digital geo-expansion",
    "₹1,500 Cr; +₹800 Cr; +₹450 Cr",
    "Exhibit 4 and Analytical exercise 2."
   ],
   [
    "B2B cross-sell",
    "₹300 Cr; +₹330 Cr; +₹217.5 Cr",
    "Exhibit 4 and Analytical exercise 2."
   ],
   [
    "Procurement consolidation",
    "₹150 Cr one-off; EBIT +₹400 Cr",
    "Exhibit 5."
   ],
   [
    "Divest Infrastructure",
    "₹12,000 Cr proceeds; ₹16,000 Cr capital out; EBIT −₹360 Cr",
    "Exhibit 6."
   ]
  ],
  "steps": [
   {
    "t": "Choose the growth initiatives",
    "s": [
     "The Digital AI suite and Digital geographic expansion add the most economic profit, ₹575 Cr and ₹450 Cr.",
     "B2B cross-sell needs only ₹300 Cr and earns 82.5%."
    ],
    "so": "So, the plan invests ₹2,800 Cr in these three for +₹2,030 Cr of EBIT."
   },
   {
    "t": "Choose the margin initiative",
    "s": [
     "Procurement consolidation gives the largest yearly benefit, ₹400 Cr of EBIT, for a one-off ₹150 Cr, and pays back in half a year."
    ],
    "so": "So, procurement is the fourth initiative."
   },
   {
    "t": "Choose the capital initiative",
    "s": [
     "Divesting Infrastructure releases ₹16,000 Cr of capital, brings ₹12,000 Cr of cash, and gives up ₹360 Cr of EBIT.",
     "It adds about ₹1,330 Cr of economic profit."
    ],
    "so": "So, the fifth initiative is to sell Infrastructure."
   },
   {
    "t": "Say what to stop",
    "s": [
     "The plan stops spending on Infrastructure capacity, which earns 7%.",
     "It also stops owning a business that cannot earn its cost of capital."
    ],
    "so": "So, NexaGroup becomes smaller and earns more on each rupee."
   }
  ],
  "answer": "Do: Digital AI suite (₹1,000 Cr, +₹900 Cr EBIT), Digital geographic expansion (₹1,500 Cr, +₹800 Cr), B2B cross-sell (₹300 Cr, +₹330 Cr), procurement consolidation (₹150 Cr one-off, +₹400 Cr), and <mark>divest Infrastructure</mark> (₹12,000 Cr proceeds, ₹16,000 Cr capital released, −₹360 Cr EBIT). Stop: Infrastructure capacity spending and owning a business that cannot earn its cost of capital."
 },
 {
  "find": "We need to check whether the plan improves both the EBIT margin and capital turns.",
  "given": [
   [
    "FY26 revenue, EBIT, capital",
    "₹50,000; ₹6,000; ₹35,000 Cr",
    "Exhibit 1."
   ],
   [
    "FY29 revenue, EBIT, capital",
    "₹46,500; ₹8,070; ₹21,800 Cr",
    "From Exercise 2 (the FY27–FY29 table)."
   ]
  ],
  "steps": [
   {
    "t": "Compare the EBIT margin",
    "s": [
     "EBIT margin is EBIT divided by revenue."
    ],
    "calc": "FY26: 6,000 ÷ 50,000 = 12.0%\nFY29: 8,070 ÷ 46,500 = 17.4%",
    "so": "So, profitability improves from 12.0% to <mark>17.4%</mark>."
   },
   {
    "t": "Compare capital turns",
    "s": [
     "Capital turns are revenue divided by invested capital."
    ],
    "calc": "FY26: 50,000 ÷ 35,000 = 1.43×\nFY29: 46,500 ÷ 21,800 = 2.13×",
    "so": "So, capital efficiency improves from 1.43× to <mark>2.13×</mark>."
   },
   {
    "t": "Check that ROIC rises because of both parts",
    "s": [
     "ROIC equals NOPAT margin times capital turns, so if both parts improve, ROIC must improve too.",
     "The NOPAT margin is the EBIT margin times 0.75. It rises from 9.0% to 13.0%, and capital turns rise from 1.43× to 2.13×."
    ],
    "calc": "FY26: 9.0% × 1.43 = 12.9%\nFY29: (8,070 × 0.75 ÷ 46,500) = 13.0%;  13.0% × 2.13 = 27.8%",
    "from": [
     [
      "8,070 and 46,500",
      "are FY29 EBIT and revenue from Exercise 2"
     ],
     [
      "1.43 and 2.13",
      "are the capital turns from Step 2"
     ]
    ],
    "so": "So, ROIC more than doubles, from 12.9% to 27.8%, because the plan improves both the margin and the use of capital."
   }
  ],
  "answer": "Yes. EBIT margin rises from 12.0% to <mark>17.4%</mark>, and capital turns rise from 1.43× to <mark>2.13×</mark>. Because ROIC is margin × turns, both improvements together lift ROIC from 12.9% to 27.8%."
 },
 {
  "find": "We need to fill in revenue, EBIT, EBIT margin, NOPAT, invested capital, ROIC and economic profit for FY27, FY28 and FY29.",
  "given": [
   [
    "FY26 starting point",
    "Revenue 50,000; EBIT 6,000; NOPAT 4,500; IC 35,000; ROIC 12.9%; EP 1,000 (₹ Cr)",
    "Exhibit 1."
   ],
   [
    "Infrastructure sold in FY27",
    "Revenue −12,000; EBIT −360; IC −16,000",
    "Exhibits 2 and 6."
   ],
   [
    "Growth revenue at Year 3",
    "AI +3,000; geo +4,000; B2B +1,500 = +8,500",
    "Exhibit 4."
   ],
   [
    "Growth and procurement EBIT at Year 3",
    "900 + 800 + 330 + 400 = +2,430",
    "Exhibits 4 and 5."
   ],
   [
    "Growth capital",
    "1,000 + 1,500 + 300 = 2,800, invested in FY27",
    "Exhibit 4."
   ],
   [
    "Assumptions",
    "Benefits build one-third a year; tax 25%; WACC 10%; procurement one-off expensed",
    "Case solution assumptions."
   ]
  ],
  "steps": [
   {
    "t": "Find the base after selling Infrastructure",
    "s": [
     "From FY27 the group no longer has Infrastructure, so we take its revenue and EBIT out of FY26."
    ],
    "calc": "Revenue base = 50,000 − 12,000 = 38,000\nEBIT base = 6,000 − 360 = 5,640",
    "so": "So, the remaining group starts from ₹38,000 Cr of revenue and ₹5,640 Cr of EBIT."
   },
   {
    "t": "Find invested capital",
    "s": [
     "The ₹16,000 Cr of Infrastructure capital leaves, and ₹2,800 Cr of growth capital comes in during FY27. It then stays the same."
    ],
    "calc": "IC = 35,000 − 16,000 + 2,800 = 21,800 (FY27, FY28, FY29)",
    "so": "So, invested capital is <mark>₹21,800 Cr</mark> in each year."
   },
   {
    "t": "Find revenue for each year",
    "s": [
     "The growth revenue of ₹8,500 Cr builds up one-third each year, about ₹2,833 Cr a year."
    ],
    "calc": "FY27: 38,000 + 8,500 × 1/3 = 40,833\nFY28: 38,000 + 8,500 × 2/3 = 43,667\nFY29: 38,000 + 8,500 = 46,500",
    "so": "So, revenue is ₹40,833, ₹43,667 and ₹46,500 Cr."
   },
   {
    "t": "Find EBIT for each year",
    "s": [
     "The extra EBIT of ₹2,430 Cr also builds up one-third each year, which is ₹810 Cr a year.",
     "The ₹150 Cr procurement cost is paid once and expensed; the table shows the recurring EBIT, so that one-off amount is not in these lines."
    ],
    "calc": "FY27: 5,640 + 810 = 6,450\nFY28: 5,640 + 1,620 = 7,260\nFY29: 5,640 + 2,430 = 8,070",
    "so": "So, EBIT is ₹6,450, ₹7,260 and ₹8,070 Cr."
   },
   {
    "t": "Find the EBIT margin",
    "s": [
     "We divide EBIT by revenue for each year."
    ],
    "calc": "FY27: 6,450 ÷ 40,833 = 15.8%\nFY28: 7,260 ÷ 43,667 = 16.6%\nFY29: 8,070 ÷ 46,500 = 17.4%",
    "so": "So, the margin climbs from 12.0% to 17.4%."
   },
   {
    "t": "Find NOPAT",
    "s": [
     "We multiply each EBIT by 0.75."
    ],
    "calc": "FY27: 6,450 × 0.75 = 4,837.5\nFY28: 7,260 × 0.75 = 5,445\nFY29: 8,070 × 0.75 = 6,052.5",
    "so": "So, NOPAT is ₹4,837.5, ₹5,445 and ₹6,052.5 Cr."
   },
   {
    "t": "Find ROIC",
    "s": [
     "We divide each NOPAT by ₹21,800 Cr."
    ],
    "calc": "FY27: 4,837.5 ÷ 21,800 = 22.2%\nFY28: 5,445 ÷ 21,800 = 25.0%\nFY29: 6,052.5 ÷ 21,800 = 27.8%",
    "so": "So, ROIC rises from 12.9% to <mark>27.8%</mark>."
   },
   {
    "t": "Find economic profit",
    "s": [
     "The capital charge is 10% of ₹21,800 Cr, which is ₹2,180 Cr. We subtract it from each NOPAT."
    ],
    "calc": "FY27: 4,837.5 − 2,180 = 2,657.5\nFY28: 5,445 − 2,180 = 3,265\nFY29: 6,052.5 − 2,180 = 3,872.5",
    "so": "So, economic profit rises from ₹1,000 Cr to <mark>₹3,872.5 Cr</mark>."
   }
  ],
  "answer": "FY27 / FY28 / FY29 (₹ Cr): revenue 40,833 / 43,667 / 46,500; EBIT 6,450 / 7,260 / 8,070; margin 15.8% / 16.6% / 17.4%; NOPAT 4,837.5 / 5,445 / 6,052.5; invested capital 21,800 each year; ROIC 22.2% / 25.0% / <mark>27.8%</mark>; EP 2,657.5 / 3,265 / <mark>3,872.5</mark>.",
  "check": "Check: 46,500 = 50,000 + 3,000 + 4,000 + 1,500 − 12,000, and 8,070 = 6,000 + 900 + 800 + 330 + 400 − 360."
 },
 {
  "find": "We need to find the FY29 enterprise value at three exit multiples and the uplift over FY26.",
  "given": [
   [
    "FY26 EBIT and multiple",
    "₹6,000 Cr; 12×",
    "Exhibits 1 and 7."
   ],
   [
    "FY29 EBIT",
    "₹8,070 Cr",
    "From Exercise 2."
   ],
   [
    "Exit multiples",
    "10×, 12×, 14×",
    "The exercise."
   ],
   [
    "Sale proceeds",
    "₹12,000 Cr",
    "Exhibit 6."
   ]
  ],
  "steps": [
   {
    "t": "Find the FY26 enterprise value",
    "s": [
     "Enterprise value (EV) is the value of the whole business. Here it is EBIT times the EV/EBIT multiple."
    ],
    "calc": "FY26 EV = 6,000 × 12 = 72,000",
    "so": "So, NexaGroup is worth ₹72,000 Cr today."
   },
   {
    "t": "Find the FY29 EV at each multiple",
    "s": [
     "We multiply FY29 EBIT by each exit multiple."
    ],
    "calc": "10×: 8,070 × 10 = 80,700\n12×: 8,070 × 12 = 96,840\n14×: 8,070 × 14 = 1,12,980",
    "so": "So, FY29 EV is ₹80,700, ₹96,840 or ₹1,12,980 Cr."
   },
   {
    "t": "Find the uplift",
    "s": [
     "The uplift is FY29 EV minus FY26 EV."
    ],
    "calc": "10×: 80,700 − 72,000 = 8,700\n12×: 96,840 − 72,000 = 24,840\n14×: 1,12,980 − 72,000 = 40,980",
    "so": "So, the uplift is ₹8,700, ₹24,840 or ₹40,980 Cr, and shareholders also get ₹12,000 Cr of sale proceeds."
   },
   {
    "t": "Find the total gain for shareholders",
    "s": [
     "The uplift compares the company's value in FY29 with FY26, but two other amounts also matter to shareholders.",
     "They receive ₹12,000 Cr of cash from selling Infrastructure, and the plan spends ₹2,800 Cr of growth capital and a ₹150 Cr one-off procurement cost. To be fair, we add the cash received and take away the money spent."
    ],
    "calc": "At 12×: 24,840 + 12,000 − 2,800 − 150 = 33,890",
    "from": [
     [
      "24,840",
      "is the uplift at 12× from Step 3"
     ],
     [
      "12,000",
      "is the sale price of Infrastructure from Exhibit 6"
     ],
     [
      "2,800",
      "is the growth capital from Exhibit 4 (1,000 + 1,500 + 300)"
     ],
     [
      "150",
      "is the one-off procurement cost from Exhibit 5"
     ]
    ],
    "so": "So, at an unchanged 12× multiple, shareholders are about ₹33,890 Cr better off once the sale cash and the money spent are both counted."
   }
  ],
  "answer": "FY26 EV = ₹72,000 Cr. FY29 EV = ₹80,700 / <mark>₹96,840</mark> / ₹1,12,980 Cr at 10× / 12× / 14×, an uplift of ₹8,700 / <mark>₹24,840</mark> / ₹40,980 Cr, plus ₹12,000 Cr of sale proceeds. Counting the sale cash and the ₹2,950 Cr spent, shareholders gain about <b>₹33,890 Cr</b> at 12×."
 },
 {
  "find": "We need to split the value created into the part from a better business and the part from a higher multiple.",
  "given": [
   [
    "EBIT FY26 → FY29",
    "₹6,000 → ₹8,070 Cr",
    "Exhibit 1 and Exercise 2."
   ],
   [
    "Today's multiple",
    "12×",
    "Exhibit 7."
   ],
   [
    "Peer median multiple",
    "15×",
    "Exhibit 7."
   ]
  ],
  "steps": [
   {
    "t": "Find the value from a better business",
    "s": [
     "If the multiple stays at 12×, all the uplift comes from higher EBIT."
    ],
    "calc": "(8,070 − 6,000) × 12 = 2,070 × 12 = 24,840",
    "so": "So, the better business is worth <mark>₹24,840 Cr</mark>."
   },
   {
    "t": "Find the value from a re-rating",
    "s": [
     "A re-rating means investors pay a higher multiple for the same EBIT. Each extra turn of multiple is worth ₹8,070 Cr."
    ],
    "calc": "To 14×: 8,070 × 2 = 16,140\nTo 15×: 8,070 × 3 = 24,210",
    "so": "So, a re-rating to 14× adds ₹16,140 Cr, and to the 15× peer median adds ₹24,210 Cr."
   },
   {
    "t": "Say which part management controls",
    "s": [
     "At 14×, the total uplift is ₹40,980 Cr, and ₹16,140 Cr of it depends on investors.",
     "Management controls the operating part, the higher EBIT."
    ],
    "calc": "24,840 + 16,140 = 40,980",
    "so": "So, the plan should lead with the ₹24,840 Cr that comes from running a better business."
   }
  ],
  "answer": "At today's 12×, the whole <mark>₹24,840 Cr</mark> uplift comes from a better business: (8,070 − 6,000) × 12. A re-rating is extra: to 14× adds ₹16,140 Cr; to the 15× peer median adds ₹24,210 Cr. Management controls only the operating part."
 },
 {
  "find": "We need to explain why investors should believe the plan and what evidence would show after 12 months that it is working.",
  "given": [
   [
    "Investor feedback",
    "Invest in Digital; not in Infrastructure; prefer a smaller, higher-return NexaGroup",
    "Exhibit 7."
   ],
   [
    "Plan outcome FY29",
    "ROIC 27.8%; EP ₹3,872.5 Cr",
    "From Exercise 2."
   ],
   [
    "Digital market position",
    "#4",
    "Exhibit 3."
   ]
  ],
  "steps": [
   {
    "t": "Link the plan to what investors asked for",
    "s": [
     "Investors said Digital deserves investment and Infrastructure does not, and they want a smaller, higher-return group.",
     "The plan funds Digital, exits Infrastructure, and lifts ROIC to 27.8%."
    ],
    "so": "So, the plan does what investors asked for."
   },
   {
    "t": "Choose the evidence for month 12",
    "s": [
     "After one year the Board can show a signed Infrastructure sale, procurement savings already banked, Digital revenue growth and margin on plan, and group ROIC and EP moving up."
    ],
    "so": "So, each piece of evidence can be checked in the accounts."
   },
   {
    "t": "Set the order of work",
    "s": [
     "In Year 1, the group starts procurement consolidation and B2B cross-sell, because they are quick and need little capital, and it begins the sale of Infrastructure.",
     "Also in Year 1, it invests in the AI suite and the geographic expansion. Their sales build up over three years, reaching full size in Year 3, which is how the FY27 to FY29 projection is built."
    ],
    "so": "So, the quick wins and the Digital investments start in Year 1, and the Digital benefits grow over Years 2 and 3."
   },
   {
    "t": "Name the risks",
    "s": [
     "The sale price and timing of Infrastructure may differ from plan.",
     "Digital must execute at scale from a #4 market position, AI products must be integrated, and separating Infrastructure may create extra costs."
    ],
    "so": "So, the Board should track these four risks alongside the evidence."
   }
  ],
  "answer": "Investors should believe the plan because it is what they asked for: a smaller, higher-return NexaGroup that funds Digital and exits Infrastructure. Evidence after 12 months: a <mark>signed Infrastructure sale</mark>, procurement savings banked, Digital growth and margin on plan, and group ROIC and EP trending up."
 }
];
