// Dan primirja on the mock dashboard: the badge pinned on at the front door
// on the 10th beside the dried plant; on the 11th the water that reaches the
// plant (rain, a cloud, mist, dew, melting snow), seen while the plant turns
// green stage by stage; the one pass at dusk, or in the evening of a day
// that has not seen it; what the date has seen kept
// from one window to the next; and the same story with one row of cards and
// with none.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dan-primirja-rs";
// window.R: what is seen, noted on every frame. stages, door: the frames
// drawn, each change; drops, mist: how many came; cloud: how long it was in
// full sight and the plant's stages meanwhile; person: { t, x } in sight.
const record = (p) => p.evaluate(() => {
  const R = (window.R = { stages: [], door: [], drops: 0, mist: 0, mistMs: 0, cloud: null, snow: false, frost: false, beads: false, person: [], comings: 0, over: 0, seqs: 0 });
  const show = sfTest.season("dan-primirja-rs"), play = show.play;
  show.play = function (...a) { R.seqs++; return play.apply(this, a); };
  const known = new WeakSet(), from = new WeakMap(), op = (e) => +getComputedStyle(e).opacity;
  const note = (list, v) => { if (v != null && list[list.length - 1] !== v) list.push(v); };
  let was = false;
  (function f() {
    const t = performance.now(), q = (s) => [...document.querySelectorAll(s)];
    const plant = q('[data-sf-decor="ramonda"] .db, [data-stand="ramonda"]')[0], door = q('[data-sf-decor="doorway"] .db, [data-stand="doorway"]')[0];
    if (plant) note(R.stages, +plant.dataset.frame);
    if (door) note(R.door, +door.dataset.frame);
    for (const e of q("[data-drop]")) if (op(e) > 0.8 && !known.has(e)) { known.add(e); R.drops++; }
    for (const e of q("[data-mist]")) if (op(e) > 0.8) {
      if (!from.has(e)) { from.set(e, t); R.mist++; }
      R.mistMs = Math.max(R.mistMs, t - from.get(e));
    }
    for (const e of q("[data-cloud]")) if (op(e) > 0.95) {
      if (!R.cloud) R.cloud = { t, ms: 0, stages: [] };
      R.cloud.ms = t - R.cloud.t;
      note(R.cloud.stages, +plant.dataset.frame);
    }
    for (const k of ["snow", "frost", "beads"]) if (plant && plant.querySelector(`[data-${k}]`)) R[k] = true;
    const who = q('#skyfolk-show [data-sf-actor="person"]')[0], seen = !!who && op(who) > 0.5, front = q("[data-front]")[0];
    if (seen && !was) R.comings++;
    was = seen;
    if (seen) {
      const r = __rect(who), b = plant && __rect(plant);
      R.person.push({ t, x: (r.left + r.right) / 2, bottom: r.bottom });
      if (b && r.left < b.right - 4 && r.right > b.left + 4 && r.bottom > b.top && r.top < b.bottom && !(front && who.compareDocumentPosition(front) & 4)) R.over++;
    }
    requestAnimationFrame(f);
  })();
});
const R = (p) => p.evaluate(() => window.R);
// How long the person stood still at the longest, ms.
const longestStop = (list) => { let best = 0, i = 0; list.forEach((s, k) => { if (Math.abs(s.x - list[i].x) > 0.5) i = k; best = Math.max(best, s.t - list[i].t); }); return best; };
const opts = (part, condition, phase, o = {}) => ({ mode: "window", cfg: { seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature: 8, ...o.preview } }, query: o.query, timeout: 120000 });
// The show's next sequence, or the one `more` after this one: what could come again has had its chance.
const nextSeq = async (p, more = 1) => { const n = (await R(p)).seqs; await until(p, (n) => window.R.seqs >= n, n + more, 90000); };
const reached = (p, f, ms = 40000) => until(p, (f) => window.R.stages[window.R.stages.length - 1] === f, f, ms);
const ONE_ROW = { sections: "4", tiles: "2", stack: "0" }, NO_CARD = { tiles: "0", stack: "0" };
const pinned = async (p) => {
  await record(p);
  await until(p, () => window.R.door.includes(4), null, 40000);
  const r = await R(p);
  assert.deepEqual(r.door, [6, 7, 8, 4], "in the hand, raised, at the lapel, pinned on");
  assert.deepEqual(r.stages, [0], "the plant dried beside it");
  assert.equal(r.comings, 0, "nobody walks about: the person is in the doorway");
};

