# Food Passport PRD: helping a table decide together

*C9 · Group 4 · Case study 2, "Fixing the Restaurant Order Booking Experience" · Draft of 4 December 2026*

> **The bet in one line:** at a casual-dining table, the slow and uncomfortable part is not placing the order, it is the group agreeing on what to order. Food Passport gives every guest a taste profile they bring with them, so the table starts from a short list everyone can eat and is likely to enjoy.

> **Status of the evidence:** the problem is a hypothesis. Our interviews show that group ordering is a job one person carries, but nobody we spoke to timed the delay, and our own review rated the group-ordering evidence as weak. Section 3 says what is known, what is assumed and how we would test it.

## 1. The case and our scope

The brief asks us to redesign the guest's journey from sitting down to walking out, for one type of restaurant and one primary guest, and says plainly: do not build a prettier QR menu.

| Choice | Decision | Why |
|---|---|---|
| Restaurant | Casual dining, alcohol included | The largest organised format (48% in the brief; most of our 32 interview rows describe it). Resto-bars with a family section are casual dining too, so leaving alcohol out would shrink the market for one extra workflow |
| Size | About 200 guests, roughly 40 tables | A restaurant needs volume before it buys a tech system; 50 to 75 seats is too small |
| Spend | About ₹500 to 1,000 a person | The casual-dining band; reference outlet Dhaba 1947, Bengaluru |
| Primary guest | A group of friends, 3 to 6 people, all with phones | The happy path. Peers were the ones who liked ordering together on phones |
| Secondary guest | A family table with someone who has no phone | Handled by one guest adding that person and ordering for them |
| In scope | Deciding what to order, ordering, the wait, the bill | The steps where the group has to agree |
| Out of scope | Finding a restaurant, booking, seating, the waitlist, delivery, kitchen efficiency | Seating is the restaurant's job; waitlists already have tools; cutting cooking time needs kitchen changes |

## 2. Discovery: what we heard

