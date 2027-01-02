// Huey Atlixcáyotl on the mock dashboard: the review links' lines, as far as a
// program can see them (the stage is one canvas that says what it drew).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "huey-atlixcayotl-mx";
const view = (o = {}, more = {}) => {
  const part = o.part || "day", date = part === "lead" ? "2027-09-25" : "2027-09-26";
  return {
    mode: "window", viewport: PHONE, timeout: 300000,
    cfg: { ...only(ID), seasonal_preview: `${ID}:${part}:0`, preview: { date, temperature: 20, condition: "sunny", phase: "morning", rising: true, ...o, part: undefined } }, ...more,
  };
};
const install = (p) => p.evaluate(() => {
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000;
  window.__rec = [];
  setInterval(() => {
    const cv = document.querySelector('[data-sf-decor="hv-stage"] canvas') || document.querySelector("[data-hv-band] canvas");
    const s = cv && cv.sfState;
    // in the row: how well each man is seen (the middle of his body), how
    // much rope over him is seen, and the strongest dot in the top row
    const sight = [], g = s && s.mode === "band" && s.scene === "flyers" && cv.getContext("2d");
    if (g) {
      const px = g.getImageData(0, 0, s.W, s.H).data, a = (x, u) => { const y = Math.round(s.H - u); return y < 0 || y >= s.H ? 0 : Math.max(...[-1, 0, 1].map((k) => px[4 * (y * s.W + Math.min(s.W - 1, Math.max(0, Math.round(x) + k))) + 3] || 0)) / 255; };
      for (const f of s.list.filter((i) => i.k === "flyer" && i.hanging)) {
        const r = s.list.find((i) => i.k === "rope" && i.i === f.i), k = (u) => r.p.x2 + ((r.p.x1 - r.p.x2) * (u - r.p.u2)) / (r.p.u1 - r.p.u2);
        let n = 0; while (r && n < 40 && a(k(f.u + n + 2), f.u + n + 2) >= 0.3) n++;
        sight.push({ man: a(f.x, f.u - 4), rope: n });
      }
      sight.top = Math.max(...Array.from({ length: s.W }, (_, x) => px[4 * x + 3])) / 255;
    }
    if (s) __rec.push({ sight, top: sight.top, veil: (s.list.find((i) => i.k === "veil") || {}).p, scene: s.scene, mode: s.mode, t: s.t, H: s.H, band: !!document.querySelector("[data-hv-band]"), writing: cv.parentElement.textContent,
      list: s.list.map((i) => ({ k: i.k, i: i.i, on: i.on, op: i.op, to: i.to, x: i.x, u: i.u, who: i.who, held: i.held, hanging: i.hanging, landed: i.landed, looks: i.looks, backwards: i.backwards, climbing: i.climbing, arms: i.p.arms, sit: i.p.sit, str: i.p.str, pose: i.p.pose, streak: i.p.streak, head: i.p.head, v: i.p.v, hv: i.p.hv, waits: i.waits, seated: i.seated, c: i.p.c, col: i.col, dir: i.p.dir })) });
  }, 150);
});
const seen = (p, fn) => until(p, fn, null, 200000);
const line = (title, opts, ...checks) => h.test(title, async (p) => {
  await install(p);
  for (const fn of checks) await seen(p, fn);
  // and the next scene starts
  await p.evaluate(() => { window.__mark = __rec.length; });
  await seen(p, () => __rec.slice(__mark).some((s, i, a) => i && s.t < a[i - 1].t));
  assert.ok(await p.evaluate(() => __rec.every((s) => s.writing === "")));
}, opts);


