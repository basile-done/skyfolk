// Pfingsten (the birch at the door): the three-day window on the calendar
// (the Saturday, Whit Sunday, Whit Monday), the story's scene per part and
// time of day, what the weather changes, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("pfingsten-de");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = { small: ["night", true], dawn: ["dawn", true], morning: ["morning", true], afternoon: ["afternoon", false], dusk: ["dusk", false], night: ["night", false] };
const ctx = (part, dayIndex, cellName = "morning", extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: CELLS[cellName][0], rising: CELLS[cellName][1], dark: false, ...extra });
const BEATS = [["lead", 0], ["day", 0], ["day", 1]];
const SCENES = ["lantern", "carry", "tie", "fasten", "admire", "greet", "ox", "walk", "picnic", "pfingstl"];
const sceneList = (p) => (p.opener ? [p.opener, p.scene] : [p.scene]);

describe("Pfingsten on the calendar", () => {
  // Whit Sunday, as the research gives it
  const SUNDAYS = [[2027, 5, 16], [2028, 6, 4], [2029, 5, 20], [2030, 6, 9], [2031, 6, 1]];
  test("2027 to 2031: the Saturday, Whit Sunday and Whit Monday, nothing before or after", () => {
    for (const [y, m, d] of SUNDAYS) {
      const at = (k) => beat(...T.DAY.ymd(T.DAY.num(y, m, d) + k));
      assert.equal(at(-2), null, `${y}`);
      assert.deepEqual(at(-1), ["pfingsten-de", "lead", 0], `${y}`);
      assert.deepEqual(at(0), ["pfingsten-de", "day", 0], `${y}`);
      assert.deepEqual(at(1), ["pfingsten-de", "day", 1], `${y}`);
      assert.equal(at(2), null, `${y}`);
    }
  });
  test("the facts: one lead-up day, no afterglow, national, the German calendar", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.aka, ["Pfingstbaum", "Pfingstbirke"]);
    assert.equal(S.name, "Pfingsten");
    assert.equal(S.snowCaps, true);
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("pfingsten-de:lead"), ["lead", 0]);
    assert.deepEqual(pick("pfingsten-de:day"), ["day", 0]);
    assert.deepEqual(pick("pfingsten-de:day:1"), ["day", 1]);
  });
});

