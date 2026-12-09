// ===== EDIT THIS FILE TO ADD NOTES =====

const CONFIG = {
  title: "Class Notes",
  start: "2026-11-23",      // first day of class (YYYY-MM-DD)
  weeks: 9,
  classDays: [0, 1, 2, 3, 4, 5, 6] // 0=Sun 1=Mon ... 6=Sat
};

// Days that have a transcript file at transcripts/<date>.txt
const TRANSCRIPTS = [];

// One entry per day. Key = date, value = Markdown.
// The first "# Heading" becomes the day's title.
// Inside the text, write a backtick as \` (backslash first).
//
// CONVENTION: every note starts with the objective/deliverable blockquotes,
// then a "## Key learnings" section (numbered, 5-7 items) before anything else.
// Keep it for every new day.
const NOTES = {
  "2026-11-23": `
# Kickoff: Reading the Problem Before Solving It

> **Key objective:** Treat India's apartment ecosystem as a *complex economic and social system* and find unmet needs from first principles — explicitly **not** "make MyGate better".

> **Deliverable:** Align on common definitions, read the case-study keywords individually, and split into teams of three to research motivation, scope and constraints.

## Key learnings

1. **Dissect the problem statement word by word before touching a solution.** Most of the room jumped to app ideas; the session was spent going backwards into what the words actually mean.
2. **Existing apps already solve the visible layer.** MyGate and NoBrokerhood cover most resident-facing friction. Anything still unmet sits *underneath* — in workers, economics and relationships, not in gate passes.
3. **The underserved actor is usually the one with no voice.** Security guards absorb 24-hour shifts, all weather, and unpaid informal duties, and nobody is building for them.
4. **"Why" is the deepest layer; "what" and "how" fall out of it.** The 5-layer framework below is a tool for getting down to why.
5. **Never remove a friction before you know why it is there** (Chesterton's Fence). The late-night delivery ban looks like pointless friction until you see whose risk it is managing.
6. **A PM challenges the requirement; a BA drills into it.** Finding the gap nobody handed you is the actual job.

## Case study framing

- **Focus:** India's growing apartment ecosystem as a complex economic and social system
- **Goal:** discover unmet needs and emerging opportunities — *not* incremental improvements to existing apps
- **Approach:** understand the ecosystem from first principles before deciding what to build

## Stakeholder mapping (first pass)

| Group | Who is in it |
|---|---|
| **Residents** | Renters, homeowners, landlords, bachelors, families, dog owners |
| **Workers** | Security guards (some on 24-hour shifts), maids, cooks, drivers |
| **Delivery partners** | Zepto, Blinkit, Swiggy and similar |
| **Local business** | Kirana shops being disrupted by quick commerce |
| **Governance** | Society management, admin, RWA |

**Guards came out as the most underserved group:** exposed to every weather, and unpaid for informal duties such as carrying orders up after 11 PM.

## Problem space: what surfaced

- **Isolation at scale.** In complexes of 1,000+ families, most residents know fewer than **5–7** neighbours.
- **Behaviour has already shifted** on delivery coordination — that friction is largely smoothed. The remaining friction is hidden, which is exactly why it needs fieldwork.
- **Security asymmetry** (Vikas): entry control for visitors is strict, but internal theft or loss goes unresolved. The system is built to watch the boundary, not the inside.
- **Sohan's angle:** improve sub-workflows *inside* existing behaviour rather than inventing a new category.
- **Sonam's angle:** procurement is distributed across hundreds of flats and could be aggregated into collective purchasing.

## First principles thinking

**What it is:** break a concept down into the basic truths that cannot be reduced further, then rebuild upward. You stop reasoning by analogy ("it's like X, so do what X did") and start reasoning from the mechanism.

**Worked example — the apple tree.** The same tree in different soil and climate produces a different outcome. Asking *why* repeatedly leads to: the tree does not need soil, it needs what soil delivers — nutrients, water, anchorage. Strip the soil, deliver those directly, and you have **hydroponics**. The solution only appears once the problem is restated at the level of the mechanism.

### Deepak's 5-layer analysis

A ladder for going from what you can see down to why it happens:

| Layer | What it asks | Example in a society |
|---|---|---|
| 1. **Events** | What is observable? | A resident complains about the guard |
| 2. **Patterns** | What repeats over time? | The same complaint every month, always after a delivery |
| 3. **Behavioural psychology** | What behaviour do those patterns produce? | Residents route complaints to WhatsApp, not the app |
| 4. **Human psychology / neuroscience** | What drives that — ego, desire, attention? | Being seen to act matters more than the issue being fixed |
| 5. **Consciousness** | What is the root driver of the movement? | The need for status and control in a shared space |

Most teams stop at layer 1 or 2 and build a feature. The insight lives at 3–5.

> **BA vs PM:** a business analyst drills into the requirement they were given. A PM **challenges** the requirement and finds the gap independently.

## Product thinking: the 7 sins framework

A blunt but useful lens: **every great consumer product maps to one or more of pride, greed, lust, envy, gluttony, wrath, sloth.** Not a moral claim — a claim about which human drive the product is plugged into.

- **Instagram** touches all seven.
- **Duolingo** invests heavily in psychologists to build the attention loop (streaks, guilt, the owl).
- The **discovery feed** exists to trigger curiosity — a layer-5 driver, not a layer-1 feature.
- **FOMO is a form of lust:** desire for something you fear missing, amplified by social comparison.

> **Funnel design is not UI design.** The funnel is how the product moves a user from one interaction to the next and keeps them there. You can have beautiful UI and a dead funnel.

## Mental models introduced

1. **First principles** — break the concept into basic truths, layer by layer, until you can rebuild it.
2. **Chesterton's Fence** — never remove or change a friction until you understand why it exists. *Example:* the late-night delivery ban looks like arbitrary friction, but it manages risk for high-net-worth residents. Remove it and you import a new risk the society never agreed to.
3. **Detective mindset** — observe every actor's perspective without bias and without reaching a verdict. Surface all the facts of the system first; judgement comes later, if at all.

## Discovery process: the reverse pyramid

Start wide and cut down iteratively:

**Abstract case study → one user type → one core problem → one primary solution.**

- **Secondary research first.** Scope cities, building types, average rents, society sizes.
  - **Tier 1** (Pune, Hyderabad, Gurgaon, Mumbai): mature apartment behaviour
  - **Tier 2**: emerging behaviour, different signals, harder to reach for primary data
- **Primary research only after scoping.** 10–12 people each across the group gets the cohort to roughly **100 interviews**.
- **Questionnaire built together on the call.** Google Forms discouraged — open conversation preferred, because a form can only return answers to questions you already knew to ask.

## Session structure and roles

- **Weekly format:** a new case study each week, rotating focus — discovery, design, prototype, analytics.
- **Builders of the Week:** two rotating leaders.
  - *Leader 1* owns the discovery doc
  - *Leader 2* leads the group presentation
  - **Sarin volunteered as the first discovery-doc leader**
- **Leader responsibilities:** keep team energy high, ensure the doc is complete, and lead without formal authority.
- **Teams of three** assigned to research sub-questions (motivation, scope, constraints) from the case study.

## Next steps

- [ ] **Align on common definitions before the next session**
- [ ] Prepare individually by reading the case-study keywords
- [ ] Finalise the definitions doc and add secondary-research pointers (Osho, Abhinav)
- [ ] Teams to research the motivation, scope and constraints sub-questions
`,

  "2026-11-24": `
# Housing Societies Case Study: Unrealized Collective Value

> **Key objective:** Identify the potential for **unrealized collective value** in residential societies, meaning the gap between what *collective infrastructure* makes possible and what *individual behaviour* currently captures.
>
> **Next deliverable:** Every person interviews **10–15 ecosystem stakeholders on Thursday** and submits their own notes.

## Key learnings

1. **Converge on a one-line objective before going deep.** Start vague, explore every angle, then cut to a single sentence — otherwise the research never ends.
2. **The gap is the product.** Collective infrastructure makes a lot possible; individual behaviour captures very little of it. That delta — economic, psychological or systemic — is the thing worth investigating.
3. **Indian apartment societies are becoming micro-economies** while the systems for consumption, information, relationships and resource access have not evolved with them.
4. **Treat AI-sourced numbers as leads, not facts.** Much of today's data was AI-extrapolated from the 2011 census. Cross-check against a second source before building an argument on it.
5. **Passive participation gets you ~20% of the learning.** Ask hard questions politely, and let people ask you hard ones.
6. **Three questions frame any ecosystem:** what has fundamentally changed, why does that change matter, and why is this ecosystem worth investigating?

## What we did

The class split into three groups to do secondary research (using AI) on the **apartment / gated-society ecosystem**:

| Group | Lens | Core questions |
|---|---|---|
| 1 | **Economic shift** (value & incentives) | How has residential density changed the economics? How does money flow within apartments? What became possible economically once people lived together? Is this ecosystem worth exploring? |
| 2 | **Human / behavioural shift** | How has apartment living changed behaviour? What new habits, relationships, constraints and dependencies have emerged? How do trust, privacy, belonging and convenience differ from independent houses? What behaviours will emerge in 5 years? |
| 3 | **Structural / systems shift** (infra) | What makes an apartment ecosystem a *system*? What infra is shared? What dependencies exist between participants? Who controls access, decisions and resources? What became collectively possible that was impossible individually? |

Each group had about a minute to pitch its findings, followed by Q&A.

## Data points surfaced

- **16M households** lived in gated communities in the top 50 Indian cities (2021), a number **expected to double by 2031**
- These households are **~32% of the population** in those cities but account for **~45% of consumer spending**
- Bangalore rental pool estimated at **₹36,000 Cr/year** in rent, with **₹24,000 Cr** locked in deposits *(AI-extrapolated guesstimate)*
- **90–95%** of gated-community households shop online, versus far fewer non-gated ones; **5× higher** premium-product penetration
- MyGate: **7B+ gate entries**, ~550M of them food deliveries; a 400-flat complex sees about 1,000 entries per day
- **~57%** of gated-community residents report loneliness, often by choice (privacy)
- A ₹63 lakh RWA fund-misuse case in one Gurgaon society shows that **maintenance money leaks**
- Low-skill jobs created: guards, housekeeping, domestic help, gig delivery

> ⚠️ **Data hygiene:** much of this came from AI, with 2011 census figures extrapolated. Cross-check numbers against a second source before relying on them.

## Deepak's three questions (the important part)

### 1. What has fundamentally changed?

"Change" means comparing **point A (independent household)** with **point B (large society)** along defined **dimensions of comparison**:

| Dimension | Independent house | Society |
|---|---|---|
| Demand | Geographically fragmented | **Concentrated** |
| Infra | Individually owned (own inverter) | **Partially shared** (one generator) |
| Resources | Individually used | **Pooled** (water across 100 homes) |
| Consumption | Independent | **Potentially coordinated** |
| Information | Fragmented | Shared via community groups |
| Trust | Personal relationships | Community / platform-based |
| Governance | None | **RWA / association** |
| Identity | Individual household | **Household + community membership** |
| Labour | Hired individually | Shared across households |

**Takeaway (write this down):** *We are no longer a single economic unit. The residential community itself is emerging as an economic unit.*

Lifestyle and purchasing power are **not** fundamental to the society itself. They come from moving to the *city* (higher cost of living), not from living in an apartment.

### 2. Why does this change matter?

Because **physical proximity changes three things**, which map onto the three groups:

1. **Economics** (Group 1)
2. **Human psychology** (Group 2)
3. **Coordination cost of everyday life**, which is what infra reduces (Group 3)

First-principles mechanisms:

- **Economics of density:** serve more customers in a smaller area at lower cost (dark stores within about 2 km)
- **Economics of scale:** aggregated demand raises purchasing power (you'd never pay for a lift alone)
- **Transaction cost:** shared maintenance is cheaper, but the ground-floor resident still pays for the lift
- **Social proof / FOMO:** neighbours' purchases influence yours
- **Network effects:** some services become more valuable as community participation grows (e.g. the gym)
- **Social norms:** peer behaviour shapes individual decisions (e.g. festivals celebrated across religions)
- **Collective action:** creates opportunity *and* conflict

### 3. Why is this ecosystem worth investigating?

"It's growing" is only the **event layer** (observations and numbers). The fundamental layer is **collectiveness**:

- Infra has become **collective**...
- ...but consumption, commerce and behaviour are still mostly **individual** (individual rent, maintenance, house help, electricity)

> 💡 **Wherever you see a mismatch, that is the most compelling place to do discovery.** This applies to everything.

Mismatches found:

1. **People live together but consume independently**, so there is uncaptured collective economic value (compare a hostel, where food and cleaning are bundled)
2. **People live closer but are socially disconnected**, so psychological and social needs go unmet
3. **House help serves many households but operates independently** (pay disparity, no accountability), which leaves room for labour productivity and livelihood plays (e.g. one agency serving the whole society)
4. **Demand is concentrated, but fulfilment is fragmented**
5. **Shared spaces serve differing interests** (the builder's lawn turned kids' football ground), which causes governance and coordination problems
6. **Information exists but is fragmented**: residents miss events, power cuts and water issues
7. **Businesses can reach concentrated demand but lack community-level distribution** inside societies

## Core hypothesis

> Investigate the gap between **what collective infra makes possible** and **what individual behaviour currently captures**. The value can be economic, psychological, systemic or other.

This closes the first, most abstract phase of the case study. **Method:** start vague and explore every angle, but **converge on a one-line objective before going deep.**

Side insight: Indian apartment societies are becoming **micro-economies**, yet the systems for consumption, information, relationships and resource access haven't evolved.

## Mental models mentioned

- **Second-order effects:** don't think one way only. There is also city-to-village migration (e.g. retirement communities near Mumbai / Lonavala)
- **Active vs passive participation:** passive participation gets you about 20% of the learning. Ask tough questions (politely), and let people ask you tough ones
- **Think as an operator:** use a product or systems perspective, and always a *scalable* one

## Next steps

- [ ] **Thursday:** interview 10–15 stakeholders individually (owners, tenants, guards, help, RWA...), then document and submit notes
- [ ] Next session: finalise interview questions and the **ecosystem map**
- [ ] Re-read the last three topics discussed
- [ ] Spend 30 minutes revising the previous session before each call, and keep personal notes
- [ ] Share written notes in the group and post content daily
`,

  "2026-11-25": `
# Ecosystem Mapping: Scoping Down Before Talking to People

> **Objective carried over:** find the **potential for unrealized collective value** — value you can clearly see in a residential society but which is badly under-utilised.
>
> **Deliverable:** everyone talks to **at least 10 stakeholders** (15 is better) before the next session, documents it raw, and brings their own insights. **No AI-generated interview notes.**

## Key learnings

1. **Mental models are the actual skill.** Deepak reached the collective-vs-individual gap when most of the room did not, and his answer for how was: mental models, used until they are a habit — first principles, second-order effects, Chesterton's Fence, zoom in/zoom out, feedback loops.
2. **Scope down *before* mapping the ecosystem.** A map of everyone is a map of no one.
3. **Use AI to think, not to answer.** Ask *"help me zoom out"*, *"how do I get to first principles here"*, *"what is the second-order effect of this?"* — never *"what's the answer?"*
4. **Interview for stories, not opinions.** Ask what happened last time, not whether they would use something. "Would you pay for..." tells you nothing.
5. **Examples are easy to grasp and hard to apply.** The only way through is to apply them and get feedback fast.
6. **In a society, roughly 50% of your decisions are made for you** — that reframing is what surfaced the gap in the first place.

## Format change

From today, the **Builders of the Week** own the first 15 minutes: a short recap of where the case study has reached. Their job is to **curate and nurture** the discussion, *not* to direct it. Deepak deliberately went off-plan for the first 20 minutes — warm-up first, structure after.

## 1. Recap: what we concluded yesterday

| Dimension | Independent household | Society |
|---|---|---|
| Demand | Fragmented | **Concentrated** |
| Infra | Individually owned | **Partially shared** |
| Consumption | Independent | Potentially coordinated |
| Trust | Personal | Community / platform |
| Labour | Hired individually | Shared |
| Governance | Own decisions | **RWA / manager / collective** |
| Information | Fragmented | Must be shared (app, WhatsApp) |

**Why it matters:** density means serving more customers in a smaller area at lower cost. That is exactly why quick-commerce dark stores (Zepto, Blinkit) are sited next to dense residential pockets.

**Where it lands:** individual behaviour becomes **collective behaviour**, which creates **collective unmet needs**. Societies are turning into **micro-economies**.

### The gap, made concrete

- **Power backup** — every flat buys its own inverter; the society genset only serves common areas. Extend the genset to the flats and both cost and maintenance drop.
- **Water quality** — every flat buys its own RO/filter off Amazon; one community-level treatment would be cheaper and better.
- **Mismatches that survive inside a shared system** — maids hired individually, rent paid individually.
- **Sinking fund** — roughly half of monthly maintenance accumulates for big-ticket replacement (a lift is about 20 lakh after 10 years). One member's society is raising maintenance because the fund ran low.
- **Parking** — an actual fight broke out near one member's home. MyGate already lists slots by day or month, and Park Plus plus FASTag handles enforcement in some societies. The unsolved parts: giving a renter **access**, RWA consent, outsiders as a security risk, guest parking running out at Diwali, and the human tendency *"if my slot is empty I would rather keep it empty than risk someone parking there."*
- **Deepak's crazy idea** — societies are becoming self-regulated micro-nations, so why not a **society-level sovereign fund**? Instead of 200–300 households each running their own SIP, pool it; at 200–300x volume you reach instruments an individual cannot access. Pushback: trust, fraud, litigation, registration, and not everyone shares a risk appetite. **Parked for Thursday or Friday** — today is not about solutions.

## 2. Mental models (the real lesson of the day)

Asked how he reached the collective-vs-individual gap when seven or eight people in the room did not, Deepak's answer was: mental models, used until they become a habit.

1. **First principles** — keep asking "what is this really?" until you hit the mechanism. His worked example: someone studying *autophagy*. What is it? What triggers a cell to eat itself? How does the cell know *which* cell? Gut or brain? What mechanism? Inflammation. Then why does inflammation happen at all if the brain knows it is bad? Why did evolution keep it? The posture that unlocks this is **"I am an idiot from another field, explain it to me."**
2. **Second-order effects** — before a CXO demo you cut the deck and prep the five questions they might ask. You have answers to three. Prepare the other two.
3. **Chesterton's Fence** — before removing anything, ask why it exists. You do not pull the seal off a gas cylinder, because you know what it is for. Someone who does not know might. **Never touch anything before knowing its purpose.**
4. **Zoom in / Zoom out** — when something feels missing, pause two minutes, breathe, and ask: *apart from society, what else exists? what connects to this? what am I really missing?* That is literally how the gap surfaced — "what decisions did I take myself living alone, versus in a society?" In a society roughly **50% of things are done for you**.
5. **Feedback loop** — do something, fail fast, get feedback immediately. *"Examples are easy to grasp, not easy to apply. The only way is to apply it."*

> **Using AI correctly:** do not ask for the answer. Ask *"this is what I am thinking, help me zoom out"*, or *"how do I get to first principles here"*, or *"what is the second-order effect of this?"*
>
> Deepak blocks **15 minutes before every call** to read random things, so he has enough in his head to navigate in real time.

## 3. Scope down before you map the ecosystem

Seven simple questions, split two per breakout room (three teams of three, shuffled from yesterday, 25 minutes):

1. Which city has the highest apartment density? How many societies exist there?
2. What is the typical society size? What residential categories exist, and what is the income variance?
3. Which cities are seeing residential growth right now?
4. How mature is digital infrastructure there (internet penetration, MyGate/NoBroker usage, digital payments)?
5. Which societies can we **realistically access** to go and talk to people?

**Method:** run a guesstimate *in parallel* with AI deep research. Pull from several sources — ANAROCK, JLL, CBRE, property portals, Reddit, Google reviews, public forums, government reports, census — because that is how you get cleaned-up data. On skew (reporting differs by state policy): *"fine — this task is not very data-oriented right now, we can still make sense of it."* **Keep every link: it goes into the discovery document.**

### What came back

- **Growth:** Hyderabad vs Bangalore is the standing debate, both fuelled by IT and GCCs. Mumbai cannot grow outward (the sea) — only redevelopment in Thane and Mumbai. Delhi is saturated; Noida and Gurgaon are growing; Ahmedabad is growing. Hyderabad 4BHKs are at about 8 crore.
- **The counter-example that mattered:** Vizag and Vijayawada residential growth outpaces Hyderabad's **with no IT link at all**. India is a service economy — growth follows service pockets, not only tech parks.
- **Data:** 3 of the top 7 cities grew sales in Q3 2026 — Bangalore, Hyderabad and MMR up; Chennai down after leading 2025. Hyderabad sales up 15%. Tier 2: Mohali, Lucknow, Ahmedabad (**51,000 units sold** in Ahmedabad); Jaipur declining; Kochi shrinking. Two trackers disagreed on direction — Deepak flagged that as **a warning sign**, not a detail.
- **Digital infra:** internet, UPI and 5G are near-universal in urban apartments. What actually differs is **fibre depth**. Karnataka: 102 internet subscriptions per 100 people. Kerala: 81% household internet penetration, the highest of any state. About 15 UPI transactions per person per month (Tamil Nadu and Kerala nearer 10). MyGate: **27,000 communities, 5.7M homes**, raised 225 crore from Dharana Capital in June 2026.

### Scoping decisions taken

- **Walkthrough city:** Mumbai — highest density, about **33,200 societies**, typical size **180–200 flats**.
- **Six residential categories:** affordable / government-sponsored; government employee housing; open apartments and builder floors; **mid-segment gated (80 lakh to 2 crore)**; mega townships and high-rises; row houses and plotted estates; luxury villas and penthouses.
- **What is growing:** affordable, and mid-segment gated societies in tier-2 cities.
- **Accessible for interviews:** **mid-to-premium gated societies, 150–500 homes**, plus societies converted from SRA or chawl to buildings — "very accessible in nature to speak to."
- Societies are categorised by **flat value**, not size (a 10-flat building is ultra-premium). Government schemes instead classify by income: EWS / LIG / HIG.
- **Final call:** do not fixate on Bombay. **Target tier 1 for now**, because everyone in the class lives in tier 1 and can actually run interviews.

## 4. Ecosystem map (stakeholders)

Method Deepak gave: **walk the user journey**. Stand in front of a society. You enter the gate — what happens? Go further in — what happens? Map the actors as you go.

| Zone | Actors |
|---|---|
| **At the gate** | Residents, visitors and guests, **gig workers** (delivery, cab drivers, UrbanClap, newspaper vendor, milkman), security guards, household help |
| **Common areas / amenities** | Housekeeping and garbage collection, maintenance and support staff (gardeners, plumbers, electricians), committee members and admin, **small businesses** (gym trainers, karate, yoga, swimming, tutors, in-society supermarkets and pharmacies), external vendors running classes |
| **Inside the flat** | Owners, tenants, **non-residing owners** (investment flats) and their caretakers, kids, women, elder care, pets, interior contractors in partly-occupied buildings |
| **Invisible but inside the system** | Vendors and suppliers (lift installation and servicing, water tankers, supplies) — not a direct contact for the resident, but part of the ecosystem |
| **Before you even live there** | Brokers (rental brokers, not real-estate brokers), agents, builders and developers |
| **Platforms** | MyGate, NoBroker, Park Plus and similar apps |

Two corrections Deepak made:

- **"Actors" is the wrong word — the right word is ecosystem mapping.** Ecosystem means end-to-end everything connected to this one thing, so apps, EV charging services, tankers and cleaning services all count.
- Talk to the **broker**: *"even if you go and talk to a broker, the broker would know more about societies than the resident."*

**Pets** stayed on the list, and not as a joke: pet owner vs non-pet-owner conflict over common spaces is a genuinely hot topic in most communities.

**Coverage plan the group agreed:** residents are easy for everyone, so deliberately cover the hard categories, or the case study collapses into a resident-only problem. Hard ones named: **rental brokers**, small businesses and in-society classes. Committee member is covered (one member's father is one). House help, gig workers, housekeeping, guards and maintenance are spread across the group.

## 5. Field-work rules

- **Talk to at least 10 people each. 15 gets you more.** Document the whole journey, take photos, send them to the group.
- **Do not use AI to write it.** Deepak's checker caught someone who AI-generated the answers, retyped them by hand and stripped the em dashes — flagged as 90% AI within seconds. *"You spent so much time on this. Better that you had spoken to people."*
- **Submit raw.** Actor name, what they do, where you found them, how you know them, what you asked, what they said. A transcript if it was a call. Condense only in the 15-page discovery document.
- **Be resourceful.** A constraint is not a stop sign — find someone who can connect you, message the friend you have not spoken to in years.
- **Interviewing across a gender or class gap** (raised by Sonam: male guards give curt answers to a woman): take a male friend along, or go through the authority; be **nice but firm and a little authoritative**; **lead** the conversation; and talk to **one guard at a time**, never a group of two or three.
- **Also talk to people who will not move into a society** and find out what stops them. The question is not only about people already inside.
- **Overseas members (Ireland, Canada):** societies also mean **hostels and condos**. Map how the system is layered — is the first layer an app? A digital lock, a passcode, a fingerprint? What does the camera capture at entry? There is no house help, so how does cleaning work and where does garbage go? Himanshi's early insight: in Canada delivery parking is a serious problem with no temporary parking for delivery workers — a non-issue in India. That contrast is where a fundamentally new solution can come from.

## 6. What the next session does with it

Everyone brings their insights, the group picks **one or two personas whose problem is most relevant**, and then has to name the **top 10 burning pain points** of that persona. Only then does the solution space open.

## Questions to ask each stakeholder

Persona-agnostic — swap "here" for society / building / hostel / your round. **Mom Test rules: past behaviour, specifics, no idea-pitching.** Pick 6–8 per conversation.

| # | Purpose | Question | Listen for |
|---|---|---|---|
| 1 | Warm-up | Walk me through a normal day for you here, start to finish. | Routines, touchpoints, where time goes |
| 2 | Context | How long have you been here, and how did you end up here? | Why they chose or landed this place; alternatives considered |
| 3 | Ecosystem | Who do you deal with most in a day? Who is hardest to deal with, and why? | Dependencies, conflict points, power dynamics |
| 4 | Information flow | How do you find out about things here — rules, changes, notices? Tell me about the last time something important reached you late or not at all. | Channels (WhatsApp, guard, notice board, app), gaps |
| 5 | Pain (anchored) | Tell me about the last time something went wrong here. What happened, and what did you do? | Specific incident, who they turned to, how it resolved |
| 6 | Frequency | What is the most irritating part of your day here? How often does it happen? | Recurring vs one-off; intensity |
| 7 | Friction | What takes longer than it should? Walk me through the last time. | Steps, waiting, hand-offs |
| 8 | Current solution | When you need something done — get in, fix something, pay, complain — what do you actually do? Which person, which app? | Existing tools and workarounds, and how well they work |
| 9 | Failed fixes | What have you tried to fix or get around that did not work? | Evidence the pain is real enough to act on |
| 10 | Cost | What do you spend time or money on here that feels like a waste? | Willingness to pay, without asking about it |
| 11 | Aspiration | If you could change one thing about how this place runs, what would it be — and what has stopped that from changing? | Priority pain plus blockers (committee, cost, apathy) |
| 12 | Snowball | Who else should I talk to about this? | Next interviews |

### Follow-up probes (use relentlessly)

| Probe | Use when |
|---|---|
| Tell me more. / What happened next? | Any short answer |
| Why does that matter to you? | A complaint stated flatly |
| How often? When was the last time? | A vague "sometimes / always" |
| How did you handle it last time? | They drift into hypotheticals |
| Who else was involved? What did it cost you — time, money, hassle? | Sizing the pain |

> **Avoid:** "Would you use...", "Do you think X is a problem?", "Would you pay for...", explaining your idea, or asking two questions at once.

## Side session: the PM role (pre-class AMA)

- **"PM" is the wrong word.** *"In my life I have always been a PM. I have never managed a product. My role is to build."* The new name is **Builder** — and a builder can be an engineer, a marketer or a salesperson. The **PO role is dead**: grooming, tickets and navigating architecture is execution, and execution is what AI does.
- **Three focus areas for the rest of your career:** **Discovery** (closer to the user, first principles, reading between the lines), **Building** (judgment applied to creating software; needs software plus AI fundamentals; safe about 3–4 years), **Distribution** (the real moat).
- **Distribution is not a channel.** LinkedIn and YouTube are channels. Distribution is human psychology, neuroscience, behavioural economics, attention and persuasion — understanding what the user wants, building an experience, and getting the outcome. Example loop: content, then a free group, then a free live session, then deeper trust.
- **Why distribution resists automation:** there is no provable mechanism to train on. The data that exists is the *output*; the data you need is the *input*, and an artist cannot tell you how the idea arrived. **Anything provable gets automated.** Coding is defined, so it goes.
- **Where that leaves you:** if you are not genuinely very good at your work, it is 100% automated. AI in the hands of someone extremely good is dangerous — which is why the **polymath** wins. A polymath is not good at many things; a polymath is *extremely* good at many things.
- **Interfaces:** UI is dead, chat is the stopgap (banks on WhatsApp), voice is next, then **phygital**. Each shift still needs someone who knows what the user really wants.
- **Add-on skill he recommends: copywriting.** His lineage: Brian Tracy (his 2017 mentor), Michael Masterson, David Ogilvy. Ogilvy's Rolls-Royce headline — *"At 60 mph the loudest noise is the electric clock"* — about 25,000 dollars of ad spend against 2.8 million dollars of sales in the 1960s, 116 cars. *"That is what AI cannot copy."*
- **Personal brand:** post for depth, not views — long form over short form unless you already have natural camera presence. Record voice and let AI build the visuals if the camera is a blocker. LinkedIn's shelf life is short, so bad early posts cost nothing; just start. Use **counter-intuitive** angles: find the consensus and argue the other side, because people hate that they had not realised it.

## Housekeeping

- **Homework:** post **three interesting things** you saw that were always in front of your eyes but you never noticed. Question everything — that is how intuition gets built.
- The group agreed to try moving the call about an hour earlier (around 8:15–8:30 IST) for a week; on Monday and Friday some people join 20–30 minutes late.
- Keep posting on LinkedIn: *"a lot of people don't get jobs, they get noticed — because most people don't do this."*
`,

  "2026-11-26": `
# Field Findings and Opportunity Scoring

> **Objective:** bring ~23 real interviews back into the room, triangulate them against secondary data, and score the opportunity spaces — while staying in the **observatory phase**, not the solution phase.

> **Deliverable:** fill the shareability homework sheet, consolidate every transcript and note into one folder, and write problem statements for 1–2 shareability segments by Friday.

## Key learnings

1. **Where primary and secondary research *disagree* is the finding.** Reddit surfaced guest/pet/tenant rules; interviews surfaced worker welfare and neighbour isolation. Neither source saw the other's themes — because workers don't post on Reddit, and residents who post online skew young and conflict-prone.
2. **Score opportunities on more than one axis.** Reach, user impact, frequency and economic value pull in different directions, and the ones that score high on human impact often score lowest on money.
3. **The gate problem is a trust problem, not a technology problem.** The same person writing in a paper register versus tapping an app is the same person. Digitising distrust does not remove it.
4. **Exploitation persists because the status quo pays everyone except the victim.** Vendors save on labour, residents get cheap service, and the worker's cost of raising their voice is too high. No single actor has an incentive to fix it, so nothing moves.
5. **Systems thinking: every improvement is a trade somewhere else.** Tighter security means harder visitor access. A bigger society means more amenities and more walking.
6. **Zoom out, not in.** Locking onto a persona or a solution this early is the failure mode; the problem statement is not yet clear.
7. **Keep raw data word for word.** AI loses context and hallucinates when it paraphrases a conversation. Paraphrase in the analysis layer, never in the evidence layer.

## Field research recap

- **~23 interviews** across Tier 1 cities: Gurgaon, Pune, Bangalore
- **Stakeholders covered:** security guards, maids, cooks, car cleaners, dog walkers, gig workers, residents, small vendors
- **Methods varied:** in person, phone, WhatsApp, and overheard lunch conversations (Sonam used WhisperFlow)
- **Access is a real constraint:** Anil was turned away at Trishul by a supervisor and told to get head-office permission first

## Key field findings

### Workers

- Gig workers commonly hold **double shifts or multiple jobs** to supplement wages of roughly **₹15–20k/month**
- **Guards are made to stand through entire shifts** — residents object to them sitting down
- Workers lack basic amenities: water, rest space, shelter from extreme weather
- **Security handovers leave a ~30-minute window with no guard at the gate** — the control everyone trusts has a daily hole in it

### Female domestic workers

- Wages often go into the **husband's account**; women have limited direct access to their own earnings
- One maid's gold savings, built through a Tanishq scheme, were **sold by her husband**
- The financial product existed and worked. The control over it did not.

### Residents and vendors

- **Small vendors** (often women running home enterprises) face intense competition and repeat-visit fatigue inside societies
- Residents are **largely transactional** with neighbours; social ties form mainly through **kids** or **long tenure**

## Triangulating primary against secondary

Combined **21 primary interviews** with Reddit, Google Maps and news scraping.

| | Themes |
|---|---|
| **Both sources** | Gate friction for delivery and service workers · worker insecurity and poor conditions · committee workload and trust deficit · maintenance and water-repair costs (large, lumpy, disputed) |
| **Reddit only** | Rules on guests, pets, tenant access |
| **Interviews only** | Worker welfare, neighbour isolation |

> **Why the gap exists:** workers don't post on Reddit, and the residents who complain online skew young and conflict-prone. Each channel has a **selection bias**, so a theme missing from one is evidence about *the channel*, not about reality.

## Deepak's analytical framework (the AI prompt)

A structured prompt for unbiased analysis, worth reusing:

- Act as an **independent research analyst**
- Extract **evidence-backed** stakeholder motivations, unmet needs, workarounds, conflicts and incentive misalignments
- **Distinguish evidence from interpretation**, and quantify how often each theme recurs
- Actively challenge **confirmation bias**, **sampling bias**, and **overrepresentation of vocal stakeholders**
- Hold the line: *"absence of evidence is not evidence of absence"*
- **Output:** a structured evidence table with counterintuitive insights and explicit research gaps

Run on Claude Sonnet; **Opus 5.5 recommended** for better output when the guardrails are strict.

### The three biases, briefly

- **Confirmation bias** — you notice the quotes that support the idea you already like
- **Sampling bias** — your 23 people are not a random sample of the population; they are the people who agreed to talk
- **Vocal-stakeholder overrepresentation** — the loudest actor looks like the most affected one, and usually isn't

## Opportunity space scoring

The group voted each space on four dimensions: **Reach · User Impact · Frequency · Economic Value**.

| Opportunity | Reach | Impact | Frequency | Economic value |
|---|---|---|---|---|
| Gate as shared checkpoint for repeat visitors | High | — | High | **Low** |
| Accountability gap (complaints move to WhatsApp, never actioned in-app) | Moderate | Moderate | Moderate | Moderate |
| Society running costs (water, repairs, unpaid arrears) | High | High | **Low** | — |
| Worker welfare and site conditions | High | High | — | **Low** |
| **Internal labour market for household help** (one-way ratings, churn) | High | High | High | **High** |

- The gate is **already partly solved** by MyGate's pre-approval and ID-based entry
- **Deepak's challenge on worker welfare:** the demand-supply imbalance means there is no clear business ROI for vendors or societies. A real problem with no payer is still not a product.

## Opportunity spaces identified

- **Hyperlocal distribution** — a dark store inside a large society for groceries and essentials
- **Mobility / carpooling** — a middle layer for residents commuting to the same office hubs
  - *Caveat:* Uber Pool failed in India, and once riders know each other they drift off-app. Any platform whose value is introducing people must answer **why they stay after the introduction** (disintermediation).
- **Childcare and elderly care** — subscription-based collective care within the society
- **Household management** — a managed-services model. Co-working analogy: pay per seat, a third party handles everything behind it.
- **Specialised service marketplace** — STP/WTP operators, fire safety, pool maintenance
- **Sustainability** — solar, rainwater harvesting, energy efficiency on shared infrastructure
- **Shareability marketplace — highest votes:** residents share or rent items and services inside the society
  - Equipment and gadgets (cameras, PS5, baby gear)
  - Cars and parking spaces
  - Food (home-cooked, on demand)
  - Coaches, mentors, tutors, babysitters, sports trainers
  - Jobs and referrals (e.g. an office nearby, walk-to-work leads)
  - Hobby groups and workshops

## Deepak's guidance

- **Do not jump to solutions.** Still observatory phase; the problem statement is not clear yet.
- **Zoom out, not in.** Do not lock onto a persona or a solution prematurely.
- **Systems thinking:** every node is connected, so solving for one stakeholder creates friction for another.
  - Better security → harder visitor access
  - Larger society → more amenities, more walking
- **Why exploitation persists:** everyone benefits from the status quo except the worker. Vendors save on labour cost, residents get cheap services, and the worker's cost of raising their voice is too high. This is a **collective action problem**, not a missing feature.
- **Root cause of gate friction is distrust, not technology.** The same person writes in a register or taps an app; behaviour follows trust, not interface.
- **Open question:** is that distrust **information asymmetry** (nobody knows who is at the gate) or **conflict of interest** (someone benefits from the ambiguity)? The answer changes what gets built.
- **AI guardrail:** always keep raw data word for word. AI loses context and hallucinates when paraphrasing user conversations.

## Assignment: shareability worksheet

Twelve categories, one owner each, each filled against demand persona, supply persona, motivation, frequency, incentive, friction and alternatives.

| Category | Owner | Category | Owner |
|---|---|---|---|
| Equipment | Abhinav | Food | Himanshi |
| Gadgets | Keerthi | Hobby groups | Vikas |
| Tuition, babysitting | Sonam | Workshops | Sohan |
| Cars — office commute | Anil | Coaches, mentors | Sarin |
| Parking space | Sarin | Sports | Sarin |
| Rent your flat (Airbnb-style) | Osho | Jobs and referrals | Keerthi |

👉 **[Open the full worksheet](/assignment)** — what each question is for, all twelve filled in, and the shortlist hypothesis for Friday.

## Next steps

- [ ] **Fill the shareability homework sheet before tomorrow's session**
- [ ] Consolidate all primary transcripts, notes and secondary data into one folder
- [ ] Finalise 1–2 shareability segments and write problem statements (Friday session)
`,

  "2026-11-27": `
# Choosing One Opportunity Space

> **Objective:** narrow the twelve shareability categories down to **one sub-opportunity space**, judged on effort, impact and ROI, and name the stakeholders in it.

> **Deliverable:** the discovery doc on Deepak's template (everything up to the solution, no success criteria), personas with their pain points and how they connect, at most one page on why this opportunity and what a solution could look like, and the skit for Sunday.

## Key learnings

1. **Judge every opportunity on three things: ROI, impact, effort.** A space can promise huge impact and huge return and still be wrong if it takes 25 years to build.
2. **"Not another marketplace" limits the solution, not the problem.** Two products can attack the same problem and look nothing alike. Comparing yourself to an existing app means you have already decided what to build.
3. **You cannot judge a problem until you know exactly who has it.** Carrying groceries upstairs is a problem for one resident and irrelevant to another who pays for house help.
4. **Look for problems that scale.** A very specific problem with few people behind it will not make money; Deepak's phrase was that it becomes "like running an NGO".
5. **Follow your gut, but only with a signal behind it.** When the signal is weak, the answer is better user interviews, not a faster solution.
6. **The purpose of an MVP is to fail cheaply.** It exists to get a better signal, so going to a solution early means spending all your time on something you have not sized.
7. **Connect the dots when you write.** A discovery doc has to show how the research led to the choice; that is the storytelling.

## Deepak's answers before the exercise

### ROI, impact, effort

- Use all three to choose an opportunity space, and balance them against each other
- As an operator, prefer spaces that could reach a very large user base (he used 100 million as the illustration)
- Ask **"what are you actually replacing?"** and **"what is your edge?"** — technology, distribution, simplicity, or a burning pain point nobody else solves

### Persona, in extreme detail

A persona is not "a resident". Deepak's example of the level needed:

- City tier and the size of the society
- Typical flat value and monthly income
- Phone, network, education, workplace, age, marital status

Until that is fixed, "is this a real problem?" has no answer.

### Gut versus data

| Market | What the user knows | What it means |
|---|---|---|
| **Least aware** | Does not know they have a problem | Hardest to see, and where Deepak says most scalable opportunities are built |
| **Problem aware** | Knows the problem, not that a solution exists | Second largest |
| **Solution aware** | Knows both | Crowded and competitive |

- Users in a least-aware market give **weak signals**, so interviews have to be very good
- Example raised from the interviews: a car cleaner collects keys from each flat, cleans the car, then returns them. Real friction, but **a scheduling app is already a solution** — first ask how big the opportunity is

## The exercise: pick one space in 17 minutes

The team went through the 26 Nov categories and voted.

| Category | What was said | Result |
|---|---|---|
| **Things to lend** (equipment, gadgets) | Items are personal and costly; damage and deposits cause disputes; societies avoid owning assets. Rated high effort, low impact, low ROI | 2 votes |
| **Vehicles and spaces** (carpool, parking) | One teammate quoted that 71% of office commuters drive alone or with one passenger (source not stated in the session). Renting out a flat was dropped | 6 votes |
| **Childcare and tuition** | Babysitting between neighbours is a favour, so asking for money is awkward. Tuition competes with coaching centres and online classes, though informal in-society tuition is long established | Not chosen |
| **Workshops and professionals** | From Sohan's 4–5 conversations with gym trainers and music teachers: professionals get one client and no continuity; premium societies have amenity space sitting idle; existing apps cover one service each, with no single verified place for several | **Chosen** |

- Services were preferred over products because lending goods brings wear, tear and trust problems
- Sohan flagged his own evidence as thin: four or five people

### What the space is called

- Team wording: **workshops and professionals training residential communities** — fitness, music, yoga, sport — open to outside professionals and to residents who teach
- Deepak's summary: this is **structuring an unstructured market inside the society**
- He named the first slice **shared subscription**, inside the wider space of the **shared economy** (cabs, cars, parking and more could follow)

### Stakeholders named

- Residents
- Service providers — outside professionals, and residents who offer a service
- Association / building management (controls the common spaces)
- Housekeeping and maintenance staff
- Security
- Treasury / finance (who collects the money)
- The app or interface that connects them

## Challenges raised by the team

### Why would anyone stay on the platform?

Sarin and Anil asked the same thing: once residents have met a good trainer, why not pay them directly and drop the app?

| Counterpoint | Who | Status |
|---|---|---|
| Professionals using a clubhouse or room must register with the society and usually pay it a fee, so off-platform classes get noticed | Abhinav | Team view, not tested |
| Premium societies will want contracts and a GST-registered company, not a solo person | Sohan | Team view, not tested |
| With many services running at once, managing each vendor is the hassle the platform removes | Sonam | Team view, not tested |
| A replacement pool for trainers residents do not like | Sohan | Team view, not tested |

Sohan's own guess was that about four in ten cases would still be lost. That is an estimate made in the room, not data.

### Group sessions or private ones?

Anil's doubt: the saving comes from sharing a trainer, but wealthy residents want personal trainers and privacy. Sonam's reply was the swimming-pool case — the society has the pool, the child needs a coach, and a coach on site saves the trip to an academy.

### Which segment?

Not settled. Sohan argued for premium and ultra-premium societies; Abhinav pointed back to the ₹1.25–1.5 crore flats discussed earlier, which is the middle class, not high net worth.

### Did the research lead here?

- **Anil:** the move to shareability was suggested in the room; he could not see it coming out of the research
- **Deepak:** it did come from the data. The interviews are few and the secondary data is biased, so the team took a common-sense position: people are individualistic, so shareability is the gap. That is a **hypothesis**
- **After Deepak left:** the team looked again and still could not find it in the secondary slides, which are mostly about workers. The closest links are the "unused shared spaces" item in the opportunity list and one interview that mentioned a shared pool

> This gap matters for the doc: the link from evidence to the chosen space has to be written honestly, as a hypothesis, not as a finding.

## Deepak's instructions for the discovery doc

- **No solutions this week.** Stakeholders and their pain points are the work
- Write the **personas**, their **current pain points**, and **how the personas connect**
- Add **one or two paragraphs, a page at most**: why this opportunity makes sense and what kind of solution is proposed, at a very high level
- Use the **template headers**, up to just before the solution
- **Competitor analysis can be light** — it is a new space, so list indirect competitors
- **Existing solution gaps** means what people face today and what they need
- **Leave out success criteria**
- Include the whole discovery, not only the chosen slice, and say that the first journey to test is this one
- Possible pain points he offered for group subscription: a group gives you an accountability partner; families want a safe space for children and elderly parents; it may also ease loneliness
- **Use AI for thinking, do not outsource your thinking to it**

## How to work

- **Work in sprints.** About 25 minutes on one clear objective, then a break. Nobody works two hours straight at night after a full day
- If the group drifts, bring it back politely
- **Change your physiology first.** Move, get energetic, and the thinking follows — Deepak's example was Dilip Kumar acting with his body before his face

## What the team did after

- Created a shared Drive folder with **user interviews, secondary research, competitors, opportunity space and call transcripts**
- Generated draft discovery docs with AI from that folder and compared versions
- Problems spotted in the drafts:
  - One ran to about **25 pages** against a 15-page limit
  - The reason for choosing this space was not explained
  - The effort / impact / ROI discussion was missing, because it was not in any file yet
  - The 26 Nov and 27 Nov session transcripts had not been added
- Cut one version down to 12 pages and agreed to pick a single version and edit it by hand
- One file is submitted on the LMS for the whole group. Deepak confirmed it is a **discovery doc**, not a PRD

## Late session: Deepak reviews the draft

### Make two models argue

- **Models skim long input the way people do** — the start and end get read, the middle gets missed
- **One model carries its own bias.** Passing one model's draft to a second model can amplify that bias instead of removing it
- Better: give the **raw data** to two models from **different companies**. One writes the plan and defends it; the other attacks every assumption, bias and failure point. Ask for a final version with second-order effects considered, then check it yourself
- Treat the agent as **a very smart intern with no judgment**. His examples: one quietly shrank a video to get under an upload limit; another used a real stranger's photo as the "waiter" in an explainer

### What the review found

- Deepak's run said twice that there is a **fundamental gap in the data**, so regenerating the doc would not produce new insight
- The doc does not converge cleanly on the chosen space
- Sonam, reading a draft: the space with the highest score (25 points) was **dropped with no recorded reason**, and the team never voted for the chosen one
- The interviews are about 23–24 people, mostly workers and guards. Deepak: a new insight needs **at least 50–60 primary interviews**, spread across the stakeholder groups
- The order he recommended: talk to people to find the opportunity space, talk again to the narrowed persona, then go back once more with a product

### A possible link from the evidence

Sonam's argument, which Deepak agreed is what the shared-economy idea is doing:

- Interviews show residents pay maintenance for amenities they do not use
- Bringing professionals into those spaces makes them worth something to residents
- The society earns from it, which could ease maintenance costs

Other reasons offered in the room: low capital cost, no new behaviour needed (Sohan), and demand that exists but is fragmented (Sonam, who added that this does not show up in the transcripts).

Deepak's cautions:

- Amenities are a **status selling point**; societies keep them whether or not anyone uses them
- A society is **centralised**, and anything involving its money is hard to change. In his telling, earlier startups failed because the real user is the society manager, who has no reason to adopt it
- His own case: roughly ₹25–30k a month in maintenance and he uses none of the amenities

### Other directions floated

| Idea | Raised by | What was said |
|---|---|---|
| **Shared internet for the society** | Deepak | Back-of-envelope from one teammate's office bill came to roughly ₹500–550 per flat a month. Home broadband already costs ₹300–400 with OTT bundled. No evidence behind it — a hypothesis only |
| **Worker finances** — savings, insurance, children's education | Sonam; Sarin noted the interviews mostly point to workers | Deepak: doable, and it would come from what the interviews recorded. But money multiplies scrutiny. Think through the edge cases: a household moves out, commitments run 10–15 years, a governing body is needed, banks and NBFCs have rigid processes |

- **The case study asks for new behaviours, not fixes to existing ones.** Deepak warned that the current problem and solution drift back to old behaviours and will be called out
- Osho put the choice plainly: submit weak work or redo the opportunity space. Deepak's answer was that there is no time to redo it, so **the team carries on with shared economy** for now

### Plan for the weekend

- **Saturday:** class from 12 to 4 PM, team meets at 7–7:15 PM to clean the doc and write the skit script
- The script must carry the discovery data, the problem statements and the storyline
- **Presentation: about 4 minutes**, everyone takes part, rehearse at least 7–8 times, aim for about 80% English
- **Sunday:** presentations at 12; groups usually start rehearsing at 7–8 AM
- A discovery doc can be improved next week; a presentation cannot
- A financial or system-level solution will draw questions from Shravan. If they go unanswered, the verdict is "more discovery needed"

👉 The documents are under **[Interviews & research](/supporting)**, and the current write-up is the **[Discovery PRD](/prd)**. The team's direction changed after this session, so the PRD no longer argues for shared subscription.

## Next steps

- [ ] Write personas with pain points and the connections between them
- [ ] Finish the discovery doc on the template, within 15 pages, without success criteria
- [ ] Add the page on why this opportunity and the high-level solution
- [ ] Prepare the skit and decide who presents on Sunday
`,

  "2026-11-30": `
# Week 2 Kickoff: Restaurant Discovery and the Week 1 Retro

> **Objective:** open the week 2 case study on restaurant discovery, look back honestly at how week 1 went, and fix how the team runs its sessions.

> **Deliverable:** one restaurant visit per person to find pain points, a chosen city tier and user segment, a time-boxed session plan from Sohan, and presentation work starting Thursday.

## Key learnings

1. **Same playbook as week 1: dissect the problem statement word by word before touching a solution.** The team read the case study together on a shared screen and highlighted the terms to unpack.
2. **Narrow the scope before designing.** Pick one city tier (Tier 1 or Tier 2) and one user segment (for example college students or IT professionals), then design one end-to-end flow.
3. **Structure would have saved week 1.** With no weekly plan, sessions ran to 2–3 AM and the presentation turned into a 3–4 AM Friday crunch.
4. **A group becomes a team in two steps:** understand each other's strengths, then work together toward one shared goal.
5. **Great teams put the shared goal ahead of individual glory.** Deepak's cricket example: Dhoni letting Kohli finish his century.
6. **Don't wait to feel ready.** AJ's advice was to keep learning and keep applying from day one; jobs come as a by-product of the learning.

## How the team will work this week

- **Start at 8:30 PM.** Most members agreed; Sarin and Himanshi will join late
- **Hard stop for work at 1:00–1:30 AM.** Social chat after that is optional
- **A Scrum-style plan for each session** (Sohan): timed objectives, voting rounds and a defined outcome per session
- **Rotate roles weekly** (research, design and so on) so everyone has covered each one by week 5–6 — proposed, not yet fixed
- **Start the presentation on Thursday**, not Friday night

## The case study: restaurant discovery

- **Fieldwork:** each person visits one restaurant and notes the pain points
- **Scope:** one city tier and one user segment, then an end-to-end flow

### Terms flagged in the read-through

| Term | What it means |
|---|---|
| **QSR** (Quick Service Restaurant) | McDonald's, Burger King, KFC, Subway. Assembly-line model with minimal waiting |
| **Casual dining** | Sit-down restaurants where the experience matters |
| **Ticket machine ordering** | No waiters; food comes on a conveyor belt; minimal human contact |
| **Open tab** | A company-sponsored tab at a restaurant. New to most of the group |
| **WhatsApp ordering** | Scan a QR code, send "Hi" and the full menu opens. Seen in Pune restaurants |

### Pain points named in the case study

- Having to call waiters over manually
- OTP-based login getting in the way of ordering
- Cluttered menus, either a PDF or a messy web page

## Week 1 retro

### What worked

- **The presentation drew no negative feedback.** The team credited Deepak's direction: text-light slides with clear keywords
- **Keerthi and Sarin led the group without being asked**, and Deepak called them out for it
- **The collaboration itself stood out:** empathy and cohesion came naturally even though everyone was new to each other
- Several members said the group's energy kept them engaged on days they felt out of their depth

### What to improve

- **No weekly plan**, so sessions were vague and ran late
- **Set the plan at the start of the week** and work against it (Osho)
- **Long nights have a cost at home.** Several members talked about the gap between the hours they expected and the hours the week actually took
- **Comfort with the tools varies.** Some members still find the tech side hard going and committed to engaging more
- **Structure versus open exploration:** Sohan's consultant instinct is to define point A, point B and the outcome; he said he now sees value in the more fluid approach

### Sohan's reflections

- Built a LinkedIn habit: about 12 posts in 7 days on varied topics. Posting forces deep study of a topic before publishing, and it has started conversations well beyond consulting
- GitHub and AI terminals still feel daunting; Anil walked him through the login basics

## AJ: life after the program

- He never felt "market ready" and kept learning every day until opportunities started coming to him; his current job came through LinkedIn
- He was turned down in the final rounds by several companies and says that built his resilience
- **Three changes he noticed in himself:**
  1. He learned to guard and value his time
  2. Gratitude and empathy, which he called a "package deal"
  3. Much more confidence in his own skills
- **His advice:** apply continuously from day one, don't wait to feel ready, and focus on learning
- AI readiness will feel more real once the program is finished, plus a week or two

## Deepak: from a group to a team

- **Week 1 was a group; from week 2 the goal is a team**
- Everyone has a distinct strength, and Deepak will help surface them. His example: Anil on the backend and technical side, building and pushing PRs
- **1-on-1s this week go deeper:** career planning for the next two years, including childhood context
- **His promise:** about two months of consistent effort brings a confidence shift the people around you will notice; six to seven months can make Google-level roles possible
- He will share an 8-minute video on how learning actually works

## Next steps

- [ ] **Build the Scrum plan with time-boxed objectives for daily sessions** (Sohan), with voting rounds, defined outcomes and the 1:00–1:30 AM cutoff
- [ ] **Visit one restaurant each this week** and note the pain points for the problem statement
- [ ] **Start the presentation by Thursday**
- [ ] **Share the 8-minute learning video** (Deepak)
`,

  "2026-12-01": `
# Restaurant Discovery: Framing the Problem and First Interviews

> **Objective:** define every keyword in the case study from first principles, agree the mandate and scope, and hear from real diners before any solution is discussed.

> **Deliverable:** case study "Reimagining Restaurant Ordering", due **11:59 PM IST, Saturday 5 December 2026**. Redesign the guest journey from sit-down to exit for **one restaurant category and one guest persona**. Discovery must be converged by **Thursday 4 December**, when design starts.

## Key learnings

1. **Ask a question of every keyword, even the obvious ones.** AJ's example: is "eating out" only dine-in, or does it include drive-throughs?
2. **Choosing what to search is the human job.** LLMs speed up the lookup of facts; the "5 Whys" thinking stays with you. Never paste LLM output without reviewing it.
3. **The phone took over the waiter's task, not the waiter's help.** The team's core hypothesis: each dine-in tool works on its own, but the journey breaks at every handoff because nobody owns it end to end.
4. **"Why now?" is the strongest case; "Why us?" is the weakest.** COVID-era tools were adopted under pressure and now create friction, but the team still has to prove it is the one to fix it.
5. **Open questions surface real behaviour.** "Tell me about your restaurant experience" let one interviewee pick her most frequent venue herself, with no bias from the interviewer.
6. **QR ordering works against why people eat out.** Going to a restaurant means putting the phone down; QR ordering puts it back in their hand. AJ called this the standout insight of the day.
7. **Guests still want human help.** The more complex or unfamiliar the menu, the more people lean on the waiter.

## The case study

- **Mandate:** improve the guest experience from entering the restaurant to leaving
- **Choose:** one restaurant category and one guest persona
- **In scope:** everyone inside that journey — guests, waiters, kitchen staff, restaurant managers
- **Out of scope:** restaurant discovery, aggregator flows (Zomato, Swiggy) and home delivery

### Is payment in scope?

Sohan asked whether aggregator and card discounts at payment belong in scope.

- **Sonam:** keep payment, leave out aggregator discovery. One device could show offers at checkout without widening the scope
- **Team decision:** aggregator discovery stays out; the payment experience stays in
- Digitisation came out of COVID necessity. Dining is moving back toward experience, but the convenience of digital payment has stuck
- **Anil:** design something intentional rather than patching tools adopted under pressure

## First principles: the keyword exercise

- The team had highlighted keywords in the case study the day before
- AJ suggested everyone writes their own understanding of each keyword, then collates it into one shared document with Claude
- The team voted to do it together, as in week 1: **20–25 minutes of individual work, then group discussion**
- Sohan pre-filled the keyword sheet with Claude using one long prompt, then reviewed it by hand and marked the key insights in green

## Sonam's problem-framing document

Sonam fed the keyword sheet and the case brief into Claude to produce a collated set of definitions, mapped against Deepak's product discovery framework.

| Question | Verdict |
|---|---|
| **Why this?** | Plausible but unproven |
| **Why now?** | Strongest. COVID-era tools adopted under pressure now cause friction |
| **Why us?** | Weakest. Needs a friction log and user interviews to confirm |

### The journey today and where it breaks

**Sit down → find the QR code → WhatsApp → OTP → menu and cart → kitchen → UPI payment → leave**

- Still depends on the waiter
- Opt-in feels like spam
- OTPs arrive late
- Menus are hard to use
- No acknowledgement from the kitchen
- The waiter loses sight of the table
- Payment and the bill fall out of sync

## User interviews

Three interviews ran live on the call. Each time one teammate asked the questions while the rest observed and took notes.

### Sohan's interview: a regular at Starbucks

- Likes Starbucks for smooth counter ordering, a physical menu and face-to-face checkout
- **Dislikes QR ordering:** poor design, a confusing checkout, and it keeps her on her phone
- Prefers paying through a person: *"more efficient to just speak with the person and get it done"*
- **Group dining is stressful:** collating orders for a large family, and wanting food on time, especially for elderly guests
- Sticks to the same order and rarely switches for seasonal specials

### Osho's interview: service and food quality first

- Most recent meal out was a wedding banquet: cold food, unclean plates, slow service
- **Prompt service and food quality** matter most, in every kind of restaurant
- **QR ordering at Haldiram's is a hassle.** Going out means putting the phone down, and QR ordering defeats that — it ends in Instagram scrolling
- **Food courts:** ordering from several counters and collecting each one separately is cumbersome
- Wants to be present when ordering because she often changes her mind after seeing other dishes
- **What sets fine dining apart:** staff who explain the menu, handle dietary needs (no onion or garlic) and offer welcome drinks or desserts
- In Tier 2 cities the food (dhabas) is good, but service and personalisation vary a lot by region
- Books through Swiggy Dineout for offers and prefers paying there for the discounts

### Himanshi's interviews: two diners in Canada

**First interviewee**
- Would rather ask the waiter about an unfamiliar menu than Google it
- Bad experiences: loud music and birthday interruptions, late food, mixed-up orders, being ignored when the restaurant is busy
- Budget doesn't decide it — bad service happens at premium places too

**Second interviewee**
- A great first visit to an Italian restaurant because the waitress explained the whole menu without being asked
- **Language barrier in Quebec:** could not follow the waiter's accent and felt like a burden asking again
- **Quick service:** orders on mobile for the drive-through and would rather not walk in. Speed and convenience matter most
- **Drive-through frustration:** a wrong order is only discovered after driving off, wiping out the time saved
- Pays by tap (Apple Pay, Interac) at the end of the meal, split by item or equally
- Finds out about specials from in-restaurant TV screens or a paper insert

### After the interviews

- **Sonam:** people depend heavily on waiters to navigate menus, especially in specialty and fine dining, and that dependence grows with menu complexity
- She now prefers tasting menus herself: choosing from a large menu is too much mental effort, and a curated menu removes it

## Themes across all interviews

| Theme | What we heard |
|---|---|
| **Menu complexity** | A pain point in every type of restaurant and every country |
| **Waiter dependence** | High for unfamiliar cuisines; guests want human help, not only digital tools |
| **QR ordering divides people** | Convenient for some, but it breaks the "put the phone down" intent of eating out |
| **Group ordering** | Makes every friction worse: collating orders, splitting bills, waiting for food |
| **Payment** | The one digital step guests are comfortable with (UPI, tap to pay) |
| **Consistency** | Consistent service, not only food quality, drives repeat visits |

## Next steps

- [ ] **Converge discovery by Thursday 4 December.** Deepak: design starts Thursday
- [ ] **More interviews with family and friends**, covering every category (QSR, casual dining, fine dining, café, food court), at least 4–5 people across the group. Take photos, with consent, for the PRD
- [ ] **Answer Deepak's discovery framework questions in the shared Excel**, using the collated keyword document as the baseline. Record the group's answer to each question in column G
- [ ] **Prepare keyword definitions before the next call**, so call time goes on discussion and agreement, not individual research (AJ)
`,

  "2026-12-02": `
# Defining a Restaurant, the Human Journey and How We Are Scored

> **Objective:** finish discovery for the restaurant case study. Aprameya set three outcomes for the call: **finalise the restaurant category, finalise the persona, and finalise the common pain points** from user research.

> **Deliverable:** all interview transcripts collated in Anil's shared Google Doc, and one proposed solution per person for tomorrow's call. Tomorrow is solution design in depth; a prototype or working solution follows by the end of the week.

## Key learnings

1. **A definition turns on its keyword.** A restaurant is a commercial establishment whose **primary business** is preparing and serving food or drink to paying customers. "Primary business" is what rules out the paanwala or a chemist selling snacks.
2. **Food quality drives footfall, not design.** Osho's comparison: Haldiram's, with a broken QR code and paper menus, was busier than a Burger King where every kiosk and QR code worked.
3. **QR versus paper menus splits by demographic.** Older and retired diners want physical menus; new outlets and younger diners are moving to QR or WhatsApp; introverts like QR because it means less social exposure.
4. **Ordering is one small part of the meal.** Deepak's human journey has eleven stages, from smell at the door to payment and review. Restaurants sell intimacy, interaction and convenience, not just food.
5. **Treating a diner transactionally is a design failure.**
6. **In B2B, behaviour drives adoption, not cost-benefit.** A buyer can love a product and still fail to get the team to use it; bias and relationships matter more than price.
7. **Speak up when you are confused.** Deepak: feedback that surprises mentors in a session form is hard to act on.

## Icebreaker: what would you do with enough money?

| Who | Answer |
|---|---|
| **Abhinav** | Move back to his hometown and start something of his own |
| **Himanshi** | Travel: beaches, villas, food, people |
| **Vikas** | Not sure; misses having problems to solve |
| **Keerthi** | Work a few more years, then open KBA, the Kirti Badminton Academy |
| **Anil** | Travel the world and write; already publishes on Medium |
| **Sohan** | Independent political journalism: travel, interviews and data analysis, inspired by Sandeep Bhatia |

## Collating the user research

- Everyone pastes **raw transcripts into Anil's shared Google Doc**, one tab per person: transcript first, observations below
- **Transcription tools:** Gemini on Android; WhisperFlow for regional languages (Keerthi confirmed it works for Malayalam); TurboScribe as a fallback
- **Keerthi:** 3 phone interviews and 4 over WhatsApp chat — 16 pages of transcript
- **Sonam:** 2–3 family members so far; she has F&B industry contacts who could give deeper access later
- Members without interviews this week were advised to do the exercise anyway for practice, though that data won't feed this week's solution

## What the research showed

### QR or paper menu?

| Group | What they do |
|---|---|
| **Older and retired diners** (e.g. Kothrud, Pune) | Ask for physical menus; no QR adoption |
| **New outlets and younger diners** | Moving to QR or WhatsApp ordering |
| **Introverts** | Prefer QR: less judgement, less exposure. Anil's example: a colleague orders by QR so no one notices what they order |
| **Paying for convenience** | Osho's manager liked the "Drop the Queue" app at food courts, but stopped when it began charging ₹20 per order |

### Haldiram's versus Burger King (Osho)

- **Haldiram's:** broken QR, paper menu, manual ordering — and more crowded
- **Burger King:** working kiosks and table QR — and fewer people
- **Insight:** food quality drives footfall, not design

### Group ordering (Sohan)

Five people talking over each other, confusion, a 15-minute ordering process, and a complicated split bill.

## What counts as a restaurant?

Deepak led a Socratic discussion to reach a working definition.

> A commercial establishment whose **primary business** is preparing and serving food or drinks to paying customers.

- **Cloud kitchens are out:** delivery only, no dine-in
- **Drive-throughs** were debated; borderline, and left out of the dine-in focus
- **Categories listed in the Google Sheet:** fine dining, casual dining, QSR, cafés, street food, pubs, bars and breweries
- **Also discussed:** dhabas, food courts, food carts and trucks, institutional canteens (corporate, hospital, education) and **supper clubs** — Sonam flagged these as emerging: invite-only, about ₹4–5K a head, growing in Bangalore, Mumbai, Delhi and Goa
- Food in transit, such as on railways, was noted but not categorised

## Deepak's human journey framework

The restaurant visit as a system, in eleven stages:

1. **Attention** — smell first, then sight (lighting, people, staff expressions), then sound and music
2. **Expectation** — the first impression sets expectations of service and food
3. **Comfort** — seating, air conditioning, social familiarity (comfort with chopsticks in a Japanese restaurant)
4. **Exploration** — scanning the menu, looking at other tables' food
5. **Desire** — a craving triggered by seeing what others are eating
6. **Conflict** — weighing the options, the budget and the company
7. **Commitment** — the decision is made and the order placed
8. **Confirmation and anticipation** — waiting for the food
9. **Consumption** — the full sensory experience, lifting or lowering the mood
10. **Post-meal conflict** — dessert? order more? Staff channel this with dessert trays
11. **Payment and review**

> Ordering is only one small part of this. Restaurants sell intimacy, interaction and convenience, not just food — and treating diners transactionally is a design failure.

## The ecosystem and what each actor wants

| Actor | North Star |
|---|---|
| **Customer** | A good experience from start to finish |
| **Restaurant owner** | Revenue |
| **Waiter** | Effective, consistent table service |
| **Manager** | Consistent service quality (CSAT, no-complaint rate) |
| **Kitchen staff** | Accurate, complete dishes — consistency is the core challenge |
| **Tech vendor** (e.g. QR systems) | Adoption by restaurant staff |
| **Indirect** | Grocery suppliers, cleaning staff |

**B2B adoption:** Osho's example was a Coca-Cola bottling plant owner who loved a product (a $200K-a-year licence) but could not get his team to use it. Deepak's point: in B2B, behaviour drives adoption, not cost-benefit.

## AI builder or AI transformation consultant? (Sohan's question)

| Role | What it involves |
|---|---|
| **AI transformation consultant** | Placed with clients; maps where AI fits; needs LLM knowledge and an eye on governance and compliance |
| **AI builder (PM builder)** | Ships V0 and V1 products end to end, owning everything from discovery to delivery |

- **Aprameya:** the builder role is hotter with more openings, many not posted publicly. Referrals matter more than résumés
- **Anil:** depth matters long term. Using AI like a library without understanding it has limits; those who understand the internals will last beyond the bubble
- **A contrarian view** Aprameya cited from an Atlassian product leader's podcast: full-time builder roles won't last, and PM and engineering will split again once AI is no longer a novelty
- Satya Nadella was quoted: the future is managing agents, not people
- **Where the room landed:** the next 5–10 years favour the AI builder; after that, it takes production-quality code plus strong product thinking

## Participation and scoring (Deepak)

- Shravan flagged low participation in some groups; **G4 is about 50/50 on engagement**
- **An AI agent summarises each group's activity daily** for Shravan, building trend graphs over four weeks. It tracks:
  - camera on or off
  - words spoken, how often, formal or informal
  - the sentiment of language — negative words such as "fail" put you in the orange category
  - WhatsApp group activity
  - peer feedback scores

### Peer feedback: five scored dimensions

1. Available to the group
2. Uplifting or degrading
3. Participation that engages or disengages others
4. Lives the values when mentors aren't present
5. Transactional or not — worth 6 points; a "no" here scores 0 and pulls the total below 50%

- **Target:** about 85% to stay in good standing for PR and referrals
- **Debarment:** mentor feedback below 3.5 **and** group average below 3.5
- Mid-week feedback is coming, with Shravan tagged on individual feedback
- **Buildathon in 4–5 weeks:** groups reshuffled, at most two people from the current group per new team, Shark Tank-style pitches

## Next steps

- [ ] **Finalise the restaurant category, persona and pain points** by the end of today's session, using the transcripts in Anil's Google Doc as the source of truth
- [ ] **Paste every interview transcript into Anil's Google Doc** — one tab each, raw transcript first, observations below
- [ ] **Bring one proposed solution to tomorrow's call.** The team will judge each on feasibility, viability and monetisation, then pick one to prototype
- [ ] **Homework: find opportunity spaces across the restaurant ecosystem** — end to end, not just ordering; look for value that exists but is underserved
- [ ] **Be more active on WhatsApp and in sessions.** The agent tracks activity daily; low engagement over the next week brings individual flags from Deepak or Aprameya
`,

  "2026-12-03": `
# Choosing the Opportunity: From Decision Intelligence to One Problem

> **Objective:** converge discovery. Pick one opportunity space, one restaurant category and one user-level problem, so that solution design can start tomorrow.

> **Deliverable:** everyone brings **one solution idea** to the 4 December call. **4 December:** pick the solution, write the user journey, design and prototype. **5 December:** PRD, structured solution document and presentation. This week's submission is a **design-heavy, built solution** (Claude Code or Codex); no pricing section is needed.

## Key learnings

1. **Clubbing opportunities is a bet on what moves the business metric.** Aprameya's rule: if one opportunity alone will move the metric, pick it alone. If it won't, bring back sub-opportunities from the same category and bet on them together.
2. **Narrow, then check what is connected.** Sarin challenged the team for re-combining pain points after diverging. Deepak: both routes are valid. The team stepped back once to see what is interconnected, then cut what is not needed now.
3. **Users give you observations; going deeper is your job.** A diner may say "technology isn't important", but a pub with 1,000 people and room to serve 250 on a Friday night cannot run without it.
4. **Zoom out on every problem.** Trace how one small failure reaches the guest, the waiter, the kitchen, the owner and the tech vendor. The pattern that keeps repeating is your opportunity; that is how "decision intelligence" got its name.
5. **Rank problems by frequency first.** Then the cognitive or emotional burden, then the influence on the purchase, then whether an alternative already exists.
6. **Separate the observed behaviour from the human problem.** Observed: too many choices. Underneath: the guest cannot predict what will satisfy them before committing money to it.
7. **The opportunity is decision confidence.** To raise confidence you reduce cognitive overload, not the number of options.

## Reading the research scores

Anil's document scores ten opportunity spaces from the primary research, weighted on evidence (how often it came up), pain, paying market and tailwind.

- **Sarin's question:** the document opens with "food first, technology second", yet the top opportunity is "give guests visibility and control after the order". Isn't that a contradiction, and why is food not an opportunity space?
- **Anil:** the opening list is the most striking findings in the order the questions were asked, not a ranking. The scored table is the ranking
- Anil then consolidated the ten into three, using labels Aprameya had suggested (decision intelligence, collective ordering, adaptive hospitality, demand orchestration, menu intelligence, service allocation):

| Consolidated space | Built from | Note |
|---|---|---|
| **Hospitality across the entry-to-exit journey** | Spaces 1, 3, 6, 7, 8, 10 | Combined score 92, the highest |
| **Menu decision intelligence** | Spaces 2 and 5 | |
| **Collective ordering and coordination** | The rest | |

- **Abhinav and Keerthi:** menu intelligence and visibility after ordering both sit inside decision intelligence. A guest who knows a dish takes 10 minutes waits without anxiety
- **Sonam:** decision intelligence does not leave ordering out. Guests with a QR menu still ask the waiter what is most reordered and whether it is spicy. An estimated time shown while ordering makes the decision better too

## The debate: should opportunity spaces be clubbed?

**Sarin's position**

- After diverging to find every pain point, the team should converge on **one** that truly hurts, and put its whole attention there
- Combining ten into three reverses that, and a combined score should not decide the choice
- A single problem ships faster and gets customer feedback sooner; adjacent problems carry thin evidence

**Deepak's answer**

- Both are right. The team looked wide, went deep, and found that restaurant problems are interconnected: solve the menu and you touch the kitchen POS
- Clubbing here is one step back to see those links. The team will still go forward with one, and exclude what does not belong (for example "simple tools for small teams")
- A PRD has to stand on its own for a reader who was not on the calls. "Visibility after ordering" must say visible **to whom, where and how**. Last week's PRDs lost marks for missing pieces that only made sense on the call
- **In the real world:** for an MVP, know what else lies in the space, because an investor will ask why the same product is not solving four connected things. In a large company a PM must club, because only large markets get funded

**Aprameya's answer: business outcome and product outcome**

- A business outcome (say, revenue) moves only when a product change shifts user behaviour
- **If picking point one alone moves the business metric, do it.** That is the bet
- If it will not, add sub-opportunities from the same category, including ones cut during prioritisation
- These are not adjacent problems; they belong to the same category as the validated bet

Deepak offered to continue with Sarin on a separate call so the group could move on, and then ran the rest of the session **Sarin's way**: category first, then narrowing step by step.

## How mentors spot the pattern

Anil asked how to get there unaided: nobody used the words "decision intelligence" until Aprameya did, and the team then mapped its findings onto them.

- **Repetition.** Aprameya has solved roughly 250–300 problem statements across 6–8 categories. Deepak: it is buildable in about 25 cases, not 250
- **Zoom out and make the connections.** One failed QR order hurts the tech partner, the restaurant, the guest's feedback, the waiter and eventually the owner
- **Mentors come prepared.** Deepak spends 20–25 minutes on the problem with Claude before each call. The brain supplies the patterns; the AI turns them into a name. He and Aprameya reached the same phrase because they asked similar questions
- Aprameya will share two Claude skills that question your document until you and Claude agree: one for solution and interaction-design specs, one for product documents

### Ambiguity is normal

Deepak, to those who were quiet: a conclusion that changes fifteen minutes later is what real problem-finding looks like, and founders live with it daily for years. If you feel lost, say so in the group or privately.

## Category: casual dining

| Attribute | Decision |
|---|---|
| **Category** | Casual dining, 49% of the market by size |
| **Spend** | About ₹500–1,000 per person |
| **Example** | Dhaba 1947, Bangalore |
| **Alcohol** | Included. One more workflow, not a different product |
| **Capacity** | About 200 guests, roughly 40 tables |

- **Why alcohol matters:** behaviour changes. A family restaurant at 10:30 PM is predictable and wraps up in an hour. Where alcohol is served, a failed QR code can turn into a security problem, which the owner will weigh when buying
- **Sonam:** excluding alcohol limits scale. **Abhinav:** resto bars in Pune and Mumbai are casual dining with liquor, and families go there, often to a separate family section. Deepak: the data supports it, so don't limit
- **Why 200 and not 50–75:** a restaurant needs volume before it adopts a tech system. Write the reason into the PRD
- **Aprameya:** these products price per seat, among other factors such as QR scans. **Deepak:** every installation is customised per restaurant (Petpooja-type software); there is no one-size-fits-all

## Opportunity spaces within casual dining

1. **Order management:** the right order to the right table when the room is full
2. **Decision intelligence:** helping guests order what is more to their liking, a little faster, with the taste they expect
3. **Staff behaviour** (what the team called hospitality): not feeling left out in a crowd
4. **Decision fatigue:** nobody at the table knows what to eat

- "A better-looking menu" is a **solution** inside space 2, not a space of its own
- **Sonam:** the brief says we are not asked to build a prettier QR menu. Deepak: that constrains the solution space. In the problem space anything can be examined, and the answer may be to remove the menu altogether
- An opportunity space should cover several problems and make sense for **business, product and systems**
- **Chosen: decision intelligence**

### Objective

> Help different users, individuals and groups, make decisions by solving coordination for them.

### Why people come to casual dining

In luxury dining the core intent is recognition and exclusivity. In casual dining the team listed:

- Speed and accuracy
- Convenience, and quick food at a reasonable price
- Inclusive, shared time: groups with different needs, social interaction, shared ambience
- Food and taste
- Familiarity and status: Deepak's father visits the same old Bangalore restaurant every year and has known the owner for about 40 years
- Occasions such as birthdays

**Takeaway:** even in casual dining people come for an experience, not only food. That is what separates it from QSR.

## Narrowing inside decision intelligence

What could "decision" cover, end to end?

| Sub-opportunity | What it means |
|---|---|
| **Faster decisions** | Less time deciding what to order, less anxious waiting |
| **Customer confidence** | The guest understands the menu; fixes information asymmetry |
| **Group ordering** | Many people, many preferences, reaching consensus |
| **Payment** | Who pays and how to split |
| **Staff intelligence** | Waiters serve many tables and may not grasp what a guest wants; resource allocation, crowd and waitlist management |
| **Kitchen decisions** | What the chef prepares, and in what quantity |
| **Information loss at peak hour** | 200 seated, 50 waiting, the same staff: information drops at every handoff. Coordination belongs here |
| **Inventory** | With enough data, prepare to demand and cut wastage (Sarin) |

- **Sarin:** peak-hour data is the easiest thing to sell to a business, though he flagged it as personal bias
- **Abhinav:** staff intelligence, because trained staff can handle coordination, information loss and payment
- **Captains** already hold the menu knowledge in many restaurants (Abhinav). Deepak: write everything down first, eliminate later
- You can build for the busy hour alone; you need not build for the whole day

### Ideas raised (parked as solutions)

Deepak stopped the group more than once: these are solutions, and the team was still in the problem space.

- **Food passport:** a personal food database, as fitness apps keep your macros, shared with any restaurant in one tap so the menu reorders itself for the table (Deepak)
- **Random pick or swipe:** Netflix's "play something" idea applied to food; swipe left and right on dishes (Anil)
- **Heat or infrared sensors** that count people without cameras, to predict peak hours and table occupancy; already a business abroad, where photographing guests is a legal risk (Sarin)
- **Batch pricing:** like Bar Stock Exchange, discount the next orders of a dish the kitchen is already cooking in volume (Abhinav)
- **Order status and ETA,** Swiggy-style, from the average time per dish and visible to guest and kitchen (Sonam, Keerthi)
- **Visit history:** suggestions from past orders, group size and budget, with no form to fill (Abhinav). Objection: next time the group is different
- **Near-expiry discounts,** as supermarkets do with marinated meat (Anil). Risk: the restaurant's reputation
- **Sarin's caution:** collecting preferences is the friction point. A hungry guest will not fill in a form

## The user-level problems

Sarin pulled the group back: the question is where guests find it hard to decide, because that is what the data supports.

1. **Too many choices:** browsing 100 items causes fatigue
2. **Not knowing if the taste will match**
3. **Playing it safe:** ordering the familiar dish to avoid wasting money
4. **No clarity** on portion size, quantity, ingredients or calories
5. **Group decisions:** suppressing your own choice, or everyone saying "I'm fine with anything"
6. **Mood** changes what you want

**Chosen (proposed by Sarin, backed by Deepak and Keerthi):**

> Uncertainty about what I, or my group, will enjoy from this menu.

It is frequent, the burden is high, it weighs heavily on the purchase, and it is unmet. Get it right and the guest trusts the restaurant.

## From observed behaviour to opportunity

| Step | Finding |
|---|---|
| **Observed behaviour** | Abundance: too many choices |
| **Human problem** | Cannot predict what will satisfy mind, heart and stomach before committing to a choice |
| **Effect** | Cognitive overload |
| **What people do** | Order the familiar dish; ask each other (overload becomes collective); resist unfamiliar choices because money is at stake |
| **Opportunity** | Increase decision confidence by reducing cognitive overload |

- Most people will not spend first and think later; the exception is the "experiencer" persona
- **Keerthi:** would we get here alone, without the questions? **Deepak:** repetition. Use the same mental models for eight weeks

### Deepak's reading habit: one hour a day

1. Evolutionary biology
2. Fundamentals of neuroscience, psychology and philosophy
3. Basics of human behaviour: attention and how the mind works
4. What is happening in product: Product Hunt, model updates
5. Physics, if you can face the maths

Ask ChatGPT to teach you daily as if you were a 15-year-old beginner. The difference shows in two months.

## Preparing the solution

- **Design-heavy is more than UI.** The information matters as much: if deciding takes longer with your app, it has failed
- **Think beyond the screen.** Interfaces include graphical, terminal, voice, API and command line. A guest will use graphical or voice, so why design only graphical? Voice options: ElevenLabs, Fish Audio, or models through OpenRouter
- **Think agentic,** and watch Deepak's five videos on interfaces. Nobody had
- **Consider gamification.** Food and games go together; a gamified menu lets a table play together and points to retro, sticker-pop design choices
- A first prototype was already started during the call from the transcript: "find my dishes", matches, a taster option and portions
- Deepak will walk through useful websites and skills tomorrow

### Rules for tomorrow

- Bring **one** idea each. Ten minutes to choose
- Don't expect your idea to be selected; it is not "your" solution
- **The only negative vote you may cast is against your own idea**
- **Nothing reopens.** Sohan, Himanshi and Osho missed the call: they read the document first and get 15 minutes of explanation

## Next steps

- [ ] **Bring one solution idea to the 4 December call,** for the problem "uncertainty about what I or my group will enjoy"
- [ ] **Absent members read the shared document before the call;** the group briefs them in 15 minutes
- [ ] **4 December:** finalise the solution, write the user journey, design, build the prototype
- [ ] **5 December:** PRD, structured solution document and presentation, due 11:59 PM IST
- [ ] **Write the category definition into the PRD:** casual dining, alcohol included, about 200 guests, and why
- [ ] **Deepak or Aprameya to call Sarin** on clubbing opportunity spaces
- [ ] **Deepak to share his list of websites and tools** (OpenRouter and others)
- [ ] **Watch Deepak's five videos on interfaces**
`,

  "2026-12-04": `
# From the User Journey to the Food Passport

> **Objective:** lay out the dine-in journey as a list of jobs, pick the one problem to solve, and agree on a single solution so the team can split the work.

> **Deliverable:** three things due on **5 December**: the built solution, the PRD and the presentation. **Sohan** leads the solution (with Osho, Anil and Keerthi), **Abhinav** leads the PRD, **Vikas** leads the presentation and skit with Sarin supporting.

## Key learnings

1. **A user journey lists the jobs, not the medium.** Whether the menu is paper or digital does not matter yet. You write down what people do, then decide which steps your solution covers and how each interaction works.
2. **Ordering is a loop.** Order, wait, eat, order again. It ends only when the group agrees it is done.
3. **The user and the buyer are different people.** The guest uses the product; the restaurant pays for it. That is why seating, which is the restaurant's job, stays out.
4. **Write the journey for the problem you scoped, not for the whole visit.** Deepak: the full restaurant journey was day one. Redoing it is repeated work when the team has already narrowed to group decisions.
5. **A fix for decision fatigue must not add a decision.** Asking guests for their favourite foods is a choice. Offering the product beside the QR code and the paper menu is a third choice. Product design is removing friction; UI is only part of it.
6. **The solution must be the obvious replacement,** for the restaurant, the guest and the waiter alike.
7. **Think first, then give it to AI.** AI is a thinking partner, not a substitute for thinking. Connecting dots, nuance and systems thinking are still yours.

## Mapping the journey (Aprameya)

Aprameya had the team write out every step of a group meal, with no solution in mind.

1. Enter the restaurant
2. Find seating
3. Menu discovery: physical or digital
4. **Food discovery and first order placement**
   - Read the menu
   - Pass the menu to others
   - Ask everyone for preferences and agree on common choices
   - Finalise the items
   - Place the order
   - Confirm that the correct order was placed
5. Wait for the food
6. Start eating
7. **Second order placement:** the same sub-steps again
8. Wait, eat, and repeat
9. Get the group's consensus to stop the ordering loop
10. Ask for the bill
11. Wait for the bill
12. Verify the ordered items on the bill
13. Pay the bill
14. Leave

- **Sarin:** desserts and drinks are ordered after the main course, not at the start. That is why step 4 became "first order placement": the first order need not hold everything
- Waiting belongs after the order, not inside food discovery
- Edge cases, such as over-ordering, were set aside for later

## Choosing the problem

The candidates came from yesterday's list. One correction: "too many choices" does not need a menu of hundreds. Browsing the available items is tiring in itself.

| Who | Pick | Why |
|---|---|---|
| **Rohit** | The menu experience | The journey starts at the menu, so improve it first |
| **Keerthi** | Group decisions | With friends, agreeing on the order takes the most time |
| **Abhinav** | Too many choices | Twenty kinds of paneer on one menu; show the most preferred items |
| **Anil** | Group decisions plus portion clarity | Groups over-order or under-order because nobody knows the quantities |
| **Vikas** | Group decisions | Chaotic, and the waiting gaps could be filled with something engaging |
| **Sarin** | Group decisions | |
| **Sohan** | Clarity on portion size | Every restaurant differs, so you always ask the waiter if one curry feeds two |
| **Osho** | Waiting time | The biggest impact: it wastes many people's time at once |

**Chosen: group decisions** (suppressing your own choice, or everyone saying "I'm fine with anything").

- **Aprameya:** the wait for food is by design when a group orders more. Cutting it needs kitchen efficiency, which is out of scope
- **Who pays the bill** also belongs to the group problem (Rohit)
- Everyone drops the bias for their own pick and works on the chosen problem

### Which steps belong to the problem?

| Step | In or out | Reason |
|---|---|---|
| **Seating** | Out | A guest just says "we are five"; finding the table is the restaurant's job. Sohan: seating choice matters in fine dining, not in casual dining |
| **Menu discovery** | Out | Paper or digital is the restaurant's choice, not a group decision |
| **Read and pass the menu** | In | People say "I'm fine with anything" when they cannot see the menu (Keerthi) |
| **Ask for preferences, finalise** | In | Finalising is itself a loop of decisions |

**Sohan's observation:** the prototypes follow two different approaches, and the team must choose a direction.

- **Pick from the menu** (Anil, Abhinav, Sonam): order butter chicken, get butter chicken
- **Describe what you want** (Sarin): "a buttery chicken gravy" is matched against the menu by likelihood, like prompt search on Amazon or Swiggy. The dish still comes from the menu

## Deepak's redirect

Deepak rejoined and stopped the exercise.

- The team had already decided to solve group decisions. The journey on screen was that of one person entering a restaurant, which is day one's work
- **Either write the journey for the group decision, or go straight to solutions.** With 90% of the discovery done, he chose solutions
- Designs should have been finished by now

## The solutions on the table

### Sarin's prototype

Two paths, "find your dishes" or "talk about it". It asks a few questions, names the guest's taste and recommends dishes, also drawing on Google reviews.

Deepak's feedback:

- **Remove the questions.** Asking for favourite foods makes the guest choose, which is the fatigue being solved
- **Start a table session:** guests tap their phones together, the taste profiles combine, and recommendations follow
- Build the profile from existing order data instead of asking
- Work on the design

**Sarin's questions**

- *Where does a stranger's data come from?* Deepak: that is the funnel you have to build. The demo can show the end state
- *What if I always eat noodles and the restaurant has none?* You take the next best option. A recommender shows nearby tastes, as Instagram shows nutrition and running reels to someone who follows fitness

### Anil's swipe prototype

- The menu is shortlisted to 15–20 dishes per person; each guest swipes, and matches become the order
- **Quantities are now smarter:** four people agreeing on a drink means four drinks; a curry that serves two means two for four people
- Anil felt Sarin's version needs too many clicks and his own struggles with large groups. Deepak: group size is an engineering problem; what you must show is how a group uses it. **Combine the two**

### Abhinav's taste graph

Guests are seated, each gets a food ID, the table's taste graph is built, and dishes are shown with a match percentage.

Deepak's feedback: the idea is good, but the design looked "spiritual". Too much text; fix the colours, fonts and micro-animations. Do not show the guest a graph. A notification asking "match with the people near you?" is enough.

### Where does the product sit?

Anil proposed offering it beside the QR menu: full menu or the easier, gamified view.

- **Deepak: that will be very hard.** Half the guests choose paper and half choose QR. A third option gives people a decision to make before they have ordered anything
- Cafés with no paper menu exist, but casual dining serves all ages
- **Two routes:** the passport idea made larger than life, or an app the restaurant provides where scanning lands you straight in it, with the paper menu kept for special cases and an incentive not to use it

## The food passport

**The vision:** a personal taste graph for everyone on the planet. Deepak called it "Obsidian for food" and compared it with Spotify's graph of music preferences.

- **Portable taste identity:** each person carries a food profile that a participating restaurant can read with consent
- **It records why you enjoyed something,** not only what you ordered: flavour, spice, sweetness, richness, texture, cuisine, ingredients, appetite for new things, spend, restrictions and allergies
- **At the table:** guests tap their phones on an NFC device. First-time and returning guests are handled differently
- **Collective taste graph:** individual profiles combine while respecting dietary constraints
- **Output:** a personalised menu with individual picks, shared dishes and curated combinations
- **What the restaurant gains:** personalised hospitality at scale, relevant recommendations instead of generic bestsellers, less ordering uncertainty, less staff intervention, more repeat visits
- **The long-term advantage** is the understanding of individual and group taste across restaurants, not the ordering interface

Deepak produced this in two minutes from one prompt containing the call's conversation and the four ideas. **The team agreed that all four combine into one solution:** the passport and the graph are the data, and the swipe is how a first-time guest's taste is captured.

- **Anil:** a collaborative recommender is simpler. Cluster guests by the dishes they order; if two people share a cluster, recommend what one has tried and the other has not. Deepak: add it as a feature
- **Osho:** for the MVP, a tasting menu could build the profile, and the product can be sold to many restaurants
- **Show the big vision in the presentation and the first step in the product.** Roadmaps come in week 7

### Data and privacy

- **Osho** raised the new data protection laws
- **Deepak:** take consent, and keep the profile anonymous: a unique ID, gender, a rough age, allergies and preferences, with no name or date of birth. Food data carries less risk than fintech or health data, where credit and insurance are at stake
- **Sourcing:** the Zomato and Swiggy MCPs are built around delivery and location, and will not export order history (Anil). Order emails in Gmail can be read by an agent instead

### Sarin's passport prototype

Built during the call from Deepak's prompt:

1. Pulls data from Zomato, Swiggy and Gmail
2. Builds the passport and shows the taste profile
3. The guest scans at the table
4. Chooses the full menu or the passport
5. Shows the table's graph and a label such as "smoky seeker"
6. Shows the table's order, then each person's share
7. Sends to the kitchen

- **Deepak:** the understanding is good. Cut the steps and work on the UI
- **Sohan:** guests will not understand a graph. Make it visual
- **Keerthi:** is the result a fixed order, or a filtered menu to choose from? A menu to choose from is safer
- **Sarin's open question:** what makes a guest install or tap the passport? It needs an incentive, and that costs money. Deepak: you will be asked this, and the team has to answer it
- Sarin also proposed a group game for the wait after ordering

## Design direction

- **Dark theme, modern, Gen Z,** a mix of premium and playful
- **References:** CRED for premium, Playful (a New York events app) for playful, Duolingo for gamification. Duolingo's strength is its grasp of human psychology, not its UI
- **Where to look:** Dribbble, Behance, Mobbin
- **Micro-animations** with three.js, and sound effects
- Use Claude's design skill when building

## Deepak's advice

- **Take notes by hand.** Note-takers miss context, and writing it yourself is what makes it stick. Do not delegate your learning to AI
- **Why his AI output is better** (Sohan asked): memory plus prompt. Chat history is switched on and he dislikes answers he does not want, so it has learned what he expects
- **Ambiguity is the training.** Repeat this for seven more weeks and the dots start to connect in the eighth
- Weeks get harder from here; week 3 is tougher than week 2. Every group is at the same stage
- Mentors stepped in again this week. Next week the team does it alone

## Who does what

| Workstream | Lead | With |
|---|---|---|
| **Solution** | Sohan (this week's second builder) | Osho, Anil, Keerthi. Sarin walks them through the build |
| **PRD** | Abhinav | |
| **Presentation and skit** | Vikas | Sarin |

- Osho leads the solution next week; roles swap every week
- The group is two people down: Shiva Priya has moved out of the group and Himanshi is busy with work
- Deepak and Aprameya will both be on and off on 5 December

## Next steps

- [ ] **Build the food passport prototype** (Sohan with Osho, Anil and Keerthi): fewer steps, no graph shown to the guest, dark and playful design, micro-animations
- [ ] **Sarin to walk the solution team through the build** in a 15–20 minute call
- [ ] **Write and submit the PRD** (Abhinav)
- [ ] **Prepare the presentation and skit** (Vikas, with Sarin): the big vision first, then the first step
- [ ] **Answer the adoption question:** why would a guest create or tap a passport, and what is the incentive?
- [ ] **Divide the remaining team** across the three workstreams
- [ ] **Deepak to share his generated solution document** with the group
`,
  "2026-12-07": `
# Retro on Our Process, and Where AI Fits

> **Objective:** look back at how the team went from problem to solution in the first two case studies, agree on the principles that stay fixed, learn where AI belongs in each step, and start the creator economy case study with a process of the team's own.

> **Deliverable:** the team designs its own way of working this week. Deepak: "This week we are just going to evaluate you on this." Primary research is to be done by **Wednesday**, with the results discussed on Wednesday night.

## Key learnings

1. **The approach changes; the principles do not.** Each case study asks for something different, so the steps change. The three fundamentals are always **problem selection, scope discipline and behavioural proof**.
2. **Every step needs an objective that feeds the next.** What you take from problem discovery goes into ecosystem mapping, and from there into persona discovery. The leading metric of one step becomes the lagging metric of the next.
3. **Look for existing effort, not what users say.** Someone who has the problem badly enough is already spending time, money or a workaround on it. Users "will say anything"; find the underlying problem.
4. **Sell an outcome, not a list of features.** Find the one moment the user feels the value and ask how fast you can get them there.
5. **Your real competitor is the current habit.** Netflix's biggest competitor is sleep: free and familiar. Ask why anyone would switch.
6. **Use the Eisenhower matrix to split work between you and AI.** Judgement stays human, legwork goes to AI, and anything neither urgent nor important is dropped.
7. **Agentic discovery still needs real interviews.** Without at least 40–50 user conversations, AI will lead you into bias.
8. **Talk, don't survey.** Written answers are considered and polished; people open up in conversation.

## Before the session (Deepak)

Deepak opened with a few announcements before leaving the team to work.

- **If you feel directionless, come and ask questions.** Otherwise the mentors will not tell you whether you are going right or wrong, this week or the next two. Figure it out
- **Individual projects are coming soon.** This week is a group week, and next week might be one too. Then:
  - **First individual week:** everyone works on the same case study but arrives at their own problem statement and builds their own solution. You still join the calls to discuss what you are solving and help each other
  - **The week after:** fully individual. Mentors will not help; only your groupmates will. Ask Anil how he builds, deploys or uses the terminal, Sohan about distribution, and Keerthi, Himanshi, Sonam, Vikas or Rohit about discovery and talking to users
  - **After that,** the groups change
- **Sundays** (Anil asked): the group still picks only one case study to present, but every case study goes to Deepak and Aprameya for evaluation and then on to Shravan
- **Interview transcripts carry marks.** Deepak has still not received the individual lists by email. Make a sheet of everyone you spoke to and email it
- **Three things matter most for a PM, even in the agentic era:** how well you speak to users, how well you rally a team, and how quickly you see what is worth solving and build it. Technical and systems knowledge is secondary

**Anil's question:** people from the wider cohort have asked him for calls on how he writes his LinkedIn posts. Is it fine to help? Deepak: yes, absolutely. People can see his posts working, which builds credibility within the same batch. Speak to as many as you can. Any relationship has two parts: respecting the person as a human, and respecting the work they do as an operator. The second is already happening for Anil; make sure the first does too.

## The team's retro

The team had about 25 minutes to write down the process it followed over the last two weeks, before the mentors returned.

- Shravan's general feedback on last week's submissions was mostly about participation: **only about 50% of people are active**. He did not say who
- Keerthi: the team went round in circles last week, so this is a retro. Keep what works and change what does not, since this week the team works alone
- Sonam shared a notepad and wrote the steps down, checking them against the problem-to-solution document Deepak had shared

### The steps, as reconstructed

| # | Step | What it involved |
|---|---|---|
| 1 | **Read the case study and highlight keywords** | Always the first step |
| 2 | **Define the keywords** | Split into groups, write your own understanding from first principles, merge into one common understanding |
| 3 | **Inception questions** (strategic alignment) | What has fundamentally changed? Why does the change matter? Why is this ecosystem worth investigating? Also why apartments grow, what a restaurant or casual dining is (Sohan) |
| 4 | **Pick the market** | Which geography, which market, which year. Last week this led to casual dining; the first week to medium-sized apartments |
| 5 | **Ecosystem and stakeholder mapping** | Who the actors are, why they exist, their relationships and motivations, who creates value, market size and geography |
| 6 | **Primary research** | User interviews |
| 7 | **Secondary research and triangulation** | Find patterns across interviews and back them with secondary evidence to reach unmet needs |
| 8 | **List and rank the opportunity spaces** | Frequency, depth, effort, impact and ROI |
| 9 | **Persona and segmentation** | Decide whom to solve for and what to solve |
| 10 | **Final problem articulation** | Also the hypothesis the solution is built on |
| 11 | **Diverge on solutions** | Competitor analysis happens here |

- **The diamond shape:** the team noticed it had diverged and converged more than once, as in a double diamond, with a lot of back and forth in the first week
- **Ranking without numbers:** the team placed opportunities in quadrants, everyone voted, and the votes were averaged. Sonam: "We just used our common sense that time"
- **Persona timing:** Anil thought it could run in parallel with stakeholder mapping. Sonam placed it after the opportunity space, as in Shravan's class: problem identification, opportunity space, then market sizing, segmentation and personas
- **Competitors** came up early, when asking why a problem still exists despite existing products, but formal competitor analysis belongs to the solution stage, once you know what you are building against
- **Osho's two LLMs** debating the PRD section by section happened at the PRD stage, at the very end
- The first week's chosen opportunity was **unrealised collective value**
- **Power user versus payer:** the person the product serves is not necessarily the one who pays
- Someone joked that the opportunity space was never really found by the team: Deepak "hijacks" it every time, like a genie telling them what to do next
- Anil suggested checking the final list against Sarin's playbook

### What changed between the two weeks

| | Week 1 (apartments) | Week 2 (restaurants) |
|---|---|---|
| **Brief** | Open: a high-level problem about the apartment ecosystem | Focused: a customer journey was given |
| **Boundary** | The team had to find what to solve | Aprameya set a mandate to stay within the journey, from the diner arriving to leaving (Rohit) |
| **Research order** | Primary research first, then narrowing down | Secondary research and narrowing first, then primary (Sonam) |

Rohit felt the narrower brief helped, because everyone was thinking along the same line.

**Proposed order for this week:** primary research first, then secondary, then a second round of primary research with sharper questions once the problem and stakeholders are narrowed. Sonam noted this matches what Shravan taught. The concern raised was time.

### Ecosystem or dimension?

Someone asked what the difference is, since they had been treating the two as the same.

- **Ecosystem** is the umbrella: the stakeholders, the relationships between them, and the procedures and processes that exist
- **Dimensions** are the angles you look at it from, such as economic or operational. Anil's first-week list: demand, infrastructure, consumption, labour, trust, information, identity, resources

## Two-minute summaries

When Deepak and Aprameya rejoined, Deepak said everything would be time-limited from now on: two minutes each on the process, what you learned, what to improve and what felt unnecessary.

**Anil** walked through the flow: mark keywords to understand the case, which shapes the ecosystem and the inception questions (what a restaurant is; how apartments in Tier 1 and Tier 2 cities changed over 20 years); diverge on the ecosystem, dimensions and possible stakeholders; talk to users to find where the real pain is; club that with secondary research to find opportunity spaces; then competitor analysis, friction, reach, impact, value and ROI to size the opportunity; then the final problem articulation and the MVP.

Deepak then asked for the three most critical things.

| Who | Three critical things |
|---|---|
| **Vikas** | Understand exactly what the problem is; talk to many users about why; align the team on the problems and converge |
| **Sonam** | Agreed with Vikas |
| **Another member** | An overarching layer: why the change matters and why the ecosystem is worth investigating |
| **Anil** | Go to first principles, as with what a gated society is and why it exists; that is where unmet needs show up |
| **Keerthi** | Setting boundaries. Without a focus on what to look at, the team wanders (booking restaurants, finding restaurants) |
| **Rohit** | Same flow both weeks: keywords, a common definition, diverge and converge to unmet needs and an opportunity space, then the solution. But week 2's brief was focused, so the team dug deeper within a boundary |
| **Himanshi** | Understand the ecosystem and ask why the problem exists; primary and secondary research with stakeholders mapped; back it all with evidence before the solution |

## Deepak's three fundamentals

Taking Rohit's point: each case study asks for something different, so the approach changes. The fundamental principles never do. Write them down:

1. **Problem selection**
2. **Scope discipline**
3. **Behavioural proof**

Last week the team did not follow the week-one process, and this week will be different again. You do not need to follow a fixed list of steps, but **when moving from one step to the next, know the objective of the step you are leaving.** The approach is up to you; the mental model is common sense.

### Leading metrics become lagging metrics

Anil asked what this meant. Deepak used two examples:

- **The gym:** you cannot bench press your body weight on day one. You start at 10 kg, and only when you can manage the reps does your trainer move you to 20 kg
- **Walking:** take on 20,000 steps a day and you might manage three days before it falls apart. Start at 5,000 instead. You might learn that 5,000 in one go does not work, but five walks of 1,000 do. Take that learning to 10,000, where you might find the problem is your shoes
- **Every milestone has an objective that is usable at the next one.** In problem discovery, the first objective is a common meaning: if asked "what is a society?", everyone should give the same answer
- **Set the right objectives first.** Have one outcome metric; without it you cannot know your input metrics

### Three questions to ask yourself

**1. Who has this problem badly enough to already be doing something about it?**

- You are a PM and a builder, not a salesperson, marketer, BA or project manager. Your first duty is to be user-focused
- Find the **existing effort**: time, money or a workaround. Gather the strongest proof that the pain is real
- **Not what users say.** They do not know what they want. Example: a diner says they will not share their phone number with a restaurant. Would they share their email? No. The problem is not the phone number; it is **privacy**, the fear that the data will leak or be used against them, mostly over money, time or being bothered. Always look for the underlying factor

**2. What is the one moment they feel the value, and how fast can you take them there?**

- The product should be an outcome, something the user achieves. A list of features will not bring users back
- That is why discovery solves for the most frequent issue

**3. Why would a user switch from what they do now to your product?**

- This is not only about rival products. Netflix's largest competitor (answers from the room: other apps, cable TV, sports) is **sleep**
- Understand the current habit, which is free and familiar, and why anyone would leave it

These three questions are where first principles, second-order effects and Chesterton's fence sit.

## The Eisenhower matrix

Deepak's new mental model for the day. Sonam described it: a two-by-two of impact and urgency, where the urgent and impactful is done now. Anil asked whether it is like RICE. Deepak: no. "RICE is a very shitty framework." **Any framework you cannot use across domains, drop.**

| | Urgent | Not urgent |
|---|---|---|
| **Important** | **Do it now. A 100% human job, never AI:** user interviews, observing behaviour, picking the persona from that, prioritising pain points, defining the user's value moment, deciding what to kill | **Schedule it. Protect your time, but use AI:** persistent agents run the work (Deepak named Hermes and similar tools); for example, review AI output against the raw evidence once the data is in. AI executes, you review |
| **Not important** | **Delegate it to AI:** clustering transcripts, interview guides, secondary research, competitor scans, prototypes, edge cases, test scripts. Copy is the exception: it is important | **Delete it (neglect):** extra features, extra solutions, extra personas, full segmentation in an MVP, eight-dimensional scoring, visual polish |

**Sohan's question:** in B2B, "product sustenance" says a product needs features nobody uses yet, to open a future market. Where do they go? Deepak: delete them for now.

- Example: voice user interfaces are neither important nor urgent for the AI labs today, so they are not pushing them, even though graphical interfaces will die soon. Being early gains nothing
- **It is not a backlog either.** A backlog is scheduling. You do not touch it until it becomes critical for the business

## Where to use AI at each step

Deepak asked the team to go through its own steps and say where AI helps, since this week they design a new workflow.

| Step | Use AI for | Watch out |
|---|---|---|
| **Framing the problem** (definitions, common understanding) | Definitions alongside your own comprehension; combining everyone's understanding; above all, **testing your assumptions**. "AI is good at it" | In the first case study AI returned dictionary meanings. Understand what it gives you and ask it the right questions |
| **Ecosystem mapping** | Brainstorming; secondary research; running interview transcripts to find common patterns semantically, read between the lines, flag biases and contradictions, and cluster insights | Doing it yourself trains your brain to see the pattern without AI |
| **Opportunity space** | TAM, SAM and SOM from secondary research. Pull data from research houses, media houses, labs, Reddit and product reviews, feed it to Claude and find clusters. Generate structured value propositions and dimensions (trust and governance, from the apartments case) | "Use AI very smartly" |
| **Hypothesis and scope** | Building the scope from all your data | Only works with enough interviews. Fewer than 40–50 leads to bias |
| **Solution** | Delegate the build, with skills such as Grill Me, Spec Me and Wayfinder that Shravan spoke about | AI needs a clear instruction design, which is the PRD: a one-page description of the solution, not the problem |

**This week is agentic discovery and agentic building.** It will save time, but only on top of real conversations.

### Forms versus interviews

**Anil** shared advice from a friend doing a PhD in economics: combine qualitative interviews (8–10 people in person) with a quantitative Google form (20–50 people) as a multiplier. With only five or six days, how else do you reach enough people?

- **Deepak:** that works for research, which is institution-funded. It does not work for building, where you or your company pays and you can be fired
- Example: the descriptive answers the cohort gave on the pre-cohort form and on a recent test link. **90% of it was not useful**
- Once people write, they start thinking, which brings bias, and written answers come out polished. In conversation you have ways to draw things out
- Other groups are sending forms. Try it if you want, but his experience says it leads discovery astray

### Go wide, then narrow, then interview again

1. Go wide on personas and opportunity areas, then sub-opportunity areas, then specific personas
2. Restaurant example: decision-making, then group decision-making, then the group of guests. The restaurant itself had three personas (waiters, kitchen, guests), and the team picked one
3. The first round of interviews is high-level: one or two people each, about 20 across the group
4. **Once the persona is final, interview again: at least four or five people per person.** That gives a concrete grasp of the pain points, and it is why a week is enough
5. Pick one prioritised pain point and build an **end-to-end solution, meaning one journey**

**Shravan's question last week** about pulling data from Swiggy and Zomato is the example. With one journey, the team would have focused on why Swiggy, Zomato and the restaurant would share data, what is in it for the user, how they arrive, which feature they tap first and what comes next. **Plan incentives at every step of the journey.** That is how solutions are built.

## Builders and the new case study

- **Builders of the week:** Sonam (first) and Anil (second). Anil had hoped for a break from presenting; Deepak said the builders can swap roles and know their responsibilities
- **Mentors are now critics.** They step in only for a behavioural issue, an engagement issue, or a discovery or solution issue where the team can do more, in which case they will ask for it to be redone
- **Both builders are responsible** for making sure everyone participates and the output is the best it can be

**This week's case study is the creator economy.**

- **Sonam:** unlike the last two cases, not just anyone is a user. Access to creators is limited. Deepak: that is why it is hard. Lean more on secondary data, but reach out to creators and people with a brand on LinkedIn. People rarely say no when an interview makes them feel important. Be more creative this time
- Asked whether he and Shravan count as creators, Deepak was not sure Shravan would be up for it, but the team can ask him questions
- **Vikas:** can brands that work with creators be interviewed too? Deepak: yes. The whole ecosystem is open: creators, consumers, brands, platforms, service providers and the products that help creators make content. Speak to as many as you can first

## After the mentors left

- **Finding interviewees:** Anil asked who has well-known contacts on Instagram or YouTube. Few do, but most cities have plenty of aspiring creators who might respond. Anil also pointed to the other side: the consumers who get influenced
- **Roles still open:** the PRD and presentation owners were not assigned. Someone suggested Anil present, then lead and delegate; Anil did not want to present two weeks in a row
- **Plan:** cover the first steps today (highlight keywords, define them, reach a common understanding of the problem statement). Primary research done by Wednesday, discussed on Wednesday night
- **Anil's keyword document:** he gave Claude Deepak's sheet and the case study, and it picked out terms by repetition and relevance, each with a definition and a first-principles explanation. He is turning the sheet into a skill to automate part of the process, and sent everyone edit access by email
- One member had already researched how India's creator economy evolved, as Aprameya suggested, and will share the artifact
- **Attendance:** Osho and Sarin were missing (Sarin was held up at work). The group is now 10; it was 11 before Priya left
- **Community:** a cohort meetup is planned in Bangalore, probably next week or the week after; alumni organise their own in other cities. A retreat is being planned, possibly larger this time, with Rethink's fund covering 50%

The session ended as the team started on the question of what exactly falls under "creator economy".

## Next steps

- [ ] **Read the creator economy case study, highlight and define the keywords,** and reach a common understanding of the problem statement (using Anil's Claude-generated keyword document)
- [ ] **Design the team's own process for the week,** keeping problem selection, scope discipline and behavioural proof, with a clear objective for each step
- [ ] **Map the ecosystem:** creators, consumers, brands, platforms, service providers and creator tools
- [ ] **Reach out to creators and brands** on LinkedIn, Instagram and YouTube, including local aspiring creators
- [ ] **Finish primary research by Wednesday** and discuss the results on Wednesday night
- [ ] **Decide the PRD and presentation owners** (builders: Sonam and Anil)
- [ ] **Email Deepak the sheet of everyone you have interviewed,** with transcripts. It carries marks
- [ ] **Share the research on how India's creator economy evolved** with the group
`,
  "2026-12-08": `
# Creator Economy: Setting the Boundary, Then Archetypes and Incentives

> **Objective:** work out what the creator economy is and what has changed, decide how to narrow a very wide problem space, and agree how to research it when creators are hard to reach.

> **Deliverable:** per the case study, a clearly defined and finalised problem statement by **Wednesday**, and the solution must carry a revenue model (Anil, reading the brief).

## Key learnings

1. **The fundamental change is distribution.** Writers once needed a publisher and musicians a studio and distributor. Platforms now give anyone distribution, and cheap data gives consumers near-unlimited content at no extra cost per piece.
2. **Production quality is not what makes creators break out.** Most of the creators the team studied still shoot on a phone. Breakthroughs followed a change of format, persona or language, and usually one viral moment after a long run of consistent posting.
3. **When the people in a problem are many and varied, map the archetypes first.** Otherwise you keep spiralling back to the one type you already know (AJ).
4. **Distribution is what every creator wants; what they do with it is the incentive.** Selling a product, selling a service, pushing a narrative, building a name. Money is one outcome, not the only one.
5. **An unmet incentive for an archetype is an opportunity space, not a pain point.** Find the incentives, map them to archetypes ("map" in product management means match the following), then prioritise by urgency and severity.
6. **Choose a segment with data, not opinion.** Pick the segment where secondary research gives the most information pointing to genuine pain points, and bring data-backed reasons. "Everything comes back to money" is a bias, not evidence.
7. **Do not paste one prompt into Claude and call it research.** Frame one or two fundamental questions after picking a direction, then use Claude as a thinking partner. Apply 5W1H (what, why, where, when, who, how) to every sentence.
8. **Come to the call with the homework done.** Calls are for taking action and deciding, not for open discussion (AJ, relayed by Anil).

## Part 1: late-night session on the creator economy

The transcript opens in the previous night's session, which ran to about 1:40 AM.

### Who counts as a creator?

- **A working definition:** anyone producing consumable content in any format (images, video, podcasts, writing) who has their own distribution and reach, which may or may not be monetised. It can be a person, a group or a media house
- **Anil:** basically anybody who has captured people's attention. Brands come once the attention is large enough
- Influencers usually start as a single face and add a team or production house as they grow. Claude's definition also centred on a single person
- **Sohan** asked whether films count, using Lagaan driving sales of cricket equipment. The group stuck to digital formats
- **Money comes directly and indirectly.** Brands pay creators directly; YouTube pays through ads, which brands fund. Both count

### What has fundamentally changed?

| Who | Point |
|---|---|
| **Sohan** | User behaviour changed. Smartphones were the inflection point: people now read news and watch films on their phones, and the algorithm gave influencers their chance |
| **Keerthi** | Trust: people trust someone like themselves more than a celebrity |
| **Sonam** | **Democratisation of distribution.** A book needed a publisher; a 2001 music video needed a studio and a distributor. Now LinkedIn, Substack, YouTube and Instagram are the distribution. For consumers, cheap data removed the cost per book or cassette that used to make them stop |
| **Sohan** | Or decentralisation: nobody holds absolute power, so a Dhinchak Pooja song can go viral while a star's song flops |
| **Vikas** | A mother sharing her journey can now gather a following that brands collaborate with, where a big film star might not work today |
| **Sonam** | It is a loop: social media grew because it has endless content, and content grew because of social media |
| **Anil** | The emphasis may have moved from the quality of the content to the quality of production, and from quality to attention |

### Setting the boundary

The brief puts no restriction on scope, though it warns against boiling the ocean and invites the team to explore beyond its examples.

- **Rohit:** digital media is wider than social media. OTT platforms, publishing houses and production houses all release content online. He proposed approaching the problem from the **consumer side**, since everyone knows consumers and few know creators
- **Anil:** films are out. The brief's problem space is about coordinating studios, equipment and photographers, which film productions already have sorted. It targets creators who lack this in-house, and the people who supply those services
- **Himanshi:** there are three sides (creators, suppliers of resources, consumers) and the team lacks the time to research all three with random questions. Decide who to solve for first, so the questions are meaningful
- **Sonam:** interview consumers, but do not drop creators. Narrow to one or two formats (video on YouTube or Instagram, or writing on LinkedIn and Substack). Do not forget **small D2C brands**, for whom creating content is a big pain point
- **Sonam's filter: access.** An opportunity area is no use if you cannot reach its people
- **Vikas:** look where brands collaborate with creators and need conversions, since views alone are not enough for a brand. That is where the money is
- **Keerthi:** the PRD should still list every actor and stakeholder, then show why only three or four were chosen. Also consider small-scale suppliers such as photographers and videographers
- Some creators have managers or management companies; Anil has seen "managed by" on pages around 100K followers

**Where it landed:** individual creators, or creators with a team of four or five, rather than studios and production houses. One member made the case with Ramayana: about ₹2,000 crore to make the first part and ₹1,932 crore collected, which alone could be the market for most creators. Films hold large value in small numbers, which is the mismatch worth naming in the PRD. Format stays open (podcasts or video) until the interviews come back.

**Himanshi's question:** does narrowing need evidence in the PRD, or is it opinion? Anil admitted that in practice you decide first and back it later. The team agreed to follow last week's route: secondary research for market size and high-value segments, as with the casual dining figures.

### Finding people to interview

- **Anil's wife** is a micro-influencer: 104 videos, mostly in Malayalam and English, with friends who have videos past 1 million views
- **Anil:** a friend with about 5,000 followers had reels reach 1 million views and got approaches from handbag and sari brands. Creators like her earn about ₹10,000–20,000 a month
- **Keerthi** follows small badminton creators on Instagram and will message them
- **Rohit's** wife's cousin runs a student journalism channel at Allahabad University and covered the NEET protest in Delhi, getting 20,000–30,000 views
- **Anil** emailed Dhruv Rathee's team, without much hope of a reply
- One member is in an alumni group and will post a request there
- Reach out to small creators directly on Instagram: they are often happy to talk
- Post in the larger cohort group for anyone who creates part-time

### Monetisation in the brief

- **Anil:** the brief asks for a revenue model, and says only 8–10% of influencers make money. Does targeting micro-creators fit?
- Reply: then the target may be the 90% who do not. Monetisation is hardest for creators with 15,000–30,000 followers; larger ones get brand deals anyway
- Another member: look at the whole loop, including social media managers, not just creators

### Asides

- **LinkedIn posting:** Anil has automated his posts with an approval email; his quick-commerce delivery charge post reached almost a lakh while his AI and finance posts did not land. Sonam does not want to post anything she does not know well. Keerthi drafts posts and deletes them
- **A RAG demo:** one member showed an "Ask Osho" app inspired by Shravan's Krishna app. Public sources were scraped with Firecrawl, the backend is Python on the Claude API, and the design took cues from Mobbin. Anil asked about rate limits before sharing it widely, and suggested ElevenLabs or a small self-hosted voice model for audio. Running costs could reach about ₹20,000 a month; it is a learning project

## Part 2: the 8 December session

### Status at the start

- Mentors will not participate actively from this week; call them if help is needed. **This week's builders are Anil and Sohan**
- AJ asked the team to keep an attendance list. Sonam recalled that Abhinav, Osho and Sarin missed the previous call. Today Sohan and Rohit were away, and Himanshi and Sarin were joining late
- **Interviews so far (Sonam):** two yeses. A woman who runs supper clubs in Jaipur, and Sonam's fitness trainer, who has about 16K followers
- Abhinav messaged many people with no replies. Keerthi expects about 5 replies per 50 messages and suggested visiting creator or podcast studios

### The ecosystem so far (Anil)

**Actors:** creators, brands, agencies and talent managers, studios, AI tools, live producers, social media platforms, the audience, gear rental places, freelancers, regulators and marketplaces.

**A typical production flow:** plan, find suppliers, coordinate, shoot, deliver, get paid. Payment can come 60 to 120+ days late.

**From news and secondary research:**

- Payment delays of 4–6 months, and shoots cancelled without notice
- Agencies between creator and brand with hidden fees and terms. In one example a brand offers ₹1 lakh for the creator, the studio charges ₹2.5 lakh, and the creator never finds out
- Crew and equipment are found through WhatsApp groups and word of mouth, not dedicated platforms. Only a few well-funded creators keep a full-time crew

### How successful creators broke through

AJ asked in the group chat for a look at successful creators: how they started, what worked and what changed. He also framed the boundary as **underserved creators**: why they stay underserved, unrepresented and unnoticed, and why they cannot make money.

**Abhinav's wife** has posted makeup videos on YouTube for about two years without much growth. Her problems: deciding what content will get views, what to include, and making phone footage clear and audible, including finding a good voiceover.

**Anil's cases:**

| Creator | What happened |
|---|---|
| **Bhuvan Bam** | About 10 million subscribers and still shoots alone on a phone |
| **Dhruv Rathee** | Solo; took off with political commentary |
| **Sharan Hegde** | iPhone only until 15K followers; his viral moment was a skit explaining things as a 10-year-old |
| **Khaby Lame** | Does not speak, still shoots on a phone |
| **Village Cooking Channel** | Eight months of professional recipes with no traction. After a cyclone they cooked village food with no professional angle, and it clicked |
| A musician | Switched from music to satire |

- **Anil's conclusion:** he expected production quality to be the differentiator, but it was not. Everyone had one viral moment. Quality still means clean edits and a proper voiceover, not a studio
- **Abhinav:** these are early movers who started when audiences were organic
- **Downfalls** were behavioural or controversy-driven. Sonam: there is little common to learn from them

**Figures Claude surfaced:**

- Of 32.9 million small YouTube channels, 1.5% reached 1,000 subscribers within a year, and 83% added no videos at all
- Channels that added 52+ videos reached 1,000 subscribers 31% of the time
- At 1,000 subscribers, 89% of channels earn under $20 a month
- Half of creators report burnout (Sonam: this came up in her survey too)
- India has 41.2 million creators, two-thirds outside metros; most get one paid campaign a year, and only a micro-creator doing five campaigns comes close to a salary
- Informal phone videos beat studio recordings for engagement, though professional photos help brand posts
- Parasocial bonds drive influence more than reach
- No data was found on what Indian creators spend on gear, studios and courses, or how many earn it back

**Sonam's proposal:** list 40–50 well-known creators across domains and ask Claude to analyse each timeline (start, inflection point, spike in viewership) and find the patterns.

### The brand side

#### Vikas's company (bicycles and baby products)

1. An **influencer marketer** reaches out to influencers; bigger ones have social media managers. Both sides check each other out
2. The deal covers money, copyright and how often the brand can reuse the content. Small creators often take a **barter deal**: free product instead of money
3. Scripts go back and forth until both agree, then the shoot, then brand feedback
4. For a big launch many micro-influencers post at a set time, and the influencer marketer follows up with each one
5. Fees range from lakhs of rupees to ₹10,000, or just a free bicycle. Finding influencers is manual, with no tools

- **Why micro-influencers:** views from a big influencer did not convert. Splitting ₹1 lakh into five ₹20,000 deals spreads the risk, like holding five stocks instead of one
- Very small creators who approach the brand are offered affiliate deals, paid per conversion
- **Content reuse matters** because much of the sales come from performance marketing, and fresh content avoids fatigue. Many D2C brands rely only on performance marketing: stop it and revenue stops
- Vikas's company has itself been late paying influencers. He will interview his influencer marketer

#### Sonam's company (automobiles)

| Tier | How the brand works with them |
|---|---|
| **1 million+ followers** | Paid deals: upfront on delivery for the biggest names, or a standing contract with a budget for a quarter or a year |
| **About 50K–80K** | Paid, but tied to content performance; the brand checks the content and often supplies the script |
| **Micro-influencers** | Handled by regional marketing teams: goodies, reshares on the brand handle, or product samples (barter, common in FMCG, skincare and makeup) |

- Micro-creators often join small talent management companies or regional influencer agencies (Pune has several) that hold ties with both creators and brands
- **Brands vet profiles:** past content, imagery, audience, and fake followers. Some accounts have 30,000–40,000 followers and 5–10 likes a post
- It is about 90% industry-specific; auto uses bikers only
- **Big influencers** get a standing relationship: first rides at launches, a brand tie-up (Dino, a large auto influencer), and an unwritten rule to raise anything negative with the brand first
- **Regional activation:** if the brand is weak in Tamil Nadu, the regional team uses local agencies to find creators covering the brand or competitors
- **In-kind benefits** small creators cannot get: India Bike Week passes from several brands, racetrack access for shoots. Tarini Peshawaria creates content at L'Oréal's research centre and represented L'Oréal at Cannes

#### Performance marketing

- **Sonam:** any ad spend measured against a specific conversion: Meta, Google Search, the Google Display Network, bought by auction. Digital allows one-to-one mapping of spend to result
- **Anil** worked on ad attribution in data science but had not used the term
- **Abhinav:** performance marketing is the strategy of paying for measurable actions; attribution is the framework that decides which touchpoint gets the credit

### Open questions from Sarin's dissection document

- **Creator-influenced consumer spending is expected to exceed 1 trillion.** How is it measured? Abhinav: affiliate links, promo codes, shopping tags and surveys
- **What is the supporting infrastructure** around an influencer? Discussed only at a high level so far
- **Was cheap data demand-led or supply-led?** (Sonam) Vikas: supply first, demand followed. The first inflection point was 2016–2018 with Jio; the second was the TikTok ban in 2020, during COVID, when Reels and Shorts arrived. Abhinav: COVID brought data, spare time and creators together
- **YouTube versus Instagram (Sonam):** YouTube pays through ads placed in videos, and an old video keeps earning while it gets views. On Instagram creators mainly earn through brand deals, and posts have a short life. Vikas: Instagram's ads sit between scrolls, not inside a creator's reel

### Agencies and PR

- On payment delays, Anil wondered whether fixed accounting cycles are the cause: invoices due by the 30th, payouts on a fixed day
- **AJ:** content creation can also be PR for a company. Large organisations contract agencies to handle it. Sonam named a big one, Marina Meher Communications
- **Sonam:** this is why small brands that hire micro-creators stay in scope
- A member had seen the same at a D2C summit: brands would rather spread budget across many micro-influencers than one big name
- **AJ on AEVY** (Varun Mayya's company): it runs cohorts that train video editors and places them with creators on merit, with better performers introduced to bigger creators. He recommended Varun Mayya's "Katas" videos

## AJ: is money the only reason to create?

AJ pointed out that for two days the team had talked only about making money.

- **Himanshi:** small creators often start for social or educational reasons, personal values or fame. Money comes later
- **Sonam** (from podcasts): fame, power, influence and money. Creators grew about 5x from 2020 to 2025 while value grew about 1.5x, so many earn nothing. What drives them?
- **AJ:** creators have to create value in the ecosystem before it rewards them. Ask why they are not creating value
- **Abhinav:** self-expression (cooking channels, mimicry, MJO's animation), recognition in a community (an educator from a poor family who wanted to reach students), and COVID job losses pushing people to look for another income

### The archetypes exercise

AJ asked the team to identify **all the archetypes of content creators worldwide**, not only in India, using Claude.

- **Why:** when a problem involves a very large population, as in the week 1 society case, mapping archetypes first stops you circling back to the same one
- **Two halves:** people who create and people who consume. Find the archetypes in each, then research each half thoroughly
- **Then ask Claude for the pain points** and apply first principles to each one: ask why until you reach the root cause, as Deepak taught
- **Choosing a segment:** pick the one where secondary research gives the most information that points to genuine pain points. It can have low monetary value, and monetisation is now a valid reason because research shows it is a problem across segments
- **His simple trick:** use the segment you have the most data on. For interviews, talk to whoever is in your connections; if you know more brand managers, interview brand managers
- **Interview Unati and Deepak**, ten minutes each. Managers of creators count too, but they sit in the wider media business. "Media" widens the scope again
- **Order:** identify the segment, then its problems, then the served, underserved and unserved needs, then pick the problem. The opportunity space comes later
- **Bring hypotheses as you would to management:** "Whenever I come back, give me valid reasons backed by data for why you chose this segment"

### Incentives

**Anil's question:** whatever the motive, does it not all end in money? Does the data show that?

- **Sonam:** creators either build reach so they are known, which leads to success in some form, or use content as distribution to sell a product or service. Either way it turns into something monetary, but not necessarily brand deals
- **AJ:** her first point is an insight, not an observation. **Distribution is what everyone wants**, individual or company. What you do with it is the incentive: sell a product, sell a service, spread propaganda or push a narrative. Think of the negative uses too; propaganda may not lead to money
- **On Anil's assumption:** it is common sense, but it comes from observation and bias, not data. It worked here; do not rely on it in other problems
- **Divergence** comes from first principles, primary research and secondary research. Together they let you converge on an opportunity space. The team is still in the problem space

**Archetype first or incentive first?** (Abhinav, noting that Deepak had suggested incentives and AJ archetypes)

- An archetype is a type of creator defined by motivation. Find the list of incentives first, then match each incentive to the right archetype and segment. If the matching is hard, ask Claude
- **Anil:** so incentives an archetype cannot get are the pain points? **AJ:** they are the opportunity space. If your product gives value that most solutions do not, that is your opportunity

**Questions to ask about incentives:**

1. What is it?
2. How is it designed or structured?
3. What actions must a creator take to realise it? (Sonam: if the incentive is reach, the action is volume of content)
4. Why do they need it?
5. Where does it come from?

- **Prioritising:** for each unmet incentive, how urgent is it and how badly does it affect the creator now? That gives severity and priority. This comes after the mapping
- **Himanshi's summary of the process:** research incentives, question them with 5W1H, find the unmet ones, map them to archetypes and segments, then judge impact, importance and urgency to reach the opportunity space

### AJ's advice

- He had not worked this out before the call. It is not a superpower: be curious, question everything, play devil's advocate
- No solutions yet
- **His zero-to-one product** was in the identity industry, which he barely knew. It has three segments: who issues an identity, who holds it and who verifies it. Any product had to sit in one of those. Content will also have a few fundamental pillars where the opportunity lies. The team knows content far better than he knew identity
- In a company you cannot spend long on discovery. You hypothesise across segments quickly, prototype and get feedback. B2C companies like Zepto and Meesho run far more experiments than B2B, though AI is speeding B2B up
- **The team is itself an archetype:** hobbyists at the earliest stage, posting on LinkedIn. Interview each other. When one member said LinkedIn writing is too personal, AJ suggested the previous cohort, or him, with questions written as a group so every answer shares the same anchor points
- Calls are not transcribed automatically and the team has no access to the Gemini recording. AJ asked for members' own transcripts to go to Himanshi straight after the call

## Next steps

- [ ] **Map the archetypes of content creators and consumers worldwide** with Claude
- [ ] **Research incentives** (what, how structured, actions to realise, why, where from) and map them to archetypes, individually before the next call
- [ ] **Himanshi to run the incentive research today** (2–3 hours), bringing clarifying questions with answers
- [ ] **Share call transcripts with Himanshi** straight after the call
- [ ] **Decide the segment with data-backed reasons**, then discuss pain points and the problem statement at the next call
- [ ] **Finalise the problem statement by Wednesday**, per the case study
- [ ] **Frame interview questions as a group** so all answers share the same anchor points
- [ ] **Line up interviews:** Sonam's supper club host and fitness trainer, Anil's wife, Keerthi's badminton creators, Rohit's brother-in-law, Himanshi's contact who manages creators, Unati and Deepak, previous cohort members
- [ ] **Vikas to interview his company's influencer marketer** on payments and how influencers are found
- [ ] **Analyse 40–50 well-known creators** for inflection points and patterns (Sonam)
- [ ] **Keep an attendance list** for each call (AJ)
`,
};
