// Stir-up Sunday: the dates 2027 to 2031, the facts, one scene for each time
// of day, and the story checked moment by moment from the pictures' places:
// each of the family stirs in turn with eyes shut and the spoon goes the same
// way round, the bowl goes from hand to hand, the coin is seen falling in,
// the ingredients come out, the covered pot steams and goes up on the shelf,
// and no face is ever covered.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "stir-up-sunday-gb";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "cloudy", condition: "cloudy", band: "cool", phase: "afternoon", rising: false, ...extra });
const P = I.plan(ctx());
const STEP = 25;
const times = (scene) => Array.from({ length: Math.floor(I.DUR[scene] / STEP) + 1 }, (_, i) => i * STEP);
const layers = (scene, t, plan = P) => I.layers(plan, scene, t);
const layer = (L, key) => L.find((l) => l.key === key);
// The art pixels a layer paints (its frame's, not the outline).
const pixels = (l) => {
  const out = new Set();
  I.ART[l.sp].frames[l.f].forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") out.add(`${l.x + x},${l.y + y}`); }));
  return out;
};
const handsOf = (p) => { const q = I.POSES[p.pose]; return [q.l, q.r].map(([x, y]) => ({ x: p.x + x, y })); };
const stirring = (p) => p.pose.startsWith("stir");

describe("Stir-up Sunday on the calendar", () => {
  test("2027 to 2031: one day, the Sunday from 20 to 26 November, nothing before or after", () => {
    const want = { 2027: 21, 2028: 26, 2029: 25, 2030: 24, 2031: 23 };
    for (const [y, d] of Object.entries(want)) {
      const n = T.DAY.num(+y, 11, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.deepEqual(at(0), [ID, "day", 0], `${y}-11-${d}`);
      assert.equal(at(-1), null, `${y}: no lead-up`);
      assert.equal(at(1), null, `${y}: no afterglow`);
      assert.equal(new Date(+y, 10, d).getDay(), 0, "a Sunday");
    }
  });
  test("the facts: the United Kingdom, nationwide, no lead-up and no afterglow, 0.3.4", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "Stir-up Sunday");
    assert.equal(S.aka, undefined, "the research lists no other name");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("a scene for every time of day", () => {
  const cells = CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })));
  test("asleep, wake, gather, stir, steam, then the pot put away and kept", () => {
    assert.deepEqual(cells.map((p) => p.scene), ["asleep", "wake", "gather", "stir", "steam", "kept"]);
    assert.deepEqual(cells.map((p) => p.opener), [null, null, null, null, null, "shelve"]);
  });
  test("the stove is out in the small hours only; the lamp is lit from dusk, and by fog", () => {
    assert.deepEqual(cells.map((p) => p.fire), [false, true, true, true, true, true]);
    assert.deepEqual(cells.map((p) => p.lamp), [false, false, false, false, true, true]);
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog", phase: "morning" })).lamp, true);
  });
  test("every scene shows someone: the family, or the cat in the small hours", () => {
    for (const scene of Object.keys(I.DUR)) {
      const L = layers(scene, I.DUR[scene] / 2);
      assert.ok(L.some((l) => l.key.startsWith("head-") || l.key === "cat"), scene);
    }
  });
});