describe("the story", () => {
  test("Saturday: carried by day, ribbons tied in the afternoon, stood by the door at night", () => {
    assert.equal(I.plan(ctx("lead", 0, "morning")).scene, "carry");
    for (const c of ["afternoon", "dusk"]) {
      assert.deepEqual(sceneList(I.plan(ctx("lead", 0, c))), ["tie", "carry"], c);
      assert.equal(I.plan(ctx("lead", 0, c)).stand, true);
      const later = I.plan(ctx("lead", 0, c), { tied: true });
      assert.deepEqual(sceneList(later), ["carry"], `${c}: tied once, the ribbons stay`);
      assert.equal(later.stand, true, "its birch still stands");
    }
    assert.deepEqual(sceneList(I.plan(ctx("lead", 0, "night"))), ["fasten", "admire"]);
    for (const c of ["small", "dawn", "morning", "afternoon", "dusk"]) assert.equal(I.plan(ctx("lead", 0, c)).birch, "none", `${c}: no birch at the door yet`);
    assert.equal(I.plan(ctx("lead", 0, "night")).birch, "fasten");
  });
  test("the night to Whit Sunday goes on after midnight; from dawn the birch stands", () => {
    assert.deepEqual(sceneList(I.plan(ctx("day", 0, "small"))), ["fasten", "admire"]);
    for (const c of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.equal(I.plan(ctx("day", 0, c)).birch, "stands", c);
    for (const c of Object.keys(CELLS)) assert.equal(I.plan(ctx("day", 1, c)).birch, "stands", `Monday ${c}`);
  });
  test("once the birch was seen put up it stands for the rest of the night: nobody carries another", () => {
    for (const [part, c] of [["lead", "night"], ["day", "small"]]) {
      const p = I.plan(ctx(part, 0, c), { birch: true });
      assert.deepEqual([p.scene, p.opener, p.birch], ["admire", null, "stands"], `${part} ${c}`);
    }
    assert.equal(I.plan(ctx("lead", 0, "night"), { tied: true }).opener, "fasten", "the afternoon's ribbons do not count for it");
  });
  test("Whit Sunday's dawn: she finds the birch once, then people walk", () => {
    assert.deepEqual(sceneList(I.plan(ctx("day", 0, "dawn"))), ["greet", "walk"]);
    assert.deepEqual(sceneList(I.plan(ctx("day", 0, "dawn"), { [I.markOf("greet")]: true })), ["walk"]);
  });
  test("the live self-test's actor walks in every sequence of its beat: no opener there, whatever was seen", () => {
    const { part, weather, actor } = S.selftest, p = I.plan(ctx(part, 0, weather.phase, { family: "snow", condition: weather.condition }));
    assert.deepEqual([p.scene, p.opener], ["walk", null]);
    assert.ok(actor.select.includes('"lass"'), "one of the walkers");
  });
  test("the ox and the Pfingstl play until they were seen, once a morning and once an afternoon", () => {
    for (const [i, k] of [[0, "ox"], [1, "pfingstl"]]) for (const [c, other] of [["morning", "afternoon"], ["afternoon", "morning"]]) {
      assert.equal(I.plan(ctx("day", i, c), { [I.markOf(k, c)]: true }).opener, null, `${k} ${c}: seen`);
      assert.equal(I.plan(ctx("day", i, c), { [I.markOf(k, other)]: true }).opener, k, `${k} ${c}: only the ${other}'s was seen`);
    }
  });
  test("the ox is Sunday's one beat, the Pfingstl Monday's: never both, never on Saturday", () => {
    for (const [part, i] of BEATS) for (const c of Object.keys(CELLS)) {
      const p = I.plan(ctx(part, i, c));
      assert.ok(!["ox", "pfingstl"].includes(p.scene), `${part} ${i} ${c}: only ever an opener`);
      if (p.opener === "ox") assert.deepEqual([part, i], ["day", 0]);
      if (p.opener === "pfingstl") assert.deepEqual([part, i], ["day", 1]);
    }
    assert.equal(I.plan(ctx("day", 0, "morning")).opener, "ox");
    assert.equal(I.plan(ctx("day", 1, "afternoon")).opener, "pfingstl");
  });
  test("every family, band and time of day gives a known scene on every day", () => {
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of Object.keys(CELLS)) {
      for (const s of sceneList(I.plan(ctx(part, i, c, { family, condition, band })))) assert.ok(SCENES.includes(s), s);
    }
  });
});

