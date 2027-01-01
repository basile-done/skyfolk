// Maiblasen on the mock dashboard: the climb and the sunrise on the hill, the
// march and the serenades, the instruments at rest, each weather's change, a
// narrow card and the walk along the bottom of a screen with no card wide
// enough; a scene cut halfway. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, prepareShow } from "../lib/helpers.mjs";

const h = harness();
const ID = "maiblasen-ro";
const wx = (o) => ({ condition: "sunny", temperature: 13, phase: "dawn", date: "2027-05-01", ...o });
const view = (viewport = PHONE) => ({ mode: "window", viewport, timeout: 400000, cfg: { ...only(ID) } });
const F = { stand: 4, back: 5, play: [7, 8], march: [9, 10, 11, 12], count: 13, brow: [15, 16], knee: 17, cap: 18, greet: 19, hold: 23, capHold: 30 };

// Every 100 ms: who is on screen, in which pose, and what the scenery shows.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  // a figure half there must be walking, unless the whole picture is fading with it
  window.__still = [];
  const last = new Map();
  setInterval(() => {
    const faded = [...document.querySelectorAll("#skyfolk-decor [data-sf-decor]")].some((d) => d.getAnimations({ subtree: true }).some((a) => a.playState === "running"));
    document.querySelectorAll("#skyfolk-show [data-sf-actor]").forEach((a) => {
      const o = +getComputedStyle(a).opacity, x = a.getBoundingClientRect().left;
      if (o > 0.15 && o < 0.85 && !faded && last.has(a) && Math.abs(x - last.get(a)) < 0.5) window.__still.push([a.dataset.sfActor, Math.round(x), o]);
      last.set(a, x);
    });
    const root = document.querySelector("#skyfolk-show");
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const all = (n) => (root ? [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter(seen) : []);
    const frame = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / a.offsetWidth);
    const q = (s) => document.querySelectorAll(`#skyfolk-decor ${s}`);
    const men = all("bandsman");
    window.__rec.push({
      n: men.length, who: men.map((a) => a.dataset.n).join(""), f: men.map(frame), x: men.map((a) => Math.round(a.getBoundingClientRect().left)),
      src: men.map((a) => a.querySelector("img.st").src.length), kids: all("child").length, old: all("old-man").map(frame)[0], cat: all("cat").length,
      woman: all("woman").length, host: all("host").length,
      pastry: men.map((a) => a.querySelectorAll('[data-look="pastry"]:not([data-sf-leaving])').length),
      tray: root ? all("woman").map((a) => a.querySelectorAll('[data-look="pastry"]:not([data-sf-leaving])').length)[0] : undefined,
      umbrella: !!(root && root.querySelector('[data-look="umbrella"]')), cloth: !!(root && root.querySelector('[data-look="cloth"]')),
      notes: root ? root.querySelectorAll(":scope > .st-frame, :scope > *:not([data-sf-actor])").length : 0,
      decor: [...new Set([...q("[data-sf-decor]:not([data-sf-weather])")].map((d) => d.dataset.sfDecor))],
      lit: q('[data-win="lit"]').length, hill: q("[data-hill]").length, barn: q("[data-doorway]").length, fog: q("[data-fog]").length,
      open: [...q("[data-window], [data-door]")].map((e) => e.dataset.window || e.dataset.door)[0], gran: q("[data-gran]").length, eaves: q("[data-eaves]").length,
      rest: q("[data-rest]").length,
      cock: (() => { const c = document.querySelector("#skyfolk-decor [data-rooster] img, #skyfolk-decor img[data-rooster]"); return c ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(c).transform).m41 / c.parentElement.offsetWidth) : -1; })(),
      puff: !!(root && [...root.querySelectorAll("img")].some((i) => i.src === sfTest.season("maiblasen-ro").internals.sprites().puff.url)),
    });
  }, 100);
});
const play = async (p, n = 1) => { for (let i = 0; i < n; i++) await p.evaluate(() => wb.playSeasonal("maiblasen-ro:day")); };
const start = async (p, o) => { await prepareShow(p, ID, "day", { weather: wx(o) }); await install(p); };
const rec = (p) => p.evaluate(() => window.__rec);
const noStandingFade = async (p) => assert.deepEqual(await p.evaluate(() => window.__still), []);
const any = (r, ok, what) => assert.ok(r.some(ok), what || ok.toString());

