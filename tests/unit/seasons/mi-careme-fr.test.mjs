// La Mi-Carême (France, Guadeloupe): one Thursday, 24 days before Western
// Easter, afternoon and dusk only; which story each time of day plays, who
// walks in which order, and what the sprites wear and hold.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "mi-careme-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, wet: 0, ...extra });
const HAIR = "HMG", SKIN = "1234567890";
const PERSONS = Object.keys(I.PEOPLE);
const GROUP = I.TURNS[0].group;
const role = (r) => PERSONS.filter((k) => I.PEOPLE[k].role === r);

describe("La Mi-Carême on the calendar", () => {
  const DATES = { 2027: [3, 4], 2028: [3, 23], 2029: [3, 8], 2030: [3, 28], 2031: [3, 20] };
  test("2027 to 2031: the Thursday the research gives, and nothing the day before or after", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d);
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], y);
      assert.equal(T.DAY.weekday(n), 4, `${y}: a Thursday`);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y}: no eve`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y}: no day after`);
    }
  });
  test("the facts: France, Guadeloupe, since 0.3.4, one day, in the afternoon and at dusk only", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -24, 1]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Guadeloupe"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "La Mi-Carême");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk"]);
    const pick = T.seasonFor(card({ shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([pick.id, pick.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the walk in the afternoon; the group passing on at dusk, and in a preview after dark", () => {
    assert.equal(I.plan(ctx()).scene, "walk");
    assert.equal(I.plan(ctx({ phase: "dusk" })).scene, "passing");
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).scene, "passing");
    for (const phase of ["dawn", "morning"]) assert.equal(I.plan(ctx({ phase, rising: true })).scene, "walk", `a forced preview in the ${phase} still plays`);
  });
  test("every pass: the drummers in front, and a shaker, a conch and walkers behind them, on narrow screens too", () => {
    for (const phone of [false, true]) for (const turn of [0, 1, 2]) {
      const p = I.plan(ctx(), phone, turn), g = p.group.map((k) => I.PEOPLE[k].role);
      for (const r of ["drum", "shaker", "conch", "walker"]) assert.ok(g.includes(r), r);
      assert.ok(g.lastIndexOf("drum") < g.findIndex((r) => r !== "drum"), `turn ${turn}: the drums lead`);
      assert.equal(new Set(p.group).size, p.group.length, "nobody twice");
      assert.equal(p.group.length, phone ? 5 : 8);
    }
  });
  test("three passes in a row differ in their order, and the conch or the people by the way do something else", () => {
    const turns = [0, 1, 2].map((t) => I.plan(ctx(), false, t));
    assert.equal(new Set(turns.map((t) => t.group.join())).size, 3);
    assert.equal(new Set(turns.map((t) => `${t.join}|${t.calls}`)).size, 3);
    assert.deepEqual([...new Set(turns.map((t) => t.join))].sort(), ["clap", "step"]);
    assert.deepEqual(I.plan(ctx(), false, 3).group, turns[0].group);
    assert.deepEqual([0, 1, 2, 3].map((t) => I.plan(ctx(), false, t).side), [1, -1, 1, -1], "by day they come from either side in turn");
  });
  test("at dusk one drum stays behind, and the lamp is lit; by day neither", () => {
    const day = I.plan(ctx()), dusk = I.plan(ctx({ phase: "dusk" }));
    assert.equal(day.last, null);
    assert.equal(day.lamp, false);
    assert.equal(dusk.lamp, true);
    assert.equal(I.PEOPLE[dusk.last].role, "drum");
    assert.ok(!dusk.group.includes(dusk.last));
    assert.equal(dusk.group.length, day.group.length - 1);
    assert.equal(dusk.join, "wave");
  });
  test("the evening goes one way: the group, the last drum, then only people walking home, never the group again", () => {
    const at = (st, phase = "dusk") => I.plan(ctx({ phase }), false, 1, st);
    assert.deepEqual([at({}).step, at({}).home, at({}).side], ["group", null, 1]);
    const drum = at({ passed: true });
    assert.deepEqual([drum.step, drum.group, drum.last, drum.side], ["drum", [], "drumC", 1]);
    const homes = Array.from({ length: 8 }, (_, n) => at({ passed: true, drum: true, homes: n }));
    for (const p of homes) {
      assert.deepEqual([p.step, p.group, p.last, p.lamp], ["rest", [], null, true]);
      assert.ok(p.speed < I.plan(ctx()).speed, "an easy pace");
      assert.ok(!I.TURNS.some((t) => t.group.includes(p.home)) && I.PEOPLE[p.home].role === "walker", `${p.home}: nobody of the group, nor of those who went home`);
    }
    // four people, each once; after that each comes by the other way
    assert.equal(new Set(homes.slice(0, 4).map((p) => p.home)).size, 4);
    for (let n = 0; n < 4; n++) assert.deepEqual([homes[n + 4].home, homes[n + 4].side], [homes[n].home, -homes[n].side]);
    // the marks are the dusk's: they change nothing by day
    assert.deepEqual(I.plan(ctx(), false, 1, { passed: true, drum: true, homes: 2 }), I.plan(ctx(), false, 1));
  });
  test("a storm hurries the walk and the beat with it", () => {
    const calm = I.plan(ctx()), storm = I.plan(ctx({ family: "storm", condition: "lightning-rainy" }));
    assert.ok(storm.speed > calm.speed);
    assert.ok(storm.cycle < calm.cycle);
  });
});

