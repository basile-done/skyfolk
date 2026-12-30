// Épiphanie on the mock dashboard: the shop window and the door, the table
// through the morning, the afternoon (the cake cut, the child under the table,
// the slices, the bean, the crown), the dusk and the night, the weather in the
// window, the walk without a wide card, and a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "epiphanie-fr";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["france"] }, seasonal_preview: `${ID}:day`, preview: { date: "2027-01-03", temperature: 6, condition: "sunny", ...wx } });
const SMALL = { phase: "night", rising: true, condition: "clear-night" }, DAWN = { phase: "dawn", rising: true }, MORNING = { phase: "morning", rising: true };
const NOON = { phase: "afternoon", rising: false }, DUSK = { phase: "dusk", rising: false }, NIGHT = { phase: "night", rising: false, condition: "clear-night" };

// Every frame: each node of the scene (frame, place, opacity), and marks.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = { snaps: [], breath: 0, notes: 0, umbrella: 0, cast: [], starts: 0 });
  const boxes = new Set(), walkers = new Set();
  let last = "";
  const tick = () => {
    // a scene starts with a box, or a walker, not seen before
    for (const b of [...T.decor("ep-table"), ...T.decor("ep-shop")]) boxes.add(b);
    for (const a of document.querySelectorAll('#skyfolk-show [data-sf-actor="ep-walker"]')) walkers.add(a);
    W.starts = Math.max(boxes.size, walkers.size);
    const box = T.decor("ep-table")[0] || T.decor("ep-shop")[0];
    if (box) {
      const at = {};
      for (const e of box.querySelectorAll("[data-ep]")) {
        const img = e.querySelector("img"), win = img.parentElement, r = e.getBoundingClientRect();
        const crown = e.querySelector("[data-ep-crown]");
        at[e.dataset.ep] = {
          f: Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / parseFloat(e.style.width)),
          x: Math.round(r.left), y: Math.round(r.top), o: +getComputedStyle(e).opacity > 0.5 ? 1 : 0,
          crown: crown ? +crown.style.opacity : 0, flip: win.style.transform ? 1 : 0,
        };
      }
      const s = JSON.stringify(at);
      if (s !== last) { last = s; W.snaps.push(at); }
      if (box.querySelector("[data-ep-breath]")) W.breath++;
      if (box.querySelector(".ep-note")) W.notes++;
    }
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (!W.cast.includes(a.dataset.sfActor)) W.cast.push(a.dataset.sfActor);
    if (document.querySelector('[data-look="umbrella"]')) W.umbrella++;
    requestAnimationFrame(tick);
  };
  tick();
});
const W = (p) => p.evaluate(() => window.__w);
const seen = (w, f) => w.snaps.some(f);
const on = (s, id) => !!s[id] && s[id].o === 1;
const next = (p) => until(p, () => window.__w.starts >= 2, null, 90000); // the scene begins again
const none = (w) => { assert.equal(w.umbrella, 0); };

