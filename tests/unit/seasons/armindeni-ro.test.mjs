// Armindeni (the May pole at the gate): the four-day window on the calendar
// (1 May, lead-up 30 April, afterglow 2–3 May), the story's choices per part,
// phase and weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, card } from "../env.mjs";

const S = T.season("armindeni-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, dayIndex, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", dark: false, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const BEATS = [["lead", 0], ["day", 0], ["after", 0], ["after", 1]];

describe("Armindeni on the calendar: the eve 30 April, the day 1 May, afterglow 2–3 May", () => {
  test("2027 to 2031: every year the same four dates", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 29), null, `${y}`);
      assert.deepEqual(beat(y, 4, 30), ["armindeni-ro", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 1), ["armindeni-ro", "day", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 2), ["armindeni-ro", "after", 0], `${y}`);
      assert.deepEqual(beat(y, 5, 3), ["armindeni-ro", "after", 1], `${y}`);
      assert.equal(beat(y, 5, 4), null, `${y}`);
    }
  });
  test("one lead-up day, one main day, two afterglow days; the countdown and the count from the day", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 2]);
    const l = T.resolveDate(T.DAY.num(2028, 4, 30), [S]), a = T.resolveDate(T.DAY.num(2028, 5, 3), [S]);
    assert.deepEqual([l.partDays, l.daysToDay], [1, 1]);
    assert.deepEqual([a.partDays, a.daysFromDay], [2, 2]);
  });
  test("a one-day show on 1 May takes turns with it; Armindeni keeps its lead-up and afterglow", () => {
    const other = T.makeSeason({ id: "stand-in-may", date: T.DATE.fixed(5, 1), play: async () => {} });
    const on = (m, d) => T.resolveAll(T.DAY.num(2029, m, d), [other, S]).map((b) => [b.id, b.part]);
    assert.deepEqual(on(5, 1), [["armindeni-ro", "day"], ["stand-in-may", "day"]]);
    assert.deepEqual(on(4, 30), [["armindeni-ro", "lead"], ["stand-in-may", "lead"]], "two lead-ups as near take turns");
  });
  test("seasonal_preview picks each beat; the facts", () => {
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2026-12-01" } })); return b && [b.part, b.dayIndex]; };
    assert.deepEqual(pick("armindeni-ro:lead"), ["lead", 0]);
    assert.deepEqual(pick("armindeni-ro:day"), ["day", 0]);
    assert.deepEqual(pick("armindeni-ro:after:1"), ["after", 1]);
    assert.equal(S.name, "Armindeni");
    assert.equal(S.snowCaps, true);
    assert.deepEqual(S.region, ["Transilvania", "Banat", "Bucovina", "Moldova"]);
    assert.equal(T.holidayKind(S), "regional", "its 1 May belongs to these regions, not the whole country");
  });
});

