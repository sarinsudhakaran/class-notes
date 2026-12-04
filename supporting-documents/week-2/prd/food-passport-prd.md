# Discovery PRD: Food Passport, helping a table decide together

*C9 · Group 4 · Case study 2, "Fixing the Restaurant Order Booking Experience" · Draft of 5 December 2026. Written on the Discovery PRD template (sections 0 to 17), followed by the solution sections the case brief asks for (18 to 21).*

> **The bet in one line:** at a casual-dining table, the slow and uncomfortable part is not placing the order, it is the group agreeing on what to order. Food Passport gives every guest a taste profile they bring with them, so the table starts from a short list everyone can eat and is likely to enjoy.

> **Status of the evidence:** the problem is a hypothesis. Our interviews show that group ordering is a job one person carries, but only one account puts a time on the delay, and our own review rated the group-ordering evidence as weak. Sections 9, 10 and 16 say what is assumed and how we would test it.

## 0. Scope the Problem Space

**What exactly are we trying to understand?** Where a guest's journey breaks between sitting down and walking out of a restaurant, and which one of those breaks is worth solving first.

| Question | Answer |
|---|---|
| Inside our scope | The dine-in journey from sitting down to paying: deciding what to order, ordering, waiting, the bill. Everyone inside it: guests, waiters, kitchen staff, managers |
| Outside our scope | Finding a restaurant, aggregator flows (Zomato, Swiggy), home delivery, cloud kitchens. Seating and the waitlist are the restaurant's job. Cutting cooking time needs kitchen changes |
| Decided on the way | Payment stays in scope; aggregator discounts at discovery stay out (1 December) |
| Stakeholders | Guest, host of the table, waiter, manager, kitchen staff, owner, restaurant-tech vendor |
| Directions it could go | Order management at peak hours, decision intelligence, staff behaviour and hospitality, decision fatigue |
| What we knew at the start | The symptoms in the brief: missing QR codes, WhatsApp and OTP walls, PDF menus, clunky ordering pages |
| What we did not know | Which of these are real problems rather than symptoms, for whom, and in which kind of restaurant |

A restaurant, for this work, is a commercial establishment whose primary business is preparing and serving food or drink to paying customers.

## 1. Problem Space

### Case Summary

**What is the case about?** Restaurants moved ordering onto the guest's phone: WhatsApp bots, OTP logins, in-app carts and UPI at the table. Each tool works on its own. The experience breaks in the gaps between them, because nobody designed the guest's journey as one flow. We are a product team in a restaurant-tech company asked to redesign that journey end to end, for one type of restaurant and one primary guest. The brief is explicit: do not build a prettier QR menu.

**What are we trying to understand?** What guests, waiters and owners actually struggle with, as opposed to the symptoms they report, and which single problem a first product should solve.

## 2. Stakeholder Mapping

| Stakeholder | Role | Why are they important? |
|---|---|---|
| Guest | Eats, and uses the product | The experience is theirs; they decide whether to come back |
| Host of the table | Orders for the group, often pays | Carries the coordination today; our primary persona |
| Waiter | Guides the menu, takes and relays the order | About 18 of 32 interview rows value the waiter as a guide; QR ordering removes that |
| Manager | Keeps service quality consistent | Judged on complaints and satisfaction |
| Kitchen staff | Cooks the order as asked | Requests reach them by word of mouth and get lost |
| Owner | Buys the product | Wants revenue, lower staff cost and guest data. The buyer is not the user |
| Restaurant-tech vendor | Sells POS and QR systems | Needs staff to adopt the tool; our product would sit on top of theirs |
| Indirect | Aggregators, suppliers, cleaning staff | Set discounts and expectations, but sit outside the journey |

## 3. Current Ecosystem

**Current workflow (the digital path in the brief).** Sit down → find the QR code → WhatsApp → OTP → menu and cart → kitchen → UPI payment → leave. It still depends on the waiter, the opt-in feels like spam, OTPs arrive late, menus are hard to read, the kitchen sends no acknowledgement, the waiter loses sight of the table, and the bill and the payment fall out of sync.

**Current process for a group (mapped on 4 December).** Ordering is a loop, not a step.

