// Juneteenth's story on the mock dashboard: the graves in the morning, the
// red table and the grill, the neighbour's dish and the ball game in the
// afternoon, the reader at dusk, the lamps and the far festival at night,
// the small hours and dawn, rain, a phone and a narrow layout.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "juneteenth-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const WIDE = { cols: "1" }; // full-width cards: room for the grill or the reader beside the table
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
// The decorations settled in (they grow from a smaller self when first drawn).
const settled = (p, ...ids) => until(p, (ids) => ids.every((id) => {
  const b = T.decor(id)[0];
  return b && !b.getAnimations({ subtree: true }).some((a) => a.playState === "running" && a.effect.getComputedTiming().iterations === 1);
}), ids, 12000);
// A decoration now: its box, the card under it and its picture's frame.
const decor = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const r = __rect(b), img = b.querySelector("img"), w = parseFloat(img.parentNode.parentNode.style.width);
  const x = r.left + r.width / 2;
  const card = T.cards().findIndex((c) => Math.abs(r.bottom - c.t - 2) < 2 && x >= c.l && x <= c.r);
  const frame = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "translateX(0px)")[1]) / w) + 0;
  return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, card, frame, glows: b.querySelectorAll(".glow").length };
}), id);
// An actor now: where it stands, the card under its feet, what it wears.
const who = (p, name) => p.evaluate((sel) => {
  const e = document.querySelector(sel);
  if (!e) return null;
  const r = __rect(e), x = r.left + r.width / 2;
  const card = T.cards().findIndex((c) => Math.abs(r.bottom - c.t - 2) < 5 && x >= c.l - 8 && x <= c.r + 8);
  return { x, b: r.bottom, l: r.left, r: r.right, card, op: +getComputedStyle(e).opacity, wears: [...e.querySelectorAll("img[data-look]")].map((i) => i.dataset.look).filter(Boolean) };
}, actor(name));
// Shown, and in one place on the screen for 400 ms.
const standing = (p, name, timeout = 30000) => until(p, (sel) => {
  const e = document.querySelector(sel);
  if (!e || +getComputedStyle(e).opacity < 0.95) return false;
  const x = Math.round(__rect(e).left), now = performance.now();
  if (e.dataset.jtX !== String(x)) { e.dataset.jtX = String(x); e.dataset.jtT = String(now); return false; }
  return now - +e.dataset.jtT > 400;
}, actor(name), timeout);

