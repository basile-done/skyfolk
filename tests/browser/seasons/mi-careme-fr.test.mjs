// La Mi-Carême on the mock dashboard: the street with its one stop, the red
// scarf, the last drum and the quiet street, each weather's change, and the
// group along the bottom of a screen with no wide card. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";
import { T } from "../../unit/env.mjs";

const h = harness();
const ID = "mi-careme-fr";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-04", temperature: 24, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// A recorder, every 100 ms: who is on screen, in which frame, wearing what.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0);
    __rec.push({
      t: performance.now(),
      a: list.map((a) => {
        const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
        return {
          n: a.dataset.sfActor, who: a.dataset.who || "", x: Math.round(r.left), y: Math.round(r.bottom),
          f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
          looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look),
          fixed: "sfFixed" in a.dataset,
        };
      }),
      lamp: !!document.querySelector('[data-sf-decor="mc-lamp"] [data-lamp]'), umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const I = T.season(ID).internals;
const F = (p, kind) => I.FR[kind];
const of = (s, n) => s.a.filter((a) => a.n === n);
const group = (s) => [...of(s, "drummer"), ...of(s, "dancer")];
const ALL = (s) => of(s, "drummer").length === 3 && of(s, "dancer").length === 5;

describe("La Mi-Carême", () => {
  h.test("street: the chair, three drummers ahead of the group, one stop with one strike and one stamp, then on; no umbrella, nothing on a head", async (p) => {
    await install(p);
    const D = await F(p, "drum"), G = await F(p, "gran");
    await until(p, (hit) => __rec.some((s) => s.a.some((a) => a.n === "drummer" && a.f === hit)), D.hit, 40000);
    await until(p, (lift) => __rec.some((s) => s.a.some((a) => a.n === "drummer" && a.f === lift)), D.lift, 10000);
    await until(p, () => { const i = __rec.findIndex((s) => s.a.filter((a) => a.n === "drummer").length === 3); return __rec.slice(i).some((s) => !s.a.some((a) => a.n === "drummer")); }, null, 40000);
    const r = await rec(p);
    const full = r.find(ALL);
    assert.ok(full, "three drummers and five");
    assert.ok(Math.max(...of(full, "drummer").map((a) => a.x)) < Math.min(...of(full, "dancer").map((a) => a.x)), "the drummers ahead");
    assert.ok(r.some((s) => of(s, "chair").length && of(s, "gran").length && of(s, "girl").length && of(s, "father").length), "the family and the chair");
    const strike = r.find((s) => of(s, "drummer").some((a) => a.f === D.strike));
    assert.equal(of(strike, "drummer").filter((a) => a.f === D.strike).length, 1, "one drummer strikes");
    assert.equal(of(strike, "drummer").filter((a) => a.f === D.still).length, 2, "the others still");
    const still = r.filter((s) => s.t <= strike.t && s.t > strike.t - 800);
    assert.equal(new Set(still.flatMap((s) => group(s).map((a) => `${a.who}:${a.x}`))).size, 8, "everybody stands still");
    assert.ok(r.some((s) => of(s, "gran").some((a) => a.f === G.knee0 || a.f === G.knee1)), "she beats the time");
    const walking = r.filter((s) => ALL(s) && group(s).every((a) => a.f < 4));
    assert.ok(walking.length && walking.every((s) => new Set(group(s).map((a) => a.f)).size === 1), "all legs together");
    for (const s of r.filter((s) => group(s).length && of(s, "girl").length)) {
      const i = (who) => s.a.map((a) => who.includes(a.n));
      assert.ok(i(["drummer", "dancer"]).lastIndexOf(true) < i(["gran", "girl", "father"]).indexOf(true), "the parade behind the onlookers");
      assert.equal(new Set([...group(s), ...of(s, "girl")].map((a) => a.y)).size, 1, "all feet on one edge");
    }
    for (const s of r) {
      assert.ok(!s.umbrella);
      for (const a of s.a) assert.ok(a.looks.every((l) => l === "scarf"), `${a.who}: ${a.looks}`);
      assert.ok(group(s).every((a) => !a.fixed));
    }
    // then the next scene: join, the scarf round a neck
    await until(p, () => __rec.some((s) => s.a.some((a) => a.n === "dancer" && a.looks.includes("scarf"))), null, 60000);
  }, { ...view, cfg: cfg() });
  h.test("join, the second sequence: the scarf from her hand to the girl's, the girl off among the group with her father", async (p) => {
    await install(p);
    const K = await F(p, "girl");
    await until(p, (reach) => __rec.some((s) => s.a.some((a) => a.n === "girl" && a.f === reach && a.looks.includes("scarf"))), K.reach, 90000);
    await until(p, () => __rec.some((s) => { const g = s.a.find((a) => a.n === "girl"), f = s.a.find((a) => a.n === "father"); return g && f && g.looks.includes("scarf") && s.a.filter((a) => a.n === "dancer" && a.x > g.x).length >= 3 && s.a.some((a) => a.n === "dancer" && a.x < f.x) && g.x > f.x; }), null, 30000);
    assert.ok((await rec(p)).every((s) => s.a.flatMap((a) => a.looks).filter((l) => l === "scarf").length <= 1), "one scarf only");
    assert.ok((await rec(p)).some((s) => s.a.some((a) => a.n === "dancer" && a.looks.includes("scarf"))), "it was round the woman's neck first");
    // then street again: the father with the chair, nobody with a scarf
    await p.evaluate(() => { __rec.length = 0; });
    await until(p, () => { const gone = __rec.findIndex((s) => !s.a.length); return gone >= 0 && __rec.slice(gone).some((s) => s.a.some((a) => a.n === "chair") && s.a.some((a) => a.n === "father" && !a.looks.includes("scarf"))); }, null, 60000);
  }, { ...view, cfg: cfg() });
  h.test("dusk: the lamp, the group goes, one drummer alone with both palms on the skin, then the quiet street with the paper and the chair", async (p) => {
    await install(p);
    const D = await F(p, "drum");
    await until(p, (palms) => __rec.some((s) => s.a.length === 1 && s.a[0].n === "drummer" && s.a[0].f === palms && s.lamp), D.palms, 90000);
    await until(p, (hip) => __rec.some((s) => s.a.some((a) => a.n === "drummer" && a.f >= hip)), D.hip0, 20000);
    await until(p, () => __rec.some((s) => s.lamp && s.a.length === 3 && ["paper", "gran", "chair"].every((n) => s.a.some((a) => a.n === n))), null, 60000);
    const r = await rec(p), palms = r.findIndex((s) => s.a.some((a) => a.f === D.palms && a.n === "drummer"));
    assert.ok(r.slice(0, palms).some(ALL), "the group went before");
    const quiet = r.findIndex((s) => of(s, "paper").length);
    assert.ok(r.slice(quiet).every((s) => !group(s).length), "the group does not come back");
    // then quiet again
    await until(p, () => { const i = __rec.findIndex((s) => s.a.some((a) => a.n === "paper")); const gone = __rec.findIndex((s, k) => k > i && !s.a.length); return gone >= 0 && __rec.slice(gone).some((s) => s.a.some((a) => a.n === "paper")); }, null, 60000);
  }, { ...view, cfg: cfg({ phase: "dusk" }) });
  h.test("rain: a clear cape on everybody, no umbrella", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.a.filter((a) => a.looks.includes("cape")).length >= 11), null, 40000);
    assert.ok((await rec(p)).every((s) => !s.umbrella && s.a.filter((a) => a.who).every((a) => a.looks.includes("cape"))));
    assert.ok((await rec(p)).some((s) => of(s, "drummer").length === 3 && of(s, "drummer").every((a) => a.looks.includes("drops"))), "drops on the skins");
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("storm: no stop in the middle", async (p) => {
    await install(p);
    const D = await F(p, "drum");
    await until(p, () => { const i = __rec.findIndex((s) => s.a.filter((a) => a.n === "drummer").length === 3); return i >= 0 && __rec.slice(i).some((s) => !s.a.some((a) => a.n === "drummer")); }, null, 40000);
    assert.ok((await rec(p)).every((s) => s.a.every((a) => a.n !== "drummer" || (a.f !== D.strike && a.f !== D.still))));
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("strong wind: the skirts' sheets blown to one side", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.a.filter((a) => a.n === "dancer").length === 5), null, 40000);
    const src = { calm: I.figure("g0", I.POSES.group[4][1], {}).join(), blown: I.figure("g0", I.POSES.group[4][1], { wind: 1 }).join() };
    assert.notEqual(src.calm, src.blown);
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("snow at -3: snow on every head, breath at every mouth", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.a.filter((a) => a.who && a.looks.includes("snow") && a.looks.includes("breath")).length >= 11), null, 40000);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -3 }) });
  h.test("fog: grey first, then the red", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.a.some((a) => a.looks.includes("grey"))), null, 40000);
    await until(p, () => __rec.some((s) => s.a.filter((a) => a.n === "drummer").length === 3), null, 20000);
    assert.ok((await rec(p)).some((s) => of(s, "gran").length && of(s, "gran")[0].looks.length === 0));
  }, { ...view, cfg: cfg({ condition: "fog", temperature: 20 }) });
  h.test("31 degrees: the grandmother's fan", async (p) => {
    await install(p);
    const G = await F(p, "gran");
    await until(p, (f) => __rec.some((s) => s.a.some((a) => a.n === "gran" && (a.f === f[0] || a.f === f[1]))), [G.fan0, G.fan1], 40000);
  }, { ...view, cfg: cfg({ temperature: 31 }) });
  h.test("no wide card: the group along the bottom of the screen, without onlookers", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.a.filter((a) => a.n === "drummer" || a.n === "dancer").length === 8), null, 40000);
    const r = await rec(p);
    assert.ok(r.every((s) => s.a.every((a) => a.fixed && (a.n === "drummer" || a.n === "dancer"))));
    assert.ok(r.some((s) => group(s).some((a) => a.y > PHONE.height - 30)));
  }, { ...view, cfg: cfg(), query: { cols: 4, stack: "0" } });
});
