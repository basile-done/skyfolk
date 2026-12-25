// Ivanjdan: the window on the calendar (the eve 6 July, the day 7 July, two
// after days, nothing on 5 or 10 July), the scene of each part and time of
// day (plan), how the wreath dries and the wheat comes up, what the weather
// changes and what the about text says of it, and the sprite rules (mixed flowers in the wreath, never one
// colour; its red thread and garlic; no figure drawn into the hill).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T, card, only } from "../env.mjs";

const ID = "ivanjdan-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
// The six cells: the small hours, dawn, morning, afternoon, dusk, the evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (o = {}) => ({ family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, part: "day", dayIndex: 0, ...o });
const every = function* () {
  for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) for (const part of ["lead", "day", "after"]) for (const dayIndex of part === "after" ? [0, 1] : [0]) yield ctx({ family, condition, band, phase, rising, part, dayIndex });
};

describe("Ivanjdan on the calendar", () => {
  test("6 July the eve, 7 July the day, 8 and 9 July after; nothing on 5 or 10 July (2027–2031)", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 7, 5), null, `${y}-07-05`);
      assert.deepEqual(beat(y, 7, 6), [ID, "lead", 0], `${y}-07-06`);
      assert.deepEqual(beat(y, 7, 7), [ID, "day", 0], `${y}-07-07`);
      assert.deepEqual(beat(y, 7, 8), [ID, "after", 0], `${y}-07-08`);
      assert.deepEqual(beat(y, 7, 9), [ID, "after", 1], `${y}-07-09`);
      assert.equal(beat(y, 7, 10), null, `${y}-07-10`);
    }
  });
  test("the facts: a fixed rule, Serbia, nationwide, its Cyrillic name", () => {
    assert.deepEqual([...S.date.how], ["fixed", 7, 7, 7, 7]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 2]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["Ивањдан"]);
    assert.equal(S.name, "Ivanjdan");
    assert.equal(S.since, "0.3.4");
  });
  test("through the card on its real dates (this show alone); on with the Serbian calendar", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only(ID), preview: { date } })); return b && [b.id, b.part, b.dayIndex]; };
    assert.deepEqual(at("2027-07-06"), [ID, "lead", 0]);
    assert.deepEqual(at("2027-07-09"), [ID, "after", 1]);
    assert.equal(at("2027-07-10"), null);
    const b = T.seasonFor(card({ shows: { cultures: ["serbia"] }, preview: { date: "2028-07-07" } }));
    assert.equal(b && b.id, ID);
  });
});

describe("the scene comes from the part and the time of day", () => {
  const TABLE = {
    lead: ["wait", "sow", "sow", "sow", "fire", "fire"],
    day: ["wait", "pick", "hang", "home", "home", "home"],
    after: ["rest", "sprout", "sprout", "sprout", "rest", "rest"],
  };
  test("a literal table of part × cell, in every family and band", () => {
    for (const c of every()) {
      const k = CELLS.findIndex(([ph, r]) => ph === c.phase && r === c.rising);
      assert.equal(I.plan(c).scene, TABLE[c.part][k], JSON.stringify(c));
    }
  });
  test("once the date has seen the new wreath go up, the morning is the household's", () => {
    assert.equal(I.plan(ctx()).scene, "hang");
    const P = I.plan(ctx(), { hung: true });
    assert.deepEqual([P.scene, P.level], ["home", 0]);
  });
  test("once the date has seen the wheat sown, it stays sown: the eve's later visits are a look at it", () => {
    for (const [phase, rising] of CELLS.slice(1, 4)) {
      const c = ctx({ part: "lead", phase, rising });
      assert.deepEqual([I.plan(c).scene, I.plan(c).pot], ["sow", 0]);
      assert.deepEqual([I.plan(c, { sown: true }).scene, I.plan(c, { sown: true }).pot], ["look", 1]);
    }
    assert.equal(I.plan(ctx({ part: "lead", phase: "dusk", rising: false }), { sown: true }).scene, "fire");
  });
  test("an empty context still gives a scene; every scene can come", () => {
    assert.ok(I.SCENES.includes(I.plan({}).scene));
    assert.deepEqual([...new Set([...every()].flatMap((c) => [I.plan(c).scene, I.plan(c, { sown: true }).scene]))].sort(), [...I.SCENES].sort());
  });
});

