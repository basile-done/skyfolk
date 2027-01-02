// Año Nuevo: 31 December and 1 January; which scene plays when, the clock's
// hands, the suitcase, the weather's choices, the cast and its sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ano-nuevo-mx";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 12, phase: "night", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));

describe("Año Nuevo on the calendar", () => {
  test("2027 to 2031: the last day of the year and the first of the next, and no day more", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 30), null);
      assert.deepEqual(beat(y, 12, 31), [ID, "day", 0]);
      assert.deepEqual(beat(y + 1, 1, 1), [ID, "day", 1]);
      assert.equal(beat(y + 1, 1, 2), null);
    }
  });
  test("nationwide, Mexico, no lead and no afterglow, the other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([S.region, S.cultures, S.since, S.aka, S.name], [["nationwide"], ["mexico"], "0.3.7", ["Nochevieja", "Fin de año"], "Año Nuevo"]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(scenes(0), [["room-before"], ["room-before"], ["sweep"], ["sweep-out", "grapes-count"], ["set-table"], ["bowls", "waiting"]]);
    assert.deepEqual(scenes(1), [["twelve", "embrace", "suitcase"], ["room-after"], ["slow-day"], ["slow-day"], ["slow-day"], ["slow-day"]]);
    for (const list of [...scenes(0), ...scenes(1)]) for (const s of list) assert.equal(typeof I.SCENES[s], "function", s);
  });
  test("sweep-out once, then the grapes; the chimes open the small hours, then the two in turn", () => {
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(ctx({ phase: "afternoon" }), k)), ["sweep-out", "grapes-count", "grapes-count"]);
    assert.deepEqual([0, 1, 2, 3, 4].map((k) => I.pickScene(ctx({ dayIndex: 1, rising: true }), k)), ["twelve", "embrace", "suitcase", "embrace", "suitcase"]);
    assert.deepEqual([0, 1, 2].map((k) => I.pickScene(ctx(), k)), ["bowls", "waiting", "bowls"]);
  });
  test("where the 31st ends without a night, the bowls play in the last light; the 1st has nothing for it", () => {
    assert.deepEqual(I.sceneOf(ctx({ phase: "dusk", lastPhase: "dusk" })), ["bowls"]);
    assert.deepEqual(I.sceneOf(ctx({ dayIndex: 1, phase: "dusk", lastPhase: "dusk" })), ["slow-day"]);
  });
  test("the clock never tells the real hour: short of upright, upright at the chimes, past it", () => {
    assert.deepEqual([I.handsOf("sweep", 0), I.handsOf("bowls", 0), I.handsOf("twelve", 1), I.handsOf("embrace", 1), I.handsOf("slow-day", 1)], ["short", "short", "up", "past", "past"]);
    assert.ok(I.HANDS.short[1] < 0 && I.HANDS.past[1] > 0);
    assert.deepEqual(I.HANDS.up, [0, 0]);
  });
  test("the suitcase stands by the door from dusk on the 31st through the 1st", () => {
    assert.deepEqual(["sweep", "grapes-count", "set-table", "waiting", "bowls"].map((s) => I.caseAt(s, 0)), [false, false, true, true, true]);
    assert.equal(I.caseAt("slow-day", 1), true);
  });
  test("weather: shawls in the cold, short sleeves in the heat", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).wear, p({ temperature: 3 }).wear, p({ temperature: 4 }).wear, p({ temperature: 26 }).wear], ["plain", "cold", "plain", "hot"]);
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "storm" }).rain], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ family: "snow" }).snow, true);
  });
  test("the stage by its width: seven, six with the empty chair, four, the two children", () => {
    const who = (W) => I.castOf(W).map(([n]) => n);
    assert.deepEqual(who(460), ["father", "mother", "girl", "brother", "uncle", "grandma", "aunt"]);
    assert.deepEqual(who(374), ["father", "mother", "girl", "brother", "uncle", "grandma"]);
    assert.deepEqual(who(230), ["grandma", "girl", "brother", "uncle"]);
    assert.deepEqual(who(180), ["girl", "brother"]);
    assert.ok(I.placesOf(374).spare != null && I.placesOf(460).spare == null);
    for (const W of [130, 146, 162, 180, 215, 230, 340, 374, 460, 560]) {
      const xs = I.castOf(W).map(([, x]) => x);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 22, `${W}: ${xs}`);
      assert.ok(xs.every((x) => x <= W - 20), `${W}: ${xs}`);
    }
  });
  test("a door in every room; the suitcase beside it clear of the table, left out only under 160 px", () => {
    for (let W = 130; W <= 600; W++) {
      const Q = I.placesOf(W);
      assert.ok(Q.door - 16 > 0 && Q.door + 24 <= W, `${W}: the door and its step lie inside the card`);
      assert.equal(Q.caseX == null, W < 160, `${W}`);
      assert.ok(Q.table[0] >= 2 && Q.table[1] <= (Q.caseX == null ? Q.door - 16 : Q.caseX - 9), `${W}: ${Q.table}`);
    }
  });
  test("no bowl over anybody's face, full cheeks too, at any width, in the room or in the row", () => {
    // pixel by pixel: the head down to the chin of everybody (two px a cell), and the bowl (one px), full or not, level or tilted
    const heads = {}, head = (who, pose) => (heads[who + pose] ||= (() => {
      const f = I.ART[`${who}-plain`].frames[I.NAMES.indexOf(pose)], dx = I.POSES[pose].head || 0, cells = [];
      for (let y = 0; y <= I.PTOP + 7; y++) for (let x = I.HX - 1 + dx; x <= I.HX + 7 + dx; x++) if (f[y][x] !== ".") for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) cells.push([x * 2 + i - I.PW, (f.length - y) * 2 - 1 - j]);
      return cells;
    })());
    const bowlPx = (f) => I.ART.bowl.frames[f].flatMap((r, y, all) => [...r].flatMap((c, x) => (c === "." ? [] : [[x - 8, all.length - 1 - y]])));
    const held = bowlPx(I.BOWL_HOW.held + 12), tilt = { 1: bowlPx(I.BOWL_HOW.tiltL + 11), "-1": bowlPx(I.BOWL_HOW.tiltR + 11) };
    for (const low of [false, true]) for (let W = low ? 300 : 130; W <= 600; W++) {
      const all = I.castOf(W, low).map(([who, x]) => ({ who, x, d: I.facing(who, W, low), up: I.upOf(who, low), kind: I.PEOPLE[who].kind }));
      for (const a of all) {
        // (round the table everybody but the small one holds it before the chest; in the row, and the two children alone, all at the side)
        const front = !low && W >= 216 && a.who !== "brother", [dx, up] = I.bowlAt(a.kind, front);
        // (and the two bowls in the middle of the row do not meet)
        if (low) for (const b of all) if (b.x > a.x && b.d < a.d) assert.ok(b.x - a.x >= 56, `${W}: ${a.who} and ${b.who}`);
        for (const px of [held, tilt[a.d]]) {
          const at = new Set(px.map(([x, y]) => (a.x + a.d * dx + x) * 1000 + a.up + up + y));
          for (const b of all) for (const pose of b === a ? ["hold0", "take0", "bite2", "chew2"] : ["hold0", "chew2"])
            assert.ok(!head(b.who, pose).some(([x, y]) => at.has((b.x + b.d * x) * 1000 + b.up + y)), `${W}${low ? " low" : ""}: the bowl of ${a.who} over the face of ${b.who} (${pose})`);
        }
      }
    }
  });
  test("the slow day: the pot has a gap of its own, no two plates touch, the father where there is a place", () => {
    for (const W of [216, 230, 300, 340, 353, 354, 358, 360, 374, 440, 508, 600]) {
      const xs = I.slowCast(W), plates = xs.map(([, x, d]) => x + d), i = xs.findIndex(([, , d]) => d < 0), pot = (xs[i - 1][1] + xs[i][1]) / 2;
      for (let k = 1; k < plates.length; k++) assert.ok(plates[k] - plates[k - 1] >= 18, `${W}: ${plates}`);
      assert.ok(plates[i] - plates[i - 1] >= 18 + 20 && Math.abs(pot - (plates[i] + plates[i - 1]) / 2) < 1, `${W}`);
      assert.equal(xs.some(([n]) => n === "father"), W >= 340);
    }
  });
  test("the open door shows a strip of street with its cobbles, the shut one does not; in the fog a pale one", () => {
    const html = (o) => I.doorHtml(100, { phase: "afternoon", ...o });
    assert.match(html({ open: true }), /data-an="street"/);
    assert.match(html({ open: true }), /data-an="step"/);
    assert.doesNotMatch(html({ open: false }), /data-an="street"/);
    assert.match(html({ open: true, fog: true }), /#cdd2d6/);
  });
  test("every stroke goes towards the door: the straw on the floor only moves on, and goes back lifted", () => {
    const floor = I.STROKE.slice(0, 3);
    assert.ok(floor.every((s, i) => !s.up && (!i || s.hx > floor[i - 1].hx)));
    assert.ok(I.STROKE[3].up > 0);
  });
});