describe("weather and temperature", () => {
  test("no cloth on the grass in rain, storm, snow, exceptional weather or a freeze", () => {
    const af = (extra) => I.plan(ctx("day", 0, "afternoon", extra)).scene;
    assert.equal(af({}), "picnic");
    for (const f of ["rain", "storm", "snow", "exceptional"]) assert.equal(af({ family: f, condition: FAMILIES[f] }), "walk", f);
    assert.equal(af({ band: "freezing" }), "walk");
  });
  test("in the heat of the day the two rest in the birch's shade, on both days, not on a cloth in the sun", () => {
    for (const i of [0, 1]) for (const c of ["morning", "afternoon"]) {
      const p = I.plan(ctx("day", i, c, { band: "hot" }));
      assert.deepEqual([p.scene, p.way], ["walk", "shade"], `day ${i} ${c}`);
    }
    for (const c of ["dawn", "dusk"]) assert.equal(I.walkWay(ctx("day", 0, c, { band: "hot" })), "stroll", `${c}: the sun is low`);
    for (const f of ["snow", "exceptional"]) assert.equal(I.walkWay(ctx("day", 0, "afternoon", { band: "hot", family: f, condition: FAMILIES[f] })), "stroll", f);
  });
  test("walkers shelter at the door in rain and storm", () => {
    assert.equal(I.walkWay(ctx("day", 0, "dusk")), "stroll");
    for (const f of ["rain", "storm"]) assert.equal(I.walkWay(ctx("day", 0, "dusk", { family: f, condition: FAMILIES[f] })), "shelter");
  });
  test("leaves: snow on them, limp in a late freeze, fresh otherwise; the roof and the window follow", () => {
    assert.equal(I.leafOf(ctx("day", 0)), 0);
    assert.equal(I.leafOf(ctx("day", 0, "morning", { band: "freezing" })), 1);
    assert.equal(I.leafOf(ctx("day", 0, "morning", { family: "snow", condition: "snowy", band: "freezing" })), 2);
    assert.equal(I.houseFrame(ctx("day", 0, "morning")), 0);
    assert.equal(I.houseFrame(ctx("day", 0, "night")), 1);
    assert.equal(I.houseFrame(ctx("day", 0, "night", { family: "snow", condition: "snowy" })), 3);
  });
  test("another weather or light is another look of the house and the birches; the same one is not", () => {
    const base = ctx("day", 0, "afternoon"), at = (c, extra) => ctx("day", 0, c, extra);
    assert.equal(I.doorLook(at("morning")), I.doorLook(base), "still day");
    assert.equal(I.birchLook(at("night")), I.birchLook(base), "a birch has no lamp");
    for (const x of [at("night"), at("afternoon", { family: "fog", condition: "fog" })]) assert.notEqual(I.doorLook(x), I.doorLook(base), "the lamp");
    for (const x of [{ family: "rain", condition: "rainy" }, { condition: "windy" }, { family: "snow", condition: "snowy" }, { band: "freezing" }]) {
      assert.notEqual(I.doorLook(at("afternoon", x)), I.doorLook(base), JSON.stringify(x));
      assert.notEqual(I.birchLook(at("afternoon", x)), I.birchLook(base), JSON.stringify(x));
    }
  });
  test("the ribbons answer the wind: every level draws differently", () => {
    const f = [0, 1, 2, 3].map((wind) => I.birch({ wind }).join("\n"));
    assert.equal(new Set(f).size, 4);
    // strong wind takes the ribbons out to the free side, whole: each colour
    // at least its ribbon's length, clear of the leaves, none cut at the edge
    for (const wind of [2, 3]) for (const flip of [0, 1]) {
      const art = I.birch({ wind, flip });
      for (const [, , len, ch] of I.RIBBONS) {
        const cells = art.flatMap((r, y) => [...r].flatMap((c, x) => (c === ch ? [[x, y]] : [])));
        assert.ok(cells.length >= len * 1.5, `wind ${wind}: ${ch} ${cells.length} px of a ribbon ${len} long`);
        const xs = cells.map(([x]) => x);
        assert.ok(Math.max(...xs) - Math.min(...xs) >= (wind === 3 ? len - 1 : len * 0.5), `wind ${wind}: ${ch} streams`);
      }
    }
    assert.notEqual(I.birch({ wind: 1, flip: 0 }).join("\n"), I.birch({ wind: 1, flip: 1 }).join("\n"), "they stir");
  });
});

