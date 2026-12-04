// Prvi maj (the May Day outing, Serbia): the three-day window on the
// calendar (the eve 30 April, the days off 1 and 2 May, no afterglow), the
// story's choices per day, phase and weather, the sprite rules and the
// content rules (no flags or slogans, no red on the large shapes, drinks as
// plain vessels).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("prvi-maj-rs");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["day", 0], ["day", 1]];
const RAIN = { family: "rain", condition: "rainy" }, STORM = { family: "storm", condition: "lightning-rainy" }, SNOW = { family: "snow", condition: "snowy" };
const SMALL = { phase: "night", rising: true }, EVENING = { phase: "night", rising: false };

describe("Prvi maj on the calendar: the eve 30 April, the days off 1 and 2 May, no afterglow", () => {
  test("2027 to 2031: every year the same dates", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 29), null, `${y}`);
      assert.deepEqual(beat(y, 4, 30), ["prvi-maj-rs", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 1), ["prvi-maj-rs", "day", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 2), ["prvi-maj-rs", "day", 1], `${y}`);
      assert.equal(beat(y, 5, 3), null, `${y}`);
    }
  });
  test("one lead-up day, two main days, no afterglow; Serbia, nationwide", () => {
    assert.equal(S.parts.lead.days, 1);
    assert.equal(S.parts.after.days, 0);
    const d = T.resolveDate(T.DAY.num(2028, 5, 2), [S]);
    assert.deepEqual([d.partDays, d.dayIndex], [2, 1]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Prvi maj");
    assert.equal(S.snowCaps, true);
  });
  test("a one-day show on 1 May takes turns with it", () => {
    const other = T.makeSeason({ id: "stand-in-may", date: T.DATE.fixed(5, 1), play: async () => {} });
    const on = (m, d) => T.resolveAll(T.DAY.num(2029, m, d), [other, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(5, 1), [["prvi-maj-rs", "day"], ["stand-in-may", "day"]]);
    assert.deepEqual(on(5, 2), [["prvi-maj-rs", "day"]], "its second day off beats the other's afterglow");
  });
  test("seasonal_preview picks each beat", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("prvi-maj-rs:lead"), ["lead", 0]);
    assert.deepEqual(pick("prvi-maj-rs:day"), ["day", 0]);
    assert.deepEqual(pick("prvi-maj-rs:day:1"), ["day", 1]);
  });
});

const src = readFileSync(new URL("../../../src/seasons/prvi-maj-rs.js", import.meta.url), "utf8");

