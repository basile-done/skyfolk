// Keti Koti: 30 June and 1 July; which scene plays when; the weather's
// choices; the parade's order; the sprites (no headscarf, no flag, no chain:
// plain dresses in one colour each; small parasols; no umbrella); one face rule
// for every skin; capes above the hands; a garland with no rims and no chain.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "keti-koti-nl";
const S = T.season(ID);
const I = S.internals;
// the six cells of a day: small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (k, more) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...more });

describe("Keti Koti on the calendar", () => {
  test("30 June (lead) and 1 July, 2027 to 2031, and no other day", () => {
    for (let y = 2027; y <= 2031; y++) {
      const days = [];
      for (let n = T.DAY.num(y, 6, 20); n <= T.DAY.num(y, 7, 12); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[1], T.DAY.ymd(n)[2], b.part]);
      }
      assert.deepEqual(days, [[6, 30, "lead"], [7, 1, "day"]], String(y));
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["Ketikoti", "Dag der Vrijheden"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 3);
  });
});

describe("the plan", () => {
  test("30 June: remembering only, no parade and no sharing at any hour", () => {
    const want = ["lamp", "lamp", "pot", "pot", "remember", "garland"];
    want.forEach((scene, k) => assert.equal(I.plan(ctx(k, { part: "lead" })).next, scene, `cell ${k}`));
  });
  test("1 July: the wreath once, then the parade; parade and sharing take turns", () => {
    assert.equal(I.plan(ctx(0)).next, "lamp");
    assert.equal(I.plan(ctx(1)).next, "gather");
    assert.equal(I.plan(ctx(2)).next, "wreath");
    assert.equal(I.plan(ctx(2), { wreath: true }).next, "parade");
    assert.equal(I.plan(ctx(3)).next, "parade");
    assert.equal(I.plan(ctx(3), { turn: 1 }).next, "sharing");
    assert.equal(I.plan(ctx(3), { turn: 2 }).next, "parade");
    assert.equal(I.plan(ctx(4)).next, "sharing");
    assert.equal(I.plan(ctx(5)).next, "table");
  });
  test("the wreath at the stone: there on 30 June once laid, the stone bare on 1 July", () => {
    assert.equal(I.plan(ctx(4, { part: "lead" })).wreathThere, false);
    assert.equal(I.plan(ctx(4, { part: "lead" }), { laid: true }).wreathThere, true);
    assert.equal(I.plan(ctx(1), { laid: true, wreath: true }).wreathThere, false);
  });
  test("the garland hangs all through 1 July; the grandmother in dark on 30 June, in yellow on 1 July", () => {
    for (let k = 0; k < 6; k++) {
      assert.equal(I.plan(ctx(k)).garland, true);
      assert.equal(I.plan(ctx(k)).gran, "sun");
      assert.equal(I.plan(ctx(k, { part: "lead" })).garland, false);
      assert.equal(I.plan(ctx(k, { part: "lead" })).gran, "dark");
    }
  });
  test("the weather: the upper row wins, freezing and hot add to it", () => {
    const w = (family, more) => I.weatherOf(ctx(3, { family, ...more }));
    assert.deepEqual(w("clear"), { coat: 0, storm: false, wind: false, snow: false, hot: false });
    assert.equal(w("rain").coat, 1);
    assert.equal(w("rain", { band: "freezing" }).coat, 1);
    assert.deepEqual([w("storm").coat, w("storm").storm, w("storm").wind], [1, true, false]);
    assert.equal(w("clear", { condition: "windy", band: "mild" }).coat, 0);
    assert.deepEqual([w("snow").snow, w("snow").coat], [true, 0]);
    assert.deepEqual([w("snow", { band: "freezing" }).snow, w("snow", { band: "freezing" }).coat], [true, 2]);
    assert.equal(w("clear", { band: "freezing" }).coat, 2);
    assert.equal(w("clear", { band: "hot" }).hot, true);
    assert.equal(w("fog").coat, 0);
    assert.equal(I.plan(ctx(4, { family: "fog" })).lit, true);
    assert.equal(I.plan(ctx(3)).lit, false);
  });
});

