// Slaviq on the mock dashboard: the visit (the line beside the porch, the
// room with the singing and the food), the porch in the morning, the covered
// table in the quiet hours, rain, one usable card (morning and visit), the
// bottom edge without cards, a phone and the real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "slaviq-us";
const cfg = (wx, date = "2027-01-07") => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date, temperature: 2, ...wx } });
const install = (p) => p.evaluate(() => {
  const all = (s) => [...document.querySelectorAll(`#skyfolk-show ${s}`)];
  window.__seen = (name) => all(`[data-sf-actor="${name}"]`).filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.9 && r.left >= 0 && r.right <= innerWidth && r.bottom > 0;
  });
  window.__frame = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  window.__look = (name, look) => __seen(name).flatMap((a) => [...a.querySelectorAll(`[data-look="${look}"]`)]);
  window.__shownLook = (name, look) => __look(name, look).filter((e) => getComputedStyle(e).visibility !== "hidden").length;
  window.__body = (name) => __seen(name).map((a) => __frame(a.querySelector("img.st")))[0];
  window.__box = (id) => T.decor(id)[0];
  // the frame shown: the top layer (a change fades in over the old one)
  window.__pic = (id) => __frame([...__box(id).querySelectorAll("img")].at(-1));
  window.__line = ["bearer", "woman", "kid", "man"];
  window.__inRoom = () => [...__line, "host"].every((n) => __seen(n).length && __seen(n)[0].hasAttribute("data-sf-indoor"));
  // the pairs of figures whose boxes meet
  window.__meet = () => {
    const f = [...__line, "host"].flatMap((n) => __seen(n).map((a) => ({ n, r: __rect(a) })));
    return f.flatMap((a, i) => f.slice(i + 1).filter((b) => a.r.left < b.r.right - 1 && b.r.left < a.r.right - 1 && Math.abs(a.r.bottom - b.r.bottom) < 20).map((b) => `${a.n}/${b.n}`));
  };
});

// One usable card: two full-width tiles, the second narrowed below what the
// porch needs, then the windows started afresh on the new layout.
const ONE = { tiles: "2", cols: "1", sections: "1", stack: "0", gap: "90" };
const oneCard = async (p) => {
  await p.evaluate(() => { sfTest.SHOW.stop(); mock.tiles[1].style.width = "120px"; });
  await until(p, () => sfTest.DECOR.state === "shown" && sfTest.DECOR.cards.length === 2 && sfTest.DECOR.cards[1].width < 200, null, 20000);
  await p.evaluate(() => sfTest.SHOW.arm(0));
};

