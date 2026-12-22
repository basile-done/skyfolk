// Carnaval de Dunkerque on the mock dashboard: the lead day's dressing and
// waiting hat; the days' gathering, the band whose rows behind push the front
// ones, the herrings from the balcony into raised hands, the rigodon and its
// last song (hand in hand, kneeling, arms high), the ball, the quiet door;
// umbrellas, held hats and snow; a scroll in the middle of a call; the scenery
// on the bottom edge without cards to stand on; no endless animation left
// behind. Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "carnaval-de-dunkerque-fr";
const SUNNY = { condition: "sunny", phase: "afternoon" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const INIT = () => {
  const all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  // actors of that name that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (name) => all(name).filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  const S = () => sfTest.season("carnaval-de-dunkerque-fr").internals.sprites();
  // the frame of its sheet an actor shows now
  window.__frame = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform).m41 / parseFloat(a.style.width));
  // is that actor drawn from this sheet?
  window.__sheet = (name, sheets) => __vis(name).some((a) => sheets.some((k) => S()[k].url === a.querySelector("img.st").getAttribute("src")));
  // pictures of a sheet anywhere on the overlay
  window.__pics = (k) => [...document.querySelectorAll("#skyfolk-show img")].filter((i) => i.getAttribute("src") === S()[k].url);
  // the endless animations made so far that still run
  window.__endless = [];
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (k, o) { const a = animate.call(this, k, o); if (o && o.iterations === Infinity) __endless.push([this, a]); return a; };
};
const opts = (pv, wx, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, ...extra });
const seen = (p, name, n = 1, timeout = 45000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);
// a picture of this sheet stands in the show's decoration
const stage = (p, sheet, timeout = 45000) => until(p, (k) => { const u = sfTest.season("carnaval-de-dunkerque-fr").internals.sprites()[k].url; return T.decor("carnaval").some((b) => [...b.querySelectorAll("img")].some((i) => i.getAttribute("src") === u)); }, sheet, timeout);
const NO_CARD = { sections: "4", tiles: "2", cols: "2", stack: "0" }; // one row right under the strip: no room to stand on