1. Enter, find seating, get the menu
2. First order: read the menu, pass it round, ask everyone what they want, agree, place the order, confirm it was placed correctly
3. Wait, start eating
4. Second order: the same sub-steps again, and repeat
5. Agree as a group to stop ordering
6. Ask for the bill, wait for it, check the items, pay, leave

**Stakeholder interactions.** The guest tells the waiter; the waiter tells the kitchen; the kitchen cooks; the counter makes the bill. Each handoff is spoken or retyped, and each one can drop information. A wider view from class treats the meal as eleven human stages (attention, expectation, comfort, exploration, desire, conflict, commitment, anticipation, consumption, post-meal conflict, payment); ordering is only a small part of it.

**Insights.** The phone took over the waiter's task but not the waiter's help. No one owns the journey end to end, so the group's own coordination (who wants what, who cannot eat what, who pays) is left entirely to the people at the table.

## 4. Secondary Research

### 4.1 Industry Trends

- Eating out is growing: 7.9 occasions a month, up from 6.6 in 2018-19; about 3.7 are dine-in.
- Casual dining is the largest organised format but has slowed, from about 19% growth before COVID to an estimated 5 to 10% after.
- Online ordering grew about 24% a year from 2019 to 2024 against about 12% for dine-in, and one kitchen often serves both.
- QR ordering spread under pandemic hygiene rules, not because guests asked for it.
- Rules are moving towards visible, fixed prices: service charge cannot be added by default, and chains with 10 or more outlets must show calories and allergens.

**Insights.** Casual dining is large and slow-growing, so outlets compete on experience rather than new stores. Tools adopted under pressure in 2020 are now the source of friction, which is the strongest answer to "why now".

### 4.2 Stakeholder Understanding

| Stakeholder | Goal | Pain today | What they do about it |
|---|---|---|---|
| Guest | A good meal with the people they came with | Unfamiliar names, no portion size, waits with no news | Order the familiar dish; ask the waiter; check Swiggy or Zomato |
| Host | Everyone fed and happy, bill settled | Collecting choices and restrictions, checking the bill | Decides for everyone; repeats dishes |
| Waiter | Serve the table well | Long changing orders from big tables; too many tables | Sticks to assigned tables |
| Kitchen | The right dish, as asked | Requests arrive by word of mouth | Makes the standard dish |
| Owner | Revenue, lower staff cost, guest data | Labour shortage; staff churn of about 60% a year | Buys QR ordering to need fewer waiters |
| Tech vendor | Adoption | Staff do not use what the owner bought | Customises per restaurant |

**Insights.** The owner's incentive (fewer waiters) cuts against the guest's need (a human guide). A product that moves the waiter's knowledge and the table's coordination into the flow serves both.

### 4.3 Current Solutions

- **Waiter and paper menu.** Works well for elders and unfamiliar cuisines; depends on a trained waiter being free.
- **QR menus and QR ordering.** Liked by groups of peers for the shared cart; disliked for logins, dead phones and half-digital flows.
- **Aggregator apps at the table.** Guests check Swiggy or Zomato for the most-ordered dishes, and book through Dineout for offers.
- **Workarounds.** Googling a dish or asking ChatGPT, passing one phone round, the host deciding for everyone, ordering the same dish every time.

**Insights.** Every existing solution digitises the menu or the payment. None helps the people at the table agree.

### 4.4 Competitor Analysis

| Competitor | Problem they solve | Target user | How | Gap |
|---|---|---|---|---|
| Petpooja Scan & Order | Order and pay from the phone | Indian restaurants on its POS | QR menu into the POS | Staff must confirm each order: the half-digital flow guests complained about |
| Restroworks, DotPe | QR and WhatsApp ordering | Indian restaurants | Scan, order, pay | Mobile number or WhatsApp wall |
| District (Zomato), Swiggy Dineout | Booking, offers, paying the bill | Diners in metros | Splitpay, cashback | No ordering, no help deciding |
| me&u (Australia) | Group tab | Pubs and casual dining | Everyone orders onto one tab | A shared tab is not a group decision; guests dislike its fees |
| Sunday (Europe, US) | Pay at table | Full-service restaurants | Split by item, seat or amount | Payment only |
| Tabsquare (Singapore) | Dish recommendations | Chains | AI on tablets and kiosks | Recommends to one person, not a table |
| Where2Eat and similar apps | Group choice | Friends | Swipe and match | Picks the restaurant, not the dishes |

