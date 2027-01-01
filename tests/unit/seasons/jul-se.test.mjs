// Jul in Sweden: 23–26 Dec (a lead day, three main days), which scene each
// part and time of day plays, what the date remembers, and the sprites' rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "jul-se";
const S = T.season(ID);
const I = S.internals;
const { sceneOf, planOf, JS_WHO, JS_POSES, JS_SHEETS, jsFigure, JS_BOWL, JS_DOOR, JS_GOAT, F, ART } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (part, day, phase, o = {}) => ({ part, dayIndex: day, phase, rising: phase === "night" ? false : null, family: "clear", band: "cool", ...o });
const small = { rising: true };
const rows = (part, day) => [ctx(part, day, "night", small), ...["dawn", "morning", "afternoon", "dusk", "night"].map((p) => ctx(part, day, p))].map(sceneOf);

describe("jul-se on the calendar", () => {
  test("23 Dec leads, 24–26 are the days, nothing before or after (2027–2036)", () => {
    for (let y = 2027; y <= 2036; y++) {
      assert.equal(beat(y, 12, 22), null);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 0]);
      for (const d of [24, 25, 26]) assert.deepEqual(beat(y, 12, d), [ID, "day", d - 24]);
      assert.equal(beat(y, 12, 27), null);
    }
  });
  test("a Swedish show, nationwide, named Jul, since 0.3.7", () => {
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Jul");
    assert.equal(S.since, "0.3.7");
    assert.deepEqual([...S.aka], ["Julafton", "Dopparedagen", "Juldagen", "Annandag jul"]);
  });
});

describe("jul-se's scenes", () => {
  test("the scenario's table, the opening scene first", () => {
    const got = (part, day) => rows(part, day).map((x) => x.join("+"));
    assert.deepEqual(got("lead", 0), ["quiet", "quiet", "fetch+quiet", "dress", "dress", "goat+quiet"]);
    assert.deepEqual(got("day", 0), ["quiet", "quiet", "dip+julbord", "tomte", "tomte+gifts", "porridge+gifts"]);
    assert.deepEqual(got("day", 1), ["bowl", "julotta", "visit", "gifts+visit", "gifts", "quiet"]);
    assert.deepEqual(got("day", 2), ["quiet", "quiet", "visit", "gifts+visit", "gifts", "quiet"]);
  });
  test("A then B, and in turn", () => {
    const seq = (c, st) => [0, 1, 2, 3].map((n) => planOf(c, n, st).scene);
    assert.deepEqual(seq(ctx("lead", 0, "morning")), ["fetch", "quiet", "quiet", "quiet"]);
    assert.deepEqual(seq(ctx("day", 0, "morning")), ["dip", "julbord", "dip", "julbord"]);
    assert.deepEqual(seq(ctx("day", 0, "night")), ["porridge", "gifts", "gifts", "gifts"]);
  });
  test("the tree: not before the morning of the 23rd, then as far as the date has got", () => {
    assert.equal(planOf(ctx("lead", 0, "dawn")).tree, null);
    assert.equal(planOf(ctx("lead", 0, "afternoon")).tree, 0);
    assert.equal(planOf(ctx("lead", 0, "dusk")).tree, 2);
    assert.equal(planOf(ctx("lead", 0, "night")).tree, 3);
    assert.equal(planOf(ctx("lead", 0, "afternoon"), 2, { aft: 2 }).scene, "quiet");
    assert.equal(planOf(ctx("lead", 0, "dusk"), 1, { star: true }).scene, "quiet");
    assert.equal(planOf(ctx("day", 1, "dawn")).tree, 3);
  });
  test("the goat stands from the 24th, and on the 23rd once set down; the bowl is empty in the small hours", () => {
    assert.equal(planOf(ctx("lead", 0, "morning")).goat, false);
    assert.equal(planOf(ctx("lead", 0, "morning"), 0, { goat: true }).goat, true);
    assert.equal(planOf(ctx("day", 0, "morning")).goat, true);
    assert.equal(planOf(ctx("day", 1, "night", small)).bowl, "empty");
    assert.equal(planOf(ctx("day", 0, "night")).view, "front");
  });
});

