// martensmann-de on the mock dashboard, one test per review link: the coach
// at its halt and on the road, the closed barrel and the pair as the day and
// the time of day have them, the scenes, the weather, and a narrow phone.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martensmann-de";
const NOV = (d) => `2027-11-${String(d).padStart(2, "0")}`;
const cfg = (day, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day - 9}`, preview: { condition: o.condition || "sunny", phase, date: NOV(day), rising: ["dawn", "morning"].includes(phase), temperature: 8, ...o } });

// window.mm(): what is on the dashboard now. halt: the parts of the standing
// coach ({ coach, pair, barrel, … }, each once shown); a: the actors shown, by
// name, each { x, y, w, h, looks, src }.
const watch = (p) => p.evaluate(() => {
  window.mm = () => {
    const halt = {}, a = {}, stage = document.querySelector("#skyfolk-show");
    const decor = T.decor("mm-halt")[0];
    if (decor) for (const e of decor.querySelectorAll("[data-mm]")) halt[e.dataset.mm] = e.getBoundingClientRect();
    if (stage) for (const e of stage.querySelectorAll("[data-sf-actor]")) {
      if (+getComputedStyle(e).opacity < 0.5) continue;
      const r = e.querySelector(".fr").getBoundingClientRect();
      (a[e.dataset.sfActor] ||= []).push({ x: r.left, y: r.top, w: r.width, h: r.height, el: e, looks: [...e.querySelectorAll("[data-look]:not([data-sf-leaving])")].map((i) => i.dataset.look) });
    }
    return { scene: stage && stage.dataset.mmScene, halt, a, decor, house: !!(decor && decor.querySelector("[data-house]")) };
  };
});
// Wait until fn(mm()) holds.
const when = async (p, src, timeout = 60000) => {
  const t = Date.now();
  await watch(p);
  await until(p, `(() => { const s = window.mm(); return !!(${src}); })()`, null, timeout).catch((e) => { throw new Error(`not seen in ${Math.round((Date.now() - t) / 1000)} s: ${src}`, { cause: e }); });
};
// Sampled all through `ms`: no coach rolls without its pair, none rolls
// while one stands at the halt, and nobody has an umbrella, glass or tap.
const rules = (p, ms) => p.evaluate(async (ms) => {
  const bad = [];
  for (const t0 = performance.now(); performance.now() - t0 < ms;) {
    const s = window.mm(), c = s.a.coach;
    if (c && !c[0].looks.includes("pair")) bad.push("a coach without its pair");
    if (c && s.halt.coach) bad.push("two coaches");
    if (document.querySelector('#skyfolk-show [data-look="umbrella"], #skyfolk-show [data-look="shades"]')) bad.push("an umbrella or shades");
    await new Promise((r) => setTimeout(r, 50));
  }
  return [...new Set(bad)];
}, ms);
// Somebody of that name passes behind the actor `front` (they overlap).
const behind = (name, front) => `(s.a.${front} && (s.a.${name} || []).some((q) => { const f = s.a.${front}[0]; return +q.el.style.zIndex < +f.el.style.zIndex && q.x + q.w / 2 > f.x && q.x + q.w / 2 < f.x + f.w; }))`;
const opts = (c, o = {}) => ({ mode: "window", cfg: c, timeout: 120000, ...o });
const scene = (name) => `s.scene === "${name}"`;

describe("martensmann-de", () => {
  h.test("A1 9 Nov afternoon: the coach rolls, the barrel on it, both men on the box", async (p) => {
    await when(p, `${scene("road")} && s.a.coach && s.a.coach[0].looks.includes("barrel") && s.a.coach[0].looks.includes("martensmann") && s.a.coach[0].looks.includes("driver")`);
    assert.deepEqual(await rules(p, 8000), []);
  }, opts(cfg(9, "afternoon")));

  h.test("A2 9 Nov small hours: no horses, the barrel on the ground, the man with the lantern", async (p) => {
    await when(p, `${scene("wait")} && s.halt.coach && !s.halt.pair && s.a.barrel && s.a.barrel[0].x + s.a.barrel[0].w < s.halt.coach.left + 20 && s.a.martensmann && s.a.martensmann[0].looks.includes("lantern")`);
    await when(p, behind("martensmann", "barrel"));
  }, opts(cfg(9, "night", { rising: true })));

  h.test("A3 9 Nov dawn: the driver backs two horses to the coach, then they stand hitched", async (p) => {
    await when(p, `${scene("hitch")} && s.a.pair && s.a.driver && s.a.driver[0].looks.includes("reins")`);
    const x = await p.evaluate(() => window.mm().a.pair[0].x);
    await when(p, `s.a.pair && s.a.pair[0].x < ${x} - 20`);
    await when(p, `s.halt.pair`);
    await when(p, `${scene("wait")} && s.halt.pair && s.halt.barrel`);
  }, opts(cfg(9, "dawn")));

  h.test("A4 A5 9 Nov morning: a man each side rolls the barrel up the plank; then it rolls with the coach", async (p) => {
    await when(p, `${scene("load")} && s.a.barrel && s.a.plank && s.a.man && s.a.man.length === 2 && s.a.barrel[0].y < s.a.plank[0].y + 6
      && s.a.man.some((m) => m.x + m.w / 2 < s.a.barrel[0].x + 10) && s.a.man.some((m) => m.x + m.w / 2 > s.a.barrel[0].x + 14)`);
    await when(p, `s.halt.barrel && s.halt.coach && s.a.woman`);
    await when(p, `s.a.coach && s.a.coach[0].looks.includes("barrel")`);
    await when(p, `${scene("road")} && s.a.coach && s.a.coach[0].looks.includes("barrel") && s.a.coach[0].looks.includes("pair")`);
  }, opts(cfg(9, "morning")));

  h.test("A6 9 Nov dusk: four townspeople round the standing coach, a handshake", async (p) => {
    await when(p, `${scene("welcome")} && s.halt.coach && s.halt.pair && (s.a.man || []).length === 2 && (s.a.woman || []).length === 2`);
    const round = behind("man", "coach");
    await when(p, `s.a.martensmann && [...(s.a.man || []), ...(s.a.woman || [])].some((q) => { const m = s.a.martensmann[0]; return Math.abs(m.y - q.y) < 4 && Math.abs(m.x - q.x) < 30; })`);
    await when(p, round);
  }, opts(cfg(9, "dusk")));

  h.test("A7 9 Nov night: the driver asleep on the box, the man walks round", async (p) => {
    await when(p, `${scene("halt")} && s.a.coach && s.a.martensmann && ${behind("martensmann", "coach")}`);
    assert.equal(await p.evaluate(() => [...window.mm().a.coach[0].el.querySelectorAll('[data-look="driver"]')].some((i) => i.src === sfTest.season("martensmann-de").internals.sprites().dSleep.url)), true);
  }, opts(cfg(9, "night", { rising: false })));

  h.test("A8 10 Nov dawn: the two climb onto the box, the coach rolls", async (p) => {
    await when(p, `${scene("setout")} && s.halt.martensmann && s.halt.driver`);
    await when(p, `s.a.coach && s.a.coach[0].looks.includes("martensmann") && s.a.coach[0].looks.includes("driver")`);
  }, opts(cfg(10, "dawn")));

  h.test("A9 10 Nov morning: two children with caps behind the stopped coach, the hat lifted", async (p) => {
    await when(p, `${scene("children")} && s.a.coach && s.a.child && s.a.child.length === 2 && s.a.child.every((k) => k.x < s.a.coach[0].x + 20 && k.looks.includes("cap"))`);
    await until(p, () => { const c = window.mm().a.coach; return !!c && [...c[0].el.querySelectorAll('[data-look="martensmann"]')].some((i) => i.src === sfTest.season("martensmann-de").internals.sprites().mHatL.url); }, null, 30000);
    assert.equal(await p.evaluate(() => (window.mm().a.coin || []).length), 0);
    assert.deepEqual(await rules(p, 5000), []);
  }, opts(cfg(10, "morning")));

  h.test("A10 10 Nov dusk: the coach rolls in, four wave, the man stands up", async (p) => {
    await when(p, `${scene("arrive")} && s.a.coach && s.a.man && s.a.woman && s.a.man.length + s.a.woman.length === 4`);
    await until(p, () => { const c = window.mm().a.coach; return !!c && [...c[0].el.querySelectorAll('[data-look="martensmann"]')].some((i) => i.src === sfTest.season("martensmann-de").internals.sprites().mStand.url); }, null, 30000);
    await when(p, `${scene("welcome")} && s.halt.coach && s.halt.pair`);
  }, opts(cfg(10, "dusk")));

  h.test("A11 A12 10 Nov night: the driver leads both horses off; then the watch with the barrel", async (p) => {
    await when(p, `${scene("unhitch")} && s.a.pair && s.a.driver && s.a.driver[0].looks.includes("reins")`);
    const x = await p.evaluate(() => window.mm().a.pair[0].x);
    await when(p, `s.a.pair && s.a.pair[0].x > ${x} + 30`);
    await when(p, `${scene("watch")} && s.halt.coach && !s.halt.pair && s.halt.barrel`);
  }, opts(cfg(10, "night", { rising: false })));

  h.test("A13 11 Nov small hours: the watch, though the 10th was never played", async (p) => {
    await when(p, `${scene("watch")} && s.halt.coach && !s.halt.pair && s.halt.barrel && s.a.martensmann`);
  }, opts(cfg(11, "night", { rising: true })));

  h.test("A14 11 Nov morning: two townspeople look up at the barrel", async (p) => {
    await when(p, `${scene("callers")} && s.halt.barrel && !s.halt.pair && s.a.martensmann && (s.a.man || []).length + (s.a.woman || []).length === 2`);
  }, opts(cfg(11, "morning")));

  h.test("A15 A16 11 Nov afternoon: the barrel rolled down the plank; then the empty coach and the stretch", async (p) => {
    await when(p, `${scene("handover")} && s.a.barrel && s.a.plank && (s.a.man || []).length === 2 && s.a.barrel[0].y > s.a.plank[0].y - 14 && s.a.barrel[0].y < s.a.plank[0].y + 4 && s.a.barrel[0].x < s.a.plank[0].x + 20 && !s.halt.barrel`);
    // a man goes back for the plank and carries it off
    await when(p, `s.a.plank && (s.a.man || []).length === 1 && Math.abs(s.a.man[0].x + s.a.man[0].w / 2 + 30 - (s.a.plank[0].x + s.a.plank[0].w / 2)) < 8`);
    await when(p, `${scene("done")} && s.halt.coach && !s.halt.barrel && !s.halt.pair`);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-mm="lantern-down"]'), null, 40000);
  }, opts(cfg(11, "afternoon")));

  h.test("A17 11 Nov night: the empty coach, the hat lifted to it", async (p) => {
    await when(p, `${scene("empty")} && s.halt.coach && !s.halt.barrel && !s.halt.pair && s.a.martensmann`);
  }, opts(cfg(11, "night", { rising: false })));

  h.test("A18 rain: a cloth on the barrel, hoods on the children, no umbrella", async (p) => {
    await when(p, `${scene("children")} && s.a.coach && s.a.coach[0].looks.includes("cloth") && s.a.child`);
    assert.equal(await p.evaluate(() => { const S = sfTest.season("martensmann-de").internals.sprites(); return window.mm().a.child.every((k) => [S.kid1H.url, S.kid2H.url].includes(k.el.querySelector("img.st").src)); }), true);
    assert.deepEqual(await rules(p, 6000), []);
  }, opts(cfg(10, "morning", { condition: "rainy" })));

  h.test("C14 wind: both horses' manes blow, rolling and standing", async (p) => {
    const both = (el) => `[...${el}.querySelectorAll('[data-look="mane"], [data-mm="mane"]')].filter((m) => m.getAnimations({ subtree: true }).length).length === 2`;
    await when(p, `s.a.coach && ${both("s.a.coach[0].el")}`);
    await when(p, `${scene("welcome")} && s.halt.pair && ${both("s.decor")}`);
  }, opts(cfg(10, "dusk", { condition: "windy" })));

  h.test("A19 storm: one child behind the coach", async (p) => {
    await when(p, `${scene("children")} && s.a.child && s.a.child.length === 1`);
  }, opts(cfg(10, "morning", { condition: "lightning-rainy" })));

  h.test("A20 snow: snow on the barrel, a slower coach", async (p) => {
    await when(p, `${scene("children")} && s.a.coach && s.a.coach[0].looks.includes("snowlid")`);
    const I = await p.evaluate(() => { const i = sfTest.season("martensmann-de").internals; return [i.rollSecs(400, 1), i.rollSecs(400, 0.7)]; });
    assert.ok(I[1] > I[0]);
  }, opts(cfg(10, "morning", { condition: "snowy", temperature: -2 })));

  h.test("A21 fog: the man walks ahead of the horses with the lantern", async (p) => {
    await when(p, `${scene("road")} && s.a.coach && s.a.martensmann && !s.a.coach[0].looks.includes("martensmann") && s.a.martensmann[0].x > s.a.coach[0].x + s.a.coach[0].w - 20 && s.a.martensmann[0].el.querySelector('.glow')`);
  }, opts(cfg(10, "afternoon", { condition: "fog" })));

  h.test("A22 frost at night: blankets on the standing horses", async (p) => {
    await when(p, `s.halt.pair && s.halt.blankets`);
  }, opts(cfg(10, "night", { rising: false, temperature: -6 })));

  h.test("A23 hot on the 11th: no horses, no bucket", async (p) => {
    await when(p, `s.halt.coach && !s.halt.pair && !s.halt.bucket && s.a.martensmann`);
    assert.deepEqual(await rules(p, 4000), []);
  }, opts(cfg(11, "afternoon", { temperature: 32 })));

  h.test("A24 hot on the 9th: a bucket by the horses", async (p) => {
    await when(p, `s.halt.pair && s.halt.bucket`);
  }, opts(cfg(9, "dusk", { temperature: 32 })));

  h.test("A26 no wide card: the man along the bottom, a child with a cap behind him", async (p) => {
    await when(p, `s.a.martensmann && s.a.child && s.a.child[0].looks.includes("cap") && Math.abs(s.a.child[0].y + s.a.child[0].h - innerHeight) < 8 && !s.halt.coach`);
    assert.equal(await p.evaluate(() => T.decor("mm-halt").length), 0);
  }, opts(cfg(10, "morning"), { query: { cols: "4", stack: "0" } }));

  h.test("halted halfway (a scroll): the halt is the date's again, no error", async (p) => {
    await when(p, `${scene("load")} && s.a.barrel`);
    await p.evaluate(() => window.scrollBy(0, 40));
    await until(p, () => !window.mm().a.barrel, null, 10000);
    await when(p, `s.halt.coach && s.halt.barrel`);
  }, opts(cfg(9, "morning")));
});