**Insights.** Swipe-and-match exists only for choosing where to eat. Nothing we found helps a table decide on dishes inside one restaurant. These searches were short and lean on vendor pages, so a feature may exist that we missed.

### 4.5 Facts & Data

| Fact | Figure | Source and caveat |
|---|---|---|
| Food services market | About ₹5.69 lakh crore | NRAI India Food Services Report 2024 |
| Eating out | 7.9 times a month, about 3.7 dine-in | NRAI 2024 |
| Casual dining share of the organised market | 48% | NRAI 2024, as quoted in the brief |
| Restaurants | 5 lakh+ | An understatement: six cities alone have 5.2 lakh+ outlets |
| Prefer company when eating out | 83% | NRAI |
| Restaurant staff attrition | About 60% in 2023 | TeamLease, via trade press |
| QR ordering adoption | "A third", projected 80% | Weak: a 2020 vendor survey of 300 executives and a vendor forecast for 2021. We do not lean on it |
| Tabletop ordering and average check | Up about 1 to 3% | One study of 66 US restaurants; not India |

**Insights.** The market is big and social: most meals out are shared. No source publishes table turns, time-to-order or revenue per table, so the business value of a faster group decision cannot be sized from published data.

### 4.6 Observations

- Guests check delivery apps for popular dishes while sitting in the restaurant.
- Elders ask for paper menus; peers prefer a shared cart on phones.
- One person at the table usually ends up ordering for everyone.
- People stick to dishes they know when names are unfamiliar.
- Payment by UPI or card is treated as solved.
- Guests accept weak technology when they like the food.

### 4.7 Insights

| What did we discover? | Why we think it happens | Evidence |
|---|---|---|
| QR ordering works against the reason people eat out | Going out means putting the phone down; QR puts it back in the hand | Four interviewees described being pulled into scrolling |
| The more unfamiliar the menu, the more people need a guide | Names do not describe taste, portion or spice | About 18 of 32 rows value the waiter; about 12 want more menu information |
| Group ordering makes every other friction worse | Choices and restrictions are held in one person's head | About 9 of 32 rows; one account of a 15-minute ordering round with five people talking over each other |
| Food decides where people go | The outlet is chosen before the ordering flow is met | One field observation, confounded; treat as a guardrail, not a finding |

### 4.8 Research Gaps

- No published Indian data on how long a table takes to order or how often an order is wrong.
- No data on how many casual-dining outlets run a POS or a kitchen display.
- Nothing on whether guests would share taste data with a restaurant.

## 5. Key Insights

- We observed that guests still ask the waiter, or open Swiggy, even with a QR menu in hand, because the menu gives information and no opinion, which means the unmet need is confidence in the choice, not access to the menu.
- We observed that one person ends up ordering for the table because preferences and restrictions travel by word of mouth, which means a group's order reflects what the host could remember, not what the group would enjoy.
- We observed that people order the familiar dish because money is at stake and nobody can predict whether a new one will satisfy them, which means cutting choices is not the answer; raising confidence is.
- One interesting thing we discovered is that paying is the one digital step everyone is comfortable with, while the bill itself (waiting for it, checking it, splitting it) is still painful.
- We observed that Haldiram's, with a broken QR code, drew more people than a Burger King where everything worked, which means technology has to remove friction quietly; it will never be the reason someone comes.

## 6. Opportunity Areas

| For | Through | Because |
|---|---|---|
| **A group deciding what to order** | A taste profile each guest brings, combined for the table | The host carries the load and people settle for "anything is fine" |
| Guests waiting with no news | Order status and a way to call the waiter | "Zero visibility post ordering"; patience ends at 15 to 20 minutes |
| Guests with a diet or allergy | Requests sent to the kitchen exactly as typed | Requests are lost by word of mouth; a vegan was served meat twice |
| Guests reading an unfamiliar menu | Photo, one line, portion and spice on every dish | Names say little; guests check other apps |
| The person paying | A bill built from the order, split by who ate what | The bill cannot be checked against a QR order |
| Small teams running a café | One-tap out-of-stock, alerts for new orders | One barista misses QR orders |

**Solution thinking (brief).** The four ideas the team brought on 4 December (taste questions, dish swiping, a table taste graph, a portable passport) combine into one: the passport is the data, the swipe is how a first-time guest's taste is captured, and the table session is where profiles combine. Sections 18 to 21 describe it.

