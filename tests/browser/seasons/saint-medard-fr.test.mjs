// La Saint-Médard on the mock dashboard: the house door on a card and the
// watcher who turns their face up and holds out a hand to the sky: drops and
// the umbrella in rain, a dry palm and a shut umbrella in sun, a shrug in
// fog, the umbrella carried out and stood by the door on 9 June, carried
// indoors or left out on 11 June, the later passes of those days, the doorway
// in a storm, the heat, a sky that changes while it plays, and the bottom
// edge without cards.
// (Scrolling, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-medard-fr";
const ONLY = only(ID); // independent of the other seasons
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 15, ...wx } });
const T_OUT = 120000;
const WHO = '#skyfolk-show [data-sf-actor="watcher"]';

// Every 100 ms while the watcher is on the stage (from when it first is,
// until it is gone, or ms pass): what it wears, where it is, the house, and
// what the page draws of the body now, read from the picture's own pixels
// (its sheet at the place its transform shows): up (the face to the sky),
// hand (the arm held out), shrug (both hands raised), brolly (the folded
// umbrella in the hand).
const watch = (p, ms = 60000) => p.evaluate(async (ms) => {
  const out = [], t0 = performance.now(), seenPoses = new Map();
  const pose = (a) => {
    const img = a.querySelector("img.st"), w = a.clientWidth, f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w);
    if (!seenPoses.has(f)) {
      const cv = document.createElement("canvas"), g = cv.getContext("2d", { willReadFrequently: true });
      cv.width = w; cv.height = img.height;
      g.imageSmoothingEnabled = false;
      g.drawImage(img, -f * w, 0, img.width, img.height);
      const d = g.getImageData(0, 0, w, cv.height).data;
      const at = (x, y) => { const k = ((y * 2 + 3) * w + x * 2 + 3) * 4; return `${d[k]},${d[k + 1]},${d[k + 2]}`; }; // pixel (x, y) of the 20 x 22 frame, inside its outline, drawn twice as large
      const skin = (x, y) => at(x, y) === "243,195,156", blue = (x, y) => ["45,94,168", "90,143,214"].includes(at(x, y));
      let cloth = 0;
      for (let y = 0; y < 22; y++) for (let x = 0; x < 20; x++) if (blue(x, y)) cloth++;
      seenPoses.set(f, { up: skin(9, 0), hand: skin(16, 9) && skin(17, 9) && skin(18, 9), shrug: skin(0, 9) && skin(14, 9), brolly: cloth > 8 });
    }
    return seenPoses.get(f);
  };
  let seen = false;
  while (performance.now() - t0 < ms) {
    const a = document.querySelector('#skyfolk-show [data-sf-actor="watcher"]');
    if (a) {
      seen = true;
      if (+getComputedStyle(a).opacity < 0.05) { await T.sleep(50); continue; } // not yet, or no longer, to be seen
      const r = __rect(a), box = T.decor("maison")[0], has = (k) => !!a.querySelector(`[data-look="${k}"]`);
      out.push({ t: performance.now() - t0, op: +getComputedStyle(a).opacity, x: r.left + r.width / 2, y: r.bottom, sky: a.dataset.sky || null, ...pose(a),
        umbrella: has("umbrella"), drops: has("drops"), fan: has("fan"), tucked: has("tucked"),
        lean: box ? !!box.querySelector("[data-lean]") : null, door: box ? __rect(box) : null });
    } else if (seen) break;
    await T.sleep(100);
  }
  return out;
}, ms);
// The next pass, from the watcher coming to it going.
const pass = async (p) => { await until(p, (sel) => document.querySelector(sel), WHO, 20000); return watch(p); };
const at = (list, f) => list.findIndex(f);
const last = (list) => list[list.length - 1];
// The look: the face up to the sky with the hand still down, then the hand
// held out under it, for a while (5 samples or more). -> where the hand comes out
const looksUp = (list) => {
  const up = at(list, (s) => s.up && !s.hand), out = at(list, (s) => s.up && s.hand);
  assert.ok(up >= 0, "the face turned up to the sky");
  assert.ok(out > up, `then a hand held out (${up}, ${out})`);
  assert.ok(list.filter((s) => s.up && s.hand).length >= 5, "for a while");
  return out;
};
const shrugs = (list, from) => assert.ok(list.filter((s, i) => i > from && s.shrug).length >= 3, "a shrug after it");
const noShrug = (list) => assert.ok(list.every((s) => !s.shrug), "no shrug");
// The umbrella goes up after the look and stays up a while, never in two
// places at once; by the door again at the end.
const goesUp = (list, from) => {
  const up = list.filter((s) => s.umbrella);
  assert.ok(up.length > 10, "the umbrella stays up a while");
  assert.ok(at(list, (s) => s.umbrella) > from, "after the look");
  assert.ok(up.some((s) => s.up), "the face turned up under it");
  assert.ok(list.every((s) => [s.lean, s.umbrella, s.brolly, s.tucked].filter(Boolean).length === 1), "one umbrella, somewhere, all along");
};

