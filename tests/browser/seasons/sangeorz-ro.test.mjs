// Sângeorz on the mock dashboard: the review links, line by line. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sangeorz-ro";
const wx = (o) => ({ date: "2027-04-23", temperature: 15, condition: "sunny", phase: "morning", rising: true, ...o });
const PM = { phase: "afternoon", rising: false };
const cfg = (o) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: wx(o) });
const view = (o, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, cfg: cfg(o), ...more });
const ONE = { viewport: { width: 260, height: 800 }, query: { cols: "1", stack: "0" } };
const NARROW = { query: { cols: "4", stack: "0" } };
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const who = {};
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      if (!seen(a)) continue;
      const r = a.getBoundingClientRect(), items = {};
      for (const k of ["branch", "bundle", "hook", "nettle", "fan"]) { const e = a.querySelector(`[data-look="${k}"]`); if (e) items[k] = +e.dataset.n || 1; }
      const n = a.querySelector('[data-look="nettle"]'), nr = n && n.getBoundingClientRect();
      who[a.dataset.sfActor] = { nettle: nr ? [nr.left + 2, nr.right - 2, nr.top + 2, nr.bottom - 2] : null, pose: a.dataset.pose || "", x: r.left + r.width / 2, bottom: r.bottom, items, umbrella: !!a.querySelector('[data-look="umbrella"]'), shaken: !!a.querySelector("[data-shaken]"), snow: !!a.querySelector('[data-look="snow"]') };
    }
    const branches = [...document.querySelectorAll('[data-sf-decor^="sg-"] [data-branch]')].map((e) => e.dataset.branch);
    const cow = document.querySelector('[data-sf-decor="sg-stable"] [data-cow]');
    __rec.push({
      t: performance.now(), scene: root.dataset.sgScene || null, h: innerHeight, who, branches,
      cow: cow ? +cow.dataset.cow : null, lies: !!root.querySelector("[data-nettle]"),
      decor: [...document.querySelectorAll('[data-sf-decor^="sg-"]')].map((e) => e.dataset.sfDecor).sort(),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const seen = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
// This sequence ends (nobody left) and the next one starts.
const nextStarts = async (p) => {
  const from = await p.evaluate(() => __rec.length);
  await seen(p, (n) => { const r = __rec.slice(n), i = r.findIndex((s) => !Object.keys(s.who).length); return i >= 0 && r.slice(i).some((s) => Object.keys(s.who).length); }, from - 1);
};
const has = (r, ...keys) => keys.every((k) => r.branches.includes(k));

// Where the stalk's tip is when it touches: how far it is from the lad's middle
// (sideways) and how high over his feet; and nothing of it ever before the
// lower half of anybody (the ground one lies on is not anybody's).
const touches = (r, from, to) => r.filter((s) => s.who.girl?.nettle && s.who.girl.pose === from && s.who.lad?.pose === to).map((s) => {
  const [l, right, top] = s.who.girl.nettle, d = s.who.lad.x > s.who.girl.x ? 1 : -1;
  return { off: (s.who.lad.x - (d > 0 ? right : l)) * d, high: s.who.lad.bottom - (top + 11) };
});
const clearOfLaps = (r) => {
  for (const s of r) for (const holder of Object.values(s.who)) {
    if (!holder.nettle) continue;
    const [l, right, top] = holder.nettle, mid = top + 11;
    for (const [name, a] of Object.entries(s.who)) {
      if (!["lad", "girl"].includes(name) || s.scene === "walk") continue;
      const over = right > a.x - 7 && l < a.x + 7;
      assert.ok(!over || mid < a.bottom - 22, `${s.scene}: the stalk before ${name} (${a.pose}), ${a.bottom - mid} px up`);
    }
  }
};
const atChest = (list, what) => {
  assert.ok(list.length, what);
  const t = list.reduce((a, b) => (b.off < a.off ? b : a));
  assert.ok(t.off >= 11 && t.off <= 19, `${what}: ${t.off} px from his middle`);
  assert.ok(t.high >= 24 && t.high <= 34, `${what}: ${t.high} px over his feet`);
};

describe("Sângeorz", () => {
  h.test("clear morning: gate (both posts, the chase behind him, the hips), then the house with the grandmother", async (p) => {
    await install(p);
    // 1: a branch pressed to the first post, the armful on the fence, the other post bare
    await seen(p, () => __rec.some((s) => s.scene === "gate" && s.who.man?.pose === "reach" && s.branches.includes("post1") && !s.branches.includes("post2")));
    // 2: the nettle behind the man at the second post; then both dressed, hands on hips
    await seen(p, () => __rec.some((s) => s.who.girl?.items.nettle && s.who.lad && s.who.man && s.who.girl.x - s.who.man.x > 24));
    await seen(p, () => __rec.some((s) => s.who.man?.pose === "hips" && s.who["gate-leaf"] && s.branches.includes("post1") && s.branches.includes("post2")));
    // 3: door and window, the grandmother pointing
    await seen(p, () => __rec.some((s) => s.scene === "house" && s.who.granny?.pose === "point" && s.branches.includes("door") && s.branches.includes("win1") && !s.branches.includes("win2")));
    const r = await rec(p);
    assert.deepEqual([...new Set(r.map((s) => s.scene).filter(Boolean))], ["gate", "house"]);
    assert.ok(r.every((s) => Object.values(s.who).every((a) => !a.umbrella)));
    await nextStarts(p);
  }, view({}));
  h.test("afternoon on a fresh page: gate and house dressed, stable bare; the nettle both ways; then the bench", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "nettle" && s.who.girl?.pose === "toe" && s.who.girl.items.nettle && s.who.lad));
    const first = (await rec(p)).find((s) => s.scene === "nettle" && s.who.girl?.items.nettle);
    assert.ok(has(first, "post1", "post2", "door", "win1", "win2") && !first.branches.includes("jamb"), `${first.branches}`);
    assert.equal(first.cow, 2);
    await seen(p, () => __rec.some((s) => s.lies));
    await seen(p, () => __rec.some((s) => s.who.lad?.items.nettle && /^laugh/.test(s.who.lad.pose) && /^laugh/.test(s.who.girl?.pose)));
    const r = await rec(p);
    atChest(touches(r, "toe", "offer"), "the touch on his hand");
    assert.ok(r.some((s) => s.who.lad?.pose === "shakeA"));
    clearOfLaps(r);
    await seen(p, () => __rec.some((s) => s.scene === "awake" && s.who.granny?.pose === "sitNod"));
    await seen(p, () => __rec.some((s) => s.who.girl?.pose === "tap" && /^sit/.test(s.who.granny?.pose)));
    await seen(p, () => __rec.some((s) => s.who.granny?.pose === "sitWag"));
    await nextStarts(p);
  }, view(PM));
  h.test("dusk: the branch by the half door, the cow stretched to it, his hand on her neck", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "stable" && s.cow === 3 && s.branches.includes("jamb")));
    await seen(p, () => __rec.some((s) => s.who.man?.pose === "high" && s.cow === 2 && s.branches.includes("jamb")));
    await nextStarts(p);
  }, view({ phase: "dusk", rising: false }));
  h.test("dawn: the billhook at the willow, two branches on his arm", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "cut" && s.who.man?.items.hook && s.who.man.items.bundle === 2));
    await nextStarts(p);
  }, view({ phase: "dawn" }));
  h.test("small hours: bare posts and the dog", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "still" && s.who.dog));
    assert.ok((await rec(p)).every((s) => !s.branches.length));
    await nextStarts(p);
  }, view({ phase: "night" }));
  h.test("night: dressed posts", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "still" && s.who.dog && s.branches.includes("post1") && s.branches.includes("post2") && s.branches.includes("jamb")));
    await nextStarts(p);
  }, view({ phase: "night", rising: false }));
  h.test("rain: no umbrella, the branch shaken", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.man?.shaken));
    assert.ok((await rec(p)).every((s) => Object.values(s.who).every((a) => !a.umbrella)));
    await nextStarts(p);
  }, view({ condition: "rainy" }));
  h.test("storm afternoon: two young people in the doorway", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "porch" && s.who.lad && s.who.girl?.items.nettle && Math.abs(s.who.girl.x - s.who.lad.x) < 62));
    await seen(p, () => __rec.some((s) => /^laugh/.test(s.who.lad?.pose)));
    const r = await rec(p);
    atChest(touches(r, "hold", "give"), "the touch in the doorway");
    assert.ok(r.some((s) => s.who.lad?.pose === "shakeNA"));
    clearOfLaps(r);
    await nextStarts(p);
  }, view({ condition: "lightning-rainy", ...PM }));
  h.test("snow: both posts dressed, snow on his cap", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.man?.pose === "hips" && s.who.man.snow && s.branches.includes("post2")));
    await nextStarts(p);
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("cards of some 240 px: the gate plays there, its post the first thing dressed", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "gate" && s.who.man?.pose === "reach" && s.branches.includes("post1")));
    assert.ok((await rec(p)).every((s) => s.branches.every((b) => b === "post1" || b === "post2")));
    await nextStarts(p);
  }, view({}, ONE));
  h.test("no wide card: along the bottom edge with an armful, the girl chasing the lad past him", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk" && s.who.man?.items.bundle && s.who.lad && s.who.girl?.items.nettle));
    await seen(p, () => __rec.some((s) => s.who.man?.items.branch));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.decor.length && (!s.who.man || s.who.man.bottom > s.h - 30)));
    await nextStarts(p);
  }, view({}, NARROW));
});
