// New Year's pork and sauerkraut on the mock dashboard: the pig going
// forward and the hen going backward, the lidded pot carried to the family
// table, and the two asleep. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pork-and-sauerkraut-us";
const cfg = (phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition: "sunny", phase, ...o } });
// The pig and the hen, sampled until the hen has gone: where each is (its
// centre), the way it faces and the frames it showed.
const walk = (p) => p.evaluate(async () => {
  const get = (name) => {
    const e = document.querySelector(`#skyfolk-show [data-sf-actor="${name}"]`);
    if (!e || +getComputedStyle(e).opacity < 0.9) return null;
    const r = __rect(e), img = e.querySelector("img.st");
    const frame = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(e.style.width));
    return { x: (r.left + r.right) / 2, y: r.bottom, frame, mirrored: /scaleX\(-1\)/.test(e.querySelector(".fl").style.transform) };
  };
  const out = [], marks = [0, 0], t0 = performance.now();
  let had = false;
  while (performance.now() - t0 < 30000) {
    const pig = get("pig"), hen = get("hen");
    const here = !!document.querySelector('#skyfolk-show [data-sf-actor="hen"]');
    if (here) had = true;
    if (had && !here) break;
    if (pig && hen) out.push({ pig, hen });
    ["clod", "scratch"].forEach((k, i) => { marks[i] = Math.max(marks[i], document.querySelectorAll(`#skyfolk-show [data-look="${k}"]`).length); });
    await new Promise((r) => setTimeout(r, 60));
  }
  return { out, marks };
});
// On its first card: the pig well forward, the hen well back, both facing
// right, the pig stepping and rooting, the hen raking.
function assertForwardAndBack({ out, marks }) {
  assert.ok(out.length > 20, `samples: ${out.length}`);
  const y = out[out.length - 1].hen.y, on = out.filter((s) => Math.abs(s.hen.y - y) < 3 || Math.abs(s.pig.y - s.hen.y) < 3);
  const level = out.filter((s) => Math.abs(s.pig.y - s.hen.y) < 3);
  assert.ok(level.length > 10 && on.length, "side by side on one card");
  const first = level[0], last = level[level.length - 1];
  assert.ok(last.pig.x - first.pig.x >= 30, `the pig went forward: ${first.pig.x} → ${last.pig.x}`);
  assert.ok(first.hen.x - Math.min(...level.map((s) => s.hen.x)) >= 25, `the hen went back: ${first.hen.x} → ${last.hen.x}`);
  assert.ok(first.hen.x < first.pig.x, "behind the pig");
  assert.ok(level.every((s) => !s.hen.mirrored && !s.pig.mirrored), "both heading right");
  const pigFrames = new Set(out.map((s) => s.pig.frame)), henFrames = new Set(out.map((s) => s.hen.frame));
  assert.ok([1, 3].some((f) => pigFrames.has(f)) && [4, 5].some((f) => pigFrames.has(f)), `the pig steps and roots: ${[...pigFrames]}`);
  assert.ok(henFrames.has(1) && henFrames.has(2), `the hen reaches and rakes: ${[...henFrames]}`);
  assert.ok(marks[0] >= 2 && marks[1] >= 2, `turned earth and claw marks: ${marks}`);
}
const frameNow = (p) => p.evaluate(() => {
  const box = T.decor("table")[0], img = box && box.querySelector('[data-k="table"] img');
  return img ? Math.abs(Math.round(new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(img.closest("[data-k]").style.width))) + 0 : null;
});

describe(ID, () => {
  h.test("the morning: the pig goes forward rooting, the hen rakes and loses ground, then drops off behind", async (p) => {
    assertForwardAndBack(await walk(p));
  }, { mode: "window", cfg: cfg("morning"), timeout: 60000 });

  h.test("the same on a phone", async (p) => {
    assertForwardAndBack(await walk(p));
  }, { mode: "window", viewport: PHONE, cfg: cfg("dawn"), timeout: 60000 });

  for (const [where, viewport] of [["a desktop", undefined], ["a phone", PHONE]]) {
    h.test(`the afternoon on ${where}: the lidded pot is carried to the table and set down, the chair is taken, it steams`, async (p) => {
      await until(p, () => T.decor("table").length === 1, null, 12000);
      assert.equal(await frameNow(p), 0, "no pot yet, the chair empty");
      await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cook"] img[data-look="pot"]'), null, 20000);
      assert.equal(await frameNow(p), 0);
      await until(p, () => T.decor("table")[0].querySelectorAll('[data-k="steam"]').length === 2, null, 30000);
      await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="cook"]'), null, 20000);
      assert.ok((await frameNow(p)) >= 2, "served, seated");
      assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="pig"], [data-sf-actor="hen"]').length), 0);
    }, { mode: "window", ...(viewport ? { viewport } : {}), cfg: cfg("afternoon", { condition: "rainy" }), timeout: 90000 });
  }

  h.test("dusk: the pig asleep, the hen standing and facing the other way, behind it", async (p) => {
    await until(p, () => T.decor("rest").length === 1, null, 12000);
    const s = await p.evaluate(() => {
      const b = T.decor("rest")[0], pig = b.querySelector('[data-k="pig"]'), hen = b.querySelector('[data-k="hen"]');
      return { pig: __rect(pig).left, hen: __rect(hen).left, henMirrored: /scaleX\(-1\)/.test(hen.innerHTML), pigMirrored: /scaleX\(-1\)/.test(pig.innerHTML), zed: b.querySelectorAll('[data-k="zed"]').length };
    });
    assert.ok(s.henMirrored && !s.pigMirrored, "facing apart: the pig forward, the hen backward");
    assert.ok(s.hen < s.pig && s.zed === 2);
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg("dusk"), timeout: 60000 });

  h.test("a snowy evening: the hen roosting, snow on both", async (p) => {
    await until(p, () => T.decor("rest").length === 1, null, 12000);
    assert.equal(await p.evaluate(() => T.decor("rest")[0].querySelectorAll('[data-look="snow"]').length), 2);
  }, { mode: "window", cfg: cfg("night", { condition: "snowy", rising: false }), timeout: 60000 });

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-01" } } });
});
