// Food Passport prototype: mock dish graph + taste-graph logic.
// No DOM in this file, so dev/test-food-passport.mjs can run it under node.

const D = (id, name, cuisine, taste, texture, price, diet, allergens, portion, prep) =>
  ({ id, name, cuisine, taste, texture, price, diet, allergens, portion, prep });

// Illustrative restaurant dish graph. In the real product this is imported from the
// menu and verified by the restaurant; allergens always need restaurant sign-off.
const DISHES = [
  D("paneer-tikka", "Smoky Paneer Tikka", "North Indian", ["smoky", "spicy", "grilled"], ["soft"], 329, "veg", ["dairy"], "shared", "15–20 min"),
  D("butter-chicken", "Butter Chicken", "North Indian", ["rich", "tangy"], ["creamy"], 449, "nonveg", ["dairy"], "shared", "20–25 min"),
  D("dal-makhani", "Dal Makhani", "North Indian", ["rich", "smoky"], ["creamy"], 299, "veg", ["dairy"], "shared", "15–20 min"),
  D("tandoori-chicken", "Tandoori Chicken", "North Indian", ["smoky", "spicy", "grilled"], ["soft"], 429, "nonveg", ["dairy"], "shared", "20–25 min"),
  D("chole-kulche", "Chole Kulche", "North Indian", ["spicy", "tangy"], ["soft"], 249, "veg", ["gluten", "dairy"], "individual", "10–15 min"),
  D("ghee-dosa", "Ghee Roast Dosa", "South Indian", ["rich", "tangy"], ["crispy"], 229, "veg", ["dairy"], "individual", "10–15 min"),
  D("prawn-curry", "Malabar Prawn Curry", "South Indian", ["spicy", "tangy"], ["creamy"], 499, "nonveg", ["shellfish"], "shared", "20–25 min"),
  D("chilli-paneer", "Chilli Garlic Paneer", "Asian", ["spicy", "umami"], ["crispy"], 319, "veg", ["dairy", "soy"], "shared", "15–20 min"),
  D("dumplings", "Asian Dumpling Platter", "Asian", ["umami"], ["soft"], 399, "nonveg", ["gluten", "soy"], "shared", "15–20 min"),
  D("green-curry", "Thai Green Curry", "Asian", ["spicy", "herby"], ["creamy"], 379, "vegan", [], "individual", "15–20 min"),
  D("lotus-stem", "Honey Chilli Lotus Stem", "Asian", ["sweet", "spicy"], ["crispy"], 299, "vegan", ["soy"], "shared", "10–15 min"),
  D("pad-thai", "Prawn Pad Thai", "Asian", ["sweet", "tangy"], ["soft", "crunchy"], 389, "nonveg", ["shellfish", "nuts", "egg"], "individual", "15–20 min"),
  D("tofu-bao", "Crispy Tofu Bao", "Asian", ["umami", "sweet"], ["soft"], 279, "vegan", ["gluten", "soy"], "individual", "10–15 min"),
  D("mango-rice", "Sticky Mango Rice", "Asian", ["sweet"], ["creamy", "soft"], 269, "vegan", [], "individual", "5–10 min"),
  D("kimchi-rice", "Kimchi Fried Rice", "Korean", ["spicy", "fermented", "tangy", "umami"], ["soft", "crunchy"], 349, "veg", ["soy", "egg"], "individual", "15–20 min"),
  D("korean-chicken", "Korean Fried Chicken", "Korean", ["sweet", "spicy"], ["crispy"], 419, "nonveg", ["gluten", "soy"], "shared", "20–25 min"),
  D("miso-ramen", "Miso Ramen", "Japanese", ["umami", "rich"], ["soft"], 449, "nonveg", ["gluten", "soy", "egg"], "individual", "15–20 min"),
  D("salmon-roll", "Salmon Sushi Roll", "Japanese", ["fresh", "umami"], ["soft"], 529, "nonveg", ["fish", "soy"], "shared", "10–15 min"),
  D("truffle-pizza", "Truffle Mushroom Pizza", "Italian", ["umami", "rich", "earthy"], ["crispy"], 499, "veg", ["gluten", "dairy"], "shared", "15–20 min"),
  D("margherita", "Margherita Pizza", "Italian", ["tangy", "fresh"], ["crispy"], 399, "veg", ["gluten", "dairy"], "shared", "15–20 min"),
  D("arrabbiata", "Penne Arrabbiata", "Italian", ["spicy", "tangy"], ["soft"], 349, "vegan", ["gluten"], "individual", "10–15 min"),
  D("alfredo", "Creamy Alfredo Pasta", "Italian", ["rich"], ["creamy"], 379, "veg", ["gluten", "dairy"], "individual", "10–15 min"),
  D("burrata-salad", "Pesto Burrata Salad", "Italian", ["fresh", "herby"], ["creamy"], 429, "veg", ["dairy", "nuts"], "shared", "5–10 min"),
  D("risotto", "Mushroom Risotto", "Italian", ["rich", "earthy", "umami"], ["creamy"], 449, "veg", ["dairy"], "individual", "20–25 min"),
  D("tiramisu", "Tiramisu", "Italian", ["sweet", "rich"], ["creamy"], 299, "veg", ["dairy", "gluten", "egg"], "individual", "5 min"),
  D("chicken-tacos", "Chipotle Chicken Tacos", "Mexican", ["smoky", "spicy", "tangy"], ["crunchy"], 369, "nonveg", ["gluten"], "shared", "10–15 min"),
  D("burrito-bowl", "Black Bean Burrito Bowl", "Mexican", ["tangy", "fresh", "spicy"], ["soft"], 339, "vegan", [], "individual", "10–15 min"),
  D("nachos", "Loaded Nachos", "Mexican", ["rich", "spicy"], ["crunchy"], 329, "veg", ["dairy"], "shared", "10–15 min"),
  D("street-corn", "Charred Street Corn", "Mexican", ["smoky", "tangy"], ["creamy"], 229, "veg", ["dairy"], "shared", "10 min"),
  D("churros", "Churros & Chocolate", "Mexican", ["sweet"], ["crispy"], 249, "veg", ["gluten", "dairy"], "shared", "10 min"),
  D("hummus", "Hummus & Warm Pita", "Mediterranean", ["earthy", "tangy"], ["creamy"], 279, "vegan", ["gluten", "sesame"], "shared", "5–10 min"),
  D("falafel-wrap", "Falafel Wrap", "Mediterranean", ["herby", "earthy"], ["crispy"], 299, "vegan", ["gluten", "sesame"], "individual", "10–15 min"),
  D("grilled-fish", "Lemon Butter Grilled Fish", "Mediterranean", ["fresh", "tangy", "grilled"], ["soft"], 549, "nonveg", ["fish", "dairy"], "individual", "20–25 min"),
];
const dish = id => DISHES.find(d => d.id === id);

