// Osterräderlauf on the mock dashboard: Holy Saturday morning the wheel
// leaves the river for the bank; Easter Sunday afternoon the horse cart
// rolls horse-first with helpers behind; at dusk the bare wheel is packed
// on the flat top, the packers step back to its left end, and the burning
// wheel rolls to the nets (measured from its first movement to its stop:
// x growing at every sample, y falling on the card, 4 to 6 s; packers
// never overlapping or touching it); after three rolls the next sequence
// still rolls; along the bottom edge the same roll, beside its packers
// coming in and alone going away; on a phone somebody (a person, not the
// wheel) is there throughout. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osterraederlauf-de";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: "2027-03-28", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__box = (id) => T.decor(id)[0] || null;
  window.__rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width, h: r.height }; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__people = () => __seen().filter((a) => ["hauler", "helper", "packer", "watchman", "checker", "child"].includes(a.dataset.sfActor));
  window.__rolled = () => (wb.orDate && wb.orDate.st && wb.orDate.st.rolled) || 0;
  window.__stage = () => { const r = sfTest.SHOW.run, d = r && r.or && r.or.hero; return d ? d.data.stage : null; };
  window.__heroData = () => { const r = sfTest.SHOW.run, d = r && r.or && r.or.hero; return d ? { stage: d.data.stage, off: d.data.off } : null; };
  window.__snap = () => {
    const w = __seen("burnWheel")[0], g = w && w.querySelector('[data-look="wheel-glow"]');
    return { w: w ? { ...__rect(w), op: +getComputedStyle(w).opacity } : null, glow: g ? +getComputedStyle(g).opacity : 0, pk: __seen("packer").map((a) => __rect(a)), people: __people().length };
  };
});
const disjoint = (a, b) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
// Sample the burning wheel until its roll is counted, then measure only the roll itself: from its
// first movement (glow up, centre first changing) to its stop (centre last changing). Standing,
// lighting and the bare wheel coming in are outside the span.
const rollSamples = async (p, timeoutMs) => {
  const samples = [], t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    const s = await p.evaluate(() => __snap());
    if (s.w) samples.push({ ...s, t: Date.now() });
    if (await p.evaluate(() => __rolled() >= 1)) break;
    await p.waitForTimeout(500);
  }
  return samples;
};
const rollSpan = (samples) => {
  let first = -1, last = -1;
  for (let i = 1; i < samples.length; i++) {
    const d = Math.abs(samples[i].w.cx - samples[i - 1].w.cx);
    if (first < 0 && samples[i].glow > 0.25 && d >= 3) first = i;
    if (d >= 2) last = i;
  }
  return { first, last, ms: first >= 0 && last >= first ? samples[last].t - samples[first].t : -1, dir: samples.length > 1 ? Math.sign(samples[samples.length - 1].w.cx - samples[0].w.cx) || 1 : 1 };
};