## 7. Scope Down

**Which direction?** Decision intelligence, narrowed to group decisions at a casual-dining table.

| Choice | Decision | Why |
|---|---|---|
| Restaurant | Casual dining, alcohol included | The largest organised format, and the one most of our 32 rows describe. Resto-bars with a family section are casual dining too |
| Size | About 200 guests, roughly 40 tables | A restaurant needs volume before it buys a tech system; 50 to 75 seats is too small |
| Spend | About ₹500 to 1,000 a person | The casual-dining band; reference outlet Dhaba 1947, Bengaluru |
| Primary guest | A group of friends, 3 to 6, all with phones | The happy path; peers were the ones who liked ordering together on phones |
| Secondary guest | A family table with someone who has no phone | One guest adds that person and orders for them |

**Why this?** It is frequent (most meals out are shared), the burden is high for the host, it decides what gets bought, and no existing tool addresses it. On 4 December four of the eight team members who picked a problem chose group decisions; the others chose the menu experience, too many choices, portion size and waiting time.

**Why not the others?** We scored ten opportunity spaces on evidence (30%), pain (25%), market (20%), scope fit (15%) and ease (10%).

| Rank | Opportunity | Points | Decision |
|---|---|---|---|
| 1 | Visibility after ordering | 92 | Not the core; needs kitchen status we cannot get yet. Order stages and a call-waiter button cover a slice |
| 2 | Special requests reach the kitchen | 88 | Partly covered: restrictions are confirmed once and block dishes |
| 3 | Complete QR ordering, no login | 87 | Not chosen; the brief rules out a better QR menu |
| 4 | **Group ordering and who pays what** | **76** | **Chosen as the core** |
| 5 | Simple tools for small teams | 66 | Left out; a different buyer |
| 6 | Clear bill | 63 | Covered by the split bill |
| 7 | Waiter's knowledge in the menu | 62 | Later |
| 8 | Waitlist with ETA | 56 | Left out; existing tools do this |
| 9 | Dine-in steady beside delivery | 45 | Left out; needs operator research |
| 10 | Food-court ordering | 41 | Left out; thin evidence |

**What evidence supports this?** The host stories in section 12, the white space in section 4.4, and the size of the casual-dining segment.

**What argues against it?** We did not pick the highest score. The team's rule on 3 December was to converge on one problem rather than a bundle, because one problem ships sooner. And the delay itself is thinly evidenced; see sections 9 and 10.

## 8. Existing Solutions gaps

| Solution | Who uses it? | What's good? | What's missing? |
|---|---|---|---|
| Waiter with a paper menu (manual) | Families, elders, first-time visitors | A human who recommends and remembers restrictions | Depends on a free, trained waiter; large orders invite mistakes |
| The host decides (workaround) | Big family tables | Fast | Repeated dishes, quiet guests unheard, host blamed |
| Passing one phone round (workaround) | Tables with elders | Includes people without phones | Slow; everyone logs in or waits |
| Shared QR cart (direct) | Groups of friends | Everyone adds their own dishes | A cart collects choices; it does not help the table agree or check restrictions |
| Swiggy or Zomato reviews (indirect) | Explorers | Shows what is popular | Popular with strangers, not with this table |
| Split-bill apps (indirect) | Friends | Settles who pays | Starts after the order; no link to who ate what |
| Group swipe apps (indirect) | Friends choosing a venue | Fun, fast consensus | Picks the restaurant, not the dishes |

## 9. Research Gaps

- We don't know how long a group takes to agree on an order. One account says about 15 minutes for five people.
- We don't know how often a guest ends up without a dish they wanted.
- We don't know whether guests would create a profile before they are hungry and seated, or what incentive it takes.
- We don't know whether owners will let a guest's order go to the kitchen without staff confirming it.
- We don't know whether a restaurant will keep 30 to 50 dishes described and current.
- We have no friction log with screenshots from a QR-ordering visit, which the brief asks for.

## 10. Assumptions