// Liking a photo, ordering a dish and enjoying a dish are different signals,
// so they do not move the taste graph by the same amount.
const W = { swipe: 1, order: 2, feedback: 4 };

const newProfile = () => ({
  name: "",                // first name from sign-up
  sig: {},                 // "t:spicy" | "x:crispy" | "c:Italian" -> { pos, neg }
  diet: null,              // null | "veg" | "vegan" — only ever set by the guest
  allergens: [],           // only ever set by the guest
  confirmed: false,        // restrictions explicitly confirmed, never inferred
  budget: 0, mood: "any",
  memory: {},              // dishId -> "enjoyed" | "disliked"
  share: { taste: true, spending: true, memory: true },
  imported: [],            // history sources the guest chose to bring in
  stamps: [],              // passport stamps earned: history, taste, safe, table, order, paid
  wallet: 0, coins: 0,     // rupees in the passport wallet; reward coins (1 coin = ₹1 once converted)
});

const keys = d => [...d.taste.map(t => "t:" + t), ...d.texture.map(t => "x:" + t), "c:" + d.cuisine];
const bump = (p, k, side, w) => { (p.sig[k] ||= { pos: 0, neg: 0 })[side] += w; };
const learn = (p, d, liked, w) => keys(d).forEach(k => bump(p, k, liked ? "pos" : "neg", w));
const pref = (p, k) => { const s = p.sig[k]; return s ? (s.pos - s.neg) / (s.pos + s.neg + 2) : 0; };
const signals = p => Object.values(p.sig).reduce((n, s) => n + s.pos + s.neg, 0);