describe("the wreath, the wheat and the weather", () => {
  const at = (part, phase, rising, o = {}) => I.plan(ctx({ part, phase, rising, ...o }));
  test("last year's dry wreath until the morning, fresh on the day, drier each day after, drier still in the heat", () => {
    assert.equal(at("lead", "morning", true).level, I.OLD);
    assert.equal(at("day", "night", true).level, I.OLD, "the small hours");
    assert.equal(at("day", "morning", true).level, I.OLD, "before it is hung");
    assert.equal(at("day", "afternoon", false).level, 0);
    assert.deepEqual([0, 1].map((d) => at("after", "morning", true, { dayIndex: d }).level), [1, 2]);
    assert.deepEqual([0, 1].map((d) => at("after", "morning", true, { dayIndex: d, band: "hot" }).level), [2, 3]);
    assert.ok(I.OLD > 3, "a year is more than two hot days");
  });
  test("the pot: none before the sowing, grains on the eve, the first green after", () => {
    assert.equal(at("lead", "night", true).pot, -1);
    assert.equal(at("lead", "morning", true).pot, 0, "sown during the scene");
    assert.equal(at("lead", "night", false).pot, 1);
    assert.equal(at("day", "afternoon", false).pot, 1);
    assert.deepEqual([0, 1].map((d) => at("after", "morning", true, { dayIndex: d }).pot), [2, 3]);
  });
  test("a dancing sun only on a clear dawn; a shawl and a drip in rain; blown thread in wind; a low fire in rain", () => {
    for (const c of every()) {
      const P = I.plan(c), wet = c.family === "rain" || c.family === "storm";
      assert.equal(P.sun, P.scene === "pick" && c.family === "clear", JSON.stringify(c));
      assert.equal(P.shawl, P.scene === "pick" && wet);
      assert.equal(P.drip, wet);
      assert.equal(P.lowFire, wet);
      assert.equal(P.snow, c.family === "snow");
    }
    assert.equal(at("day", "afternoon", false, { condition: "windy", family: "partly" }).flutter, true);
    assert.equal(at("day", "afternoon", false).flutter, false);
  });
});

describe("the about text's weather lines hold on the day they are shown", async () => {
  const { aboutWeather } = (await T.TODAY.load()).pure;
  const about = JSON.parse(fs.readFileSync(new URL("../../../src/about/ivanjdan-rs.json", import.meta.url), "utf8"));
  const line = (part, family, band = "mild") => aboutWeather(about, { family, band }, about.days.find((d) => d.match.part === part));
  test("the dancing sun and the picking only on the day, the fire only on the eve", () => {
    for (const part of ["lead", "day", "after"]) for (const family of Object.keys(FAMILIES)) for (const band of BANDS) {
      const t = line(part, family, band);
      if (/sun's rim|dancing sun|picking/.test(t)) assert.equal(part, "day", t);
      if (/hill fire/.test(t)) assert.equal(part, "lead", t);
      if (/dries faster/.test(t)) assert.equal(part, "after", t);
    }
    assert.match(line("day", "clear"), /sun's rim/);
    assert.match(line("lead", "rain"), /hill fire/);
  });
  test("the heat and the frost are told where no family line stands before them", () => {
    for (const f of ["clear", "partly", "cloudy"]) assert.match(line("after", f, "hot"), /dries faster/);
    assert.match(line("lead", "clear", "hot"), /sunglasses/);
    assert.match(line("lead", "clear", "freezing"), /breath/);
  });
});

describe("the sprites", () => {
  test("every frame of each picture is one size", () => {
    for (const [k, a] of Object.entries(I.ART)) a.frames.forEach((f, i) => {
      assert.equal(f.length, a.frames[0].length, `${k} ${i}`);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, `${k} ${i}: ${r}`);
    });
  });
  test("every character drawn has a colour", () => {
    for (const [k, a] of Object.entries(I.ART)) {
      const pal = a.pal || I.IV_PAL;
      for (const ch of new Set(a.frames.flat().join(""))) if (ch !== ".") assert.match(pal[ch] || "", /^#[0-9a-f]{6}$/i, `${k}: ${ch}`);
    }
  });
  test("the wreath is mixed flowers, never one colour, with green herbs, red thread and the garlic", () => {
    const all = I.WREATH[0].join("");
    for (const ch of "nyVqGerQ") assert.ok(all.includes(ch), ch);
    const garlic = new Set(I.GARLIC.join(""));
    assert.ok(garlic.has("n") && garlic.has("Q"));
  });
  test("five dryness palettes; the thread stays red, the leaves turn from green", () => {
    assert.deepEqual([I.DRY.length, I.OLD], [5, 4]);
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    for (const p of I.DRY) { const [r, g, b] = rgb(p.r); assert.ok(r > 140 && g < 90 && b < 90, p.r); }
    const green = (p) => { const [r, g] = rgb(p.G); return g - r; };
    I.DRY.reduce((a, b) => (assert.ok(green(b) < green(a)), b));
  });
  test("the hill holds a hill and a fire only: no skin, clothes or hair on it", () => {
    for (const f of I.HILL) assert.doesNotMatch(f.join(""), /[skwPNTDhM]/);
  });
});
