// Stir-up Sunday: the dates 2027 to 2031, the facts, one scene for each time
// of day, and the story checked moment by moment from the pictures' places:
// each of the family stirs in turn with eyes shut and the spoon goes the same
// way round, the bowl goes from hand to hand, the coin is seen falling in,
// the ingredients come out, the mixture goes into the pot, which steams and
// is put up on the shelf once a day; every sequence starts from what the one
// before it left standing, everything lies inside the box, and no face is
// ever covered.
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
const DOOR = { ...P, door: true };
const layers = (scene, t, plan = P, turn = 0) => I.layers(plan, scene, t, turn);
// Every scene with every turn of it that differs.
const TURNS = { asleep: [0], wake: [0, 1, 2], gather: [0, 1, 2], stir: [0], pot: [0], steam: [0, 1, 2], shelve: [0], kept: [0, 1, 2] };
const ALL = Object.entries(TURNS).flatMap(([scene, list]) => list.map((turn) => [scene, turn]));
const layer = (L, key) => L.find((l) => l.key === key);
// The art pixels a layer paints (its frame's, not the outline).
const pixels = (l) => {
  const out = new Set();
  I.ART[l.sp].frames[l.f].forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") out.add(`${l.x + x},${l.y + y}`); }));
  return out;
};
// The box a layer paints in, in art pixels: [left, top, right, bottom].
const EXTENT = new Map();
const extent = (l) => {
  const k = `${l.sp}:${l.f}`;
  if (!EXTENT.has(k)) { const q = [...pixels({ ...l, x: 0, y: 0 })].map((s) => s.split(",").map(Number)), xs = q.map((p) => p[0]), ys = q.map((p) => p[1]); EXTENT.set(k, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]); }
  const [a, b, c, d] = EXTENT.get(k);
  return [l.x + a, l.y + b, l.x + c, l.y + d];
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
  test("asleep, wake, gather, stir, steam after the mixture went into the pot, kept after it was put away", () => {
    assert.deepEqual(cells.map((p) => p.scene), ["asleep", "wake", "gather", "stir", "steam", "kept"]);
    assert.deepEqual(cells.map((p) => p.opener), [null, null, null, null, "pot", "shelve"]);
  });
  test("the mixture goes into the pot once a day and the pot is put away once a day: what the date has seen is not done again", () => {
    const at = (phase, st) => I.plan(ctx({ phase, rising: false }), st);
    assert.equal(at("dusk", { potted: true }).opener, null);
    assert.equal(at("night", { potted: true }).opener, "shelve", "an evening of its own");
    assert.equal(at("night", { shelved: true }).opener, null);
    assert.equal(at("night", { shelved: true }).scene, "kept");
    // the marks stand for what has just been seen: the lid on, the pot on the shelf
    const [mark, done] = I.SEEN.pot, [mark2, done2] = I.SEEN.shelve;
    assert.deepEqual([mark, mark2], ["potted", "shelved"]);
    assert.equal(I.state("pot", done).lid, null, "the lid is on");
    assert.deepEqual([I.state("shelve", done2).pot.x, I.state("shelve", done2).pot.y], I.SHELF_POT);
    assert.ok(I.DUR.pot - done >= 1500 && I.DUR.shelve - done2 >= 1500, "seen for a while in the same sequence");
  });
  test("the lantern is lit from dusk, never by the fog outside; the stove and the pot are seen from dusk on, never before", () => {
    assert.deepEqual(cells.map((p) => p.lamp), [false, false, false, false, true, true]);
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ family: "fog", condition: "fog", phase, rising })).lamp), [false, false, false, false, true, true], "fog changes nothing indoors");
    for (const [scene, turn] of ALL) {
      const L = layers(scene, 3000, P, turn), dusk = ["pot", "steam", "shelve", "kept"].includes(scene);
      assert.equal(!!layer(L, "stove"), dusk, scene);
      assert.equal(!!layer(L, "pot"), dusk, scene);
      assert.equal(!!layer(L, "table"), !dusk, scene);
    }
  });
  test("the glass shows the sun high by day, low at the sill at dawn and dusk, the moon at night and on a clear night's dusk", () => {
    assert.deepEqual(cells.map((p) => p.orb), ["moon", "low", "day", "day", "low", "moon"]);
    assert.equal(I.plan(ctx({ phase: "dusk", family: "clear", condition: "clear-night" })).orb, "moon");
    assert.equal(I.plan(ctx({ phase: "dusk", family: "clear", condition: "sunny" })).orb, "low");
  });
  test("every scene shows someone: the family, or the cat in the small hours", () => {
    for (const [scene, turn] of ALL) {
      const L = layers(scene, I.DUR[scene] / 2, P, turn);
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
      const held = s.people.flatMap(handsOf).filter((h) => Math.abs(Math.abs(h.x - s.bowl.x) - 7) <= 1 && h.y >= 26 && h.y <= 28);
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
    const up = at.filter((a) => a.y === at[0].y);
    assert.ok((up.length - 1) * STEP >= 1500, "held up long enough to be known for a coin");
    assert.ok(up.some((a) => a.f === 1) && up.some((a) => a.f === 0), "it glints once");
    for (const a of up) {
      // clear of every round or pale thing: only on the red jumper, and nobody looks elsewhere
      const L = layers("stir", a.t), coin = pixels(layer(L, "coin")), body = pixels(layer(L, "body-mum"));
      assert.ok([...coin].every((q) => body.has(q)), `the coin off the jumper at ${a.t}`);
      assert.ok(I.state("stir", a.t).people.slice(1).every((p) => p.face === "left"), "all look at it");
    }
    for (let k = 1; k < at.length; k++) assert.ok(at[k].f === 2 || at[k].y >= at[k - 1].y, "only ever down");
    const last = at[at.length - 1];
    assert.ok(Math.abs(last.x - last.bowl.x) <= 4 && last.y >= 23 && last.f === 2, "ends in the bowl");
    assert.ok(new Set(at.map((a) => a.y)).size >= 6, "seen falling, step by step");
    for (const a of up) {
      const hands = handsOf(I.state("stir", a.t).people[0]);
      assert.ok(hands.some((h) => Math.abs(h.x - a.x) <= 5 && Math.abs(h.y - a.y) <= 3), `the coin in no hand at ${a.t}`);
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
    assert.ok(xs[0] - end.bowl.x >= 11, "beside the bowl");
    const L = layers("gather", I.DUR.gather), foods = L.filter((l) => l.key === "bowl" || l.key.startsWith("item-")).map((l) => [l.key, pixels(l)]);
    for (const [k, a] of foods) for (const [k2, b] of foods) if (k < k2) assert.ok(![...a].some((q) => b.has(q)), `${k} on ${k2}`);
    for (const l of L.filter((x) => x.key.startsWith("hands-"))) for (const [k, a] of foods) assert.ok(![...pixels(l)].some((q) => a.has(q)), `${l.key} on ${k}`);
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
  test("the quiet scenes go on: in every repeat something is done in both halves of it", () => {
    // what is done, apart from blinks, glances and the clock: a pose, a thing off its place, the cat
    const beats = (scene, turn, from, to) => times(scene).filter((t) => t >= from && t < to && (() => {
      const s = I.state(scene, t, turn);
      return s.cat === "stretch" || s.people.some((p) => !["rest", "away"].includes(p.pose));
    })()).length * STEP;
    for (const scene of ["wake", "gather", "kept"]) for (const turn of scene === "kept" ? [0, 1, 2] : [1, 2]) {
      const half = I.DUR[scene] / 2;
      assert.ok(beats(scene, turn, 0, half) >= 1500, `${scene} ${turn}: the first half`);
      assert.ok(beats(scene, turn, half, I.DUR[scene]) >= 1500, `${scene} ${turn}: the second half`);
    }
    // what is held up in the morning is in a hand, and goes back to its place
    for (const turn of [1, 2]) for (const t of times("gather")) {
      const s = I.state("gather", t, turn), hands = s.people.flatMap(handsOf);
      for (const it of [...s.items, s.bowl]) if (it.y < 30) assert.ok(hands.some((h) => Math.abs(h.x - it.x) <= 7 && Math.abs(h.y - it.y) <= 3), `${it.name || "bowl"} in no hand at ${t}`);
    }
  });
  test("no mixture in the empty bowl: no spoon in it, no brown speck", () => {
    const brown = (l) => I.ART[l.sp].frames[l.f].some((row) => /[Mmh]/.test(row));
    for (const scene of ["wake", "gather"]) for (const turn of TURNS[scene]) for (const t of times(scene)) {
      const L = layers(scene, t, P, turn);
      assert.equal(layer(L, "spoon"), undefined, `${scene} at ${t}`);
      if (layer(L, "bowl")) assert.equal(brown(layer(L, "bowl")), false);
    }
  });
  test("dusk: the mixture goes from the full bowl into the open pot, the empty bowl is taken away, the lid goes on, and only then it steams", () => {
    let open = null, filled = null, lidOn = null, steam = null, lastLid = null, lastBowl = null;
    for (const t of times("pot")) {
      const s = I.state("pot", t), L = layers("pot", t), hands = s.people.flatMap(handsOf);
      if (s.pot.f === 1) open = t;
      if (s.pot.f === 2 && filled == null) filled = t;
      if (s.pot.f === 0 && lidOn == null) lidOn = t;
      if (s.steam > 0 && steam == null) steam = t;
      assert.ok(!(s.pot.f === 0 && s.lid), "one lid");
      assert.ok(!(s.bowl && s.tip != null), "one bowl");
      if (s.fall) assert.ok(s.tip != null && layer(L, "fall"), "it falls from the tipped bowl");
      if (s.bowl) {
        assert.ok(hands.some((h) => Math.abs(Math.abs(h.x - s.bowl.x) - 7) <= 1 && Math.abs(h.y - s.bowl.y + 3) <= 1), `the bowl in no hand at ${t}`);
        if (lastBowl && lastBowl.t === t - STEP) assert.ok(Math.abs(s.bowl.x - lastBowl.x) <= 5, `the bowl jumped at ${t}`);
        lastBowl = { ...s.bowl, t };
        assert.equal(s.bowl.full, t < filled || filled == null, `full until it is poured, at ${t}`);
      }
      if (s.lid && !s.lid.up) assert.ok(hands.some((h) => Math.abs(h.x - s.lid.x) <= 8 && Math.abs(h.y - s.lid.y) <= 1), `the lid in no hand at ${t}`);
      if (s.lid && lastLid) assert.ok(Math.abs(s.lid.x - lastLid.x) <= 8 && Math.abs(s.lid.y - lastLid.y) <= 7, `the lid jumped at ${t}`);
      lastLid = s.lid;
    }
    assert.ok(open != null && open < filled && filled < lidOn && lidOn < steam, [open, filled, lidOn, steam].join());
    assert.equal(I.state("pot", I.DUR.pot).steam, 1);
    assert.equal(I.state("pot", I.DUR.pot).bowl, null, "the empty bowl is gone");
  });
  test("dusk: the covered pot on the stove steams in soft, unbroken puffs, clear of the clock and of every face, and the clock goes round", () => {
    for (const turn of TURNS.steam) for (const t of times("steam")) {
      const L = layers("steam", t, P, turn), puffs = L.filter((l) => l.key.startsWith("steam-")), pot = layer(L, "pot"), clock = layer(L, "clock");
      assert.deepEqual([pot.x, pot.y, pot.f], [1, 20, 0]);
      assert.ok(puffs.filter((l) => l.op >= 0.5).length >= 2, `steam to see at ${t}`);
      for (const l of puffs) assert.ok(l.x + I.ART[l.sp].frames[0][0].length <= Math.min(clock.x, 17), `off the clock and mum at ${t}`);
    }
    for (const sp of ["steam0", "steam1", "steam2"]) for (const row of I.ART[sp].frames[0]) assert.match(row, /^\.*[^.]{3,}\.*$/, `${sp}: whole rows, no thread one px wide`);
    // each puff grows fainter as it climbs
    const one = times("steam").map((t) => layer(layers("steam", t), "steam-0")).filter(Boolean);
    const low = one.filter((l) => l.y > 8 && l.op < 1), high = one.filter((l) => l.y <= 2);
    assert.ok(high.length && low.length && Math.max(...high.map((l) => l.op)) < 0.6);
    assert.equal(new Set(times("steam").map((t) => layer(layers("steam", t), "clock").f)).size, 8);
    for (const [scene, turn] of ALL) if (!["pot", "steam", "shelve"].includes(scene)) assert.ok(times(scene).every((t) => !I.state(scene, t, turn).steam), scene);
  });
  test("dusk has life: three turns running, someone else comes to look at the pot each time and does something of their own", () => {
    const seen = TURNS.steam.map((turn) => {
      const all = times("steam").map((t) => I.state("steam", t, turn));
      const guests = new Set(all.flatMap((s) => s.people.map((p) => p.i)).filter((i) => i));
      assert.equal(guests.size, 1);
      assert.ok(all.some((s) => s.people.some((p) => p.step)), "they walk in and out");
      assert.ok(all.some((s) => s.people[0].pose === "warm"), "mum holds a hand to the pot's warmth");
      return [[...guests][0], [...new Set(all.flatMap((s) => s.people.slice(1).map((p) => p.pose)))].sort().join()].join(":");
    });
    assert.equal(new Set(seen).size, 3, seen.join(" "));
  });
  test("the evening: the pot goes from the stove to the shelf, in a hand all the way, and stays there", () => {
    const start = I.state("shelve", 0).pot, end = I.state("shelve", I.DUR.shelve).pot;
    assert.deepEqual([start.x, start.y], I.STOVE_POT);
    assert.deepEqual([end.x, end.y], I.SHELF_POT);
    let last = start;
    for (const t of times("shelve")) {
      const s = I.state("shelve", t), pot = s.pot;
      assert.equal(layers("shelve", t).filter((l) => l.sp === "pot").length, 1);
      assert.ok(Math.abs(pot.x - last.x) <= 5 && Math.abs(pot.y - last.y) <= 10, `the pot jumped at ${t}`);
      last = pot;
      const rest = [I.STOVE_POT, I.SHELF_POT].some(([x, y]) => pot.x === x && pot.y === y);
      if (!rest) assert.ok(handsOf(s.people[0]).some((h) => Math.abs(h.x - pot.x) <= 8 && Math.abs(h.y - pot.y) <= 1), `the pot in no hand at ${t}: ${pot.x},${pot.y}`);
    }
    for (const turn of TURNS.kept) for (const t of times("kept")) assert.deepEqual([I.state("kept", t, turn).pot.x, I.state("kept", t, turn).pot.y], I.SHELF_POT);
  });
  test("every sequence starts from what the one before it left standing: nobody and nothing vanishes, jumps or appears", () => {
    // [the scene and turn that ends, the one that begins]
    const pairs = [["asleep", 0, "asleep", 0], ["stir", 0, "stir", 0], ["pot", 0, "steam", 0], ["shelve", 0, "kept", 0], ["shelve", 0, "kept", 1]];
    for (const scene of ["wake", "gather"]) pairs.push([scene, 0, scene, 1], [scene, 1, scene, 2], [scene, 2, scene, 1]);
    for (const scene of ["steam", "kept"]) pairs.push([scene, 0, scene, 1], [scene, 1, scene, 2], [scene, 2, scene, 0]);
    const amb = 50000, flat = (scene, turn, t) => I.layers(DOOR, scene, t, turn, amb).map((l) => [l.key, l.sp, l.f, l.x, l.y, l.op].join(" ")).sort();
    for (const [a, i, b, j] of pairs) {
      assert.ok(I.follows(a, b), `${a} to ${b} carries on`);
      assert.deepEqual(flat(b, j, 0), flat(a, i, I.DUR[a]), `${a} ${i} to ${b} ${j}`);
    }
    // any other change is a fade, not a cut (play)
    for (const [a, b] of [["wake", "gather"], ["gather", "stir"], ["stir", "pot"], ["steam", "shelve"]]) assert.equal(I.follows(a, b), false);
  });
  test("the steam, the weather and the cat's breath have a clock of their own: they go on while the scene's time stands still", () => {
    const at = (amb) => { const L = I.layers(DOOR, "steam", I.DUR.steam, 0, amb); return ["steam-0", "cat", "weather"].map((k) => { const l = layer(L, k); return `${l.y},${l.f}`; }); };
    const a = at(20000), b = at(21500);
    assert.notEqual(a[0], b[0]);
    assert.notEqual(a[1], b[1]);
    assert.notEqual(at(20000)[2], at(20400)[2]);
  });
  test("no face is ever covered: not by the bowl, spoon, coin, pot, lid, steam, ingredients, a hand, the star or the cat; a drop lies on its own brow", () => {
    const bad = [];
    for (const [scene, turn] of ALL) for (const t of times(scene)) {
      const L = layers(scene, t, { ...DOOR, sweat: true }, turn), heads = L.filter((l) => l.key.startsWith("head-")).map((l) => ({ l, px: pixels(l) }));
      const over = L.filter((l) => l.key === "bowl" || l.key === "spoon" || l.key === "coin" || l.key === "pot" || (l.key === "lid" && !I.state(scene, t, turn).lid.up) || l.key === "tip" || l.key === "fall" || l.key === "cat" || l.key.startsWith("steam-") || l.key.startsWith("item-") || l.key.startsWith("hands-"));
      for (const o of over) for (const q of pixels(o)) for (const h of heads) if (h.px.has(q) && !bad.some((b) => b.startsWith(`${scene}: ${o.key} on ${h.l.key}`))) bad.push(`${scene}: ${o.key} on ${h.l.key} at ${t} (${q})`);
      const star = layer(L, "star");
      if (star) { const own = I.FAMILY.find((f, i) => I.SLOT[i] === star.x + 3); if (extent(star)[3] > I.headTop(own)) bad.push(`${scene}: the star down over ${own.id}'s hair at ${t}`); }
      for (const d of L.filter((l) => l.sp === "drop")) {
        const own = heads.find((h) => h.l.key === `head-${d.key.slice(6)}`);
        if (![...pixels(d)].every((q) => own.px.has(q)) || d.y - own.l.y > 9) bad.push(`${scene}: ${d.key} off the brow at ${t}`);
      }
      for (const a of heads) for (const b of heads) if (a !== b && [...a.px].filter((q) => b.px.has(q)).length > 6 && !bad.some((x) => x.startsWith(`${scene}: heads`))) bad.push(`${scene}: heads ${a.l.key} and ${b.l.key} at ${t}`);
    }
    assert.deepEqual(bad, []);
  });
  test("everything stays inside the kitchen's width, its outline too: 53 art px on a narrow card, 71 with the door", () => {
    assert.ok(I.ROOM.narrow <= 114, "fits three-column cards on a phone");
    assert.ok(I.ROOM.wide <= 175, "fits two-column cards on a phone, the door and all");
    const bad = new Set();
    for (const [scene, turn] of ALL) for (const [plan, w] of [[P, I.W], [DOOR, I.WIDE]]) for (const t of times(scene)) for (const l of layers(scene, t, plan, turn)) {
      const [x0, y0, x1, y1] = extent(l);
      if (x0 < 0 || y0 < 0 || x1 >= w || y1 >= I.H) bad.add(`${scene} ${turn}: ${l.key} ${[x0, y0, x1, y1]} (${w})`);
    }
    assert.deepEqual([...bad], []);
  });
  test("one floor: the stove, the dresser, the door, the table and everyone's feet stand on the kitchen's bottom row", () => {
    const L = layers("stir", 3000), bottom = (l) => Math.max(...[...pixels(l)].map((q) => +q.split(",")[1]));
    for (const key of ["table", ...I.FAMILY.map((f) => `body-${f.id}`)]) assert.equal(bottom(layer(L, key)), 42, key);
    const D = layers("steam", 3000, DOOR);
    for (const key of ["stove", "dresser", "door", "body-mum"]) assert.equal(bottom(layer(D, key)), 42, key);
  });
});

describe("the weather, seen from indoors", () => {
  test("the door's glass differs in every family and in the wind; frost when it freezes, a drop on each brow in the heat", () => {
    const frame = (o) => { const p = { ...I.plan(ctx(o)), door: true }; return [p.sky, layer(layers("stir", 3000, p), "weather").f].join(":"); };
    const all = Object.entries(FAMILIES).map(([family, condition]) => frame({ family, condition }));
    all.push(frame({ family: "cloudy", condition: "windy" }));
    assert.equal(new Set(all).size, all.length);
    for (const phase of ["morning", "dusk", "night"]) assert.equal(new Set(Object.entries(FAMILIES).map(([family, condition]) => frame({ family, condition, phase }))).size, 8, phase);
    for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = { ...I.plan(ctx({ band })), door: true }, L = layers("stir", 3000, p);
      assert.equal(!!layer(L, "frost"), band === "freezing", band);
      assert.equal(L.filter((l) => l.sp === "drop").length, band === "hot" ? 4 : 0, band);
    }
  });
  test("the frost hides nothing of the weather in the glass, touches neither the moon nor the snow's white, and is still to be seen in every weather", () => {
    const frost = new Set(I.ART.frost.frames[0].join(""));
    assert.ok(!frost.has("n") && !frost.has("w"), "a colour of its own");
    for (const [family, condition] of [...Object.entries(FAMILIES), ["cloudy", "windy"]]) for (const [phase, rising] of CELLS) for (const amb of [0, 400]) {
      const p = { ...I.plan(ctx({ family, condition, phase, rising, band: "freezing" })), door: true }, L = I.layers(p, "stir", 3000, 0, amb), what = `${condition}, ${phase}`;
      const ice = layer(L, "frost"), wx = layer(L, "weather"), seen = pixels(wx), cold = [...pixels(ice)];
      assert.ok(L.indexOf(ice) < L.indexOf(wx), "drawn behind the weather");
      assert.ok(cold.length <= 12, "a touch in each corner");
      assert.ok(cold.filter((q) => !seen.has(q)).length >= 3, `frost to see: ${what}`);
      if (p.orb === "moon" && family === "clear") for (const q of cold) { const [x, y] = q.split(",").map(Number); for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) assert.ok(!seen.has(`${x + dx},${y + dy}`), `frost on the moon or a star: ${what}`); }
    }
  });
  test("a door to walk through: it reaches above the children's heads, and its lantern stays inside the box", () => {
    const L = layers("stir", 3000, DOOR), door = extent(layer(L, "door"));
    assert.ok(door[1] < Math.min(...I.FAMILY.map(I.headTop)), "taller than everyone's brow");
    assert.equal(extent(layer(L, "lamp"))[3], door[1] - 1, "the lantern stands on it");
    assert.ok(extent(layer(L, "lamp"))[1] >= 0);
  });
  test("indoors nobody wears anything for the weather, and the pictures are only these", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) assert.ok(layers("stir", 3000, I.plan(ctx({ family, condition }))).every((l) => !["umbrella", "snow", "shades"].includes(l.sp)), family);
    const family = I.FAMILY.flatMap((f) => [f.id, `${f.id}Head`, `${f.id}Hands`]);
    assert.deepEqual(Object.keys(I.ART).sort(), [...family, "bowl", "tip", "fall", "spoon", "coin", "fruit", "peel", "crumbs", "sugar", "spice", "pot", "lid", "steam0", "steam1", "steam2", "stove", "table", "dresser", "door", "sky", "weather", "frost", "clock", "lamp", "cat", "star", "drop", "splash"].sort(), "no bottle, no flag, no flame, no pudding");
    // without the door nothing of the weather is drawn but the drop in the heat: a known limit, the narrow kitchen is full
    const narrow = layers("stir", 3000, I.plan(ctx({ family: "rain", condition: "rainy" })));
    assert.equal(narrow.some((l) => ["door", "sky", "weather", "frost", "lamp"].includes(l.sp)), false);
  });
});