**Who we spoke to.** 32 rows of evidence from 10 interviewers: 24 customers, 7 owners or staff, and 1 field observation (Haldiram's against Burger King in a mall food court). Casual dining dominates.

**Limits, stated up front.** The sample is metro, mostly Bengaluru, and 4 rows describe visits abroad. Most interviewees are from the interviewers' own family and friends, so the counts below are a correlated sample, not independent votes. Several answers were to prompted questions. Almost nobody described leaving a restaurant over a problem, so most of this is stated annoyance, not observed behaviour. No one visited a fine-dining restaurant. The brief asks for a friction log with screenshots from a QR-ordering visit per person; we have interview notes and one field observation, and no screenshots yet.

| # | Theme | Rows (of 32) | What people said |
|---|---|---|---|
| 1 | Food decides, technology does not | about 13 | A broken table QR did not stop Haldiram's from drawing more people than Burger King next door |
| 2 | People want a human guide | about 18 | Waiters explain unfamiliar names and say what regulars order. "With QR, nobody gives an opinion" |
| 3 | QR menus break in predictable ways | about 17 raised a problem, about 8 liked QR | Login and OTP walls, dead phones, PDF menus, "view on phone, order with waiter" |
| 4 | Waiting with no visibility | about 15 | "Zero visibility post ordering"; patience ends at 15 to 20 minutes |
| 5 | Group ordering is a job, and the host does it | about 9 | One host decided for a table of 20 and ordered repeats of the same dishes. "Collecting everyone's order is a task" |
| 6 | Special requests get lost | about 11 | Spice, no onion or garlic and allergens travel by word of mouth; a vegan was served meat at two places |
| 7 | Menus lack the information people need | about 12 | No portion size; names do not describe the dish; people check Swiggy or Zomato for what is popular |
| 8 | Paying works, billing does not | about 16 | UPI is fine. The friction is waiting for the bill and checking it against the order |

Two interviews came from the restaurant side. A café operator said customisations "go on word of mouth" and do not reach the chef, and asked for easy reorder and smart add-on suggestions. A bakery store manager said customers tell her what to stock and that the only payment issue is network. Three children described eating out: one reads the menu by price first, one gets bored once the food is finished, and one said he does not get bored when there is something to play.

**Secondary data.** India's food services market is about ₹5.69 lakh crore; Indians eat out 7.9 times a month, about 3.7 of them dine-in (NRAI India Food Services Report 2024, as quoted in the brief). 83% of Indians prefer company when they eat out (NRAI). Our fact-check found the brief's QR-adoption line rests on a 2020 vendor survey of 300 restaurant executives and a vendor forecast, so we do not lean on it.

## 3. The problem and the hypothesis

**The problem we chose (3 December):** *uncertainty about what I, or my group, will enjoy from this menu.*

On 4 December the team narrowed it to the group: **group decisions**, where people hold back their own choice or everyone says "I'm fine with anything". Of eight team members who picked a problem that day, four chose group decisions (one of them together with portion clarity); the others chose the menu experience, too many choices, portion size and waiting time.

**Hypothesis.** When a group of friends or a family orders at a casual-dining restaurant, agreeing on the order is slow and leaves some people with food they did not choose, because nobody can predict what the others will enjoy and preferences and restrictions are collected by word of mouth, one person at a time. If each guest's taste and restrictions are known before the menu opens, and the table is shown a short list ranked by how well it fits everyone, the table will order sooner and more people will get something they picked.

| Part | What we have | Strength |
|---|---|---|
| The host carries the load | A host deciding for 20; a daughter-in-law ordering for a family of 7; "collecting everyone's order is a task" (about 9 of 32 rows) | Medium: several people, one circle |
| Restrictions differ inside one table | Less spice for a child, no onion or garlic for a mother-in-law; elders who will not use QR | Medium |
| People play safe | Unfamiliar names, so they stick to known dishes; hosts repeat dishes for a big group | Medium |
| The decision is slow | A team member's own experience ("with friends, agreeing on the order takes the most time") | **Weak: nobody timed it** |
| People suppress their choice | Raised by the team on 3 December, not said by an interviewee in these words | **Weak** |

Our own adversarial review of the research rated group ordering as "weak or single-source". So the delay is the least proven part of this PRD.

**How we would test it, cheaply.** At one casual-dining restaurant, time 10 groups from menu in hand to order placed, and ask each person afterwards whether the order included a dish they chose. That gives the baseline. Then run 5 groups through the prototype. The hypothesis fails if the time does not fall by at least 30%, or if the share of guests who got a dish they chose does not rise.

**Who is affected.**

| Persona | What they do today | What they need |
|---|---|---|
| The host (primary) | Reads the menu, asks round the table, remembers who cannot eat what, orders, checks the bill, pays | The table's choices and limits in one place, without asking |
| The quiet guest | Says "anything is fine" | A way to have a say without speaking up |
| The guest with a restriction | Explains the allergy or diet again at every meal | To be asked once, and never have it guessed |
| The guest without a phone | Depends on the host | To be counted in the table's picks |
| The waiter and the restaurant | Take a long, changing order from a large table | One confirmed order, and guests who come back |

## 4. Prioritisation

We scored ten opportunity spaces on evidence (30%), pain (25%), market (20%), scope fit (15%) and ease (10%), out of 100.

| Rank | Opportunity | Points | Decision |
|---|---|---|---|
| 1 | Visibility after ordering | 92 | Not chosen as the core; the call-waiter button and order stages cover a slice of it |
| 2 | Special requests reach the kitchen | 88 | Partly covered: restrictions are confirmed once and block dishes |
| 3 | Complete QR ordering, no login | 87 | Not chosen; we are not building a better QR menu |
| 4 | **Group ordering and who pays what** | **76** | **Chosen as the core** |
| 5 | Simple tools for small teams | 66 | Left out; a different buyer |
| 6 | Clear bill | 63 | Covered by the split bill |
| 7 | Waiter's knowledge in the menu | 62 | Later |
| 8 | Waitlist with ETA | 56 | Left out; existing tools do this |
| 9 | Dine-in steady beside delivery | 45 | Left out; needs operator research |
| 10 | Food-court ordering | 41 | Left out; thin evidence |

We did not pick the highest score. The 3 December call set a rule: converge on one problem rather than a bundle, because one problem ships sooner and gets feedback sooner. Inside decision intelligence, problems were ranked by frequency, then burden, then weight on the purchase, then whether an alternative exists. Group decisions were chosen because existing tools digitise the menu and the payment, and none we found helps a table decide on dishes inside one restaurant. Swipe-and-match apps exist only for choosing where to eat.

## 5. The journey, and what we removed

The team mapped a group meal as 14 jobs. Ordering is a loop: order, wait, eat, order again.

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

## 6. The solution

**Food Passport is a taste profile the guest owns and carries to any participating restaurant.** It records why someone enjoyed a dish (flavour, texture, cuisine), not only what they ordered.

1. **Sign up, once.** Name and mobile number, then connect Zomato, Swiggy and Gmail so past orders seed the profile. A few dish swipes fill the gaps: recognising food you like is easier than describing your taste.
2. **Say what is off-limits.** Allergies and dietary or religious restrictions are confirmed by the guest and never guessed from behaviour. They block dishes outright.
3. **Tap in.** Tap the NFC tag on the table and the passport opens for that table.
4. **Bring the table in.** Friends tap too, or join from a shared link. A guest without a phone is added by someone else, who orders for them.
5. **See what suits everyone.** The table gets dishes from this restaurant's menu with a match percentage, and each person gets their own picks: favourites, new dishes close to their taste, and one further out so the profile does not become a bubble.
6. **Agree and order.** A grid shows who can eat what and who is having it. Each guest taps OK and the order goes to the kitchen. More can be added later.
7. **Wait well.** A bell at the top calls the waiter. The table can play a two- or three-player game.
8. **Split and pay.** The bill shows the total and what each person owes, by what they ate or equally. Each pays from the passport wallet or by UPI.
9. **Earn for next time.** Paying in the app earns coins that convert to wallet money for the next restaurant. Rating the dishes updates the passport.

**How taste is learned.** Liking a photo, ordering a dish and enjoying it are different signals. The prototype weights a swipe 1, an order 2 and post-meal feedback 4.

**What the guest never sees.** The word "graph", or a chart of nodes. Class feedback was clear: show the result, not the model.

**Privacy.** Sharing is by consent at each table and the guest can delete the passport. The restaurant sees an anonymous profile: an ID, restrictions and preferences, no name or date of birth. The prototype does not store the phone number.

**Prototype.** [food-passport-theta.vercel.app](https://food-passport-theta.vercel.app) runs the whole journey on mock data. Everything outside the phone is simulated and labelled: the SMS code, the app connections, friends joining, the kitchen and payments. Match percentages are illustrative, not measured predictions.

## 7. Ranked needs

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

## 8. MVP scope

Start with one restaurant, a table session and 30 to 50 structured dishes, and check whether groups decide sooner before spending on hardware or a network.

| Build now (high value, low effort) | Later | Out |
|---|---|---|
| Passport from swipes and confirmed restrictions | Importing order history from Zomato, Swiggy and Gmail | Dynamic pricing |
| Table session by QR, with NFC as the upgrade | Cross-restaurant network | Kitchen forecasting |
| Table picks with a hard restriction filter | POS and kitchen-display integration | Waitlists |
| Who-is-having-what grid and table OK | Real payments, wallet and rewards | Food courts, fine dining |
| Split by item or equally | Staff and kitchen screens | |
| Post-meal rating | Voice ordering | |

Importing order history is "later" on purpose. The Zomato and Swiggy connectors are built around delivery and do not export order history, so the realistic route is reading order emails with the guest's permission, which needs its own consent design.

**Not built yet, and asked for by the brief:** a staff or kitchen screen, and designed states for no network, a friend who never taps OK, and a table with no dish everyone can eat.

## 9. How we will know it works

| Measure | Baseline | Target |
|---|---|---|
| Time from menu in hand to order placed | Not measured; week one of a pilot | 30% lower |
| Guests whose order includes a dish they chose | Not measured | Higher than baseline |
| Guests saying "anything is fine" (asked afterwards) | Not measured | Lower than baseline |
| Restricted dishes served to the wrong guest | Not measured | Zero |
| Tables that tap in again on a second visit | None | Tracked, no target yet |

## 10. Who pays, and what is unanswered

The restaurant pays; guests never do. Guests in our interviews dropped a food-court app over a ₹20 to 25 fee.

1. **Why would a guest create or tap a passport?** Our answer is rewards and a faster, better order. Who funds the rewards is not settled.
2. **Does the delay exist at the size we assume?** Untested. See the test in section 3.
3. **Will a restaurant keep 30 to 50 dishes described and current?** Untested; needs operator interviews.
4. **Is a new option a new decision?** Offering the passport beside paper and QR menus adds a choice before anyone has ordered. The product has to be the obvious way in, with paper kept for special cases.
5. **Data protection.** Consent, deletion and anonymity are designed in; a legal read of the new data protection rules has not been done.

## 11. Sources

All raw material is on the [week 2 documents page](/supporting?week=2).

- Restaurant Interviews: Patterns and Observations (32 rows, 10 interviewers, team synthesis with scoring and competitor scan)
- Problem Discovery Result (adversarial review of the interview evidence)
- Fact-check and research pack on the brief's market figures
- Class notes, 30 November to 4 December 2026
- Three recorded interviews (café operator, bakery store manager, three children), summarised here; the recordings name people and are not published
- Case study brief: Fixing the Restaurant Order Booking Experience
