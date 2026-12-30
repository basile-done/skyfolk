// Arbor Day on the mock dashboard: in the morning the sapling carried in by
// two, the spade digging in turns and the hole growing under it, the tree let
// down into it by the teacher's hands, a mound of fresh earth round it; in the
// afternoon a sheet of paper read, a seedling handed to a child and, every
// other time, a poem read to the tree; at dusk the seedling by the doorstep;
// at night and dawn the new tree alone and a bird; nobody standing in another on a narrow card; hoods in the rain, a
// blanket of leaves in a frost, the stake in wind, the watering can twice in
// the heat; and the real date. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "arbor-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-04-30", temperature: 15, ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const DIG = ["dig1", "dig2", "dig3"], POT = ["pot", "carry0", "carry1"], HANDS = ["hold", "haul0", "haul1", "lower"];

// Records every frame, until p.close: the actors (their name, the pose drawn
// now, also in a walk cycle, where they stand and face, whether they hold the
// sapling), what stands in the planting, where the sapling and the bird are.
const watch = (p) => p.evaluate((id) => {
  const poses = sfTest.season(id).internals.POSES, all = (sel, el = document) => [...el.querySelectorAll(sel)];
  const shift = (img) => -new DOMMatrixReadOnly(getComputedStyle(img).transform).m41, mirrored = (el) => /scaleX\(-1\)/.test(el.style.transform);
  const spot = (el) => { const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y, b: r.bottom, w: r.width }; };
  const log = (window.__ab = []), rounds = [];
  const tick = () => {
    const boxes = T.decor("planting"), box = boxes[boxes.length - 1], f = { t: performance.now(), a: [], k: [] };
    for (const el of all("#skyfolk-show [data-sf-actor]")) {
      const img = el.querySelector(".fr img");
      f.a.push({ name: el.dataset.sfActor, pose: poses[Math.round(shift(img) / parseFloat(el.style.width))], ...spot(el), d: mirrored(el.querySelector(".fl")) ? -1 : 1, op: +getComputedStyle(el).opacity, tree: !!el.querySelector('[data-look="tree"]'), hood: "sfHood" in el.dataset });
    }
    const face = box && box.querySelector('[data-k="face"]'), worn = document.querySelector('#skyfolk-show [data-look="tree"]'), at = worn || face;
    if (box) {
      if (!rounds.includes(box)) rounds.push(box);
      f.box = { n: rounds.indexOf(box), x: spot(box).x - spot(box).w / 2, op: +getComputedStyle(box.parentNode).opacity };
      f.k = all("[data-k]", box).map((e) => e.dataset.k);
      if (box.querySelector('[data-look="drops"]')) f.k.push("drops");
      const hole = box.querySelector('[data-k="hole"]');
      if (hole) f.hole = shift(hole.querySelector("img"));
      for (const k of ["pot", "spade"]) { const el = box.querySelector(`[data-k="${k}"]`); if (el) f[k] = spot(el); }
      const turned = box.querySelector('[data-k="tree"]'), m = turned && new DOMMatrixReadOnly(getComputedStyle(turned).transform);
      if (m) f.turn = Math.abs((Math.atan2(m.m12, m.m11) * 180) / Math.PI);
    }
    if (face) f.face = Math.round(shift(face.querySelector("img")) / parseFloat(face.style.width));
    if (at) f.tree = { ...spot(at), worn: !!worn };
    const bird = box && box.querySelector("[data-sf-bird]");
    if (bird) f.bird = { ...spot(bird), op: +getComputedStyle(bird).opacity, d: mirrored(bird.firstChild) ? -1 : 1 };
    log.push(f);
    requestAnimationFrame(tick);
  };
  tick();
}, ID);
const seen = (p) => p.evaluate(() => __ab);
const planting = (p) => until(p, () => T.decor("planting").length === 1, null, 15000);
// The whole sequence that is playing: from its planting's first frame until
// its people are gone.
const whole = async (p, ms = 45000) => {
  await planting(p);
  await watch(p);
  await until(p, () => __ab.some((f) => f.a.length), null, 15000);
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, ms);
  return seen(p);
};
const all = (log, pose) => log.some((f) => f.a.some((a) => a.pose === pose));
// pairs of frames painted in step: a hitch of a busy machine is no jump
const pairs = (log, of) => log.slice(1).map((f, i) => [of(log[i]), of(f), f.t - log[i].t]).filter(([a, b, dt]) => a && b && dt < 60);
// how often somebody pours: each spell of each one with the can
const pours = (log) => [1, -1].reduce((n, d) => n + log.filter((f, i) => i && f.a.some((a) => a.pose === "pour" && a.d === d) && !log[i - 1].a.some((a) => a.pose === "pour" && a.d === d)).length, 0);
// a sequence takes 10 to 25 s, the way in and out included
const fits = (log) => { const s = (log[log.length - 1].t - log[0].t) / 1000; assert.ok(s > 9 && s < 25, `the people are gone after ${s.toFixed(1)} s`); };

