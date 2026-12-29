// Brunnenfest on the mock dashboard: each review link's scene (the dressing
// from the bare fountain to the lit lamps, the serenade, Sunday's callers,
// each weather's change, and the three along the bottom of a screen with no
// wide card). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "brunnenfest-de";
const cfg = (wx, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: part === "day" ? "2027-06-19" : "2027-06-20", temperature: 17, condition: "sunny", phase: "dusk", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// A recorder, every 100 ms: the first fountain's state and who is seen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const show = document.querySelector("#skyfolk-show");
    const decor = document.querySelector('[data-sf-decor="bf-fountain"]');
    const box = decor && (decor.querySelector('[data-bf="fountain"]') || {}).parentElement;
    const n = (k) => (box ? box.querySelectorAll(`[data-bf="${k}"]`).length : 0);
    const lamps = box ? [...box.querySelectorAll('[data-bf="lamp"]')] : [];
    const seen = show ? [...show.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth) : [];
    const who = seen.map((a) => a.dataset.who);
    const halo = box && box.querySelector('[data-bf="halo"]');
    __rec.push({
      fountains: decor ? decor.querySelectorAll('[data-bf="fountain"]').length : 0,
      water: n("water"), garland: box && box.querySelector('[data-bf="garland"]') ? +box.querySelector('[data-bf="garland"]').dataset.k : 0,
      flowers: n("flower"), wreath: n("wreath"), lamps: lamps.length, lit: lamps.filter((l) => l.dataset.lit === "1").length,
      tubs: n("tub"), knot: n("knot"), over: show ? show.querySelectorAll('[data-sf-actor="bf-lamp"]').length : 0, arch: n("arch"), snow: n("snow"), ice: n("ice"), halo: halo ? parseFloat(halo.style.width) : 0, who,
      actors: seen.map((a) => a.dataset.sfActor),
      looks: [...new Set(seen.flatMap((a) => [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look)))],
      hoods: seen.length > 0 && seen.every((a) => a.querySelector("img.st")), umbrella: !!(show && show.querySelector('[data-look="umbrella"]')),
      notes: show ? show.querySelectorAll(".bf-note").length : 0, fixed: seen.some((a) => "sfFixed" in a.dataset),
    });
  }, 100);
});
const seenAt = (p, src, arg, ms = 45000) => until(p, `__rec.some(${src})`, null, ms);
const rec = (p) => p.evaluate(() => __rec);
const BAND = ["singer", "guitar", "accord"];
const band = "['singer','guitar','accord'].every((w) => s.who.includes(w))";
const scene = (name, wx, check, part, extra = {}) => h.test(name, async (p) => {
  await install(p);
  await check(p);
  const r = await rec(p);
  assert.ok(r.filter((s) => s.fountains).every((s) => s.water === 1), "water runs in every sample");
  assert.ok(r.every((s) => !s.umbrella), "no umbrella");
  assert.ok(r.every((s) => !s.over), "no lamp drawn over a figure");
}, { ...view, cfg: cfg(wx, part), ...extra });