describe("jul-se's sprites", () => {
  test("every sheet has every pose, of one size", () => {
    for (const [who, outfit, item] of JS_SHEETS) {
      const sizes = new Set(JS_POSES.map((p) => { const g = jsFigure(who, p, { outfit, item }); return `${g[0].length}x${g.length}`; }));
      assert.equal(sizes.size, 1, `${who} ${outfit} ${item}`);
    }
  });
  test("eyes and a mouth on every face", () => {
    for (const who of Object.keys(JS_WHO)) for (const p of JS_POSES) {
      const g = jsFigure(who, p).join("");
      assert.ok((g.match(/k/g) || []).length >= 2 && g.includes("m"), `${who} ${p}`);
    }
  });
  test("the jultomte wears the father's jumper, trousers and slippers, a cap and a beard; no red suit", () => {
    const a = jsFigure("father", "stand").join(""), b = jsFigure("tomte", "stand").join("");
    for (const ch of ["M", "G", "c"]) assert.ok(a.includes(ch) && b.includes(ch), ch);
    assert.ok(b.includes("w") && !a.includes("w"), "a white beard");
    assert.ok((b.match(/r/g) || []).length > (a.match(/r/g) || []).length, "a red cap");
    assert.equal(JS_WHO.tomte.body, JS_WHO.father.body);
  });
  test("the bowl has three states and the door five; the goat has red bands", () => {
    assert.equal(JS_BOWL.length, 3);
    assert.equal(JS_DOOR.length, 5);
    assert.ok(JS_GOAT.join("").includes("r"));
    assert.ok(F.cheer > 0);
  });
  test("the spoon across the empty bowl is grey and hardly longer than the rim, the dark inside under it", () => {
    const e = JS_BOWL[2], width = (r) => r.replace(/^\.+|\.+$/g, "").length;
    assert.ok(!e.join("").includes("E"), "no golden bar");
    assert.ok(width(e[2]) <= width(e[3]) + 2 && e[2].includes("G"));
    assert.ok(e[3].includes("kkkk") && e[4].includes("kkkk"));
  });
  test("the girl's two plaits stand clear of her face, each with a tie", () => {
    const rows = jsFigure("girl", "stand"), y = rows.findIndex((r) => (r.match(/y/g) || []).length === 2);
    assert.ok(y > 0, "two ties");
    assert.match(rows[y - 1], /kR+k/, "red jumper between the two strands");
  });
  test("out of doors a child keeps the coat or hood on with a parcel in hand", () => {
    for (const outfit of ["coat", "hood"]) for (const [who, item] of [["girl", "parcelG"], ["boy", "parcelB"]]) {
      assert.ok(JS_SHEETS.some(([w, o, i]) => w === who && o === outfit && i === item), `${who} ${outfit} ${item}`);
    }
  });
  test("the girl rides with the father: the time of her move is taken before his walk", () => {
    const src = String(I.dress), ms = src.indexOf("const ms = (Math.abs(father.x - to + 2)");
    assert.ok(ms > 0 && ms < src.indexOf("jsWalk(C, P, father, to - 2)"));
  });
  test("the boy's parcel lies beside him while he turns the goat", () => {
    const src = String(I.gifts), down = src.indexOf('jsHold(C, boy, "")');
    assert.ok(src.indexOf("run.stage.appendChild(aside)") > 0 && src.indexOf("run.stage.appendChild(aside)") < down);
    assert.ok(src.indexOf('jsHold(C, boy, "parcelB")', down) < src.indexOf("aside.remove()"));
  });
  test("a lantern is clear of the ground", () => {
    const g = jsFigure("grandma", "stand", { item: "lantern" });
    assert.ok(g.some((r) => r.includes("ffff")), "a lit pane");
    assert.ok(!g[g.length - 1].includes("f"));
  });
});
