// Mother's Day on the mock dashboard: one room on one card; each part of the
// day's scene; the weather in the window and on the grandmother; no umbrella;
// nothing left when a scene is stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mothers-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"] } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-05-09", temperature: 18, condition: "sunny", ...wx } });
const SMALL = { phase: "night", rising: true, condition: "clear-night" }, DAWN = { phase: "dawn", rising: true };
const MORNING = { phase: "morning", rising: true }, NOON = { phase: "afternoon", rising: false }, DUSK = { phase: "dusk", rising: false };

// Watch every frame: who is out, in what, in which pose; the things; the room.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = { poses: {}, outfits: {}, things: [], trays: [], falls: [], frost: 0, sill: 0, branch: 0, open: 0, vase: [], umbrella: 0, over: 0, hidden: 0, card: 0, bare: 0, steam: [], held: 0, lost: 0, door: null });
  const put = (a, v) => { if (!a.includes(v)) a.push(v); };
  const visible = (e) => +getComputedStyle(e).opacity > 0.6;
  const tick = () => {
    const room = T.decor("md-room")[0];
    if (room) {
      for (const f of room.querySelectorAll("[data-fall]")) put(W.falls, +f.dataset.fall);
      for (const [k, q] of [["frost", "[data-frost]"], ["sill", "[data-sill]"], ["branch", "[data-branch]"], ["open", "[data-open]"]]) if (room.querySelector(q)) W[k]++;
      if (room.querySelector("[data-card]")) W.card++;
      else if (room.querySelector("[data-shelf]")) W.bare++;
      const v = room.querySelector("[data-vase]");
      if (v) put(W.vase, +v.dataset.vase);
    }
    const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter(visible);
    const at = {};
    // steam pinned on what steams; his plate while he holds her skirt; where he comes in
    for (const e of document.querySelectorAll('#skyfolk-show [data-look="wisps"]')) put(W.steam, e.closest("[data-sf-actor]").dataset.sfActor);
    if (all.some((a) => a.dataset.sfActor === "boy" && a.dataset.pose === "grab")) all.some((a) => a.dataset.sfActor === "boyplate") ? W.held++ : W.lost++;
    const in_ = all.find((a) => a.dataset.sfActor === "boy");
    if (in_ && !W.door && room) W.door = { x: in_.getBoundingClientRect().left, leaf: room.querySelector("[data-door]").getBoundingClientRect().left + 24, clip: in_.style.clipPath || getComputedStyle(in_).clipPath };
    for (const a of all) {
      const n = a.dataset.sfActor;
      at[n] = a.getBoundingClientRect();
      put(W.things, n);
      if (a.dataset.pose) put((W.poses[n] ||= []), a.dataset.pose);
      if (a.dataset.outfit) put((W.outfits[n] ||= []), a.dataset.outfit);
      if (n === "tray" && a.dataset.f != null) put(W.trays, +a.dataset.f);
      if (a.querySelector('[data-look="umbrella"]')) W.umbrella++;
    }
    // the flower looks out over the boy's head
    if (at.carnation && at.boy && at.card && at.carnation.top < at.boy.top + 4) W.over++;
    if (at.hidden && at.mother) W.hidden++;
    requestAnimationFrame(tick);
  };
  tick();
});
const W = (p) => p.evaluate(() => window.__w);
const posed = (p, who, pose, timeout = 60000) => until(p, ([w, q]) => (window.__w.poses[w] || []).includes(q), [who, pose], timeout);