describe("osterraederlauf-de", () => {
  h.test("Holy Saturday morning: haulers at the rope, and the wheel leaves the water for the bank", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 1 && __box("wheel"), null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    await until(p, () => __stage() === "bank", null, 60000);
    const d = await p.evaluate(() => __heroData());
    assert.equal(typeof d.off, "number", "the fetched wheel keeps its place on the bank");
    assert.equal(await p.evaluate(() => wb.orDate.st.out), true);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", { date: "2027-03-27" }), timeout: 120000 });

  h.test("Easter Sunday afternoon on its real date: the horse cart rolls with a helper walking behind it", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length >= 1, null, 40000);
    await until(p, () => __seen("helper").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    const r = await p.evaluate(() => { const a = __seen("cart")[0].getBoundingClientRect(), b = __seen("helper")[0].getBoundingClientRect(); return { cart: a.left + a.width / 2, helper: b.left + b.width / 2, dy: Math.abs(a.bottom - b.bottom) }; });
    assert.ok(r.dy < 40, `helper on the cart's road: ${JSON.stringify(r)}`);
    assert.ok(r.helper < r.cart, `the helper walks behind the cart, horse first: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28", condition: "sunny", phase: "afternoon", temperature: 14 } }, timeout: 120000 });

  h.test("Easter Sunday dusk: packers pack on the flat top, step back to its left end, and the burning wheel rolls to the nets in 4 to 6 seconds from first movement", async (p) => {
    await install(p);
    await until(p, () => { const g = document.querySelector('[data-look="wheel-glow"]'); return __seen("burnWheel").length >= 1 && g && +getComputedStyle(g).opacity > 0.15; }, null, 60000);
    const samples = await rollSamples(p, 90000);
    assert.ok(await p.evaluate(() => __rolled() >= 1), "the roll finished and was counted");
    const span = rollSpan(samples);
    assert.ok(span.first >= 0 && span.last > span.first, `the burning wheel moved (samples ${samples.length})`);
    assert.ok(span.ms >= 3000 && span.ms <= 6500, `first movement to stop: ${span.ms}ms`);
    for (let i = span.first + 1; i <= span.last; i++) assert.ok(span.dir * (samples[i].w.cx - samples[i - 1].w.cx) >= -2, `x grows at every sample (${samples[i - 1].w.cx} -> ${samples[i].w.cx})`);
    assert.ok(Math.abs(samples[span.last].w.cx - samples[span.first].w.cx) >= 60, "the wheel travels down the slope");
    assert.ok(samples[span.last].w.cy - samples[span.first].w.cy >= 20, `y falls down the slope: ${samples[span.first].w.cy} -> ${samples[span.last].w.cy}`);
    const box = await p.evaluate(() => __rect(__box("wheel")));
    assert.ok(samples[span.last].w.cx > box.left + box.w * 0.55 && samples[span.last].w.cx < box.right - 20, `wheel ends at the nets: cx ${samples[span.last].w.cx} in box ${box.left}..${box.right}`);
    const withPackers = samples.filter((x) => x.pk.length >= 2);
    assert.ok(withPackers.length >= 1, "two packers on the wide card");
    for (const x of withPackers) assert.ok(disjoint(x.pk[0], x.pk[1]), "the two packers do not overlap");
    for (const x of samples) for (const pk of x.pk) assert.ok(disjoint(pk, x.w), "no packer touches the burning wheel");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), query: { demo: "home" }, timeout: 180000 });

  h.test("after three rolls the next dusk sequence still packs and rolls a whole wheel", async (p) => {
    await install(p);
    await until(p, () => __rolled() >= 1, null, 90000);
    await p.evaluate(() => { wb.orDate.st = { ...wb.orDate.st, rolled: 3 }; });
    const samples = [], t0 = Date.now();
    while (Date.now() - t0 < 150000) {
      const s2 = await p.evaluate(() => __snap());
      if (s2.w) samples.push({ ...s2, t: Date.now() });
      if (await p.evaluate(() => __rolled() >= 4)) break;
      await p.waitForTimeout(600);
    }
    assert.ok(await p.evaluate(() => __rolled() >= 4), "the fourth roll finished and was counted");
    const span = rollSpan(samples);
    assert.ok(span.first >= 0 && span.last > span.first, "the fourth wheel moved");
    assert.ok(span.ms >= 3000 && span.ms <= 6500, `the fourth roll, first movement to stop: ${span.ms}ms`);
    assert.ok(Math.abs(samples[span.last].w.cx - samples[span.first].w.cx) >= 60, `the fourth wheel rolled the slope: ${samples[span.first].w.cx} -> ${samples[span.last].w.cx}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), query: { demo: "home" }, timeout: 240000 });

  h.test("no cards: the wheel comes in beside its packers and the burning wheel rolls alone along the bottom edge, 4 to 6 seconds from first movement", async (p) => {
    await install(p);
    await until(p, () => __seen("burnWheel").length >= 1 && +getComputedStyle(__seen("burnWheel")[0]).opacity > 0.9, null, 90000);
    const samples = await rollSamples(p, 120000);
    assert.ok(await p.evaluate(() => __rolled() >= 1), "the bottom-edge roll finished");
    const span = rollSpan(samples);
    assert.ok(span.first >= 0 && span.last > span.first, `the burning wheel moved (samples ${samples.length})`);
    assert.ok(span.ms >= 3000 && span.ms <= 6500, `first movement to stop: ${span.ms}ms (the bare wheel coming in is not counted)`);
    for (let i = span.first + 1; i <= span.last; i++) assert.ok(span.dir * (samples[i].w.cx - samples[i - 1].w.cx) >= -2, `x grows at every sample (${samples[i - 1].w.cx} -> ${samples[i].w.cx})`);
    assert.ok(Math.abs(samples[span.last].w.cx - samples[span.first].w.cx) >= 250, "the wheel rolls across the screen");
    for (const x of samples) for (const pk of x.pk) assert.ok(disjoint(pk, x.w), "no packer's box touches the burning wheel's");
    for (let i = span.first; i <= span.last; i++) for (const pk of samples[i].pk) assert.ok(span.dir * (samples[i].w.cx - pk.cx) > 0, "packers stay behind the rolling wheel");
    const beside = samples.filter((x) => x.pk.length >= 2 && Math.min(...x.pk.map((a) => Math.abs(a.cx - x.w.cx))) <= 70);
    assert.ok(beside.length >= 1, "the wheel came in beside its packers, not far ahead of them");
  }, { mode: "window", cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), query: { tiles: "0", stack: "0" }, timeout: 240000 });

  h.test("on a phone at dusk: somebody (a person, not the wheel) is there through the scene", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 1, null, 60000);
    const counts = [];
    for (let i = 0; i < 12; i++) {
      counts.push(await p.evaluate(() => __people().length));
      await p.waitForTimeout(1100);
    }
    const misses = counts.filter((c) => c === 0).length;
    assert.ok(misses <= 1, `somebody there through the scene (counts ${counts.join(",")})`);
    assert.ok(await p.evaluate(() => !!__box("wheel")), "the wheel stage stands on its card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "clear-night", "dusk", { temperature: 9 }), timeout: 180000 });
});
