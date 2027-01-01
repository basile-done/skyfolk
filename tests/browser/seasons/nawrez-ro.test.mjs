// Nawrez on the mock dashboard, one assertion for each review link: the round
// (the branch lowered and a white cloth tied on; verses; three snowdrops; five
// cloths), dress, clean, share and sill, rain, storm and snow, a narrow card
// and the walk along the bottom edge. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nawrez-ro";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-21", temperature: 12, condition: "sunny", ...wx } });
const morning = cfg({ phase: "morning" });
const wide = (w) => ({ mode: "window", cfg: w, timeout: 120000 });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__look = (name, look) => __seen(name).flatMap((a) => [...a.querySelectorAll(`[data-look="${look}"]`)]);
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  };
  // the branch in the eldest's hand: [cloths, drops, pose]
  window.__branch = () => {
    const f = __frame(__look("eldest", "branch")[0]);
    if (f == null) return null;
    const c = sfTest.season("nawrez-ro").internals.COMBOS[Math.floor(f / 7)];
    return [c[0], c[1], f % 7];
  };
  window.__n = (sel) => document.querySelectorAll(`#skyfolk-show ${sel}`).length;
  window.__gates = (sel) => T.decor("sf-nawrez").reduce((n, b) => n + b.querySelectorAll(sel).length, 0);
});
const start = async (p) => { await install(p); await until(p, () => T.decor("sf-nawrez").length >= 1, null, 20000); };
// the date's record, set before the first sequence
const record = (p, st) => p.evaluate((st) => { const run = sfTest.SHOW.run; run.owner.sfNawrez = { day: run.day, st }; }, st);
const three = (p) => until(p, () => ["eldest", "girl", "small"].every((n) => __seen(n).length === 1), null, 30000);