describe("the story", () => {
  test("the eve: he carries the pole (then they walk past it once it is laid); sprigs at the corners only at dusk and night; young wheat on another card", () => {
    const p = I.plan(ctx("lead", 0));
    assert.equal(p.scene, "carry");
    assert.deepEqual(p.who, ["villager", "wife"]);
    assert.equal(p.pole, null, "not on a card until they lay it down");
    assert.equal(p.wheat, "other");
    const laid = I.plan(ctx("lead", 0), { laid: true });
    assert.deepEqual([laid.scene, laid.pole], ["pass", "lying"]);
    for (const phase of PHASES) {
      const q = I.plan(ctx("lead", 0, { phase }));
      assert.equal(q.sprigs > 0, phase === "dusk" || phase === "night", phase);
      assert.equal(q.sprigsGrow, phase === "dusk" || phase === "night", phase);
    }
  });
  test("the day: the raise first at night, dawn and in the morning; from the afternoon the pole is up and the feast plays", () => {
    for (const phase of PHASES) {
      const up = I.poleUp(ctx("day", 0, { phase }));
      assert.equal(up, phase === "afternoon" || phase === "dusk", phase);
      const p = I.plan(ctx("day", 0, { phase }));
      assert.equal(p.scene, up ? "feast" : "raise", phase);
      if (!up) assert.deepEqual([p.who, p.pole], [["villager", "wife"], "lying"]);
      else assert.deepEqual([p.who, p.pole], [["villager", "wife", "fiddler"], "up"]);
      const after = I.plan(ctx("day", 0, { phase }), { up: true });
      assert.equal(after.scene, "feast", `${phase}: every later sequence is the feast`);
    }
  });
  test("dew only at dawn on the day (not in rain or storm); the ox rests unyoked, not in rain or a storm", () => {
    for (const phase of PHASES) assert.equal(I.plan(ctx("day", 0, { phase })).dew, phase === "dawn", phase);
    assert.equal(I.plan(ctx("day", 0, { phase: "dawn", family: "rain", condition: "rainy" })).dew, false);
    assert.equal(I.plan(ctx("lead", 0, { phase: "dawn" })).dew, false);
    assert.equal(I.plan(ctx("day", 0)).ox, true);
    for (const f of ["rain", "storm"]) assert.equal(I.plan(ctx("day", 0, { family: f, condition: FAMILIES[f] })).ox, false, f);
  });
  test("the feast: the cloth laid, covered at night and in rain, snowy in snow, none in a storm", () => {
    assert.equal(I.plan(ctx("day", 0), { r: 0.5 }).cloth, 0);
    assert.equal(I.plan(ctx("day", 0, { phase: "night" }), { up: true }).cloth, 1);
    assert.equal(I.plan(ctx("day", 0, { family: "rain", condition: "rainy" })).cloth, 1);
    assert.equal(I.plan(ctx("day", 0, { family: "snow", condition: "snowy" })).cloth, 2);
    assert.equal(I.plan(ctx("day", 0, { family: "storm", condition: "lightning-rainy" })).cloth, null);
  });
  test("2 May: the fiddler goes home, then the wife (or by chance the villager); the cloth folded. 3 May: the villager alone, the wheat on the pole's card", () => {
    const a0 = I.plan(ctx("after", 0), { r: 0.1 }), a0b = I.plan(ctx("after", 0), { r: 0.9 });
    assert.deepEqual([a0.scene, a0.who, a0.cloth, a0.wheat], ["home", ["fiddler", "wife"], 3, "other"]);
    assert.deepEqual(a0b.who, ["fiddler", "villager"]);
    const a1 = I.plan(ctx("after", 1));
    assert.deepEqual([a1.scene, a1.who, a1.wheat, a1.cloth, a1.pole], ["wait", ["villager"], "pole", null, "up"]);
  });
  test("2 and 3 May: the pole stands, as green as on the day, in every weather, band and phase; the sprigs too", () => {
    for (const i of [0, 1]) for (const [family, condition] of [...Object.entries(FAMILIES), ["partly", "windy"]]) for (const band of BANDS) for (const phase of PHASES) {
      const c = ctx("after", i, { family, condition, band, phase }), at = `${i} ${condition} ${band} ${phase}`;
      assert.equal(I.plan(c).pole, "up", at);
      assert.equal(I.poleFrame(c), I.poleFrame({ ...c, part: "day", dayIndex: 0 }), at);
      assert.equal(I.sprigFrame(c), I.sprigFrame({ ...c, part: "day", dayIndex: 0 }), at);
    }
    assert.equal(I.poleFrame(ctx("after", 1)), 0, "fresh on 3 May");
    assert.equal(I.poleFrame(ctx("after", 0, { band: "hot" })), 0, "fresh in the heat");
  });
  test("exceptional weather: the calm minimum (the pole, the sprigs, the villager walking by)", () => {
    for (const [part, i] of BEATS) {
      const p = I.plan(ctx(part, i, { family: "exceptional", condition: "exceptional" }));
      assert.deepEqual([p.scene, p.who], ["walk", ["villager"]], `${part}:${i}`);
      assert.ok(p.pole, `${part}:${i}: the pole is there`);
      assert.ok(p.cloth == null && !p.ox, `${part}:${i}: no cloth, no ox`);
    }
  });
  test("the sprig is in his hat on the day and after, not on the eve (in the sprig variant she puts it there)", () => {
    assert.equal(I.plan(ctx("lead", 0)).sprig, false);
    assert.equal(I.plan(ctx("day", 0, { phase: "morning" })).sprig, true);
    assert.equal(I.plan(ctx("after", 0)).sprig, true);
    assert.equal(I.plan(ctx("after", 1)).sprig, true);
    const sprig = I.plan(ctx("day", 0, { band: "mild" }), { r: 0.1 });
    assert.deepEqual([sprig.variant, sprig.sprig], ["sprig", false]);
  });
  test("the ice slip is off for every pass on the day itself, in every band and family; the shared looks otherwise", () => {
    for (const band of BANDS) for (const [family, condition] of Object.entries(FAMILIES)) for (const phase of PHASES) {
      assert.equal(I.lookOf(ctx("day", 0, { band, family, condition, phase })).slip, false, `${band} ${family} ${phase}`);
    }
    assert.equal(I.lookOf(ctx("lead", 0, { band: "freezing" })).slip, true, "the eve: the shared slip");
    assert.equal(I.lookOf(ctx("after", 0, { band: "freezing" })).slip, true, "afterwards: the shared slip");
    assert.equal(I.lookOf(ctx("day", 0, { family: "rain", condition: "rainy" })).acc, "umbrella");
  });
});