| We believe… | Confidence | Evidence | Needs validation? |
|---|---|---|---|
| One person carries the ordering for the table | ⭐⭐⭐ | About 9 of 32 rows, several interviewers | Yes, outside our own circle |
| Agreeing on the order is slow enough to matter | ⭐ | One account of 15 minutes; a team member's own experience | **Yes, first** |
| People hold back their own choice in a group | ⭐ | Raised by the team, not said by an interviewee in these words | Yes |
| Guests will swipe a few dishes but will not fill in a form | ⭐⭐ | Class feedback and one prototype round; no user test | Yes |
| Past orders from delivery apps predict what someone enjoys in a restaurant | ⭐ | None | Yes |
| Restaurants will pay, guests never will | ⭐⭐ | Guests dropped a food-court app over a ₹20 to 25 fee | Yes, with operators |
| Rewards will make a guest tap the passport | ⭐ | None | Yes |

## 11. Primary Research Plan

| Persona | Why? | Questions |
|---|---|---|
| Diners across formats (casual dining, QSR, café, food court) | To hear the journey in their words before any solution | "Tell me about the last time you ate out." What made it good or bad? How did you order and pay? |
| Hosts of family and group meals | They carry the coordination | Who decided what to order? How did you collect everyone's choices? What went wrong? |
| Owners, store managers, a barista | The buyer's view | What goes wrong at rush hour? How do special requests reach the kitchen? What do guests ask for? |
| One field visit | To see behaviour, not hear about it | Which outlet draws more people, and what does its ordering look like? |

Interviews were open-ended on purpose: "tell me about your restaurant experience" let people choose the venue and the problem themselves. Each of the ten team members interviewed people they could reach in the week.

## 12. Primary Research Findings

**Who we spoke to.** 32 rows from 10 interviewers: 24 customers, 7 owners or staff, and 1 field observation. Mostly Bengaluru; 4 rows describe visits abroad.

| Theme | Rows (of 32) | Quotes and behaviours |
|---|---|---|
| Food decides, technology does not | about 13 | "Good food matters, technology doesn't." A broken table QR did not stop Haldiram's drawing more people than Burger King |
| People want a human guide | about 18 | "With QR, nobody gives an opinion; you have to call staff over." A server named an unfamiliar ingredient unprompted, and the guest remembered it |
| QR menus break in predictable ways | about 17 raised a problem; about 8 liked QR | "If you go QR, go QR the whole way." OTP and WhatsApp walls just to read the menu |
| Waiting with no visibility | about 15 | "Zero visibility post ordering." "I hate waiting for the bill" |
| Group ordering is a job | about 9 | A host for 20 decided for everyone and ordered repeats. "Collecting everyone's order is a task." Five people talking over each other for 15 minutes |
| Special requests get lost | about 11 | Customisations "go on word of mouth" and do not reach the chef. A vegan served meat at two places: "will never return" |
| Menus lack information | about 12 | "Names don't resonate with what they serve." Neither the menu nor the server knew the portion |
| Paying works, billing does not | about 16 | UPI is seamless; a counter bill cannot be checked against a QR order |

**From the restaurant side.** A café operator asked for easy reorder and smart add-on suggestions, and said the waiting list is kept on paper. A bakery store manager said customers tell her what to stock and that the only payment issue is network.

**From three children.** One reads the menu by price first, one gets bored once the food is finished, and one said he does not get bored when there is something to play.

## 13. Synthesis

**What repeated?** Three clusters: coordination inside the group (who wants what, who cannot eat what, who pays), hospitality across the journey (being seen, told how long, heard exactly), and the menu as a decision aid (names, portions, what is popular).

**What surprised us?**
- Guests with a QR menu in hand still open a delivery app to decide.
- Introverts and first-time visitors like QR because nobody judges their order.
- Payment, the step most products focus on, was the least painful.

**Which assumptions were wrong?** We ran an adversarial review of our own synthesis and cut several claims:
- "Food and taste outrank service and ambience" is only partly supported; one interviewee ranks service first.
- "QR friction drives people away" has no behavioural evidence; almost nobody described leaving.
- Mention counts are not independent: most interviewees are family and friends of the interviewers.
- Group ordering was rated "weak or single-source" by that review. We chose it anyway, as a bet.

## 14. Final Problem Statement

**Who?** A group of friends or a family eating at a casual-dining restaurant, and above all the host who orders for the table.

**Problem?** *Uncertainty about what I, or my group, will enjoy from this menu.* The group cannot quickly agree on an order that everyone can eat and will enjoy.

