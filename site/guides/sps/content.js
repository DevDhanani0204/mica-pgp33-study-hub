/* SPS & HDT content: built from the course outline and the general session decks only
   (pre-reads and case packs are not used yet). Worked examples are the ones shown in class decks. */
window.SPS = {
  course: {
    title: "Structured Problem Solving & Hypothesis Driven Thinking",
    faculty: "Ronak Batra (lead) · Sam Evans · Prof. Adwait",
    credits: "Core · 2 credits · 16 sessions",
    grading: [["Announced quiz", 10, "Understand a business problem with structured thinking and apply the right framework."], ["Group pitch", 40, "Argue from several stakeholder views and recommend a feasible decision, as a team."], ["End-term", 50, "Apply frameworks to a case, find likely root causes, weigh risks and alternatives, and justify an answer-first recommendation."]],
    line: "One discipline for decisions under uncertainty: decide which explanation to believe, which problem to solve, and how to get people to act."
  },
  modules: [
    { id: "m1", n: "Module 1", t: "Hypothesis-Driven Thinking", s: "Sessions 1–4", q: "Which explanation should I believe?", learn: ["Form a falsifiable, evidence-informed hypothesis with abductive reasoning and break it into a hypothesis tree.", "Spot the biases that distort testing, and design triangulated checks against them.", "Map critical and uncertain assumptions, and use expected value to commit to the best-supported choice."] },
    { id: "m2", n: "Module 2", t: "Problem Definition & Structuring", s: "Sessions 5–9", q: "Which problem am I really solving?", learn: ["Turn an ambiguous situation into a precise, decision-anchoring problem statement.", "Prioritise with Pareto logic so effort goes to the few drivers that matter.", "Structure a complex problem into MECE issue trees.", "Trace a problem to a validated root cause with a 5 Whys chain, testing each step against evidence."] },
    { id: "m3", n: "Module 3", t: "Execution & Persuasion", s: "Sessions 10–14", q: "Will it work, and will they act on it?", learn: ["Map a plan's causal chain with a Theory of Change and find its weakest link.", "Run a pre-mortem and rank the likely failure modes.", "Read a fast-moving situation with OODA and find where the response is slowest.", "Structure a recommendation answer-first with the Pyramid Principle and SCQA.", "Use AI to pressure-test a pitch and tailor it to each stakeholder."] },
    { id: "m4", n: "Module 4", t: "The Group Pitch", s: "Sessions 15–16", q: "Can I run the whole pipeline on a case I have never seen?", learn: ["Integrate the full HDT and SPS pipeline, from hypothesis to execution plan, on an unseen case.", "Present an AI-stress-tested, Pyramid and SCQA structured recommendation."] }
  ],
  frameworks: [
    {
      id: "abduction", s: 1, m: "m1", n: "Abductive reasoning", short: "The Abduction Loop",
      q: "Something surprising happened. What is the best available explanation?",
      one: "Abduction picks the best explanation available, not the only possible one. You commit to it, name the runner-up, and say what would change your mind.",
      steps: [["Notice", "State the surprise in one sentence: specific, observed and compared. “Sales are down” is a feeling; “Pure Premium unit sales fell 20% in under two months after the new carton, while rivals gained” can be checked."], ["Explain", "Write three rival explanations, not three versions of one."], ["Predict", "For each explanation ask: if this were right, what else would have to be true?"], ["Test", "Check the predictions, cheapest first. Write the kill criterion before you look."], ["Rank", "Score the survivors on four questions, pick one, and name the runner-up."]],
      good: ["Explains the most facts: count how many of today's facts it covers.", "Needs the fewest assumptions: every extra “and also” lowers the odds.", "Fits what we already know: background knowledge counts as evidence.", "Can be tested cheaply: if it cannot be checked, it cannot win."],
      weak: ["A headline instead of a surprise (“AI labs want to slow down”).", "Three explanations that are really one idea reworded.", "Looking at the evidence before deciding what would kill the idea.", "Declaring a winner without a runner-up or a confidence level."],
      ex: { t: "Tropicana’s carton, then the AI slowdown debate", b: ["Tropicana: A Recognition, B Economy, C Season. If B, every juice brand falls. If C, rivals dip too. Cheapest test: rivals’ sales for the same weeks. Rivals gained double digits, so B and C die and A survives.", "AI slowdown (2026): A Genuine safety, B Strategic hedge, C Coordination trap. The public record (a costly paused training run, a lawsuit citing competitive pressure, a request for antitrust cover) ranks C best available, A runner-up, B still live."] },
      exam: "Open with the surprise in one sharp sentence, list three rivals, give one kill test each, then rank and name the runner-up. That shows judgement, not just a guess.",
      trap: "Abduction is not proof. Say how sure you are and what evidence would change your mind."
    },
    {
      id: "hyptree", s: 2, m: "m1", n: "Hypothesis tree", short: "Hypothesis tree",
      q: "How do I turn my best guess into claims I can prove or disprove?",
      one: "A governing hypothesis branches into testable supporting hypotheses, and each branch is tied to the analysis that would prove or disprove it.",
      steps: [["Sharpen the key question", "Broad: “Why is Netflix struggling?” Precise: “Why did Netflix lose 200,000 subscribers in Q1 2022, its first loss in a decade, when it forecast adding 2.5 million?”"], ["State the governing hypothesis", "Your main answer, written as a claim that can be proved or disproved."], ["Branch into supporting hypotheses", "Usually three. Useful splits: why, why now, why this."], ["Attach an analysis to each", "Name the data or analysis that would confirm or reject that branch."], ["Test and give a verdict", "Confirmed, partially confirmed or rejected, with the evidence."]],
      good: ["MECE: supporting hypotheses do not overlap and leave no gaps.", "Necessary and sufficient: if every branch holds, the governing hypothesis holds.", "Falsifiable: every branch has an analysis that could disprove it."],
      weak: ["A key question too broad to answer.", "Branches that are topics, not claims.", "Analyses that could only ever confirm."],
      ex: { t: "Netflix Q1 2022, then the Tata Sons standoff", b: ["Netflix: “Password sharing likely caps subscriber growth.” SH1 non-paying households explain the shortfall (100m+ households on someone else’s password): confirmed. SH2 one-off factors don’t explain it alone (still only +500k without Russia): confirmed. SH3 charging for sharing makes sharers pay: rejected at the time, yet Netflix later added 5.9m and 8.8m subscribers.", "Tata Sons: “The Trusts likely oppose a listing to protect their control.” SH1 Veto (why), SH2 the RBI ruling turned listing into a requirement (why now), SH3 the chairman would carry out the listing (why this vote)."] },
      exam: "Draw it as a table: key question → governing hypothesis → three supporting hypotheses → the analysis for each → verdict.",
      trap: "Rival hypotheses are not branches. Alternatives sit beside the governing hypothesis; branches sit under it."
    },
    {
      id: "biases", s: 3, m: "m1", n: "Cognitive biases", short: "Five biases",
      q: "Why might I believe the wrong explanation?",
      one: "Five biases distort business judgement. Name the one at work, then design a check that would catch it.",
      steps: [["Confirmation", "Seeking, reading and remembering what confirms what you already believe. A fan of a stock reads the upbeat reports and skims the warnings."], ["Overconfidence", "Overrating your own accuracy. A team is sure it will finish on time though most past projects ran late."], ["False patterning", "Seeing causal patterns in random events. A run of bad cards “proves” the game is rigged."], ["Prestige", "Choosing what signals status, or copying high-status people. Buying a stock because a famous investor did."], ["Hindsight", "Once the outcome is known, seeing it as predictable. “I knew it”, though few acted beforehand."]],
      good: ["Ties each bias to a specific decision or statement, with what it overlooked.", "Pairs every bias with a check that could catch it early."],
      weak: ["Labelling everything confirmation bias.", "Judging past decisions with today’s knowledge: that is hindsight bias itself."],
      ex: { t: "Peloton, 2020–22", b: ["Confirmation: a $400m Ohio factory “for years and years to come” (May 2021) while gyms reopened and workouts fell from 24.7 to 19.9 a month.", "Overconfidence: called the safety regulator’s warning “inaccurate and misleading”; said it needed no capital, then sold $1bn+ of shares.", "False patterning: read the lockdown surge as a trend, guiding $5.4bn for FY2022, while revenue growth fell to 6% and inventory hit $1.54bn.", "Avoid hindsight: in January 2021 investors valued Peloton at a record $49.3bn."] },
      exam: "Use a three-column table: bias → the decision that shows it → what it overlooked.",
      trap: "Hindsight is a trap for you, the analyst, as much as for the company."
    },
    {
      id: "triangulation", s: 3, m: "m1", n: "Triangulation", short: "Triangulation",
      q: "How do I know a finding is real before I act on it?",
      one: "Confirm a finding from independent sources before acting. Agreement raises confidence; it never proves.",
      steps: [["Data triangulation", "Same question, different data: sales, search trends, reviews."], ["Method triangulation", "Different methods: surveys, interviews, observed behaviour."], ["Investigator triangulation", "Different people analyse the same evidence independently."], ["Theory triangulation", "Look through different lenses to find complementary insights and reconcile contradictions."], ["Read the signals", "All three agree: act. Two agree: investigate the outlier first. They conflict: trust no single number yet."]],
      good: ["Same claim: every source addresses the same hypothesis.", "Different weaknesses: each check adds a distinct perspective.", "Appropriate evidence: each method can answer the question asked.", "Disagreement examined, conclusion proportionate."],
      weak: ["Three sources that share the same blind spot.", "Ignoring the source that disagrees."],
      ex: { t: "A loyalty app, then Peloton’s fading moment", b: ["Did the loyalty app lift repeat visits? Observe sales data (repeat visits before vs after joining), ask in a survey (why members return), test with a store trial (stores with vs without the app).", "Peloton: customer sentiment (talk shifts from waitlists to resale), competitor activity (Apple Fitness+ at $9.99, gyms recover), financial performance (growth slows while unsold stock builds)."] },
      exam: "Name three independent signals, where to find each, and what warning sign to look for.",
      trap: "Triangulation is a cross-check, so look for evidence that could challenge the finding, not just more of the same."
    },
    {
      id: "assumptions", s: 4, m: "m1", n: "Assumption mapping", short: "Assumption map",
      q: "What must be true for this decision to work, and what should I test first?",
      one: "List the assumptions under a decision, place each by impact and uncertainty, and test the high-impact, high-uncertainty ones first.",
      steps: [["Frame", "State the idea, problem or decision. Example: Amul should sign Virat Kohli to promote its high-protein lassi."], ["Extract assumptions", "Write what the decision takes for granted, one claim per entry."], ["Map them", "Two separate axes: how important is it, and how uncertain are we that it is true?"], ["Pick the critical ones", "High impact plus high uncertainty: test first."], ["Turn each into a hypothesis and test", "A specific prediction, a measure, a threshold and a timeframe, set before testing."]],
      good: ["States a claim and supports the decision.", "Clear enough to challenge; contains one claim; can be examined.", "Impact has a reason; uncertainty reflects evidence; placements move when evidence arrives."],
      weak: ["Vague labels or restating the recommendation.", "Bundling several beliefs into one entry.", "Treating familiarity, instinct or agreement in the room as evidence."],
      ex: { t: "Twitter to X, July 2023", b: ["Assumptions: people will adopt the X name; users stay whatever the app is called; advertisers follow reach, not the name or owner; X can become an everything app soon enough.", "Critical (high impact, high uncertainty): advertisers stay, revenue beyond ads, the everything-app vision. ~90% of 2021 revenue came from ads.", "Hypothesis example: at least 10% of US monthly users try payments within six months. Test with a six-month pilot and compare with 10%."] },
      exam: "Draw the 2×2. Put three critical assumptions top-right and write one testable hypothesis for each.",
      trap: "The map tells you what needs investigating, not what is true."
    },
    {
      id: "decision", s: 4, m: "m1", n: "Decision trees & expected value", short: "Decision tree",
      q: "Which option should I choose when the outcome is uncertain?",
      one: "A decision tree lays out choices, the uncertainties after each, and where every path ends, so you can compare options before acting.",
      steps: [["Root node", "The main decision. What is being chosen between?"], ["Branches", "One per option, including “test first” and “do nothing”."], ["Chance nodes (circles)", "The uncertainties after each choice. Decisions are squares; events are circles."], ["Leaf nodes", "Carry each path to an outcome: sales, costs, brand. Include unfavourable ones."], ["Compare", "Weigh paths by likelihood and payoff (expected value = probability × payoff, summed per option), then ask which assumption could flip your choice."]],
      good: ["Separates choices from chance events.", "Includes unfavourable outcomes.", "Marks unknowns instead of inventing facts."],
      weak: ["Only the happy path drawn.", "Made-up precision on probabilities with no basis."],
      ex: { t: "Twitter to X, then Byju’s and Messi", b: ["Twitter: Rebrand now / Keep Twitter / Test first, then decide. Testing first keeps the brand and tests the critical assumptions cheaply. Three years on, 69% of US users and 89% of businesses still said Twitter: a rebrand is hard to undo and hard to complete.", "Byju’s (Nov 2022): Sign Messi now / Defer / Don’t sign, with chance nodes on financial health, employee perception and brand perception. Byju’s took “sign now”: FY22 loss ₹8,245 cr, insolvency by July 2024."] },
      exam: "Draw squares and circles, label every leaf, and state the one assumption that would change your pick.",
      trap: "Reversibility matters. An option that keeps the door open can beat one with a higher payoff."
    },
    {
      id: "canvas", s: 5, m: "m2", n: "Problem Statement Canvas", short: "Problem canvas",
      q: "What exactly is the problem, and for whom?",
      one: "A one-page tool that defines a problem through seven connected boxes, then reads them as one paragraph.",
      steps: [["Stakeholder", "Who is affected, by characteristics that matter to the problem. Not “everyone”."], ["Context", "When, where and under what conditions the problem arises."], ["Root problem", "The underlying difficulty, from their side. Not a cause, not a disguised solution."], ["Emotional impact", "Feelings grounded in what people report, not the analyst’s reaction."], ["Quantifiable impact", "A measure, unit, population and period, or what still needs measuring."], ["Alternatives", "What people already do to cope, including tolerating it."], ["Disadvantages of alternatives", "What each existing response still leaves unresolved."]],
      good: ["Separates evidence from assumptions and unknowns.", "Keeps the same people across every box.", "Reads as one statement: “When (context), (stakeholder) has (root problem). Because of this, they feel (emotion) and experience (impact). Currently they use (alternatives), but (disadvantages).”"],
      weak: ["An assumed cause or a preferred solution disguised as the need.", "Unsupported numbers or “a lot”.", "“They do not work” as the only disadvantage."],
      ex: { t: "IndiGo, December 2025, then Byju’s employees", b: ["IndiGo: passengers whose flights were cancelled or badly delayed could no longer rely on a confirmed booking to get them there. 2,507 cancellations and 1,852 delays on 3–5 December. Alternatives (later flight, other airline, rail, refund) still left delay, cost or a missed commitment. “Not enough pilots” misses the passenger’s problem: the reliability promise.", "Byju’s (Nov 2022): employees are paying for growth bets they did not make, while brand spend continues: 2,500 jobs (~5%) cut, FY21 ad spend ₹2,251 cr against a ₹4,588 cr loss."] },
      exam: "Fill the seven boxes, then write the one-paragraph statement and the leadership decision it raises.",
      trap: "The easy framing (“not enough pilots”) is usually an operations cause, not the stakeholder’s problem."
    },
    {
      id: "pareto", s: 6, m: "m2", n: "Pareto analysis (80:20)", short: "Pareto 80:20",
      q: "Where is most of the problem concentrated?",
      one: "A few causes usually drive most of an outcome. Pareto finds those few, so effort goes where it matters. The split is directional: 60:40 or 90:10, the asymmetry is what holds.",
      steps: [["Choose one outcome and one measure", "More important for what? Revenue, operating income and public perception give different answers."], ["Group and count", "Sort items into categories; each item belongs to one group."], ["Rank", "Order the categories from largest count."], ["Accumulate", "Convert to percentages and add them in order."], ["Find the line", "Where does about 80% sit? Investigate those few first."]],
      good: ["Defines the outcome before counting.", "Treats counts as a pointer for where to look, not an explanation."],
      weak: ["Expecting exactly 80:20.", "Reading a count of issues as a measure of damage."],
      ex: { t: "A café’s complaints, then Amazon", b: ["Café: 20 complaints in four groups. Slow service 12 + wrong orders 4 = 16 of 20 = 80%. Investigate those two first.", "Amazon Q2 2026: e-commerce is 79% of revenue; AWS earns $16.6bn of $27.5bn operating income (60%) from 21% of revenue. Four of five reputational controversies in the case concern e-commerce. The count says where to look, not how much harm each did, so the next step is a test: does learning about retail controversies lower cloud buyers’ willingness to consider AWS?"] },
      exam: "Show the table (category, count, %, cumulative %), draw the ~80% line, then say what you would investigate next.",
      trap: "Pareto tells you where to investigate. It does not explain why."
    },
    {
      id: "mece", s: 7, m: "m2", n: "MECE principle", short: "MECE",
      q: "Have I split the problem so nothing overlaps and nothing is missing?",
      one: "Mutually exclusive: each item fits only one category at a level. Collectively exhaustive: every item has a place.",
      steps: [["Choose the set", "What are you grouping? 100 orders, 100 gym sign-ups, every red flag in a case."], ["Pick one dividing rule", "Buyer history (new vs repeat) or channel. One rule per level."], ["Check for overlap", "If an item fits twice, sharpen the boundary between the two headings."], ["Check for gaps", "If an item has no home, change or add a heading."], ["Try a second structure", "A different valid split shows what the first one hides."]],
      good: ["Totals add up: first and repeat purchases sum to 100.", "Each heading has a clear rule for what goes in."],
      weak: ["Labels like “new buyers / online / promo” that mix rules, so one order fits three groups.", "A leftover “other” that swallows half the items."],
      ex: { t: "Amul’s Kohli campaign, then WeWork", b: ["Amul: grouping 100 orders by buyer history (first vs repeat) shows the share of new buyers; grouping by channel answers a different question. Both are MECE.", "WeWork: drivers sorted into business model, leadership and culture, and corporate governance. The founder renting his own buildings to WeWork goes under governance (a financial interest), not culture."] },
      exam: "State the rule for each heading, place every case fact exactly once, and say what a second structure would reveal.",
      trap: "MECE is about the rule, not the labels. Write the boundary down."
    },
    {
      id: "issuetree", s: 8, m: "m2", n: "Issue trees", short: "Issue tree",
      q: "How do I break a broad question into questions a team can investigate?",
      one: "Start with the question you need to answer, split it into parts with one rule, and keep narrowing each branch until you can name the evidence to look for.",
      steps: [["Put the question at the top", "“Why did Byju’s brand collapse despite record marketing spend?”"], ["Choose one split", "Check the branches for overlap and gaps (MECE)."], ["Pick a branch and ask a narrower question", "Sales practices → why did families struggle to get refunds?"], ["Go down until it is actionable", "Finish the sentence: “If we found ___, our team could ___.”"], ["Let depths differ", "Different branches can stop at different levels."]],
      good: ["Every endpoint names a record to check, an owner and a possible change.", "Branches are questions, not answers."],
      weak: ["Stopping at a level nobody could act on.", "Branches that overlap, so the same evidence is counted twice."],
      ex: { t: "Byju’s: ₹8,029 cr of ads, then collapse", b: ["First split: sales practices, product and teaching, endorsements, governance.", "Down the sales branch: at purchase (what terms did the adviser explain?), at cancellation (eligibility against the terms), after approval (how long did payment take?).", "Three splits reached an action for 2021: review disputed sales; if refund terms were inconsistent, send each family the price, trial period and cancellation steps before payment; track refund disputes per 100 enrolments."] },
      exam: "Draw at least three levels and end each branch with “if we found X, we could do Y”.",
      trap: "An issue tree asks questions; a hypothesis tree asserts answers. Don’t mix them in one diagram."
    },
    {
      id: "whys", s: 9, m: "m2", n: "5 Whys", short: "5 Whys",
      q: "What is the root cause, so the problem does not come back?",
      one: "Start with the problem and keep asking “why did this happen?”. Each answer becomes the next question. Stop at a cause you can act on, whether that takes three whys or seven.",
      steps: [["Describe", "What happened? A specific failure that keeps recurring."], ["Ask why", "What caused it? One link at a time."], ["Check", "What evidence supports this link? Can you point to a line in the case?"], ["Test", "What change would prevent a repeat? Predict how much it will help."], ["Monitor", "Compare the result with the prediction."]],
      good: ["Each why rests on evidence; mark where it turns into interpretation or a guess.", "Ends at something a named person can change."],
      weak: ["Jumping to a solution (a strength plateau → “buy a bigger bag”).", "Stopping at a symptom or at blame on one person."],
      ex: { t: "Falling sales, GitLab, then Patanjali", b: ["Sales fell → fewer buyers → fewer repeat customers → satisfaction fell → quality issues rose → a supplier picked mainly on cost. Root cause: selection criteria put cost over quality.", "GitLab’s 18-hour outage branched: why it went down, and why recovery was slow (backups had failed silently, alert emails were rejected, nobody owned restore tests).", "Patanjali: honest to Why 3 (each link rests on a document), interpretation at Why 4, a guess by Why 5. At Why 3 the story turns from legal compliance (did they keep the promise to the court?) to brand trust (can people believe what they say?)."] },
      exam: "Write the chain and colour-code each link: stated in the case, interpretation, or guess.",
      trap: "Five is not a rule. Real causes often branch, so let the chain split."
    },
    {
      id: "toc", s: 10, m: "m3", n: "Theory of Change", short: "Theory of Change",
      q: "How and why should this plan lead to the impact we want?",
      one: "A causal chain from inputs to impact, with every link written as if… then… because…, so the assumptions behind it are explicit and testable.",
      steps: [["Problem and impact", "What issue, for whom, and what long-term change you want."], ["Inputs → Activities", "Resources, then what you will do."], ["Outputs", "Tangible results your team controls and can count when the work ends."], ["Outcomes", "Changes in what other people choose to do."], ["Write every link as if / then / because", "The because is the assumption you need to test. Then find the weakest, least-evidenced link."]],
      good: ["A testable link: “If we show the ad to lapsed customers, then more of them reorder within 30 days, because it reaches them when they run low.”", "Measures every step, not just reach."],
      weak: ["A vague link: “If we advertise more, sales will rise.”", "Counting views as if they were outcomes."],
      ex: { t: "Paytm’s cashback, then Duolingo’s owl", b: ["Paytm: ~95% of transactions were cash. Inputs (capital, tech) → build the wallet → app → daily users → default way to pay. Demonetisation was an outside shock; rivals still overtook it on UPI by 2019.", "Duolingo 2026: budget moves from TikTok ads to creators → wholesome owl content everywhere → people see Duo and remember today’s lesson → daily users up 29% to 64.9m. The output-to-outcome link carries the chain, and it runs on a reminder, not fame."] },
      exam: "Draw the five boxes with if/then/because on each arrow, circle the weakest link, and say how you would measure it.",
      trap: "Quick test: if your team controls it and can count it when the work ends, it is an output. If it depends on others’ choices, it is an outcome."
    },
    {
      id: "premortem", s: 11, m: "m3", n: "Pre-mortem analysis", short: "Pre-mortem",
      q: "Assume it already failed. Why?",
      one: "Assume the project has already failed and work backwards to what caused it. Treating failure as fact makes it safe to voice doubts; people picture causes about 30% more accurately this way (Klein, HBR 2007).",
      steps: [["Define the initiative", "Describe the project, programme or strategy."], ["Assume failure", "“It is listing day and we are below the issue price. Why?”"], ["Generate failure reasons", "Everyone writes causes independently."], ["Categorise and prioritise", "Group similar risks; rate likelihood, impact and ease of mitigation."], ["Develop preventive actions", "For each high-priority risk: a mitigation, a contingency, a monitor and an owner."]],
      good: ["Specific failure picture (“travellers avoid Boeing jets; airlines shift orders to rivals”).", "Every top risk has a named owner."],
      weak: ["Generic risks (“market conditions”).", "Risks with no mitigation or owner."],
      ex: { t: "New Coke, then Boeing", b: ["New Coke (1985): loyal drinkers revolt (H/H), no way back once the original is pulled (M/H), Pepsi exploits it (H/M). Mitigations: launch alongside the original, keep the old lines ready. Reality: hotline calls rose from ~400 to 1,500 a day; Classic returned in 79 days.", "Boeing trust, 2026–31: another crash (pre-agreed crisis plan, speak within 24h), Airbus selling “safer”, a factory lapse like the 2024 door plug (quarterly independent audits), viral posts (a fact desk to rebut in hours)."] },
      exam: "Use the template: initiative, failure picture, then a table of risk, likelihood, impact, mitigation, priority and owner.",
      trap: "A pre-mortem is not a list of everything that could go wrong. Prioritise, then act on the top few."
    },
    {
      id: "ooda", s: 12, m: "m3", n: "OODA loop", short: "OODA loop",
      q: "How do I decide and act faster than the situation changes?",
      one: "Observe, Orient, Decide, Act, then loop again. Colonel John Boyd’s point: the side that cycles faster, and orients better, wins.",
      steps: [["Observe", "What’s happening? Gather facts, data, signals and feedback."], ["Orient", "What does it mean? Interpret with experience, models and analysis. Challenge the first reading."], ["Decide", "What should we do? Choose among options; prefer a cheap test with a decision rule."], ["Act", "Do it, then observe the results. The new observation starts the next loop."]],
      good: ["Orient changes the reading, not just the response.", "A decision rule set in advance (“go ahead if 15% or more buy; below 8%, back to Orient”)."],
      weak: ["Jumping from Observe straight to Act (cut the price because the survey said “too expensive”).", "A loop that never closes because results are not observed."],
      ex: { t: "A lunch subscription, then Indian exporters", b: ["Observe: 2,000 trial users, 4.6/5 taste, but only 5% bought the ₹3,000 monthly plan against a 20% target. Orient: they are in the office three days a week, so “too expensive” meant paying for lunches they would not eat: a commitment problem, not a price problem. Decide: test a 10-lunch pack. Act: 14% bought vs 5%; 68% bought again. New observation: teams want one company bill. Loop again.", "Exporters (US tariffs, 2025–26): observe the market shift, orient the brand story and certifications to EU or Gulf buyers, decide what to change first, and act faster than rivals, accepting some mistakes."] },
      exam: "Walk the four steps for the case, then point to where the loop is slowest.",
      trap: "Orient is where most loops fail. A fast loop with the wrong reading is just fast."
    },
    {
      id: "scqa", s: 13, m: "m3", n: "SCQA", short: "SCQA",
      q: "How do I open a recommendation so the audience is already nodding?",
      one: "Situation, Complication, Question, Answer: turn a problem into a story the audience already agrees with, then answer it.",
      steps: [["Situation", "The context the audience already accepts. Nothing to dispute."], ["Complication", "What changed, and why the Situation cannot stand."], ["Question", "The question the Complication raises in the audience’s mind."], ["Answer", "Your recommendation. Everything after it is support."]],
      good: ["The Answer is one sentence the reader can act on, under 30 words.", "The Question follows naturally from the Complication."],
      weak: ["A Situation that is already contested.", "An Answer that is a topic, not a recommendation."],
      ex: { t: "MICA protein machine, then Tata Steel and Corus", b: ["S: students want affordable, high-quality protein. C: affordable options are scarce, so students buy off campus or go without. Q: how can students get affordable protein on campus? A: invest ₹2 lakh in a protein vending machine at the mess.", "Tata–Corus (2007): S Tata aims to be global; NatSteel took it from 56th to 28th. C CSN turned an agreed £4.55 offer into a bidding war: £6.08 a share, 34% more, for a company almost 4× Tata’s size, largely debt-funded. You write Q and A."] },
      exam: "Write SCQA in four lines before anything else. If the board heard only the Answer, would they know what to vote on, and why?",
      trap: "Check the class example: an SCQA can look tidy and still have a Situation or Answer the audience would argue with."
    },
    {
      id: "pyramid", s: 13, m: "m3", n: "Pyramid Principle", short: "Pyramid",
      q: "How do I structure the support so the answer comes first?",
      one: "State the answer first and group the support beneath it: one Answer, up to three non-overlapping arguments, each with its own evidence. Think bottom-up, write top-down (Minto).",
      steps: [["The Answer", "One sentence the reader can act on."], ["Arguments", "Three at most, MECE, each saying why the Answer is true."], ["Evidence", "Facts and data under each argument."], ["Tailor to the audience", "The same Answer may need different arguments for a board, shareholders or rating agencies."]],
      good: ["“Choose Pune for store 2 ahead of Ahmedabad” → more demand (2× online orders), lower cost (20% lower rent), opens sooner (3 vs 7 months).", "Headlines read in order tell the whole argument."],
      weak: ["Building the argument in the order you found it.", "Arguments that overlap, or evidence that supports none of them."],
      ex: { t: "Tata Steel × Corus by audience", b: ["Tata Sons board: why authorise the higher bid? Scale and rank (5th in the world), strategic fit.", "Shareholders: how does it create value at £6.08? Fit (Europe’s markets plus low-cost intermediates from India) set against the 34% premium.", "Credit-rating agencies: how will Tata service $6.14bn of non-recourse debt and protect its rating?"] },
      exam: "Draw the pyramid: Answer on top, three arguments, evidence under each. Say which audience it is built for.",
      trap: "Max three supporting points, no overlap, and every point rests on a fact from the case."
    },
    {
      id: "aipitch", s: 14, m: "m3", n: "AI-augmented pitch sharpening", short: "AI red-team",
      q: "How do I use AI to stress-test my pitch without handing it my judgement?",
      one: "Act like a decision-maker, not a tool-user. Give AI your reasoning and the facts, ask it to attack the weakest claim, then check its critique against the evidence.",
      steps: [["Choose a course of action", "E.g. Tata’s UK operations in 2016: restructure, sell or turn around."], ["Give AI the pitch", "Your slides, the case facts and the audience you need to convince."], ["Ask for the weakest claim", "Then check that critique against the evidence. Overrule it when it is wrong."], ["Rehearse objections", "Ask for three objections, one at a time, and answer each before the next."], ["Tailor by audience", "Tata Sons board (the decision and why) vs UK unions and government (what it means for workers and what you need from them)."]],
      good: ["You can say what AI caught that you missed, and what you overruled.", "What justifies your choice over the strongest alternative is explicit."],
      weak: ["Pasting AI output as the answer.", "Accepting every critique without checking the facts."],
      ex: { t: "Tata Steel Europe, 2016", b: ["Loss-making UK operations, Brexit chaos and leadership turmoil after Cyrus Mistry’s ouster. Red-team the turnaround pitch: a weak Complication, a buried Answer, or a mismatch between what the UK government and the Tata Sons board need to hear."] },
      exam: "Show the critique you accepted, the one you rejected and why, and the two audience versions.",
      trap: "Declare AI use where the course policy requires it."
    }
  ],
  pipeline: [
    { k: "Hypothesis", f: ["abduction", "hyptree", "biases", "triangulation", "assumptions", "decision"], t: "Notice the surprise, form the best explanation, and test it." },
    { k: "Frame the problem", f: ["canvas"], t: "Whose problem, in what context, at what cost." },
    { k: "Structure", f: ["pareto", "mece", "issuetree", "whys"], t: "Break it down, find the vital few, reach the root cause." },
    { k: "Make it work", f: ["toc", "premortem", "ooda"], t: "Map the causal chain, assume failure, plan the loop." },
    { k: "Sell the choice", f: ["scqa", "pyramid", "aipitch"], t: "Answer first, by audience, stress-tested." }
  ]
};