// Hard filter. Runs on the guest's confirmed restrictions only.
const allowed = (p, d) =>
  !(p.diet === "veg" && d.diet === "nonveg") && !(p.diet === "vegan" && d.diet !== "vegan") &&
  !d.allergens.some(a => p.allergens.includes(a));
const blockers = (p, d) => [
  ...(p.diet === "veg" && d.diet === "nonveg" ? ["not vegetarian"] : []),
  ...(p.diet === "vegan" && d.diet !== "vegan" ? ["not vegan"] : []),
  ...d.allergens.filter(a => p.allergens.includes(a)).map(a => "contains " + a),
];

const familiarity = (p, d) => { const ks = keys(d); return ks.filter(k => p.sig[k]?.pos > 0).length / ks.length; };

// Taste compatibility + current intent + budget + memory -> illustrative 1..99 score.
function match(p, d) {
  const tags = keys(d).slice(0, -1);
  const tagAff = tags.reduce((s, k) => s + pref(p, k), 0) / tags.length;
  let s = 50 + 50 * (0.65 * tagAff + 0.35 * pref(p, "c:" + d.cuisine));
  if (p.share.spending && p.budget && d.price > p.budget) s -= 15;
  if (p.share.memory && p.memory[d.id]) s += p.memory[d.id] === "enjoyed" ? 10 : -25;
  const has = t => d.taste.includes(t) || d.texture.includes(t);
  if (p.mood === "light") s += (has("fresh") || has("herby") ? 8 : 0) - (has("rich") ? 8 : 0);
  if (p.mood === "comfort") s += has("rich") || has("creamy") ? 8 : 0;
  if (p.mood === "adventurous") s += 12 * (1 - familiarity(p, d));
  return Math.max(1, Math.min(99, Math.round(s)));
}

function why(p, d) {
  const liked = keys(d).filter(k => pref(p, k) > 0.15).sort((a, b) => pref(p, b) - pref(p, a)).slice(0, 2).map(k => k.slice(2));
  if (p.share.memory && p.memory[d.id] === "enjoyed") return "You enjoyed this before";
  return liked.length ? "Because you like " + liked.join(" and ") : "Outside your usual — a stretch pick";
}

// Three discovery sections so personalisation does not become a filter bubble.
function menu(p) {
  const ok = DISHES.filter(d => allowed(p, d));
  if (!p.share.taste || !signals(p)) return { plain: true, fav: [], fresh: [], explore: [], all: DISHES };
  const scored = ok.map(d => ({ d, score: match(p, d), fam: familiarity(p, d) })).sort((a, b) => b.score - a.score);
  const knownCuisine = x => pref(p, "c:" + x.d.cuisine) > 0;
  const fav = scored.filter(x => knownCuisine(x) && x.score >= 60).slice(0, 4);
  const fresh = scored.filter(x => !knownCuisine(x) && x.score >= 55).slice(0, 4);
  const used = new Set([...fav, ...fresh].map(x => x.d.id));
  const explore = scored.filter(x => !used.has(x.d.id) && p.memory[x.d.id] !== "disliked" && x.score >= 35)
    .sort((a, b) => a.fam - b.fam || b.score - a.score).slice(0, 3);
  return { plain: false, fav, fresh, explore, all: DISHES };
}