describe("Huey Atlixcáyotl", () => {
  line("1, 2, 3 Sunday morning: the Flower Woman, the turn with the pink streamers, the four flyers", view(),
    () => __rec.some((s) => s.scene === "flower-woman" && s.list.some((i) => i.k === "flower" && i.arms === "flowers") && s.list.some((i) => i.k === "speech") && s.list.filter((i) => i.k === "attendant").length === 2),
    () => __rec.some((s) => s.scene === "flower-woman" && s.list.some((i) => i.k === "flower" && i.sit) && s.list.some((i) => i.k === "bench")),
    () => __rec.some((s) => s.scene === "dance" && s.list.filter((i) => i.k === "dancer" && i.str === "fly").length === 6),
    () => ["f", "l", "b", "r"].every((v) => __rec.some((s) => s.scene === "dance" && s.t < 9500 && s.list.filter((i) => i.k === "dancer" && i.str === "fly" && i.v === v).length === 6)),
    () => __rec.some((s) => s.scene === "dance" && s.list.filter((i) => i.k === "dancer" && i.waits && i.col === "yg").length === 6 && s.list.filter((i) => i.k === "dancer" && !i.waits && i.col === "pink").length === 6),
    () => __rec.some((s) => s.scene === "flyers" && s.list.some((i) => i.k === "crowd" && i.head === "up") && s.list.filter((i) => i.k === "crowd").every((i) => i.v === "b")),
    () => __rec.some((s) => s.scene === "flyers" && s.list.filter((i) => i.k === "flyer" && i.seated && i.pose === "sit").length === 4),
    () => __rec.some((s) => s.scene === "flyers" && s.list.filter((i) => i.k === "flyer" && i.hanging).length === 4 && s.list.filter((i) => i.k === "rope").length === 4 && s.list.some((i) => i.k === "leader")),
    // one after another: head down, upright in the swing, on his feet, the rope off his waist, off; the fifth still plays as they land
    () => [0, 1, 2, 3].every((n) => ["swing2", "swing3", "stand", "untie", "off"].every((pose) => __rec.some((s) => s.scene === "flyers" && s.list.some((i) => i.k === "flyer" && i.i === n && i.pose === pose)))),
    () => __rec.some((s) => s.scene === "flyers" && s.list.filter((i) => i.k === "flyer" && i.landed).length === 4),
    () => __rec.some((s) => s.scene === "flyers" && s.list.some((i) => i.k === "leader" && i.pose === "play") && s.list.some((i) => i.k === "flyer" && i.landed)),
    () => __rec.every((s) => s.list.every((i) => i.k !== "flyer" || !(i.landed || i.pose === "swing2" || i.pose === "swing3") || !s.list.some((q) => q.k === "rope" && q.i === i.i && q.on === "feet"))));
  line("4 Sunday afternoon: the fruit from hand to hand and a streamer for the girl", view({ phase: "afternoon", rising: false }),
    () => __rec.some((s) => s.scene === "fruit" && s.list.filter((i) => i.k === "orange" && i.held === "both").length === 3),
    () => __rec.some((s) => s.scene === "fruit" && s.list.some((i) => i.k === "streamer" && i.held === "both")),
    () => __rec.some((s) => s.scene === "fruit" && s.list.some((i) => i.k === "crowd" && i.who === "girl" && i.streak && s.list.filter((d) => d.k === "dancer").every((d) => d.col === i.streak))),
    () => __rec.some((s) => s.scene === "fruit" && s.list.some((i) => i.k === "brush" && i.to === "girl")),
    // what they were given they still hold at the scene's end and when the next one begins
    () => { const n = __rec.findIndex((s, i, a) => i && a[i - 1].scene === "fruit" && s.scene !== "fruit"); return n > 0 && [__rec[n - 1], __rec[n]].every((s) => s.list.filter((i) => i.k === "orange").length === 3 && s.list.some((i) => i.who === "girl" && i.streak)); });
  line("5 Sunday dawn: up the path, the girl ahead, pointing up at the pole", view({ phase: "dawn" }),
    () => __rec.some((s) => s.scene === "climb" && s.list.filter((i) => i.k === "climber").length >= 3 && s.list.some((i) => i.k === "girl")),
    () => __rec.some((s) => s.scene === "climb" && s.list.some((i) => i.k === "girl" && i.looks && i.head === "up" && i.v === "l" && i.arms === "point")));
  line("6 Sunday dusk: down the path, she walks backwards looking up", view({ phase: "dusk", rising: false }),
    () => __rec.some((s) => s.scene === "going-down" && s.list.some((i) => i.k === "girl" && i.backwards && i.streak && i.head === "up" && i.v === "l")));
  line("7 Sunday night: a fox stops by the pole and looks up", view({ phase: "night", rising: false, condition: "clear-night" }),
    () => __rec.some((s) => s.scene === "hill-empty" && s.list.some((i) => i.k === "fox" && i.looks) && s.list.some((i) => i.k === "pole") && !s.list.some((i) => i.k === "crowd")));
  line("8 Saturday morning: two men at the bare pole, one climbing, a sweeper", view({ part: "lead" }),
    () => __rec.some((s) => s.scene === "pole-bare" && s.list.some((i) => i.k === "man" && i.climbing) && s.list.filter((i) => i.k === "man").length === 2 && s.list.some((i) => i.k === "sweeper")));
  line("9 Saturday afternoon: the walk up, a child is given a streamer", view({ part: "lead", phase: "afternoon", rising: false }),
    () => __rec.some((s) => s.scene === "walk-up" && s.list.some((i) => i.k === "streamer" && i.held === "both")),
    () => __rec.some((s) => s.scene === "walk-up" && s.list.some((i) => i.k === "streamer" && i.held === "child") && s.list.some((i) => i.k === "band")));
  line("12 rain: wet white coming down, umbrellas on the slope", view({ condition: "rainy" }),
    () => __rec.some((s) => s.scene === "flyers" && s.list.filter((i) => i.k === "flyer" && i.hanging).length === 4 && s.list.filter((i) => i.k === "umbrella").length >= 5 && s.list.some((i) => i.k === "roof")));
  line("13 storm: nobody on the pole; four walk round the leader", view({ condition: "lightning-rainy" }),
    () => __rec.some((s) => s.scene === "flyers" && s.list.filter((i) => i.k === "walker").length === 4 && s.list.some((i) => i.k === "leader" && i.arms === "flute") && s.list.filter((i) => i.k === "ropeend").length === 4),
    () => __rec.every((s) => s.scene && s.list.some((i) => i.k === "roof") && !s.list.some((i) => i.k === "flyer" || i.hanging || i.climbing)));
  line("14 fog: the flyers in fog", view({ condition: "fog" }),
    () => __rec.some((s) => s.scene === "flyers" && s.list.filter((i) => i.k === "flyer" && i.hanging).length === 4),
    () => __rec.every((s) => s.list.some((i) => i.k === "fog")));
  line("10, 11 cold and heat", view({ temperature: 3 }),
    () => __rec.some((s) => s.list.some((i) => i.k === "breath")));
  line("heat: a water jar and a sunshade", view({ temperature: 31 }),
    () => __rec.some((s) => s.list.some((i) => i.k === "sunshade") && s.list.some((i) => i.k === "jar")),
    () => __rec.some((s) => s.scene === "flyers" && s.list.some((i) => i.k === "dancer" && i.arms === "drink")));
  line("15 a phone with no wide card: a band along the bottom, four small flyers", view({}, { query: { cols: 4, stack: "0" } }),
    () => __rec.some((s) => s.band && s.mode === "band" && s.scene === "flyers" && s.list.filter((i) => i.k === "flyer" && i.hanging).length === 4 && s.list.filter((i) => i.k === "dancer").length === 6 && !s.list.some((i) => i.k === "pole")),
    // who is more than half seen has at least his own length of rope (9) in sight over him; nothing is cut at the top
    () => __rec.every((s) => s.scene !== "flyers" || (s.veil && s.top < 0.1 && s.sight.every((f) => f.man <= 0.5 || f.rope >= 9))) && __rec.filter((s) => s.sight.some((f) => f.man > 0.5)).length > 40 && __rec.some((s) => s.sight.some((f) => f.man > 0.05 && f.man <= 0.5)),
    () => __rec.every((s) => s.list.every((i) => i.k !== "flyer" || i.op === 1)) && __rec.some((s) => s.scene === "flyers" && s.t > 36000 && !s.list.some((i) => i.k === "flyer" || i.k === "rope")));
  line("16 the phone row in the afternoon: oranges and apples from hand to hand", view({ phase: "afternoon", rising: false }, { query: { cols: 4, stack: "0" } }),
    () => __rec.some((s) => s.band && s.scene === "fruit" && s.list.filter((i) => i.k === "orange" && i.held === "both").length === 2));
  line("17 cards of 184 px: nobody and no pole on a narrow card, the row along the bottom", view({ condition: "lightning-rainy" }, { viewport: { width: 400, height: 800 }, query: { cols: 2, stack: "0" } }),
    () => __rec.length > 20 && __rec.every((s) => s.band && s.mode === "band" && !s.list.some((i) => i.k === "pole" || i.k === "flyer")));
});