describe("the story", () => {
  test("the eve: the first sequence pitches the tent, later ones are other campers passing; going in only at dusk and night", () => {
    for (const phase of PHASES) {
      const first = I.plan(ctx("lead", 0, { phase })), later = I.plan(ctx("lead", 0, { phase }), { step: 1, pitched: true });
      assert.equal(first.scene, "pitch", phase);
      assert.equal(first.tent, "none", `${phase}: the tent comes on his shoulder`);
      assert.equal(later.scene, "neighbours", phase);
      const dark = phase === "dusk" || phase === "night";
      assert.equal(first.goIn, dark, phase);
      assert.equal(later.goIn, dark, phase);
      assert.equal(first.grill, null, "no grill on the eve");
    }
    assert.deepEqual(I.plan(ctx("lead", 0), { r: 0.1 }).who, ["griller", "friend", "kid"]);
    assert.deepEqual(I.plan(ctx("lead", 0), { r: 0.9 }).who, ["griller", "friend"]);
    for (const r of [0.1, 0.9]) {
      const who = I.plan(ctx("lead", 0), { step: 1, pitched: true, r }).who;
      assert.ok(!who.includes("friend") && !who.includes("kid"), `the campers passing are strangers, not the friend and the kid who just crawled in (${who})`);
      assert.ok(who.includes("camper"));
    }
    assert.notDeepEqual(I.ART.camper.frames[0], I.FRIEND[0], "other colours");
    assert.notDeepEqual(I.ART.camper2.frames[0], I.FRIEND[0], "other colours");
  });
  test("1 May: the grill master wakes the camp at dawn and in the small hours (first sequence); the feast by day; the embers at dusk; the quiet camp in the evening", () => {
    assert.equal(I.plan(ctx("day", 0, { phase: "dawn" })).scene, "wake");
    assert.equal(I.plan(ctx("day", 0, SMALL)).scene, "wake");
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" }), { r2: 0.1 }).scene, "wake", "now and then the first morning sequence");
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" }), { r2: 0.9 }).scene, "feast");
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" }), { r2: 0.1, step: 1 }).scene, "feast", "only the first sequence");
    assert.equal(I.plan(ctx("day", 0, { phase: "dawn" }), { step: 2 }).scene, "feast");
    assert.equal(I.plan(ctx("day", 0)).scene, "feast");
    assert.equal(I.plan(ctx("day", 0, { phase: "dusk" })).scene, "embers");
    assert.equal(I.plan(ctx("day", 0, EVENING)).scene, "quiet");
    assert.equal(I.plan(ctx("day", 0, { phase: "night", rising: null })).scene, "quiet", "an unknown night is the evening's");
    const w = I.plan(ctx("day", 0, { phase: "dawn" }));
    assert.deepEqual([w.who[0], w.grill, w.inside], ["griller", "cold", w.who.length], "they all sleep in the tent; the grill is cold");
    const f = I.plan(ctx("day", 0));
    assert.deepEqual([f.grill, f.blanket, f.cup], ["skewers", "rolled", true]);
    assert.equal(I.plan(ctx("day", 0), { feasts: 2 }).blanket, "laid", "from the third feast of a window it is spread already");
  });
  test("no wake-up band: nobody but the three campers in any scene (and, on the eve, two strangers passing)", () => {
    for (const [part, i] of BEATS) for (const phase of PHASES) for (const rising of [true, false]) for (const [family, condition] of Object.entries(FAMILIES)) for (const s of [{}, { step: 1, pitched: true }]) {
      const p = I.plan(ctx(part, i, { phase, rising, family, condition }), { r: 0.1, ...s });
      for (const k of p.who) assert.ok(["griller", "friend", "kid", ...(part === "lead" ? ["camper", "camper2"] : [])].includes(k), k);
    }
    assert.ok(!("sax" in I.ART) && !("trumpet" in I.ART) && !("note" in I.ART));
  });
  test("2 May: a slow morning (no band), the slower feast with the coals fanned first, packing up at dusk, the walk home in the evening", () => {
    const m = I.plan(ctx("day", 1, { phase: "dawn" }));
    assert.deepEqual([m.scene, m.who[0], m.grill, m.blanket], ["slow", "friend", "cold", "laid"]);
    assert.equal(I.plan(ctx("day", 1, SMALL)).scene, "slow");
    const f = I.plan(ctx("day", 1));
    assert.deepEqual([f.scene, f.fan, f.grill, f.blanket, f.speed], ["feast", true, "lit", "laid", 55]);
    assert.ok(f.sitMs > I.plan(ctx("day", 0)).sitMs, "they sit longer");
    assert.equal(I.plan(ctx("day", 1), { r2: 0.1 }).crowd, true, "by chance other campers pass");
    assert.equal(I.plan(ctx("day", 1), { r2: 0.9 }).crowd, false);
    assert.equal(I.plan(ctx("day", 1, { phase: "dusk" })).scene, "pack");
    assert.equal(I.plan(ctx("day", 1, { phase: "dusk" }), { packed: true }).scene, "home");
    const h = I.plan(ctx("day", 1, EVENING));
    assert.deepEqual([h.scene, h.tent, h.grill, h.blanket], ["home", null, null, null], "the evening of the last day starts packed");
    assert.equal(I.plan(ctx("day", 1, { phase: "dusk", ...STORM })).quick, true, "a storm: packing up is quick");
    const x = I.plan(ctx("day", 1, { phase: "dusk", family: "exceptional", condition: "exceptional" }));
    assert.deepEqual([x.scene, x.quick, x.grill], ["pack", true, "embers"], "exceptional weather: a hurried pack");
    assert.equal(I.plan(ctx("day", 1, { phase: "dusk" })).quick, false, "an ordinary pack takes its time");
  });
  test("storm and exceptional weather: the calm minimum (he checks the grill and goes back in)", () => {
    for (const [part, i] of BEATS) for (const x of [STORM, { family: "exceptional", condition: "exceptional" }]) {
      const p = I.plan(ctx(part, i, x), { pitched: true });
      assert.deepEqual([p.scene, p.who], ["check", ["griller"]], `${part}:${i} ${x.family}`);
    }
    assert.equal(I.plan(ctx("lead", 0, STORM)).scene, "pitch", "the pitching goes on in a storm, hurried");
  });
  test("the ice slip is off for every pass on both main days, in every band and family; the shared looks on the eve", () => {
    for (const i of [0, 1]) for (const band of BANDS) for (const [family, condition] of Object.entries(FAMILIES)) for (const phase of PHASES) {
      assert.equal(I.lookOf(ctx("day", i, { band, family, condition, phase })).slip, false, `${i} ${band} ${family} ${phase}`);
    }
    assert.equal(I.lookOf(ctx("lead", 0, { band: "freezing" })).slip, true, "the slip on the eve");
    assert.match(src, /W\.through = [^\n]*slip: look\.slip/, "the walk across the cards slips");
    assert.match(src, /let slipped = !look\.slip/, "the camp's walks slip");
    assert.equal(I.lookOf(ctx("day", 0, RAIN)).acc, "umbrella");
  });
  test("no sitting in rain, snow, a freeze or a storm", () => {
    for (const x of [RAIN, SNOW, STORM, { band: "freezing" }]) for (const [part, i] of BEATS) assert.equal(I.plan(ctx(part, i, x)).sit, false, `${part}:${i} ${JSON.stringify(x)}`);
    assert.equal(I.plan(ctx("day", 0)).sit, true);
    assert.equal(I.plan(ctx("day", 0, { band: "cold" })).sit, true, "a short sit in the cold");
    assert.ok(I.sitMs(ctx("day", 0, { band: "warm" })) > I.sitMs(ctx("day", 0)), "longer when it is warm");
  });
  test("the cup is raised only at the feast and by the embers", () => {
    for (const [part, i] of BEATS) for (const phase of PHASES) for (const rising of [true, false]) for (const s of [{}, { step: 1, pitched: true }]) {
      const p = I.plan(ctx(part, i, { phase, rising }), s);
      assert.equal(p.cup, p.scene === "feast" || p.scene === "embers", `${part}:${i} ${phase} ${p.scene}`);
    }
  });
  test("every condition family, band and phase gives a whole sequence on every day", () => {
    const scenes = ["pitch", "neighbours", "wake", "feast", "embers", "quiet", "slow", "pack", "home", "check"];
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) for (const s of [{}, { step: 1, pitched: true, feasts: 3 }, { step: 2, pitched: true, packed: true }]) {
      const p = I.plan(ctx(part, i, { family, condition, band, phase }), s), at = `${part}:${i} ${family} ${band} ${phase}`;
      assert.ok(scenes.includes(p.scene), at);
      assert.ok(p.who.length >= 1 && p.who[0] !== "kid", at);
    }
  });
});