describe("weather and temperature", () => {
  test("rain: the villager, his wife and the fiddler all carry the shared umbrella, on every day; in a storm's hold only the fiddler keeps his; the header says so", () => {
    for (const [part, i] of [["lead", 0], ["day", 0], ["after", 0], ["after", 1]]) for (const f of [["rain", "rainy"], ["storm", "lightning-rainy"]]) assert.equal(I.lookOf(ctx(part, i, { family: f[0], condition: f[1] })).acc, "umbrella", `${part} ${i} ${f[0]}`);
    const src = readFileSync(new URL("../../../src/seasons/armindeni-ro.js", import.meta.url), "utf8");
    const kinds = src.slice(src.indexOf("const KINDS = {"), src.indexOf("};", src.indexOf("const KINDS = {")));
    for (const k of ["villager", "wife", "fiddler"]) assert.match(kinds, new RegExp(`${k}: \\{ umbrella: \\[`), k);
    assert.match(src, /held = holds \? \{ \.\.\.look, acc: null \} : look/, "the pair let go of theirs to hold the pole");
    const header = src.slice(src.indexOf("// Weather:"), src.indexOf("// ---- art"));
    assert.match(header.replace(/\/\/ /g, "").replace(/\s+/g, " "), /the villager, his wife and the fiddler carry the shared blue umbrellas/);
  });
  test("the pole's frame: lying on the eve and before the raise; snow, storm, rain, frost, wind, in that order", () => {
    const f = (extra, part = "day", i = 0, up = true) => I.poleFrame(ctx(part, i, extra), up);
    assert.equal(f({}, "lead"), I.POLE_LYING);
    assert.equal(f({}, "day", 0, false), I.POLE_LYING);
    assert.equal(f({}), 0);
    assert.equal(f({ family: "snow", condition: "snowy", band: "freezing" }), 3);
    assert.equal(f({ family: "storm", condition: "lightning-rainy" }), 1);
    assert.equal(f({ family: "rain", condition: "rainy" }), 2);
    assert.equal(f({ family: "rain", condition: "rainy", band: "freezing" }), 2, "rain before frost");
    assert.equal(f({ band: "freezing" }), 4, "frost when freezing without snow");
    assert.equal(f({ family: "snow", condition: "snowy" }, "after", 1), 3);
    assert.equal(f({}, "after", 0), 0);
    assert.equal(f({ condition: "windy", family: "partly" }), 1);
    assert.equal(f({ condition: "windy", family: "partly" }, "after", 1), 1);
  });
  test("the pole sways only in wind: about ±3° windy, ±8° in a storm; not at all wet or in a breeze", () => {
    const deg = (c) => { const s = I.poleSway(c); return s && T.TOOLKIT.WIND_SWAY[s.wind].deg * s.k; };
    assert.equal(I.poleSway(ctx("day", 0)), null);
    assert.equal(I.poleSway(ctx("day", 0, { family: "rain", condition: "rainy" })), null);
    assert.ok(Math.abs(deg(ctx("day", 0, { condition: "windy" })) - 3) < 1e-9);
    assert.ok(Math.abs(deg(ctx("day", 0, { family: "storm", condition: "lightning-rainy" })) - 8) < 1e-9);
  });
  test("the corner sprigs: snow, frost, fresh", () => {
    assert.equal(I.sprigFrame(ctx("day", 0, { family: "snow", band: "freezing" })), 1);
    assert.equal(I.sprigFrame(ctx("day", 0, { band: "freezing" })), 2);
    assert.equal(I.sprigFrame(ctx("day", 0)), 0);
  });
  test("the feast: never a picnic when freezing, in snow or a storm; never a dance in the heat; rain gives the palm-up beat; night the quiet one", () => {
    const rs = Array.from({ length: 50 }, (_, i) => i / 50);
    for (const r of rs) {
      for (const c of [ctx("day", 0, { band: "freezing" }), ctx("day", 0, { family: "snow", condition: "snowy" }), ctx("day", 0, { family: "storm", condition: "lightning-rainy" })]) {
        assert.notEqual(I.feastVariant(c, r), "picnic", `${c.family} ${c.band} ${r}`);
      }
      assert.notEqual(I.feastVariant(ctx("day", 0, { band: "hot" }), r), "dance");
      assert.equal(I.feastVariant(ctx("day", 0, { family: "rain", condition: "rainy" }), r), "rain");
      assert.equal(I.feastVariant(ctx("day", 0, { phase: "night" }), r), "quiet");
      assert.equal(I.feastVariant(ctx("day", 0, { family: "storm", condition: "lightning-rainy" }), r), "hold");
    }
    const seen = new Set(rs.map((r) => I.feastVariant(ctx("day", 0, { phase: "morning" }), r)));
    assert.deepEqual([...seen].sort(), ["dance", "picnic", "sprig"]);
    const count = (c, v) => rs.filter((r) => I.feastVariant(c, r) === v).length;
    assert.ok(count(ctx("day", 0), "picnic") > count(ctx("day", 0), "dance"), "the afternoon favours the picnic");
    assert.ok(count(ctx("day", 0, { phase: "morning", family: "cloudy", condition: "cloudy" }), "dance") > count(ctx("day", 0, { phase: "morning", family: "cloudy", condition: "cloudy" }), "picnic"), "cloudy: a dance a little likelier");
  });
  test("a storm: the raise is slower and overshoots more; the feast holds the pole, no notes; the cold sits only briefly", () => {
    const calm = I.plan(ctx("day", 0, { phase: "morning" })), storm = I.plan(ctx("day", 0, { phase: "morning", family: "storm", condition: "lightning-rainy" }));
    assert.ok(storm.raiseMs > calm.raiseMs && storm.overshoot > calm.overshoot);
    const hold = I.plan(ctx("day", 0, { family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([hold.variant, hold.notes], ["hold", false]);
    assert.ok(I.plan(ctx("day", 0, { band: "cold" })).sitMs < I.plan(ctx("day", 0)).sitMs);
  });
  test("every condition family, band and phase gives a whole sequence on every day", () => {
    for (const [part, i] of BEATS) for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const phase of PHASES) for (const s of [{}, { laid: true, up: true }]) {
      const p = I.plan(ctx(part, i, { family, condition, band, phase }), s), at = `${part}:${i} ${family} ${band} ${phase}`;
      assert.ok(p.who.length >= 1, at);
      assert.ok(p.pole || p.scene === "carry", `${at}: the pole is there (or on his shoulder)`);
      assert.ok(["carry", "pass", "raise", "feast", "home", "wait", "walk"].includes(p.scene), at);
    }
  });
});

describe("days with only some phases (polar day and night, no dawn): nothing waits for a phase", () => {
  const days = { "(a) night only": ["night"], "(b) morning and afternoon": ["morning", "afternoon"], "(c) night, dawn, dusk, night": ["night", "dawn", "dusk", "night"], "(d) dawn to dusk, no night": ["dawn", "morning", "afternoon", "dusk"] };
  test("no part waits for a phase", () => {
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
  });
  for (const [name, list] of Object.entries(days)) {
    test(`${name}: each phase gives a sequence with a character and the pole, on every day`, () => {
      for (const [part, i] of BEATS) for (const phase of list) {
        const first = I.plan(ctx(part, i, { phase })), later = I.plan(ctx(part, i, { phase }), { laid: true, up: true });
        for (const p of [first, later]) {
          assert.ok(p.who.length >= 1, `${part} ${phase}`);
          assert.ok(p.pole || p.scene === "carry", `${part} ${phase}: the pole`);
        }
        if (part === "day") assert.ok(first.scene === "raise" || first.scene === "feast", phase);
      }
    });
  }
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("people: the villager and his wife 14 × 20, the fiddler 16 × 20; walk, jump and slip frames for a card pass and the poses the story uses", () => {
    assert.deepEqual(size(I.VILLAGER), [14, 20]);
    assert.deepEqual(size(I.WIFE), [14, 20]);
    assert.deepEqual(size(I.FIDDLER), [16, 20]);
    assert.equal(I.VILLAGER.length, 11, "walk, jump, slip, push, sit, stoop, look up, crouch");
    assert.equal(I.WIFE.length, 10, "and her hands up, empty (raising and holding the pole)");
    assert.equal(I.FIDDLER.length, 9);
    for (const [k, v] of Object.entries(I.FR)) for (const [name, fs] of [["villager", I.VILLAGER], ["wife", I.WIFE], ["fiddler", I.FIDDLER]]) {
      if (name !== "villager" && (k === "look" || k === "crouch")) continue;
      assert.ok(v < fs.length, `${name}: ${k} (${v})`);
    }
  });
  test("readable on any card: a large light area (shirt, blouse, scarf, face) and a dark one (vest, skirt, trousers) on each", () => {
    for (const fs of [I.VILLAGER, I.WIFE, I.FIDDLER]) {
      const f = fs[0].join("");
      assert.ok((f.match(/[nwhsl]/g) || []).length >= 30, "light");
      assert.ok((f.match(/k/g) || []).length >= 20, "dark");
    }
  });
  test("every frame of every sprite the same size; only palette colours", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames), pal = { ...I.AR_PAL };
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in pal, `${name}: ${ch}`); }
      }
    }
  });
  test("the overlays (sprig, snow, shades) sit on each person's outlined grid, one per frame", () => {
    for (const [base, strips] of [["villager", ["villagerSprig", "villagerSnow", "villagerShades"]], ["wife", ["wifeSnow", "wifeShades"]], ["fiddler", ["fiddlerSnow", "fiddlerShades"]]]) {
      const b = I.ART[base].frames;
      for (const s of strips) {
        const o = I.ART[s];
        assert.equal(o.ring, false, s);
        assert.equal(o.frames.length, b.length, s);
        assert.deepEqual(size(o.frames), [b[0][0].length + 2, b[0].length + 2], s);
        assert.ok(o.frames.every((f) => f.some((r) => /[^.]/.test(r))), `${s}: something on every frame`);
      }
    }
    assert.ok(I.ART.villagerSprig.frames[0].join("").includes("p"), "wormwood");
  });
  test("her green branch on the eve: in her hand on every frame but the one that draws it (6) and the empty-handed lift (9)", () => {
    const b = I.ART.wifeBranch;
    assert.equal(b.ring, false);
    assert.equal(b.frames.length, I.WIFE.length);
    b.frames.forEach((f, i) => {
      const leaves = /[eG]/.test(f.join(""));
      assert.equal(leaves, i !== 6 && i !== I.WIFE_LIFT, `frame ${i}`);
    });
    assert.ok(/[eGb]/.test(I.WIFE[6].join("")), "frame 6 draws the branch itself");
    assert.ok(!/[eGb]/.test(I.WIFE[I.WIFE_LIFT].join("")), "the lift: no branch");
    assert.equal(I.WIFE[I.WIFE_LIFT][3][12], "s", "her hand raised at column 12");
  });
  test("the pole: 11 × 28 (56 px tall, it fits a platform's room), six frames; the trunk two columns brown with a light edge; ribbon and wreath on, but not on the eve", () => {
    assert.deepEqual(size(I.POLE), [11, 28]);
    assert.equal(I.POLE.length, 6);
    for (const f of I.POLE) for (let y = 13; y < 26; y++) assert.ok(/bl/.test(f[y]), `trunk at row ${y}`);
    assert.ok(I.POLE[0].join("").includes("r") && I.POLE[0].join("").includes("y"), "ribbon and flowers");
    assert.ok(!/[ryh]/.test(I.POLE[I.POLE_LYING].join("")), "bare on the eve");
    assert.ok(I.POLE[3].slice(0, 3).join("").includes("n"), "snow on the tuft");
    assert.ok(I.POLE[4].slice(0, 3).join("").includes("f"), "frost on the tuft");
    for (const f of I.POLE) assert.ok((f.slice(0, 9).join("").match(/[eG]/g) || []).length >= 25, "a full green tuft on every frame");
  });
  test("the cloth carries a jug with wine, cheese, two cups and wormwood: nothing else (no grill, no meat)", () => {
    const f = I.CLOTH[0].join("");
    for (const ch of ["c", "m", "w", "p", "n", "r"]) assert.ok(f.includes(ch), ch);
    assert.ok(!/[sbka]/.test(f), "no other colours");
    assert.equal(I.CLOTH.length, 4);
  });
  test("small things: the carried and the hand-held pole, sprigs, the ox, wheat, a note, dew", () => {
    assert.deepEqual(size([I.POLE_CARRIED]), [30, 6]);
    assert.deepEqual(size([I.POLE_HAND]), [7, 24]);
    assert.deepEqual(size(I.SPRIG), [7, 10]);
    assert.equal(I.SPRIG.length, 3);
    assert.deepEqual(size(I.OX), [20, 12]);
    assert.equal(I.OX.length, 3);
    assert.notDeepEqual(I.OX[0], I.OX[1], "it chews");
    const top = I.OX[0].slice(0, 3).join("");
    assert.ok((top.match(/H/g) || []).length >= 8 && (top.match(/k/g) || []).length === 2, "long pale horns with dark tips, two pixels thick");
    assert.ok((I.OX[0].join("").match(/x/g) || []).length >= 20, "grey shading, not a white blob");
    assert.deepEqual(size(I.WHEAT), [9, 6]);
    assert.deepEqual(size([I.NOTE]), [4, 6]);
    assert.deepEqual(size([I.DEW]), [3, 3]);
    assert.equal(I.ART.noteDark.ring, false);
  });
});

describe("content", () => {
  test("the text names the regions, not the whole country, and gives the ribbon no colour; the pole does not wilt in it", () => {
    const text = readFileSync(new URL("../../../src/about/armindeni-ro.json", import.meta.url), "utf8"), about = JSON.parse(text);
    for (const r of S.region) assert.ok(about.summary.includes(r), r);
    assert.ok(!/nationwide|everywhere|all over Romania/i.test(text));
    assert.match(about.scenes.raise, /ribbon/);
    assert.ok(!/\bred\b/.test(about.scenes.raise), "no colour");
    assert.ok(!/wilt/i.test(text));
  });
  test("the show's source names no saint and no drinking day", () => {
    const src = readFileSync(new URL("../../../src/seasons/armindeni-ro.js", import.meta.url), "utf8");
    for (const w of ["Ieremia", "Jeremiah", "bețiv", "betiv"]) assert.ok(!src.includes(w), w);
  });
});