describe("Épiphanie", () => {
  h.test("small hours: the second cake is carried in on its board and set between the first and the ring, then the crown", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.crownS && s.crownS.o) && window.__w.snaps.at(-1).baker.o === 0, null, 60000);
    const w = await W(p), end = w.snaps.at(-1);
    assert.ok(on(end, "cake1") && on(end, "cake2") && on(end, "ring") && on(end, "crownS"));
    assert.ok(end.cake1.x < end.cake2.x && end.cake2.x < end.ring.x, "the second cake fills the gap");
    assert.ok(seen(w, (s) => on(s, "baker") && on(s, "cake2") && s.baker.f === 6 && on(s, "board")));
    none(w);
    await next(p);
  }, { cfg: cfg(SMALL) });

  h.test("dawn: the parcel from her hands into his, and off with it", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.parcel && s.parcel.o) && window.__w.snaps.at(-1).man.o === 0, null, 60000);
    const w = await W(p), first = w.snaps.find((s) => on(s, "parcel")), lastOn = [...w.snaps].reverse().find((s) => on(s, "parcel"));
    assert.ok(on(first, "baker"), "she has it first");
    assert.ok(lastOn.parcel.x > first.parcel.x + 20, "it goes with him");
    assert.ok(seen(w, (s) => on(s, "parcel") && s.baker.f === 6 && s.man.f === 6), "both hands to both hands");
    none(w);
    await next(p);
  }, { cfg: cfg(DAWN) });

  h.test("dawn, freezing and rain: breath, a hood, bent over the parcel", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.man && s.man.f === 22), null, 60000);
    const w = await W(p);
    assert.ok(w.breath > 0);
    none(w);
    await next(p);
  }, { cfg: cfg({ ...DAWN, condition: "rainy", temperature: -4 }) });

  h.test("morning: a chin on the table's edge, a finger near the cake and back, no crown", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.reach && s.reach.o) && window.__w.snaps.at(-1).kid.f === 4, null, 60000);
    const w = await W(p);
    assert.ok(seen(w, (s) => on(s, "kid") && s.kid.f === 4) && seen(w, (s) => s.kid.f === 5));
    const creeping = w.snaps.filter((s) => on(s, "reach"));
    assert.ok(new Set(creeping.map((s) => s.reach.f)).size > 3, "a finger creeps along the cloth");
    assert.equal(new Set(creeping.map((s) => s.kid.x)).size, 1, "and the child stays still");
    assert.ok(seen(w, (s) => s.gm && (s.gm.f === 16 || s.gm.f === 17)), "she shakes her head");
    assert.ok(w.snaps.every((s) => !s.kid.crown));
    none(w);
    await next(p);
  }, { cfg: cfg(MORNING) });

  h.test("morning at 27 degrees: the window open, short sleeves, a napkin", async (p) => {
    await install(p);
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.napkin && s.napkin.o), null, 60000);
    assert.equal(await p.evaluate(() => T.decor("ep-table")[0].querySelector("[data-ep-window]").dataset.epWindow), "open");
    await next(p);
  }, { cfg: cfg({ ...MORNING, temperature: 27 }) });

  h.test("afternoon in snow: under the table pointing up, the slices, one apart, the child crowned, then the grandmother's bean", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.gm && s.gm.f === 9), null, 110000);
    assert.ok(await p.evaluate(() => { const b = T.decor("ep-table")[0]; return !!b.querySelector("[data-ep-sill]") && !!b.querySelector("[data-ep-frost]") && b.querySelectorAll("[data-ep-flake]").length > 0; }));
    const w = await W(p);
    assert.ok(seen(w, (s) => s.kid.f === 11 && ["slice-gm", "slice-sister", "slice-kid", "slice-father"].some((id) => on(s, id))), "pointing, a slice out");
    assert.ok(w.notes > 0, "sound marks");
    assert.ok(seen(w, (s) => on(s, "spare") && ["slice-gm", "slice-sister", "slice-kid", "slice-father"].every((id) => !on(s, id) || s.spare.x - s[id].x > 10)), "the fifth apart");
    assert.ok(seen(w, (s) => s.kid.f === 8 && on(s, "bean")), "the child holds up the bean");
    assert.ok(seen(w, (s) => on(s, "knife")) && seen(w, (s) => on(s, "server") && on(s, "slice-gm")), "the knife, a slice on the server");
    assert.ok(seen(w, (s) => on(s, "bits-kid") && on(s, "slice-kid") && s["slice-kid"].f === 3 && !on(s, "paper")), "after eating: a bite gone, crumbs");
    assert.ok(seen(w, (s) => s.kid.crown === 1 && s.kid.f === 15), "crowned, clapping");
    none(w);
    await next(p);
  }, { cfg: cfg({ ...NOON, condition: "snowy", temperature: -3 }), timeout: 150000 });

  h.test("dusk: the crowned child on the chair, the family bowing, the spare slice there", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.sister && s.sister.f === 28), null, 60000);
    const w = await W(p);
    assert.ok(seen(w, (s) => s.kid.f === 12 && s.kid.crown === 1 && s.gm.f === 12));
    assert.ok(seen(w, (s) => s.kid.f === 12 && s.father.f === 12));
    assert.ok(w.snaps.every((s) => on(s, "spare") && s.kid.crown === 1));
    await next(p);
  }, { cfg: cfg(DUSK) });

  h.test("night: asleep and crowned, crumbs off the cloth, a shawl round the shoulders", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.shawl && s.shawl.o) && window.__w.snaps.at(-1).gm.f === 19, null, 60000);
    const w = await W(p);
    assert.ok(w.snaps.every((s) => s.kid.f === 13 && s.kid.crown === 1 && on(s, "spare") && !s.sister));
    assert.ok(seen(w, (s) => on(s, "crumb0") && s.father.f === 20));
    assert.ok(seen(w, (s) => on(s, "shawl")));
    await next(p);
  }, { cfg: cfg(NIGHT) });

  h.test("no wide card: the grown-up with the parcel and the crowned child walk along the bottom", async (p) => {
    await install(p);
    await until(p, () => window.__w.cast.length === 2, null, 60000);
    await until(p, () => document.querySelector('[data-sf-actor="ep-walker"] [data-look="parcel"]') && document.querySelector('[data-sf-actor="ep-child"] [data-look="crown"]'));
    assert.equal(await p.evaluate(() => T.decor("ep-table").length), 0);
    none(await W(p));
    await next(p);
  }, { cfg: cfg(NOON), viewport: { width: 390, height: 800 }, query: { cols: "4", stack: "0" } });

  h.test("stopped halfway (scroll, then hidden): no error, nothing left", async (p) => {
    await install(p);
    await until(p, () => window.__w.snaps.some((s) => s.kid && s.kid.f === 9), null, 60000);
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(2000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor], [data-ep], [data-ep-breath]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { cfg: cfg(NOON) });
});