**Why?** Nobody can predict what the others will like; preferences and restrictions are collected by word of mouth, one person at a time; menus say little about taste, portion or spice.

**In the template's form.** When a group eats at a casual-dining restaurant, the host struggles to settle an order everyone can eat and will enjoy, because choices and restrictions are gathered by asking round the table and the menu does not say how a dish tastes or how much it serves, resulting in a slow first order, repeated safe dishes, quiet guests who say "anything is fine" and an anxious payer, despite having QR menus, waiters, delivery-app reviews and split-bill apps.

**Evidence?** Section 12, themes on group ordering, the human guide and menu information; section 4.4 on the white space.

## 15. Opportunity Size

| Measure | What we can say | What we cannot |
|---|---|---|
| TAM | Food services of about ₹5.69 lakh crore; casual dining is 48% of the organised part | The rupee size of casual dining today, and the software spend inside it |
| Number of users | 5 lakh+ restaurants; 83% of diners prefer company, so most tables are groups | How many casual-dining outlets seat about 200 |
| Frequency | About 3.7 dine-in visits a month per person | How many of those are group meals at casual dining |
| Severity | Stated annoyance from hosts; one 15-minute ordering round | Any measured time or lost order |
| Business impact | A table that orders sooner can turn sooner; a guest who trusts the recommendation comes back | Unproven: no source publishes table turns or revenue per table |

We are not putting a number on the opportunity. The honest position is that the segment is large and the per-table effect is unmeasured.

## 16. Success Criteria

How will we know we picked the right problem? By timing it before building more.

**The test.** At one casual-dining restaurant, time 10 groups from menu in hand to order placed, and ask each person afterwards whether the order included a dish they chose. Then run 5 groups through the prototype.

| Measure | Baseline | Target |
|---|---|---|
| Time from menu in hand to order placed | Measured in the test | 30% lower |
| Guests whose order includes a dish they chose | Measured in the test | Higher than baseline |
| Guests saying "anything is fine" | Asked afterwards | Lower than baseline |
| Restricted dishes offered to the wrong guest | Not measured | Zero |

The problem is the wrong one if groups already order in a few minutes, or if the prototype does not cut the time by 30% and does not raise the share of guests who got a dish they chose.

## 17. Open Questions

1. **Why would a guest create or tap a passport?** Our answer is rewards and a faster, better order. Who funds the rewards is not settled.
2. **Is a new option a new decision?** Offering the passport beside paper and QR menus adds a choice before anyone has ordered. It has to be the obvious way in.
3. **Where does a first-time guest's data come from?** Delivery apps do not export order history; reading order emails needs its own consent.
4. **Does the group change the answer?** A profile built alone may not predict what someone wants with this group, on this occasion.
5. **Will kitchens accept an order nobody on staff has confirmed?**
6. **Data protection.** Consent, deletion and anonymity are designed in; a legal read of the new data protection rules has not been done.

## 18. The journey, and what we removed

| # | Today | With Food Passport |
|---|---|---|
| 1 to 3 | Enter, get seated, get the menu | Unchanged, out of scope |
| 4a | Read the menu | Replaced: the table sees picks ranked by fit; the full menu stays one tap away |
| 4b | Pass the menu round | **Removed** |
| 4c | Ask everyone what they want and what they cannot eat | **Removed**: each passport already holds it |
| 4d | Finalise the items | Kept, shorter: a grid shows who is having what |
| 4e | Place the order | Each guest taps OK; the order goes when all have |
| 4f | Confirm the right order was placed | **Removed**: the table sees the same order the kitchen gets |
| 5 | Wait | Kept: order stages, a call-waiter button, a table game |
| 7 to 9 | Order again, agree to stop | Kept: "add more" reopens the same picks |
| 10 to 11 | Ask for the bill, wait for it | **Removed**: the bill is on the phone |
| 12 | Check the bill against the order | **Removed**: the bill is built from the order, by person |
| 13 | Pay | Each guest pays their share by wallet or UPI |
| 14 | Leave | Rate what you ate; the passport learns |

## 19. The solution

**Food Passport is a taste profile the guest owns and carries to any participating restaurant.** It records why someone enjoyed a dish (flavour, texture, cuisine), not only what they ordered.