describe("the sprites", () => {
  const sheets = (k) => [k, `${k}Hold`].filter((n) => I.ART[n]).map((n) => I.ART[n].frames);
  test("every person has twelve frames of one size; every frame uses the palette", () => {
    for (const k of PERSONS) for (const f of sheets(k)) {
      assert.equal(f.length, 12, k);
      for (const fr of f) { assert.equal(fr.length, 27, k); for (const r of fr) assert.equal(r.length, f[0][0].length, k); }
    }
    for (const [k, d] of Object.entries(I.ART)) for (const f of d.frames) for (const r of f) for (const ch of r) assert.ok(ch === "." || ch in d.pal, `${k}: ${ch}`);
  });
  test("bare heads: in every frame there is only hair and skin on and above the head", () => {
    // clear of the head, in front of it, a raised hand or what it holds may be seen
    const HELD = "OcmSqPR";
    for (const k of PERSONS) for (const f of sheets(k)) f.forEach((fr, n) => {
      const eyes = fr.findIndex((r) => r.includes("E")), front = fr[eyes].lastIndexOf("E") + 1;
      assert.ok(eyes > 0, k);
      for (let y = 0; y < eyes; y++) [...fr[y]].forEach((ch, x) => assert.ok(ch === "." || HAIR.includes(ch) || SKIN.includes(ch) || (x > front + 1 && HELD.includes(ch)), `${k}, frame ${n}: ${ch} at ${x},${y}`));
    });
  });
  test("eyes: the same dark pixels in every face, at least 3 to 1 against the skin round them, and no whites", () => {
    const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
    const shapes = PERSONS.map((k) => {
      const f = I.ART[k].frames[I.STAND], y = f.findIndex((r) => r.includes("E")), rows = f.filter((r) => r.includes("E")), x = f[y].indexOf("E");
      for (const row of rows) {
        const ground = [row[x - 1], row[x + 1], row[x + 3]];
        for (const ch of ground) {
          assert.ok(SKIN.includes(ch), `${k}: ${ch} beside an eye`);
          assert.ok((lum(I.MC_PAL[ch]) + 0.05) / (lum(I.MC_PAL.E) + 0.05) >= 3, `${k}: eyes on ${I.MC_PAL[ch]}`);
        }
      }
      return rows.map((r) => [...r].map((c, i) => (c === "E" ? i - x : "")).join("")).join("/");
    });
    assert.deepEqual([...new Set(shapes)], ["02/02"]);
  });
  test("bare faces: no look covers the eyes, the heat's either", () => {
    for (const k of PERSONS) {
      assert.deepEqual(Object.keys(I.ART).filter((n) => n.startsWith(k) && n !== k).sort(), I.ART[`${k}Hold`] ? [`${k}Hold`, `${k}Snow`] : [`${k}Snow`], k);
      I.ART[`${k}Snow`].frames.forEach((f, n) => { const eyes = I.ART[k].frames[n].findIndex((r) => r.includes("E")); assert.ok(f.slice(eyes + 1).every((r) => !/[^.]/.test(r)), `${k}, frame ${n}`); });
    }
  });
  test("snow lies on the hair in flecks: no row of it is an unbroken band", () => {
    for (const k of PERSONS) for (const f of I.ART[`${k}Snow`].frames) {
      assert.ok(f.some((r) => r.includes("n")), k);
      assert.ok(f.every((r) => !r.includes("nnn")), k);
    }
  });
  test("the group: no colour in any frame but skin, hair, red and black cloth, shoes and what they hold; others wear other colours", () => {
    const HELD = { drum: "CcBD", shaker: "OcmK", conch: "SqPR", walker: "K" };
    for (const k of GROUP) for (const f of sheets(k)) f.forEach((fr, n) => {
      const all = SKIN + HAIR + "E" + "rdKJ" + "k" + HELD[I.PEOPLE[k].role];
      for (const ch of fr.join("")) assert.ok(ch === "." || all.includes(ch), `${k}, frame ${n}: ${ch}`);
    });
    assert.ok(role("look").some((k) => !["r", "K"].includes(I.PEOPLE[k].top)));
    for (const k of I.HOMEWARD) for (const c of [I.PEOPLE[k].top, I.PEOPLE[k].bottom]) assert.ok(!["r", "K"].includes(c), `${k}: not taken for the group`);
  });
  test("varied people: at least four skin tones and four ways of wearing the hair in the group", () => {
    const group = I.TURNS[0].group.map((k) => I.PEOPLE[k]);
    assert.ok(new Set(group.map((p) => p.skin)).size >= 4);
    assert.ok(new Set(group.map((p) => p.hair)).size >= 4);
  });
  test("the drum: a pale skin over a wooden body, held in front, a hand down on the skin as each foot comes down", () => {
    for (const k of role("drum")) {
      const at = (n) => {
        const f = I.ART[k].frames[n], y = f.findIndex((r) => r.includes("CCCC") || r.includes("cccc")), wood = f.findIndex((r) => r.includes("B"));
        assert.ok(y > 0 && wood > y, `${k}, frame ${n}: skin over wood`);
        assert.ok(f[wood].indexOf("B") > f.find((r) => r.includes("E")).lastIndexOf("E"), `${k}, frame ${n}: in front of the body`);
        // the wood is always three rows under the skin's top row
        const head = f[wood - 3] + f[wood - 2], w = f[0].length;
        return [[...head].some((c, i) => c === I.PEOPLE[k].skin && i % w >= 11 && i % w < 15), [...head].some((c, i) => SKIN.includes(c) && i % w >= 15)];
      };
      assert.deepEqual(at(0), [true, false], `${k}: the near hand on the first step`);
      assert.deepEqual(at(4), [false, true], `${k}: the far hand on the next`);
      assert.deepEqual([at(2), at(6)], [[false, false], [false, false]], `${k}: both clear of it between the steps`);
    }
  });
  test("the conch: blown at its pointed end, widest in the middle, its pink lip on one side only, a hand on its body", () => {
    const rows = I.CONCH, W = rows[0].length, at = (x) => rows.map((r, y) => (r[x] !== "." ? y : -1)).filter((y) => y >= 0), high = (x) => at(x).length;
    const wide = Math.max(...Array.from({ length: W }, (_, x) => high(x))), most = Array.from({ length: W }, (_, x) => x).filter((x) => high(x) === wide);
    assert.equal(high(0), 1, "a point at the mouth");
    assert.ok(most.every((x) => x > W * 0.4 && x < W * 0.8), `widest at ${most}, not at the far end as a horn is`);
    assert.ok(high(W - 1) <= wide / 2, "narrower again at the far end");
    // the lip hangs on the lower side: shell above it in every column
    for (let x = 0; x < W; x++) { const pink = rows.findIndex((r) => "PR".includes(r[x])); if (pink >= 0) assert.ok(at(x)[0] < pink && "Sq".includes(rows[at(x)[0]][x]), `column ${x}`); }
    I.ART.conch.frames.forEach((f, n) => {
      const eyes = f.findIndex((r) => r.includes("E")), front = f[eyes].lastIndexOf("E") + 1, tip = Math.min(...f.flatMap((r) => (/[Sq]/.test(r) ? [r.search(/[Sq]/)] : [])));
      const tips = f.map((r, y) => (r[tip] === "S" ? y : -1)).filter((y) => y >= 0);
      assert.ok(tip - front <= 2 && tips.every((y) => y > eyes + 1 && y <= eyes + 4), `frame ${n}: the point at the mouth`);
      assert.ok(f.some((r) => new RegExp(`${I.PEOPLE.conch.skin}+[Sq]`).test(r.slice(front + 4))), `frame ${n}: the hand on the shell`);
    });
  });
  test("the shaker: in every frame a gourd on a handle that shows above and below the hand", () => {
    const skin = I.PEOPLE.shaker.skin;
    I.ART.shaker.frames.forEach((f, n) => {
      const from = f.find((r) => r.includes("E")).lastIndexOf("E") + 2, ys = (chars) => f.map((r, y) => ([...r.slice(from)].some((c) => chars.includes(c)) ? y : -1)).filter((y) => y >= 0);
      const gourd = ys("O"), handle = ys("m");
      assert.ok(Math.max(...handle) >= Math.max(...ys(skin).filter((y) => y < 18 && f[y].slice(from + 2).includes(skin))) + 2, `frame ${n}: the handle below the hand`);
      assert.ok(Math.max(...handle) - Math.min(...gourd) >= 8, `frame ${n}: longer than a ball`);
    });
  });
  test("the shaker swings: up, then forward and down, twice a walk cycle, never against the head", () => {
    const top = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => {
      const f = I.ART.shaker.frames[n], y = f.findIndex((r) => r.includes("OOO"));
      assert.ok(f[y].indexOf("OOO") > f.find((r) => r.includes("E")).lastIndexOf("E") + 3, `frame ${n}`);
      return y;
    });
    for (const n of [0, 4]) assert.ok(top[n] - top[n + 2] >= 6 && top[n + 1] - top[n + 3] >= 6, `rows ${top}`);
  });
  test("no foot slides: the one on the ground goes back as fast as the body goes forward, in calm and storm", () => {
    for (const k of I.TURNS[0].group) {
      const foot = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => { const r = I.ART[k].frames[n].at(-1); assert.equal(r.replace(/^\.+|\.+$/g, ""), "kkkk", `${k}, frame ${n}: one foot down`); return r.indexOf("k"); });
      for (const n of [1, 2, 3, 5, 6, 7]) assert.equal(foot[n - 1] - foot[n], I.STRIDE, `${k}, frame ${n}`);
    }
    for (const c of [ctx(), ctx({ family: "storm", condition: "lightning-rainy" })]) {
      const p = I.plan(c);
      assert.ok(Math.abs((p.speed * p.cycle) / 8000 - 2 * I.STRIDE) < 0.01, "px a frame");
      assert.ok(p.speed >= 100, "a quick walk");
    }
  });
  test("with an umbrella: one hand forward on the shaft in every frame, and no clapping", () => {
    for (const k of [...role("walker"), ...role("look")]) {
      const f = I.ART[`${k}Hold`].frames, p = I.PEOPLE[k], [x, y] = I.grip(k).fist.map((v) => v / 2 - 1);
      f.forEach((fr, n) => assert.ok([y - 1, y].some((q) => fr[q][x] === p.skin), `${k}, frame ${n}: a hand at the shaft`));
      if (p.role === "look") for (const n of [I.BEAT_A, I.BEAT_B]) assert.ok([I.STEP_A, I.STEP_B].some((q) => f[q].join() === f[n].join()), `${k}: steps instead of a clap`);
    }
    for (const k of ["drumA", "shaker", "conch"]) assert.ok(!I.ART[`${k}Hold`], k);
  });
});
