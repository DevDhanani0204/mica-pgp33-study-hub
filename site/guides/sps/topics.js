/* SPS & HDT: the ten priority topics for the end-term, written as plain explanations you can reproduce in the hall.
   Built from the Session 1–14 decks and the in-class cases. Markup inside strings:
   [[f:id|text]] framework file · [[t:id|text]] topic · [[c:id|text]] case · **bold**.
   Blocks: {h}, {p}, {ul:[]}, {ol:[]}, {table:{head,rows}}, {box:'exam'|'trap'|'eg'|'note', t, p|ul}, {tree:{t, k:[{t,k:[]}]}} */
window.SPS_TOPICS = [
  /* ------------------------------------------------------------------ 1 */
  {
    id: "abduction", n: 1, s: "Session 1", fw: ["abduction"], title: "Abductive reasoning",
    hook: "When something surprising happens, pick the explanation that best fits the facts you have, commit to it, and say what would change your mind.",
    cases: ["tropicana", "aislowdown", "tatasons"],
    blocks: [
      { p: "Most business problems start with a surprise. Sales drop when nobody expected them to. A rival does something that makes no sense. A plan that worked last year suddenly does not. You never have all the data, and you still have to decide what is going on. Abductive reasoning is the discipline for exactly that moment." },
      { p: "Deduction says “if the rule is true, this must follow.” Induction says “I have seen this many times, so it is probably a pattern.” Abduction is different: it asks **what is the best available explanation for what I am seeing right now?** The word that matters is *available*. You are not proving anything. You are choosing the explanation that fits the facts best today, and staying honest that tomorrow’s facts might overturn it." },
      { h: "The Abduction Loop: five moves" },
      { table: { head: ["Move", "What you do", "What good looks like"], rows: [
        ["1 · Notice", "State the surprise in one sentence.", "Specific, observed and compared. Not “sales are down” but “Pure Premium unit sales fell 20% in under two months after the new carton, while rivals gained.”"],
        ["2 · Explain", "Write three rival explanations.", "Three genuinely different stories, not one idea reworded three ways."],
        ["3 · Predict", "For each one, ask: if this were true, what else would we see?", "A prediction that the other explanations do not share, so it can tell them apart."],
        ["4 · Test", "Check the predictions, cheapest test first.", "Write the kill criterion before you look at the evidence, so you cannot bend it later."],
        ["5 · Rank", "Score the survivors and pick one.", "Best available, a named runner-up, and how sure you are."]
      ] } },
      { h: "How to rank the survivors" },
      { p: "When more than one explanation survives the test, score each on four questions. Does it **explain the most facts**? Count them. Does it **need the fewest assumptions**? Every extra “and also” lowers its odds. Does it **fit what we already know** about the industry and the people involved? Background knowledge counts as evidence. And **can it be tested cheaply**? An explanation that can never be checked can never win." },
      { box: "eg", t: "Tropicana, in the way you would write it", p: "The surprise: Tropicana Pure Premium unit sales fell 20% within two months of the new carton, while rival brands gained. Three rivals: (A) shoppers could not recognise the new carton, (B) a weak economy cut juice spending, (C) a normal seasonal dip. Predictions: if B, every juice brand should fall; if C, rivals should dip too; if A, rivals should gain while Tropicana falls. Cheapest test: rival sales for the same weeks, no new study needed. Kill rule written first: if rivals also fell, drop A. Result: rivals gained double digits on some varieties, so B and C die and A survives." },
      { box: "eg", t: "The AI slowdown debate (2026), a harder one", p: "Surprise: labs racing each other are publicly asking for a shared brake. Rivals: (A) genuine safety, (B) strategic hedge, (C) coordination trap. The public record (a costly paused training run and a cancelled model, a lawsuit saying leaders would not slow down alone, a request for antitrust cover) ranks C as best available, A as runner-up because it explains the costly pause and may be the motive behind C, and B still live because it explains the pushback and the missing pace limits." },
      { h: "Why examiners like this framework" },
      { p: "It shows judgement. Anyone can guess a reason. Writing three rivals, killing two with evidence you planned in advance, and then saying “this is my best bet, here is the runner-up, and here is what would change my mind” shows you can think under uncertainty without pretending to be certain." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "Line 1: **The surprise** in one sharp sentence, with a number and a comparison from the case.",
        "A small table: Explanation A / B / C → If true, we would also see… → Kill criterion → What the case shows → Survives?",
        "**Rank** the survivors on the four questions (facts, assumptions, fit, testability).",
        "Close: “Best available: A. Runner-up: B. Confidence: medium. This changes if…”"
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "A headline instead of a surprise (“AI labs want to slow down”).",
        "Three explanations that are really one idea in different words.",
        "Looking at the evidence before writing the kill criterion.",
        "Declaring a winner with no runner-up and no confidence level. Abduction is not proof, so do not write as if it were."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 2 */
  {
    id: "hyptree", n: 2, s: "Session 2", fw: ["hyptree"], title: "Hypothesis tree",
    hook: "Start with your best answer to the key question, split it into supporting claims, and attach the analysis that would prove or kill each one.",
    cases: ["netflix", "tatasons", "byjus", "amazon"],
    blocks: [
      { p: "A hypothesis tree is what you build once abduction has given you a best guess. Instead of researching everything, you write your answer up front as a claim that could be wrong, then break it into the smaller claims that would all have to be true for it to hold. Each smaller claim gets the specific analysis that would confirm or reject it. You end up doing far less work, and every piece of work has a purpose." },
      { h: "Step 1: sharpen the key question" },
      { p: "A broad question gives you a broad, useless tree. “Why is Netflix struggling?” is too wide to answer. “Why did Netflix lose 200,000 subscribers in Q1 2022, its first loss in a decade, when it had forecast adding 2.5 million?” is specific, measurable and time-bound. The same move works for Tata: not “Why are Tata Sons and Tata Trusts fighting?” but “Why did the Trusts, which backed a further term for Chandrasekaran in July 2025, oppose his reappointment in September 2026 and call the vote a legal nullity?”" },
      { h: "Step 2: build the tree" },
      { tree: { t: "Governing hypothesis: password sharing likely caps Netflix’s subscriber growth", k: [
        { t: "SH1 · Non-paying households are large enough to explain the shortfall", k: [{ t: "Analysis: households using someone else’s password, by region" }] },
        { t: "SH2 · One-off factors (Russia exit, price rise) do not explain it on their own", k: [{ t: "Analysis: Q1 numbers with Russia and price-rise losses taken out" }] },
        { t: "SH3 · Charging for sharing would put sharers off paying for their own accounts", k: [{ t: "Analysis: subscriber growth after paid sharing started" }] }
      ] } },
      { p: "The **governing hypothesis** sits on the left: your main answer, written as a claim that can be proved or disproved. The **supporting hypotheses** in the middle are the reasons it would be true. On the right, the **analyses** are the specific data or tests you would run. In the exam, finish with a fourth column: **evidence and verdict**, marked Confirmed, Partially confirmed or Rejected." },
      { table: { head: ["Supporting hypothesis", "Evidence from the case", "Verdict"], rows: [
        ["SH1 Non-paying viewers", "Netflix estimates 100m+ households watch on someone else’s password, 30m+ in the US and Canada", "Confirmed"],
        ["SH2 One-off factors", "Without Russia, Netflix would still have added only 500,000 against a 2.5m forecast", "Confirmed"],
        ["SH3 Willingness to pay", "After charging for sharing in 2023, Netflix added 5.9m (Q2) and 8.8m (Q3)", "Rejected: sharers did start paying"]
      ] } },
      { h: "Step 3: check it against three tests" },
      { ul: [
        "**MECE:** the supporting hypotheses do not overlap and leave no gaps.",
        "**Necessary and sufficient:** if every branch holds, the governing hypothesis has to hold.",
        "**Falsifiable:** every branch has an analysis that could prove it wrong. If nothing could kill a branch, it is an opinion, not a hypothesis."
      ] },
      { box: "eg", t: "A clean way to split: why, why now, why this", p: "In the Tata Sons standoff the governing hypothesis was that the Trusts oppose a listing to protect their control of Tata Sons. The three supporting branches answer three different questions: **why** (a listing would put the Trusts’ Article 121 veto to public shareholders), **why now** (the September 2026 RBI ruling turned listing from a risk into a requirement), and **why this vote** (the Trusts see the chairman as the person who would carry out the listing, and the same meeting voted on both). Verdicts: confirmed, partially confirmed, confirmed. Always mention the alternatives you parked, here a values split and lost confidence in management." },
      { h: "Hypothesis tree or issue tree?" },
      { p: "People mix these up. An [[t:trees|issue tree]] starts with a **question** and breaks it into sub-questions, because you do not know the answer yet. A hypothesis tree starts with an **answer** and breaks it into claims to test. Use an issue tree when the case is wide open; use a hypothesis tree when the case gives you enough to commit to a best guess. Byju’s used both: an issue tree for “why did trust weaken” and a hypothesis tree for “how did a $22B company reach insolvency” (environment, costs, compliance)." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "Write the **precise key question** first (who, what, how much, by when).",
        "Draw the tree: governing hypothesis → three supporting hypotheses → one or two analyses each. Use “likely” in each claim.",
        "Add the evidence-and-verdict column from the case facts.",
        "One line on the **alternative hypotheses** you set aside and why.",
        "One line on the three tests: MECE, necessary and sufficient, falsifiable."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "A governing hypothesis that is really a topic (“Netflix’s problems”) rather than a claim.",
        "Supporting branches that overlap, such as “pricing” and “cost of the plan.”",
        "Analyses that are vague (“do research”) instead of a named dataset or comparison.",
        "Forgetting the verdict column: the tree is only useful once the evidence is in."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 3 */
  {
    id: "assumptions", n: 3, s: "Sessions 3–4", fw: ["biases", "triangulation", "assumptions"], title: "Assumptions and biases",
    hook: "Every plan rests on beliefs. Find the ones that matter most and that you are least sure about, test them first, and watch for the biases that make you see what you want to see.",
    cases: ["peloton", "twitterx", "amul", "amazon"],
    blocks: [
      { p: "This topic joins two sessions. Session 3 is about the mental shortcuts that make smart people misread evidence. Session 4 is about the beliefs every decision quietly depends on, and how to decide which ones to check before you commit money or reputation. Put together, they answer one question: **why might we be wrong, and how do we find out before it is expensive?**" },
      { h: "Part A · Five biases that distort business judgement" },
      { table: { head: ["Bias", "What it is, in plain words", "Everyday example", "In the Peloton case"], rows: [
        ["Confirmation", "Looking for, reading and remembering the evidence that agrees with what you already believe.", "A fan of a stock reads the upbeat reports and skims the warnings.", "Announced a $400m Ohio factory “to support our continued growth for years and years to come” in May 2021, while gyms reopened and workouts fell from 24.7 to 19.9 a month."],
        ["Overconfidence", "Trusting your own judgement more than your track record deserves.", "A team is sure it will finish on time though most past projects ran late.", "Called the CPSC Tread+ warning “inaccurate and misleading” with 70+ incident reports; said it needed no capital, then sold $1bn+ of shares."],
        ["False patterning", "Seeing a meaningful trend in what is really noise or a one-off.", "A losing streak at cards must mean the game is rigged.", "Read the lockdown surge as a lasting trend: $5.4bn FY2022 guidance, supply up sixfold, then growth fell to 6% and inventory hit $1.54bn."],
        ["Prestige", "Copying a choice because high-status people made it.", "Buying a stock because a famous investor bought it.", "Investors piled in at a record $49.3bn valuation in January 2021."],
        ["Hindsight", "Once you know the ending, believing it was always obvious.", "After a crash, everyone says “I knew it.”", "The trap for the analyst: Peloton’s fall looks obvious now, but it did not then."]
      ] } },
      { h: "Triangulation: the cure for a single misleading number" },
      { p: "Triangulation means you confirm a finding from **independent** sources before acting on it. There are four kinds: **data** (same question, different data, such as sales, search trends and reviews), **method** (surveys, interviews, observed behaviour), **investigator** (different people analyse the same evidence separately) and **theory** (look through different lenses to reconcile contradictions)." },
      { p: "Reading the result is simple. If all three sources agree, act. If two agree, investigate the odd one out before acting. If they conflict, do not trust any single number yet. A good cross-check addresses the **same claim**, has **different weaknesses** from your first test, and leads to a **proportionate** conclusion: agreement raises confidence, it does not prove anything." },
      { box: "eg", t: "Peloton: a three-signal check for a fading moment", p: "Customer sentiment (reviews, cancellation reasons, resale listings: buyers trading down, used bikes at half price), competitor activity (gyms recovering, Apple Fitness+ at $9.99, Planet Fitness past its pre-pandemic peak), and financial performance (revenue growth down to 6%, inventory from $937m to $1.54bn while prices were cut). When all three point the same way, the moment is fading." },
      { h: "Part B · Assumption mapping" },
      { p: "An assumption is something the plan takes for granted. The journey runs **frame → prioritise → test and learn**: start from the decision, list the assumptions, map them, pick the critical ones, turn each into a hypothesis, run a test, and learn from the evidence." },
      { p: "A good assumption **states one claim**, **supports the decision**, is **clear enough to challenge**, and **can be examined**. Weak entries are vague labels, a restated recommendation, several beliefs bundled together, or an opinion treated as fact. Remember: a well-written assumption can still be wrong. That is the point of writing it down." },
      { table: { head: ["", "Low uncertainty", "High uncertainty"], rows: [
        ["High impact", "Important but well supported. Monitor.", "**Critical: test first.**"],
        ["Low impact", "Ignore for now.", "Interesting, but not worth delaying the decision."]
      ] } },
      { p: "Score the two axes separately. **Impact** asks what happens if the assumption turns out false. **Uncertainty** asks how much evidence you actually have. Justify every placement, and move assumptions when new evidence arrives. The map tells you what to investigate, not what is true." },
      { h: "From assumption to testable hypothesis" },
      { p: "Take one critical assumption at a time. Write a **specific prediction** (who, what outcome, under what conditions), set the **measure, threshold and timeframe before testing**, choose a test that measures the claimed outcome with a comparison group if needed, and decide in advance which results would support it, challenge it or leave it unresolved." },
      { box: "eg", t: "Twitter to X, July 2023", p: "Four assumptions: people will adopt the X name quickly, users will stay whatever the app is called, advertisers will follow reach not the name, and X can become an everything app. Mapped as critical (high impact, high uncertainty): **advertisers will stay** (about 90% of $5.1bn revenue was ads) and **X can become an everything app**. One test: “At least 10% of US monthly users will try payments within six months of launch”, run as a six-month pilot with representative users before renaming." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "List **four to six assumptions**, each one claim, starting “We assume that…”.",
        "Draw the 2×2 (impact × uncertainty) and place each one with a reason from the case.",
        "Pick the **two or three critical** ones and write each as a hypothesis with a measure, threshold and timeframe.",
        "Add one **triangulation** check per hypothesis: what could the first test get wrong, and what independent source would catch it.",
        "If asked about biases, name the bias, quote the decision from the case, and say what it overlooked."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Confusing importance with uncertainty, or treating agreement in the room as evidence.",
        "Naming a bias without tying it to a specific decision and date in the case.",
        "Hindsight: judging a 2021 decision with 2025 knowledge. Always use what was known at the time.",
        "A hypothesis with no threshold (“sales will go up”)."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 4 */
  {
    id: "canvas", n: 4, s: "Session 5", fw: ["canvas"], title: "Problem Statement Canvas",
    hook: "Before you solve anything, write down whose problem it is, when it bites, what it really is, what it costs them, and why their current workarounds are not enough.",
    cases: ["indigo", "byjus"],
    blocks: [
      { p: "Most bad solutions come from a badly defined problem. Take the sentence “there is no way to get enough protein on the MICA campus.” It sounds clear, but who is saying it? When does it become hard? What does “no way” mean? What would count as enough? What are students already doing about it, and why is that not working? The Problem Statement Canvas forces you to answer those questions before you jump to a fix." },
      { h: "The seven boxes" },
      { table: { head: ["Box", "Question it answers", "A good entry", "A weak entry"], rows: [
        ["Customer type", "Who experiences the problem?", "People defined by traits that matter to the problem, kept consistent across the canvas.", "“Everyone,” or groups cut without a reason."],
        ["Context", "When, where and under what conditions?", "The activity and circumstances, clear enough to investigate, plus what makes it worse.", "General background that does not say when it happens."],
        ["Root problem", "What underlying difficulty do they face?", "One specific difficulty, from their point of view, kept separate from its causes and consequences.", "A vague complaint, an assumed cause, or your solution disguised as a need."],
        ["Emotional impact", "How do they feel?", "Feelings people actually report, tied to a part of the experience.", "Invented feelings or generic “unhappiness.”"],
        ["Quantifiable impact", "What measurable burden does it create?", "A measure, a unit, a population and a period. Or say what still needs measuring.", "“A lot,” made-up numbers, or a target posing as an impact."],
        ["Alternatives", "What do they already do about it?", "Real workarounds, including partial ones and just putting up with it.", "A list of your new ideas."],
        ["Disadvantages of alternatives", "Why do those workarounds fall short?", "Each limitation linked to an alternative you listed.", "“They don’t work.”"]
      ] } },
      { h: "Turning the canvas into one statement" },
      { box: "note", t: "The template", p: "When **(context)** occurs, **(customer type)** has **(root problem)**. Because of this, they feel **(emotion)** and experience **(quantifiable impact)**. Currently, they use **(alternatives)** despite **(disadvantages)**." },
      { box: "eg", t: "IndiGo, December 2025, written out", p: "During the December 2025 disruption, passengers whose IndiGo flights were cancelled or significantly delayed could no longer rely on their confirmed bookings to reach their destinations as planned. They reported frustration and uncertainty, and faced extra travel time, extra cost and missed commitments (2,507 cancellations and 1,852 delays between 3 and 5 December show the scale). They waited for rebooking, tried other airlines, took trains, joined events remotely or took refunds, but each option left delay, expense or an unfinished journey. Still to establish: the typical passenger loss and any lasting effect on trust." },
      { h: "Why “not enough pilots” is the wrong problem statement" },
      { p: "“Not enough pilots” is the airline’s operational cause. The passenger’s problem is that a **confirmed booking stopped being a promise they could rely on**. Framing it from the passenger’s side changes what IndiGo should say and do: honest early notice, clear next steps and real rebooking help, not just a staffing fix. It also tells you what to measure, such as whether trust has come back, which continued bookings alone cannot prove." },
      { h: "Picking whose canvas to draw" },
      { p: "In Byju’s, the session asked you to draw the canvas from the **employees’** side of the Messi decision. The root problem became “employees are paying for growth bets they did not make, while brand spend continues”: up to 2,500 jobs cut while the founders wanted a global star at an undisclosed fee, against a ₹4,588 crore FY21 loss. The same facts give a different canvas for parents, investors or the board. In the exam, **say whose canvas you are drawing and why they are hit hardest**." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "Draw the seven boxes in the canvas layout (Context, Root problem, Alternatives on top; Customer, Emotional impact, Disadvantages below; Quantifiable impact at the bottom).",
        "Two or three bullets per box, each with a case fact. Mark anything you inferred as “(inference)” and anything missing as “to be measured.”",
        "Write the one-paragraph problem statement from the template.",
        "End with one line: the decision this problem statement raises for leadership."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Putting a cause or a solution in the root problem box.",
        "Numbers without units or a time period.",
        "Listing new solutions under “Alternatives.” That box is for what people already do.",
        "Switching the customer halfway through the canvas."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 5 */
  {
    id: "pareto", n: 5, s: "Session 6", fw: ["pareto"], title: "Pareto analysis (80:20)",
    hook: "A few causes usually drive most of the effect. Count, sort and add up the shares to find those few, then fix them first.",
    cases: ["cafe", "amazon"],
    blocks: [
      { p: "Pareto analysis is about where to spend your limited effort. Vilfredo Pareto noticed in 1896 that a small share of people held most of the land, and Joseph Juran later turned the idea into a quality tool: a few causes usually create most of the defects. The famous split is 80:20, but treat that as a **heuristic, not a law**. It might be 60:40 or 90:10. What holds is the imbalance." },
      { h: "The six steps" },
      { p: "First, **choose one outcome and one measure**. Then: **list** the categories, **measure** each one (count, cost or time), **sort** largest first, **add up shares** as a running total, **select** the categories that reach about 80%, and **prioritise** those." },
      { box: "eg", t: "The café with 20 complaints", p: "A café gets 20 complaints in a week. Group them: slow service 12, wrong order 4, cold food 3, dirty tables 1. Sort and add shares: slow service 60% (running 60%), wrong order 20% (80%), cold food 15% (95%), dirty tables 5% (100%). Two of four categories make up 80% of complaints, so the manager should look into slow service and wrong orders first. Notice what the count does **not** tell you: why service is slow. Pareto shows where to investigate, not the cause." },
      { table: { head: ["Complaint", "Count", "Share", "Cumulative"], rows: [["Slow service", "12", "60%", "60%"], ["Wrong order", "4", "20%", "80%"], ["Cold food", "3", "15%", "95%"], ["Dirty tables", "1", "5%", "100%"]] } },
      { h: "“More important for what?” Define the outcome first" },
      { p: "The Amazon case shows why step zero matters. Ask “which part of Amazon matters more, shopping or AWS?” and the answer depends on the outcome you pick. On **revenue** ($200.6bn, Q2 2026), e-commerce is 79% and AWS 21%. On **operating income** ($27.5bn), AWS is 60% and e-commerce 40%. Same company, opposite answers. In the exam, always name the outcome and the measure before you count." },
      { box: "eg", t: "Amazon’s reputation risk, counted", p: "Five controversies in the case: warehouse labour (Senate injury report, Teamsters walkout, counted as two), the FTC Prime sign-up and cancellation settlement ($2.5bn), the FTC and 17-state seller antitrust case, and the October 2025 AWS outage. Four of five sit in e-commerce. So the business that earns about 40% of operating income produces 80% of the documented controversies." },
      { h: "From Pareto to a hypothesis" },
      { p: "Good analysts do not stop at the chart. A count of controversies does not measure **damage**. So turn it into a claim you can test: “Learning about Amazon’s retail controversies reduces technology buyers’ willingness to consider AWS.” Test it fairly: pick people who choose cloud services, split them by chance into two groups, give one a neutral retail summary and the other a same-length version with the controversies, ask both the same 0 to 10 question, then compare. A clear gap supports the hypothesis. Similar scores mean little evidence in this test, not proof it never matters. Different results by buyer type mean dig deeper before acting." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "State the **outcome and measure** in one line (“Outcome: reputation risk. Measure: number of documented controversies.”).",
        "Table: Category · Source · Count · Share · Cumulative %, sorted largest first.",
        "Draw the **~80% line** and name the vital few.",
        "Say what you would fix first and why, then add one caveat (counts are not severity) and one follow-up test or hypothesis."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Forgetting to sort, or adding shares in the wrong order.",
        "Insisting on exactly 80:20.",
        "Treating Pareto as a root cause. It tells you where to look, not why.",
        "Mixing measures (counting some items, costing others) in one chart."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 6 */
  {
    id: "mece", n: 6, s: "Session 7", fw: ["mece"], title: "MECE",
    hook: "Group things so each item fits exactly one bucket and every item has a bucket. No overlaps, no gaps.",
    cases: ["wework", "amul"],
    blocks: [
      { p: "MECE stands for **Mutually Exclusive, Collectively Exhaustive**. Mutually exclusive means each item fits only one category at that level. Collectively exhaustive means every item in the set has a place. It sounds like a tidiness rule, but it decides whether your numbers add up and whether your analysis misses something important." },
      { h: "Why it matters: the Amul example" },
      { p: "Imagine Amul’s sales team reports that during a Virat Kohli campaign, 40% of protein orders came from first-time buyers, 35% through gyms and 25% through the website. It adds up to 100%, so it looks fine. It is not. A first purchase on the website counts in two buckets, and a repeat purchase at a supermarket fits none. The labels mix two different questions: **who** bought (buyer history) and **where** they bought (channel). Split by one question at a time: first-time versus repeat buyers must add to 100 orders, and channel totals must also add to 100. Now Amul can actually say what share came from new buyers." },
      { h: "Ways to split cleanly" },
      { ul: [
        "**By a single attribute:** buyer history (first-time / repeat), channel, region.",
        "**By a number line:** the campus gym case splits 100 new members by visits in the first 30 days: zero, one, two or more, and then by when the last visit was (days 1 to 23 or days 24 to 30). Ranges never overlap and always cover everyone.",
        "**By reason type:** why parents refuse protein shakes splits into safety (“it might hurt my kidneys”), perceived need (“only if you go to the gym”) and enjoyment (“I don’t like the taste”).",
        "**Internal versus external:** within the organisation’s control, or outside it. A strong first cut for any “why did it fail” question."
      ] },
      { box: "eg", t: "WeWork’s collapse as a MECE tree", p: "First split: internal (within WeWork’s control) and external (outside it). Internal: unsustainable business model (10 to 15 year leases rented on short memberships, lost $1.9bn on $1.8bn revenue in 2018, about $47bn of lease commitments), overhyped positioning and messaging (“to elevate the world’s consciousness”, “community-adjusted EBITDA”), weak corporate governance (special shares with 20 votes each, more than $700m taken out, founder’s wife to help choose a successor), and flawed leadership and culture (tequila shots after job cuts, heavy drinking, staff lawsuits). External: lack of investor due diligence (SoftBank’s “not crazy enough”, the $47bn valuation) and an evolving business environment (the pandemic emptied offices, borrowing costs rose)." },
      { h: "The boundary rule: what to do when an item fits twice" },
      { p: "WeWork rented buildings that its founder partly owned. Is that governance or culture? Write a **boundary rule** and stick to it: deals where a founder stands to gain personally go under **corporate governance**; conduct at work goes under **leadership and culture**. Then check every item again. If one fits twice, sharpen the boundary. If one has no home, change the headings." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "Name the **one question** your split answers (“Who bought?” or “What drove the collapse?”).",
        "Draw the tree with two or three levels; put case facts as bullets under each leaf.",
        "Write one **boundary rule** for any item that could sit in two places.",
        "Finish with the ME check and the CE check in one line each: “No item appears twice; every fact in the case has a home.”"
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Mixing two dimensions at the same level (buyer type with channel).",
        "An “Others” bucket that hides half the facts.",
        "Not stating the rule used to place a borderline item.",
        "Calling a list MECE without actually checking it."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 7 */
  {
    id: "trees", n: 7, s: "Sessions 4 and 8", fw: ["issuetree", "decision"], title: "Issue tree and decision tree",
    hook: "An issue tree breaks a big question into smaller questions you can investigate. A decision tree lays out your options, what might happen after each, and where each path ends.",
    cases: ["byjus", "twitterx", "amul", "wework"],
    blocks: [
      { p: "These two trees look alike on paper but do different jobs. An **issue tree** is for understanding: it takes a broad question and splits it until each branch is something a team can go and check. A **decision tree** is for choosing: it lays out the options, the uncertain events that follow each option, and the outcomes, so you can compare paths before committing." },
      { h: "Part A · Issue trees" },
      { p: "Put the question you need to answer at the top. Choose **one way** to divide it and check the branches for overlap and gaps (this is [[t:mece|MECE]] at work). Pick a branch and ask a narrower question. Keep going until you can name the evidence you would look for. You know a branch is deep enough when you can finish the sentence: **“If we found ___, our team could ___.”** Different branches can stop at different depths." },
      { tree: { t: "Why did trust in Byju’s weaken despite record marketing spend?", k: [
        { t: "Sales practices: what did families understand before buying?", k: [
          { t: "At purchase: what terms did the adviser explain? Compare the recorded call with the written offer." },
          { t: "At cancellation: when was the refund asked for? Check eligibility against the terms given." },
          { t: "After approval: how long did payment take? Trace approval to payment record." }
        ] },
        { t: "Product and teaching: did learners get the support they expected?" },
        { t: "Endorsements: how did the timing of campaigns affect credibility?" },
        { t: "Governance: who reviewed complaints and could intervene?" }
      ] } },
      { box: "eg", t: "Where the Byju’s tree lands", p: "Three splits took us from “loss of trust” to sales practices, to refund difficulties, to what an adviser told a family before payment. At that point there is a record to check, an owner and a possible change: review a sample of disputed sales, and if advisers gave inconsistent refund terms, have the sales lead send every family the price, trial period and cancellation steps before payment. Track refund-term disputes per 100 new enrolments. If the calls show families did understand the terms, move to the cancellation and payment branches instead." },
      { h: "Part B · Decision trees" },
      { table: { head: ["Part", "Shape", "What it is"], rows: [
        ["Root node", "Square", "The main decision you face."],
        ["Branches", "Lines", "The options, responses or outcomes."],
        ["Internal nodes", "Square = decision · Circle = chance", "Further choices you make, or uncertain events you do not control."],
        ["Leaf nodes", "End points", "The final outcome of each path."]
      ] } },
      { p: "Build it in four moves: **start with the decision** (one branch per option), **add the uncertainties** after each option (keep chance events separate from choices), **carry each path to an outcome** (sales, cost, brand), and **compare the paths** (which do you recommend, and which assumption could flip it?). Always include the bad outcomes, and mark unknowns instead of inventing facts. Where the case gives probabilities and payoffs, roll the tree back: expected value at a chance node is the sum of probability times payoff, and you choose the option with the best expected value, then sanity-check it against the worst case." },
      { box: "eg", t: "Twitter to X, July 2023: three options", p: "**Rebrand now:** if the everything app arrives, one brand with new revenue lines; if not, a new name with no new business and the old recognition put at risk, then a further choice on advertisers (fight them, with legal costs, or win them back slowly). **Keep Twitter:** if the vision arrives, an everything app under a known name, as Meta kept Facebook; if not, the brand is still there. **Test first, then decide:** rename only once tests support the vision; if they do not, keep Twitter and little is lost. Recommendation at the time: test first, because the critical assumptions (advertisers stay, the everything app is deliverable) were cheap to test and the rebrand was hard to reverse. Three years on, 69 to 70% of users and 89% of businesses still called it Twitter." },
      { box: "eg", t: "Byju’s and Messi, November 2022", p: "Root: sign Messi now, defer, or don’t sign. Chance nodes: financial health (holds or breaks), employee perception (accept or backlash) and brand perception (positive or negative). The path Byju’s took, sign now and defend it as “social impact” while finances broke, ended with an ₹8,245 crore FY22 loss, about 25,000 jobs cut from the 2022 peak, and insolvency in July 2024. Deferring until profitable would have signed the star from strength with staff on side." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "**Issue tree:** the question at the top, a MECE first split of three or four branches written as questions, go two levels deep on the most promising branch, and write the evidence you would check beside each end point. Close with the “If we found ___, we could ___” line.",
        "**Decision tree:** a square root with the decision and date, two or three options, a circle for the key uncertainty on each, outcomes at the leaves with case numbers, then a recommendation and the one assumption that would change it.",
        "Use a legend (square, circle, leaf) and keep to what was known at the time of the decision."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Branches that are topics (“Marketing”) instead of questions (“Did the campaign timing hurt credibility?”).",
        "Drawing chance events as decisions, or the other way round.",
        "Only showing the happy path.",
        "Using hindsight in a tree that is meant to be drawn before the decision."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 8 */
  {
    id: "rca", n: 8, s: "Session 9", fw: ["whys"], title: "Root cause analysis (5 Whys)",
    hook: "Keep asking “why did this happen?” until you reach a cause you can act on, checking each answer against evidence so the chain does not turn into a story.",
    cases: ["patanjali", "gitlab"],
    blocks: [
      { p: "Root cause analysis exists for one reason: so the same problem does not keep coming back. If you only treat the symptom, it returns. The 5 Whys is the simplest version. Start with the problem, ask why it happened, and let each answer become the next question until you reach something you can fix." },
      { p: "It is most useful when two things are true: you can describe **a specific failure that keeps happening**, and **evidence about the process is available** or can be gathered. It shows up everywhere: a doctor asking what brings a symptom back, a therapist asking what triggers a behaviour, an operations team asking where dispatch delays begin." },
      { h: "Four moves" },
      { ol: [
        "**Describe** what happened, specifically.",
        "**Ask why**: what caused it?",
        "**Check**: what evidence supports this explanation? If none, you are guessing.",
        "**Test**: what change would prevent a repeat? Predict how much it will help, then monitor the results against your prediction."
      ] },
      { p: "“Five” is not a rule. **Stop when you reach a cause you can act on**, whether that takes three whys or seven." },
      { box: "eg", t: "A textbook chain", p: "Sales fell over two quarters. Why? Fewer customers are buying. Why? Repeat customers dropped. Why? Satisfaction fell. Why? Quality problems increased. Why? A new supplier was chosen mainly on cost, so component quality varied. Root cause: **supplier selection criteria put cost ahead of quality.** That is something a manager can change." },
      { box: "eg", t: "When a chain jumps: the strength plateau", p: "“My strength has plateaued for three months, so I’ll buy a bigger bag.” There is no causal chain connecting the two. The whys would go through training, recovery, diet and sleep long before they reach equipment. Use this to spot a weak answer: if you cannot trace each link, the fix is a guess." },
      { h: "Mark how honest each link is" },
      { p: "This is the move that earns top marks. Label every why as **stated in the case**, **interpretation** or **guess**. A simple test: can you point to a line in the case that supports this why? If not, you are guessing, so say so." },
      { table: { head: ["Why", "Patanjali kept publishing ads it had promised the court to stop", "Status"], rows: [
        ["1", "The company says the promise never reached its ad team; the affidavit said media staff “were not cognizant.” The court did not accept this.", "Case fact"],
        ["2", "The founders never treated the promise as binding, so nobody pushed it down the line. A day later Ramdev told the press he had made no misleading statements.", "Case fact"],
        ["3", "They believed the cure claims were true and the law was wrong; Balkrishna’s affidavit called the 1954 Act “archaic.”", "Case fact"],
        ["4", "The cure claims are the brand: ads attacked allopathy and the lawyer said “we claim that we have an alternative system of medicine.”", "Interpretation"],
        ["5", "No one inside or outside could make the founders back down: one founder reportedly owns about 94%, the firm is unlisted, and the court called the licensing official “a post office.”", "Guess"]
      ] } },
      { p: "**Proposed root cause:** the founders’ beliefs set the brand’s claims, and nothing inside the company could override them. Notice the turning point at Why 3: up to there it is a **legal compliance** story (did they keep their promise to the court, fixed by stopping the ads and apologising); from there it becomes a **brand trust** story (can people believe what Patanjali says, fixed only when what it says matches what it believes and does)." },
      { box: "eg", t: "GitLab: two chains for one outage", p: "Why did the database go down? An engineer cleared the live database while rebuilding the standby, because replication had stopped under heavy load, because spam surged at the same moment a process was deleting a falsely reported employee’s account. Why did recovery take 18 hours? They restored from a slow staging copy, because disk snapshots were off and backups were failing silently, because the backup tool was older than the database and the failure emails were rejected by the mail server, and because nobody owned testing backup recovery. Fixes: backup monitoring, automated restore tests and a named owner for data durability. Lesson: one problem can need two chains." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "Write the **problem** as a specific, recurring failure with a date or number.",
        "Run the chain Why 1 to Why 5 (or until actionable), one line each, each with a case fact in brackets.",
        "Mark each link **Fact / Interpretation / Guess**.",
        "State the **root cause** in one sentence, then the **fix**, the **owner**, and how you will **monitor** it.",
        "If asked, name the turning point where the problem changes nature, and who inside the firm is best placed to catch it."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Jumping from symptom to a favourite cause with no links in between.",
        "Stopping at a person (“the media head forgot”) rather than the process that let it happen.",
        "Not separating evidence from guesswork.",
        "Proposing a fix with no owner and no way to check it worked."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 9 */
  {
    id: "toc", n: 9, s: "Session 10", fw: ["toc"], title: "Theory of Change",
    hook: "Spell out how your actions are supposed to lead to the result you want, one “if, then, because” link at a time, so you can see and test the weakest link.",
    cases: ["duolingo", "paytm"],
    blocks: [
      { p: "Every plan carries a story about how it will work: we spend this money, we do these things, people react this way, and the business gets better. A Theory of Change writes that story down step by step, so the assumptions hiding inside it become visible and testable. It explains **how and why** an intervention is expected to lead to a long-term impact." },
      { h: "The building blocks" },
      { table: { head: ["Component", "Meaning", "Example"], rows: [
        ["Problem", "The issue you are addressing, and for whom", "Low employability of graduates"],
        ["Inputs", "Resources you put in", "Faculty, funding, training materials"],
        ["Activities", "What you do", "Run AI and data analytics workshops"],
        ["Outputs", "What you directly deliver", "500 students trained"],
        ["Outcomes", "What people then do differently (short to medium term)", "Better technical skills and confidence"],
        ["Impact", "The long-term change", "Higher graduate employment"],
        ["Assumptions", "What must hold for the chain to work", "Industry demand for AI skills stays strong"]
      ] } },
      { h: "Outputs are not outcomes" },
      { p: "This is the most tested distinction. An **output** is what your team makes or delivers. An **outcome** is what other people then do differently. “We posted 40 videos” is an output; “more viewers start using the app” is an outcome. Quick test: **if your team controls it and can count it the day the work ends, it is an output. If it depends on what other people choose to do, it is an outcome.**" },
      { h: "Write every link as if, then, because" },
      { p: "Read the chain from the top: problem, impact, then outcomes, outputs, activities and inputs, with a link sentence between each level. A vague link is “if we advertise more, sales will rise.” A testable link is “**If** we show the ad to lapsed customers, **then** more of them reorder within 30 days, **because** it reaches them when they run low.” The *if* is a specific action for a specific audience, the *then* is an observable change with a time frame, and the *because* is the assumption you need to test." },
      { box: "eg", t: "Duolingo’s 2026 owl reset", ul: [
        "**Problem:** by early 2026 the “80% unhinged” posts struggled to break through and daily-user growth slowed to 21%.",
        "**Inputs:** budget moved off TikTok ads, the owl and its costume, new Reddit and WhatsApp teams.",
        "**Activities:** rebalance posts toward wholesome content, fund a creator army, take the costumed owl to live events.",
        "**Outputs:** more wholesome content across creator videos, live events, Reddit and WhatsApp.",
        "**Outcomes:** daily users up 29% to 64.9 million, and learners recommending the app to friends.",
        "**Impact:** Duolingo becomes the default app for anyone learning a second language.",
        "**Weakest and most important link:** outputs → outcomes. The CMO’s line, “Oh, I haven’t done my Duolingo today,” shows it runs on a **reminder**, not on fame."
      ] },
      { h: "Which link is doing the work, and how to tell" },
      { p: "Entertainment brings **new** users slowly, over weeks, and shows up as downloads. A reminder brings **existing and lapsed** users back the same day, and shows up as returning users and kept streaks. To tell them apart: split any jump in daily users into new sign-ups versus returning users; use the 2025 posting pause as a natural experiment (growth slowed from 49% to 40% to 36%); or run a test, funding more creator posts in some countries and fewer in others." },
      { h: "Measure every step, not just views" },
      { table: { head: ["Step", "What to measure", "Duolingo’s number"], rows: [
        ["Impact", "Paying subscribers, revenue per daily user, share of new learners who pick Duolingo", "13.1M subscribers (+14%); revenue growth slowed to 14% (Q3 2026)"],
        ["Outcome: daily users", "Daily users, daily/monthly ratio, new users referred by a friend", "64.9M daily users, +29%"],
        ["Outcome: reminders work", "Lapsed users who return; lessons done within a day of seeing a post", "As many returned after a month away as joined new (early 2023)"],
        ["Output: reach", "Views and shares on creator videos, events, Reddit, WhatsApp", "1.7M WhatsApp followers in Brazil; 16.8M on TikTok. Needed, not proof"]
      ] } },
      { box: "exam", t: "How to write it in the paper", ul: [
        "Draw the ladder top to bottom: Problem, Impact, Outcomes, Outputs, Activities, Inputs, with case facts on each rung.",
        "Write the **four links** as if, then, because sentences.",
        "List two or three **assumptions** and circle the **weakest link**.",
        "Add a measurement table: one metric per step, and say which one proves the chain is working (outcomes, not outputs)."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Calling an output an outcome (“views” are not behaviour change).",
        "Links with no *because*, so there is nothing to test.",
        "Measuring only reach and calling it success.",
        "Forgetting the assumptions box."
      ] }
    ]
  },
  /* ------------------------------------------------------------------ 10 */
  {
    id: "premortem", n: 10, s: "Session 11", fw: ["premortem"], title: "Pre-mortem",
    hook: "Imagine the plan has already failed, list every reason why, rank them, and fix the big ones before you launch.",
    cases: ["boeing", "newcoke"],
    blocks: [
      { p: "A post-mortem explains why something died after the fact. A pre-mortem does the same thinking **before launch**. You tell the team: it is a year from now, and this project has failed completely. Why? Because failure is treated as a fact, people feel safe saying the doubts they would otherwise keep quiet. And research cited by Gary Klein (Mitchell, Russo and Pennington, 1989) found that people who imagine a failure has already happened identify its reasons about **30% more accurately** than people who only ask what might go wrong." },
      { box: "eg", t: "The kind of question it asks", p: "Reliance Power, February 2008: India’s largest IPO sold out in a minute and was subscribed 73 times, then closed 17% below its issue price on listing day. Pre-mortem question: “It is listing day and we are below the issue price. Why?” Zomato, March 2024: a “Pure Veg Fleet” in green uniforms was rolled back within a day. Pre-mortem question: “It is day two and our launch is a national controversy. Why?”" },
      { h: "Five steps" },
      { ol: [
        "**Define the initiative** clearly.",
        "**Assume failure**: everyone imagines it has failed completely, and describes what that failure looks like.",
        "**Generate failure reasons**: as many as possible, without debating them yet.",
        "**Categorise and prioritise**: group similar risks and rate each for likelihood, impact and ease of mitigation.",
        "**Develop preventive actions**: for each high-priority risk, agree a mitigation, a contingency plan, an owner and what you will monitor."
      ] },
      { box: "eg", t: "New Coke, 1985", p: "The initiative: Coca-Cola, losing ground to Pepsi, replaces its 99-year-old formula after taste tests with nearly 200,000 people favoured a sweeter recipe. Assume failure: it is summer 1985 and the company has had to bring back the old formula. Reasons: **stakeholder resistance** (loyal drinkers felt something they owned had been taken), **poor data quality** (taste tests missed brand attachment), **weak implementation** (pulling the original on day one left no way back), **competitor response** (Pepsi framed the switch as proof it had won). Top three ranked risks with actions: customer backlash (high/high, launch alongside the original or in a few cities first, monitor hotline calls), no way back (keep the original recipe and lines ready, restore within weeks if complaints spike), Pepsi exploiting it (prepare a clear public reason, monitor Pepsi’s ads). What actually happened: hotline calls rose from about 400 to 1,500 a day, and Coca-Cola Classic returned 79 days after launch." },
      { h: "The template" },
      { table: { head: ["Potential risk", "Likelihood", "Impact", "Ease of mitigation", "Priority", "Mitigation action", "Owner"], rows: [
        ["Another fatal crash", "M", "H", "M", "1", "Pre-agreed crisis plan; speak within 24 hours", "CEO"],
        ["Airbus markets a new jet as the “safer” choice", "H", "H", "L", "2", "Launch the next jet with a third-party safety review", "CEO + board"],
        ["Factory quality lapse like the 2024 door plug", "M", "H", "M", "3", "Publish independent quality audits quarterly", "COO"],
        ["AI171 final report revives quality doubts", "M", "H", "H", "4", "Brief airlines and media before the report lands", "PR head"],
        ["COMAC C919 wins orders on the trust gap", "M", "M", "L", "5", "Win Asian airlines with safety data and training", "Sales head"],
        ["Viral posts tie every incident to Boeing", "H", "M", "H", "6", "Fact desk that rebuts false claims within hours", "PR head"]
      ] } },
      { p: "That is the illustrative Boeing answer for “restore public trust by 2031,” where failure looks like travellers avoiding Boeing jets and airlines moving orders to rivals. Notice how priority is set: a risk that is both likely and high impact, but hard to mitigate, still ranks high, because you need a plan for it most." },
      { box: "exam", t: "How to write it in the paper", ul: [
        "One line: the **initiative** and the time horizon.",
        "One line: **what failure looks like** (“It is 2031 and…”).",
        "Six to eight reasons, grouped into three or four **categories** (stakeholders, data, execution, competitors, environment).",
        "The **table**: risk, likelihood, impact, ease of mitigation, priority, mitigation, owner. Add contingency and a monitoring signal for the top three.",
        "Close with the **one risk you would act on first** and why."
      ] },
      { box: "trap", t: "Where people lose marks", ul: [
        "Writing “risks” that are just vague worries (“market conditions”).",
        "No owner, or “the company” as owner.",
        "Only mitigation, with no contingency if the risk happens anyway.",
        "Confusing a pre-mortem (before, imagined failure) with a post-mortem (after, real failure)."
      ] }
    ]
  }
];