// Room to stand: nobody passes through the teacher or the waiting sapling,
// and no two children stand on one spot (they may walk past each other).
const STILL = (a) => !/^(walk|haul|carry|jump)/.test(a.pose);
const roomy = (log) => {
  const near = (a, b) => Math.abs(a.x - b.x) < 14, bad = new Set();
  for (const f of log) {
    const on = f.a.filter((a) => a.op > 0.9 && a.pose !== "jump"), t = on.find((a) => a.name === "teacher"), kids = on.filter((a) => a.name === "child");
    const tree = f.tree && f.box && Math.abs(f.tree.x - f.box.x - 40) > 6 ? f.tree : null; // not yet in its hole
    for (const k of kids) {
      const how = STILL(k) ? "stands" : "walks";
      if (t && near(k, t)) bad.add(`a child ${how} in the teacher`);
      if (tree && near(k, tree)) bad.add(`a child ${how} in the sapling`);
      if (kids.some((o) => o !== k && STILL(o) && STILL(k) && near(k, o))) bad.add("two children stand on one spot");
    }
  }
  assert.deepEqual([...bad], []);
};

describe("arbor-day-us", () => {
  h.test("morning: a teacher and three children; the hole comes with the spade and grows, hands let the tree down into it", async (p) => {
    const log = await whole(p);
    fits(log);
    const names = (f) => f.a.map((a) => a.name);
    roomy(log);
    assert.ok(log.some((f) => names(f).includes("teacher") && names(f).filter((n) => n === "child").length === 3));
    for (const k of ["heap", "spade", "mound"]) assert.ok(log.some((f) => f.k.includes(k)), k);
    for (const pose of [...DIG, "pat", "pour"]) assert.ok(all(log, pose), pose);
    // the hole: none before the spade is in the ground, then bigger
    const hole = log.findIndex((f) => f.k.includes("hole")), dug = log.findIndex((f) => f.a.some((a) => a.pose === "dig2"));
    assert.ok(dug >= 0 && dug < hole, `dug at frame ${dug}, a hole at frame ${hole}`);
    assert.ok(new Set(log.filter((f) => f.k.includes("hole")).map((f) => f.hole)).size >= 2, "the hole grows");
    // the sapling: never from one place to another in one frame
    for (const [a, b] of pairs(log, (f) => f.tree)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 15, `the tree goes from ${a.x},${a.y} to ${b.x},${b.y}`);
    // and as it goes in, somebody has it in both hands
    const inHole = log.find((f) => f.tree && !f.tree.worn && f.k.includes("hole") && Math.abs(f.tree.x - f.box.x - 40) < 6);
    assert.ok(inHole, "the tree in the hole");
    assert.ok(inHole.a.some((a) => HANDS.includes(a.pose) && Math.abs(a.x - inHole.tree.x) < 30), "held as it goes in");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  // a page of half-width tiles, each 184 px wide; and a card cut off by the
  // edge of the screen, about as much of it left
  for (const [what, viewport, query] of [["a card 184 px wide", { width: 408, height: 800 }, { stack: "0" }], ["184 px of a card in view", { width: 210, height: 800 }, {}]]) {
    h.test(`${what}: the morning's planting with room for everybody`, async (p) => {
      const log = await whole(p);
      fits(log);
      roomy(log);
      const most = Math.max(...log.map((f) => f.a.filter((a) => a.op > 0.9).length));
      assert.ok(most >= 3 && all(log, "dig3") && all(log, "cheer"), `${most} people`);
      assert.ok(log.some((f) => f.k.includes("mound") && f.k.includes("tree")));
    }, { mode: "window", viewport, query, cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });
  }

  h.test("the sapling's bearers have it in their hands and walk; no watering can meanwhile", async (p) => {
    const log = await whole(p);
    const held = log.flatMap((f) => f.a.filter((a) => a.tree));
    assert.ok(held.length > 20, `${held.length}`);
    assert.deepEqual([...new Set(held.map((a) => a.pose))].filter((x) => !HANDS.includes(x)), []);
    assert.ok(new Set(held.map((a) => a.pose)).size >= 3, "the legs walk");
    // two of them on the way in, one on each side
    assert.ok(log.some((f) => f.tree && f.tree.worn && f.a.some((a) => a.x < f.tree.x && a.d > 0 && HANDS.includes(a.pose)) && f.a.some((a) => a.x > f.tree.x && a.d < 0 && HANDS.includes(a.pose))));
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("rain in the morning: hoods, drops on the leaves, nobody waters", async (p) => {
    const log = await whole(p);
    fits(log);
    const people = log.flatMap((f) => f.a);
    assert.ok(people.length && people.every((a) => a.hood), "a hood on everybody");
    assert.ok(log.some((f) => f.k.includes("drops")) && log.some((f) => f.k.includes("mound")));
    assert.equal(pours(log), 0, "no watering can in the rain");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: 110000 });

  h.test("snow: a blanket of leaves round the stem, nobody waters", async (p) => {
    const log = await whole(p);
    fits(log);
    assert.ok(log.some((f) => f.k.includes("leaves")));
    assert.ok(log.every((f) => !f.k.includes("leaves") || f.k.includes("mound")), "on the mound");
    assert.equal(pours(log), 0);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -4 }), timeout: 90000 });

  h.test("a hot morning: the watering can comes twice", async (p) => {
    const log = await whole(p);
    fits(log);
    assert.equal(pours(log), 2);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: 34 }), timeout: 90000 });

  h.test("a windy morning: the sapling tied to a stake once it stands", async (p) => {
    const log = await whole(p);
    fits(log);
    const stake = log.findIndex((f) => f.k.includes("stake"));
    const mound = log.findIndex((f) => f.k.includes("mound"));
    assert.ok(stake > mound, "after the earth is back");
    // in the hole and in the hands it hardly stirs; let go, it rocks
    const most = (list) => Math.max(...list.filter((f) => f.turn != null).map((f) => f.turn));
    const held = log.slice(0, mound).filter((f) => f.a.some((a) => a.name === "teacher" && ["hold", "lower"].includes(a.pose)));
    assert.ok(held.length > 20 && most(held) < 3, `held: ${most(held)} degrees`);
    assert.ok(most(log.slice(0, stake)) > 5, "let go");
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "morning" }), timeout: 90000 });

  h.test("afternoon: a sheet of paper read, the tree brought and planted, a seedling carried off; the second time a poem read to the tree", async (p) => {
    // on a slow machine the last planting is still fading when the next one is due
    await p.evaluate(() => {
      const D = sfTest.DECOR, retire = D.retire, slow = new Map();
      D.retire = function (d) { if (!slow.has(d)) slow.set(d, new Promise((r) => setTimeout(r, 1500)).then(() => retire.call(this, d))); return slow.get(d); };
    });
    const first = await whole(p);
    fits(first);
    const reads = (log, name) => log.filter((f) => f.a.some((a) => a.name === name && a.pose.startsWith("read")));
    assert.ok(reads(first, "reader").length && first.some((f) => f.k.includes("mound")));
    assert.ok(first.some((f) => f.a.some((a) => a.name === "neighbour" && a.pose === "pot")), "handed over");
    assert.ok(first.some((f) => f.a.some((a) => a.name === "child" && a.pose === "carry1" && a.d > 0)), "carried off");
    assert.equal(reads(first, "child").length, 0);
    await p.evaluate(() => { __ab.length = 0; });
    await until(p, () => __ab.some((f) => f.a.some((a) => a.name === "child" && a.pose.startsWith("read"))), null, 45000);
    const poem = reads(await seen(p), "child")[0], kid = poem.a.find((a) => a.name === "child"), nb = poem.a.find((a) => a.name === "neighbour");
    assert.ok(kid.d < 0 && kid.x - poem.tree.x > 0 && kid.x - poem.tree.x < 45, "beside the tree, facing it");
    const second = (await seen(p)).filter((f) => f.box && f.a.length);
    assert.ok(second.every((f) => Math.abs(f.box.x - second[0].box.x) < 1), "the planting stays where the people were told it is");
    assert.ok(!(nb.x > poem.tree.x && nb.x < kid.x), "nobody in between");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 110000 });

  h.test("a windy afternoon: the tree tied once it stands", async (p) => {
    const log = await whole(p);
    fits(log);
    const at = (k) => log.findIndex((f) => f.k.includes(k));
    assert.ok(at("mound") > 0 && at("stake") > at("mound") && at("tie") > at("mound"));
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk in the snow: a blanket of leaves round the seedling, nobody waters", async (p) => {
    const log = await whole(p);
    fits(log);
    assert.ok(log.some((f) => f.k.includes("leaves") && f.k.includes("seed") && f.k.includes("mound")));
    assert.equal(pours(log), 0);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dusk", temperature: -4 }), timeout: 90000 });

  h.test("dusk: the seedling in the child's hands all the way to the doorstep, and set in", async (p) => {
    const log = await whole(p);
    fits(log);
    assert.ok(log.some((f) => f.k.includes("door") && f.k.includes("seed") && f.k.includes("mound")));
    assert.ok(all(log, "dig2"), "a hole dug");
    const set = log.filter((f) => f.pot && f.spade);
    assert.ok(set.length && set.every((f) => Math.abs(f.pot.x - f.spade.x) >= (f.pot.w + f.spade.w) / 2), "the empty pot stands clear of the spade");
    const planted = log.findIndex((f) => f.k.includes("seed"));
    const hands = new Set(log.slice(0, planted).flatMap((f) => f.a.filter((a) => a.name === "child" && a.op > 0.5 && a.x > 0).map((a) => a.pose)));
    assert.ok(hands.has("carry0") && hands.has("pot"));
    assert.deepEqual([...hands].filter((x) => !POT.includes(x)), []);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 80000 });

  // The bird: no jumps, it looks where it flies, and it rests only on the twig.
  const birdOf = async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.some((f) => f.bird), null, 20000);
    await until(p, () => !document.querySelector("[data-sf-bird]"), null, 30000);
    // the whole of it, until the planting has faded or, where a busy machine
    // paints no frame of its end, the next round's planting stands there
    const over = () => {
      const last = __ab.findLastIndex((f) => f.bird && f.box.n === 0);
      return Math.max(0, __ab.findIndex((f, i) => i > last && (!f.box || f.box.n > 0 || f.box.op < 0.1)));
    };
    await until(p, over, null, 15000);
    const log = (await seen(p)).slice(0, await p.evaluate(over)), born = log.find((f) => f.bird);
    fits(log);
    assert.ok(born.bird.op < 0.3, "it fades in");
    assert.ok(log.every((f) => !f.a.length), "nobody else there");
    assert.ok(log.some((f) => f.k.includes("mound") && f.k.includes("tree")));
    for (const [a, b] of pairs(log, (f) => f.bird)) {
      const dx = b.x - a.x;
      assert.ok(Math.hypot(dx, b.y - a.y) < 15, `the bird goes from ${a.x},${a.y} to ${b.x},${b.y}`);
      if (Math.abs(dx) > 0.8 && a.d === b.d) assert.equal(Math.sign(dx), b.d, `it flies ${dx} px facing ${b.d}`);
    }
    // where it is still for 0.4 s it sits: its feet at the top of the crown, over the stem
    for (const f of log) {
      const g = f.bird && log.find((e) => e.t >= f.t + 400);
      if (!g || !g.bird || log.some((e) => e.bird && e.t >= f.t && e.t <= g.t && Math.hypot(e.bird.x - f.bird.x, e.bird.y - f.bird.y) > 5)) continue;
      assert.ok(Math.abs(f.bird.x - f.tree.x) < 12 && Math.abs(f.bird.b - f.tree.y - 4) < 8, `at rest at ${f.bird.x},${f.bird.b}, the tree's top at ${f.tree.x},${f.tree.y}`);
    }
    return log;
  };
  h.test("the evening: the new tree alone on its mound, a bird tries the top twig", birdOf, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });
  h.test("dawn: the bird again, the tree glad at last", async (p) => {
    const faces = (await birdOf(p)).map((f) => f.face).filter((n) => n != null);
    assert.equal(faces[faces.length - 1], 2, "the glad face");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn" }), timeout: 60000 });
  h.test("the small hours in the rain: the tree alone, drops on its leaves", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.some((f) => f.bird && f.k.includes("drops") && f.k.includes("mound") && !f.a.length), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: true }), timeout: 45000 });

  h.test("a windy dawn: the tree tied to its stake", async (p) => {
    await planting(p);
    await until(p, () => ["stake", "tie", "mound"].every((k) => T.decor("planting")[0].querySelector(`[data-k="${k}"]`)), null, 10000);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "dawn" }), timeout: 45000 });
  h.test("a hot evening: the watering can stands beside the tree", async (p) => {
    await planting(p);
    await until(p, () => ["can", "mound"].every((k) => T.decor("planting")[0].querySelector(`[data-k="${k}"]`)), null, 10000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false, temperature: 32 }), timeout: 45000 });

  h.test("no card for the planting: the people still pass along the bottom of the screen, the sapling between two of them", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("teacher"), 20000);
    assert.equal(await p.evaluate(() => T.decor("planting").length), 0);
    await watch(p);
    await until(p, () => __ab.filter((f) => f.a.some((a) => a.tree)).length > 60, null, 20000);
    const log = await seen(p), held = log.flatMap((f) => f.a.filter((a) => a.tree).map((a) => a.pose));
    const at = log.map((f) => [f.a.find((a) => a.tree), f.tree, f.a.find((a) => a.name === "child" && HANDS.includes(a.pose))]).filter(([a, , b]) => a && b);
    assert.ok(at.length > 20 && at.every(([a, t, b]) => a.d === -b.d && (a.x - t.x) * (b.x - t.x) < 0 && Math.abs(b.x - t.x) < 34), "one on each side, facing each other");
    assert.deepEqual([...new Set(held)].sort(), ["haul0", "haul1"]);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });
  h.test("no card at night: the bird flies past beating its wings", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("bird"), 20000);
    const frames = await p.evaluate(async (s) => {
      const at = new Set(), end = performance.now() + 1500;
      while (performance.now() < end) {
        const el = document.querySelector(s), img = el && el.querySelector(".fr img");
        if (img) at.add(Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(el.style.width)));
        await new Promise(requestAnimationFrame);
      }
      return [...at].sort();
    }, actor("bird"));
    assert.deepEqual(frames, [2, 3]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 45000 });

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-30" } } });
});