describe("saint-medard-fr", () => {
  h.test("8 June in rain: face up, the hand out, drops on it, the umbrella from the door goes up and is stood back", async (p) => {
    await until(p, () => T.decor("maison").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    const list = await pass(p), out = looksUp(list);
    assert.ok(list.some((s) => s.hand && s.drops && s.sky === "wet" && !s.umbrella), "drops on the open hand, no umbrella yet");
    goesUp(list, out);
    assert.ok(list.every((s) => !s.umbrella || !s.drops));
    assert.equal(last(list).lean, true, "by the door again");
    noShrug(list);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("8 June in sun: face up, a dry hand held out; the umbrella stays shut by the door", async (p) => {
    const list = await pass(p);
    looksUp(list);
    noShrug(list);
    assert.ok(list.some((s) => s.sky === "fine"));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && !s.fan), "nothing on the hand, nothing up");
    assert.ok(list.every((s) => s.lean), "the umbrella leans by the door all along");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("8 June in hot sun: a fan, then the umbrella as a sunshade", async (p) => {
    const list = await pass(p), out = looksUp(list), fan = at(list, (s) => s.fan);
    assert.ok(fan > out, "the fan after the look");
    goesUp(list, fan);
    assert.ok(list.every((s) => !s.drops));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: T_OUT });

  for (const [name, wx] of [["under a grey sky", { condition: "cloudy", phase: "afternoon" }], ["at night", { condition: "clear-night", phase: "night" }]]) {
    h.test(`8 June, hot ${name}: a fan, no sunshade`, async (p) => {
      const list = await pass(p);
      looksUp(list);
      assert.ok(list.some((s) => s.fan), "a fan");
      assert.ok(list.every((s) => !s.umbrella && s.lean), "the umbrella stays by the door");
    }, { mode: "window", cfg: cfg("day", { ...wx, temperature: 33 }), timeout: T_OUT });
  }

  h.test("a sky that turns to rain while it plays: the verdict follows it", async (p) => {
    await until(p, (sel) => document.querySelector(sel), WHO, 20000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 15, condition: "rainy", phase: "morning" }));
    const list = await watch(p);
    assert.ok(list.some((s) => s.sky === "wet" && s.drops), "drops");
    assert.ok(list.some((s) => s.umbrella), "and the umbrella");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  for (const [day, pick, wx] of [["8 June", "day", { phase: "afternoon" }], ["11 June", "after:2", { phase: "dusk" }]]) {
    h.test(`${day}, a storm: the watcher looks out from the doorway, the umbrella goes up there and stays out`, async (p) => {
      const list = await pass(p), out = looksUp(list);
      const seen = list.filter((s) => s.op > 0.5), box = seen[0].door;
      assert.ok(seen.length > 20 && seen.every((s) => s.x > box.left - 6 && s.x < box.right + 6), "never leaves the door");
      if (pick !== "day") shrugs(list, out);
      goesUp(list, out);
      assert.equal(last(list).lean, true);
    }, { mode: "window", cfg: cfg(pick, { condition: "lightning-rainy", ...wx }), timeout: T_OUT });
  }

  h.test("fog: face up, the hand out, no drops, a shrug and no umbrella", async (p) => {
    const list = await pass(p);
    shrugs(list, looksUp(list));
    assert.ok(list.some((s) => s.sky === "blind"));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && s.lean));
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "morning" }), timeout: T_OUT });

  h.test("9 June: the folded umbrella is carried out in the hand and stood by the door, one glance up, no hand out; the next pass finds it there and is an unhurried look round", async (p) => {
    const list = await pass(p);
    assert.equal(list[0].lean, false, "not there at first");
    assert.ok(list.every((s) => s.lean !== s.brolly), "in the hand until it stands by the door");
    assert.ok(list.some((s) => s.up && s.brolly), "a glance up with it");
    assert.equal(last(list).lean, true, "stood by the door");
    const next = await pass(p);
    assert.ok(next.every((s) => s.lean && !s.brolly), "there all along");
    assert.ok(next.filter((s) => s.up).length >= 5, "a look up");
    assert.ok(last(next).t - next[0].t > 8000, `not a glance and gone (${Math.round(last(next).t - next[0].t)} ms)`);
    for (const s of [...list, ...next]) assert.ok(!s.sky && !s.hand && !s.umbrella && !s.shrug);
  }, { mode: "window", cfg: cfg("after", { condition: "partlycloudy", phase: "morning" }), timeout: T_OUT });

  h.test("9 June in rain: the umbrella is opened, then stood by the door", async (p) => {
    const list = await pass(p);
    assert.ok(list[0].brolly && !list[0].lean, "brought out folded");
    goesUp(list, at(list, (s) => s.up && s.brolly));
    assert.ok(list.every((s) => !s.hand && !s.drops));
    assert.equal(last(list).lean, true);
  }, { mode: "window", cfg: cfg("after", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("9 June in the heat: a fan only once the umbrella is out of the hand", async (p) => {
    const list = await pass(p);
    assert.ok(list.some((s) => s.fan));
    assert.ok(list.every((s) => !s.fan || (s.lean && !s.brolly)));
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: T_OUT });

  h.test("11 June, fine: the same look, the umbrella is carried indoors and stays there; rain later brings it out again", async (p) => {
    const list = await pass(p);
    looksUp(list);
    noShrug(list);
    assert.equal(list[0].lean, true, "by the door at first");
    assert.ok(list.some((s) => s.sky === "fine"));
    assert.ok(last(list).brolly && !last(list).lean, "gone indoors in the hand");
    assert.ok(list.every((s) => !s.umbrella && !s.drops));
    const next = await pass(p);
    looksUp(next);
    assert.ok(next.every((s) => !s.lean && !s.brolly && !s.umbrella), "it stays indoors");
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 15, condition: "rainy", phase: "morning" }));
    const wet = await pass(p);
    assert.ok(wet.some((s) => s.umbrella), "up again");
    assert.equal(last(wet).lean, true, "and left by the door");
  }, { mode: "window", cfg: cfg("after:2", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("11 June, rain: face up, drops on the hand, a shrug, the umbrella goes up and stays by the door", async (p) => {
    const list = await pass(p), out = looksUp(list);
    assert.ok(list.some((s) => s.hand && s.drops));
    shrugs(list, out);
    goesUp(list, out);
    assert.equal(last(list).lean, true, "left out");
  }, { mode: "window", cfg: cfg("after:2", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("11 June, cloudy: the same look, a shrug, the umbrella stays", async (p) => {
    const list = await pass(p);
    shrugs(list, looksUp(list));
    assert.ok(list.every((s) => !s.umbrella && !s.drops && s.lean));
  }, { mode: "window", cfg: cfg("after:2", { condition: "cloudy", phase: "afternoon" }), timeout: T_OUT });

  // Without cards: along the bottom edge, the umbrella always with the watcher.
  const NO_CARDS = { tiles: "0", stack: "0" };
  const edge = (name, pick, wx, check) => h.test(`no cards, ${name}`, async (p) => {
    const list = await pass(p), vh = await p.evaluate(() => innerHeight);
    assert.equal(await p.evaluate(() => T.decor("maison").length), 0, "no house");
    assert.ok(list.every((s) => s.y < vh + 8 && s.y > vh - 24), "along the bottom edge");
    assert.ok(list.every((s) => [s.umbrella, s.brolly, s.tucked].filter(Boolean).length === 1), "one umbrella, in the hand, under the arm or up");
    await check(list, list.filter((s) => s.y < vh - 4).length, Math.sign(last(list).x - 640) === Math.sign(list[0].x - 640));
  }, { mode: "window", cfg: cfg(pick, wx), query: NO_CARDS, timeout: T_OUT });
  edge("8 June in rain: the look with the umbrella under the arm, then it goes up", "day", { condition: "rainy", phase: "morning" }, (list, hops) => {
    const out = looksUp(list);
    assert.ok(list[out].tucked);
    assert.ok(at(list, (s) => s.umbrella) > out);
    assert.equal(hops, 0);
  });
  edge("8 June in fog: a shrug and no hop", "day", { condition: "fog", phase: "morning" }, (list, hops) => {
    shrugs(list, looksUp(list));
    assert.equal(hops, 0);
    assert.ok(list.every((s) => !s.umbrella));
  });
  edge("9 June: one glance up on the way", "after", { condition: "sunny", phase: "morning" }, (list) => {
    assert.ok(list.some((s) => s.up && s.brolly));
    assert.ok(list.every((s) => !s.hand && !s.umbrella));
  });
  edge("11 June, fine: the look, a hop, and the umbrella is taken home the way it came", "after:2", { condition: "sunny", phase: "morning" }, (list, hops, back) => {
    looksUp(list);
    noShrug(list);
    assert.ok(hops > 0, "a hop");
    assert.ok(back && last(list).tucked, "back to the side it came from, under the arm");
  });

  h.test("on its real dates (this show alone): 8 June is the day, 11 June the third after it", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await p.evaluate(() => wb.setPreview({ date: "2027-06-11", condition: "cloudy", phase: "morning" }));
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().part === "after" && sfTest.SHOW.run.ctx().daysFromDay === 3, null, 30000);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-06-08", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