describe("Carnaval de Dunkerque", () => {
  h.test("the lead day: a trunk, the one dressing and the umbrella going up", async (p) => {
    await stage(p, "trunk");
    await seen(p, "kd-dresser");
    await until(p, () => __pics("bits").length > 0, null, 20000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="kd-dresser"] [data-look="brolly"]'), null, 45000);
  }, opts(`${ID}:lead`, { condition: "sunny", phase: "morning" }, { timeout: 90000 }));

  h.test("the lead day before dawn: the hat waits on its stand, a gull walks by", async (p) => {
    await stage(p, "stand");
    await seen(p, "kd-gull");
    assert.equal(await p.evaluate(() => __vis("kd-dresser").length), 0);
  }, opts(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 90000 }));

  h.test("a day's morning: three gather, one under an umbrella, call like gulls and link arms", async (p) => {
    await seen(p, "kd-reveller", 3);
    assert.equal(await p.evaluate(() => __vis("kd-reveller").filter((a) => a.querySelector('[data-look="brolly"]')).length), 1);
    await seen(p, "kd-gull");
    await until(p, () => !!document.querySelector('#skyfolk-show [data-look="call"]'), null, 20000);
    await seen(p, "kd-row");
  }, opts(`${ID}:day`, { condition: "sunny", phase: "morning" }, { timeout: 90000 }));

  h.test("a scroll in the middle of a call leaves no mark on the screen", async (p) => {
    await until(p, () => __pics("call").length > 0, null, 45000);
    await p.evaluate(() => window.scrollTo(0, 60));
    await until(p, () => __pics("call").length === 0 && !__vis("kd-reveller").length, null, 3000);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "morning" }, { timeout: 90000 }));

  h.test("a scroll in the push: the notes in the air go with the band", async (p) => {
    await until(p, () => __pics("note").length > 0, null, 45000);
    await p.evaluate(() => window.scrollTo(0, 60));
    await until(p, () => __pics("note").length === 0 && !__vis("kd-band").length, null, 1500);
  }, opts(`${ID}:day`, SUNNY, { timeout: 90000 }));

  h.test("a day's afternoon: the drum major leads; the rows behind shove the front ones, who stand fast", async (p) => {
    await seen(p, "kd-drum-major");
    for (const k of ["kd-drum", "kd-band", "kd-pushers"]) await seen(p, k);
    // the drum major walks ahead of the front rows, those ahead of the ones behind
    const [major, band, push, dir] = await p.evaluate(() => {
      const x = (n) => { const r = __rect(__vis(n)[0]); return r.left + r.width / 2; };
      return [x("kd-drum-major"), x("kd-band"), x("kd-pushers"), __vis("kd-drum-major")[0].querySelector(".fl").style.transform ? -1 : 1];
    });
    assert.ok((major - band) * dir > 0 && (band - push) * dir > 0, `${major} ${band} ${push} ${dir}`);
    // while the front rows are braced (frames 2 and 3): where both groups were
    const at = await p.evaluate(async () => {
      const got = [], end = performance.now() + 20000;
      while (performance.now() < end) {
        const b = __vis("kd-band")[0], q = __vis("kd-pushers")[0], f = b && __frame(b);
        if (b && q && (f === 2 || f === 3)) got.push([f, Math.round(__rect(b).left), Math.round(__rect(q).left)]);
        else if (got.length > 20) break;
        await new Promise((r) => requestAnimationFrame(r));
      }
      return got;
    });
    assert.ok(at.some(([f]) => f === 3), "the front rows take the weight");
    const span = (l) => Math.max(...l) - Math.min(...l);
    assert.equal(span(at.map((a) => a[1])), 0, "the front rows do not move");
    assert.ok(span(at.map((a) => a[2])) >= 24, `the rows behind surge: ${span(at.map((a) => a[2]))} px`);
  }, opts(`${ID}:day`, SUNNY, { timeout: 120000 }));

  h.test("the herrings: from the town hall through the air into raised hands", async (p) => {
    await stage(p, "hall", 60000);
    await seen(p, "kd-crowd");
    // one in the air (the stage's own child), out of the balcony's hands
    await until(p, () => __pics("herring").some((i) => !i.closest(".a")), null, 15000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="kd-crowd"] [data-look="herring"]').length >= 2, null, 15000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="kd-catcher"] [data-look="herring"]'), null, 20000);
    // the last one is thrown: the balcony's hands are empty or down
    const f = await p.evaluate(() => { const i = document.querySelector("#skyfolk-decor .kd-hands img"), sp = sfTest.season("carnaval-de-dunkerque-fr").internals.sprites().hands; return -new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / sp.w; });
    assert.ok([4, 5, 7, 8].includes(Math.round(f)), `frame ${f}`);
  }, opts(`${ID}:day`, SUNNY, { timeout: 150000 }));

  h.test("in the rain more umbrellas go up, over the band and under the balcony", async (p) => {
    await seen(p, "kd-band");
    assert.ok(await p.evaluate(() => __sheet("kd-band", ["hold4wet", "hold3wet", "hold2wet"]) && __sheet("kd-pushers", ["push4wet", "push3wet", "push2wet"])));
    await seen(p, "kd-crowd", 1, 60000);
    assert.ok(await p.evaluate(() => __sheet("kd-crowd", ["reach5wet", "reach3wet"])));
  }, opts(`${ID}:day`, { condition: "rainy", phase: "afternoon" }, { timeout: 150000 }));

  h.test("in a wind hats are held and feathers fly", async (p) => {
    await seen(p, "kd-band");
    assert.ok(await p.evaluate(() => __sheet("kd-band", ["hold4wind", "hold3wind", "hold2wind"])));
    await until(p, () => __pics("bits").length > 0, null, 20000);
  }, opts(`${ID}:day`, { condition: "windy", phase: "afternoon" }, { timeout: 90000 }));

  h.test("in snow the rows go on, snow on their hats", async (p) => {
    await seen(p, "kd-band");
    assert.ok(await p.evaluate(() => !!__vis("kd-band")[0].querySelector('[data-look="snow"]')));
  }, opts(`${ID}:day`, { condition: "snowy", phase: "afternoon" }, { timeout: 90000 }));

  h.test("in a storm the band still comes, under its umbrellas", async (p) => {
    await seen(p, "kd-drum-major");
    assert.ok(await p.evaluate(() => __sheet("kd-band", ["hold4wet", "hold3wet", "hold2wet"])));
  }, opts(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }, { timeout: 90000 }));

  h.test("a day's dusk: the crowd turns round the bandstand, then hand in hand, kneeling, arms high; nothing left running", async (p) => {
    await stage(p, "kiosk");
    const round = () => p.evaluate(() => [...document.querySelectorAll("#skyfolk-decor .kd-ring")].map((e) => +getComputedStyle(e).opacity));
    await until(p, () => [...document.querySelectorAll("#skyfolk-decor .kd-ring")].length === 2, null, 10000);
    assert.deepEqual(await round(), [1, 1]);
    const lamps = () => p.evaluate(() => document.querySelectorAll("#skyfolk-decor .glow").length);
    const lit = await lamps();
    assert.ok(lit > 0, "the bandstand's lamps");
    await seen(p, "kd-song");
    for (const f of [0, 1, 2, 3]) await until(p, (f) => __vis("kd-song").some((a) => __frame(a) === f), f, 15000);
    // the round has faded away behind the song, the lamps are the same
    assert.deepEqual(await round(), [0, 0]);
    assert.equal(await lamps(), lit);
    await until(p, () => !__vis("kd-song").length, null, 10000);
    // a second start and a redraw after a scroll
    await seen(p, "kd-reveller");
    await p.evaluate(() => window.scrollTo(0, 60));
    await until(p, () => !__vis("kd-reveller").length, null, 5000);
    await seen(p, "kd-reveller", 1, 30000);
    const [made, left] = await p.evaluate(() => [__endless.length, __endless.filter(([e, a]) => !e.isConnected && a.playState !== "idle").length]);
    assert.ok(made > 100, `the round was drawn twice: ${made}`);
    assert.equal(left, 0, "endless animations of pictures that are gone");
  }, opts(`${ID}:day:1`, { condition: "sunny", phase: "dusk", band: "freezing" }, { timeout: 150000 }));

  h.test("a day's evening: the lit hall and revellers going in", async (p) => {
    await stage(p, "ball");
    await seen(p, "kd-reveller", 2);
  }, opts(`${ID}:day:2`, { condition: "clear-night", phase: "night", rising: false }, { timeout: 90000 }));

  h.test("a day's dawn: the door with the umbrella, a gull and nobody else", async (p) => {
    await stage(p, "door");
    await seen(p, "kd-gull");
    assert.equal(await p.evaluate(() => __vis("kd-reveller").length + __vis("kd-band").length), 0);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "dawn" }, { timeout: 90000 }));

  for (const [phase, sheet, who] of [["dusk", "kiosk", "kd-reveller"], ["night", "ball", "kd-reveller"], ["afternoon", "hall", "kd-crowd"]]) h.test(`without a card to stand on: the ${sheet} stands on the bottom edge (${phase})`, async (p) => {
    await seen(p, "kd-scenery", 1, 60000);
    await seen(p, who);
    const [has, bottom, vh, decor] = await p.evaluate((k) => { const a = __vis("kd-scenery")[0]; return [__pics(k).some((i) => a.contains(i)), __rect(a).bottom, innerHeight, T.decor("carnaval").length]; }, sheet);
    assert.ok(has, sheet);
    assert.ok(Math.abs(bottom - vh) <= 1, `${bottom} of ${vh}`);
    assert.equal(decor, 0);
  }, opts(`${ID}:day`, { condition: "sunny", phase, ...(phase === "night" ? { condition: "clear-night", rising: false } : {}) }, { query: NO_CARD, timeout: 120000 }));

  h.test("on a phone the band still walks on a card, inside the screen", async (p) => {
    await seen(p, "kd-band");
    const r = await p.evaluate(() => { const b = __rect(__vis("kd-band")[0]); return [b.left, b.right, innerWidth]; });
    assert.ok(r[0] >= 0 && r[1] <= r[2], String(r));
  }, opts(`${ID}:day`, SUNNY, { viewport: PHONE, timeout: 90000 }));
});