describe("juneteenth-us", () => {
  h.test("morning: grandmother, parent and child stand beside the two stones on their card", async (p) => {
    await settled(p, "stones");
    const [stones] = await decor(p, "stones");
    assert.ok(stones.card >= 0, "the stones on a card top");
    for (const name of ["gran", "mother", "girl"]) await standing(p, name);
    const family = [await who(p, "gran"), await who(p, "mother"), await who(p, "girl")];
    for (const f of family) assert.equal(f.card, stones.card, "on the stones' card");
    const side = family[0].x < stones.l ? -1 : 1;
    for (const f of family) assert.ok(side < 0 ? f.x < stones.l : f.x > stones.r, "beside the stones, not on them");
    assert.ok(Math.abs(family[0].x - (side < 0 ? stones.l : stones.r)) < 30, "grandmother nearest");
    assert.equal(await p.evaluate(() => T.decor("table").length + T.decor("grill").length), 0, "no food at the graves");
    assert.equal(await p.$(actor("boy")), null);
  }, { mode: "window", cfg: cfg("sunny", "morning", { rising: true }), timeout: 60000 });

  h.test("afternoon: the red table with the grill beside it; the neighbour brings a dish to the table; then the child bats the parent's pitch on another card", async (p) => {
    await settled(p, "table", "grill");
    const [table] = await decor(p, "table"), [grill] = await decor(p, "grill");
    assert.ok(table.card >= 0 && grill.card === table.card, "both on one card");
    assert.ok(grill.l >= table.r - 2 || grill.r <= table.l + 2, "side by side");
    assert.ok([2, 3].includes(table.frame), `the laid table with its people: ${table.frame}`);
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="dish"]'), actor("neighbour"), 15000);
    await standing(p, "neighbour");
    const n = await who(p, "neighbour");
    assert.equal(n.card, table.card);
    assert.ok(Math.min(Math.abs(n.x - table.l), Math.abs(n.x - table.r)) < 30, "at the table's end");
    await until(p, (s) => { const e = document.querySelector(s); return e && !e.querySelector('img[data-look="dish"]'); }, actor("neighbour"), 8000);
    await until(p, (s) => document.querySelector(s), actor("ball"), 30000);
    const boy = await who(p, "boy"), dad = await who(p, "father");
    assert.ok(boy.card >= 0 && boy.card === dad.card && boy.card !== table.card, `the game on its own card: ${boy.card} ${dad.card} ${table.card}`);
    assert.ok(dad.wears.includes("mitt"), "the pitcher's mitt");
    assert.ok(boy.x < dad.x);
    // the ball goes from the pitcher to the batter and back
    const at = (near) => until(p, ([s, x]) => { const e = document.querySelector(s), r = e && __rect(e); return r && Math.abs(r.left + r.width / 2 - x) < 30; }, [actor("ball"), near], 10000);
    await at(boy.x);
    await at(dad.x);
  }, { mode: "window", query: WIDE, cfg: cfg("sunny", "afternoon", { temperature: 24 }), timeout: 90000 });

  h.test("dusk: the reader and the listeners stand by the red table; the reading moves; no one else", async (p) => {
    await settled(p, "reading", "table");
    const [reading] = await decor(p, "reading"), [table] = await decor(p, "table");
    assert.ok(reading.card >= 0 && reading.card === table.card, "on one card");
    assert.ok(reading.l >= table.r - 2 || reading.r <= table.l + 2);
    assert.equal(table.frame, 5, "the table with no one at it, lamps lit");
    assert.ok(table.glows >= 5);
    await until(p, () => { const i = T.decor("reading")[0].querySelector("img"); return i.style.transform !== "translateX(0px)"; }, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("grill").length + T.decor("stones").length), 0);
  }, { mode: "window", query: WIDE, cfg: cfg("clear-night", "dusk"), timeout: 60000 });

  h.test("night: lamps over the table with its people, and the small festival far off", async (p) => {
    await settled(p, "table", "park");
    const [table] = await decor(p, "table"), [park] = await decor(p, "park");
    assert.equal(table.frame, 1, "people and lamps");
    assert.ok(table.glows >= 5 && table.card >= 0 && park.card >= 0);
    assert.ok(park.r <= table.l || park.l >= table.r || park.b < table.t, "apart from the table");
    await until(p, () => T.decor("park")[0].querySelector("img").style.transform !== "translateX(0px)", null, 20000);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: false }), timeout: 60000 });

  h.test("small hours: the cold grill, a parent with a lantern, no table", async (p) => {
    await settled(p, "grill");
    const [grill] = await decor(p, "grill");
    assert.equal(grill.frame, 2, "no one at the grill");
    await standing(p, "father");
    const f = await who(p, "father");
    assert.equal(f.card, grill.card);
    assert.ok(f.wears.includes("lantern"));
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("dawn: a parent brings the cloth and the bare table gets it", async (p) => {
    await settled(p, "table");
    assert.equal((await decor(p, "table"))[0].frame, 0, "bare boards");
    await until(p, (s) => document.querySelector(s)?.querySelector('img[data-look="clothRoll"]'), actor("mother"), 15000);
    await until(p, () => T.decor("table")[0].querySelector("img").style.transform !== "translateX(0px)", null, 30000);
    const [table] = await decor(p, "table"), m = await who(p, "mother");
    assert.equal(table.frame, 1, "the cloth is on");
    assert.equal(m.card, table.card);
    assert.ok(!m.wears.includes("clothRoll"), "laid down");
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true }), timeout: 60000 });

  h.test("afternoon rain: covers and held umbrellas at the table and the grill, the neighbour under one, no ball game", async (p) => {
    await settled(p, "table", "grill");
    assert.equal((await decor(p, "table"))[0].frame, 0, "the wet table");
    await standing(p, "neighbour");
    assert.ok((await who(p, "neighbour")).wears.includes("umbrella"));
    await until(p, (s) => !document.querySelector(s), actor("neighbour"), 20000);
    await p.evaluate(() => T.sleep(2500));
    assert.equal(await p.$(actor("boy")), null);
    assert.equal(await p.$(actor("ball")), null);
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 60000 });

  h.test("on a phone: the table and the grill on cards, whole on the screen", async (p) => {
    await settled(p, "table", "grill");
    for (const id of ["table", "grill"]) {
      const [d] = await decor(p, id);
      assert.ok(d.card >= 0 && d.l >= 0 && d.r <= 390, `${id}: ${JSON.stringify(d)}`);
    }
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "afternoon"), timeout: 60000 });

  for (const [phase, key] of [["afternoon", "table"], ["dusk", "reading"], ["morning", "stones"]]) {
    h.test(`a narrow layout, ${phase}: no card is wide enough, so the ${key} stands on the bottom edge`, async (p) => {
      await until(p, (s) => document.querySelector(s), actor(key), 15000);
      const r = await p.evaluate((s) => { const e = document.querySelector(s), r = __rect(e); return { l: r.left, r: r.right, t: r.top, b: r.bottom, fixed: e.hasAttribute("data-sf-fixed"), h: innerHeight }; }, actor(key));
      assert.ok(r.fixed && r.l >= 0 && r.r <= 390 && r.b <= r.h && r.b > r.h - 6, JSON.stringify(r));
      assert.equal(await p.evaluate((id) => T.decor(id).length, key), 0);
    }, { mode: "window", viewport: PHONE, query: { cols: "5", stack: "0" }, cfg: cfg("sunny", phase), timeout: 60000 });
  }
});