// Temporary collective profile for one table. Nobody's restriction is overridden,
// and the min term stops a majority favourite from sidelining one person.
function groupMenu(members) {
  const rows = DISHES.filter(d => d.portion === "shared").map(d => {
    const out = members.filter(m => !allowed(m.p, d)).map(m => m.name);
    const each = members.map(m => match(m.p, d));
    const score = Math.round(0.6 * each.reduce((a, b) => a + b, 0) / each.length + 0.4 * Math.min(...each));
    return { d, each, score, out };
  });
  const shared = rows.filter(r => !r.out.length).sort((a, b) => b.score - a.score).slice(0, 5);
  const solo = members.map(m => {
    const best = DISHES.filter(d => d.portion === "individual" && allowed(m.p, d))
      .map(d => ({ d, score: match(m.p, d) })).sort((a, b) => b.score - a.score)[0];
    return { name: m.name, ...best };
  });
  return { shared, solo, leftOut: rows.filter(r => r.out.length).length };
}

function feedback(p, d, { again, spice, expect }) {
  const enjoyed = again && expect !== "worse";
  learn(p, d, enjoyed, W.feedback + (expect === "better" ? 1 : 0));
  if (spice !== "right" && d.taste.includes("spicy")) bump(p, "t:spicy", spice === "mild" ? "pos" : "neg", 2);
  p.memory[d.id] = enjoyed ? "enjoyed" : "disliked";
}

// Food history the guest brings from elsewhere, with consent. SAMPLE DATA: the prototype
// does not connect to or scrape any service. The real product would use each
// service's own export or a consented account link.
const H = (name, cuisine, taste, texture, rating) => ({ name, cuisine, taste, texture, rating });
const SOURCES = {
  zomato: { label: "Zomato", kind: "orders and ratings", items: [
    H("Chicken Biryani", "North Indian", ["spicy", "rich"], ["soft"], 5), H("Paneer Butter Masala", "North Indian", ["rich", "tangy"], ["creamy"], 4),
    H("Hakka Noodles", "Asian", ["umami", "spicy"], ["soft"], 4), H("Chilli Chicken", "Asian", ["spicy", "umami"], ["crispy"], 5),
    H("Steamed Momos", "Asian", ["umami"], ["soft"], 5), H("Masala Dosa", "South Indian", ["tangy", "spicy"], ["crispy"], 4),
    H("Margherita Pizza", "Italian", ["tangy", "fresh"], ["crispy"], 3), H("Gulab Jamun", "North Indian", ["sweet"], ["soft"], 2)] },
  swiggy: { label: "Swiggy", kind: "orders and reorders", items: [
    H("Schezwan Fried Rice", "Asian", ["spicy", "umami"], ["soft"], 5), H("Korean Fried Chicken", "Korean", ["sweet", "spicy"], ["crispy"], 5),
    H("Dal Tadka & Roti", "North Indian", ["smoky", "rich"], ["soft"]), H("Thai Red Curry", "Asian", ["spicy", "herby"], ["creamy"]),
    H("Peri Peri Fries", "Mexican", ["spicy"], ["crispy"]), H("Cold Coffee", "Italian", ["sweet"], ["creamy"], 2)] },
  gmail: { label: "Gmail", kind: "food receipts and bookings", items: [
    H("Receipt · a ramen bar, twice", "Japanese", ["umami", "rich"], ["soft"], 5), H("Booking · a Korean grill", "Korean", ["smoky", "grilled", "umami"], ["soft"], 5),
    H("Receipt · a wood-fired pizzeria", "Italian", ["smoky", "tangy"], ["crispy"], 4), H("Receipt · a taco stand", "Mexican", ["smoky", "spicy", "tangy"], ["crunchy"]),
    H("Refund · a dessert café", "Italian", ["sweet", "rich"], ["creamy"], 2)] },
};
// An imported order counts like an order; a rating counts like feedback. Restrictions are never read from history.
function importHistory(p, key) {
  if (p.imported.includes(key)) return 0;
  for (const it of SOURCES[key].items) {
    learn(p, it, true, W.order);
    if (it.rating && it.rating !== 3) learn(p, it, it.rating >= 4, W.feedback);
  }
  p.imported.push(key);
  return SOURCES[key].items.length;
}
const topTraits = (p, n = 3) => Object.keys(p.sig).filter(k => !k.startsWith("c:") && pref(p, k) > 0)
  .sort((a, b) => pref(p, b) - pref(p, a)).slice(0, n).map(k => k.slice(2));