1. **Sign up.** Name and mobile number, then connect Zomato, Swiggy and Gmail so past orders seed the profile. A few dish swipes fill the gaps: recognising food you like is easier than describing your taste.
2. **Say what is off-limits.** Allergies and dietary or religious restrictions are confirmed by the guest and never guessed from behaviour. They block dishes outright.
3. **Tap in.** Tap the NFC tag on the table and the passport opens for that table.
4. **Bring the table in.** Friends tap too, or join from a shared link. A guest without a phone is added by someone else, who orders for them.
5. **See what suits everyone.** The table gets dishes from this restaurant's menu with a match percentage, and each person gets their own picks: favourites, new dishes close to their taste, and one further out.
6. **Agree and order.** A grid shows who can eat what and who is having it. Each guest taps OK and the order goes to the kitchen. More can be added later.
7. **Wait well.** A bell at the top calls the waiter. The table can play a two- or three-player game.
8. **Split and pay.** The bill shows the total and what each person owes, by what they ate or equally. Each pays from the passport wallet or by UPI.
9. **Earn for next time.** Paying in the app earns coins that convert to wallet money for the next restaurant. Rating the dishes updates the passport.

**How taste is learned.** Liking a photo, ordering a dish and enjoying it are different signals. The prototype weights a swipe 1, an order 2 and post-meal feedback 4.

**What the guest never sees.** The word "graph", or a chart of nodes. Class feedback was clear: show the result, not the model.

**Privacy.** Sharing is by consent at each table. The restaurant sees an anonymous profile: an ID, restrictions and preferences, no name or date of birth.

**Prototype.** [food-passport-theta.vercel.app](https://food-passport-theta.vercel.app) runs the whole journey on mock data and stores nothing; every visit starts at sign-up. Everything outside the phone is simulated and labelled: the SMS code, the app connections, friends joining, the kitchen and payments. Match percentages are illustrative, not measured predictions.

## 20. Ranked needs

| Level | Need | In the prototype |
|---|---|---|
| **Must have** | Restrictions confirmed by the guest and enforced as a hard block | Yes |
| **Must have** | Everyone at the table counted, including a guest without a phone | Yes |
| **Must have** | One order the whole table has agreed to | Yes |
| **Must have** | The full menu always reachable | Yes |
| **Better than today** | A short ranked list instead of the whole menu | Yes |
| **Better than today** | No passing the menu, no asking round the table | Yes |
| **Better than today** | A bill split by who ate what | Yes |
| **Better than today** | Call the waiter without catching an eye | Yes, simulated |
| **Delight** | A game for the wait | Yes |
| **Delight** | Coins that become money at the next restaurant | Yes, simulated |
| **Delight** | A passport that looks and feels like a thing you own | Yes |

## 21. MVP scope

Start with one restaurant, a table session and 30 to 50 structured dishes, and check whether groups decide sooner before spending on hardware or a network.

| Build now (high value, low effort) | Later | Out |
|---|---|---|
| Passport from swipes and confirmed restrictions | Importing order history from Zomato, Swiggy and Gmail | Dynamic pricing |
| Table session by QR, with NFC as the upgrade | Cross-restaurant network | Kitchen forecasting |
| Table picks with a hard restriction filter | POS and kitchen-display integration | Waitlists |
| Who-is-having-what grid and table OK | Real payments, wallet and rewards | Food courts, fine dining |
| Split by item or equally | Staff and kitchen screens | |
| Post-meal rating | Voice ordering | |

**Who pays.** The restaurant, as an add-on to the POS it already runs. Guests never pay.

**Not built yet, and asked for by the brief:** a staff or kitchen screen, and designed states for no network, a friend who never taps OK, and a table with no dish everyone can eat.

## Sources

All raw material is on the [week 2 documents page](/supporting?week=2).

- Restaurant Interviews: Patterns and Observations (32 rows, 10 interviewers; team synthesis with scoring, market data and competitor scan)
- Problem Discovery Result (adversarial review of the interview evidence)
- Fact-check and research pack on the brief's market figures
- Class notes, 30 November to 4 December 2026
- Three recorded interviews (café operator, bakery store manager, three children), summarised here; the recordings name people and are not published
- Case study brief: Fixing the Restaurant Order Booking Experience
- Discovery PRD template (week 1 documents)