describe("Slaviq", () => {
  h.test("the visit: the star turns, the line comes into the room, sings, is fed and leaves", async (p) => {
    await install(p);
    await until(p, () => __seen("bearer").length && __look("bearer", "star").length === 1, null, 20000);
    const first = await p.evaluate(() => __frame(__look("bearer", "star")[0].querySelector("img")));
    await until(p, (f) => __look("bearer", "star").some((e) => __frame(e.querySelector("img")) !== f), first, 5000);
    await until(p, () => __inRoom(), null, 40000);
    assert.equal(await p.evaluate(() => __pic("slaviq-porch") % 2), 0, "the star is not at the porch while it is carried");
    assert.deepEqual(await p.evaluate(() => __meet()), []);
    assert.equal(await p.evaluate(() => {
      const r = __rect(__box("slaviq-room"));
      return [...__line, "host"].every((n) => { const q = __rect(__seen(n)[0]); return q.left >= r.left - 1 && q.right <= r.right + 1; });
    }), true, "all inside the room's box");
    await until(p, () => __body("woman") === 6, null, 10000);
    // a note rises beside a singer's head
    await until(p, () => [...document.querySelectorAll("#skyfolk-show .sq-note")].some((n) => {
      const r = __rect(n);
      return __line.some((k) => __seen(k).some((f) => { const q = __rect(f); return r.right > q.left - 20 && r.left < q.right + 20 && r.bottom > q.top - 20 && r.top < q.top + 30; }));
    }), null, 10000);
    assert.equal(await p.evaluate(() => __body("host")), 5, "standing while they sing, no broom");
    await until(p, () => __body("host") === 4, null, 20000);
    await until(p, () => ["woman", "kid", "man"].every((n) => __look(n, "treat").length === 1), null, 20000);
    await until(p, () => !__seen("man").length, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 150000 });

  h.test("the morning: the star rests at the porch, the woman of the house is alone, the table is being laid", async (p) => {
    await install(p);
    await until(p, () => __seen("host").length, null, 20000);
    assert.equal(await p.evaluate(() => __pic("slaviq-porch") % 2), 1);
    assert.equal(await p.evaluate(() => Math.floor(__pic("slaviq-room") / 2)), 1);
    await until(p, () => [6, 8].includes(__body("host")), null, 20000);
    assert.equal(await p.evaluate(() => __line.some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`))), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the small hours: the covered table and the resting star, the woman of the house alone", async (p) => {
    await install(p);
    await until(p, () => __seen("host").length, null, 20000);
    assert.equal(await p.evaluate(() => __pic("slaviq-porch") % 2), 1);
    assert.equal(await p.evaluate(() => Math.floor(__pic("slaviq-room") / 2)), 0);
    await until(p, () => __body("host") === 7, null, 20000);
    assert.equal(await p.evaluate(() => __line.some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`))), false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("rain: umbrellas outdoors, none for the bearer, put away in the room", async (p) => {
    await install(p);
    await until(p, () => ["woman", "kid", "man"].every((n) => __shownLook(n, "umbrella") === 1), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="bearer"] [data-look="umbrella"]').length), 0);
    await until(p, () => __inRoom(), null, 40000);
    assert.deepEqual(await p.evaluate(() => ["woman", "kid", "man"].map((n) => __shownLook(n, "umbrella"))), [0, 0, 0]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 100000 });

  h.test("wind: the tinsel tails stream out of doors and hang in the room", async (p) => {
    await install(p);
    // the bearer's tails frame, or null; out: true out of doors, false in the room
    await p.evaluate(() => { window.__tails = (out) => { const b = __seen("bearer")[0]; return b && b.hasAttribute("data-sf-indoor") !== out ? __frame(b.querySelector('[data-look="tails"] img')) : null; }; });
    await until(p, () => __tails(true) != null, null, 20000);
    assert.equal(await p.evaluate(() => __tails(true)), 2, "streaming beside the porch");
    await until(p, () => __inRoom(), null, 40000);
    assert.equal(await p.evaluate(() => __tails(false)), 0, "hanging in the room");
    await until(p, () => __tails(true) != null, null, 30000);
    assert.equal(await p.evaluate(() => __tails(true)), 2, "streaming again once it leaves");
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("a phone: the visit on the cards, apart from each other", async (p) => {
    await install(p);
    await until(p, () => __seen("bearer").length && __seen("host").length, null, 30000);
    await until(p, () => __body("host") === 4, null, 60000);
    assert.deepEqual(await p.evaluate(() => __meet()), []);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("no cards: the porch, the table and the figures on the bottom edge, apart", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('#skyfolk-show [data-sq="porch"]') && document.querySelector('#skyfolk-show [data-sq="table"]'), null, 30000);
    await until(p, () => __body("host") === 4, null, 60000);
    assert.equal(await p.evaluate(() => [...__line, "host"].every((n) => __seen(n).length && Math.abs(__rect(__seen(n)[0]).bottom - innerHeight) <= 6)), true);
    assert.deepEqual(await p.evaluate(() => __meet()), []);
    assert.equal(await p.evaluate(() => T.decor("slaviq-porch").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 100000 });

  h.test("one usable card: porch and room apart on it, the line and the woman of the house in the room, indoors", async (p) => {
    await install(p);
    await oneCard(p);
    await until(p, () => __box("slaviq-porch") && __box("slaviq-room") && __seen("host").length, null, 30000);
    assert.equal(await p.evaluate(() => {
      const a = __rect(__box("slaviq-porch")), b = __rect(__box("slaviq-room"));
      return a.right + 2 <= b.left || b.right + 2 <= a.left;
    }), true, "the porch and the room apart");
    assert.equal(await p.evaluate(() => __shownLook("host", "snow")), 0, "no snow on her in the room");
    await until(p, () => __seen("bearer").length, null, 30000);
    assert.equal(await p.evaluate(() => __shownLook("bearer", "snow")), 0, "the line drops into the room indoors");
    await until(p, () => __inRoom(), null, 40000);
    assert.equal(await p.evaluate(() => {
      const r = __rect(__box("slaviq-room"));
      return [...__line, "host"].every((n) => { const q = __rect(__seen(n)[0]); return q.left >= r.left - 1 && q.right <= r.right + 1; });
    }), true, "all inside the room's box");
    assert.equal(await p.evaluate(() => {
      const r = __rect(__box("slaviq-porch"));
      return [...__line, "host"].some((n) => __seen(n).some((a) => { const q = __rect(a); return q.right > r.left && q.left < r.right; }));
    }), false, "nobody on the porch");
    assert.deepEqual(await p.evaluate(() => __meet()), []);
    assert.deepEqual(await p.evaluate(() => [...__line, "host"].map((n) => __shownLook(n, "snow"))), [0, 0, 0, 0, 0], "nothing for the weather in the room");
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", temperature: -12 }), query: ONE, timeout: 100000 });

  h.test("one usable card, the morning: she sweeps in the room with nothing on for the snow", async (p) => {
    await install(p);
    await oneCard(p);
    await until(p, () => __seen("host").length, null, 30000);
    assert.equal(await p.evaluate(() => __shownLook("host", "snow")), 0);
    await until(p, () => [6, 8].includes(__body("host")), null, 20000);
    assert.equal(await p.evaluate(() => __shownLook("host", "snow")), 0);
    assert.equal(await p.evaluate(() => { const r = __rect(__box("slaviq-room")), q = __rect(__seen("host")[0]); return q.left >= r.left - 1 && q.right <= r.right + 1; }), true, "in the room");
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -9 }), query: ONE, timeout: 90000 });

  h.test("on its real dates, 9 January 2027 plays", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "slaviq-us", null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().dayIndex), 2);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-09", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