describe("the parade and the pictures", () => {
  test("260 px and more: drum and trumpet ahead, women more than a parasol apart, the child with the grandmother last", () => {
    const list = I.paradeOn(360), kinds = list.map((m) => m.kind);
    assert.deepEqual(kinds, ["horn", "drum", "w1", "m1", "w2", "m2", "w3", "pair"]);
    const at = Object.fromEntries(list.map((m) => [m.kind, m.x]));
    for (const [man, woman] of [["m1", "w2"], ["m2", "w3"]]) assert.ok(at[woman] - at[man] < 20, "in twos");
    assert.ok(at.m1 - at.w1 > 30 && at.m2 - at.w2 > 30, "the first woman alone, a clear gap between the pairs");
    const women = list.filter((m) => /^w/.test(m.kind)).map((m) => m.x);
    women.slice(1).forEach((x, i) => assert.ok(x - women[i] > 34, "more than a parasol's width"));
  });
  test("200 to 260 px: two women, a man and the drummer", () => {
    assert.deepEqual(I.paradeOn(230).map((m) => m.kind).sort(), ["drum", "m1", "w1", "w2"]);
    assert.ok(Math.max(...I.paradeOn(230).map((m) => m.x)) < 120);
  });
  test("dresses in one colour each, no headscarf; the parasol small; a grandmother and child in one picture, hand in hand", () => {
    for (const w of ["w1", "w2", "w3"]) assert.equal(I.WHO[w].kind, "dress");
    assert.equal(new Set(["w1", "w2", "w3"].map((w) => I.WHO[w].top)).size, 3);
    const none = { coat: 0, wind: false, storm: false, snow: false, hot: false };
    const stand = I.framesOf("w1", none)[I.F("w1", "stand")];
    const canopy = stand.slice(0, 12).filter((r) => r.includes("n"));
    const span = Math.max(...canopy.map((r) => r.lastIndexOf("n") - r.indexOf("n") + 1));
    assert.ok(span >= 11 && span <= 15, `parasol ${span} art px`);
    assert.equal(I.pairFrames("granSun", none).length, I.PAIR_FRAMES.length);
  });
  const none = { coat: 0, wind: false, storm: false, snow: false, hot: false };
  const row = (who, name, w, y) => I.framesOf(who, w)[I.F(who, name)][y];
  test("every face by one rule: the same dark eye, no white in it, a mouth in a darker tone of that skin", () => {
    for (const [sheet, who] of [["w1", "w1"], ["w2", "w2"], ["w3", "w3"], ["neigh", "neigh"]]) {
      const lip = { 1: "5", 2: "6", 3: "7", 4: "8" }[I.WHO[who].skin];
      const T = I.framesOf(sheet, none)[0].length - I.WHO[who].tall;
      const eyes = row(sheet, "stand", none, T + 3).slice(9, 16), mouth = row(sheet, "stand", none, T + 5).slice(9, 16);
      assert.ok(eyes.includes("o") && !eyes.includes("W"), `${who} eye ${eyes}`);
      assert.ok(mouth.includes(lip) && !/[mRrW]/.test(mouth), `${who} mouth ${mouth}`);
    }
  });
  test("bowed: eyes closed and no mouth; the grandmother bows too", () => {
    const f = I.framesOf("granSun", none)[I.F("granSun", "bow")];
    assert.ok(I.F("granSun", "bow") > 0 && f);
    const head = f.slice(5, 11).join("");
    assert.ok(head.includes("6") && (head.match(/6/g) || []).length === 2, "one closed eye, no mouth below");
  });
  test("a rain cape ends above the hands and is open in front", () => {
    const rain = { ...none, coat: 1 };
    for (const who of ["w1", "m1", "kid"]) {
      const f = I.framesOf(who, rain)[I.F(who, "stand")], coat = f.map((r, i) => (/[Cc]{2}/.test(r) ? i : -1)).filter((i) => i >= 0);
      const hand = f.length - (who === "kid" ? 7 : 11);
      assert.ok(coat.length >= 3 && Math.max(...coat) < hand, `${who}: ${coat}`);
    }
  });
  test("what is carried is in both hands: a bowl or the sweet potato with a hand at each side", () => {
    for (const [sheet, name, thing] of [["neigh", "bowl0", "B"], ["guest", "carry0", "B"], ["kid", "sweet0", "m"]]) {
      const f = I.framesOf(sheet, none)[I.F(sheet, name)], skin = I.WHO[sheet === "guest" ? "wg" : sheet].skin;
      const r = f.find((x) => x.slice(14, 21).includes(thing.repeat(4)));
      assert.ok(r, `${sheet} holds it`);
      const hands = f.filter((x) => x[13] === skin).length;
      assert.ok(hands >= 2 && f.some((x) => x[20] === skin || x[21] === skin), `${sheet}: two hands`);
    }
  });
  test("eating: the spoon beside the face, at the mouth or lower, nothing pale under an eye", () => {
    for (const [sheet, name, who] of [["sitMan", "eat", "m1"], ["sitWoman", "eat", "w1"], ["neigh", "eat1", "neigh"], ["guest", "eat1", "wg"], ["kid", "eat1", "kid"]]) {
      const f = I.framesOf(sheet, none)[I.F(sheet, name)], eye = f.findIndex((r) => r[13] === "o");
      assert.ok(eye >= 0, sheet);
      for (const r of [eye, eye + 1]) assert.ok(!/[FWnp]/.test(f[r].slice(9, 15)), `${who}: ${r} ${f[r]}`);
    }
  });
  test("the pair turns round: each stays on their own spot", () => {
    const f = I.pairFrames("granSun", none), grey = (frame) => { const xs = frame.flatMap((r) => [...r].map((c, x) => (c === "A" ? x : -1)).filter((x) => x >= 0)); return xs.reduce((a, b) => a + b, 0) / xs.length; };
    const stand = grey(f[I.F("pairSun", "stand")]), turned = grey(f[I.F("pairSun", "turn0")]);
    assert.ok(Math.abs(f[0][0].length - 1 - stand - turned) < 4, `${stand} ${turned}`);
  });
  test("wind: a dress blows the same way on screen, whichever way the woman faces", () => {
    const w = { ...none, wind: true };
    const kinds = Object.keys(I.SHEETS).filter((k) => I.WHO[I.SHEETS[k](w).who].kind === "dress" && I.F(k, "stand") >= 0);
    assert.ok(kinds.length >= 3, kinds.join());
    // how far the skirt leans off the middle, in the art
    const lean = (kind, lee) => { const f = I.framesOf(kind, w, lee)[I.F(kind, "stand")], xs = f.slice(-10, -4).flatMap((r) => [...r].map((c, x) => (c !== "." ? x : -1)).filter((x) => x >= 0)); return xs.reduce((a, b) => a + b, 0) / xs.length - (f[0].length - 1) / 2; };
    // facing left the art is mirrored, facing right it is not
    for (const kind of kinds) assert.ok(-lean(kind) > 0.5 && lean(kind, true) > 0.5, `${kind} ${-lean(kind)} ${lean(kind, true)}`);
  });
  test("hot: the woman looks at the child, the fan goes high and low", () => {
    const f = (n) => I.framesOf("w3", { ...none, hot: true })[I.F("w3", `fan${n}`)];
    const top = (n) => f(n).findIndex((r) => r.slice(0, 16).includes("S"));
    assert.ok(top(2) - top(0) >= 4, `${top(0)} ${top(2)}`);
    for (const n of [0, 1, 2, 3]) assert.ok(!/[HI]/.test(f(n).join("")), "no stripes");
  });
  test("sharing: every figure stays inside the room's walls, the pile clear of both bowls", () => {
    const { SHARE: at, SCENE_W } = I;
    assert.ok(SCENE_W <= 200, "no wider than the narrowest card the room stands on");
    // how far a picture reaches from the figure's middle: [behind, in front], its rim included
    const reach = (kind, names) => names.reduce(([back, front], n) => {
      const f = I.framesOf(kind, none)[I.F(kind, n)], xs = f.flatMap((r) => [...r].map((c, x) => (c !== "." ? x : -1)).filter((x) => x >= 0));
      return [Math.max(back, f[0].length - 2 * Math.min(...xs) + 2), Math.max(front, 2 * (Math.max(...xs) + 1) - f[0].length + 2)];
    }, [0, 0]);
    const inside = (what, x, d, [back, front]) => {
      const l = x - (d > 0 ? back : front), r = x + (d > 0 ? front : back);
      assert.ok(l >= 0 && r <= SCENE_W, `${what} at ${x} facing ${d}: ${l} to ${r}`);
    };
    const walk = ["walk0", "walk1", "walk2", "walk3", "stand"], full = ["bowl2", "carry0", "carry1", "eat0", "eat1"];
    for (const g of ["granSun", "granDark"]) {
      inside(g, at.gran.from, 1, reach(g, walk)); inside(g, at.gran.at, 1, reach(g, [...walk, "stir0", "stir1", "pour", "bowl2"]));
      inside(g, at.gran.eats, -1, reach(g, full)); inside(g, at.gran.eats, 1, reach(g, full));
    }
    inside("child", at.kid.from, 1, reach("kid", walk)); inside("child", at.kid.start, 1, reach("kid", walk));
    inside("child", at.kid.at, -1, reach("kid", [...walk, "reach"])); inside("child", at.kid.at, 1, reach("kid", full));
    inside("neighbour", at.neigh.from, -1, reach("neigh", walk));
    for (const d of [1, -1]) inside("neighbour", at.neigh.at, d, reach("neigh", [...walk, "bowl0", "bowl1", "give", ...full]));
    inside("woman", at.guest.from, -1, reach("guest", walk)); inside("woman", at.guest.meets, -1, reach("guest", [...walk, "reach", "bowl2"]));
    inside("woman", at.guest.eats, 1, reach("guest", full)); inside("woman", at.guest.eats, -1, reach("guest", full));
    const pile = I.ART.bowlEmpty.frames ? I.ART.bowlEmpty.frames[0][0].length * 2 : 18;
    assert.ok(at.pile > at.kid.at + reach("kid", full)[1], "clear of the child's bowl");
    assert.ok(at.pile + pile < at.guest.eats - reach("guest", full)[1], "clear of hers");
  });
  test("fog: no more than the far half is paler", () => {
    for (const w of [230, 360]) {
      const list = I.paradeOn(w), len = Math.max(...list.map((m) => m.x)), pale = I.paleIn(list);
      list.forEach((m, i) => assert.equal(pale[i], m.x > len / 2));
      assert.ok(pale.filter(Boolean).length <= Math.ceil(list.length / 2));
    }
  });
  test("the garland: no dark rim, flowers at least a flower apart, the string in one piece, also blown", () => {
    for (const name of ["garland", "garlandBlown", "hang3", "hangUp", "loose2"]) {
      const g = I.ART[name].frames[0];
      assert.ok(!g.some((r) => r.includes("o")), `${name}: no dark rim`);
      // the string and the flowers together are one piece
      if (name === "loose2") continue;
      const set = new Set();
      g.forEach((r, y) => [...r].forEach((c, x) => c !== "." && set.add(`${x},${y}`)));
      const seen = new Set([set.values().next().value]);
      for (const k of seen) {
        const [x, y] = k.split(",").map(Number);
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (set.has(`${x + a},${y + b}`)) seen.add(`${x + a},${y + b}`);
      }
      assert.equal(seen.size, set.size, `${name}: one piece`);
    }
    // along the string's columns, at least a flower's width of bare string between two flowers
    const g = I.ART.garland.frames[0], flower = [...g[0]].map((_, x) => g.some((r) => /[SnRY9H]/.test(r[x])));
    const gaps = flower.map((v) => (v ? "#" : "-")).join("").replace(/^-+|-+$/g, "").match(/-+/g);
    assert.ok(gaps.every((s) => s.length >= 5), String(gaps.map((s) => s.length)));
  });
  test("the palette holds no drawing of a flag or chain sprite", () => {
    assert.deepEqual(Object.keys(I.ART).filter((n) => /flag|chain|scarf|koto|umbrella/i.test(n)), []);
  });
});
