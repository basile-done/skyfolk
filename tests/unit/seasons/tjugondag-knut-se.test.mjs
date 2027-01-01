// Tjugondag Knut: 13 January only, which scene each time of day plays, what
// the date remembers, and the sprites' rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "tjugondag-knut-se";
const S = T.season(ID);
const I = S.internals;
const { sceneOf, planOf, TK_WHO, TK_POSES, TK_SHEETS, tkFigure, tkHandAt, TK_SWEETS, TK_DOOR, TK_FLAT, F } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (phase, o = {}) => ({ part: "day", dayIndex: 0, phase, rising: phase === "night" ? false : null, family: "clear", band: "cool", ...o });

describe("tjugondag-knut-se on the calendar", () => {
  test("13 January only, no lead-up, no afterglow (2027–2036)", () => {
    for (let y = 2027; y <= 2036; y++) {
      assert.equal(beat(y, 1, 12), null);
      assert.deepEqual(beat(y, 1, 13), [ID, "day", 0]);
      assert.equal(beat(y, 1, 14), null);
    }
  });
  test("a Swedish show, nationwide, since 0.3.7", () => {
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Tjugondag Knut");
    assert.equal(S.since, "0.3.7");
    assert.deepEqual([...S.aka], ["Tjugondedag jul", "Knutdagen"]);
  });
});

describe("tjugondag-knut-se's scenes", () => {
  test("the scenario's table, the opening scene first", () => {
    const got = [ctx("night", { rising: true }), ...["dawn", "morning", "afternoon", "dusk", "night"].map((p) => ctx(p))].map((c) => sceneOf(c).join("+"));
    assert.deepEqual(got, ["last-look", "last-look", "dance", "plunder", "out+swept", "swept"]);
  });
  test("dusk: out first, then swept; once out, swept", () => {
    assert.equal(planOf(ctx("dusk"), 0).scene, "out");
    assert.equal(planOf(ctx("dusk"), 1).scene, "swept");
    assert.equal(planOf(ctx("dusk"), 0, { out: true }).scene, "swept");
  });
  test("the tree: dressed till the end of the afternoon, bare at dusk, gone after out and at night", () => {
    for (const p of ["dawn", "morning", "afternoon"]) assert.equal(planOf(ctx(p)).tree, "full");
    assert.equal(planOf(ctx("dusk")).tree, "bare");
    assert.equal(planOf(ctx("dusk"), 1).tree, null);
    assert.equal(planOf(ctx("night")).tree, null);
    assert.equal(planOf(ctx("night")).needles, true);
  });
});

describe("tjugondag-knut-se's sprites", () => {
  test("every sheet has every pose, of one size", () => {
    for (const [who, outfit, item] of TK_SHEETS) {
      const sizes = new Set(TK_POSES.map((p) => { const g = tkFigure(who, p, { outfit, item }); return `${g[0].length}x${g.length}`; }));
      assert.equal(sizes.size, 1, `${who} ${outfit} ${item}`);
    }
  });
  test("eyes and a mouth on every face", () => {
    for (const who of Object.keys(TK_WHO)) for (const p of TK_POSES) {
      const g = tkFigure(who, p).join("");
      assert.ok((g.match(/k/g) || []).length >= 2 && g.includes("m"), `${who} ${p}`);
    }
  });
  test("eight sweets, two for each child, the boy's high up", () => {
    assert.equal(TK_SWEETS.length, 8);
    for (const who of ["girl", "lad", "lass", "boy"]) assert.equal(TK_SWEETS.filter((s) => s.who === who).length, 2);
    const low = Math.min(...TK_SWEETS.filter((s) => s.who !== "boy").map((s) => s.y));
    assert.ok(TK_SWEETS.filter((s) => s.who === "boy").every((s) => s.y < low));
  });
  test("the hand is where the pose puts it, and reaching up is higher", () => {
    assert.ok(tkHandAt("girl", "reachHi")[1] < tkHandAt("girl", "reach")[1]);
    assert.ok(tkHandAt("boy", "up")[1] > 0);
    assert.ok(F.lift > 0);
  });
  test("the broom stands taller than the guest boy", () => {
    const g = tkFigure("lad", "stand", { item: "broom" }), top = (rows, ch) => rows.findIndex((r) => r.includes(ch));
    assert.ok(top(g, "l") < top(g, "V"));
  });
  test("one stockinged foot without the slipper", () => {
    const red = (g) => (g.slice(-3).join("").match(/r/g) || []).length;
    assert.ok(red(tkFigure("father", "stand", { item: "noslip" })) < red(tkFigure("father", "stand")));
  });
  test("the door has a shut picture and two open ones per sky; the flat spruce lies longer than tall", () => {
    assert.equal(TK_DOOR.length, 9);
    assert.ok(TK_FLAT[0].length > TK_FLAT.length);
  });
  test("no crown, no mask: nothing but people's own heads", () => {
    assert.ok(!TK_SHEETS.some(([, , i]) => /crown|mask/.test(i)));
  });
});

describe("tjugondag-knut-se's ring", () => {
  test("neighbours stay within two arms, and no grown-up comes before the tree", () => {
    const { TK_RING, tkRingAt } = I;
    for (const n of [7, 4]) {
      const { who, from, to } = TK_RING[n];
      for (let u = from; u <= to; u += 0.005) {
        const p = who.map((_, i) => tkRingAt(u + i / n, n));
        p.forEach((a, i) => {
          const b = p[(i + 1) % n];
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) <= 40, `${n} ${u} ${i}`);
          if (["father", "mother", "grandma"].includes(who[i])) assert.ok(!(a.front && Math.abs(a.x) < 30), `${who[i]} before the tree at ${u}`);
        });
      }
    }
  });
});

describe("tjugondag-knut-se's floor on a 230 px card", () => {
  const P = I.tkPlaces({ left: 16, top: 300, width: 230 });
  test("every walk and slide ends on the boards", () => {
    for (let x = -200; x <= 600; x += 1) {
      const at = I.tkOnFloor(P, x);
      assert.ok(at >= P.L + 10 && at <= P.R - 10, `${x} → ${at}`);
    }
  });
  test("the children make room on the boards, the girl left of the boy, both left of the tree", () => {
    const a = I.tkAside(P);
    assert.deepEqual([a.girl - P.L, a.boy - P.L, P.tree - P.L], [10, 30, 60]);
  });
  test("the ring and the door are on the boards", () => {
    const { who, from, to } = I.TK_RING[4];
    for (let u = from; u <= to; u += 0.005) who.forEach((_, i) => { const x = P.tree + I.tkRingAt(u + i / 4, 4).x; assert.equal(I.tkOnFloor(P, x), x); });
    assert.equal(I.tkOnFloor(P, P.door - 6), P.door - 6);
  });
});
