// node dev/test-food-passport.mjs — fails if the taste-graph rules in food-passport.js break.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../food-passport.js", import.meta.url), "utf8");
const fp = new Function(src + "; return { DISHES, dish, W, newProfile, learn, allowed, match, menu, groupMenu, feedback, returningGuest, FRIENDS, SOURCES, importHistory, topTraits, signals };")();
const { DISHES, dish, W, newProfile, learn, allowed, match, menu, groupMenu, feedback, returningGuest, FRIENDS, SOURCES, importHistory, topTraits, signals } = fp;

// PRD: 30–50 structured dishes
assert.ok(DISHES.length >= 30 && DISHES.length <= 50, "dish count " + DISHES.length);
assert.equal(new Set(DISHES.map(d => d.id)).size, DISHES.length, "dish ids unique");

// Restrictions are a hard filter: a vegan with a soy allergy never sees a blocked dish in any section.
const vegan = Object.assign(returningGuest(), { diet: "vegan", allergens: ["soy"] });
const m = menu(vegan);
for (const x of [...m.fav, ...m.fresh, ...m.explore]) {
  assert.equal(x.d.diet, "vegan", x.d.name);
  assert.ok(!x.d.allergens.includes("soy"), x.d.name);
}

// Sections never repeat a dish.
const r = menu(returningGuest());
const ids = [...r.fav, ...r.fresh, ...r.explore].map(x => x.d.id);
assert.equal(new Set(ids).size, ids.length, "sections overlap");
assert.ok(r.fav.length && r.explore.length, "returning guest gets favourites and exploration");

// No signals, or taste not shared -> plain menu, no made-up scores.
assert.ok(menu(newProfile()).plain);
assert.ok(menu(Object.assign(returningGuest(), { share: { taste: false, spending: true, memory: true } })).plain);

// Enjoying outweighs liking a photo: one bad meal beats one swipe right.
const p = newProfile(), d = dish("kimchi-rice");
learn(p, d, true, W.swipe);
const afterSwipe = match(p, d);
assert.ok(afterSwipe > 50);
feedback(p, d, { again: false, spice: "hot", expect: "worse" });
assert.ok(match(p, d) < 50, "feedback should outweigh the swipe");
assert.equal(p.memory[d.id], "disliked");

// Budget only counts when spending is shared.
const b = Object.assign(returningGuest(), { budget: 300 });
const shared = match(b, dish("truffle-pizza"));
b.share.spending = false;
assert.ok(match(b, dish("truffle-pizza")) > shared);

// Group: nothing recommended for the table breaks anyone's restriction (Riya veg, Rahul nuts).
const members = [{ name: "You", p: returningGuest() }, ...FRIENDS];
const g = groupMenu(members);
assert.ok(g.shared.length, "table gets shared recommendations");
for (const row of g.shared) for (const mem of members) assert.ok(allowed(mem.p, row.d), row.d.name + " / " + mem.name);
for (const s of g.solo) assert.ok(allowed(members.find(x => x.name === s.name).p, s.d));
// The min term: the group score never exceeds the plain average.
for (const row of g.shared) assert.ok(row.score <= Math.round(row.each.reduce((a, c) => a + c, 0) / row.each.length));

// Imported history builds taste, is idempotent, and never sets a restriction.
const imp = newProfile();
assert.equal(importHistory(imp, "zomato"), SOURCES.zomato.items.length);
const once = signals(imp);
assert.ok(once > 0 && importHistory(imp, "zomato") === 0 && signals(imp) === once, "import is idempotent");
Object.keys(SOURCES).forEach(k => importHistory(imp, k));
assert.equal(imp.diet, null); assert.deepEqual(imp.allergens, []); assert.equal(imp.confirmed, false);
assert.ok(topTraits(imp).includes("spicy"), "history of spicy orders shows up: " + topTraits(imp));
assert.ok(!menu(imp).plain && menu(imp).fav.length, "an imported history is enough to personalise the menu");
// A 2-star rating outweighs the order itself.
assert.ok(match(imp, dish("tiramisu")) < match(imp, dish("chilli-paneer")));

console.log("food-passport: all checks passed", { dishes: DISHES.length, table: g.shared.map(x => `${x.d.name} ${x.score}%`) });