describe("sprite data", () => {
  test("dark glasses: on every frame of the lad, the lass and the farmer, over the eyes; none on the ox", () => {
    for (const [name, body] of [["ladShades", I.LAD], ["lassShades", I.LASS], ["oxledShades", I.LED]]) I.ART[name].frames.forEach((f, i) => {
      const dark = f.flatMap((r, y) => [...r].flatMap((c, x) => (c === "." ? [] : [[x - 1, y - 1]])));
      assert.ok(dark.length >= 4, `${name} ${i}: ${dark.length} px`);
      assert.equal(dark.filter(([x, y]) => body[i][y][x] === "k").length, 2, `${name} ${i}: over both eyes`);
      for (const [x, y] of dark) { assert.ok("sk".includes(body[i][y][x]), `${name} ${i}: on the face`); if (name === "oxledShades") assert.ok(x >= 30, "the farmer's, not the ox's"); }
    });
  });
  test("the front door is taller than a figure; the birch beside it no taller than the house; the carried birch is the same size of tree", () => {
    const door = I.HOUSE[0].filter((r) => r[5] === "D" || r[5] === "d").length;
    assert.ok(door >= I.LAD[0].length, `${door} rows`);
    assert.ok(I.BIRCH[0].length <= I.HOUSE[0].length + 2);
    const px = (f, set) => f.join("").split("").filter((c) => set.includes(c)).length, bare = I.birch({ rib: 0 });
    assert.ok(px(I.CARRIED[0], "GJL") > 0.7 * px(bare, "GJL"), "the whole crown");
    for (const ch of ["r", "O", "u", "P"]) { assert.equal(px(I.CARRIED[0], ch), 0); assert.ok(px(I.CARRIED[1], ch) >= 5, ch); }
    assert.ok(!/[rOuP]/.test(I.CARRIED[1].slice(0, 8).join("")), "the ribbons hang from under the crown");
  });
  test("looking up: the head goes back, the eyes a row higher", () => {
    const eyes = (f) => f.findIndex((r) => r.includes("sksk"));
    for (const fs of [I.LAD, I.LASS]) assert.equal(eyes(fs[I.FR.look]), eyes(fs[I.FR.stand]) - 1);
  });
  test("limp leaves are dull, thinner and hang lower than fresh ones", () => {
    const low = (f) => f.findLastIndex((r) => /[GJLB]/.test(r)), fresh = I.birch({ rib: 0 }), limp = I.birch({ rib: 0, leaf: 1 });
    assert.ok(low(limp) >= low(fresh) + 2, `${low(limp)}, fresh ${low(fresh)}`);
    // strands with air between: open gaps from side to side of the crown
    const gaps = (f) => f.slice(10, 16).join("\n").match(/[GB]\.(?=[GB])/g) || [];
    assert.ok(gaps(limp).length >= 12, `${gaps(limp).length} gaps`);
    assert.ok(!/[JL]/.test(limp.join("")) && limp.join("").includes("B"));
  });
  const size = (f) => [f[0].length, f.length];
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames[0]);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in I.PF_PAL, `${name}: ${ch}`); }
      }
    }
  });
  test("a slender birch: white bark with dark marks, fresh leaves, ribbons of several colours; bare it has none", () => {
    assert.equal(I.BIRCH.length, 48);
    assert.equal(I.birchFrame(1, 2, 3, 1), 47);
    const art = I.birch().join("");
    for (const ch of ["n", "k", "J", "L", "r", "O", "u", "P"]) assert.ok(art.includes(ch), ch);
    assert.ok(!/[rOuP]/.test(I.birch({ rib: 0 }).join("")));
    for (const row of I.birch({ rib: 0 }).slice(24, 32)) assert.ok((row.match(/[nwk]/g) || []).length <= 4, "a thin trunk");
    // not a maypole: nothing but bark, leaves and their outlines above the
    // ribbons, so no wreath of any colour, and no more colours than the ribbons'
    for (const leaf of [0, 1]) {
      assert.match(I.birch({ rib: 0, leaf }).join(""), /^[.nwkaqmGJLB]+$/);
      assert.match(I.birch({ leaf }).slice(0, 14).join(""), /^[.nwkaqmGJLB]+$/);
      assert.match(I.birch({ leaf }).join(""), /^[.nwkaqmGJLBrOuP]+$/);
    }
  });
  test("figures: the walk, jump and pose frames they are used with; the farmer and his ox are one picture", () => {
    for (const fs of [I.LAD, I.LADEN, I.LASS, I.FARMER]) for (const v of Object.values(I.FR)) assert.ok(v < fs.length);
    assert.equal(I.PFINGSTL.length, 8);
    assert.equal(I.OX.length, 4);
    assert.equal(I.LED.length, 6, "walk, jump, slip");
    assert.deepEqual([I.LED[0][0].length, I.LED[0].length], [42, 19]);
  });
});
