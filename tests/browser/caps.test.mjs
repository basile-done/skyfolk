// Snow caps: on every card top while the season asks for them (Christmas in
// snow), following card size/position changes, the viewport, the weather.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "./lib/browser.mjs";
import { XMAS, SOON, LATER, until, frames, capsSettled } from "./lib/helpers.mjs";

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
    // Seen as each cap is drawn (init below), not when a poll gets to it: on a
    // slow machine the build-up could be over by then.
    await until(p, () => window.__capGrow.length > 0);
    const first = await p.evaluate(() => window.__capGrow);
    assert.ok(first.every((n) => n > 0), `build-up plays on every cap drawn first (${first})`);
    await capsSettled(p);
    await p.evaluate(() => { scroller().scrollTop += 100; });
    await until(p, () => T.capOpacity() < 0.05);
    await capsSettled(p);
    assert.equal(await p.evaluate(() => [...T.capsEl().querySelectorAll("svg")].filter((s) => s.getAnimations().length).length), 0);
  }, {
    mode: "inner", cfg: XMAS,
    // Record, for each cap of the first build, its animations right after it
    // was drawn (a mutation record is delivered at the end of the drawing task).
    init: () => {
      window.__capGrow = [];
      let done = false;
      new MutationObserver((recs) => {
        if (done) return;
        for (const r of recs) for (const n of r.addedNodes) {
          if (n.nodeType !== 1) continue;
          for (const svg of [n, ...n.querySelectorAll("svg")]) if (svg.localName === "svg" && svg.closest('#skyfolk-decor [data-sf-decor="snow-caps"]')) window.__capGrow.push(svg.getAnimations().length);
        }
        if (window.__capGrow.length) done = true;
      }).observe(document, { childList: true, subtree: true });
    },
  });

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
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {}); // may be over before a poll sees it
    await capsSettled(p);
  }, { mode: "inner", cfg: XMAS });

  h.test("a card moves without resizing: caught by the 4 s check", async (p) => {
    await capsSettled(p);
    // No show: a pass re-measures too (DECOR.forPass), so only the periodic
    // check can catch the move. The caps stay without a show.
    await p.evaluate(() => { sfTest.SHOW.FIRST = 1e9; sfTest.SHOW.stop(); });
    // moved and seen out of place in one go (a check between the two would hide it)
    const moved = await p.evaluate(() => { const t = mock.tiles[2]; t.style.transform = "translateY(40px)"; return !T.match().ok; });
    assert.ok(moved, "the caps are off the moved card until a check");
    assert.equal(await p.evaluate(() => !!T.capsEl()), true, "caps outlive the stopped show");
    await until(p, () => T.match().ok && T.capOpacity() > 0.99, null, LATER);
  }, { mode: "inner", cfg: XMAS });

  h.test("viewport resize: caps re-measured", async (p) => {
    await capsSettled(p);
    await p.setViewportSize({ width: 900, height: 700 });
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {}); // may be over before a poll sees it
    await capsSettled(p);
    await p.setViewportSize({ width: 390, height: 800 });
    await until(p, () => T.capOpacity() < 0.99, null, 3000).catch(() => {}); // may be over before a poll sees it
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS });

  h.test("weather away from snow: caps fade out, element and listeners removed; rain: no caps (puddles instead); snow again: back", async (p) => {
    await capsSettled(p);
    const on = await p.evaluate(() => __count_by("caps"));
    assert.ok(on >= 4, `caps listen on the card's ancestors + window (${on})`);
    await p.evaluate(() => wb.setPreview({ condition: "sunny" }));
    await until(p, () => !T.capsEl(), null, SOON);
    assert.equal(await p.evaluate(() => __count_by("caps")), 0);
    await p.evaluate(() => wb.setPreview({ condition: "rainy" }));
    await until(p, () => wb._sc && wb._sc.condition === "rainy");
    await frames(p);
    assert.equal(await p.evaluate(() => T.caps().length), 0, "no caps in rain");
    await until(p, () => T.puddles().length > 0, null, SOON); // forced rain: full puddles instead
    await p.evaluate(() => wb.clearPreview());
    await capsSettled(p);
    assert.equal(await p.evaluate(() => __count_by("caps")), on);
  }, { mode: "inner", cfg: XMAS });

  h.test("live weather change (no preview) switches the caps too", async (p) => {
    await capsSettled(p);
    await p.evaluate(() => mock.setWeather("cloudy"));
    await until(p, () => !T.capsEl(), null, SOON);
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