describe(ID, () => {
  h.test("10 November: the badge goes from the hand to the lapel at the front door, the plant dried; then the doorway goes and the plant is alone", async (p) => {
    await pinned(p);
    assert.equal(await p.evaluate(() => T.decor("doorway").length), 1);
    await until(p, () => T.decor("doorway").length === 0, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("ramonda").length), 1);
  }, opts("lead", "rainy", "morning"));

  h.test("11 November in rain: the dried plant turns green stage by stage, and the rain goes on falling on it", async (p) => {
    await record(p);
    await reached(p, 3);
    const r = await R(p);
    assert.deepEqual(r.stages, [0, 1, 2, 3]);
    assert.ok(r.drops >= 20, `drops while it turned green: ${r.drops}`);
    await until(p, (n) => window.R.drops >= n, r.drops + 60, 40000); // on through the next sequence
    assert.deepEqual((await R(p)).stages, [0, 1, 2, 3]);
  }, opts("day", "rainy", "morning"));

  h.test("11 November, a sunny afternoon: a cloud stays over the plant while its drops turn it green, then is gone", async (p) => {
    await record(p);
    await reached(p, 3);
    await until(p, () => !document.querySelector("[data-cloud]"), null, 20000);
    const r = await R(p);
    assert.deepEqual(r.stages, [0, 1, 2, 3]);
    assert.ok(r.cloud && r.cloud.ms > 6000, `the cloud in full sight for ${r.cloud && r.cloud.ms} ms`);
    assert.ok(r.cloud.stages.length >= 3, `stages under the cloud: ${r.cloud.stages}`);
    assert.ok(r.drops >= 12, `its drops: ${r.drops}`);
  }, opts("day", "sunny", "afternoon"));

  h.test("11 November in fog: wisps pass over it, one after another, each for some seconds", async (p) => {
    await record(p);
    await reached(p, 2);
    await until(p, () => window.R.mist >= 5, null, 40000);
    const r = await R(p);
    assert.deepEqual(r.stages, [0, 1, 2]);
    assert.ok(r.mistMs > 1500, `a wisp in full sight for ${r.mistMs} ms`);
    assert.ok(r.beads, "water on the leaves");
  }, opts("day", "fog", "morning"));

  h.test("11 November in snow: dried under the snow, green as it melts", async (p) => {
    await record(p);
    await until(p, () => window.R.snow, null, 20000);
    assert.equal((await R(p)).stages[0], 0);
    await reached(p, 3);
    assert.ok((await R(p)).drops >= 5, "the melting drops");
  }, opts("day", "snowy", "afternoon", { preview: { temperature: -2 } }));

  h.test("11 November at dusk: dew, then the flower; the person walks by behind the plant, stops for a moment, goes on and does not come again", async (p) => {
    await record(p);
    await until(p, () => window.R.person.length > 0, null, 60000);
    let r = await R(p);
    assert.deepEqual(r.stages, [0, 1, 2, 3, 4], "in flower before the person comes");
    assert.ok(r.beads, "dew on the leaves");
    await until(p, () => !document.querySelector('[data-sf-actor="person"]'), null, 40000);
    assert.equal(await p.evaluate(() => wb.dpSeen.st.passed), true);
    await nextSeq(p, 2); // one whole sequence more
    r = await R(p);
    assert.equal(r.comings, 1, "once");
    const stop = longestStop(r.person), xs = r.person.map((s) => s.x);
    assert.ok(stop > 1500 && stop < 4000, `stood for ${stop} ms`);
    assert.ok(Math.abs(xs[xs.length - 1] - xs[0]) > 120, "came along and went on");
    assert.equal(r.over, 0, "never in front of the plant");
  }, opts("day", "sunny", "dusk"));

  h.test("11 November, a sunny morning: it stays dried, and nobody comes", async (p) => {
    await record(p);
    await until(p, () => window.R.stages.length > 0, null, 15000);
    await nextSeq(p); // the first sequence has ended
    const r = await R(p);
    assert.deepEqual(r.stages, [0]);
    assert.equal(r.comings + r.door.length + r.drops, 0);
  }, opts("day", "sunny", "morning"));

  h.test("on its real date the card keeps what the day has seen: green after the morning's rain, it is never dried again in the evening's window", async (p) => {
    await record(p);
    await reached(p, 3);
    await p.evaluate(() => {
      wb.setPreview({ date: "2027-11-11", condition: "clear-night", phase: "night" });
      sfTest.SHOW.stop();
      window.R.stages = [];
      sfTest.SHOW.play();
    });
    await reached(p, 4);
    assert.deepEqual((await R(p)).stages, [3, 4], "it goes on from where the morning left it");
  }, { mode: "window", timeout: 120000, cfg: { ...only(ID), preview: { date: "2027-11-11", condition: "rainy", phase: "morning", temperature: 8 } } });

  h.test("a dashboard first opened in the evening still sees it turn from dried to green, then the person pass, once also over the next window", async (p) => {
    await record(p);
    await reached(p, 4);
    assert.deepEqual((await R(p)).stages, [0, 1, 2, 3, 4]);
    await until(p, () => wb.dpSeen.st.passed && !document.querySelector('[data-sf-actor="person"]'), null, 40000);
    await p.evaluate(() => { sfTest.SHOW.stop(); sfTest.SHOW.play(); });
    await nextSeq(p, 2);
    const r = await R(p);
    assert.equal(r.comings, 1);
    assert.equal(r.over, 0, "never in front of the plant");
  }, { mode: "window", timeout: 120000, cfg: { ...only(ID), preview: { date: "2027-11-11", condition: "clear-night", phase: "night" } } });

  h.test("the 10th first opened in the evening: the badge is pinned on, and in the next window the plant is alone", async (p) => {
    await pinned(p);
    await p.evaluate(() => { sfTest.SHOW.stop(); window.R.door = []; window.R.stages = []; sfTest.SHOW.play(); });
    await nextSeq(p, 2);
    const r = await R(p);
    assert.deepEqual([r.door, r.stages], [[], [0]]);
  }, { mode: "window", timeout: 120000, cfg: { ...only(ID), preview: { date: "2027-11-10", condition: "clear-night", phase: "night" } } });

  h.test("the 10th by day, the next window: the person stands at the door with the badge on; it is not pinned a second time", async (p) => {
    await pinned(p);
    await p.evaluate(() => { sfTest.SHOW.stop(); window.R.door = []; sfTest.SHOW.play(); });
    await until(p, () => window.R.door.length > 0, null, 30000);
    await nextSeq(p);
    assert.deepEqual((await R(p)).door, [4]);
  }, { mode: "window", timeout: 120000, cfg: { ...only(ID), preview: { date: "2027-11-10", condition: "sunny", phase: "morning" } } });

  h.test("11 November in a dry frost: rime on the dried plant, gone once it is green", async (p) => {
    await record(p);
    await until(p, () => window.R.frost, null, 20000);
    assert.equal((await R(p)).stages[0], 0);
    await reached(p, 3);
    await until(p, () => !document.querySelector("[data-frost]"), null, 10000);
  }, opts("day", "sunny", "afternoon", { preview: { temperature: -8 } }));

  h.test("one row of cards, the 10th: the person stands in the doorway on its card and pins the badge on there", async (p) => {
    await pinned(p);
    assert.deepEqual(await p.evaluate(() => [sfTest.DECOR.cards.standIn, T.decor("doorway").length, T.decor("ramonda").length]), [true, 1, 1]);
  }, opts("lead", "sunny", "morning", { query: ONE_ROW }));

  h.test("one row of cards, dusk: the plant on its card, the person along the bottom of the screen, stopping, once", async (p) => {
    await record(p);
    await until(p, () => wb.dpSeen && wb.dpSeen.st.passed && !document.querySelector('[data-sf-actor="person"]'), null, 60000);
    await nextSeq(p, 2);
    const r = await R(p);
    assert.equal(r.comings, 1);
    assert.ok(longestStop(r.person) > 1500);
    const floor = await p.evaluate(() => innerHeight);
    assert.ok(r.person.every((s) => Math.abs(s.bottom - floor) < 6), "along the bottom");
    assert.equal(await p.evaluate(() => T.decor("ramonda").length), 1);
  }, opts("day", "sunny", "dusk", { query: ONE_ROW }));

  h.test("no card, the 10th: plant and doorway at the bottom of the screen, the badge pinned on", async (p) => {
    await pinned(p);
    const feet = await p.evaluate(() => [...document.querySelectorAll("[data-stand]")].map((e) => Math.round(__rect(e).bottom) - innerHeight));
    assert.deepEqual(feet, [0, 0]);
  }, opts("lead", "sunny", "morning", { query: NO_CARD }));

  h.test("no card, the 11th: the plant stays at the bottom of the screen, also after a resize, turns green in the rain, and the person passes once", async (p) => {
    await record(p);
    await until(p, () => !!document.querySelector('[data-stand="ramonda"]'), null, 15000);
    await p.evaluate(() => { window.first = document.querySelector('[data-stand="ramonda"]'); });
    await p.setViewportSize({ width: 1100, height: 700 });
    await until(p, () => Math.round(__rect(window.first).bottom) === 700);
    await until(p, () => wb.dpSeen && wb.dpSeen.st.passed && !document.querySelector('[data-sf-actor="person"]'), null, 60000);
    await nextSeq(p, 2);
    const r = await R(p);
    assert.deepEqual(r.stages, [0, 1, 2, 3, 4]);
    assert.ok(r.drops >= 30, `drops: ${r.drops}`);
    assert.equal(r.comings, 1);
    assert.equal(r.over, 0, "never in front of the plant");
    assert.equal(await p.evaluate(() => window.first.isConnected), true, "the same plant all the window");
  }, opts("day", "rainy", "dusk", { query: NO_CARD }));
});