describe("Maiblasen", () => {
  h.test("dawn: the climb with the hand on the knee, the same men stay for the count, five playing, two windows, the handkerchief", async (p) => {
    await start(p, {});
    await play(p);
    let r = await rec(p);
    const count = r.findIndex((s) => s.f[0] === F.count), knee = r.findIndex((s) => s.f.includes(F.knee));
    assert.ok(knee >= 0 && count > knee, "the climb, then the count");
    assert.ok(r.slice(knee, count).every((s) => s.n === 5), "nobody vanishes between the climb and the sunrise");
    assert.ok(r.slice(0, count).every((s) => !s.f.some((f) => F.play.includes(f))), "nothing is played on the way up");
    any(r, (s) => s.n === 5 && s.f.every((f) => f === F.back));
    any(r, (s) => s.n === 5 && s.f.every((f) => F.play.includes(f)) && s.lit === 2 && s.hill === 1);
    any(r, (s) => F.brow.includes(s.f[s.who.indexOf("4")]));
    any(r, (s) => s.cock === 2, "the rooster crows");
    assert.ok(r.every((s) => !s.umbrella && !s.barn && !s.kids));
    any(r, (s) => s.n === 0, "they go down and off");
    await p.evaluate(() => (window.__rec.length = 0));
    await play(p);
    r = await rec(p);
    any(r, (s) => s.f[0] === F.count && s.f.slice(1).every((f) => f === F.back));
    await noStandingFade(p);
  }, view());

  h.test("morning: the sunrise first, the march with three children and the old man, the window, the door with the tray", async (p) => {
    await start(p, { phase: "morning" });
    await play(p);
    any(await rec(p), (s) => s.hill === 1 && s.n === 5);
    await p.evaluate(() => (window.__rec.length = 0));
    await play(p);
    let r = await rec(p);
    any(r, (s) => s.kids >= 2 && s.decor.includes("mb-gate"));
    any(r, (s) => s.old === F.cap);
    any(r, (s) => s.n >= 3 && s.f.every((f) => F.march.includes(f)));
    assert.ok(r.every((s) => !s.decor.includes("mb-hill") || s.n === 0), "the hill is gone for the street");
    await p.evaluate(() => (window.__rec.length = 0));
    await play(p);
    r = await rec(p);
    any(r, (s) => s.open === "open" && s.gran === 1 && s.n === 5);
    any(r, (s) => s.open === "open" && s.f[0] === F.cap);
    await play(p);
    await p.evaluate(() => (window.__rec.length = 0));
    await play(p);
    r = await rec(p);
    any(r, (s) => s.open === "open" && s.woman === 1 && s.host === 1);
    any(r, (s) => s.n === 5 && s.pastry.join() === "1,1,1,1,2" && s.tray === 0, "one each, two for the tuba player");
    assert.ok(r.every((s) => !s.gran));
    await noStandingFade(p);
  }, view());

  h.test("afternoon: four instruments, the tuba, a cap and a cat, nobody", async (p) => {
    await start(p, { phase: "afternoon", rising: false });
    await play(p);
    const r = await rec(p);
    any(r, (s) => s.rest === 6 && s.cat === 1);
    assert.ok(r.every((s) => s.n === 0 && s.kids === 0 && s.woman === 0));
  }, view());

  h.test("dusk: nothing of this show", async (p) => {
    await start(p, { phase: "dusk", rising: false });
    await play(p);
    assert.ok((await rec(p)).every((s) => s.n === 0 && s.decor.every((d) => !d.startsWith("mb-"))));
  }, view());

  h.test("rain: hoods, no umbrella, a cloth on the tuba between pieces", async (p) => {
    await start(p, { condition: "rainy" });
    await play(p, 2);
    const r = await rec(p);
    any(r, (s) => s.cloth);
    any(r, (s) => s.n === 5 && s.f.every((f) => F.play.includes(f)) && !s.cloth);
    assert.ok(r.every((s) => !s.umbrella));
  }, view());

  h.test("storm: the row in the barn's doorway, no hill", async (p) => {
    await start(p, { condition: "lightning-rainy" });
    await play(p, 2);
    const r = await rec(p);
    any(r, (s) => s.barn === 1 && s.n === 5 && s.f.every((f) => F.play.includes(f)));
    const first = r.findIndex((s) => s.n === 5), gone = r.findIndex((s, i) => i > first && s.n < 5);
    assert.ok(r.slice(first, gone).some((s) => s.f[0] === F.count), "they walk into the barn and stay for the count");
    await noStandingFade(p);
    assert.ok(r.every((s) => !s.hill && !s.umbrella));
  }, view());

  h.test("fog: the hill above a white layer; frost: breath from the bells", async (p) => {
    await start(p, { condition: "fog" });
    await play(p, 2);
    let r;
    any(await rec(p), (s) => s.fog > 0 && s.hill === 1 && s.n === 5);
    await prepareShow(p, ID, "day", { weather: wx({ temperature: -2, feelsLike: -2 }) });
    await p.evaluate(() => {
      window.__puff = 0;
      setInterval(() => { window.__puff = Math.max(window.__puff, document.querySelectorAll("#skyfolk-show > .st-puff, #skyfolk-show [data-puff]").length); }, 100);
    });
    await play(p);
    r = await rec(p);
    any(r, (s) => s.f.every((f) => f === 28) && s.n === 5, "they blow into their hands");
    any(r, (s) => s.puff && s.f.some((f) => F.play.includes(f)), "breath from the bells");
  }, view());

  h.test("a 230 px card: three bandsmen", async (p) => {
    await start(p, {});
    await play(p, 2);
    const r = await rec(p);
    any(r, (s) => s.who === "024" && s.f.every((f) => F.play.includes(f)));
    assert.ok(r.every((s) => s.n <= 3));
  }, { ...view({ width: 500, height: 800 }), query: { cols: 2, stack: "0" } });

  h.test("no card wide enough: the band along the bottom, one bicycle in the morning", async (p) => {
    await start(p, { phase: "morning" });
    await play(p);
    const r = await rec(p);
    any(r, (s) => s.n >= 3 && s.kids === 1);
    assert.ok(r.every((s) => s.kids <= 1 && s.decor.every((d) => !d.startsWith("mb-"))));
  }, { ...view(), query: { cols: 4, stack: "0" } });

  h.test("a serenade cut halfway leaves no error", async (p) => {
    await start(p, { phase: "morning" });
    await play(p, 2);
    const third = p.evaluate(() => wb.playSeasonal("maiblasen-ro:day"));
    await until(p, () => window.__rec.some((s) => s.open === "open"), null, 60000);
    await p.evaluate(() => sfTest.SHOW.stop());
    await third;
    await p.waitForTimeout(2000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor]'), null, 20000);
  }, view());
});