describe("Mother's Day", () => {
  h.test("morning: the card held out, the stem over his head; then the hug, the flower on her blouse", async (p) => {
    await install(p);
    await posed(p, "boy", "give");
    await until(p, () => window.__w.over > 0, null, 30000);
    await posed(p, "mother", "hug");
    const w = await W(p);
    for (const t of ["card", "carnation", "cardopen"]) assert.ok(w.things.includes(t), t);
    assert.ok(w.poses.mother.includes("kneel"));
    assert.ok(w.poses.boy.includes("hopL") && w.poses.boy.includes("hopR"));
    assert.ok(w.outfits.mother.includes("motherPin"));
    assert.equal(w.umbrella, 0);
  }, { cfg: cfg(MORNING) });

  h.test("dawn: the tray between the two, the cup slides and slides back", async (p) => {
    await install(p);
    await until(p, () => window.__w.things.includes("toast"), null, 60000);
    const w = await W(p);
    assert.deepEqual(w.trays, [1, 2, 3, 4, 5, 6]);
    assert.ok(w.poses.boy.includes("tip"));
    assert.ok(w.poses.mother.includes("smileShut") && w.poses.mother.includes("wow"));
    assert.ok(w.things.includes("sister"));
    // he starts behind the open door's leaf, not already in the room
    assert.ok(w.door.x >= w.door.leaf - 2 && w.door.clip.startsWith("inset"), JSON.stringify(w.door));
  }, { cfg: cfg(DAWN) });

  h.test("afternoon: first the meal, the mother pressed back; then the bunch behind her back and his hands on his mouth", async (p) => {
    await install(p);
    await posed(p, "sister", "press");
    await posed(p, "boy", "grab");
    await posed(p, "boy", "mouth", 90000);
    const w = await W(p);
    assert.ok(w.poses.mother.includes("half") && w.poses.mother.includes("sit"));
    assert.ok(w.hidden > 0);
    assert.deepEqual(w.steam, ["dish"]);
    assert.ok(w.held > 0 && w.lost === 0, "his plate stays with him");
    await posed(p, "mother", "embrace");
    const after = await W(p);
    assert.ok(after.card > 0 && after.bare === 0);
    assert.ok(after.things.includes("table") && after.things.includes("jugbunch"));
  }, { cfg: cfg(NOON), timeout: 180000 });

  h.test("the second bunch: the two arm in arm beside the flowers in the jug", async (p) => {
    await install(p);
    await posed(p, "mother", "arms", 270000);
    const w = await W(p);
    assert.ok(w.things.includes("jugbunch"));
    assert.equal(w.bare, 0);
  }, { cfg: { ...cfg(NOON), test_minute: 600000 }, timeout: 300000 });

  h.test("small hours: he lies over his paper; she brings a pink flower", async (p) => {
    await install(p);
    await posed(p, "boy", "kneelShh");
    const w = await W(p);
    assert.ok(w.poses.boy.includes("sprawl") && w.poses.sister.includes("shh"));
    assert.ok(w.things.includes("carnation") && w.things.includes("paper"));
  }, { cfg: cfg(SMALL) });

  h.test("dusk: the card on the shelf, the flower in the vase, the mother looking", async (p) => {
    await install(p);
    await posed(p, "mother", "chin");
    const w = await W(p);
    assert.deepEqual(w.vase, [1]);
    assert.ok(w.card > 0 && w.bare === 0 && w.poses.mother.includes("finger"));
  }, { cfg: cfg(DUSK) });

  const bunchIn = (name, wx, check) => h.test(name, async (p) => {
    await install(p);
    await posed(p, "boy", "mouth", 120000);
    check(await W(p));
  }, { cfg: cfg({ ...NOON, ...wx }), timeout: 180000 });
  bunchIn("rain: a wet hood, drops on the pane, no umbrella", { condition: "rainy" }, (w) => {
    assert.ok(w.outfits.gran.includes("granRain") && w.outfits.gran.includes("gran"));
    assert.deepEqual([w.falls, w.umbrella], [[0], 0]);
  });
  bunchIn("snow, -3: snow on the grandmother's hat, frost at the pane", { condition: "snowy", temperature: -3 }, (w) => {
    assert.ok(w.outfits.gran.includes("granSnow"));
    assert.ok(w.frost > 0 && w.sill > 0);
  });

  h.test("strong wind: a branch in the window", async (p) => {
    await install(p);
    await until(p, () => window.__w.branch > 0, null, 60000);
  }, { cfg: cfg({ ...NOON, condition: "windy" }) });

  h.test("28 degrees: the window open, short sleeves", async (p) => {
    await install(p);
    await posed(p, "sister", "fan");
    const w = await W(p);
    assert.ok(w.open > 0);
    assert.deepEqual(w.outfits.mother, ["motherPinShort"]);
  }, { cfg: cfg({ ...NOON, temperature: 28 }) });

  h.test("no wide card: two children along the bottom with card and carnation", async (p) => {
    await install(p);
    await until(p, () => window.__w.things.includes("boy") && window.__w.things.includes("sister"), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("md-room").length), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor] [data-look="card"], [data-sf-actor] [data-look="carnation"]').length), 2);
  }, { cfg: cfg(MORNING), viewport: PHONE, query: { cols: "4", stack: "0" } });

  h.test("stopped halfway (scroll, then hidden): no error, nothing left", async (p) => {
    await install(p);
    await posed(p, "boy", "give");
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { cfg: cfg(MORNING) });
});