describe("the heart: each stirs in turn and wishes", () => {
  const spans = I.FAMILY.map(() => []);
  for (const t of times("stir")) for (const p of I.state("stir", t).people) if (stirring(p)) spans[p.i].push({ t, p, s: I.state("stir", t) });

  test("the whole family, two children among them, stirs: mum, then the girl, dad and the boy", () => {
    assert.equal(I.FAMILY.length, 4);
    assert.equal(I.FAMILY.filter((f) => !f.adult).length, 2);
    const first = spans.map((s) => s[0].t);
    assert.deepEqual([...first].sort((a, b) => a - b), first);
    for (const s of spans) assert.ok(s.length * STEP >= 2000, "a stir long enough to see");
  });
  test("whoever makes a wish has both eyes shut, with a star over them; nobody else's eyes are shut", () => {
    for (let i = 0; i < 4; i++) {
      const wish = spans[i].filter((x) => x.t < I.turnStart(i) + I.TURN.grip + I.TURN.stir);
      for (const { t, p, s } of wish) {
        assert.equal(p.face, "shut", `person ${i} at ${t}`);
        assert.equal(layer(layers("stir", t), `head-${I.FAMILY[i].id}`).f, I.FACES.indexOf("shut"));
        assert.deepEqual(s.people.filter((q) => q.face === "shut").map((q) => q.i), [i], `only the stirrer at ${t}`);
      }
      assert.ok(wish.some((x) => x.s.star && x.s.star.i === i), "the wish");
    }
  });
  test("the spoon goes round the bowl clockwise, the same way for everyone, the hand with it", () => {
    for (let i = 0; i < 4; i++) {
      const seq = spans[i].filter((x) => x.t < I.turnStart(i) + I.TURN.grip + I.TURN.stir).map((x) => x.s.bowl.spoon);
      const steps = seq.slice(1).map((k, j) => (k - seq[j] + 8) % 8).filter((d) => d);
      assert.ok(steps.length >= 15, `two turns (${steps.length})`);
      assert.ok(steps.every((d) => d === 1), `person ${i} goes one way`);
    }
    // the eight places go round one way (every turn the same sign)
    I.KNOB.forEach(([x, y], k) => { const [x2, y2] = I.KNOB[(k + 2) % 8]; assert.ok(x * y2 - y * x2 > 0, `quarter ${k}`); });
  });
  test("one bowl, always on the table and always in somebody's hand, passed to the next place only", () => {
    let last = I.SLOT[0];
    const order = [];
    for (const t of times("stir")) {
      const s = I.state("stir", t), L = layers("stir", t);
      if (s.people[0].op === 0) continue;
      assert.equal(L.filter((l) => l.sp === "bowl").length, 1, `one bowl at ${t}`);
      assert.equal(s.bowl.y, 30);
      const held = s.people.flatMap(handsOf).filter((h) => Math.abs(Math.abs(h.x - s.bowl.x) - 8) <= 1 && h.y >= 26 && h.y <= 28);
      assert.ok(held.length >= 1, `the bowl in no hand at ${t}`);
      assert.ok(Math.abs(s.bowl.x - last) <= 5, `the bowl jumped at ${t}: ${last} to ${s.bowl.x}`);
      last = s.bowl.x;
      const i = I.SLOT.indexOf(s.bowl.x);
      if (i >= 0 && order[order.length - 1] !== i) order.push(i);
    }
    assert.deepEqual(order, [0, 1, 2, 3, 2, 1, 0], "along the table and back again, ready for the next turn");
  });
  test("a silver coin is held up, falls and goes into the mixture, after the first stir and before the others", () => {
    const seen = times("stir").filter((t) => I.state("stir", t).coin);
    assert.ok(seen[0] >= I.turnStart(0) + I.TURN.grip + I.TURN.stir && seen[seen.length - 1] < I.turnStart(1));
    assert.ok((seen[seen.length - 1] - seen[0]) >= 1500, "long enough to notice");
    const at = seen.map((t) => ({ t, ...I.state("stir", t).coin, bowl: I.state("stir", t).bowl }));
    assert.ok(at[0].y < 16, "held up high first");
    for (let k = 1; k < at.length; k++) assert.ok(at[k].y >= at[k - 1].y, "only ever down");
    const last = at[at.length - 1];
    assert.ok(Math.abs(last.x - last.bowl.x) <= 4 && last.y >= 24, "ends in the bowl");
    assert.ok(new Set(at.filter((a) => a.x === last.x).map((a) => a.y)).size >= 5, "seen falling, step by step");
    // until it falls it is in a hand
    for (const a of at.filter((x) => x.y < 19 || x.x < last.x)) {
      const hands = handsOf(I.state("stir", a.t).people[0]);
      assert.ok(hands.some((h) => Math.abs(h.x - a.x) <= 3 && h.y >= a.y && h.y - a.y <= 3), `the coin in no hand at ${a.t}`);
    }
  });
});