describe("the sprites", () => {
  test("every sheet's frames are one size and of known colours", () => {
    for (const [name, d] of Object.entries(I.ART)) for (const f of d.frames) {
      assert.equal(f.length, d.frames[0].length, name);
      for (const r of f) { assert.equal(r.length, d.frames[0][0].length, name); for (const c of r) assert.ok(c === "." || d.pal[c] || T.TOOLKIT.PAL[c], `${name}: ${c}`); }
    }
  });
  test("a bowl holds each count from none to twelve: round green grapes, fewer to be seen at every chime, never a heap", () => {
    assert.equal(I.ART.bowl.frames.length, 52);
    for (const [how, at] of Object.entries(I.BOWL_HOW)) {
      const green = (n) => I.ART.bowl.frames[at + n].join("").split("").filter((c) => c === "O" || c === "p").length;
      assert.equal(green(0), 0, how);
      for (let n = 1; n <= 12; n++) assert.ok(green(n) > green(n - 1), `${how} ${n}`);
      // (whole round grapes: two more of the count, one more to be seen, each with its own shine)
      for (let n = 0; n <= 12; n += 2) assert.equal((I.bowlArt(n, 0).join("").match(/pnO/g) || []).length, n / 2, `${n}`);
    }
    // a hand is seen under the bowl that is held, and none at the one that stands
    for (const n of [0, 12]) { assert.ok(I.bowlArt(n, 1).slice(16).join("").includes("ssss")); assert.ok(!I.bowlArt(n, 0).join("").includes("s")); }
  });
  test("one broom for everybody, and its head is of straw", () => {
    const rows = (who) => I.ART[`${who}-plain`].frames[I.NAMES.indexOf("upright")], count = (f, c) => f.join("").split(c).length;
    const bare = (who) => I.ART[`${who}-plain`].frames[I.NAMES.indexOf("stand")];
    const len = (who) => { const f = rows(who), b = bare(who); let top = f.length, x = 0; f.forEach((r, y) => [...r].forEach((c, i) => { if (c === "b" && i > I.HX + 9 && y < top) { top = y; x = i; } })); return [f.length - top, count(f, "b") > count(b, "b"), x > 0]; };
    assert.deepEqual(len("girl"), len("mother"));
  });
  test("the long hand steps towards twelve and never gets there", () => {
    assert.ok(I.MARKS.length >= 3 && I.MARKS.every((m, i) => m < 0 && (!i || m > I.MARKS[i - 1])));
  });
  test("one table and seven places for the bowls on every card with a room", () => {
    for (let W = 216; W <= 600; W++) {
      const Q = I.placesOf(W);
      assert.equal(Q.spots.length, 7, `${W}`);
      for (const x of Q.spots) assert.ok(x - 8 >= Q.table[0] && x + 8 <= Q.table[1], `${W}: ${x} on ${Q.table}`);
      for (let i = 1; i < 7; i++) assert.ok(Q.spots[i] - Q.spots[i - 1] >= 14, `${W}: ${Q.spots}`);
      if (W >= 340) assert.ok(Q.cast[0][1] - 10 >= Q.tree + 14, `${W}: clear of the tree`);
    }
  });
  test("the cast: the family and an aunt; no bottle, no stemmed glass, no fireworks", () => {
    assert.deepEqual(Object.keys(I.PEOPLE), ["girl", "brother", "mother", "grandma", "father", "uncle", "aunt"]);
    assert.ok(Object.keys(I.ART).every((k) => !/bottle|glass|wine|firework|rocket|effigy|coin|lentil/i.test(k)));
  });
  test("every face keeps two eyes and a mouth, cheeks full or not", () => {
    const row = (name, who = "mother-plain") => I.ART[who].frames[I.NAMES.indexOf(name)];
    for (const c of [0, 1, 2]) {
      const f = row(`hold${c}`), eye = I.PTOP + 4;
      assert.equal(f[eye][I.HX + 3], "k");
      assert.equal(f[eye][I.HX + 6], "k");
      assert.ok(f[eye + 2].includes("m"));
    }
    // the uncle: a row of skin between the eyes and the moustache, in every view
    for (const name of ["stand", "smile", "hold0", "hold1", "chew2", "bite2", "holdUp", "sit", "sitUp", "caseLook", "laugh", "hug"]) {
      const o = I.POSES[name], f = row(name, "uncle-plain"), x = I.HX + (o.lean || 0) + (o.head || 0), y = I.PTOP + (o.nodHead || 0) + (o.sit ? 5 : 0);
      for (const k of [3, 4, 5]) assert.ok("sm".includes(f[y + 5][x + k]), `${name}: ${f[y + 5]}`);
      for (const k of [3, 4, 5, 6]) assert.equal(f[y + 6][x + k], "H", name);
    }
    // a smile keeps a row of skin under the eye
    for (const who of ["mother", "brother", "aunt", "girl"]) { const f = row("smile", `${who}-plain`); assert.equal(f[I.PTOP + 5][I.HX + 3], "s"); assert.equal(f[I.PTOP + 6][I.HX + 3], "m"); }
    assert.ok(row("hold2").join("").split("Y").length > row("hold0").join("").split("Y").length, "cheeks fill");
  });
});