const pct = (p, k) => Math.round(50 + 50 * pref(p, k));
const dna = (p, prefix) => Object.keys(p.sig).filter(k => k.startsWith(prefix))
  .map(k => ({ name: k.slice(2), pct: pct(p, k) })).sort((a, b) => b.pct - a.pct);

// Sample people for the prototype. Built from the same signals a real guest would generate.
function sample(likes, dislikes, extra = {}) {
  const p = Object.assign(newProfile(), { confirmed: true }, extra);
  likes.forEach(id => { learn(p, dish(id), true, W.order + W.feedback); p.memory[id] = "enjoyed"; });
  dislikes.forEach(id => { learn(p, dish(id), false, W.feedback); p.memory[id] = "disliked"; });
  return p;
}
const returningGuest = () => sample(["kimchi-rice", "dumplings", "paneer-tikka", "truffle-pizza", "green-curry"], ["tiramisu"], { budget: 500, wallet: 300, coins: 40 });
const FRIENDS = [
  { name: "Aman", note: "Loves smoky and spicy", p: sample(["tandoori-chicken", "butter-chicken", "chicken-tacos", "korean-chicken", "paneer-tikka"], ["burrata-salad", "salmon-roll"]) },
  { name: "Riya", note: "Vegetarian", p: sample(["truffle-pizza", "alfredo", "risotto", "chilli-paneer", "tiramisu"], ["kimchi-rice"], { diet: "veg" }) },
  { name: "Rahul", note: "Nut allergy · prefers mild", p: sample(["dumplings", "miso-ramen", "tofu-bao", "truffle-pizza"], ["arrabbiata", "tandoori-chicken"], { allergens: ["nuts"] }) },
];

// ---- Table: one shared order -------------------------------------------------
// members: [{ id, p }]. A member with no taste yet (someone added without a phone) still
// has their restrictions honoured, but does not pull the match score either way.
function tablePicks(members) {
  const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
  const rate = d => {
    const each = members.map(m => !allowed(m.p, d) ? 0 : signals(m.p) ? match(m.p, d) : null);   // 0 = can't eat, null = can eat, taste unknown
    const known = each.filter(v => v);
    return { d, each, can: members.filter(m => allowed(m.p, d)).map(m => m.id),
             score: known.length ? Math.round(0.6 * avg(known) + 0.4 * Math.min(...known)) : 50 };
  };
  const all = DISHES.map(rate), byScore = (a, b) => b.score - a.score;
  const everyone = all.filter(r => r.d.portion === "shared" && r.can.length === members.length).sort(byScore).slice(0, 4);
  const solo = members.map((m, i) => {
    if (!signals(m.p)) return null;
    const best = all.filter(r => r.d.portion === "individual" && r.each[i]).sort((a, b) => b.each[i] - a.each[i])[0];
    return best && { id: m.id, row: best, score: best.each[i] };
  }).filter(Boolean);
  return { everyone, solo, all };
}

// items: [{ id, for: [memberId] }]. "items" mode: each dish is split between the people having it.
// "equal" mode: everything is split between everyone. 5% tax. Shares always add up to the total.
const TAX = 0.05;
function splitBill(items, ids, mode = "items") {
  const sub = Object.fromEntries(ids.map(i => [i, 0]));
  let subtotal = 0;
  for (const it of items) {
    const price = dish(it.id).price, who = mode === "equal" || !it.for.length ? ids : it.for;
    subtotal += price; who.forEach(i => { sub[i] += price / who.length; });
  }
  const total = Math.round(subtotal * (1 + TAX));
  const rows = ids.map(id => ({ id, amount: Math.round(sub[id] * (1 + TAX)) }));
  if (rows.length) rows[0].amount += total - rows.reduce((a, r) => a + r.amount, 0);   // rounding lands on the first person
  return { rows, subtotal, tax: total - subtotal, total };
}
const coinsFor = paid => Math.floor(paid * 0.05);   // 5% back when you pay in the app
