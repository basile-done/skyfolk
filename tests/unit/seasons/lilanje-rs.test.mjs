// Lilanje: its dates, the scene of every part and phase, how weather changes
// the line, and the rules the pictures keep (the flame at the stick's end,
// forward of the face and above every head; steady flame frames), and the
// route of the line (its gaps, the pen on the way).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "lilanje-rs";
const S = T.season(ID), I = S.internals;
const { ART, LL_PAL, LILA, LILA_FR, HEAD, GRIP, HUB, KIDS, SMALL, kidFrames, handOf, BURNT, FIRE, FIRE_FRAMES, PEN, ROOM, GAP, TAIL, PAD, PEN_W, whirlPath, lineRoute, fireCast, STEP, BESIDE, STALL, soldFrame, COVERED, SMOKE, STEAM, tidy, stickFrame, lineOf, sceneOf, plan } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const base = { family: "clear", band: "warm", condition: "sunny", rising: null, wet: 0, daysToDay: 0, daysFromDay: 0 };
const ctx = (part, phase, o = {}) => ({ ...base, part, phase, ...o });
const scene = (part, phase, o) => sceneOf(ctx(part, phase, o));
const count = (rows, chars) => [...rows.join("")].filter((c) => chars.includes(c)).length;

describe("lilanje-rs on the calendar", () => {
  test("9 and 10 July lead, 11 the day, 12 after in 2027–2031; nothing on 8 or 13", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 7, 8), null);
      assert.deepEqual(beat(y, 7, 9), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 7, 10), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 7, 11), [ID, "day", 0]);
      assert.deepEqual(beat(y, 7, 12), [ID, "after", 0]);
      assert.equal(beat(y, 7, 13), null);
    }
  });
  test("a regional Serbian show with its other names; the day keeps to dusk and night", () => {
    assert.equal(S.name, "Lilanje");
    assert.deepEqual(S.aka, ["Лилање", "Petrovdanske lile"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Western Serbia"]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
  });
  test("through the card: on its dates when switched on, never when switched off", () => {
    const resolve = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(resolve("2027-07-09"), [ID, "lead"]);
    assert.deepEqual(resolve("2027-07-11"), [ID, "day"]);
    assert.deepEqual(resolve("2027-07-12"), [ID, "after"]);
    // the day keeps to dusk and night: nothing by day on 11 July
    const at = (phase, date = "2027-07-11") => { const el = card({ ...only(ID), preview: { date } }); el._sc = { condition: "sunny", band: "warm", phase, rising: false }; const b = T.beatNow(el); return b && b.id; };
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(at(phase), null, phase);
    for (const phase of ["dusk", "night"]) assert.equal(at(phase), ID, phase);
    for (const phase of ["morning", "afternoon"]) for (const date of ["2027-07-10", "2027-07-12"]) assert.equal(at(phase, date), ID, date);
    assert.equal(resolve("2027-07-11", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
});

describe("lilanje-rs: the story", () => {
  test("lead: the stall is set up, lilas are bought, carried home; a quiet night", () => {
    assert.deepEqual([["night", { rising: true }], ["dawn"], ["morning"], ["afternoon"], ["dusk"], ["night", { rising: false }]].map(([ph, o]) => scene("lead", ph, o)),
      ["rest", "setup", "buy", "buy", "buy", "home"]);
    assert.equal(plan(ctx("lead", "morning", { daysToDay: 2 })).stall, 2);
    assert.equal(plan(ctx("lead", "morning", { daysToDay: 1 })).stall, 1);
  });
  test("a sale takes one lila from the bundle on the buyer's side; the stall is never bare after it", () => {
    const size = (rows) => count(rows, "RqPi"), half = (rows, side) => rows.map((r) => (side < 0 ? r.slice(0, 37) : r.slice(37)));
    for (const full of [1, 2]) for (const d of [1, -1]) {
      const f = soldFrame(full, d), before = STALL[full], now = STALL[f];
      assert.ok(f !== COVERED && now && size(now) > size(before) / 2 && size(now) < size(before), `day ${full}, ${d}`);
      assert.ok(size(half(now, -d)) < size(half(before, -d)) && size(half(now, -d)) > 0, "one less on the side they come from");
      assert.deepEqual(half(now, d), half(before, d), "the other bundle as it was");
    }
  });
  test("no stale pen or porch: what the weather no longer plans goes, what it plans stays", () => {
    const P = (family) => plan(ctx("day", "dusk", { family })), gone = () => ({ dead: true }), st = (P1) => { const s = { pen: gone(), porch: gone(), fire: gone() }; tidy(s, P1); return ["pen", "porch", "fire"].filter((k) => s[k]); };
    assert.deepEqual(["clear", "rain", "snow", "storm", "exceptional"].map((f) => st(P(f)).join()), ["pen", "porch", "porch", "porch", ""]);
  });
  test("the day: the line at dusk, the fire in the evening, unlit lilas before the eve", () => {
    assert.equal(scene("day", "dusk"), "run");
    assert.equal(scene("day", "night", { rising: false }), "fire");
    assert.equal(scene("day", "night", { rising: null }), "fire");
    assert.equal(scene("day", "night", { rising: true }), "ready");
  });
  test("after: kept-back lilas at dusk only, burnt sticks at every other time", () => {
    assert.equal(scene("after", "dusk"), "again");
    for (const ph of ["night", "dawn", "morning", "afternoon"]) assert.equal(scene("after", ph), "sticks", ph);
    assert.ok([1, 2].includes(plan(ctx("after", "dusk")).kids));
  });
  test("a longer line on a wider screen, the youngest always last", () => {
    assert.deepEqual([390, 800, 1280].map((w) => plan(ctx("day", "dusk"), w).kids), [3, 4, 5]);
    for (const n of [2, 3, 4, 5]) { const l = lineOf(n); assert.equal(l.length, n); assert.ok(l[n - 1] in SMALL); assert.ok(l.slice(0, -1).every((w) => w in KIDS)); }
  });
  test("the burnt sticks: two until the morning, one from then on", () => {
    const f = (phase, rising = null, took) => stickFrame(ctx("after", phase, { rising }), took);
    assert.deepEqual([f("night", true), f("dawn"), f("morning"), f("morning", null, true), f("afternoon"), f("dusk"), f("night", false)], [1, 1, 1, 2, 2, 2, 2]);
  });
  test("weather: rain and snow shorten the line and bring a porch; wind lifts the sticks; still heat lifts the smoke", () => {
    const at = (o) => plan(ctx("day", "dusk", o));
    for (const family of ["rain", "storm", "snow"]) { const p = at({ family }); assert.deepEqual([p.kids, p.porch, p.hiss, p.pen], [2, true, true, false], family); }
    assert.equal(at({ family: "exceptional" }).kids, 2);
    const windy = at({ condition: "windy", family: "partly" });
    assert.deepEqual([windy.arm, windy.flame], ["top", "wind"]);
    assert.deepEqual([at({ band: "hot" }).smoke, at({ band: "hot", condition: "windy" }).smoke, at({}).smoke], [true, false, false]);
  });
  test("every part, phase, family and band plans a scene", () => {
    for (const part of ["lead", "day", "after"]) for (const phase of ["night", "dawn", "morning", "afternoon", "dusk"])
      for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"])
        for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) assert.equal(typeof plan(ctx(part, phase, { family, band })).scene, "string");
  });
});

describe("lilanje-rs: the pictures", () => {
  test("every sprite is rectangular and uses the palette", () => {
    for (const [name, art] of Object.entries(ART)) for (const f of art.frames) {
      assert.equal(f.length, art.frames[0].length, name);
      for (const row of f) {
        assert.equal(row.length, art.frames[0][0].length, name);
        for (const ch of new Set(row)) assert.ok(ch === "." || ch === "o" || LL_PAL[ch], `${name}: ${ch}`);
      }
    }
  });
  test("the lila's head: four strips two pixels wide, bent the same way round and dark inside, on a hub", () => {
    assert.equal(HEAD.length, 15);
    // the same after a quarter turn, but not mirrored: sails, not petals
    const shape = (rows) => rows.map((r) => r.replace(/[^.]/g, "#"));
    assert.deepEqual(HEAD.map((r, y) => [...r].map((_, x) => (HEAD[14 - x][y] === "." ? "." : "#")).join("")), shape(HEAD));
    assert.notDeepEqual(shape(HEAD.map((r) => [...r].reverse().join(""))), shape(HEAD));
    assert.ok(count(HEAD, "i") >= 4 * 8 && count(HEAD, "P") >= 4 * 2 && HEAD[7][7] === "Z", "shaded inside, marked across, a hub");
    // no hole in a sail that the card shows through: every clear pixel is open to the outside
    const seen = new Set(), todo = HEAD.flatMap((r, y) => [...r].map((c, x) => [x, y])).filter(([x, y]) => !x || !y || x === 14 || y === 14);
    while (todo.length) {
      const [x, y] = todo.pop();
      if (!HEAD[y] || HEAD[y][x] !== "." || seen.has(`${x},${y}`)) continue;
      seen.add(`${x},${y}`);
      todo.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    assert.equal(seen.size, count(HEAD, "."));
    const left = BURNT.join("").replace(/\./g, "").length;
    assert.ok(left < HEAD.join("").replace(/\./g, "").length * 0.6, "burnt: broken stubs only");
  });
  test("an unlit or burnt lila has no flame; burning frames come in pairs of the same size", () => {
    for (const i of [LILA_FR.off, LILA_FR.burnt]) assert.equal(count(LILA[i], "EF"), 0);
    for (const i of [LILA_FR.lit, LILA_FR.wind, LILA_FR.low]) assert.ok(Math.abs(count(LILA[i], "EFO") - count(LILA[i + 1], "EFO")) <= 4, `frames ${i}, ${i + 1}`);
    assert.ok(count(LILA[LILA_FR.low], "EFO") < count(LILA[LILA_FR.lit], "EFO"));
  });
  // Heights in art pixels above the ground; a figure's feet stand on row 0.
  const kidH = (small) => kidFrames("carry", small)[6].length, TALLEST = kidH(false) + 1; // with the outline
  const holds = [...Object.keys(KIDS).map((k) => [k, false]), ...Object.keys(SMALL).map((k) => [k, true])].flatMap(([who, small]) => ["high", "top"].map((arm) => [who, small, arm]));
  const handUp = (arm, small) => kidH(small) - 0.5 - handOf(arm, small)[1];
  test("a raised lila burns forward of the bearer's face and above every child's head, at rest and whirled", () => {
    for (const [who, small, arm] of holds) {
      const [hx] = handOf(arm, small), up = handUp(arm, small);
      assert.ok(up + (GRIP[1] - HUB[1]) - 8.5 > TALLEST, `${who} ${arm}: the bark passes above a child's head`);
      for (const k of whirlPath()) {
        assert.ok(up + k.y / 2 - 8.5 > TALLEST, `${who} ${arm}: also in the whirl`);
        assert.ok(hx + k.x / 2 > 9, `${who} ${arm}: the hub stays forward of the head`);
      }
    }
  });
  test("the whirl is a full circle, wide enough to see, and the torch stays in the hand and under the room it asks for", () => {
    const path = whirlPath(), range = (k) => Math.max(...path.map((q) => q[k])) - Math.min(...path.map((q) => q[k]));
    assert.ok(range("x") >= 16 && range("y") >= 9, `${range("x")} x ${range("y")} px`);
    // it goes round: all four quarters seen from its middle
    const mx = Math.min(...path.map((q) => q.x)) + range("x") / 2, my = Math.min(...path.map((q) => q.y)) + range("y") / 2;
    assert.equal(new Set(path.filter((q) => Math.abs(q.x - mx) > 1 && Math.abs(q.y - my) > 1).map((q) => `${q.x > mx},${q.y > my}`)).size, 4);
    assert.ok(Math.max(...path.map((q) => Math.hypot(q.dx, q.dy))) < 14, "slid through the hand, never out of it");
    for (const [who, small, arm] of holds) assert.ok(2 * handUp(arm, small) + Math.max(...path.map((q) => q.y)) + 28 <= ROOM + 4, `${who} ${arm}`);
  });
  test("no torch reaches the head of the child in front: the gap is wider than the torch is long", () => {
    for (const [who, small, arm] of holds) {
      const reach = 2 * (handOf(arm, small)[0] - 6) + Math.max(...whirlPath().map((k) => k.x)) + 17; // from the bearer's middle to the bark's front
      assert.ok(GAP - reach > 11, `${who} ${arm}: ${GAP} px apart, the torch reaches ${reach.toFixed(0)}`);
    }
  });
  test("smoke and steam are pale, never dark", () => {
    const light = (ch) => { const v = parseInt(LL_PAL[ch].slice(1), 16); return ((v >> 16) * 299 + ((v >> 8) & 255) * 587 + (v & 255) * 114) / 1000; };
    for (const f of [...SMOKE, ...STEAM]) for (const ch of new Set(f.join(""))) assert.ok(ch === "." || "HSnz".includes(ch) && light(ch) > 140, ch);
  });
  test("the crossroads fire: two shapes of one blaze, then embers; the cows wear wreaths", () => {
    const [a, b] = FIRE;
    assert.equal(count(a, "EF"), count(b, "EF"));
    assert.ok(count(FIRE[FIRE_FRAMES.embers], "EF") > 0 && count(FIRE[FIRE_FRAMES.embers], "EF") < count(a, "EF") / 3);
    // the cows' horns stay under the bark of the torches carried past
    for (const rows of PEN) for (const [who, small, arm] of holds) assert.ok(rows.length < handUp(arm, small) + (GRIP[1] - HUB[1]) - 8.5, `${who} ${arm} over the pen`);
    for (const c of ["r", "y", "G"]) assert.ok(count(PEN[0], c) > 0, `wreath colour ${c}`);
  });
});

describe("lilanje-rs: the route of the line", () => {
  const C = (l, w, top) => ({ el: `${l},${top}`, l, r: l + w, top });
  const route = (cards, want, o = {}) => lineRoute(cards, want, { rnd: () => 0.5, pen: true, side: 1, ...o });
  const desk = [C(32, 384, 237), C(32, 384, 365), C(448, 384, 237), C(864, 384, 237), C(448, 188, 558), C(644, 188, 558)];
  const phone = [C(8, 374, 237), C(8, 374, 365), C(8, 374, 558)];
  test("three columns: five children, lit on the first card, the pen on the second, on to the third; either way round", () => {
    for (const side of [1, -1]) {
      const r = route(desk, 5, { side });
      assert.equal(r.kids, 5);
      assert.equal(r.pen, 1);
      assert.deepEqual(r.cards.map((c) => c.l), side > 0 ? [32, 448, 864] : [864, 448, 32]);
      assert.ok(r.cards.every((c) => c.top === 237));
    }
  });
  test("four columns: the line runs on to the last one, so nobody leaps far off the screen", () => {
    for (const side of [1, -1]) {
      const r = route([32, 504, 976, 1448].map((l) => C(l, 440, 237)), 5, { side });
      assert.equal(r.cards.at(-1).l, side > 0 ? 1448 : 32);
      assert.deepEqual([r.kids, r.pen], [5, 1]);
    }
  });
  test("one column (a phone): three children on one card, the pen beyond the leader", () => {
    const r = route(phone, 3);
    assert.deepEqual([r.kids, r.pen, r.cards.length], [3, 0, 1]);
    const leader = r.cards[0].l + PAD + TAIL + (r.kids - 1) * GAP;
    assert.ok(leader + 8 < r.cards[0].r - 8 - PEN_W, "the leader waits before the pen");
  });
  test("narrow cards take children away, never the gap; too narrow ones are left out", () => {
    for (const w of [200, 240, 300, 330, 384, 700]) for (const pen of [true, false]) {
      const r = route([C(0, w, 200)], 5, { pen });
      if (r) assert.ok(r.kids >= 2 && 2 * PAD + TAIL + (r.kids - 1) * GAP <= w, `${w}`);
    }
    assert.equal(route([C(0, 120, 200)], 5), null);
    assert.equal(route([C(0, 300, 200)], 3).kids, 2);
    assert.equal(route([], 5), null);
  });
  test("the way only ever goes forward, and keeps to the card where the pen already stands", () => {
    const mixed = [C(0, 400, 200), C(408, 190, 260), C(606, 190, 200), C(0, 400, 420), C(408, 388, 420)];
    for (const side of [1, -1]) {
      const r = route(mixed, 4, { side });
      r.cards.slice(1).forEach((c, i) => assert.ok(side > 0 ? c.l >= r.cards[i].r : c.r <= r.cards[i].l));
    }
    const r = route(mixed, 4, { penEl: "408,420" });
    assert.equal(r.cards[r.pen].el, "408,420");
    assert.equal(route(mixed, 4, { penEl: "gone" }), null);
  });
});

describe("lilanje-rs: the crossroads fire", () => {
  test("wherever the fire stands on its card: dancers, nobody close to it, the youngest only right beside the grandmother", () => {
    let few = 0, all = 0;
    for (const near of [72, 86]) for (const [w, l, vw, kids] of [[384, 448, 1280, 2], [384, 32, 1280, 2], [384, 864, 1280, 2], [374, 8, 390, 1], [344, 8, 360, 1], [280, 8, 768, 2], [200, 40, 768, 2], [700, 40, 780, 2], [1200, 40, 1280, 2], [1200, 40, 1280, 1]]) for (let cx = l + 66; cx <= l + w - 66; cx += 3) {
      const free = { [-1]: [cx - l - 14, cx - 54], 1: [l + w - 14 - cx, vw - 54 - cx] }, list = fireCast(near, free, kids), at = `${w}, fire at ${cx - l}`;
      const who = (...names) => list.filter(([n]) => names.includes(n)), dancers = who("woman", "man", "girl"), [young] = who("young"), [granny] = who("granny"), [older] = who("kidB");
      assert.ok(dancers.length >= 1 && dancers.length + who("granny", "young", "kidB").length === list.length, at);
      assert.ok(list.every(([, , out]) => out >= 0), `${at}: nobody nearer than the edge of the fire's place`);
      if (young) {
        assert.ok(granny && granny[1] === young[1] && young[2] - granny[2] === BESIDE && BESIDE <= 40, `${at}: the grandmother right beside the youngest, nearer the fire`);
        assert.ok(near + young[2] <= Math.min(...free[young[1]]), `${at}: the torch stays on the screen`);
        for (const [n, s, out] of dancers) {
          assert.ok(near + out + 2 * STEP <= free[s][0] + 1, `${at}: room to dance`);
          if (s === young[1]) assert.ok(granny[2] - out - 2 * STEP >= 26, `${at}: ${n} keeps clear of them`);
        }
      } else assert.ok(!older, `${at}: no child without a grown-up`);
      if (older) assert.ok(older[1] === young[1] && older[2] - young[2] >= 60 && near + older[2] <= Math.min(...free[older[1]]), `${at}: the older child beyond the youngest`);
      // with room on both sides, or one long one, every child who was asked comes
      if (free[-1][0] > near + 110 && free[1][0] > near + 110 && Math.min(free[-1][1], free[1][1]) > near + 110) { all++; assert.equal(who("young", "kidB").length, kids, at); }
      if (!young) few++;
    }
    assert.ok(all > 20 && few > 0, `${all} with everybody, ${few} without children`);
  });
});
