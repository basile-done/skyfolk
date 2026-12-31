// Juneteenth on the mock dashboard: each scene as the review links name it,
// each weather's change, a narrow card and no card. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "juneteenth-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-06-19", temperature: 22, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };

// A recorder, every 100 ms: who is on screen in which pose, and what stands.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show"), d = document.querySelector('[data-sf-decor="jt-stage"]');
    if (!root) return;
    const all = (s, from = d) => (from ? [...from.querySelectorAll(s)] : []);
    const front = root.querySelector('[data-sf-actor="jt-table"]');
    __rec.push({
      who: Object.fromEntries([...root.querySelectorAll("[data-sf-actor]")].filter((a) => a.dataset.sfActor !== "jt-table" && +getComputedStyle(a).opacity > 0.5).map((a) => [a.dataset.sfActor, a.dataset.pose || ""])),
      dishes: all("[data-dish]", front).map((e) => e.dataset.jt), cups: all("[data-cup]", front).length, cloth: !!all("[data-cloth]", front).length,
      lamps: all("[data-lamp]").map((e) => e.dataset.lit), roof: !!all("[data-roof]").length, stones: all("[data-stone]").length,
      tree: all('[data-jt^="tree"]').map((e) => e.dataset.jt)[0] || null, lid: (all("[data-lid]")[0] || { dataset: {} }).dataset.lid, bump: !!all("[data-bump]", front).length,
      balls: root.querySelectorAll('[data-jt="ball"]').length,
      sheet: !!root.querySelector('[data-jt="sheet"]'), ball: !!root.querySelector('[data-jt="ball"], img[src]') && !!root.querySelector(":scope > div:not(.a)"),
      notes: root.querySelectorAll(":scope > div:not(.a)").length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const seen = async (p, fn, timeout = 60000) => {
  await until(p, fn, null, timeout);
  return p.evaluate(() => __rec);
};
// the scene plays to its end, everybody goes, and the next one starts
const nextStarts = (p) => until(p, () => {
  const none = (s) => !Object.keys(s.who).length, there = __rec.findIndex((s, i) => i >= window.__mark && !none(s));
  const gone = there < 0 ? -1 : __rec.findIndex((s, i) => i > there && none(s));
  return gone >= 0 && __rec.slice(gone).some((s) => !none(s));
}, null, 90000);
const run = (name, wx, fn, more = {}) => h.test(name, async (p) => {
  await install(p);
  await fn(p);
  await p.evaluate(() => { window.__mark = __rec.length; });
  await nextStarts(p);
}, { ...view, timeout: 200000, cfg: cfg(wx), ...more });

describe("Juneteenth", () => {
  run("afternoon: the red table, the neighbour's pot, dishes moved, tumblers raised, a strawberry given", {}, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.gran === "berry"), 80000);
    assert.ok(r.some((s) => s.who.nb === "load" && !s.dishes.includes("pot")), "the neighbour with the covered pot");
    assert.ok(r.some((s) => Object.values(s.who).includes("push")), "dishes being moved");
    assert.ok(r.some((s) => s.who.mum === "pour"));
    const toast = r.find((s) => ["girl", "mum", "boy", "gran", "grandpa", "dad", "nb"].every((n) => s.who[n] === "toast"));
    assert.ok(toast, "all raise their tumblers");
    assert.equal(toast.cups, 0);
    assert.ok(["cake", "berries", "jug", "pot"].every((n) => toast.dishes.includes(n)), `${toast.dishes}`);
    assert.equal(toast.tree, "tree");
    assert.ok(r.every((s) => s.lamps.every((l) => l === "0") && !s.roof && !s.umbrella));
  });
  run("second sequence: the game, two pairs of hands on the bat, the sleeping grandfather catches", {}, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.grandpa === "catch" && s.who.dad === "cheer"), 110000);
    const two = r.findIndex((s) => "batters" in s.who);
    assert.ok(two >= 0 && r.slice(0, two).some((s) => s.who.boy === "swing") && r.slice(0, two).some((s) => s.who.girl === "pick"), "a miss, then together");
    assert.ok(r.slice(two).some((s) => s.who.grandpa === "sleep"));
    assert.ok(r.some((s) => s.who.grandpa === "reach") && r.every((s) => s.balls <= 1), "an empty hand goes up, one ball only");
  });
  run("morning: two old stones, a hand flat on one, both children look up", { phase: "morning", rising: true }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => "trioBack" in s.who));
    assert.ok(r.some((s) => "trio" in s.who));
    assert.ok(r.some((s) => s.stones === 2 && s.who.gran === "flat" && s.who.girl === "look" && s.who.boy === "look"));
    assert.ok(r.some((s) => s.who.gran === "height" && s.who.girl === "proud"));
    assert.ok(r.every((s) => !s.tree && !s.dishes.length), "no table by the stones");
  });
  run("dusk: the sheet goes from the grandmother to the girl, the lamps lit", { phase: "dusk" }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.girl === "readOn" && s.who.gran === "lips"));
    assert.ok(r.some((s) => s.who.gran === "give" && s.who.girl === "take"), "both hold it");
    assert.ok(r.some((s) => s.lamps.length && s.lamps.every((l) => l === "1")));
    assert.ok(r.some((s) => "leaning" in s.who));
  });
  run("night: the old couple dance under lamps, the boy asleep on two chairs, notes rising", { phase: "night" }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => "couple" in s.who && s.notes > 1));
    assert.ok(r.some((s) => s.who.grandpa === "offer" && s.who.gran === "offer"));
    assert.ok(r.some((s) => ["couple", "women", "onFeet", "sleeper"].every((n) => n in s.who) && s.lamps.every((l) => l === "1")));
  });
  run("dawn: the cloth in the air, the boy under it, tumblers set in a row", { phase: "dawn", rising: true }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.cups === 4 && s.who.boy === "reach"), 80000);
    assert.ok(r.some((s) => s.sheet && !s.cloth), "the cloth in the air over a bare table");
    assert.ok(r.some((s) => s.sheet && s.who.boy === "crouch"), "a boy under the raised cloth");
    assert.ok(r.some((s) => s.bump && !("boy" in s.who)), "under the cloth only the hump is seen");
    assert.ok(r.every((s) => !s.sheet || ("mum" in s.who && "girl" in s.who)), "the cloth is never in the air without the two");
  });
  run("small hours: two men by the grill, the lid lifted and shut", { phase: "night", rising: true }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.dad === "bump" && s.who.grandpa === "bump"));
    assert.ok(r.some((s) => s.lid === "1" && s.who.grandpa === "smell"));
    assert.equal(r.at(-1).lid, "0");
    assert.ok(r.every((s) => !s.cloth && Object.keys(s.who).every((n) => ["dad", "grandpa"].includes(n))));
  });
  run("rain: a cloth roof and covered dishes, no umbrella, no game", { condition: "rainy" }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.gran === "toastLow"), 70000);
    assert.ok(r.some((s) => s.roof && s.dishes.includes("cake")));
    assert.ok(r.every((s) => !s.umbrella && !("batters" in s.who)));
  });
  run("storm at night: two hold the roof's corners and she reads; nobody dances", { condition: "lightning-rainy", phase: "night" }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.gran === "read"));
    assert.ok(r.some((s) => s.who.holder === "corner" && s.roof));
    assert.ok(r.every((s) => !("couple" in s.who)));
  });
  run("strong wind: the tablecloth and the smoke to one side", { condition: "windy" }, async (p) => {
    await seen(p, () => { const c = document.querySelector('[data-sf-actor="jt-table"] [data-cloth]'); return c && /skewX\(-2\ddeg\)/.test(c.style.transform); });
  });
  run("snow at -2: coats, snow on the roof and the tree", { condition: "snowy", temperature: -2 }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.gran && s.tree));
    assert.ok(r.some((s) => s.roof && s.tree === "treeSnow"));
  });
  run("32 degrees: ice in the jug, the father wipes his brow", { temperature: 32 }, async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.who.dad === "wipe"));
    assert.ok(r.some((s) => s.dishes.includes("jugIce")));
  });
  run("a scroll while the cloth is in the air leaves nothing behind", { phase: "dawn", rising: true }, async (p) => {
    await until(p, () => document.querySelector('[data-jt="sheet"]'), null, 30000);
    await p.evaluate(() => window.dispatchEvent(new Event("scroll")));
    await until(p, () => !document.querySelector('[data-jt="sheet"]'), null, 10000);
    await p.waitForTimeout(1500);
    assert.deepEqual(p.errs, []);
  });
  h.test("no wide card: the mother with the cake and the boy with the strawberries along the bottom", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="mum"][data-sf-fixed]') && document.querySelector('#skyfolk-show [data-sf-actor="boy"][data-sf-fixed]'), null, 30000);
    assert.equal(await p.evaluate(() => !!document.querySelector("[data-jt]")), false);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="mum"]'), null, 60000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="mum"]'), null, 60000);
  }, { ...view, cfg: cfg(), query: { cols: 4, stack: "0" } });
});
