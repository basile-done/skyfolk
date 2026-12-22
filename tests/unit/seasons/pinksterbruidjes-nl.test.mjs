// Pinksterbruidjes: the window on the calendar (the Friday before Whit Sunday
// to Whit Sunday), the scene per part, day and phase, the weather looks and
// the sprites (the joined ring, the arch group, the crown).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "pinksterbruidjes-nl";
const S = T.season(ID);
const { ART, SCENES, STAGE, RINGS, RING_STEPS, WRAPS, ringSize, crownRows, plan, sceneFor, stageSize } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
// Whit Sundays, from the research.
const WHIT = { 2027: [5, 16], 2028: [6, 4], 2029: [5, 20], 2030: [6, 9], 2031: [6, 1] };
const ctx = (part, o = {}) => ({ part, dayIndex: 0, phase: "morning", rising: true, family: "clear", band: "mild", condition: "sunny", ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part, dayIndex) => CELLS.map(([phase, rising]) => { const s = sceneFor(ctx(part, { dayIndex, phase, rising })); return s.opener ? `${s.opener}+${s.scene}` : s.scene; });

describe("Pinksterbruidjes on the calendar", () => {
  test("Whit Sunday 2027 to 2031, from the Friday before to the Sunday, nothing either side", () => {
    for (const [y, [m, d]] of Object.entries(WHIT)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual(beat(+y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.DAY.weekday(n), 0, `${y}: a Sunday`);
      assert.equal(at(-3), null, `${y}: Thursday`);
      assert.deepEqual(at(-2), ["lead", 0], `${y}: Friday`);
      assert.deepEqual(at(-1), ["lead", 1], `${y}: Saturday`);
      assert.equal(at(1), null, `${y}: no afterglow`);
    }
  });
  test("through the card with the others switched off; switched off it does not play", () => {
    const at = (date, cfg = only(ID)) => { const b = T.seasonFor(card({ ...cfg, shows: { cultures: ["netherlands"] }, preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-05-16"), [ID, "day"]);
    assert.deepEqual(at("2027-05-14"), [ID, "lead"]);
    assert.equal(at("2027-05-17"), null);
    assert.equal(at("2027-05-16", { seasons: { ...only(ID).seasons, [ID]: false } }), null);
  });
  test("a regional Dutch show of Overijssel with its other names", () => {
    assert.deepEqual([...S.cultures], ["netherlands"]);
    assert.deepEqual([...S.region], ["Overijssel"]);
    assert.deepEqual([...S.aka], ["Pinksterbruid", "Pinksterkroon"]);
  });
});

describe("Pinksterbruidjes: the scene per part, day and phase", () => {
  test("Friday: the bare arches by day, bound with conifer in the evening", () => {
    assert.deepEqual(scenes("lead", 0), ["bare", "bare", "bare", "bare", "bind", "bind"]);
  });
  test("Saturday: the rehearsal in the morning, else everything ready", () => {
    assert.deepEqual(scenes("lead", 1), ["ready", "ready", "practice", "ready", "ready", "ready"]);
  });
  test("Whit Sunday: flowers at dawn, the street in the morning, the row and the square after noon, the crown from dusk", () => {
    assert.deepEqual(scenes("day", 0), ["ready", "flowers", "street", "row+square", "crown", "crown"]);
  });
  test("every scene that is planned has a name and a box, and no box is wider than a phone's card", () => {
    for (const part of ["lead", "day"]) for (const dayIndex of [0, 1]) for (const s of scenes(part, dayIndex)) for (const k of s.split("+")) assert.ok(SCENES.includes(k), k);
    for (const k of SCENES.filter((x) => x !== "row")) { assert.ok(STAGE[k], k); assert.ok(stageSize(k).w <= 300, `${k}: ${stageSize(k).w} px`); }
  });
});

describe("Pinksterbruidjes: weather and temperature", () => {
  const p = (o) => plan(ctx("day", o));
  test("rain: ponchos, a roof, a shower waited out; a storm only waits", () => {
    const rain = p({ family: "rain", condition: "rainy" });
    assert.deepEqual([rain.wrap, rain.roof, rain.shower, rain.wait, rain.umbrella], ["poncho", true, true, false, true]);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).wait, true);
    assert.equal(p({ family: "exceptional", condition: "exceptional" }).wait, true);
  });
  test("cold and snow: warm capes; heat: the row in the shade; fog: a glow", () => {
    assert.equal(p({ band: "cold" }).wrap, "cape");
    assert.equal(p({ band: "freezing" }).wrap, "cape");
    assert.equal(p({ family: "snow", condition: "snowy" }).wrap, "capeSnow");
    assert.equal(p({ band: "hot" }).shade, true);
    assert.equal(p({ family: "fog", condition: "fog" }).glow, true);
    assert.deepEqual([p({}).wrap, p({}).shade, p({}).roof], ["none", false, false]);
  });
  test("wind: the arch held with both hands and the eggs swinging", () => {
    const w = p({ condition: "windy", family: "partly" });
    assert.deepEqual([w.grip, w.swing], [true, true]);
    assert.deepEqual([p({}).grip, p({}).swing], [false, false]);
  });
  test("indoors (the binding, the rehearsal) the weather outside changes nothing", () => {
    for (const c of [ctx("lead", { dayIndex: 0, phase: "dusk", rising: false }), ctx("lead", { dayIndex: 1 })]) {
      const q = plan({ ...c, family: "storm", condition: "lightning-rainy", band: "freezing" });
      assert.deepEqual([q.indoor, q.wrap, q.umbrella, q.adultLook, q.wait], [true, "none", false, 0, false]);
    }
  });
});

describe("Pinksterbruidjes: sprites", () => {
  const all = (f) => f.join("");
  test("each ring joins its girls hand to hand in one piece, in white with flowers in their hair", () => {
    for (const kind of ["small", "great", "joined"]) {
      const frames = ART[`ring-${kind}-none`].frames, { w, h } = ringSize(kind);
      assert.equal(frames.length, RINGS[kind].period * RING_STEPS, kind);
      for (const f of frames) {
        assert.deepEqual([f[0].length, f.length], [w, h], kind);
        // one connected picture: every girl holds on to her neighbours
        const seen = new Set(), at = (x, y) => f[y] && f[y][x] && f[y][x] !== ".";
        let parts = 0;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          if (!at(x, y) || seen.has(y * w + x)) continue;
          parts++;
          const q = [[x, y]]; seen.add(y * w + x);
          let n = 0;
          while (q.length) {
            const [a, b] = q.pop(); n++;
            for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++)
              if (at(a + dx, b + dy) && !seen.has((b + dy) * w + a + dx)) { seen.add((b + dy) * w + a + dx); q.push([a + dx, b + dy]); }
          }
          if (n < 40) parts--; // a loose bloom at the top of a head
        }
        assert.equal(parts, 1, `${kind}: one ring`);
        assert.ok(all(f).split("n").length > 60, `${kind}: white dresses`);
      }
      assert.notDeepEqual(frames[0], frames[1], `${kind}: it turns`);
    }
  });
  test("ponchos and capes change the dresses; the arch group and the row have walk, jump and slip frames", () => {
    for (const k of ["ring-small", "group", "trio"]) {
      assert.notDeepEqual(ART[`${k}-poncho`].frames[0], ART[`${k}-none`].frames[0], k);
      assert.notDeepEqual(ART[`${k}-cape`].frames[0], ART[`${k}-none`].frames[0], k);
    }
    for (const w of WRAPS) for (const k of ["group", "grip", "trio"]) assert.equal(ART[`${k}-${w}`].frames.length, 6, `${k}-${w}`);
    assert.notDeepEqual(ART["grip-none"].frames[0], ART["group-none"].frames[0], "both hands on the arch in wind");
  });
  test("the crown: a hoop of green with flowers and blown eggs, the eggs swinging", () => {
    const green = crownRows(2), dressed = crownRows(3);
    for (const ch of ["r", "y", "m", "n"]) assert.ok(all(dressed).includes(ch), ch);
    assert.ok(!all(green).includes("n"), "no eggs before Sunday's dawn");
    assert.ok(all(dressed).split("n").length > 25, "eggs");
    assert.notDeepEqual(crownRows(3, -1), crownRows(3, 1));
  });
});