describe("Nawrez", () => {
  h.test("morning round: three children, verses with the branch up, the gift, the branch tilted for a white cloth, three snowdrops into the host's hand", async (p) => {
    await start(p);
    await three(p);
    await until(p, () => __n(".sf-note") >= 1, null, 60000);
    assert.ok([0, 1, 2].includes((await p.evaluate(() => __branch()))[2]), "upright while they call");
    await until(p, () => __look("woman", "gift").length === 1, null, 45000);
    await until(p, () => __look("woman", "cloth").length === 1 && __branch()[2] === 3, null, 45000);
    // tilted: no wood, flower or cloth at the host's body, nothing down to the ground
    await until(p, () => __look("woman", "hand").length === 1, null, 45000);
    const [tip, body, low, ground] = await p.evaluate(() => {
      const box = (el) => {
        const img = el.tagName === "IMG" ? el : el.querySelector("img"), f = img.parentElement.getBoundingClientRect();
        const c = document.createElement("canvas"), w = f.width, ht = f.height, x = c.getContext("2d");
        c.width = w; c.height = ht;
        x.drawImage(img, -__frame(el) * w, 0, img.offsetWidth, ht);
        const d = x.getImageData(0, 0, w, ht).data;
        let right = 0, bottom = 0;
        for (let i = 3; i < d.length; i += 4) if (d[i]) { right = Math.max(right, ((i - 3) / 4) % w); bottom = Math.max(bottom, Math.floor((i - 3) / 4 / w)); }
        return [f.left + right + 1, f.top + bottom + 1];
      };
      const b = box(__look("eldest", "branch")[0]), w = __seen("woman")[0].getBoundingClientRect();
      // the host's coat starts 8 px before the middle of her figure
      return [b[0], w.left + w.width / 2 - 8, b[1], __seen("eldest")[0].getBoundingClientRect().bottom];
    });
    assert.ok(tip <= body - 2, `the branch ends at ${tip}, the host starts at ${body}`);
    assert.ok(low <= ground - 4, `the lowest of the branch ${low}, the ground ${ground}`);
    await until(p, () => __look("girl", "flowers").length === 1, null, 45000);
    await until(p, () => __look("woman", "flowers").length === 1, null, 45000);
    await until(p, () => __branch()[0] === 1, null, 45000); // upright again, the new cloth on it
    assert.equal(await p.evaluate(() => __n('[data-look="umbrella"]')), 0);
  }, { ...wide(morning), timeout: 180000 });

  h.test("afternoon, the fourth round: five cloths on the branch, fewer snowdrops", async (p) => {
    await start(p);
    await record(p, { rounds: 5, turn: 6 });
    // the sequence already under way ends first; the next one reads the record
    await until(p, () => __branch() && __branch()[0] === 5 && __branch()[1] === 5, null, 100000);
  }, { ...wide(cfg({ phase: "afternoon" })), timeout: 180000 });

  h.test("dawn: snowdrops tied to the bare branch, two in the girl's hair, the bag held open", async (p) => {
    await start(p);
    await three(p);
    assert.equal((await p.evaluate(() => __branch()))[1], -1, "bare");
    await until(p, () => __branch()[1] === 0, null, 20000);
    await until(p, () => __look("girl", "hairflower").length === 1, null, 20000);
    await until(p, () => __look("small", "bag").some((b) => __frame(b) === 4), null, 20000);
  }, wide(cfg({ phase: "dawn" })));

  h.test("afternoon, the second sequence: the old man whitewashes the trunk, the wheat on the sill, the broom", async (p) => {
    await start(p);
    await record(p, { turn: 1 });
    await until(p, () => __look("oldman", "brush").length === 1, null, 100000);
    await until(p, () => __look("young", "broom").length === 1, null, 30000);
    await until(p, () => T.decor("sf-nawrez").some((b) => b.querySelector("[data-tree]") && __frame(b.querySelector("[data-tree]")) === 2), null, 40000);
    assert.ok(await p.evaluate(() => __gates("[data-dish]") >= 1));
  }, { ...wide(cfg({ phase: "afternoon" })), timeout: 180000 });

  h.test("dusk: three on a doorstep, gifts dealt round, two eggs knocked", async (p) => {
    await start(p);
    await three(p);
    await until(p, () => __seen("step").length === 1 && __n('[data-look="dealt"]') > 0, null, 30000);
    await until(p, () => __n('[data-look="knock"]') === 2, null, 40000);
    // coins and sweets lie on the step, only an egg stays in a lap
    assert.equal(await p.evaluate(() => __look("step", "dealt").length), 7);
    assert.ok(await p.evaluate(() => __look("girl", "dealt").length === 0 && __look("eldest", "dealt").length <= 1));
  }, wide(cfg({ phase: "dusk" })));

  h.test("night: the lit sill with its dish, the full branch by the door, the cat", async (p) => {
    await start(p);
    await until(p, () => __seen("cat").length === 1 && __seen("leaning").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.season("nawrez-ro").internals.COMBOS[Math.floor(__frame(__all("leaning")[0].querySelector(".fr")) / 7)][0]), 5);
    assert.ok(await p.evaluate(() => __gates("[data-dish]") >= 1));
  }, wide(cfg({ condition: "clear-night", phase: "night" })));

  h.test("rain: hoods and no umbrella, the branch tilted in under the gate's roof", async (p) => {
    await start(p);
    await three(p);
    await until(p, () => __branch() && __branch()[2] === 3, null, 40000);
    assert.equal(await p.evaluate(() => __n('[data-look="umbrella"]')), 0);
    const [tip, roof] = await p.evaluate(() => {
      const b = __look("eldest", "branch")[0].getBoundingClientRect(), g = T.decor("sf-nawrez").map((x) => x.querySelector("[data-house]")).find((h) => h && Math.abs(h.getBoundingClientRect().bottom - b.bottom) < 40).getBoundingClientRect();
      return [b.left + 2 * (sfTest.season("nawrez-ro").internals.HX + 25) + 2, g.left];
    });
    assert.ok(tip > roof, `tip ${tip} under the roof from ${roof}`);
  }, wide(cfg({ condition: "rainy", phase: "morning" })));

  h.test("storm: the branch held low in both hands", async (p) => {
    await start(p);
    await three(p);
    assert.equal((await p.evaluate(() => __branch()))[2], 5);
  }, wide(cfg({ condition: "lightning-rainy", phase: "morning" })));

  h.test("snow: snow on the gate, snowdrops still on the branch", async (p) => {
    await start(p);
    await three(p);
    assert.ok(await p.evaluate(() => __gates("[data-snow]") >= 1 && __branch()[1] >= 0));
  }, wide(cfg({ condition: "snowy", phase: "morning", temperature: -3 })));

  h.test("no fire and no flag: nothing on the screen but the children, the hosts and their things", async (p) => {
    await start(p);
    await three(p);
    const names = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor));
    assert.ok(names.every((n) => ["eldest", "girl", "small", "woman", "oldman", "young"].includes(n)), String(names));
  }, wide(morning));

  h.test("a narrow card: one gate, the eldest and the smallest", async (p) => {
    await start(p);
    await until(p, () => __seen("eldest").length === 1 && __seen("small").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __all("girl").length), 0);
    assert.equal(await p.evaluate(() => T.decor("sf-nawrez").length), 1);
  }, { ...wide(morning), viewport: { width: 420, height: 800 }, query: { cols: 2, stack: "0" } });

  h.test("390 px with no wide card: three in file along the bottom edge, the branch lifted high", async (p) => {
    await install(p);
    await three(p);
    await until(p, () => __n(".sf-note") >= 1, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("sf-nawrez").length), 0);
    assert.ok(await p.evaluate(() => __seen("eldest")[0].dataset.sfReach === "44" && Math.abs(__seen("eldest")[0].getBoundingClientRect().bottom - innerHeight) < 8));
  }, { ...wide(morning), viewport: { width: 390, height: 844 }, query: { cols: 4, stack: "0" } });
});
