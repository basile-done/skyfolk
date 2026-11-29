// Snow caps: on every card top while the season asks for them (Christmas in
// snow), following card size/position changes, the viewport, the weather.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, until, capsSettled } from "./lib/helpers.mjs";

const h = harness();

describe("snow caps", () => {
  for (const mode of ["inner", "window"]) for (const viewport of [DESKTOP, PHONE]) {
    h.test(`${mode} ${viewport.width} px: a cap on every visible card top, none elsewhere`, async (p) => {
      await capsSettled(p);
      const m = await p.evaluate(() => T.match());
      assert.ok(m.cards >= (viewport.width > 500 ? 20 : 4), `${m.cards} cards in view`);
      assert.equal(m.caps, m.cards);
    }, { mode, viewport, cfg: XMAS });
  }

  h.test("the stack's outer ha-card has no cap; its inner tiles do", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(() => {
      const outer = T.deepAll((n) => n.localName === "hui-vertical-stack-card")[0].shadowRoot.querySelector("ha-card");
      const o = __rect(outer), inner = [...outer.querySelectorAll("hui-tile-card")].map((t) => __rect(t.shadowRoot.querySelector("ha-card")));
      const caps = T.caps(), at = (b) => caps.some((c) => Math.abs(c.l - (b.left + 3)) < 1.5 && Math.abs(c.b - (b.top + 3)) < 1.5);
      return { outer: at(o), inner: inner.map(at) };
    });
    assert.deepEqual(r, { outer: false, inner: [true, true] });
  }, { mode: "window", cfg: XMAS });

  h.test("first appearance grows the caps in; later rebuilds do not", async (p) => {
    await until(p, () => T.capsEl() && T.capsEl().querySelector("svg"));
    assert.ok(await p.evaluate(() => T.capsEl().querySelector("svg").getAnimations().length > 0), "build-up plays");
    await capsSettled(p);
    await p.evaluate(() => { scroller().scrollTop += 100; });
    await until(p, () => T.capOpacity() < 0.05);
    await capsSettled(p);
    assert.equal(await p.evaluate(() => [...T.capsEl().querySelectorAll("svg")].filter((s) => s.getAnimations().length).length), 0);
  }, { mode: "inner", cfg: XMAS });

  // The outline is seeded by the card's rounded left and width, so cards in
  // the same column with the same width share an outline (by design: it
  // stays put through re-measuring); cards at another left or width differ.
  h.test("the same card keeps the same snow outline; cards at another left or width differ", async (p) => {
    await capsSettled(p);
    const a = await p.evaluate(() => T.caps().map((c) => [Math.round(c.l), Math.round(c.b), c.d]));
    await p.evaluate(() => { scroller().scrollTop += 60; });
    await until(p, () => T.capOpacity() < 0.05);
    await capsSettled(p);
    await p.evaluate(() => { scroller().scrollTop -= 60; });
    await until(p, () => T.capOpacity() < 0.05);
    await capsSettled(p);
    const b = await p.evaluate(() => T.caps().map((c) => [Math.round(c.l), Math.round(c.b), c.d]));
    assert.deepEqual(b, a, "rebuilt at the same offset: identical outlines");
    const groups = new Map(); // "left,width" -> outlines
    for (const [l, , d] of a) { const w = /L(\d+) [\d.]+L\1 13Z$/.exec(d)[1], k = `${l},${w}`; (groups.get(k) || groups.set(k, []).get(k)).push(d); }
    for (const [k, ds] of groups) assert.equal(new Set(ds).size, 1, `same left and width (${k}): same outline`);
    const firsts = [...groups.values()].map((ds) => ds[0]);
    assert.ok(groups.size >= 4, `${groups.size} distinct columns/widths`);
    assert.equal(new Set(firsts).size, firsts.length, "another left or width: another outline");
  }, { mode: "inner", cfg: XMAS });

  h.test("a card grows without a scroll: the caps follow", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => { const t = mock.tile(1); t.style.height = (parseFloat(getComputedStyle(t).height) + 60) + "px"; });
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {});
    await capsSettled(p);
  }, { mode: "inner", cfg: XMAS });

  h.test("a card moves without resizing: caught by the 4 s check", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => { const t = mock.tiles[2]; t.style.transform = "translateY(40px)"; });
    await until(p, () => !T.match().ok, null, 1000);
    await until(p, () => T.match().ok && T.capOpacity() > 0.99, null, 7000);
  }, { mode: "inner", cfg: XMAS });

  h.test("viewport resize: caps re-measured", async (p) => {
    await capsSettled(p);
    await p.setViewportSize({ width: 900, height: 700 });
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {});
    await capsSettled(p);
    await p.setViewportSize({ width: 390, height: 800 });
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {});
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS });

  h.test("weather away from snow: caps fade out, element and listeners removed; snow again: back", async (p) => {
    await capsSettled(p);
    const on = await p.evaluate(() => __count_by("caps"));
    assert.ok(on >= 4, `caps listen on the card's ancestors + window (${on})`);
    await p.evaluate(() => wb.setPreview({ condition: "sunny" }));
    await until(p, () => !T.capsEl(), null, 2000);
    assert.equal(await p.evaluate(() => __count_by("caps")), 0);
    await p.evaluate(() => wb.setPreview({ condition: "rainy" }));
    await p.waitForTimeout(300);
    assert.equal(await p.evaluate(() => !!T.capsEl()), false, "no caps in rain");
    await p.evaluate(() => wb.clearPreview());
    await capsSettled(p);
    assert.equal(await p.evaluate(() => __count_by("caps")), on);
  }, { mode: "inner", cfg: XMAS });

  h.test("live weather change (no preview) switches the caps too", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => mock.setWeather("cloudy"));
    await until(p, () => !T.capsEl(), null, 2000);
    await p.evaluate(() => mock.setWeather("snowy"));
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS });

  h.test("caps never take taps", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(() => {
      const c = T.caps()[3], hit = document.elementFromPoint(c.l + 20, c.b - 4);
      return { pe: getComputedStyle(T.capsEl()).pointerEvents, overlay: !!(hit && hit.closest && hit.closest("#skyfolk-decor,#skyfolk-show")), z: getComputedStyle(T.capsEl()).zIndex };
    });
    assert.deepEqual(r, { pe: "none", overlay: false, z: "5" });
  }, { mode: "window", cfg: XMAS });
});