describe("the rest of the day", () => {
  test("the morning: dried fruit, peel, breadcrumbs, spice, sugar and the big bowl, each carried in two hands and set on the table", () => {
    const names = ["fruit", "peel", "crumbs", "spice", "sugar"];
    const end = I.state("gather", I.DUR.gather);
    assert.deepEqual(end.items.map((x) => x.name).sort(), [...names].sort());
    assert.ok(end.items.every((x) => x.y === 30) && end.bowl.y === 30, "all on the table");
    const xs = end.items.map((x) => x.x).sort((a, b) => a - b);
    xs.slice(1).forEach((x, i) => assert.ok(x - xs[i] >= 7, "side by side, none on another"));
    assert.ok(xs[0] - end.bowl.x >= 9, "beside the bowl");
    for (const t of times("gather")) {
      const s = I.state("gather", t);
      for (const it of s.items) if (it.y < 28) assert.ok(s.people.flatMap(handsOf).filter((h) => Math.abs(h.x - it.x) <= 5 && Math.abs(h.y - it.y) <= 1).length >= 1, `${it.name} in no hand at ${t}`);
      for (const n of names) assert.ok(s.items.filter((x) => x.name === n).length <= 1);
    }
  });
  test("dawn: the empty bowl is carried in and set down", () => {
    const end = I.state("wake", I.DUR.wake);
    assert.deepEqual([end.bowl.y, end.bowl.full], [30, false]);
    assert.equal(I.state("wake", 2000).bowl.y, 26, "carried first");
  });
  test("dusk: the covered pot on the stove steams and the clock goes round; nowhere else does it steam", () => {
    for (const t of times("steam")) {
      const L = layers("steam", t, I.plan(ctx({ phase: "dusk" })));
      assert.ok(layer(L, "steam"), `steam at ${t}`);
      assert.deepEqual([layer(L, "pot").x, layer(L, "pot").y], [3, 20]);
    }
    assert.ok(new Set(times("steam").map((t) => I.state("steam", t).clock)).size === 8);
    for (const scene of ["asleep", "wake", "gather", "stir", "shelve", "kept"]) assert.ok(times(scene).every((t) => !I.state(scene, t).steam), scene);
  });
  test("the evening: the pot goes from the stove to the shelf, in a hand all the way, and stays there", () => {
    const start = I.state("shelve", 0).pot, end = I.state("shelve", I.DUR.shelve).pot;
    assert.deepEqual([start.x, start.y], I.STOVE_POT);
    assert.deepEqual([end.x, end.y], I.SHELF_POT);
    let last = start;
    for (const t of times("shelve")) {
      const s = I.state("shelve", t), pot = s.pot;
      assert.equal(layers("shelve", t).filter((l) => l.sp === "pot").length, 1);
      assert.ok(Math.abs(pot.x - last.x) <= 14 && Math.abs(pot.y - last.y) <= 8, `the pot jumped at ${t}`);
      last = pot;
      const rest = [I.STOVE_POT, I.SHELF_POT].some(([x, y]) => pot.x === x && pot.y === y);
      if (!rest) assert.ok(handsOf(s.people[0]).some((h) => Math.abs(h.x - pot.x) <= 8 && Math.abs(h.y - pot.y) <= 1), `the pot in no hand at ${t}: ${pot.x},${pot.y}`);
    }
    assert.equal(I.state("kept", 4000).pot.y, I.SHELF_POT[1]);
  });
  test("no face is ever covered: not by the bowl, spoon, coin, pot, ingredients, a hand or the cat", () => {
    const bad = [];
    for (const scene of Object.keys(I.DUR)) for (const t of times(scene)) {
      const L = layers(scene, t), heads = L.filter((l) => l.key.startsWith("head-")).map((l) => ({ l, px: pixels(l) }));
      const over = L.filter((l) => l.key === "bowl" || l.key === "spoon" || l.key === "coin" || l.key === "pot" || l.key === "cat" || l.key.startsWith("item-") || l.key.startsWith("hands-"));
      for (const o of over) for (const q of pixels(o)) for (const h of heads) if (h.px.has(q) && !bad.some((b) => b.startsWith(`${scene}: ${o.key} on ${h.l.key}`))) bad.push(`${scene}: ${o.key} on ${h.l.key} at ${t} (${q})`);
      for (const a of heads) for (const b of heads) if (a !== b && [...a.px].filter((q) => b.px.has(q)).length > 6 && !bad.some((x) => x.startsWith(`${scene}: heads`))) bad.push(`${scene}: heads ${a.l.key} and ${b.l.key} at ${t}`);
    }
    assert.deepEqual(bad, []);
  });
  test("one floor: the stove, the table and everyone's feet stand on the kitchen's bottom row", () => {
    const L = layers("stir", 3000), bottom = (l) => Math.max(...[...pixels(l)].map((q) => +q.split(",")[1]));
    for (const key of ["stove", "table", ...I.FAMILY.map((f) => `body-${f.id}`)]) assert.equal(bottom(layer(L, key)), 42, key);
  });
});

describe("the weather, seen from indoors", () => {
  test("the window differs in every family and in the wind; frost in the cold, a drop on each brow in the heat", () => {
    const frame = (o) => { const p = I.plan(ctx(o)); return [p.sky, layer(layers("stir", 3000, p), "weather").f].join(":"); };
    const all = Object.entries(FAMILIES).map(([family, condition]) => frame({ family, condition }));
    all.push(frame({ family: "cloudy", condition: "windy" }));
    assert.equal(new Set(all).size, all.length);
    for (const phase of ["morning", "dusk", "night"]) assert.equal(new Set(Object.entries(FAMILIES).map(([family, condition]) => frame({ family, condition, phase }))).size, 8, phase);
    for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = I.plan(ctx({ band })), L = layers("stir", 3000, p);
      assert.equal(!!layer(L, "frost"), band === "freezing" || band === "cold", band);
      assert.equal(L.filter((l) => l.sp === "drop").length, band === "hot" ? 4 : 0, band);
    }
  });
  test("indoors nobody wears anything for the weather, and the pictures are only these", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) assert.ok(layers("stir", 3000, I.plan(ctx({ family, condition }))).every((l) => !["umbrella", "snow", "shades"].includes(l.sp)), family);
    const family = I.FAMILY.flatMap((f) => [f.id, `${f.id}Head`, `${f.id}Hands`]);
    assert.deepEqual(Object.keys(I.ART).sort(), [...family, "bowl", "spoon", "coin", "fruit", "peel", "crumbs", "sugar", "spice", "pot", "steam", "stove", "table", "shelf", "sky", "weather", "frost", "clock", "lamp", "cat", "star", "drop", "splash"].sort(), "no bottle, no flag, no flame, no pudding");
  });
});
