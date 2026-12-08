// Driekoningen zingen: 6 January only, no lead-up or afterglow; the scene
// (and the opener) of every cell, the plan in every weather, the gift and
// the finder, and the sprite rules (plainly children in paper crowns, every
// face the project's one face, no painted face, no crib, camel or kings'
// robes).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "driekoningen-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const all = [];
for (const f of Object.keys(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of [...CELLS, ["night", null]]) all.push(ctx({ phase, rising, band, family: f, condition: FAMILIES[f] }));

describe("Driekoningen zingen on the calendar", () => {
  test("2027 to 2031: the day on 6 Jan (Wed, Thu, Sat, Sun, Mon); nothing on 5 or 7 Jan", () => {
    const want = { 2027: 3, 2028: 4, 2029: 6, 2030: 0, 2031: 1 };
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null, `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 1, 7), null, `${y}`);
      assert.equal(new Date(y, 0, 6).getDay(), want[y], `${y}`);
    }
  });
  test("the facts: fixed 6 Jan, no lead-up, no afterglow, no part limited to phases; the Netherlands, Noord-Brabant, snow caps", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 6, 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Noord-Brabant"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Driekoningen zingen");
    assert.equal(S.since, "0.3.0");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story: a scene for every cell", () => {
  test("the crowns before dawn and at dawn, getting ready in the morning; the round from the afternoon; the hall in the evening after one round", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["crowns", "crowns", "ready", "round", "round", "hall"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener), [null, null, null, "ready", null, "round"]);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "hall", "an unknown rising is the evening");
  });
  test("a polar night (small hours and evening) still has the round and the hall; a day without dusk or night still has the round", () => {
    const night = [ctx({ phase: "night", rising: true }), ctx({ phase: "night", rising: false })].flatMap((c) => [I.plan(c).opener, I.plan(c).scene]);
    assert.ok(night.includes("round") && night.includes("hall"));
    const day = [ctx({ phase: "morning" }), ctx({ phase: "afternoon", rising: false })].flatMap((c) => [I.plan(c).opener, I.plan(c).scene]);
    assert.ok(day.includes("round") && day.includes("ready"));
  });
  test("doors per round: one at the end of the afternoon, two at dusk and in the evening, one in wild weather; panes lit as the core lights its lamps (the small hours, dusk, the evening, fog) and in a storm", () => {
    assert.deepEqual(cells().slice(3).map((c) => I.plan(c).stops), [1, 2, 2]);
    assert.deepEqual(cells().map((c) => I.plan(c).lit), [true, false, false, false, true, true]);
    for (const c of all) {
      const p = I.plan(c), wild = c.family === "storm" || c.family === "exceptional";
      if (wild) assert.equal(p.stops, 1);
      assert.equal(p.hurry, wild);
      assert.equal(p.short, wild || c.family === "rain" || c.band === "freezing");
      assert.equal(p.ajar, c.band === "hot");
      assert.equal(p.lamp, c.family === "fog");
      assert.equal(p.lit, T.TOOLKIT.lampsLit(c) || c.family === "storm");
      assert.equal(p.gap, c.family === "rain" ? 18 : 24);
    }
  });
});

describe("the gift and the bean", () => {
  test("giftOf: a coin three times in five, else a sweet; finderOf: each child for some draw", () => {
    let coins = 0;
    for (let i = 0; i < 1000; i++) coins += I.giftOf(() => (i + 0.5) / 1000);
    assert.equal(coins, 600);
    const got = new Set();
    for (let i = 0; i < 30; i++) got.add(I.finderOf(() => i / 30));
    assert.deepEqual([...got].sort(), [...I.CAST].sort());
    assert.ok(I.CAST.includes(I.finderOf(() => 0.99999)));
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts", () => {
    const want = { ster: [12, 15, 11], rommel: [12, 15, 11], bus: [12, 15, 11], crown: [6, 3, 2], star: [7, 20, 2], pot: [8, 8, 2], tin: [5, 6, 2], koek: [5, 2, 2], table: [30, 14, 7], hall: [36, 20, 5], portaAzul: [18, 20, 8] };
    for (const [n, w] of Object.entries(want)) assert.deepEqual(size(n), w, n);
    assert.deepEqual(size("kidSnow"), [14, 17, 11]);
  });
  test("every face is the project's one face: skin and a dark eye, the same skin for all three children; nothing else on a face", () => {
    for (const n of I.CAST) {
      assert.equal(A[n].pal.s, T.PAL.s, n);
      I.BODY[n].forEach((f, i) => {
        for (let y = 4; y <= 6; y++) for (let x = y === 4 ? 5 : 4; x <= 8; x++) assert.match(f[y][x], /[sk]/, `${n} ${i} (${x}, ${y})`);
        assert.equal(f[5][7], "k", `${n} ${i}: the eye`);
        assert.equal(f[5].slice(4, 7), "sss", `${n} ${i}: plain skin`);
      });
    }
    assert.ok(Object.values(I.ART).every((a) => a.pal.s === I.ART.ster.pal.s));
  });
  test("the children are children: shorter than the grown-up in the doorway, the crown no higher than the grown-up's head; the crown is paper on top of the head", () => {
    const rows = (f, re) => f.map((r, y) => (re.test(r) ? y : null)).filter((y) => y != null);
    const host = rows(I.PORTA[2].map((r) => r.slice(7, 12)), /[qsQ]/), tall = host[host.length - 1] - host[0] + 1;
    const step = I.PORTA[2].length - 1 - host[host.length - 1]; // the host stands on the step
    for (const n of I.CAST) for (const f of I.BODY[n]) {
      const body = rows(f, /[^.]/), h = body[body.length - 1] - body[0] + 1;
      assert.ok(h < tall, `${n}: ${h} rows against the host's ${tall}`);
      assert.ok(h + I.CROWN[0].length <= tall + step, `${n}: crowned, no taller than the host on the step`);
    }
    assert.ok(I.BODY.ster.every((f) => f.slice(0, 3).every((r) => r === ".".repeat(12))), "rows 0-2 free for the crown");
    for (const f of I.CROWN) assert.match(f.join(""), /^[yjrn.]+$/);
  });
  test("no kings' figures: no sprite named after a king, camel, crib, stable, gift of gold or a church; no dark face anywhere", () => {
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /king|koning|magi|camel|kameel|crib|stal|krib|manger|jesus|maria|joseph|church|kerk|myrrh|gold|incense/i);
    for (const n of I.CAST) I.BODY[n].forEach((f) => { for (let y = 4; y <= 7; y++) assert.doesNotMatch(f[y].slice(4, 8), /[kab]{2}/); });
  });
  test("the table: three crowns, two, one; then the star, the pot and the tin; then fewer; bare", () => {
    const n = (f, c) => I.TABLE[f].join("").split(c).length - 1;
    assert.ok(n(0, "r") > n(1, "r") && n(1, "r") > n(2, "r") && n(2, "r") > 0);
    assert.ok(n(3, "z") > 0 && n(3, "i") > 0 && n(3, "y") > 0);
    assert.equal(n(4, "y"), 0);
    assert.equal(n(5, "i"), 0);
    assert.equal(n(6, "z"), 0);
  });
  test("the hall: fewer egg cakes on the plate, the jury claps on frame 1 only", () => {
    const m = (f) => I.HALL[f].join("").split("m").length - 1;
    assert.ok(m(0) === m(1) && m(1) > m(2) && m(2) > m(3) && m(3) > m(4) && m(4) === 0);
    assert.notDeepEqual(I.HALL[0], I.HALL[1]);
  });
});
