// Gävlebocken on the mock dashboard: the straw goat and the people who look up
// at him, the girl, the last sheaf, the watchman, each weather, the narrow card
// and the screen with no wide card. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "gavlebocken-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-11-28", temperature: 1, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 100 ms: the goat, what stands on him, and the figures.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show"), g = document.querySelector('[data-gv="goat"]');
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, f: frame(a), x: r.x + r.width / 2, y: r.bottom, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), lean: (a.querySelector(".sq") || a).style.transform };
    });
    const has = (k) => !!document.querySelector(`[data-gv="${k}"]`), box = document.querySelector('[data-gv="body"]');
    const gb = box && box.getBoundingClientRect(), hd = document.querySelector('[data-gv="head"]');
    __rec.push({
      t: performance.now(), who, goat: g ? { ...g.dataset } : null, shade: has("shade"), drop: has("drop"), sheaf: has("sheaf"), patch: has("patch"),
      fence: has("fence"), eye: has("eye"), top: hd ? hd.getBoundingClientRect().top : 0, w: gb ? gb.width : 0, l: gb ? gb.left : 0,
      puffs: [...root.children].filter((e) => !e.dataset.sfActor).length,
      small: !!root.querySelector('[data-look="goatlet"]'), umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const run = async (p, done, arg, timeout = 60000) => { await install(p); await until(p, done, arg, timeout); return rec(p); };
const names = (s) => s.who.map((a) => a.n);
const CAST = ["she", "he", "girl", "mother", "man", "dog"];
// the whole of a gathering: the head turned at its end, after everybody left
const GATHERED = () => __rec.some((s, i) => s.goat && s.goat.pose === "6" && !s.who.length && __rec.slice(0, i).some((q) => q.who.length >= 3));

describe("Gävlebocken", () => {
  h.test("morning: an empty square, the couple and the mother and girl, the chin up, the bearded man, the wave, all gone", async (p) => {
    const r = await run(p, GATHERED);
    const all = r.filter((s) => s.goat);
    assert.ok(all[0].fence && all.every((s) => s.eye));
    assert.ok(all.some((s) => s.goat.eye === "1") && all.some((s) => s.goat.eye === "2"), "his eye goes to both ends");
    const up = all.find((s) => s.goat.pose === "1" && names(s).length === 4);
    assert.ok(up, "four small people, chin up");
    assert.ok(["she", "he", "girl", "mother"].every((n) => up.who.find((a) => a.n === n).f === 5), "heads back");
    assert.ok(up.who.every((a) => a.y > up.top + 100), "a goat far taller than they are");
    const man = all.find((s) => s.goat.pose === "5" && names(s).includes("man"));
    assert.ok(man && names(man).includes("dog"), "the goat shows his beard to the man");
    assert.ok([6, 7].includes(man.who.find((a) => a.n === "man").f), "the man strokes his");
    assert.ok(all.some((s) => s.goat.ear === "1" && s.who.some((a) => a.n === "girl" && (a.f === 6 || a.f === 7))), "a wave and an ear");
    const end = all[all.length - 1];
    assert.deepEqual([end.who.length, end.goat.pose], [0, "6"]);
    assert.ok(all.every((s) => names(s).every((n) => CAST.includes(n))));
    // nobody inside another
    for (const s of all) {
      const xs = s.who.filter((a) => a.n !== "dog" && a.f >= 4).map((a) => a.x).sort((a, b) => a - b);
      assert.ok(xs.every((x, i) => !i || x - xs[i - 1] >= 16), `${xs}`);
    }
    assert.ok(all.every((s) => !s.umbrella));
    // all on one line, the card's top edge, and nobody's way there and back takes a minute
    const feet = all.flatMap((s) => s.who.map((a) => a.y));
    assert.ok(Math.max(...feet) - Math.min(...feet) < 8, `${Math.min(...feet)} ${Math.max(...feet)}`);
    const busy = all.filter((s) => s.who.length);
    assert.ok(busy[busy.length - 1].t - busy[0].t < 60000);
  }, { ...view, cfg: cfg() });

  h.test("stopped halfway through a gathering: no error, nothing left behind", async (p) => {
    const warns = [];
    p.on("console", (m) => { if (/stops with an error/i.test(m.text())) warns.push(m.text()); });
    await run(p, () => __rec.some((s) => s.who.length >= 3));
    await p.evaluate(() => document.querySelector("home-assistant").remove());
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], [data-gv]'), null, 30000);
    assert.deepEqual(warns, []);
  }, { ...view, cfg: cfg() });

  h.test("afternoon: first the gathering, then the girl alone, chin straight up, and she sits down", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.who.length === 1 && s.who[0].n === "girl" && s.who[0].f === 10 && s.goat.ear === "1"), null, 100000);
    assert.ok(r.some((s) => names(s).includes("man")), "the gathering first");
    const straight = r.find((s) => s.who.length === 1 && s.who[0].f === 9);
    assert.ok(straight && straight.goat.pose === "2", "her chin straight up, his a little higher");
    // sitting is not the end: she gets up again and is seen standing
    await until(p, () => { const i = __rec.findIndex((s) => s.who.length === 1 && s.who[0].f === 10); return i >= 0 && __rec.slice(i).some((s) => s.who.length === 1 && s.who[0].f === 5); }, null, 20000);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });

  h.test("dawn: the couple bring a sheaf to the bare patch and bind it on with four hands", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.goat && !s.patch && !s.sheaf && !s.who.length && __rec.some((t) => t.sheaf)), null, 90000);
    assert.ok(r.some((s) => s.patch && s.who.some((a) => a.looks.includes("sheaf"))), "carried to the patch");
    const bind = r.find((s) => s.sheaf && s.goat.pose === "3" && s.who.length === 2 && s.who.every((a) => a.f === 6 || a.f === 7));
    assert.ok(bind && bind.goat.eye === "3", "both at the sheaf, his eye down");
    assert.ok(r.every((s) => !(s.sheaf && s.who.some((a) => a.looks.includes("sheaf")))), "one sheaf");
  }, { ...view, cfg: cfg({ phase: "dawn" }) });

  h.test("night: the watchman looks up, nods, says good night and walks on; the goat shuts his eye", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.goat && s.goat.eye === "4" && s.who.some((a) => a.n === "watch")));
    assert.ok(r.every((s) => names(s).every((n) => n === "watch")));
    assert.ok(r.some((s) => s.who.some((a) => a.f === 5)) && r.some((s) => s.who.some((a) => a.f === 6)), "up and a nod");
    assert.ok(r.some((s) => s.who.some((a) => a.looks.includes("say"))));
    assert.equal(r[r.length - 1].goat.pose, "4", "his head low");
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });

  h.test("snow: a step of snow more with the second sequence", async (p) => {
    await run(p, () => document.querySelector('#skyfolk-show [data-gv="flake"]'), null, 90000); // the snow he shakes off
    await until(p, () => __rec.some((s) => s.goat && s.goat.snow === "2"), null, 120000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.goat && s.goat.snow === "1"));
    assert.ok(r.some((s) => s.who.some((a) => a.looks.includes("snow"))), "snow on hats");
    assert.ok(r.some((s) => s.goat && s.goat.pose === "6" && s.who.length >= 5), "he shakes his head");
    // a new window: the third sequence, and no more than three steps
    await until(p, () => !document.querySelector('[data-gv="goat"]'), null, 90000);
    await p.evaluate((id) => window.wb.playSeasonal(`${id}:day`), ID);
    await until(p, () => __rec.some((s) => s.goat && s.goat.snow === "3"), null, 30000);
  }, { ...view, timeout: 260000, cfg: cfg({ condition: "snowy", temperature: -3 }) });

  h.test("rain: hoods, a drop on the beard, no umbrella", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.drop && s.who.length >= 4));
    assert.ok(r.every((s) => !s.umbrella));
    assert.ok(r.some((s) => s.goat && s.goat.wet === "1"));
  }, { ...view, cfg: cfg({ condition: "rainy", temperature: 4 }) });

  h.test("storm: the beard streams, people lean, he stands still", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.goat && s.goat.wind === "2" && s.who.length >= 4));
    assert.ok(r.some((s) => s.who.some((a) => /rotate/.test(a.lean))));
    assert.ok(new Set(r.filter((s) => s.goat).map((s) => Math.round(s.l))).size === 1);
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", temperature: 4 }) });

  h.test("fog: legs and horns, no eye", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.goat && s.who.length >= 4));
    assert.ok(r.filter((s) => s.goat).every((s) => !s.eye && !s.drop));
  }, { ...view, cfg: cfg({ condition: "fog", temperature: 4 }) });

  h.test("frost: breath at the people", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.who.length >= 4 && s.puffs > 0));
    assert.ok(r.some((s) => s.puffs > 0));
  }, { ...view, cfg: cfg({ temperature: -10 }) });

  h.test("heat: in his shade, and he a little wider", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.shade && s.who.length >= 4));
    assert.equal(r[r.length - 1].goat.wide, "1");
  }, { ...view, cfg: cfg({ temperature: 27 }) });

  h.test("230 px cards: a smaller goat, whole, three people", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.goat && s.goat.pose === "1" && s.who.length >= 3));
    const s = r[r.length - 1];
    assert.equal(s.goat.size, "62");
    assert.ok(s.l >= 0 && s.l + s.w <= 500);
    assert.ok(r.every((x) => names(x).every((n) => ["girl", "mother", "man", "dog"].includes(n))));
  }, { ...view, viewport: { width: 500, height: 844 }, query: { cols: 2, stack: "0" }, cfg: cfg() });

  h.test("no wide card: the girl holds up a small straw goat along the bottom of the screen", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.small && s.who.some((a) => a.n === "girl" && a.f === 8)));
    assert.ok(r.every((s) => !s.goat && names(s).every((n) => n === "girl" || n === "mother")));
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg() });
});
