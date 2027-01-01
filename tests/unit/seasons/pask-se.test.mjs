// Påsk, Easter in Sweden: the window on the calendar (Maundy Thursday and
// Good Friday the lead-up, Easter Saturday to Monday the days), the scenes
// each day and part of the day plays and their turns, Good Friday still in
// every part, the feathers the date keeps, the looks in each weather, and
// the content rules of the figures (two red spots on a witch, none at home;
// every face has eyes and a mouth; no black dress, broom or pointed hat).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pask-se";
const S = T.season(ID), I = S.internals;
const { sceneOf, planOf, TURNS, PEOPLE, SHEETS, figure, looks, sheetKey, POSES, SCARF, UP } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.part === "lead" ? b.daysToDay : b.dayIndex]; };
const shift = (y, m, d, k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const base = { family: "clear", band: "cool", condition: "sunny", temperature: 9, rising: false, daysToDay: 0 };
const ctx = (day, phase, o = {}) => ({ ...base, phase, ...(day === "thu" ? { part: "lead", daysToDay: 2, dayIndex: 0 } : day === "fri" ? { part: "lead", daysToDay: 1, dayIndex: 1 } : { part: "day", dayIndex: ["sat", "sun", "mon"].indexOf(day) }), ...o });
const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];

describe("pask-se on the calendar", () => {
  test("Maundy Thursday and Good Friday, then Easter Saturday, Sunday and Monday, in the years ahead", () => {
    for (const [y, m, d] of [[2027, 3, 27], [2028, 4, 15], [2029, 3, 31], [2030, 4, 20], [2031, 4, 12]]) {
      const at = (k) => beat(...shift(y, m, d, k));
      assert.equal(at(-3), null);
      assert.deepEqual(at(-2), [ID, "lead", 2]);
      assert.deepEqual(at(-1), [ID, "lead", 1]);
      assert.deepEqual(at(0), [ID, "day", 0]);
      assert.deepEqual(at(1), [ID, "day", 1]);
      assert.deepEqual(at(2), [ID, "day", 2]);
      assert.equal(at(3), null);
    }
  });
  test("a Swedish show, nationwide, with its other names", () => {
    assert.equal(S.name, "Påsk");
    assert.deepEqual(S.aka, ["Påskafton", "Skärtorsdag", "Långfredag", "Påskdagen", "Annandag påsk"]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
});

describe("pask-se scenes", () => {
  test("the scenario's table", () => {
    const rows = {
      thu: ["draw", "draw", "round", "round", "share"],
      fri: ["still", "still", "still", "still", "still"],
      sat: ["twigs", "twigs,table", "egg,round", "egg", "share"],
      sun: ["twigs", "hunt", "hunt,table", "twigs", "still"],
      mon: ["twigs", "yard", "yard", "yard", "still"],
    };
    for (const [day, row] of Object.entries(rows)) {
      PHASES.forEach((ph, i) => assert.equal(sceneOf(ctx(day, ph)).join(), row[i], `${day} ${ph}`));
      assert.equal(sceneOf(ctx(day, "night", { rising: true })).join(), "still", `${day} small hours`);
    }
    for (const day of Object.keys(TURNS)) for (const list of Object.values(TURNS[day])) for (const s of list) assert.ok(I.SCENES[s], s);
  });
  test("two scenes of a part of the day take turns", () => {
    const at = (n) => planOf(ctx("sat", "afternoon"), { turn: { "sat.afternoon": n } }).scene;
    assert.deepEqual([at(0), at(1), at(2), at(3)], ["egg", "round", "egg", "round"]);
  });
  test("the feathers: none before Saturday, none at Saturday's dawn, two in its morning, five from the afternoon; the record never goes back", () => {
    const n = (day, ph, st = {}, o) => planOf(ctx(day, ph, o), st).feathers;
    assert.equal(n("thu", "afternoon"), 0);
    assert.equal(n("sat", "dawn"), 0);
    assert.equal(n("sat", "morning"), 2);
    assert.equal(n("sat", "dawn", { feathers: 3 }), 3);
    assert.equal(n("sat", "afternoon"), 5);
    assert.equal(n("sun", "dawn"), 5);
    assert.equal(n("mon", "night"), 5);
    assert.equal(planOf(ctx("fri", "dusk")).house, 0);
    assert.equal(planOf(ctx("sat", "night", { rising: true })).house, 0);
    assert.equal(planOf(ctx("sun", "night")).house, 5);
  });
});

describe("pask-se weather and figures", () => {
  test("capes in rain and storm, never an umbrella; mittens in frost; shawls at the waist from 25 degrees; indoors no outdoor weather", () => {
    const v = (o) => looks({ ...base, ...o }, false);
    assert.equal(v({ family: "rain" }).v, "cape");
    assert.equal(v({ family: "storm" }).v, "cape");
    assert.equal(v({ family: "snow", band: "freezing", temperature: -4 }).v, "cold");
    assert.equal(v({ temperature: 27 }).v, "hot");
    assert.equal(v({ temperature: 24 }).v, "");
    assert.equal(v({ condition: "windy", family: "partly" }).wind, true);
    const inside = looks({ ...base, family: "snow", band: "freezing", temperature: -4 }, true);
    assert.deepEqual([inside.v, inside.wind, inside.snow, inside.breath], ["", false, false, false]);
  });
  test("one wind: the flap is on the screen's left whichever way a figure looks", () => {
    const L = { v: "", wind: true };
    assert.notEqual(sheetKey("boyW", L, 1), sheetKey("boyW", L, -1));
    assert.ok(SHEETS[sheetKey("boyW", L, 1)] && SHEETS[sheetKey("boyW", L, -1)]);
  });
  const count = (rows, ch) => rows.join("").split(ch).length - 1;
  test("a witch has two red spots, a child at home none; every face has eyes and a mouth", () => {
    for (const who of Object.keys(PEOPLE)) {
      for (let f = 0; f < POSES; f++) {
        const rows = figure(who, f);
        assert.ok(count(rows, "m") >= 1, `${who} ${f}: a mouth`);
        if (f !== SCARF || !who.endsWith("W")) assert.ok(count(rows, "k") >= 2, `${who} ${f}: eyes`);
      }
    }
    for (const who of ["boyW", "smallW"]) {
      // their shawls are not red, or are: count the spots on the cheek row only
      const rows = figure(who, 6), cheek = rows[4];
      assert.equal(count([cheek], "r"), 2, `${who}: two spots`);
    }
    assert.equal(count([figure("tallW", 6)[4]], "r"), 2);
    for (const who of ["boyP", "smallP", "tallP"]) assert.equal(count([figure(who, 6)[4]], "r"), 0, `${who} at home`);
  });
  test("no black dress on a witch, no broom, pointed hat or cross anywhere in the art", () => {
    for (const who of ["tallW", "boyW", "smallW"]) {
      const { J, W, H } = SHEETS[who].pal;
      for (const c of [J, W, H]) assert.ok(!/^#[0-3]{6}$/i.test(c) && c !== "#000000", `${who} ${c}`);
    }
    for (const name of Object.keys(I.ART)) assert.ok(!/broom|hat|cross|hare|cat/i.test(name), name);
  });
  test("the scarf slides over the small one's eyes; looking up raises a hand to the brow", () => {
    assert.equal(count([figure("smallW", SCARF)[3]], "k"), 0);
    assert.notEqual(figure("gramps", UP).join(), figure("gramps", 6).join());
  });
});

describe("pask-se things that must read", () => {
  test("in fog only the headscarf keeps its colour, and it comes back with the same frames", () => {
    const pal = SHEETS.boyW.pal;
    for (const k of I.FOG_STEPS) {
      const f = I.fogged(pal, k);
      assert.equal(f.H, pal.H);
      assert.notEqual(f.W, pal.W);
    }
  });
  test("the pot is open: empty it shows its dark inside, full it shows sweets above the rim", () => {
    const [empty, , , full] = I.POTS;
    assert.ok(empty[1].includes("ooooo"));
    assert.ok(!empty.slice(0, 3).join("").match(/[ruep]/));
    assert.ok(full[0].match(/[ruep]/) && !full[1].includes("o"));
  });
  test("on her haunches a small child has a trunk above bent legs", () => {
    for (const pose of [I.CROUCH, I.CRW, I.CRW + 1]) {
      const rows = figure("smallP", pose);
      const trunk = rows.findIndex((r) => r.includes("TTTTT") && !r.includes("h"));
      const feet = rows.findIndex((r) => r.includes("bb"));
      assert.ok(trunk > 0 && feet >= trunk + 3, `pose ${pose}`);
    }
  });
});
