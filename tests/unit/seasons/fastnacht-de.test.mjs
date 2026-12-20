// Fasnet (the Swabian-Alemannic carnival): the window on the calendar
// (Western Easter −52 to −47, Thursday to Shrove Tuesday, Ash Wednesday
// after, Wednesday eve lead), the scene of every day and cell, the
// approved hours (no children in the small hours or the evenings they
// are absent), the tree's standing days, the witch inside the line,
// and the sprite rules (a carved wooden mask, one body tinted per
// figure where only the colour differs).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "fastnacht-de";
const S = T.season(ID);
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
// The six cells: [phase, rising] for small, dawn, morning, afternoon, dusk, evening.
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctxOf = (part, dayIndex, c, extra = {}) => ({ part, dayIndex, family: "clear", condition: "sunny", band: "mild", phase: CELLS[c][0], rising: CELLS[c][1], ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];

describe("Fasnet on the calendar: lead Wednesday, six main days, Ash Wednesday after", () => {
  test("the sample Thursdays: 2027-02-04, 2028-02-24, 2029-02-08, 2030-02-28, 2031-02-20", () => {
    for (const [y, m, d] of [[2027, 2, 4], [2028, 2, 24], [2029, 2, 8], [2030, 2, 28], [2031, 2, 20]]) assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}-${m}-${d}`);
  });
  test("the whole window in 2027 and 2028 (leap year): nothing either side", () => {
    const seq27 = [[2027, 2, 3, "lead", 0], [2027, 2, 4, "day", 0], [2027, 2, 5, "day", 1], [2027, 2, 6, "day", 2], [2027, 2, 7, "day", 3], [2027, 2, 8, "day", 4], [2027, 2, 9, "day", 5], [2027, 2, 10, "after", 0]];
    for (const [y, m, d, p, i] of seq27) assert.deepEqual(beat(y, m, d), [ID, p, i], `${y}-${m}-${d}`);
    assert.equal(beat(2027, 2, 2), null, "the Tuesday before the lead Wednesday");
    assert.equal(beat(2027, 2, 11), null, "the Thursday after Ash Wednesday");
    assert.deepEqual(beat(2028, 2, 23), [ID, "lead", 0]);
    assert.deepEqual(beat(2028, 2, 29), [ID, "day", 5], "Shrove Tuesday 2028");
    assert.deepEqual(beat(2028, 3, 1), [ID, "after", 0], "Ash Wednesday 2028");
    assert.deepEqual(beat(2030, 3, 6), [ID, "after", 0], "Ash Wednesday 2030");
    assert.deepEqual(beat(2031, 2, 26), [ID, "after", 0], "Ash Wednesday 2031");
  });
  test("every year 2000-2100: six main days from a Thursday, Western Easter -52, between 29 Jan and 4 Mar", () => {
    for (let y = 2000; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.end - o.start, 5, `${y}: six days`);
      assert.equal(T.DAY.weekday(o.start), 4, `${y}: ${T.DAY.iso(o.start)} is a Thursday`);
      const [, m, d] = T.DAY.ymd(o.start), md = m * 100 + d;
      assert.ok(md >= 129 && md <= 304, `${y}: ${T.DAY.iso(o.start)}`);
      assert.equal(T.resolveDate(o.start - 1, [S]).part, "lead", `${y}: lead Wednesday`);
      assert.equal(T.resolveDate(o.start - 1, [S]).dayIndex, 0);
      assert.equal(T.resolveDate(o.end + 1, [S]).part, "after", `${y}: Ash Wednesday`);
      assert.equal(T.resolveDate(o.start - 2, [S]), null, `${y}: nothing before the lead`);
      assert.equal(T.resolveDate(o.end + 2, [S]), null, `${y}: nothing after the afterglow`);
    }
  });
  test("the facts: the German calendar, regional, since 0.3.3, snow caps", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Baden-Württemberg", "Bavaria"]);
    assert.equal(S.since, "0.3.3");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 1]);
    for (const p of ["lead", "day", "after"]) assert.equal(S.parts[p].phases, undefined, p);
    assert.equal(S.snowCaps, true);
  });
});

describe("the scene of every day and cell (the approved hours)", () => {
  const want = {
    "lead 0": ["quiet", "dusting", "dusting", "dusting", "announcing", "announcing"],
    "day 0": ["nightParade", "nightParade", "quietSquare", "treeRaising", "treeRaising", "treeRaising"],
    "day 1": ["quiet", "foolStroll", "foolStroll", "foolStroll", "lanternFools", "lanternFools"],
    "day 2": ["quiet", "children", "children", "children", "walkHome", "walkHome"],
    "day 3": ["quiet", "children", "children", "children", "walkHome", "walkHome"],
    "day 4": ["gather", "gather", "leap", "leap", "homeward", "homeward"],
    "day 5": ["quiet", "lastRound", "lastRound", "lastRound", "burial", "burial"],
    "after 0": ["quiet", "washing", "washing", "washing", "leaveWell", "leaveWell"],
  };
  test("sceneOf and plan agree, cell by cell", () => {
    for (const [key, scenes] of Object.entries(want)) {
      const [part, day] = key.split(" ");
      scenes.forEach((scene, c) => {
        const ctx = ctxOf(part, +day, c);
        assert.equal(I.sceneOf(ctx), scene, `${key} cell ${c}`);
        assert.equal(I.plan(ctx).scene, scene, `${key} cell ${c} (plan)`);
      });
    }
  });
  test("never children in the small hours, on any day; Thursday and Monday keep their own small scene", () => {
    for (const [key] of Object.entries(want)) {
      const [part, day] = key.split(" ");
      const p = I.plan(ctxOf(part, +day, 0));
      assert.ok(!p.members.includes("child"), `${key} small hours: ${p.scene}`);
      assert.notEqual(p.scene, "children", `${key} small hours`);
    }
    assert.equal(I.plan(ctxOf("day", 0, 0)).scene, "nightParade");
    assert.equal(I.plan(ctxOf("day", 4, 0)).scene, "gather");
  });
  test("the evenings: no child by the tree on Friday, none at the weekend evenings, none on Tuesday", () => {
    assert.deepEqual(I.plan(ctxOf("day", 1, 5)).members, ["fool", "white"]);
    assert.deepEqual(I.plan(ctxOf("day", 2, 4)).members, ["fool"]);
    assert.deepEqual(I.plan(ctxOf("day", 3, 5)).members, ["fool"]);
    assert.ok(!I.plan(ctxOf("day", 5, 5)).members.includes("child"), "the burial is grown fools");
    assert.ok(I.plan(ctxOf("day", 2, 2)).members.includes("child"), "children by day at the weekend");
  });
  test("the scene never depends on the weather (only on part, day and cell)", () => {
    for (const [key] of Object.entries(want)) {
      const [part, day] = key.split(" ");
      for (let c = 0; c < 6; c++) {
        const base = I.sceneOf(ctxOf(part, +day, c));
        for (const [family, condition] of Object.entries(FAMILIES)) {
          for (const band of BANDS) {
            const p = I.plan(ctxOf(part, +day, c, { family, condition, band }));
            assert.equal(p.scene, base, `${key} cell ${c} ${family}/${band}`);
          }
        }
      }
    }
  });
  test("plan does not throw on a bare context", () => {
    for (const part of ["lead", "day", "after"]) assert.doesNotThrow(() => I.plan({ part, dayIndex: 0, phase: "morning", rising: true }));
  });
});

describe("the tree, the line and the weather flags", () => {
  test("the tree: raised Thursday afternoon (held in a storm), standing Thursday dusk to Monday, gone Tuesday", () => {
    assert.equal(I.plan(ctxOf("day", 0, 3)).tree, "raise");
    assert.equal(I.plan(ctxOf("day", 0, 3, { family: "storm", condition: "lightning-rainy" })).tree, "held");
    assert.equal(I.plan(ctxOf("day", 0, 3, { family: "exceptional", condition: "exceptional" })).tree, "held");
    assert.equal(I.plan(ctxOf("day", 0, 4, { family: "storm", condition: "lightning-rainy" })).tree, "standing", "a storm tree stands from dusk");
    for (const day of [1, 2, 3, 4]) for (let c = 0; c < 6; c++) assert.equal(I.plan(ctxOf("day", day, c)).tree, "standing", `day ${day} cell ${c}`);
    for (let c = 0; c < 6; c++) assert.equal(I.plan(ctxOf("day", 5, c)).tree, "none", `Tuesday cell ${c}`);
    assert.equal(I.plan(ctxOf("lead", 0, 5)).tree, "none");
    assert.equal(I.plan(ctxOf("after", 0, 2)).tree, "none");
  });
  test("the witch stays inside the Monday line in every weather, and the line never shrinks below three", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) {
      for (const band of BANDS) {
        for (const c of [0, 1, 2, 3]) {
          const p = I.plan(ctxOf("day", 4, c, { family, condition, band }));
          assert.ok(p.members.length >= 3, `${family}/${band} cell ${c}: ${p.members}`);
          assert.ok(p.members.includes("witch"), `${family}/${band} cell ${c}: the witch is in the line`);
          assert.equal(p.members[0], "fool", "the hero leads");
          assert.notEqual(p.members.indexOf("witch"), 0, "the witch is never the leader");
        }
      }
    }
  });
  test("the sweet is a small beat inside the Monday leap only: gone in wild weather and in every other scene", () => {
    assert.equal(I.plan(ctxOf("day", 4, 2)).sweet, true);
    assert.equal(I.plan(ctxOf("day", 4, 3)).sweet, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { family: "storm", condition: "lightning-rainy" })).sweet, false);
    assert.equal(I.plan(ctxOf("day", 4, 2, { family: "exceptional", condition: "exceptional" })).sweet, false);
    for (const [part, days] of [["lead", [0]], ["day", [0, 1, 2, 3, 4, 5]], ["after", [0]]]) for (const day of days) {
      for (let c = 0; c < 6; c++) {
        if (part === "day" && day === 4 && (c === 2 || c === 3)) continue;
        assert.equal(I.plan(ctxOf(part, day, c)).sweet, false, `${part} ${day} cell ${c}: no sweet outside the Monday leap`);
      }
    }
  });
  test("weather flags: covered cakes in rain, storm, snow and heat only; breath in freezing and cold; stamping only in freezing; the slip on dry ice", () => {
    assert.equal(I.plan(ctxOf("day", 0, 2)).covered, false);
    for (const f of ["rain", "storm", "snow"]) assert.equal(I.plan(ctxOf("day", 0, 2, { family: f, condition: FAMILIES[f] })).covered, true, f);
    for (const f of ["clear", "partly", "cloudy", "fog", "exceptional"]) assert.equal(I.plan(ctxOf("day", 0, 2, { family: f, condition: FAMILIES[f] })).covered, false, f);
    assert.equal(I.plan(ctxOf("day", 0, 2, { band: "hot" })).covered, true);
    for (const b of ["cool", "mild", "warm"]) assert.equal(I.plan(ctxOf("day", 0, 2, { band: b })).covered, false, b);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing" })).breath, "all");
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "cold" })).breath, "stops");
    for (const b of ["cool", "mild", "warm", "hot"]) assert.equal(I.plan(ctxOf("day", 4, 2, { band: b })).breath, null, b);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing" })).stamp, true);
    for (const b of ["cold", "cool", "mild", "warm", "hot"]) assert.equal(I.plan(ctxOf("day", 4, 2, { band: b })).stamp, false, b);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing", family: "clear", condition: "sunny" })).slip, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "freezing", family: "snow", condition: "snowy" })).slip, false);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "mild", family: "clear", condition: "sunny" })).slip, false);
    assert.equal(I.plan(ctxOf("day", 4, 2, { band: "cold", family: "clear", condition: "sunny" })).slip, false);
  });
});

describe("the sprites: one body tinted, a mask that is wood", () => {
  test("frame sizes are even within a sprite", () => {
    for (const [name, sp] of Object.entries(I.ART)) {
      const w = sp.frames[0][0].length, h = sp.frames[0].length;
      for (const f of sp.frames) { assert.equal(f.length, h, `${name} height`); for (const r of f) assert.equal(r.length, w, `${name} width`); }
    }
  });
  test("the fool's mask covers the whole face in wood, with painted features and no skin", () => {
    for (const [name, frames] of [["fool", I.FOOL], ["witch", I.WITCH], ["white", I.WHITE]]) {
      for (const f of frames) {
        for (let y = 0; y <= 6; y++) {
          for (let x = 3; x <= 10; x++) assert.ok("MWDPk".includes(f[y][x]), `${name} mask (${x},${y}) = ${f[y][x]}: wood, no skin showing`);
        }
        assert.ok(f[3].includes("k"), `${name}: painted eyes`);
        assert.ok(f[6].includes("k"), `${name}: painted mouth`);
      }
    }
    for (const f of I.CHILD) for (let y = 0; y <= 4; y++) for (let x = 3; x <= 8; x++) assert.ok("MWDPk".includes(f[y][x]), "the child's mask covers the face in wood");
  });
  test("the witch's mask painting and costume colours differ from the fool's; below the mask her body is the fool's; colour-only figures share one body", () => {
    for (let f = 0; f < I.FOOL.length; f++) {
      assert.deepEqual(I.WITCH[f].slice(7), I.FOOL[f].slice(7), `witch frame ${f} below the mask is the fool's`);
      assert.notDeepEqual(I.WITCH[f].slice(0, 7), I.FOOL[f].slice(0, 7), `witch frame ${f} mask differs`);
    }
    for (const k of ["J", "A", "B"]) assert.notEqual(I.ART.witch.pal[k], I.ART.fool.pal[k], `witch costume colour ${k} differs`);
    assert.equal(I.ART.maker.frames, I.ART.neighbour.frames, "maker and neighbour are one body, tinted");
    assert.equal(I.ART.fool.frames, I.FOOL, "the hero fool keeps one sprite (the same costume every time)");
    assert.equal(I.ART.drummer, undefined, "the drummer is the fool with a worn drum, no second body");
  });
  test("the sound marks are three short curved ringing arcs, light strokes with no outline colour", () => {
    assert.equal(I.ART.marks.frames.length, 3);
    assert.equal(I.ART.marks.ring, false, "no outline: the arcs stay light strokes");
    for (const f of I.ART.marks.frames) {
      assert.equal(f.length, 7, "seven rows");
      for (const r of f) {
        assert.ok(/^[.Ovr]+$/.test(r), `marks row is strokes only: ${r}`);
        assert.ok(!/([Ovr])\1/.test(r), `no two stroke pixels touch in a marks row: ${r}`);
      }
      for (let y = 0; y <= 5; y++) assert.equal(f[y].replaceAll(".", "").length, 3, `row ${y} holds the three arcs: ${f[y]}`);
      assert.equal(f[6].replaceAll(".", "").length, 0, "the last row is empty");
    }
    assert.deepEqual(I.ART.marks.frames.map((f) => f[0].replaceAll(".", "")[0]), ["O", "v", "r"], "bells, drum/call and wail marks keep their colours");
  });
  test("every pose and laden cycle a kind uses stays inside its sprite's frames", () => {
    for (const [kind, K] of Object.entries(I.KINDS)) {
      const n = I.ART[K.sp].frames.length;
      assert.ok(K.stand < n, `${kind}: stand ${K.stand} of ${n}`);
      assert.ok(K.jump < n, `${kind}: jump ${K.jump} of ${n}`);
      assert.ok(5 < n, `${kind}: the slip frame 5 of ${n}`);
      assert.ok(n >= 7, `${kind}: the walk and stand frames exist`);
    }
    // the laden walk: groupWalk sets a.carry to the CARRY frame the code
    // exports, and the cast steps the two frames from there while laden
    const carriers = [...new Set(I.plan(ctxOf("day", 5, 4)).members)];
    assert.deepEqual(carriers.sort(), ["fool", "white"], "the burial carriers are the kinds read from the plan");
    for (const kind of carriers) assert.ok(I.ART[I.KINDS[kind].sp].frames.length > I.CARRY + 1, `${kind}: the carry cycle from CARRY ${I.CARRY} (two frames) inside its frames`);
  });
  test("the nightshirt figure wears a long nightcap hanging to a tassel, not a flat band", () => {
    for (const f of I.NIGHTY) {
      assert.equal(f[2].slice(4, 10), "CCCCCC", "the cap covers the crown");
      assert.equal(f[4][2], "C", "the tail hangs down the back beside the head");
      assert.equal(f[6][3], "C", "the tail reaches the shoulder");
      assert.ok(f[8].includes("Y") && f[9].includes("Y"), "a tassel ends the tail at the shoulder");
    }
  });
  test("the washer kneels in frames 6-7: one knee down, the front foot planted, leaning to the work", () => {
    for (const f of [I.WASHER[6], I.WASHER[7]]) {
      assert.equal(f[16].slice(2, 7), "LLLLL", "the back shin lies along the ground");
      assert.equal(f[17].slice(8, 11), "kkk", "the front foot is planted");
      assert.equal(f[13].slice(8, 11), "LLL", "the front shin stands");
      assert.equal(f[7][5], "J", "the torso leans a pixel towards the work");
    }
    assert.notEqual(I.WASHER[0][17].slice(8, 11), "kkk", "walking, the front foot is not planted kneeling");
  });
  test("the bundle is plain grey cloth with twine and no marks that could be eyes", () => {
    const rows = I.BUNDLE;
    assert.ok(rows.every((r) => r.length === 16), "bundle rows are 16 wide");
    for (const r of rows) {
      assert.ok(!r.includes("k"), `no dark mark in the bundle: ${r}`);
      assert.ok(!r.includes("P"), `no pink in the bundle: ${r}`);
      assert.ok(/^[.ltqQ]+$/.test(r), `bundle is cloth and twine only: ${r}`);
    }
    assert.ok(rows[1].includes("l") && rows[9].includes("l"), "twine at the cinch and foot");
  });
  test("spots on a leg stay on the leg and apart, on a narrow card entered from the right", () => {
    // a wide leg keeps the targets themselves
    assert.deepEqual(I.legSpots({ x0: 0, x1: 600, y: 0 }, [100, 200, 300]), [100, 200, 300]);
    // a leg too narrow to hold the spread: the squeeze branch compresses
    // the chain below the 30 px gap but keeps every spot apart, on the leg
    const leg = { x0: 120, x1: 40, y: 200 };
    const xs = I.legSpots(leg, [110, 120, 30, -20]);
    for (const x of xs) assert.ok(x >= 49 && x <= 111, `spot ${x} kept on the leg`);
    const sorted = [...xs].sort((a, b) => a - b);
    for (let i = 1; i < sorted.length; i++) {
      const g = sorted[i] - sorted[i - 1];
      assert.ok(g >= 15 && g < 30, `squeezed gap ${g} is below the spread gap but apart: ${sorted}`);
    }
    assert.ok(sorted.at(-1) - sorted[0] <= 62, `the squeezed chain fits the usable leg: ${sorted}`);
  });
  test("decorSpots: clear of the box at the left end, middle and right end, in both leg directions", () => {
    const fwd = { x0: 40, x1: 360, y: 0 }, rev = { x0: 360, x1: 40, y: 0 };
    const clearOf = (xs, box) => xs.forEach((x) => assert.ok(x <= box.x - 20 || x >= box.x + box.w + 20, `spot ${x} clear of the box`));
    const apart = (xs, gap) => { const s = [...xs].sort((a, b) => a - b); for (let i = 1; i < s.length; i++) assert.ok(s[i] - s[i - 1] >= gap, `spots apart: ${s}`); };
    // decoration at the left end: the left has no room, so the figures
    // that wanted the left stand to its right, apart and clear
    const leftBox = { x: 46, w: 56 };
    for (const leg of [fwd, rev]) {
      const xs = I.decorSpots(leg, leftBox, [-1, -1, 1], 30);
      clearOf(xs, leftBox); apart(xs, 30);
      assert.ok(Math.min(...xs) >= leftBox.x + leftBox.w + 20, `all to the right of the left-end box: ${xs}`);
    }
    // decoration in the middle: each side keeps its figures
    const midBox = { x: 172, w: 56 };
    for (const leg of [fwd, rev]) {
      const xs = I.decorSpots(leg, midBox, [-1, -1, 1], 30);
      assert.deepEqual(xs, [152, 122, 248], `middle box, leg ${leg.x0}->${leg.x1}: ${xs}`);
      clearOf(xs, midBox); apart(xs, 30);
    }
    // decoration at the right end: the right has no room, so its figure
    // stands to the left of it
    const rightBox = { x: 298, w: 56 };
    for (const leg of [fwd, rev]) {
      const xs = I.decorSpots(leg, rightBox, [-1, 1, 1], 30);
      clearOf(xs, rightBox); apart(xs, 30);
      assert.ok(Math.max(...xs) <= rightBox.x - 20, `all to the left of the right-end box: ${xs}`);
    }
  });
  test("stopSpot: a walking group stops clear of the box with its followers apart, both directions", () => {
    const fwd = { x0: 40, x1: 360, y: 0 }, rev = { x0: 360, x1: 40, y: 0 };
    // box at the left end, walking right: the left stop has no room for
    // leader + two followers, so the leader stops right of the box and
    // the followers trail clear of it, a gap apart
    const leftBox = { x: 46, w: 56 };
    for (const leg of [fwd, rev]) {
      const dir = leg.x1 > leg.x0 ? 1 : -1;
      const lead = I.stopSpot(leg, leftBox, leftBox.x - 20, 3, dir, 26);
      const spots = [0, 1, 2].map((i) => lead - dir * i * 26);
      for (const x of spots) assert.ok(x <= leftBox.x - 20 || x >= leftBox.x + leftBox.w + 20, `group spot ${x} clear of the left-end box (dir ${dir})`);
      assert.ok(spots.every((x) => x >= 40 && x <= 360), `group on the leg: ${spots}`);
    }
    // box in the middle, walking right: the wanted left stop stands
    const midBox = { x: 172, w: 56 };
    assert.equal(I.stopSpot(fwd, midBox, midBox.x - 20, 3, 1, 26), midBox.x - 20);
    // box in the middle, walking left towards a wanted right stop
    assert.equal(I.stopSpot(rev, midBox, midBox.x + midBox.w + 20, 3, -1, 26), midBox.x + midBox.w + 20);
    // box at the right end, walking left: the right stop has no room, so
    // the leader stops left of the box with the group trailing clear
    const rightBox = { x: 298, w: 56 };
    const lead = I.stopSpot(rev, rightBox, rightBox.x + rightBox.w + 20, 3, -1, 26);
    const spots = [0, 1, 2].map((i) => lead + i * 26);
    for (const x of spots) assert.ok(x <= rightBox.x - 20 || x >= rightBox.x + rightBox.w + 20, `group spot ${x} clear of the right-end box`);
    // no box: the wanted stop moves only so the tail stays on the leg
    assert.equal(I.stopSpot({ x0: 40, x1: 200, y: 0 }, null, 60, 3, 1, 26), 92);
    assert.equal(I.stopSpot({ x0: 200, x1: 40, y: 0 }, null, 190, 3, -1, 26), 148);
  });
  test("the no-cards fallback spots walk along the bottom edge, apart and at one height", () => {
    const right = I.bottomSpots(1, 3, 800), left = I.bottomSpots(-1, 3, 800);
    assert.deepEqual(right, [36, 84, 132]);
    assert.deepEqual(left, [764, 716, 668]);
    for (const xs of [right, left]) {
      const sorted = [...xs].sort((a, b) => a - b);
      for (let i = 1; i < sorted.length; i++) assert.ok(sorted[i] - sorted[i - 1] >= 40, `bottom spots apart: ${xs}`);
      for (const x of xs) assert.ok(x >= 20 && x <= 780, `bottom spot ${x} on screen`);
    }
  });
  test("in wild weather the leap gives up its hops (hop false); in calm it hops", () => {
    assert.equal(I.plan(ctxOf("day", 4, 2)).hop, true);
    assert.equal(I.plan(ctxOf("day", 4, 2, { family: "storm", condition: "lightning-rainy" })).hop, false);
    assert.equal(I.plan(ctxOf("day", 4, 2, { family: "exceptional", condition: "exceptional" })).hop, false);
    assert.equal(I.plan(ctxOf("day", 1, 2, { family: "storm", condition: "lightning-rainy" })).wild, true);
    assert.equal(I.plan(ctxOf("day", 2, 2, { family: "exceptional", condition: "exceptional" })).wild, true);
  });
});
