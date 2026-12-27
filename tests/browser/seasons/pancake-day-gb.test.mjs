// Pancake Day on the mock dashboard: the eggs and the whisk at dawn, the bell
// and then the batter, the race at noon, the race and then the long rope in the
// afternoon, the toss at dusk and the empty pan after it, the night before in
// the small hours, freezing (and a scroll right after the slip), heat, rain,
// snow, a storm, a change of weather, every scene clear of the words on all
// three demos at both widths and at the bottom of a page without cards, the
// real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pancake-day-gb";
const cfg = (preview) => ({ ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2027-02-09", condition: "sunny", temperature: 9, ...preview } });
const opts = (preview, extra = {}) => ({ mode: "window", cfg: cfg(preview), timeout: 150000, ...extra });
const decor = (p, id, timeout = 60000) => until(p, (id) => T.decor(id).length === 1, id, timeout);

describe("Pancake Day", () => {
  h.test("at dusk the pancake leaves the pan, climbs high over it and comes down", async (p) => {
    await decor(p, "toss");
    await until(p, () => {
      const box = T.decor("toss")[0], cake = box.querySelector('[data-p="cake"]'), pan = box.querySelector('[data-p="pan"]');
      return cake.dataset.air === "1" && pan.getBoundingClientRect().top - cake.getBoundingClientRect().bottom > 12;
    }, null, 40000);
    await until(p, () => {
      const box = T.decor("toss")[0], cake = box.querySelector('[data-p="cake"]'), pan = box.querySelector('[data-p="pan"]');
      return cake.dataset.air === "" && Math.abs(cake.getBoundingClientRect().top - pan.getBoundingClientRect().top) < 12;
    }, null, 20000);
  }, opts({ phase: "dusk" }));

  h.test("at dawn the eggs go into the jug and the batter rises in it", async (p) => {
    await decor(p, "batter");
    const level = () => { const el = T.decor("batter")[0].querySelector('[data-p="jug"] img'), m = new DOMMatrixReadOnly(getComputedStyle(el).transform); return Math.round(-m.m41 / el.parentNode.offsetWidth); };
    await until(p, `(${level})() === 0`, null, 20000);
    await until(p, `(${level})() === 3`, null, 60000);
    // the cook steps back: the whisk fades out of the hand
    await until(p, () => { const o = +getComputedStyle(T.decor("batter")[0].querySelector('[data-p="whisk"]')).opacity; return o > 0.05 && o < 0.95; }, null, 30000);
  }, opts({ phase: "dawn" }));

  h.test("each egg fades away over the jug, which holds the yolks by then", async (p) => {
    await decor(p, "batter");
    const r = await p.evaluate(async () => {
      const q = (k) => T.decor("batter")[0].querySelector(`[data-p="${k}"]`);
      const jug = () => Math.round(-new DOMMatrixReadOnly(getComputedStyle(q("jug").querySelector("img")).transform).m41 / q("jug").offsetWidth);
      const seen = [0, 0], t0 = performance.now();
      while (performance.now() - t0 < 30000 && !(+getComputedStyle(q("egg1")).opacity === 0)) {
        for (let i = 0; i < 2; i++) { const o = +getComputedStyle(q(`egg${i}`)).opacity; if (o > 0.05 && o < 0.95 && jug() === 1) seen[i]++; }
        await new Promise((r) => requestAnimationFrame(r));
      }
      return seen;
    });
    assert.ok(r.every((n) => n > 1), `each egg seen part way, the yolks in the jug: ${r}`);
  }, opts({ phase: "dawn" }, { query: { demo: "home" }, viewport: PHONE }));

  h.test("the bell's sound marks come up at the belfry opening, one to each side, and bulge the way they go", async (p) => {
    await decor(p, "bell");
    const r = await p.evaluate(async () => {
      const box = () => T.decor("bell")[0], q = (k) => box().querySelector(`[data-p="${k}"]`);
      const marks = [[], []], was = [false, false], t0 = performance.now();
      while (performance.now() - t0 < 30000 && marks.some((m) => m.length < 5)) {
        // the belfry opening, px in the scene: art 7-18 across, 15-23 down
        const s = q("scene").getBoundingClientRect(), hole = { l: 14, r: 38, t: 30, b: 48 };
        for (let i = 0; i < 2; i++) {
          const el = q(`ring${i}`), on = el.style.opacity === "1";
          // the arc is four of the mark's six columns, mirrored with the drawing
          const flip = el.firstElementChild.style.transform === "scaleX(-1)", e = el.getBoundingClientRect();
          const a = { l: e.left - s.left + (flip ? 4 : 0), t: e.top - s.top, b: e.bottom - s.top };
          a.r = a.l + 8;
          if (on && !was[i]) marks[i].push({ flip, meets: a.r > hole.l && a.l < hole.r && a.b > hole.t && a.t < hole.b, side: Math.sign((a.l + a.r) / 2 - (hole.l + hole.r) / 2), from: a.l, moved: 0 });
          const m = marks[i][marks[i].length - 1];
          if (on) {
            m.moved = a.l - m.from;
            m.inside = (m.inside ?? true) && a.l >= 0 && a.r <= s.width;
            // the right one passes above the ringer's raised hands
            if (flip) m.above = (m.above ?? true) && a.b <= q("ringer").getBoundingClientRect().top - s.top + 6;
          }
          was[i] = on;
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
      // the first may come up part way through its flight, the last may be cut short
      return marks.map((m) => m.slice(1, 4));
    });
    assert.deepEqual(r.map((m) => m.length), [3, 3]);
    assert.deepEqual(r.map((m) => [...new Set(m.map((x) => x.side))]), [[-1], [1]], "one to the left, one to the right");
    for (const m of r.flat()) {
      assert.ok(m.meets, `comes up at the opening: ${JSON.stringify(m)}`);
      assert.ok(m.moved * m.side > 1, `goes away from the bell: ${JSON.stringify(m)}`);
      assert.equal(m.flip, m.side > 0, "bulges the way it goes");
      assert.ok(m.inside && m.above !== false, `inside the scene, clear of the ringer: ${JSON.stringify(m)}`);
    }
  }, opts({ phase: "morning", condition: "fog" }, { query: { demo: "home" }, viewport: PHONE }));

  h.test("in the morning the bell swings in its tower, the batter follows, then the bell again", async (p) => {
    await decor(p, "bell");
    await until(p, () => T.decor("bell")[0]?.dataset.swing === "0", null, 30000);
    await until(p, () => T.decor("bell")[0]?.dataset.swing === "4", null, 30000);
    await decor(p, "batter", 90000);
    await decor(p, "bell", 90000);
  }, opts({ phase: "morning" }));

  h.test("at noon several runners cross, each with a pancake that goes up from the pan", async (p) => {
    await until(p, () => {
      const r = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]')];
      return r.length >= 3 && r.every((a) => a.querySelector('[data-look="cake"]')) && r.some((a) => a.querySelector('[data-look="cake"]').dataset.up === "1");
    }, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("rope").length), 0);
  }, opts({ phase: "afternoon", noon: true }));

  h.test("in the afternoon the race is run, then ten jump the rope with their feet off the ground as it passes under", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]').length >= 3, null, 40000);
    await decor(p, "rope", 90000);
    const read = (lift) => until(p, (lift) => {
      const box = T.decor("rope")[0];
      if (!box || box.dataset.lift !== lift) return false;
      const ground = box.querySelector('[data-p="left"]').getBoundingClientRect().bottom;
      const feet = [...box.querySelectorAll('[data-p^="j"]')].map((j) => ground - j.getBoundingClientRect().bottom);
      const rope = box.querySelector('[data-p="front"]');
      return { feet, k: box.dataset.k, front: +getComputedStyle(rope).opacity };
    }, lift, 30000).then((r) => r.jsonValue());
    assert.equal(await p.evaluate(() => +getComputedStyle(T.decor("rope")[0].querySelector('[data-p="shine0"]')).opacity), 0, "no lamp is lit on a sunny afternoon");
    const up = await read("5");
    assert.equal(up.k, "0", "the rope is at its lowest");
    assert.equal(up.front, 1);
    assert.equal(up.feet.length, 10);
    assert.ok(up.feet.every((f) => f > 6), `all off the ground: ${up.feet}`);
    const down = await read("0");
    assert.ok(down.feet.every((f) => Math.abs(f) < 3), `all landed: ${down.feet}`);
    const over = await until(p, () => {
      const box = T.decor("rope")[0], on = (n) => +getComputedStyle(box.querySelector(`[data-p="${n}"]`)).opacity;
      return box.dataset.k === "4" && { front: on("front"), back: on("back") };
    }, null, 30000).then((r) => r.jsonValue());
    assert.deepEqual(over, { front: 0, back: 1 }, "raised, the rope is behind the row, never across a face");
  }, opts({ phase: "afternoon" }));

  h.test("in the small hours someone sleeps at the table by the eggs and the flour, little marks rising", async (p) => {
    await decor(p, "eve");
    await until(p, () => [...T.decor("eve")[0].querySelectorAll('[data-p^="z"]')].some((z) => +getComputedStyle(z).opacity === 1), null, 30000);
    assert.deepEqual(await p.evaluate(() => ["flour", "egg0", "egg1", "lemon", "pan"].map((k) => !!T.decor("eve")[0].querySelector(`[data-p="${k}"]`))), [true, true, true, true, false], "nothing fried yet");
  }, opts({ phase: "night", condition: "clear-night", rising: true }));

  h.test("in the evening the pancake is tossed and eaten from the pan with a fork, then the empty pan takes its place", async (p) => {
    await decor(p, "toss");
    // each piece eaten leaves less in the pan, the child beside it
    const left = (k) => until(p, (k) => {
      const box = T.decor("toss")[0], q = (n) => box.querySelector(`[data-p="${n}"]`), img = q("cake").querySelector("img");
      const child = q("child").getBoundingClientRect(), pan = q("pan").getBoundingClientRect();
      return img.width === q("cake").offsetWidth * 3 && Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / q("cake").offsetWidth) === k && child.left < pan.right;
    }, k, 60000);
    await left(1);
    await left(2);
    await decor(p, "empty", 60000);
    await until(p, () => T.decor("toss").length === 0, null, 20000);
    assert.equal(await p.evaluate(() => !!T.decor("empty")[0].querySelector('[data-p="pan"]')), true);
  }, opts({ phase: "night", condition: "clear-night", rising: false }));

  h.test("when it is freezing one runner slips, and the pancake falls from the pan to the ground", async (p) => {
    const fall = await until(p, () => {
      const el = document.querySelector("#skyfolk-show [data-fallen]");
      if (!el) return false;
      const w = (window.__fall = window.__fall || []);
      w.push(el.getBoundingClientRect().top);
      return w.length > 1 && w[w.length - 1] - w[0] > 6 && w;
    }, null, 60000).then((r) => r.jsonValue());
    assert.ok(fall[fall.length - 1] > fall[0]);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fallen]").length), 1, "one of them only");
  }, opts({ phase: "afternoon", noon: true, temperature: -4 }));

  h.test("a scroll right after the slip takes the fallen pancake away with the runners", async (p) => {
    const left = await p.evaluate(async () => {
      const q = (s) => [...document.querySelectorAll(`#skyfolk-show ${s}`)];
      if (!(await T.until(() => q("[data-fallen]").length, 60000))) return "no slip";
      await T.scrollBy(120);
      if (!(await T.until(() => !q('[data-sf-actor="runner"]').length, 20000, 10))) return "the runners stayed";
      return q("[data-fallen]").length;
    });
    assert.equal(left, 0);
  }, opts({ phase: "afternoon", noon: true, temperature: -4 }, { viewport: PHONE }));

  for (const [look, what, pv] of [["shades", "dark glasses in the heat", { temperature: 33 }], ["snow", "snow on their heads", { condition: "snowy", temperature: -2 }]]) {
    h.test(`the runners have ${what}`, async (p) => {
      await until(p, (look) => { const r = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]')]; return r.length >= 3 && r.every((a) => a.querySelector(`[data-look="${look}"]`)); }, look, 40000);
    }, opts({ phase: "afternoon", noon: true, ...pv }));
  }

  h.test("in a storm the rope is bowed and takes longer for a turn", async (p) => {
    await decor(p, "rope", 90000);
    const r = await p.evaluate(async () => {
      const box = () => T.decor("rope")[0], front = () => { const el = box().querySelector('[data-p="front"]'); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(el.querySelector("img")).transform).m41 / el.offsetWidth); };
      const step = () => { const k = box().dataset.k; return T.until(() => box() && box().dataset.k !== k, 10000, 5); };
      if (!(await T.until(() => box().dataset.k === "2", 20000, 5))) return null;
      const bowed = front(), t0 = performance.now();
      for (let i = 0; i < 8; i++) if (!(await step())) return null;
      return { bowed, ms: performance.now() - t0 };
    });
    assert.ok(r, "the rope turns");
    assert.ok(r.bowed >= 8, `the bowed set: frame ${r.bowed}`);
    assert.ok(r.ms > 1150, `8 steps in ${Math.round(r.ms)} ms (1000 in calm weather)`);
  }, opts({ phase: "afternoon", condition: "lightning-rainy" }));

  h.test("once a date the pancake lands on the floor: remembered as it leaves the pan", async (p) => {
    await decor(p, "toss");
    const mark = () => Object.values(wb).some((v) => v && v.st && v.st.dropped === true);
    await until(p, `(${mark})() && T.decor("toss")[0].querySelector('[data-p="cake"]').dataset.air === "1"`, null, 40000);
    await until(p, () => { const q = (k) => T.decor("toss")[0].querySelector(`[data-p="${k}"]`).getBoundingClientRect(); return q("cake").top > q("pan").bottom; }, null, 20000);
  }, opts({ phase: "dusk" }));

  h.test("in the rain the ringer's hood is up, and the church doorway is dark", async (p) => {
    const on = (k) => +getComputedStyle(T.decor("bell")[0].querySelector(`[data-p="${k}"]`)).opacity;
    await decor(p, "bell");
    await until(p, `(${on})("hood") === 1 && (${on})("door") === 0`, null, 20000);
  }, opts({ phase: "morning", condition: "rainy" }));

  h.test("in the fog the church doorway is lit, and no hood is up", async (p) => {
    const on = (k) => +getComputedStyle(T.decor("bell")[0].querySelector(`[data-p="${k}"]`)).opacity;
    await decor(p, "bell");
    await until(p, `(${on})("hood") === 0 && (${on})("door") === 1`, null, 20000);
  }, opts({ phase: "morning", condition: "fog" }));

  h.test("the rope from a hot afternoon to snow and wind: the glasses go, the caps come, by fades and never at once", async (p) => {
    await decor(p, "rope", 90000);
    const on = (k) => +getComputedStyle(T.decor("rope")[0].querySelector(`[data-p="${k}"]`)).opacity;
    await until(p, `(${on})("h0") === 1 && (${on})("s0") === 0`, null, 20000);
    const steps = await p.evaluate(async () => {
      const box = T.decor("rope")[0], names = ["h0", "s0", "white0"], between = [0, 0, 0], t0 = performance.now();
      const read = (k) => +getComputedStyle(box.querySelector(`[data-p="${k}"]`)).opacity;
      wb.setPreview({ date: "2027-02-09", phase: "afternoon", condition: "snowy", temperature: 33 });
      while (performance.now() - t0 < 60000 && !(read("h0") === 0 && read("s0") === 1 && read("white0") === 1)) {
        names.forEach((k, i) => { const v = read(k); if (v > 0.05 && v < 0.95) between[i]++; });
        await new Promise((r) => requestAnimationFrame(r));
      }
      return { between, end: names.map(read) };
    });
    assert.deepEqual(steps.end, [0, 1, 1]);
    assert.ok(steps.between.every((n) => n > 1), `each seen part way: ${steps.between}`);
  }, opts({ phase: "afternoon", temperature: 33 }));

  h.test("in an afternoon fog the lamps on the seafront are lit", async (p) => {
    await decor(p, "rope", 90000);
    await until(p, () => +getComputedStyle(T.decor("rope")[0].querySelector('[data-p="shine0"]')).opacity > 0.4, null, 20000);
  }, opts({ phase: "afternoon", condition: "fog" }));

  h.test("on a phone the toss stands inside the screen", async (p) => {
    await decor(p, "toss");
    const r = await p.evaluate(() => { const r = T.decor("toss")[0].getBoundingClientRect(); return { l: r.left, r: r.right, w: innerWidth }; });
    assert.ok(r.l >= 0 && r.r <= r.w, JSON.stringify(r));
  }, opts({ phase: "dusk" }, { viewport: PHONE }));

  // Every scene of the outside demo stands on view, over no word, icon or
  // button: read from what is drawn, not from the box (a scene may reach over
  // the next card).
  // at: the rect of a scene not on view, else the one of the decoration id.
  const covers = (p, id, at = null) => p.evaluate(([id, at]) => {
    const q = at || T.decor(id)[0].querySelector('[data-p="scene"]').getBoundingClientRect(), out = [];
    const hit = (r, what) => { const x = Math.min(r.right, q.right) - Math.max(r.left, q.left), y = Math.min(r.bottom, q.bottom - 6) - Math.max(r.top, q.top); if (r.width > 1 && r.height > 1 && x > 0.5 && y > 0.5) out.push(`${what} ${Math.round(x)}x${Math.round(y)}`); };
    const look = (root) => {
      for (const e of root.querySelectorAll("*")) {
        if (e.shadowRoot) look(e.shadowRoot);
        if (e.localName === "style" || e.closest("[data-sf-decor], #skyfolk-show")) continue;
        for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(n); hit(g.getBoundingClientRect(), n.textContent.trim()); }
        const r = e.getBoundingClientRect();
        if ((e.localName === "svg" && r.height <= 48) || e.localName === "button") hit(r, e.localName);
      }
    };
    look(document.getElementById("view") || document.body);
    return { out, l: q.left, r: q.right, w: q.width, vw: innerWidth, vh: innerHeight, b: q.bottom, ten: !at && id === "rope" ? T.decor(id)[0].querySelectorAll('[data-p^="j"]').length : null };
  }, [id, at]);
  for (const [size, viewport] of [["1280", null], ["390", PHONE]]) for (const [id, pv] of [["eve", { phase: "night", condition: "clear-night", rising: true }], ["batter", { phase: "dawn" }], ["bell", { phase: "morning" }], ["rope", { phase: "afternoon" }], ["toss", { phase: "dusk" }]]) {
    h.test(`the outside demo at ${size}: ${id} is on view, clear of every word and button`, async (p) => {
      await decor(p, id, 90000);
      const r = await covers(p, id);
      assert.deepEqual(r.out, [], "covers nothing");
      assert.ok(r.l >= 0 && r.r <= r.vw && r.b <= r.vh, JSON.stringify(r));
      if (id === "rope") { assert.equal(r.ten, 10); assert.equal(r.w, viewport ? 180 : 272, viewport ? "the short rope" : "the full scene, over two cards"); }
    }, opts(pv, { query: { demo: "outside" }, ...(viewport ? { viewport } : {}) }));
  }

  // On the other two demos: the place each scene would be given, all in one page.
  const placed = (p, ids) => p.evaluate((ids) => {
    const I = sfTest.season("pancake-day-gb").internals;
    return ids.map((id) => { const { c, D, x, bad } = I.pancakePlace({ owner: wb }, id); return { id, floor: !!c.floor, bad, left: x, right: x + D.w * 2, top: c.top - D.h * 2 + 2, bottom: c.top + 2, width: D.w * 2 }; });
  }, ids);
  const SCENES = ["eve", "batter", "bell", "rope", "toss", "empty"];
  for (const demo of ["home", "gallery"]) for (const [size, viewport] of [["1280", null], ["390", PHONE]]) {
    h.test(`the ${demo} demo at ${size}: every scene has a place on a card, clear of every word and button`, async (p) => {
      await decor(p, "eve");
      for (const at of await placed(p, SCENES)) {
        const r = await covers(p, at.id, at);
        assert.deepEqual([at.floor, at.bad, r.out], [false, 0, []], at.id);
        assert.ok(r.l >= 0 && r.r <= r.vw && r.b <= r.vh + 2, JSON.stringify(at));
      }
    }, opts({ phase: "night", condition: "clear-night", rising: true }, { query: { demo }, ...(viewport ? { viewport } : {}) }));
  }

  h.test("a page of more than 30,000 elements: the show stops reading it, and still finds a place", async (p) => {
    await decor(p, "eve");
    const r = await p.evaluate(() => {
      const I = sfTest.season("pancake-day-gb").internals, few = !!I.drawnNow(wb), many = document.createElement("div");
      many.innerHTML = "<i></i>".repeat(30001);
      wb.parentElement.after(many);
      return { few, many: I.drawnNow(wb), x: I.pancakePlace({ owner: wb }, "toss").x };
    });
    assert.deepEqual([r.few, r.many, Number.isFinite(r.x)], [true, null, true]);
  }, opts({ phase: "night", condition: "clear-night", rising: true }));

  // Without a card to stand on, each time of day keeps its own scene, on the
  // bottom edge of the screen.
  for (const [id, pv, viewport] of [["eve", { phase: "night", condition: "clear-night", rising: true }, PHONE], ["batter", { phase: "dawn" }, null], ["rope", { phase: "afternoon" }, PHONE], ["toss", { phase: "dusk" }, null]]) {
    h.test(`a page without cards: ${id} plays at the bottom of the screen`, async (p) => {
      const r = await until(p, (id) => {
        const el = document.querySelector(`#skyfolk-show [data-sf-fixed="${id}"]`);
        if (!el || +getComputedStyle(el).opacity < 0.99) return false;
        const q = el.getBoundingClientRect();
        return { l: q.left, r: q.right, b: q.bottom, vw: innerWidth, vh: innerHeight };
      }, id, 60000).then((r) => r.jsonValue());
      assert.ok(r.l >= 0 && r.r <= r.vw && Math.abs(r.b - r.vh) <= 2, JSON.stringify(r));
      if (id === "toss") await until(p, () => document.querySelector('#skyfolk-show [data-sf-fixed="toss"] [data-p="cake"]').dataset.air === "1", null, 30000);
    }, opts(pv, { query: { tiles: "0" }, ...(viewport ? { viewport } : {}) }));
  }

  h.test("when the dashboard gets as narrow as a phone, the long rope is drawn anew in its short form", async (p) => {
    const width = (w) => until(p, (w) => { const b = T.decor("rope")[0], q = b && b.querySelector('[data-p="scene"]').getBoundingClientRect(); return q && q.width === w && q.left >= 0 && q.right <= innerWidth; }, w, 90000);
    await width(272);
    await p.setViewportSize(PHONE);
    await width(180);
  }, opts({ phase: "afternoon" }, { query: { demo: "outside" } }));

  h.test("on Shrove Tuesday 2027 the show plays by the date alone", async (p) => {
    await until(p, () => window.sfTest && sfTest.SHOW.run && sfTest.SHOW.run.ctx().part === "day" && document.querySelector('[data-sf-decor], #skyfolk-show [data-sf-actor="runner"]'), null, 60000);
  }, { mode: "window", clock: "2027-02-09T17:00:00", cfg: { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } }, timeout: 120000 });
});
