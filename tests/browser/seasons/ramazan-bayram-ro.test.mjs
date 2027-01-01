// Ramazan Bayram on the mock dashboard: the children's round with the tray
// held out and its gaps, the hand kiss and the box, the table indoors, the
// call with the covered plate, the farewell's paper twist, the knife at dawn,
// the lit window, rain, frost and storm, a narrow card and the walk along the
// bottom of the screen. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ramazan-bayram-ro";
const ON = { ...only(ID), shows: { cultures: ["romania"], holidays: { [ID]: true } } };
const cfg = (day, wx) => ({ ...ON, seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-03-${9 + day}`, temperature: 8, ...wx } });
const MORNING = { condition: "sunny", phase: "morning", rising: true }, AFTERNOON = { condition: "sunny", phase: "afternoon" }, DUSK = { condition: "partlycloudy", phase: "dusk" };

// __poses() → [[who, wear, pose], …] of the figures on screen; __tray() the
// frame of the tray wherever it is; __on(who, pose) is such a figure there.
const install = (p) => p.evaluate((id) => {
  const I = sfTest.season(id).internals, S = I.sprites();
  const frameOf = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0;
  const names = (t) => Object.fromEntries(Object.entries(t).map(([k, v]) => [v, k]));
  const A = names(I.AF), K = names(I.KF), kids = ["eldest", "middle", "small", "baby"];
  const nameAt = (t, f) => { let n = f; while (n >= 0 && !(n in t)) n--; return t[n]; };
  const sheetOf = (img) => Object.keys(I.ART).find((k) => S[k].url === img.getAttribute("src"));
  window.__poses = () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
    const img = [...a.querySelectorAll("img.st")].pop(), [who, wear] = sheetOf(img).split("_");
    return [who, wear, nameAt(kids.includes(who) ? K : A, frameOf(img)), a];
  });
  window.__on = (who, ...poses) => __poses().some((q) => q[0] === who && poses.includes(q[2]));
  window.__trays = () => [...document.querySelectorAll("img")].concat(T.decor("ramazan-door").flatMap((b) => [...b.querySelectorAll("img")]), T.decor("ramazan-room").flatMap((b) => [...b.querySelectorAll("img")])).filter((i) => ["tray", "held", "heldMitt", "side"].some((k) => i.getAttribute("src") === S[k].url)).map(frameOf);
  window.__rootsHave = (decor, sprite) => T.decor(decor).some((b) => [...b.querySelectorAll("img")].some((i) => i.getAttribute("src") === S[sprite].url));
  window.__decoF = (decor, sprite) => { for (const b of T.decor(decor)) for (const i of b.querySelectorAll("img")) if (i.getAttribute("src") === S[sprite].url) return frameOf(i); return null; };
}, ID);
const wait = (p, f, ms = 90000) => until(p, f, null, ms);
const opts = (day, wx, extra = {}) => ({ mode: "window", cfg: cfg(day, wx), timeout: 200000, ...extra });
const play = (name, day, wx, body, extra) => h.test(name, async (p) => { await install(p); await body(p); }, opts(day, wx, extra));

describe("Ramazan Bayram", () => {
  play("day 1, morning: the tray held out, two gaps, the smallest reaching with both hands, then licking under her hand", 0, MORNING, async (p) => {
    await wait(p, () => __on("gran", "holdLow") && __on("small", "up") && __trays().includes(2));
    assert.equal(await p.evaluate(() => __poses().filter((q) => ["eldest", "middle", "small"].includes(q[0])).length), 3);
    await wait(p, () => __on("gran", "pat") && __on("small", "lick", "lick2"));
    // her hand is over the smallest one's head, not in the air beside it
    const gap = await p.evaluate(() => {
      const mid = (n) => { const r = [...document.querySelectorAll(`[data-sf-actor="${n}"]`)].map((e) => e.getBoundingClientRect()); return r.map((q) => q.left + q.width / 2); };
      const g = mid("grandmother")[0];
      return Math.min(...mid("child").map((x) => Math.abs(x - g)));
    });
    assert.ok(gap <= 24, `${gap} px apart`);
  });
  play("day 1, afternoon, the second scene: the hand kiss, then the small child at her cheek and the box with the old man", 0, AFTERNOON, async (p) => {
    await wait(p, () => __on("son", "kiss2") && __on("gran", "browed"), 150000);
    await wait(p, () => __on("son", "bowed") && __on("gran", "bless"));
    await wait(p, () => __on("son", "cheek") && __on("pa", "box"));
    assert.equal(await p.evaluate(() => __on("baby", "stand")), false);
  });
  play("day 1, dusk: five at the table, the pot, the cups, the tray, a child's hand on it, the sky in the window", 0, DUSK, async (p) => {
    await wait(p, () => { const b = T.decor("ramazan-room")[0]; return b && b.querySelectorAll("[class^=rm-]").length === 5; });
    assert.ok(await p.evaluate(() => ["tray", "cups", "pane", "table", "gift"].every((k) => __rootsHave("ramazan-room", k))));
    const base = await p.evaluate(() => __decoF("ramazan-room", "tray"));
    await wait(p, () => T.decor("ramazan-room").some((b) => b.querySelector(".rm-stream")) && !__rootsHave("ramazan-room", "potDown"));
    await wait(p, `__decoF("ramazan-room", "tray") === ${base + 2}`);
  });
  play("day 2, afternoon, the second scene: the grandparents at the neighbour's door with a covered plate", 1, AFTERNOON, async (p) => {
    await wait(p, () => __on("pa", "plate", "plateOut") && __on("neighbour", "open", "stand", "take") && __on("gran", "open", "stand"), 150000);
    assert.equal(await p.evaluate(() => T.decor("ramazan-neighbour").length + T.decor("ramazan-door").length > 0), true);
  });
  play("day 2, afternoon, storm: the plate under his coat, hoods up, no umbrella", 1, { condition: "lightning-rainy", phase: "afternoon" }, async (p) => {
    await wait(p, () => __on("pa", "tuck", "tuckWalk") && __on("gran", "walk", "stand"), 150000);
    assert.equal(await p.evaluate(() => __poses().every((q) => q[1] === "h") && !document.querySelector('#skyfolk-show [data-look="umbrella"]')), true);
  });
  play("day 3, dusk: the family walks off and turns to wave, the twist in the small child's hand", 2, DUSK, async (p) => {
    await wait(p, () => __on("baby", "twistWave") && __on("son", "wave", "wave2"));
  });
  play("dawn: the knife cuts the last row, then a full tray", 0, { condition: "sunny", phase: "dawn", rising: true }, async (p) => {
    await wait(p, () => __on("gran", "cut", "cut2") && __trays().includes(13));
    await wait(p, () => __trays().includes(0));
  });
  play("night: the lit window, the tray's shape inside, the cloth laid", 0, { condition: "clear-night", phase: "night" }, async (p) => {
    await wait(p, () => __decoF("ramazan-window", "window") === 0);
    await wait(p, () => __decoF("ramazan-window", "window") === 4);
  });
  play("rain: three hooded children lean in under the roof", 0, { condition: "rainy", phase: "morning", rising: true }, async (p) => {
    await wait(p, () => __on("small", "lean", "up") && __on("middle", "lean", "reach") && __on("gran", "hold"));
    assert.equal(await p.evaluate(() => __poses().every((q) => q[1] === "h") && !document.querySelector('#skyfolk-show [data-look="umbrella"]')), true);
  });
  play("-6 degrees: a mitten in the smallest child's teeth", 0, { condition: "sunny", phase: "morning", rising: true, temperature: -6 }, async (p) => {
    await wait(p, () => __on("small", "upTeeth"));
  });
  play("a narrow card: one door, the eldest and the smallest", 0, MORNING, async (p) => {
    await wait(p, () => __on("small", "up") && __on("gran", "holdLow"));
    assert.equal(await p.evaluate(() => __poses().some((q) => q[0] === "middle")), false);
  }, { viewport: PHONE, query: { cols: 2, stack: "0" } });
  play("no wide card: the walk along the bottom, the smallest back for a second piece", 0, MORNING, async (p) => {
    await wait(p, () => __on("small", "up") && __on("gran", "holdLow"));
    assert.equal(await p.evaluate(() => T.decor("ramazan-door").length), 0);
    await wait(p, () => __trays().includes(4));
  }, { viewport: PHONE, query: { cols: 4, stack: "0" } });
});