describe("Brunnenfest", () => {
  scene("small hours: a bare fountain, two tubs, a neighbour with flowers", { phase: "night", rising: true }, async (p) => {
    await seenAt(p, "(s) => s.who.includes('ann') && s.looks.includes('armful') && s.tubs === 2 && !s.garland && !s.wreath && !s.lamps");
  });
  scene("dawn: the garland goes half round, then up the pillar", { phase: "dawn", rising: true }, async (p) => {
    await seenAt(p, "(s) => s.garland >= 2 && s.garland <= 3 && s.who.includes('ben') && s.who.includes('ann') && s.looks.includes('strand')");
    await seenAt(p, "(s) => s.garland === 8 && s.tubs === 2");
  });
  scene("morning: the garland is on, the child holds up blooms, eight flowers one by one", { phase: "morning", rising: true }, async (p) => {
    await seenAt(p, "(s) => s.garland === 8 && s.who.includes('child') && s.looks.includes('bloom')");
    await seenAt(p, "(s) => s.flowers === 8");
    const r = await rec(p);
    assert.deepEqual([...new Set(r.filter((s) => s.fountains).map((s) => s.flowers))], [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });
  scene("afternoon: the wreath lifted, six dark lamps set, the tubs carried off, then tend", { phase: "afternoon" }, async (p) => {
    await seenAt(p, "(s) => s.looks.includes('wreath') && s.looks.includes('fist0') && !s.wreath");
    // the second fountain's neighbour walks in with the lamps' basket already on her arm
    await seenAt(p, "(s) => s.who.includes('basket_cla') && s.looks.includes('wreath')");
    await seenAt(p, "(s) => s.wreath && s.lamps >= 1 && s.lamps <= 5 && s.lit === 0");
    await seenAt(p, "(s) => s.lamps === 6 && s.lit === 0 && s.tubs === 0 && s.who.includes('ben') && s.who.includes('child')", null, 100000);
  });
  scene("dusk: three lit and three dark, then all six, the three play", {}, async (p) => {
    await seenAt(p, "(s) => s.lamps === 6 && s.lit === 3 && s.who.includes('ben') && s.wreath");
    await seenAt(p, `(s) => s.lit === 6 && ${band} && s.notes > 0`);
  });
  scene("night: lit though dusk was never played, listeners, then on to the second fountain", { phase: "night", condition: "clear-night" }, async (p) => {
    await seenAt(p, `(s) => s.lit === 6 && s.fountains === 2 && ${band} && s.who.includes('ben') && s.who.includes('child') && s.notes > 0`);
    await seenAt(p, "(s) => s.who.includes('cla') && s.who.includes('singer')");
  });
  scene("rain: the arch, glass hoods, no umbrella", { phase: "night", condition: "rainy" }, async (p) => {
    await seenAt(p, `(s) => s.arch === 1 && s.lit === 6 && ${band}`);
  });
  scene("storm: the arch, nobody claps", { phase: "night", condition: "lightning-rainy" }, async (p) => {
    await seenAt(p, `(s) => s.arch === 1 && ${band}`);
    await seenAt(p, "(s) => s.who.includes('cla')");
  });
  scene("33 degrees: the loose end taken in hand and tied in, then hands in the basin", { phase: "afternoon", temperature: 33 }, async (p) => {
    await seenAt(p, "(s) => s.looks.includes('end') && s.looks.includes('grip') && !s.knot", null, 100000);
    await seenAt(p, "(s) => s.knot === 1 && !s.looks.includes('end')");
    await seenAt(p, "(s) => s.wreath && s.lamps === 6 && s.tubs === 0 && s.who.includes('ben') && s.who.includes('child')", null, 100000);
  });
  scene("snow: snow on the fountain and heads", { phase: "night", condition: "snowy", temperature: -2 }, async (p) => {
    await seenAt(p, "(s) => s.snow === 1 && s.looks.includes('snowcap') && s.ice === 1");
  });
  scene("fog: wider halos", { condition: "fog" }, async (p) => {
    await seenAt(p, "(s) => s.halo >= 30");
  });
  scene("wind and frost: icicles, the lamps lit", { phase: "night", condition: "windy", temperature: -6 }, async (p) => {
    await seenAt(p, "(s) => s.ice === 1 && s.lit === 6 && s.halo > 0 && s.halo < 30");
  });
  scene("Sunday small hours: lit lamps, a man with a guitar case and a neighbour", { phase: "night", rising: true }, async (p) => {
    await seenAt(p, "(s) => s.lit === 6 && s.who.includes('case') && s.who.includes('ben')");
  }, "after");
  scene("Sunday dawn: the lamps put out one by one", { phase: "dawn", rising: true }, async (p) => {
    await seenAt(p, "(s) => s.lamps === 6 && s.lit === 3 && s.who.includes('snuff_ben')");
    await seenAt(p, "(s) => s.lamps === 6 && s.lit === 0");
  }, "after");
  scene("Sunday morning: the can and the old man", { phase: "morning", rising: true }, async (p) => {
    await seenAt(p, "(s) => s.who.includes('can_ann') && s.who.includes('stick') && s.lit === 0 && s.lamps === 6");
  }, "after");
  scene("Sunday afternoon: two visitors", { phase: "afternoon" }, async (p) => {
    await seenAt(p, "(s) => s.who.includes('visW') && s.who.includes('visM') && s.wreath");
  }, "after");
  scene("Sunday dusk: a couple, lamps dark", {}, async (p) => {
    await seenAt(p, "(s) => s.who.includes('lovW') && s.who.includes('lovM') && s.lamps === 6 && s.lit === 0");
  }, "after");
  scene("Sunday night: a neighbour and the old man", { phase: "night" }, async (p) => {
    await seenAt(p, "(s) => s.who.includes('ben') && s.who.includes('stick') && s.lit === 0");
  }, "after");
  scene("no wide card: three musicians along the bottom, no fountain", { phase: "night", condition: "clear-night" }, async (p) => {
    await seenAt(p, `(s) => ${band} && s.fixed && s.notes > 0`);
    assert.ok((await rec(p)).every((s) => !s.fountains));
  }, "day", { query: { cols: "4", stack: "0" } });
  h.test("stopped halfway by a scroll: no error, nobody left behind", async (p) => {
    await install(p);
    await seenAt(p, "(s) => s.looks.includes('strand')");
    await p.mouse.wheel(0, 300);
    await p.waitForTimeout(1200);
    assert.deepEqual(p.errs, []);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }) });
  h.test("a wide dashboard: from the first fountain to the second in under a minute", async (p) => {
    await install(p);
    await seenAt(p, `(s) => s.fountains === 2 && ${band}`);
    const t0 = Date.now();
    await seenAt(p, "(s) => s.who.includes('cla')", null, 70000);
    assert.ok(Date.now() - t0 < 60000);
  }, { ...view, viewport: { width: 1920, height: 900 }, cfg: cfg({ phase: "night", condition: "clear-night" }) });
  h.test("no card on a wide screen: the three are across it in under a minute", async (p) => {
    await install(p);
    await seenAt(p, `(s) => ${band} && s.fixed`);
    const t0 = Date.now();
    await until(p, () => __rec.length > 10 && __rec.slice(-10).every((s) => !s.who.length), null, 70000);
    assert.ok(Date.now() - t0 < 60000);
  }, { ...view, viewport: { width: 1920, height: 900 }, cfg: cfg({ phase: "night", condition: "clear-night" }), query: { cols: "20", stack: "0" } });
});