describe("weather and temperature", () => {
  const tf = (state, extra = {}) => I.tentFrame(ctx("day", 0, extra), state);
  test("the tent: snow > storm > rain > wind > the door", () => {
    assert.equal(tf("bag"), I.TF.bag);
    assert.equal(tf("half", SNOW), I.TF.half);
    assert.equal(tf("closed"), I.TF.closed);
    assert.equal(tf("open"), I.TF.open);
    assert.equal(tf("closed", SNOW), I.TF.snow);
    assert.equal(tf("closed", { ...STORM }), I.TF.wind);
    assert.equal(tf("closed", RAIN), I.TF.wet);
    assert.equal(tf("faces", RAIN), I.TF.faces);
    assert.equal(tf("faces2", RAIN), I.TF.faces2);
    assert.equal(tf("open", RAIN), I.TF.wetOpen, "an open door in the rain is empty: no faces while nobody watches");
    assert.equal(tf("faces"), I.TF.open, "no faces in the dry: the door stands open");
    assert.equal(tf("closed", { family: "partly", condition: "windy" }), I.TF.wind);
    assert.equal(tf("closed", { ...SNOW, condition: "snowy", band: "freezing" }), I.TF.snow, "snow before wind");
  });
  test("the grill: a storm keeps the lid on; in the rain the lid comes off only to turn; snow on its edges while it burns", () => {
    const gf = (state, extra = {}) => I.grillFrame(ctx("day", 0, extra), state);
    for (const s of ["cold", "lit", "skewers", "turn", "embers"]) assert.equal(gf(s, STORM), I.GF.lid, s);
    assert.equal(gf("skewers", RAIN), I.GF.lid);
    assert.equal(gf("turn", RAIN), I.GF.skewers);
    assert.equal(gf("lit", SNOW), I.GF.snow);
    assert.equal(gf("cold", SNOW), I.GF.cold);
    assert.deepEqual(["cold", "lit", "skewers", "turn", "embers"].map((s) => gf(s)), [0, 1, 2, 3, 5]);
  });
  test("the blanket: folded wet in the rain (rolled or not), snowy in snow, else rolled stays rolled", () => {
    const bf = (state, extra = {}) => I.blanketFrame(ctx("day", 0, extra), state);
    assert.equal(bf("laid", RAIN), I.BF.wet);
    assert.equal(bf("laid", SNOW), I.BF.snow);
    assert.equal(bf("rolled", RAIN), I.BF.wet);
    assert.equal(bf("rolled", SNOW), I.BF.rolled);
    assert.equal(bf("laid"), I.BF.laid);
    assert.equal(bf("spread"), I.BF.spread);
  });
  test("the smoke: none from cold coals or in a storm; steam straight up in the rain; drifting in the wind; fainter in fog; slower in the heat; never more than four wisps", () => {
    const sm = (state, extra = {}) => I.smokeOf(ctx("day", 0, extra), state);
    assert.equal(sm("cold").on, false);
    for (const s of ["lit", "skewers", "turn", "embers"]) { assert.equal(sm(s).on, true, s); assert.equal(sm(s, STORM).on, false, s); }
    assert.deepEqual([sm("skewers", RAIN).sprite, sm("skewers", RAIN).drift], [1, 0]);
    assert.equal(sm("skewers").sprite, 0);
    assert.equal(sm("skewers", { family: "partly", condition: "windy" }).drift, 14);
    assert.equal(sm("skewers", { family: "fog", condition: "fog" }).op, 0.5);
    assert.ok(sm("skewers", { family: "fog", condition: "fog" }).op < sm("skewers").op);
    assert.ok(sm("skewers", { band: "hot" }).ms > sm("skewers").ms);
    assert.ok(sm("embers").every > sm("skewers").every, "thinner from the embers");
    for (const [family, condition] of Object.entries(FAMILIES)) assert.ok(sm("skewers", { family, condition }).max <= 4);
  });
  test("the glows: the grill at dusk, night and in fog while it burns, never in a storm; the tent only with someone inside", () => {
    assert.equal(I.grillGlow(ctx("day", 0, { phase: "dusk" }), "embers"), true);
    assert.equal(I.grillGlow(ctx("day", 0, { family: "fog", condition: "fog" }), "skewers"), true);
    assert.equal(I.grillGlow(ctx("day", 0), "skewers"), false);
    assert.equal(I.grillGlow(ctx("day", 0, { phase: "night" }), "cold"), false);
    assert.equal(I.grillGlow(ctx("day", 0, { phase: "night", ...STORM }), "embers"), false);
    assert.equal(I.tentGlow(ctx("lead", 0, { phase: "night" }), 2), true);
    assert.equal(I.tentGlow(ctx("lead", 0, { phase: "night" }), 0), false);
    assert.equal(I.tentGlow(ctx("lead", 0), 2), false);
  });
});

