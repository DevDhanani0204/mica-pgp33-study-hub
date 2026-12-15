/* SPS & HDT: case-by-case solutions. Every case from Sessions 1–14, with the questions asked in class written
   as exam-style questions (marks shown as a guide to length) and a worked answer you could write by hand.
   Same markup and blocks as topics.js. fw = framework files it applies; tp = priority topics it applies. */
window.SPS_CASES = [
  /* ============================== Session 1 */
  {
    id: "tropicana", s: 1, kind: "Class example", title: "Tropicana’s new carton", when: "2009, US juice aisle",
    fw: ["abduction"], tp: ["abduction"],
    facts: ["Pure Premium unit sales fell 20% in under two months after the carton redesign", "Rival brands gained, some by double digits", "Three candidate stories: recognition, economy, season"],
    qs: [
      { q: "Tropicana’s sales fell sharply after it changed its carton. Use the Abduction Loop to find the best available explanation.", m: 8, a: [
        { p: "**Notice.** Pure Premium unit sales fell 20% in under two months after the new carton launched, while rival juice brands gained. That is specific, observed and compared, so it can be checked." },
        { table: { head: ["Explanation", "If true, we would also see", "Kill criterion (written first)", "What we found", "Survives?"], rows: [
          ["A · Recognition: shoppers could not find or recognise the new carton", "Rivals gain while Tropicana falls", "Drop A if rivals fell too", "Rivals gained double digits", "Yes"],
          ["B · Economy: a weak economy cut juice spending", "Every juice brand falls", "Drop B if rivals held or rose", "Rivals rose", "No"],
          ["C · Season: a routine seasonal dip", "Rivals dip in the same weeks", "Drop C if rivals did not dip", "Rivals did not dip", "No"]
        ] } },
        { p: "**Test, cheapest first.** Rival sales for the same weeks need no new study, so check them first. **Rank.** Only A survives, it explains the most facts with the fewest assumptions, and it fits what we know about shoppers scanning shelves by pack colour and shape." },
        { box: "exam", p: "Conclusion: best available explanation is A, recognition. Confidence: high, because the cheap test cleanly killed both rivals. It would change if store-level data showed out-of-stocks or a price rise in the same weeks." }
      ] }
    ],
    also: [["hyptree", "Turn A into a governing hypothesis and test it with shelf-scan studies and search data."]]
  },
  {
    id: "aislowdown", s: 1, kind: "Case", title: "The AI slowdown debate", when: "June to September 2026",
    fw: ["abduction", "triangulation"], tp: ["abduction"],
    facts: ["Rival labs publicly ask for a shared brake on AI development", "OpenAI paused training for two weeks and cancelled GPT-6.1 Astra", "A lawsuit alleges leaders cited competitive pressure not to slow alone", "The plan asks for antitrust cover; a class action followed", "Six firms signed a voluntary White House accord that, as reported, does not mention pace", "Anthropic’s June call came the week it confidentially filed IPO papers"],
    qs: [
      { q: "Several leading AI labs that race each other are asking for a shared slowdown. Is it a safety pause or a strategic retreat? Use abductive reasoning to give the best available explanation.", m: 12, a: [
        { p: "**The surprise.** Rivals racing for the frontier are publicly asking for a shared brake, while competitive and geopolitical pressure pushes the other way. We would expect leaders to keep racing and leave any slowing to regulators. Instead, four labs back pacing, OpenAI pauses and cancels a release, and six firms sign an accord." },
        { table: { head: ["Explanation", "If true, we should see", "Drop it if", "Where to look"], rows: [
          ["A · Genuine safety: capabilities are outrunning the labs’ own safeguards", "Costly restraint: paused training, cancelled releases, outside evaluators", "No lab ever restrains itself at a real cost", "Release dates, system cards, evaluator disclosures"],
          ["B · Strategic hedge: rules that burden rivals, steady valuations, a lead over China", "Rules that bind newcomers more than leaders, timing around IPOs, chip limits", "The rules bind leaders as much as everyone else", "Proposal text, who is exempt"],
          ["C · Coordination trap: each lab wants to slow but cannot do it alone", "Labs citing competitive pressure and asking for antitrust cover", "A lab slows on its own and bears the cost with no help", "Public statements, release cadence, hearings"]
        ] } },
        { p: "**The evidence, fact by fact.** The paused training and cancelled model strongly support A (and count against B, since a hedge would not pay for a real pause). The lawsuit about not slowing alone strongly supports C. The request for antitrust cover supports both B and C. The pushback from Meta, Nvidia and China supports B. The IPO timing is ambiguous for B. The voluntary accord with no pace limits mildly supports A and B." },
        { table: { head: ["Ranking question", "A Safety", "B Hedge", "C Trap"], rows: [
          ["Explains the most facts?", "Few: the pause and the accord", "Several, but not a costly pause", "Few, but the most direct"],
          ["Fewest assumptions?", "Fewest, but leaves open why a shared brake is needed", "Most: the pause was for show, and rivals agree on rules while competing", "Few: only that no lab can afford to slow alone"],
          ["Fits what we know?", "Partly: safety teams existed and did not slow anyone before", "Yes: leaders often help write rules that suit them", "Yes: in a close race, whoever slows first loses ground"],
          ["Testable cheaply?", "Yes: release dates and system cards are public", "Partly: motives stay hidden", "Yes: check whether any lab keeps slowing on its own"]
        ] } },
        { box: "exam", p: "**Best available: C, coordination trap.** It explains the shared ask and the request for antitrust cover. **Runner-up: A, genuine safety**, which explains the costly pause and may be the motive behind C. **Still live: B**, which explains the pushback and the missing pace limits. Confidence: medium. I would change my mind if a lab slowed down alone and kept paying for it." }
      ] }
    ],
    also: [["triangulation", "Cross-check each claim with independent sources: company statements, court filings, release data."], ["biases", "Watch prestige bias: famous CEOs endorsing a call is not evidence for any one motive."]]
  },
  /* ============================== Session 2 */
  {
    id: "netflix", s: 2, kind: "Class example", title: "Netflix’s first subscriber loss", when: "Q1 2022",
    fw: ["hyptree"], tp: ["hyptree"],
    facts: ["Lost 200,000 subscribers in Q1 2022, its first loss in a decade", "Had forecast adding 2.5 million", "100m+ households watched on someone else’s password, 30m+ in the US and Canada", "Without Russia it would still have added only 500,000", "After charging for sharing in 2023: +5.9m in Q2 and +8.8m in Q3"],
    qs: [
      { q: "Build a hypothesis tree to explain Netflix’s Q1 2022 subscriber loss and test it with the evidence.", m: 10, a: [
        { p: "**Key question, made precise:** Why did Netflix lose 200,000 subscribers in Q1 2022, its first loss in a decade, when it had forecast adding 2.5 million?" },
        { p: "**Governing hypothesis:** password sharing likely caps Netflix’s subscriber growth." },
        { table: { head: ["Supporting hypothesis", "Analysis to prove or disprove", "Evidence", "Verdict"], rows: [
          ["SH1 Non-paying households are large enough to explain the shortfall", "Households using someone else’s password, by region", "100m+ sharing households, 30m+ in the US and Canada", "Confirmed"],
          ["SH2 One-off factors do not explain the shortfall on their own", "Q1 numbers with the Russia exit and price-rise losses removed", "Still only +500,000 against a 2.5m forecast; price-rise losses were expected", "Confirmed"],
          ["SH3 Charging for sharing would put sharers off paying for their own accounts", "Subscriber growth after paid sharing began", "+5.9m (Q2 2023) and +8.8m (Q3 2023)", "Rejected"]
        ] } },
        { p: "**What it means.** The governing hypothesis holds: sharing was capping growth, and it was not a one-off. Because SH3 was rejected, the fear that sharers would simply leave was wrong, which made paid sharing the right move." },
        { box: "exam", p: "Check the three tests in one line each: the branches do not overlap (MECE), together they would prove the governing claim (necessary and sufficient), and each has data that could kill it (falsifiable)." }
      ] }
    ],
    also: [["abduction", "Rival explanations before committing: password sharing, one-off shocks, competition from other streamers."]]
  },
  {
    id: "tatasons", s: 2, kind: "Case", title: "The Tata Sons standoff", when: "July 2025 to October 2026",
    fw: ["hyptree", "abduction"], tp: ["hyptree", "abduction"],
    facts: ["Tata Trusts own 66% of Tata Sons; Shapoorji Pallonji holds 18.4% and backs a listing", "Trusts backed a further Chandrasekaran term in July 2025", "September 2026: RBI rejects Tata Sons’ bid to avoid listing", "Board reappoints him 4 to 1, Noel Tata against; Trust nominees split 1 to 1, chair’s casting vote breaks the tie", "Trusts call the vote a legal nullity under Article 121 and propose a restructuring to avoid listing", "Same meeting also voted to comply with RBI listing rules"],
    qs: [
      { q: "Define the key question precisely and build a hypothesis tree to explain why the Trusts opposed Chandrasekaran’s reappointment.", m: 12, a: [
        { p: "**Broad:** why are Tata Sons and Tata Trusts fighting? Too broad to answer. **Precise:** why did the Trusts, which backed a further term for Chandrasekaran in July 2025, oppose his reappointment in September 2026 and call the vote a legal nullity?" },
        { p: "**Governing hypothesis (control):** the Trusts likely oppose a listing to protect their control of the holding company, and fight it through the chairman’s term. **Alternatives parked:** a split over values (serving the nation versus shareholder returns), and lost confidence in management after Air India AI171, the JLR cyberattack and Tata Electronics’ ₹1,611 crore loss." },
        { tree: { t: "The Trusts likely oppose a listing to protect their control of Tata Sons", k: [
          { t: "SH1 · Why: a listing may put the Trusts’ Article 121 veto to public shareholders", k: [{ t: "Analysis: what listed-company rules require for special rights like Article 121" }] },
          { t: "SH2 · Why now: the RBI ruling turned listing from a risk into a requirement", k: [{ t: "Analysis: what the RBI ruling requires and how the Trusts responded" }] },
          { t: "SH3 · Why this vote: the Trusts see the chairman as the one who would carry out a listing", k: [{ t: "Analysis: whether they opposed his term and the listing-compliance vote together" }] }
        ] } },
        { table: { head: ["Supporting hypothesis", "Evidence", "Verdict"], rows: [
          ["SH1 Veto", "The RBI says Tata Sons must list; once listed, the special approval would need public shareholders’ approval", "Confirmed"],
          ["SH2 Threat", "After the September 2026 ruling the Trusts proposed a restructuring to avoid listing; but Noel’s concern dates back to February 2026", "Partially confirmed"],
          ["SH3 Chairman", "The same meeting reappointed him and voted to comply with listing rules; Noel opposed both", "Confirmed"]
        ] } },
        { box: "exam", p: "Conclusion: the fight is about control, with the chairman’s term as the battleground. It is not mainly about his performance, since the Trusts backed him in 2025 and their objection tracks the listing timeline." }
      ] }
    ],
    also: [["mece", "Why / why now / why this vote is a neat MECE split for any “why did X oppose Y” question."], ["decision", "The Trusts’ options: litigate, restructure, or accept listing with safeguards."]]
  },
  /* ============================== Session 3 */
  {
    id: "peloton", s: 3, kind: "Case", title: "Peloton: believing your own hype", when: "2020 to 2022",
    fw: ["biases", "triangulation"], tp: ["assumptions"],
    facts: ["Record $49.3bn valuation in January 2021", "May 2021: $400m Ohio factory “for growth for years and years to come”", "Workouts per member fell from 24.7 to 19.9 a month as gyms reopened", "Called the CPSC Tread+ warning “inaccurate and misleading” with 70+ incident reports", "FY2022 guidance $5.4bn; supply up sixfold; revenue growth fell to 6%; inventory $937m → $1.54bn", "Apple Fitness+ at $9.99; used bikes at half price; FY2025 revenue $2.49bn, 38% below FY2021"],
    qs: [
      { q: "What cognitive biases do you see in Peloton’s marketing and product decisions from 2020 to 2022?", m: 8, a: [
        { table: { head: ["Bias", "Decision or statement in the case", "What it overlooked"], rows: [
          ["Confirmation", "Announced a $400m Ohio factory “to support our continued growth for years and years to come” (May 2021)", "Gyms were reopening; workouts had fallen to 19.9 a month from 24.7 a year earlier"],
          ["Overconfidence", "Called the CPSC warning “inaccurate and misleading” (April 2021); said it needed no capital, then sold $1bn+ of shares (November 2021)", "70+ Tread+ incident reports; a revenue forecast cut by up to $1bn"],
          ["False patterning", "Read the lockdown surge as a trend: $5.4bn FY2022 guidance (August 2021), supply up sixfold (October 2021)", "Revenue growth fell to 6% (September 2021 quarter); inventory reached $1.54bn (December 2021)"]
        ] } },
        { box: "trap", p: "Name hindsight bias as the trap for you, the analyst: the fall looks obvious now, yet investors valued Peloton at a record $49.3bn in January 2021. Judge each decision on what was known at the time." }
      ] },
      { q: "Design a simple triangulation check a brand team could use to sense-check whether a cultural moment is fading.", m: 6, a: [
        { table: { head: ["Signal", "Where to look", "Warning sign", "What the case shows"], rows: [
          ["Customer sentiment", "Reviews, social media, cancellation reasons, resale listings", "Talk shifts from waitlists and status to price, resale and unused bikes", "Buyers traded down to the cheaper Bike; used bikes at half price; Peloton later launched Repowered for used bikes"],
          ["Competitor activity", "Gym memberships and visits, rival prices, new entrants", "Gyms recover while rivals undercut you", "Apple Fitness+ at $9.99; Planet Fitness past its pre-pandemic peak; Peloton later selling to gyms and hotels"],
          ["Financial performance", "Revenue growth, inventory, hardware margins, price cuts", "Growth slows and unsold stock builds while prices are cut", "Growth down to 6%; inventory $937m → $1.54bn; FY2025 revenue 38% below FY2021"]
        ] } },
        { p: "**Decision rule:** if all three signals agree, act (cut capacity, shift to subscription and B2B). If two agree, investigate the outlier first. If they conflict, do not trust any single number yet." }
      ] }
    ],
    also: [["assumptions", "The hidden assumption “home fitness demand will stay at lockdown levels” was high impact and highly uncertain: it should have been tested before the factory."], ["premortem", "“It is 2022 and we have $1.5bn of unsold bikes. Why?”"]]
  },
  /* ============================== Session 4 */
  {
    id: "amul", s: 4, kind: "Class exercise", title: "Amul × Virat Kohli protein lassi", when: "Sessions 4 and 7 exercise",
    fw: ["assumptions", "decision", "mece", "triangulation"], tp: ["assumptions", "trees", "mece"],
    facts: ["Decision: Amul should sign Virat Kohli to promote its high-protein lassi and increase sales", "Later: campaign orders reported as 40% first-time buyers, 35% through gyms, 25% through Amul’s website"],
    qs: [
      { q: "List the assumptions behind the decision, map them, and turn the critical ones into testable hypotheses.", m: 10, a: [
        { p: "This was an in-class exercise without a printed answer, so here is a model you can adapt." },
        { ol: [
          "We assume Kohli’s fans include the people who would buy a protein drink.",
          "We assume people will link Kohli to the product, not just to cricket or other brands he endorses.",
          "We assume shoppers find high-protein lassi credible from a dairy brand.",
          "We assume the extra sales will cover his fee.",
          "We assume distribution can meet a demand spike (cold chain, gyms, quick commerce).",
          "We assume no controversy around him during the campaign."
        ] },
        { table: { head: ["", "Low uncertainty", "High uncertainty"], rows: [
          ["High impact", "5 Distribution (Amul’s network is proven)", "**1 Fans are buyers · 4 Sales cover the fee · 2 Link to product**"],
          ["Low impact", "3 Dairy protein is credible (Amul already sells protein lines)", "6 Controversy (low likelihood, manageable)"]
        ] } },
        { table: { head: ["Critical assumption", "Hypothesis", "How to test it first"], rows: [
          ["Fans are buyers", "At least 25% of adults aged 18 to 35 who follow cricket say they would try the lassi after seeing a Kohli concept ad, against 15% for a no-celebrity ad", "Online concept test with two randomly assigned groups, 1,000 each, within two weeks"],
          ["Sales cover the fee", "A four-week regional pilot lifts lassi sales by at least X% (the break-even lift for the fee) over matched control cities", "Run in two cities, compare with two similar cities"],
          ["Link to product", "Unaided recall of “Amul protein lassi” among those who saw the ad is at least 30% after one week", "Recall survey in the pilot cities"]
        ] } },
        { box: "note", p: "Triangulate: the concept test could overstate intent, so cross-check with real pilot sales and with search trends for “Amul protein” in pilot cities." }
      ] },
      { q: "Build a decision tree for whether Amul should sign Kohli.", m: 6, a: [
        { tree: { t: "□ Sign Virat Kohli for high-protein lassi?", k: [
          { t: "Sign now → ○ Does the campaign lift sales above break-even?", k: [{ t: "Yes: sales and brand association rise" }, { t: "No: fee becomes a sunk cost; protein line seen as a celebrity gimmick" }] },
          { t: "Test first (regional pilot) → ○ Does the pilot clear the threshold?", k: [{ t: "Yes: sign nationally with evidence" }, { t: "No: drop the deal, little lost" }] },
          { t: "Don’t sign → ○ Does organic demand for protein grow anyway?", k: [{ t: "Yes: Amul grows at lower cost" }, { t: "No: rivals with athlete faces take the category" }] }
        ] } },
        { p: "**Recommendation:** test first, because the critical assumptions are cheap to check and the fee is hard to recover. The assumption that would flip it: if rivals are about to sign the top athletes, waiting costs more than testing saves." }
      ] },
      { q: "The sales team reports campaign orders as 40% first-time buyers, 35% through gyms and 25% through the website. What can Amul conclude about new buyers?", m: 4, a: [
        { p: "Very little, because the categories are not MECE. They mix **who** bought (buyer history) with **where** they bought (channel). A first purchase on the website fits two buckets; a repeat purchase at a supermarket fits none. Re-cut the same orders twice: by buyer history (first-time versus repeat, adding to 100%) and by channel (gym, website, retail, quick commerce, adding to 100%). Only then can Amul read the share of new buyers." }
      ] }
    ],
    also: [["canvas", "Whose problem is the lassi solving? A canvas for gym-goers who struggle to get affordable protein."]]
  },
  {
    id: "twitterx", s: 4, kind: "Case", title: "Twitter to X: betting brand equity on a vision", when: "July 2023",
    fw: ["assumptions", "decision", "triangulation"], tp: ["assumptions", "trees"],
    facts: ["238m monetisable daily users by mid-2022; one of the world’s most recognised brands", "$5.1bn revenue in 2021, about 90% from advertising; only ~10% not from ads", "Banks lent about $13bn to fund the $44bn deal; loss-making in 2021", "Musk co-founded X.com in 1999 and bought x.com back in 2017", "Later: 69% of US X users (2023) and 70% of Britons (2024) still said Twitter; 89% of businesses still did (2024)"],
    qs: [
      { q: "What did Musk have to assume about brand recognition, user habit and advertiser trust? Which assumptions were critical and uncertain?", m: 8, a: [
        { ol: ["**Brand recognition:** people will quickly recognise and adopt the X name.", "**User habit:** people will keep using the app whatever it is called.", "**Advertiser trust:** advertisers follow reach and results, not the name or the owner.", "**Vision delivery:** X can become an everything app, payments included, soon enough to justify the cost."] },
        { table: { head: ["Assumption", "Impact", "Uncertainty", "Placement"], rows: [
          ["Users stay whatever the name", "High (238m daily users)", "Low (strong habit)", "Important, monitor"],
          ["Advertisers stay through the change", "High (~90% of $5.1bn revenue)", "High", "**Critical: test first**"],
          ["X can become an everything app", "High (the reason for the rebrand)", "High (modelled on WeChat, unproven outside China)", "**Critical: test first**"],
          ["Subscriptions can offset ad losses", "High", "High (only ~10% non-ad revenue)", "**Critical**"],
          ["People adopt the X name quickly", "Low to medium", "High (“tweet” had become a verb)", "Watch"],
          ["Musk owns the X name; X is part of his brand", "Low", "Low", "Ignore"]
        ] } },
        { p: "**One hypothesis written properly:** at least 10% of US monthly users will make one payment within six months of launch. Test: a six-month pilot with representative US users, measured against the 10% threshold, before renaming anything." }
      ] },
      { q: "How would you weigh the everything-app vision against the value of the Twitter name before acting? Use a decision tree.", m: 8, a: [
        { table: { head: ["Option", "If the vision succeeds", "If it falls short"], rows: [
          ["Rebrand now", "Everything app under one new name", "New name, no new business, existing recognition at risk; then fight advertisers (legal costs) or win them back slowly"],
          ["Keep Twitter", "Everything app carrying the old name, as Meta kept Facebook", "Twitter brand and recognition kept"],
          ["Test first, then decide", "Rename once the vision is proven", "Keep Twitter; critical assumptions tested cheaply, little lost"]
        ] } },
        { p: "**Recommendation:** test first. It keeps the upside of the vision, caps the downside, and the brand decision is hard to reverse. Advertiser response is the chance node that matters most, because ads were about 90% of revenue." }
      ] },
      { q: "Three years on, how reversible is this brand decision? What evidence would you use?", m: 4, a: [
        { p: "Not easily reversible, and not complete either. 69% of US X users (2023) and 70% of Britons (2024) still called it Twitter; 89% of businesses still did in a 2024 email study. X’s own lawsuit said the Twitter brand is “alive and well,” and Operation Bluebird asked to cancel X’s Twitter trademarks in December 2025. So what: a rebrand is hard to undo and hard to complete, which is exactly why the critical assumptions should have been tested first." }
      ] }
    ],
    also: [["premortem", "“It is 2025 and advertisers have left and everyone still says Twitter. Why?”"], ["triangulation", "Cross-check advertiser intent (surveys) with actual ad spend and brand-safety reports."]]
  },
  /* ============================== Session 5 */
  {
    id: "indigo", s: 5, kind: "Case", title: "IndiGo: the week the on-time airline wasn’t", when: "December 2025",
    fw: ["canvas"], tp: ["canvas"],
    facts: ["2,507 cancellations and 1,852 delays between 3 and 5 December 2025", "New duty-time rules for pilots and peak travel season", "Reported replacement fares indicate cost pressure, not verified spending", "IndiGo’s brand promise: the on-time airline"],
    qs: [
      { q: "Complete the Problem Statement Canvas for passengers whose IndiGo flights were cancelled or significantly delayed in December 2025, and write one problem statement.", m: 12, a: [
        { table: { head: ["Box", "Entry (with case evidence)"], rows: [
          ["Customer type", "Passengers whose booked IndiGo flights were cancelled or significantly delayed."],
          ["Context", "During the December 2025 disruption, while preparing for or undertaking a booked journey across IndiGo’s network."],
          ["Root problem", "Passengers could no longer rely on their confirmed booking to get them to their destination as planned."],
          ["Emotional impact", "Frustration and anger in passenger accounts; uncertainty where people had no advance notice or clear next steps."],
          ["Quantifiable impact", "Measure extra journey time, net extra spending and missed commitments per passenger. The case does not give a representative average loss (to be measured). Scale: 2,507 cancellations and 1,852 delays over 3 to 5 December."],
          ["Alternatives", "Wait or seek rebooking; another airline; rail or mixed modes; join an event remotely; take a refund."],
          ["Disadvantages", "A later flight may still miss the commitment; other airlines limited by availability and price; rail adds time and transfers; remote joining loses physical presence; a refund returns the fare but not the journey or lost time."]
        ] } },
        { box: "note", t: "Problem statement", p: "During the December 2025 disruption, passengers whose IndiGo flights were cancelled or significantly delayed could no longer rely on their confirmed bookings to reach their destinations as planned. They reported frustration and uncertainty, and faced extra travel time, cost pressure and missed commitments. They sought later flights, other airlines, rail routes, remote participation or refunds, but these could leave delay, expense or an unfinished journey unresolved. Still to establish: typical passenger losses and any lasting effect on trust." }
      ] },
      { q: "What does “not enough pilots” miss about the passenger’s problem?", m: 6, a: [
        { p: "“Not enough pilots” is the operational cause seen from inside the airline. It misses the passenger’s actual problem: **a confirmed booking stopped being a dependable promise**. The part of IndiGo’s promise at risk is reliability, which is its whole positioning as the on-time airline." },
        { p: "This framing changes what IndiGo should tell passengers: early, honest notice, clear next steps and real help to complete the journey, not just an apology and a roster fix. It also changes what to measure. Continued bookings alone do not show trust has recovered; you would want repeat-booking rates among affected passengers, complaint and refund-request trends, and stated trust in surveys." }
      ] },
      { q: "Move back to late November 2025. What did leadership need to decide?", m: 4, a: [
        { p: "**Context:** leadership knew the new duty-time rules were coming and that peak travel was approaching. **Tension:** the reliability promise was at risk if the schedule assumed more pilot hours than the rules allowed. **Decision:** whether to trim the schedule in advance and tell passengers early, protecting the promise at the cost of some revenue, or keep the full schedule and risk mass cancellations." }
      ] }
    ],
    also: [["whys", "Why did flights cancel? Duty rules → roster built on old hours → no buffer → leadership chose full schedule over reliability."], ["premortem", "“It is mid-December and we have cancelled 2,500 flights. Why?” run in November."]]
  },
  /* ============================== Session 6 */
  {
    id: "cafe", s: 6, kind: "Class example", title: "The café with 20 complaints", when: "One week, hypothetical",
    fw: ["pareto"], tp: ["pareto"],
    facts: ["20 complaints: slow service 12, wrong order 4, cold food 3, dirty tables 1"],
    qs: [
      { q: "The manager wants to reduce complaints. Where should they start? Use Pareto analysis.", m: 6, a: [
        { table: { head: ["Complaint", "Count", "Share", "Cumulative"], rows: [["Slow service", "12", "60%", "60%"], ["Wrong order", "4", "20%", "80%"], ["Cold food", "3", "15%", "95%"], ["Dirty tables", "1", "5%", "100%"]] } },
        { p: "Slow service and wrong orders are 16 of 20 complaints, 80%, from two of four categories. Start there. Before deciding how, find out why: is service slow at peak hours only, is it the kitchen or the counter, are wrong orders a handwriting or a menu problem? Then choose fixes and measure whether complaints fall. **The counts tell you where to investigate, not why.**" }
      ] }
    ],
    also: [["whys", "Run a 5 Whys on slow service to find the cause before fixing."]]
  },
  {
    id: "amazon", s: 6, kind: "Case", title: "Amazon: shopping or AWS?", when: "Q2 2026",
    fw: ["pareto", "hyptree", "assumptions"], tp: ["pareto", "assumptions"],
    facts: ["Revenue $200.6bn: e-commerce $158.4bn (79%), AWS $42.2bn (21%)", "Operating income $27.5bn: AWS $16.6bn (60%), e-commerce 40%", "Controversies: Senate warehouse-injury report and Teamsters walkout (Dec 2024), FTC Prime settlement $2.5bn (Sep 2025), FTC and 17-state seller antitrust case (2023), AWS outage (20 Oct 2025)"],
    qs: [
      { q: "Which part of Amazon matters more, the shopping business or AWS?", m: 4, a: [
        { p: "First ask: more important **for what**? On **revenue**, e-commerce is 79% ($158.4bn of $200.6bn), so shopping matters more. On **operating income**, AWS is 60% ($16.6bn of $27.5bn), so AWS matters more. On **public perception**, shopping is the face customers see. Define the outcome before answering." }
      ] },
      { q: "Run a Pareto analysis of the public controversies in the case. What is driving the risk to Amazon’s reputation?", m: 8, a: [
        { p: "**Outcome:** reputation risk. **Measure:** number of documented controversies, by the business they came from." },
        { table: { head: ["Controversy", "Business", "Count", "Share", "Cumulative"], rows: [
          ["Warehouse labour (Senate report; Teamsters walkout)", "E-commerce", "2", "40%", "40%"],
          ["Prime sign-up and cancellation (FTC, $2.5bn)", "E-commerce", "1", "20%", "60%"],
          ["Seller fees and pricing (FTC antitrust case)", "E-commerce", "1", "20%", "80%"],
          ["Service outage (October 2025)", "AWS", "1", "20%", "100%"]
        ] } },
        { p: "The business that earns about 40% of operating income produces 80% of the documented controversies. Fix first: warehouse labour, because it is the largest group and the most visible. **Caveat:** a count is not a measure of damage; one outage could matter more to AWS buyers than all four retail issues." }
      ] },
      { q: "Turn the finding into a hypothesis and design a fair test.", m: 6, a: [
        { p: "**Hypothesis:** learning about Amazon’s retail controversies reduces technology buyers’ willingness to consider AWS. The shared Amazon name is the reason to suspect it." },
        { ol: ["**People:** those who help choose cloud services for their organisations.", "**Two groups by chance:** one reads neutral retail facts; the other reads a same-length version that includes the controversies.", "**Same questions:** “How willing are you to consider AWS?” on a 0 to 10 scale, then “What influenced your answer?”", "**Compare:** average ratings, and count the reasons mentioned."] },
        { p: "**Reading it:** lower willingness in the controversy group supports the hypothesis if the gap is large enough not to be chance. Similar ratings give little evidence of an effect, but do not prove it can never matter. Different responses by buyer type mean investigate who and why. Before acting, consider effect size, uncertainty, and whether stated willingness turns into actual purchases." }
      ] }
    ],
    also: [["mece", "Tag each controversy to exactly one business: a MECE split by source."]]
  },
  /* ============================== Session 7 */
  {
    id: "wework", s: 7, kind: "Case", title: "The rise and fall of WeWork", when: "2010 to 2023",
    fw: ["mece", "issuetree"], tp: ["mece", "trees"],
    facts: ["Leases of 10 to 15 years rented out on short memberships", "Lost $1.9bn on $1.8bn revenue (2018); lease commitments of about $47bn", "“To elevate the world’s consciousness”; “community-adjusted EBITDA”", "Special founder shares with 20 votes each; more than $700m taken out; founder rented WeWork buildings he partly owned", "Tequila shots after job cuts; staff lawsuits", "SoftBank’s Son said Neumann was “not crazy enough”; $47bn valuation", "Pandemic emptied offices; borrowing costs rose"],
    qs: [
      { q: "Classify the red flags in WeWork’s collapse into a MECE structure.", m: 10, a: [
        { tree: { t: "Drivers of WeWork’s collapse", k: [
          { t: "Internal: within WeWork’s control", k: [
            { t: "Unsustainable business model: long leases vs short memberships; lost $1.9bn on $1.8bn revenue; ~$47bn lease commitments" },
            { t: "Overhyped positioning and messaging: “elevate the world’s consciousness”; “a physical social network”; “community-adjusted EBITDA”" },
            { t: "Weak corporate governance: 20-vote shares; $700m+ taken out; wife to help choose successor; founder’s property deals" },
            { t: "Flawed leadership and culture: wanted to “live forever”; tequila shots after job cuts; heavy drinking; staff lawsuits" }
          ] },
          { t: "External: outside WeWork’s control", k: [
            { t: "Lack of investor due diligence: SoftBank’s “not crazy enough”; the $47bn valuation" },
            { t: "Evolving business environment: the pandemic emptied offices; borrowing costs rose and office demand stayed weak" }
          ] }
        ] } },
        { box: "note", t: "Boundary rules", p: "The founder renting his own buildings to WeWork goes under **governance**, because deals where a founder gains personally are a governance question. Conduct at work, such as tequila shots after layoffs, goes under **leadership and culture**. Investor behaviour is external because WeWork did not control it, even though it fed the hype." },
        { p: "**ME check:** no fact appears under two headings. **CE check:** every red flag in the case has a home; if one did not, we would revise the headings." }
      ] }
    ],
    also: [["whys", "Why did WeWork run out of money? Long fixed leases against short flexible revenue: a structural mismatch."], ["biases", "Investors showed prestige and overconfidence bias at the $47bn valuation."]]
  },
  /* ============================== Session 8 */
  {
    id: "byjus", s: 8, kind: "Case", title: "Byju’s: from $22B to insolvency", when: "2021 to July 2024",
    fw: ["canvas", "decision", "hyptree", "issuetree"], tp: ["canvas", "trees", "hyptree"],
    facts: ["Ad spend ₹8,029 crore FY16 to FY22; ₹2,251 crore in FY21 against a ₹4,588 crore FY21 loss", "Nov 2022: up to 2,500 layoffs (~5% of ~50,000); founders want Messi as global ambassador; profitability promised by March 2023; edtech funding −39%", "2021 BBC report: parents struggled to get refunds and promised support", "$22B valuation (March 2022); Deloitte resigns (June 2023); FY22 loss ₹8,245 crore (+81%); insolvency admitted July 2024", "ED notice ₹9,362 crore; BCCI dues ₹158.9 crore"],
    qs: [
      { q: "As a Byju’s employee, build a Problem Statement Canvas for the Messi decision (November 2022).", m: 10, a: [
        { table: { head: ["Box", "Entry"], rows: [
          ["Stakeholder", "Employees: up to 2,500 being laid off into a market where rivals are also cutting; sales teams on steep targets facing parents’ complaints; the remaining ~47,500 unsure whether more cuts follow."],
          ["Context", "Up to 2,500 jobs to go months after headcount peaked above 58,000; founder calls it a “huge price to pay” for profit by March 2023; edtech shrinking (Vedantu cut ~1,100, Unacademy ~10%); founders now want a global star at an undisclosed fee."],
          ["Root problem", "Employees are paying for growth bets they did not make, while brand spend continues."],
          ["Emotional impact", "Insecurity about jobs; a trust deficit as survivors stop believing the “capital-efficient growth” message when a star is signed alongside layoffs."],
          ["Quantifiable impact", "2,500 jobs (~5%) cut; FY21 ad spend ₹2,251 crore against a ₹4,588 crore loss, with payroll as the next lever; fewer jobs to move to as rivals shed staff."],
          ["Alternatives", "Defer Messi and use the budget for fairer exits; redeploy staff to Aakash and offline centres; reset sales targets toward retention and refunds."],
          ["Disadvantages", "Better severance delays the March 2023 profit; offline centres cannot absorb every role and reskilling takes time; softer targets cut near-term sales; openness about further cuts may push top performers out early."]
        ] } }
      ] },
      { q: "As a board member, build a decision tree on whether to approve the Messi deal, using data up to November 2022.", m: 10, a: [
        { tree: { t: "□ Sign Messi as global ambassador now? (Nov 2022)", k: [
          { t: "Sign now → ○ Financial health?", k: [
            { t: "Holds → ○ Brand perception: positive (global brand, plan to hire 10,000 teachers) or negative (seen as waste on top of a ₹4,588 cr loss)" },
            { t: "Breaks → □ Press on and defend it as “social impact”. What happened: FY22 loss ₹8,245 cr; ~25,000 jobs cut from the 2022 peak; insolvency July 2024" }
          ] },
          { t: "Don’t sign → ○ Brand perception?", k: [
            { t: "Positive: the brand already built in India keeps selling; marketing trimmed" },
            { t: "Negative → □ Cut marketing to reach profit: leaner and on track, or losses continue and the brand loses ground" }
          ] },
          { t: "Defer → ○ Financial health?", k: [
            { t: "Holds → sign once profitable; staff accept (signed from strength) or backlash over the fee vs 2,500 layoffs" },
            { t: "Breaks → deal dropped; no star fee added to the losses" }
          ] }
        ] } },
        { p: "**Recommendation (as of November 2022):** defer. The financial-health chance node dominates every path, the downside of signing while finances break is catastrophic, and deferring keeps the option open at almost no cost." }
      ] },
      { q: "How did Byju’s go from a $22B valuation to insolvency in about two years? Build a hypothesis tree.", m: 12, a: [
        { table: { head: ["Hypothesis", "Supporting hypotheses", "Analyses to prove or disprove"], rows: [
          ["H1 Environment: the end of the pandemic boom likely cut both demand and funding", "H1.1 Students back in classrooms cut demand · H1.2 A funding winter cut off the capital paying for growth · H1.3 A sector-wide slump forced costly moves offline", "Paid users and revenue 2021 vs 2022 · Byju’s and edtech funding 2021–22 · Layoffs at Byju’s and rivals; shift to offline centres"],
          ["H2 Costs: heavy spending, led by advertising, likely pushed costs far beyond earnings", "H2.1 Marketing grew faster than revenue · H2.2 Acquisitions added costs faster than revenue · H2.3 Sponsorships and debt locked in payments", "Ad spend by year FY16–22 vs revenue and losses · Aakash, Great Learning, Epic: costs and headcount added · Sponsorship and loan payments 2022–24"],
          ["H3 Compliance: lapses in reporting and conduct likely broke investor and customer trust", "H3.1 Late reporting cost the trust of auditor and investors · H3.2 Aggressive selling drew complaints and regulators · H3.3 Unmet obligations led to legal action and insolvency", "Filing delays; BlackRock mark to $8.4B; Prosus write-down to zero · Consumer-court cases; BBC report; NCPCR summons · ED notice ₹9,362 cr; BCCI dues ₹158.9 cr; NCLT admission July 2024"]
        ] } },
        { p: "The three branches are MECE (outside forces, own spending, own conduct) and together sufficient to explain the collapse." }
      ] },
      { q: "Why did trust in Byju’s weaken despite record marketing spend? Build an issue tree and say which branch you would act on in 2021.", m: 10, a: [
        { p: "**First split:** sales practices (what did families understand before buying?), product and teaching (did learners get the support they expected?), endorsements (how did campaign timing affect credibility?), governance (who reviewed complaints and could intervene?)." },
        { p: "**Deeper on sales, via refunds:** at purchase (what terms did the adviser explain? compare the recorded call with the written offer); at cancellation (when was the refund requested? check eligibility against the terms given); after approval (how long did payment take? trace approval to payment record)." },
        { box: "exam", p: "**Act on:** what families understood at the point of sale, because the 2021 complaints pointed there. Review a sample of disputed sales. If advisers gave inconsistent refund terms, the sales lead sends every family the price, trial period and cancellation steps before payment. Track refund-term disputes per 100 new enrolments. If calls show families did understand, move to the cancellation and payment branches. Three splits were enough: at that depth there is a record, an owner and a change." }
      ] }
    ],
    also: [["whys", "Why did refunds fail? A 5 Whys from the refund complaint back to sales incentives."], ["premortem", "“It is 2024 and we are in insolvency. Why?” run in March 2022."]]
  },
  /* ============================== Session 9 */
  {
    id: "patanjali", s: 9, kind: "Case", title: "Patanjali’s broken promise to the Supreme Court", when: "November 2023 to August 2024",
    fw: ["whys"], tp: ["rca"],
    facts: ["Patanjali’s lawyers gave an undertaking to the Supreme Court on 21 November 2023 to stop misleading ads", "Ads continued; affidavit said media staff “were not cognizant” of the order", "A day later Ramdev told the press he had made no misleading statements", "Balkrishna’s affidavit called the 1954 Act “archaic”", "One founder reportedly owns ~94%; the firm is unlisted; the court called the licensing official “a post office”", "Court accepted apologies and closed the case on 13 August 2024"],
    qs: [
      { q: "Run a 5 Whys chain starting from “Patanjali kept publishing ads it had promised the court to stop.” Where does the chain stop being honest and start being a guess?", m: 10, a: [
        { table: { head: ["Why", "Because…", "Support"], rows: [
          ["1", "Patanjali says the promise never reached its ad team (the affidavit said media staff “were not cognizant”); the court did not accept this.", "Case fact"],
          ["2", "The founders never treated the promise as binding, so nobody pushed it down the line; Ramdev denied misleading claims a day later.", "Case fact (the court found the breach “wilful and deliberate”)"],
          ["3", "They believed the cure claims were true and the law was wrong; the affidavit called the 1954 Act “archaic.”", "Case fact"],
          ["4", "The cure claims are the brand: ads attacked allopathy; “we have an alternative system of medicine.”", "Interpretation: likely, but reading between the lines"],
          ["5", "No one inside or outside could make the founders back down: ~94% ownership, unlisted, a licensing official the court called “a post office.”", "Guess: the case never shows how ads were approved or whether anyone objected"]
        ] } },
        { p: "**Proposed root cause:** the founders’ beliefs set the brand’s claims, and nothing inside the company could override them. **Honest to Why 3, a guess by Why 5.** The test: can you point to a line in the case that supports the why?" }
      ] },
      { q: "At what “why” does this stop being a legal compliance story and become a brand trust story?", m: 6, a: [
        { table: { head: ["", "Why 1–2: legal compliance", "Why 3 onwards: brand trust"], rows: [
          ["The question", "Did Patanjali keep its promise to the court?", "Can people believe what Patanjali says?"],
          ["Who judges", "The Supreme Court", "Customers and the public"],
          ["What fixes it", "Stop the ads and apologise", "Make what the brand says match what it believes and does"],
          ["What the case shows", "Apologies accepted, case closed 13 August 2024", "Same beliefs: Ramdev reportedly soon blamed allopathy for millions of deaths"]
        ] } },
        { p: "The turn happens at **Why 3**, when the cause moves from a process failure to the founders’ beliefs. The court could close its case with an apology; trust only comes back when words and actions match." }
      ] },
      { q: "Who inside a founder-led, mission-driven brand is best placed to catch the gap between public promise and public behaviour, and why might they struggle to be heard?", m: 6, a: [
        { p: "**Candidates:** the media department head sees every ad but says they did not know the promise; Balkrishna as managing director can stop any ad but shares the beliefs behind them; the **legal team** knows the promise word for word, since they gave the undertaking. **Pick: the legal team**, who should sign off every ad before it runs (our view; the case does not describe their role)." },
        { p: "**Why they would struggle:** they would have to challenge the founders; questioning a claim looks like attacking the mission; there is no one above the founders (about 94% ownership, unlisted, succession only to a sanyasi); and no outside regulator was stepping in either." }
      ] }
    ],
    also: [["canvas", "Canvas from the consumer’s side: people who relied on cure claims for chronic illness."], ["toc", "The undertaking assumed “if lawyers promise, then ads stop, because the media team is told”: the because-link was the broken one."]]
  },
  {
    id: "gitlab", s: 9, kind: "Class example", title: "GitLab’s 18-hour database outage", when: "Worked root cause example",
    fw: ["whys"], tp: ["rca"],
    facts: ["The live database went down; recovery took about 18 hours"],
    qs: [
      { q: "Why did GitLab’s live database go down, and why did recovery take so long?", m: 8, a: [
        { p: "**Chain 1, the outage.** An engineer cleared the live database while rebuilding the standby → restarting replication needed an empty standby, and the rebuild was manual and poorly documented → replication had stopped because, under heavy load, the live database discarded logs before the standby could copy them → load rose because a spam surge coincided with a process deleting an employee’s account → the employee had been falsely reported for abuse, and the review process made account details easy to overlook." },
        { p: "**Chain 2, the slow recovery.** They restored from a staging copy on slow storage in another region → production disk snapshots were off and scheduled backups were failing → the standby had already been cleared → backups failed because the tool was older than the database → failure alerts never arrived because the mail server rejected them on authentication → other safeguards were assumed sufficient, and **nobody owned testing backup recovery**." },
        { box: "exam", p: "Fix: backup monitoring, automated restore tests, and a named owner for data durability. Lesson: one incident can need two chains, and the deepest root cause is often “nobody owned it.”" }
      ] }
    ],
    also: [["premortem", "“Our backups failed when we needed them. Why?” would have caught the silent failures."]]
  },
  /* ============================== Session 10 */
  {
    id: "paytm", s: 10, kind: "Class example", title: "Paytm’s cashback offers", when: "2014 to 2019",
    fw: ["toc"], tp: ["toc"],
    facts: ["Almost 95% of transactions in India were in cash", "Wallet launched 2014; cashback on recharges and bills; shops signed up for QR payments", "8 November 2016 demonetisation: Paytm already had ~850,000 shops", "By July 2019, Google Pay and PhonePe each handled more than twice Paytm’s UPI payments"],
    qs: [
      { q: "Map Paytm’s wallet as a theory of change and identify the weakest link.", m: 8, a: [
        { ul: [
          "**Problem:** almost 95% of transactions were in cash, so a payments app had few places to be used.",
          "**Impact:** Paytm becomes India’s default way to pay. *Link: if millions use Paytm daily for bills, recharges and shops, then it becomes the default, because one app covers every routine payment.*",
          "**Outcomes:** downloads and daily active users grow. *Link: if the app is engaging and easy, then people become daily users, because of its ease of use.*",
          "**Outputs:** a digital payment wallet. *Link: if tech and design work in sync, then it launches on time, because turnaround for iterations falls.*",
          "**Activities:** build the app and its core features. *Link: if capital is in place, then quality tech can be built in-house with full-time talent.*",
          "**Inputs:** investor capital, a payments tech stack, engineering and design talent."
        ] },
        { p: "**Weakest link:** outcomes → impact. The *because* assumed one app would stay the only easy way to pay. Cashback bought usage, not loyalty, so when UPI made rivals equally easy, Google Pay and PhonePe overtook it. An outside shock (demonetisation) helped the early links, which made the chain look stronger than it was." }
      ] }
    ],
    also: [["assumptions", "Critical assumption: cashback users will stay once cashback stops."]]
  },
  {
    id: "duolingo", s: 10, kind: "Case", title: "Duolingo: from meme to growth", when: "2023 to 2026",
    fw: ["toc"], tp: ["toc"],
    facts: ["Early 2026: “80% unhinged” posts struggled to break through; DAU growth slowed to 21%", "2026 reset: budget off TikTok ads, creator army, costumed owl at live events, Reddit and WhatsApp teams", "CMO Manu Orssaud: seeing the owl makes people think “Oh, I haven’t done my Duolingo today”", "Q3 2026: 64.9M daily users (+29%); 13.1M subscribers (+14%); revenue growth slowed to 14%", "Early 2023: as many returned after a month away as joined new", "2025 posting pause after the AI memo backlash: user growth slowed 49% → 40% → 36%"],
    qs: [
      { q: "Map Duolingo’s implied theory of change for its 2026 owl reset.", m: 10, a: [
        { table: { head: ["Level", "Duolingo 2026", "Link to the level above (if, then, because)"], rows: [
          ["Problem", "“80% unhinged” posts struggle to break through; DAU growth slowed to 21%", ""],
          ["Impact", "The default app for anyone learning a second language", ""],
          ["Outcomes", "Daily users +29% to 64.9M; learners recommend it to friends", "If millions learn daily and recommend it, then it becomes the first app people pick, because learners trust what friends use"],
          ["Outputs", "More wholesome content on creator videos, live events, Reddit, WhatsApp", "If creators and Reddit carry wholesome content to new audiences, then more people open the app, because seeing Duo reminds them of today’s lesson"],
          ["Activities", "Rebalance posts to wholesome, fund creators, take the owl to live events", "If creators and fans embed the owl in livestreams, then he lands in feeds Duolingo never paid for, because people share what they see"],
          ["Inputs", "Budget off TikTok ads, the owl costume, new Reddit and WhatsApp teams", "If budget goes to creators instead of ads, then Duolingo posts far beyond its own accounts, because creators bring audiences the brand cannot reach"]
        ] } },
        { p: "**Assumptions:** reminders still work when the tone is less unhinged; creators stay on brand; daily habit converts to paid subscriptions." }
      ] },
      { q: "Which link is doing the real work, entertainment or a retention nudge? How would you tell the difference?", m: 8, a: [
        { p: "The **outputs → outcomes** link carries the 2026 chain, and it runs on a **reminder**, not fame. The CMO’s own words say so." },
        { table: { head: ["", "Entertainment", "Retention nudge"], rows: [["How it works", "A funny video makes Duo famous, so new people try the app", "The owl reminds an existing user to do today’s lesson"], ["Who responds", "People who never used Duolingo", "Current and lapsed users"], ["How fast", "Slowly, over weeks", "The same day"], ["What you see", "More downloads", "More people returning and keeping streaks"]] } },
        { ol: ["**Split the jump:** after a creator video or event, was the rise in daily users new sign-ups or returning users? (Early 2023: as many returned as joined.)", "**Use the 2025 pause:** when posting dropped, which fell more, returning users or new sign-ups? (Growth slowed from 49% to 40% to 36%.)", "**Run a test:** fund more creator posts in some countries and fewer in others, then compare daily lessons and new users. Duolingo would not say how many users TikTok brought, so this adds new evidence."] }
      ] },
      { q: "What would you measure to know whether this theory of change is working, rather than just generating views?", m: 6, a: [
        { table: { head: ["Step", "Measure", "Current number"], rows: [["Impact", "Paying subscribers; revenue per daily user; share of new learners who pick Duolingo", "13.1M subscribers (+14%); revenue growth slowed to 14%"], ["Outcome: daily users", "DAU; DAU/MAU; new users from a friend", "64.9M (+29%)"], ["Outcome: reminders work", "Lapsed users who return; lessons within a day of seeing a post", "Early 2023: returns ≈ new joins"], ["Output: reach", "Views and shares across creators, events, Reddit, WhatsApp", "1.7M WhatsApp (Brazil); 16.8M TikTok. Needed, not proof"]] } },
        { p: "Watch the gap: DAU is growing 29% but revenue only 14%, so the impact link (habit → paid) is the one to test next." }
      ] }
    ],
    also: [["premortem", "“It is 2027 and the owl is everywhere but subscribers are flat. Why?”"], ["triangulation", "Triangulate reminder effect: app data, a country test, and user interviews."]]
  },
  /* ============================== Session 11 */
  {
    id: "newcoke", s: 11, kind: "Class example", title: "New Coke", when: "April to July 1985",
    fw: ["premortem"], tp: ["premortem"],
    facts: ["Taste tests with nearly 200,000 consumers favoured a sweeter recipe", "New Coke launched 23 April 1985; original withdrawn", "Hotline calls rose from about 400 to 1,500 a day by June", "Coca-Cola Classic returned on 11 July 1985, 79 days after launch"],
    qs: [
      { q: "Run a pre-mortem on replacing the original Coca-Cola formula with New Coke.", m: 10, a: [
        { p: "**Initiative:** replace the 99-year-old formula with New Coke to win back ground from Pepsi. **Assume failure:** it is summer 1985, New Coke has failed and the old formula has had to come back." },
        { table: { head: ["Category", "Failure reason"], rows: [["Stakeholder resistance", "Loyal drinkers felt something they owned had been taken away"], ["Poor data quality", "Taste tests did not capture the full story, such as attachment to the brand"], ["Weak implementation", "Pulling the original on day one left no way back"], ["Competitor response", "Pepsi framed the change as proof of its own success"]] } },
        { table: { head: ["Risk", "L", "I", "Ease", "Priority", "Mitigation · Contingency · Monitor", "Owner"], rows: [
          ["Loyal drinkers revolt, and tests missed it", "H", "H", "Moderate", "1", "Launch alongside the original or in a few cities first · Monitor daily hotline calls and repeat purchases", "Brand head"],
          ["No way back once the original is pulled", "M", "H", "Easy", "2", "Keep the original recipe and lines ready · Restore within weeks if complaints spike", "CEO’s office"],
          ["Pepsi claims victory", "H", "M", "Hard", "3", "Prepare a clear public reason for the change · Monitor Pepsi ads and press in launch week", "Communications"]
        ] } },
        { p: "What happened: calls rose from about 400 to 1,500 a day and Coca-Cola Classic was back 79 days after launch. Risk 2’s contingency is exactly what they ended up doing, only later and more painfully." }
      ] }
    ],
    also: [["biases", "Confirmation bias: 200,000 taste tests answered the wrong question very confidently."]]
  },
  {
    id: "boeing", s: 11, kind: "Case", title: "Boeing: rebuilding trust", when: "August 2026, five-year horizon",
    fw: ["premortem"], tp: ["premortem"],
    facts: ["You are hired by Boeing’s board in August 2026 to revive the brand and bridge the trust deficit over five years", "Context: 2024 door-plug incident, Air India AI171 crash (260 killed), Airbus and COMAC C919 competing"],
    qs: [
      { q: "Run a pre-mortem: what risks lie ahead for Boeing’s goal of restoring trust by 2031, and how can it mitigate them?", m: 14, a: [
        { p: "**Initiative:** restore public trust in Boeing by 2031. **Assume it failed:** it is 2031, travellers avoid Boeing jets and airlines are moving orders to rivals. Why?" },
        { table: { head: ["Potential risk", "L", "I", "Ease", "Priority", "Mitigation", "Owner"], rows: [
          ["Another fatal crash", "M", "H", "M", "1", "Pre-agreed crisis plan; speak within 24 hours", "CEO"],
          ["Airbus markets a new jet as the “safer” choice", "H", "H", "L", "2", "Launch the next jet with a third-party safety review", "CEO + board"],
          ["Factory quality lapse like the 2024 door plug", "M", "H", "M", "3", "Publish independent quality audits quarterly", "COO"],
          ["AI171 final report revives quality doubts", "M", "H", "H", "4", "Brief airlines and media before the report lands", "PR head"],
          ["COMAC C919 wins orders on the trust gap", "M", "M", "L", "5", "Win Asian airlines with safety data and training", "Sales head"],
          ["Viral posts tie every incident to Boeing", "H", "M", "H", "6", "A fact desk that rebuts false claims within hours", "PR head"]
        ] } },
        { p: "**Grouping:** safety events (1, 3, 4), competitors (2, 5) and narrative (6). **Contingency for the top risk:** if a crash happens, ground the type voluntarily before regulators ask, and open the investigation to an independent panel. **Monitor:** passenger avoidance in booking surveys, airline order share against Airbus, regulator findings." },
        { box: "exam", p: "Act first on risk 3, factory quality: it is the one Boeing fully controls, it feeds risks 1 and 4, and quarterly independent audits turn a promise into evidence. Trust comes back from proof, not campaigns." }
      ] }
    ],
    also: [["toc", "Trust ToC: audits (output) → airlines and regulators see fewer findings (outcome) → passengers stop avoiding Boeing (impact)."], ["whys", "Why do quality lapses recur? Production pressure → skipped checks → no one empowered to stop the line."]]
  },
  /* ============================== Session 12 */
  {
    id: "lunch", s: 12, kind: "Class example", title: "Office lunch subscription", when: "Worked OODA example",
    fw: ["ooda"], tp: [],
    facts: ["2,000 tried a free lunch; rated 4.6/5; 55% ordered single lunches at ₹180; only 5% bought the ₹3,000 monthly plan (target 20%)", "Single-lunch buyers ordered about three days a week; most work from home two days", "38% of non-subscribers said “too expensive”; a rival plan costs ₹2,400"],
    qs: [
      { q: "Walk through one OODA loop for the lunch business.", m: 8, a: [
        { p: "**Observe:** customers loved the food (4.6/5) and 55% bought single lunches, but only 5% took the monthly plan against a 20% target. They ordered about three days a week." },
        { p: "**Orient:** the first reading was a pricing problem (“too expensive”, a rival at ₹2,400). Talking to customers challenged it: more than half were fine paying ₹180 a meal, but they are in the office three days a week, so a monthly plan wastes about nine lunches. New reading: **a commitment problem, not a price problem.**" },
        { p: "**Decide:** cutting the price to ₹2,400 still wastes lunches (rejected); home delivery on work-from-home days doubles delivery cost (rejected); a 10-lunch pack for ₹1,500 usable on any workday tests the commitment reading in one week (chosen). Decision rule: go ahead if 15%+ buy; below 8%, go back to Orient." },
        { p: "**Act:** launched the pack, WhatsApp ordering by 9 am, and kept the monthly plan. Results after two weeks: 14% bought a pack or plan against 5%; 68% of pack buyers bought a second pack within a month; 12% fewer unsold lunches. **Loop again:** some customers bought packs for their whole team and asked for a company bill. Is the real customer the employee or the employer?" }
      ] }
    ],
    also: [["abduction", "Orient is abduction: two rival readings of the same data, tested cheaply."]]
  },
  {
    id: "exporter", s: 12, kind: "Case", title: "Indian exporters’ tariff dilemma", when: "August 2025 to November 2026",
    fw: ["ooda"], tp: [],
    facts: ["Tiruppur: ~55% of India’s knitwear exports; ₹39,618 crore in FY25; ~95% of exporters are SMEs", "US tariff on Indian goods rose to 50% in August 2025 (rivals ~20%); Walmart, Amazon, Target, Gap paused orders", "US bought ~28% of India’s $38bn textile exports; some firms 70–84% US-dependent", "India–EU FTA concluded January 2026, about a year to take effect; India–UK deal in force July 2026", "Europe needs piece-count orders, varied specs, Digital Product Passport, LWG/GOTS/OEKO-TEX certifications; 18–20 months from first talks to significant business", "Gulf: UAE overtook the US as gems and jewellery’s largest market; Saudi buyers want 21–22 carat, younger buyers want lightweight designs", "25 November 2026: US proposes tariffs up to 25%, 17% with a trade deal", "Orient Craft moved US share from 84% to under 10%; Gokaldas aims for 35–40%; Welspun cut prices and profit fell to ₹0.2 crore"],
    qs: [
      { q: "Observe and Orient: what can an exporter observe and infer from the current environment, from the lens of brand positioning and go-to-market?", m: 8, a: [
        { p: "**Observe:** the US rate keeps moving (50%, then 18% announced, struck down, 10%, now a proposed 25% or 17% with a deal). Europe and Britain are opening (EU FTA, UK deal in force July 2026; H&M and Zara visiting Tiruppur), but slowly and with conditions (a year to take effect, Digital Product Passport, certifications). The Gulf is growing fast for jewellery. Firms that moved early (Orient Craft) are already less exposed; firms that cut prices to hold the US (Welspun) saw profit collapse." },
        { p: "**Orient:** the real problem is not one tariff number; it is **dependence on one buyer’s label**. Most Indian exports are made to the buyer’s design and sold under the buyer’s brand, so value is captured elsewhere and switching markets means rebuilding from scratch. Each market buys differently: the US buys big uniform orders; Europe buys smaller, varied, certified, traceable pieces; the Gulf wants partnership and local tastes. So repositioning is a brand and capability problem, not just a sales problem." }
      ] },
      { q: "Decide: what brand and marketing assets need to change fastest when pivoting back to US retail, or when strengthening trade with European and Gulf buyers?", m: 8, a: [
        { table: { head: ["Asset", "Back to US retail", "Europe / Britain", "Gulf"], rows: [
          ["Certifications", "Keep current compliance; low change", "Change first: GOTS, OEKO-TEX, LWG, due diligence, Digital Product Passport readiness (Tex-Eco subsidises these)", "Hallmarking and purity standards"],
          ["Design language", "Buyer’s spec, uniform", "Country-specific fashion, many collections a year", "Bold 21–22 carat for traditional buyers; lightweight modern pieces for younger Saudis"],
          ["Storytelling", "Price, reliability, speed", "Sustainability, traceability, craft", "Partnership in design, manufacturing and retail, not one-off deals"],
          ["Go-to-market", "Existing importers", "Trade fairs (Heimtextil, Texworld), local showrooms and executives", "Jeddah exposition, UAE/Oman production, Gulf retail tie-ups"]
        ] } },
        { p: "**Decision rule:** for a mid-sized apparel exporter, trigger certifications and European design capability first, because they take longest (18 to 20 months) and pay off whichever way the US rate moves. Keep US relationships alive but stop cutting price to hold them." }
      ] },
      { q: "Act and loop: how could an exporter get through the loop faster than its competitors? Which mistakes or trade-offs can it absorb to learn quickly?", m: 6, a: [
        { ul: ["**Small, fast bets:** take European trial orders at thin margins to learn specs and delivery standards early.", "**Use the support:** Niryat Disha pays for certification, branding and trade fairs; the credit guarantee covers working capital during the switch.", "**Shorter loops:** set a 90-day review of order mix and margin per market, with a rule (for example, shift another 10% of capacity when European repeat orders exceed a threshold).", "**Absorbable mistakes:** lower early margins, a few rejected samples, a slower first collection. **Not absorbable:** losing certification, missing delivery dates, or betting everything on the next US rate."] },
        { box: "exam", p: "Speed comes from orienting faster, not acting harder: the winners (Orient Craft, Gokaldas) read the tariff as a structural change early, while Welspun read it as temporary and paid for it." }
      ] }
    ],
    also: [["premortem", "“It is 2028 and our Europe push failed. Why?” Certifications late, wrong designs, cash ran out in the 18-month gap."], ["decision", "Options: pivot back to US, go Europe/UK, go Gulf, or split. Chance node: the US rate."], ["canvas", "Canvas for small Tiruppur exporters: the hardest hit stakeholder."]]
  },
  /* ============================== Session 13 */
  {
    id: "vending", s: 13, kind: "Class example", title: "A protein vending machine at the MICA mess", when: "Worked SCQA and Pyramid example",
    fw: ["scqa", "pyramid"], tp: [],
    facts: ["Ask: invest ₹2 lakh in one machine", "₹69 per serving; variable cost ₹30; 20 sales a day × 300 days", "Annual contribution ₹2.34 lakh; fixed costs ₹34,000; operating cash ₹2 lakh a year"],
    qs: [
      { q: "Frame the MICA vending machine pitch with SCQA and a Pyramid.", m: 8, a: [
        { table: { head: ["", ""], rows: [["Situation", "MICA students want convenient, high-quality protein they can afford."], ["Complication", "Affordable options are scarce: students buy off campus, bring their own or go without, and campus joint-injury incidents rose 600% month over month."], ["Question", "How can MICA students get affordable protein without leaving campus?"], ["Answer", "Invest ₹2 lakh in a protein vending machine at the MICA mess."]] } },
        { tree: { t: "Invest ₹2 lakh in a protein vending machine at the MICA mess", k: [
          { t: "Capture campus protein spend: ₹69 a serving undercuts bars and whey students already buy" },
          { t: "Build loyalty beyond two years: on the route to meals, a daily habit that lasts after graduation" },
          { t: "Pay back in one year: (₹69 − ₹30) × 20 × 300 = ₹2.34 lakh, less ₹34,000 fixed = ₹2 lakh a year" }
        ] } }
      ] }
    ],
    also: [["canvas", "The protein problem statement on campus is Session 5’s opening example."]]
  },
  {
    id: "corus", s: 13, kind: "Case", title: "Tata Steel’s bid for Corus", when: "2006 to 2007",
    fw: ["scqa", "pyramid"], tp: [],
    facts: ["Agreed £4.55 a share (October 2006); CSN counterbid; auction ended at £6.08, 34% above, against CSN’s £6.03", "Corus ~19 Mt a year, almost 4× Tata Steel’s size", "Deal makes Tata the world’s 5th-largest steelmaker (NatSteel took it from 56th to 28th)", "Fit: European markets plus low-cost intermediates from India; synergies targeted at $450m a year by 2010", "Net cost $12.9bn: $4.1bn equity, $6.14bn non-recourse debt, $1.25bn quasi-equity, $1.41bn long-term capital"],
    qs: [
      { q: "In one sentence under 30 words, why should Tata Steel’s board approve paying 34% more to win Corus?", m: 4, a: [
        { box: "exam", p: "Approve £6.08 a share: Corus makes Tata the world’s fifth-largest steelmaker overnight, adds 19 Mt of European capacity fed by low-cost Indian inputs, with debt ring-fenced at Corus." },
        { p: "Test: if the board heard only this sentence, would they know what to vote on and why? Yes: the price, the prize, and the main risk answered." }
      ] },
      { q: "Complete the SCQA opening for the board pitch.", m: 4, a: [
        { table: { head: ["", ""], rows: [["Situation", "Tata Steel aims to be a global steelmaker. NatSteel lifted it from 56th to 28th; Corus, with 19 Mt of European capacity, would make it 5th."], ["Complication", "CSN turned an agreed £4.55 offer into a bidding war. Winning now costs £6.08 a share, 34% more, for a company almost 4× Tata’s size, funded largely by debt."], ["Question", "Is Corus still worth winning at £6.08, and can we afford it?"], ["Answer", "Yes: approve £6.08, because scale, fit and ring-fenced financing still make this our one chance at a global top-five position."]] } }
      ] },
      { q: "Build the pyramid for each audience: the Tata Sons board, shareholders and credit-rating agencies.", m: 12, a: [
        { table: { head: ["Audience", "Answer, adapted", "Key point 1", "Key point 2", "Key point 3"], rows: [
          ["Tata Sons board", "Approve £6.08 to secure a global top-five position", "Strategic: 5th largest, first Indian Fortune 500 multinational", "Fit: European markets + low-cost Indian intermediates", "Rare: Corus will not come back on the market; CSN would take it"],
          ["Shareholders", "The price creates value through scale and synergies", "Synergies targeted at $450m a year by 2010", "Access to high-value European customers and products", "Equity outlay limited to $4.1bn of $12.9bn; rest raised at the Corus level"],
          ["Credit-rating agencies", "Tata can service the debt without risking its own rating", "$6.14bn is non-recourse: lenders’ claim is on Corus, not Tata Steel India", "Corus cash flows (topline ~$18bn, pre-tax profit ~$1bn at acquisition) service its own debt", "Tata Steel India’s profitable, low-cost operations remain a buffer"]
        ] } },
        { p: "**What changes by audience:** same answer, different “why.” The board hears strategy, shareholders hear value per share, rating agencies hear cash flow and recourse. Keep each pyramid to three non-overlapping points, each resting on a case fact." }
      ] }
    ],
    also: [["premortem", "“It is 2016 and the UK operations are losing £1m a day. Why?” would have surfaced the 2008 recession, Chinese steel and pensions."], ["biases", "Overconfidence and prestige: the bidding took on “nationalistic fervour.”"]]
  },
  /* ============================== Session 14 */
  {
    id: "tatauk", s: 14, kind: "Case", title: "Tata Steel’s UK operations: defend the pitch", when: "2016",
    fw: ["aipitch", "scqa", "pyramid"], tp: [],
    facts: ["Port Talbot losing about £1m a day; 1,050+ UK job cuts announced January 2016", "$2.8bn goodwill written off; $2.4bn invested to modernise UK plants", "Corus went from $1bn pre-tax profit at acquisition to a $1.08bn net loss in FY2015; group net debt >5× EBITDA", "Chinese steel at ~$700/t vs ~$1,076 for EU imports; UK industrial power 50%+ above major EU economies", "British Steel Pension Scheme: £15bn, 130,000+ members; deficit cut from £2bn to £485m", "Dutch IJmuiden plant profitable: operating profit €170m → €308m", "Board decided on 29 March 2016 to exit UK operations; Brexit and the Mistry ouster added uncertainty"],
    qs: [
      { q: "What should Tata do with its UK operations: restructure, sell or turn around? Justify your choice over the strongest alternative.", m: 10, a: [
        { p: "**Answer first:** sell the UK operations, with a structured exit that protects the pension scheme, while keeping and investing in the profitable Dutch plant." },
        { table: { head: ["Reason", "Evidence"], rows: [["The UK losses are structural, not cyclical", "Chinese steel at ~$700/t, UK power costs 50%+ above EU peers, UK output fell 31% in a year and never recovered"], ["Tata has already tried a turnaround", "$2.4bn invested, $2.8bn written off, three CEOs, 1,050+ job cuts, still ~£1m a day lost at Port Talbot"], ["The group cannot keep funding it", "Net debt over 5× EBITDA; debt twice equity against an industry average of 70%; India profits subsidising losses abroad"]] } },
        { p: "**Against the strongest alternative (another turnaround):** a turnaround assumes UK energy costs and Chinese import pressure ease. Nothing in the case suggests either will; the previous three-year turnaround promise failed. A sale caps the losses while giving a buyer, possibly with government support, the chance to run it differently." }
      ] },
      { q: "What are you asking each audience to do? Frame the pitch for the Tata Sons board and for UK unions and government.", m: 8, a: [
        { table: { head: ["", "Tata Sons board", "UK unions and government"], rows: [
          ["Situation", "Tata bought Corus in 2007 to become a global top-five steelmaker", "Port Talbot and the UK plants employ thousands and anchor whole towns in South Wales"],
          ["Complication", "Nine years and $5bn+ later, the UK business loses ~£1m a day, with group debt over 5× EBITDA", "Cheap Chinese steel and high UK energy costs make the plants lose money every day, whoever owns them"],
          ["Question", "Do we keep funding the UK, or stop the bleed?", "How do we keep jobs and pensions safe while ownership changes?"],
          ["Answer", "Approve a sale of UK operations; keep IJmuiden; ring-fence pension obligations", "Back a sale to a buyer with a credible plan: unions to support flexible terms during the handover; government to act on energy costs and Chinese dumping, and help with the pension scheme"]
        ] } },
        { p: "Read your headlines in order: can the audience follow the argument from them alone? If not, rewrite the headlines before the detail." }
      ] },
      { q: "Use AI to pressure-test the pitch. Predict three objections and say how you would respond.", m: 6, a: [
        { table: { head: ["Objection AI should raise", "Response, checked against the case"], rows: [
          ["“Tata cares for employees; a sale betrays the group’s values.”", "A slow decline helps no one: a buyer with a plan and government support is better for workers than £1m-a-day losses ending in closure."],
          ["“Who will buy a plant losing £1m a day?”", "Price it for the risk, ring-fence pensions, and make the government a party to the deal on energy and trade defence."],
          ["“Brexit might change the economics; why decide now?”", "Brexit adds uncertainty, not relief, and every month of waiting costs about £30m."]
        ] } },
        { box: "exam", p: "Show the critique you **accepted** (add the pension ring-fence to the Answer), the one you **rejected** (wait for Brexit) and why. Never paste AI output as your answer, and check every AI claim against the case facts." }
      ] }
    ],
    also: [["premortem", "“It is 2018 and the sale collapsed. Why?” No buyer, pension liability, political backlash."], ["decision", "Decision tree: sell / close / turnaround, with chance nodes for buyer interest and government support."]]
  }
];
