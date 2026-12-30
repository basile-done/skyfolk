// Mid-Autumn Festival on the mock dashboard: one test per review link (the
// garden table, the lantern walk, the lion and the guarded cake, the glue,
// the small hours, each weather) and the walk along the bottom of a narrow
// screen; a scroll in the middle of a scene. The rest of the scrolling and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mid-autumn-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-09-15", temperature: 17, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 300000 };
// A recorder, every 150 ms: the garden's parts, the actors, the goddess or moon never.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const show = document.querySelector("#skyfolk-show"), garden = document.querySelector('[data-sf-decor="ma-garden"]');
    const parts = {};
    if (garden) for (const e of garden.querySelectorAll("[data-p]")) {
      if (+getComputedStyle(e).opacity < 0.5 && !e.classList.contains("glow")) continue;
      const r = e.getBoundingClientRect();
      parts[e.dataset.p] = { f: +e.dataset.f, pose: e.dataset.pose, x: r.left, y: r.top, w: r.width };
    }
    const actors = [...(show ? show.querySelectorAll("[data-sf-actor]") : [])].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect(), img = a.querySelector("img.st");
      return { n: a.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, fixed: "sfFixed" in a.dataset, f: Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) };
    }).filter((a) => a.x > 0 && a.x < innerWidth);
    __rec.push({ parts, actors, umbrella: !!document.querySelector('[data-look="umbrella"]'), text: (garden ? garden.textContent : "").trim() });
  }, 150);
});
const has = (p, fn, arg, ms = 60000) => until(p, fn, arg, ms);
const clean = async (p) => { const r = await p.evaluate(() => __rec); assert.ok(r.every((s) => !s.umbrella && !s.text), "no umbrella, no letters"); assert.ok(r.every((s) => s.actors.every((a) => !/moon|goddess/.test(a.n)) && Object.keys(s.parts).every((k) => !/moon/.test(k)))); };
// whenever a thing has moved from one look to the next, one of these arms is drawn over it
const handled = async (p, thing, arms) => {
  const bad = await p.evaluate(([thing, arms]) => __rec.filter((s, i) => {
    const a = i && __rec[i - 1].parts[thing], b = s.parts[thing];
    return a && b && (Math.abs(a.x - b.x) > 1 || Math.abs(a.y - b.y) > 1) && !arms.some((k) => s.parts[k]);
  }).length, [thing, arms]);
  assert.equal(bad, 0, `${thing} moved with no hand on it`);
};
const run = (name, wx, body, more = {}) => h.test(name, async (p) => { await install(p); await body(p); await clean(p); }, { ...view, cfg: cfg(wx), ...more });