describe("days with only some phases (polar day and night, no dawn): nothing waits for a phase", () => {
  const days = { "(a) night only": ["night"], "(b) morning and afternoon": ["morning", "afternoon"], "(c) night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "(d) dawn to dusk, no night": ["dawn", "morning", "afternoon", "dusk"] };
  test("no part waits for a phase", () => {
    for (const p of ["lead", "day"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  for (const [name, list] of Object.entries(days)) {
    test(`${name}: each phase gives a sequence with a character, on every day`, () => {
      for (const [part, i] of BEATS) for (const phase of list) for (const rising of [true, false]) {
        const p = I.plan(ctx(part, i, { phase, rising }));
        assert.ok(p.who.length >= 1, `${part}:${i} ${phase}`);
      }
    });
  }
});

describe("the camp's layout on the cards", () => {
  const cardAt = (left, top, width) => ({ el: { id: `${left},${top}` }, left, top, width, height: 120, l: left, r: left + width });
  test("a wide card holds the whole camp; a middling one the tent and the grill; narrow cards spread it over the nearest", () => {
    globalThis.innerHeight = globalThis.innerHeight || 800;
    const wide = cardAt(0, 200, 340), mid = cardAt(0, 200, 240), a = cardAt(0, 200, 150), b = cardAt(160, 200, 150), far = cardAt(800, 600, 150);
    let L = I.layout({}, [a, wide]);
    assert.deepEqual([L.tent, L.grill, L.blanket], [wide.el, wide.el, wide.el]);
    L = I.layout({}, [mid, a]);
    assert.deepEqual([L.tent, L.grill, L.blanket], [mid.el, mid.el, a.el]);
    L = I.layout({}, [far, a, b]);
    assert.equal(L.tent, a.el);
    assert.equal(L.grill, b.el, "the nearest card");
    assert.equal(L.blanket, far.el);
    const st = {};
    I.layout(st, [a, b]);
    assert.equal(I.layout(st, [cardAt(0, 200, 300), a, b]).tent, a.el, "kept for the window");
    assert.equal(I.layout({}, [cardAt(0, 200, 60), cardAt(70, 200, 60)]).tent, null, "no card wide enough for the tent");
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("the people: 14 × 20 (the kid 10 × 14); walk, jump and slip frames first, then the poses the story uses", () => {
    assert.deepEqual(size(I.GRILLER), [14, 20]);
    assert.deepEqual(size(I.FRIEND), [14, 20]);
    assert.deepEqual(size(I.KID), [10, 14]);
    assert.equal(I.GRILLER.length, 12);
    assert.equal(I.FRIEND.length, 11);
    assert.equal(I.KID.length, 8);
    assert.notDeepEqual(I.GRILLER[0], I.GRILLER[1], "a walk cycle");
    assert.ok(I.GRILLER[I.FR.tongs].join("").includes("m"), "tongs");
    assert.ok(I.FRIEND[I.FR.cup].join("").includes("m"), "a tin cup");
    assert.ok(!I.KID.some((f) => /[mq]/.test(f.join(""))), "the kid never holds a cup or the flask");
  });
  test("readable on any card: a light area and a dark one on each", () => {
    for (const fs of [I.GRILLER, I.FRIEND]) {
      const f = fs[0].join("");
      assert.ok((f.match(/[nswT]/g) || []).length >= 25, "light");
      assert.ok((f.match(/[kDa]/g) || []).length >= 25, "dark");
    }
  });
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in I.PM_PAL, `${name}: ${ch}`); }
      }
    }
  });
  test("the overlays (snow, shades) sit on each person's outlined grid, one per frame", () => {
    for (const base of ["griller", "friend", "kid"]) for (const s of ["Snow", "Shades"]) {
      const b = I.ART[base].frames, o = I.ART[base + s];
      assert.equal(o.ring, false);
      assert.equal(o.frames.length, b.length);
      assert.deepEqual(size(o.frames), [b[0][0].length + 2, b[0].length + 2]);
    }
    assert.ok(I.ART.grillerShades.frames[0].join("").includes("k"), "dark glasses on the standing frame");
  });
  test("the tent 30 × 18 (10 frames), the grill 16 × 14 (7), the blanket 28 × 10 (5); smoke, an ember, a Z", () => {
    assert.deepEqual([...size(I.TENT), I.TENT.length], [30, 18, 10]);
    assert.deepEqual([...size(I.GRILL), I.GRILL.length], [16, 14, 7]);
    assert.deepEqual([...size(I.BLANKET), I.BLANKET.length], [28, 10, 5]);
    assert.deepEqual([...size(I.SMOKE), I.SMOKE.length], [4, 4, 2]);
    assert.ok(I.TENT[I.TF.faces].join("").includes("s"), "her face in the doorway");
    assert.ok(!I.TENT[I.TF.wetOpen].join("").includes("s"), "the open wet door: nobody in it");
    for (const f of ["faces", "faces2"]) assert.ok(!I.TENT[I.TF[f]].join("").includes("D"), `${f}: not the grill master's navy cap (he is outside)`);
    assert.ok(!I.TENT[I.TF.faces].join("").includes("y"), "alone: one face, no kid");
    assert.ok(I.TENT[I.TF.faces2].join("").includes("y"), "with the kid: the yellow cap");
    assert.ok(I.TENT[I.TF.snow].join("").includes("n"), "snow on the dome");
    assert.ok(I.GRILL[I.GF.skewers].join("").includes("M") && !I.GRILL[I.GF.lid].join("").includes("M"), "skewers; under the lid none");
    assert.ok(I.GRILL[I.GF.lit].join("").includes("E") && !I.GRILL[I.GF.cold].join("").includes("E"), "embers only when lit");
    const laid = I.BLANKET[I.BF.laid].join("");
    assert.ok(laid.includes("q") && laid.includes("m") && laid.includes("l"), "a flask, cups and a basket");
    assert.ok(!I.BLANKET[I.BF.snow].join("").includes("q"), "nothing on it in snow");
    for (const [name, sp] of [["smoke", I.ART.smoke], ["ember", I.ART.ember], ["zedDark", I.ART.zedDark]]) assert.equal(sp.ring, false, name);
  });
});

describe("content", () => {
  test("no flags, banners, slogans or marches; no drink named; nothing drawn with lettering", () => {
    const code = src.split("\n").filter((l) => !l.trim().startsWith("//")).join("\n");
    for (const w of ["flag", "zastava", "banner", "parol", "slogan", "march", "rakija", "pivo", "beer", "wine", "<text", "fillText"]) assert.ok(!code.toLowerCase().includes(w), w);
  });
  test("red stays off the large shapes: at most 2 red pixels in any frame of the tent, the blanket and the two adults", () => {
    for (const name of ["tent", "blanket", "griller", "friend"]) for (const f of I.ART[name].frames) {
      assert.ok((f.join("").match(/[rd]/g) || []).length <= 2, name);
    }
  });
  test("the blanket's checks are blue and white, never red and white", () => {
    assert.ok(/^[Dn]+$/.test(I.BLANKET[I.BF.spread][8]) && /^[Dn]+$/.test(I.BLANKET[I.BF.spread][9]));
  });
});