describe("Mid-Autumn Festival", () => {
  run("night, the moon: the cover off, the cake cut into six, lit lanterns on the string, each a wedge, up on his shoulders", {}, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.cake && s.parts.cake.f === 3 && [0, 1, 2].every((i) => s.parts[`ball${i}`] && s.parts[`ball${i}`].f >= 2)));
    await has(p, () => __rec.some((s) => ["gf", "little", "father", "mother", "girl", "boy"].every((k) => s.parts[`wedge-${k}`])));
    await has(p, () => __rec.some((s) => s.parts.little && s.parts.little.pose === "rideHigh" && s.parts["wedge-little"] && s.parts.little.y < s.parts.father.y));
    await has(p, () => __rec.some((s) => ["gf", "mother", "girl", "boy"].every((k) => s.parts[k] && s.parts[k].pose === "bite")));
    await handled(p, "cover", ["arm-gf-l"]);
    await handled(p, "knife", ["arm-gf-r"]);
    // the next moon of the evening: the plate empty, six half-eaten wedges, up on his shoulders again
    await has(p, () => { const i = __rec.findIndex((s) => s.actors.some((a) => a.n === "fish-child")); return i >= 0 && __rec.slice(i).some((s) => s.parts.cake && s.parts.cake.f === 9 && ["gf", "little", "father", "mother", "girl", "boy"].every((k) => s.parts[`wedge-${k}`]) && s.parts.little.pose === "rideHigh"); }, null, 150000);
  }, { cfg: { ...cfg({}), breaks: false } });
  run("dusk: a star, a rabbit and a fish in a line; the fish's shadow on the ground", { condition: "partlycloudy", phase: "dusk" }, async (p) => {
    await has(p, () => __rec.some((s) => { const x = ["star-child", "rabbit-child", "fish-child"].map((n) => s.actors.find((a) => a.n === n)); return x.every(Boolean) && x[0].x > x[1].x + 30 && x[1].x > x[2].x + 30; }));
    await has(p, () => __rec.some((s) => s.actors.some((a) => a.n === "shadow")));
  });
  run("afternoon: the lion lies flat with a hand at its fringe, then the chin before the covered cake", { condition: "sunny", phase: "afternoon" }, async (p) => {
    await has(p, () => __rec.some((s) => { const l = s.actors.find((a) => a.n === "lion"), g = s.actors.find((a) => a.n === "little-girl"); return l && g && (l.f === 5 || l.f === 6) && g.x < l.x && l.x - g.x < 90; }));
    await has(p, () => __rec.some((s) => s.parts.little && s.parts.little.pose === "chin" && s.parts.cover && s.parts.cake && s.parts.cake.f === 0), null, 90000);
    await has(p, () => __rec.some((s) => s.parts.little && s.parts.little.pose === "fold" && s.parts["arm-little-l"] && s.parts["arm-little-r"]), null, 90000);
    await handled(p, "cover", ["arm-little-l"]);
  });
  run("morning: a paper fish sticks to a hand", { condition: "sunny", phase: "morning", rising: true }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.paper && s.parts.boy && /^patch/.test(s.parts.boy.pose) && s.parts["arm-boy-r"]));
    await has(p, () => __rec.some((s) => s.parts.star && !s.parts.paper && s.parts.boy && /^rest/.test(s.parts.boy.pose)));
    await has(p, () => __rec.some((s) => s.parts.fish && s.parts.little && /stuck/.test(s.parts.little.pose)));
    await has(p, () => __rec.some((s) => s.parts.father && s.parts.father.pose === "stuck" && s.parts["arm-father-l"]));
    assert.ok((await p.evaluate(() => __rec)).every((s) => !s.parts.fish || ["arm-little-l", "arm-little-r", "arm-father-l"].some((k) => s.parts[k])), "the fish is always in a hand");
  });
  run("dawn: an old man with a cup, six cups", { condition: "sunny", phase: "dawn", rising: true }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.gf && s.parts.gf.pose === "cupPoint" && s.parts.tea && [0, 1, 2, 3, 4, 5].every((i) => s.parts[`cup${i}`])));
    assert.ok((await p.evaluate(() => __rec)).every((s) => !s.parts.little && !s.parts.cake));
  });
  run("dusk in rain: the roof cloth, the children in capes, no umbrella", { condition: "rainy", phase: "dusk" }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.roof && s.actors.some((a) => a.n === "fish-child")));
    // the father points, long enough to be seen
    await has(p, () => __rec.filter((s) => s.parts.father && s.parts.father.pose === "point").length >= 10);
  });
  run("night in a storm: the family under the roof cloth, the lanterns on the table", { condition: "lightning-rainy" }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.roof && s.parts.ball0 && s.parts.table && s.parts.ball0.y > s.parts.table.y - 30));
    assert.ok((await p.evaluate(() => __rec)).every((s) => s.actors.every((a) => !/child/.test(a.n))));
  });
  run("snow and frost: one blanket round two, snow on posts and string", { condition: "snowy", temperature: -3 }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.blanket && s.parts.cap0 && s.parts.ropeSnow && s.parts.little.x - s.parts.gf.x < 40));
    await has(p, () => !!document.querySelector('#skyfolk-decor [data-garden] > div:not([data-p])'));
  });
  run("strong wind: the string's lanterns to one side", { condition: "windy", phase: "dusk" }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.ball0 && s.parts.post0 && s.parts.ball0.f >= 4));
  });
  run("27 degrees: a round paper fan in the grandfather's hand", { temperature: 27 }, async (p) => {
    await has(p, () => __rec.some((s) => s.parts.fan && s.parts.gf && /fan/.test(s.parts.gf.pose)));
  });
  h.test("no card wide enough: three lanterns along the bottom of the screen", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => ["star-child", "rabbit-child", "fish-child"].every((n) => s.actors.some((a) => a.n === n && a.fixed))));
    assert.ok((await p.evaluate(() => __rec)).every((s) => !s.parts.table));
  }, { ...view, cfg: cfg({ condition: "partlycloudy", phase: "dusk" }), query: { cols: "4", stack: "0" } });
  h.test("a scroll in the middle of the lion's visit: no error, and it plays on", async (p) => {
    await install(p);
    await has(p, () => __rec.some((s) => s.actors.some((a) => a.n === "lion")));
    await p.mouse.wheel(0, 120);
    await p.waitForTimeout(300);
    await p.mouse.wheel(0, -120);
    await has(p, () => { const i = __rec.findIndex((s) => !s.actors.some((a) => a.n === "lion") && s.parts.table); return i >= 0; });
    await p.waitForTimeout(3000);
  }, { ...view, cfg: cfg({ condition: "sunny", phase: "afternoon" }) });
});
