// Carnaval de Dunkerque on the mock dashboard: the lead day's dressing and
// waiting hat; the days' gathering, the band with its ranks and drum major,
// the herrings from the balcony, the rigodon and its last song, the ball, the
// quiet door; the umbrellas in the rain; the walk along the bottom edge
// without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "carnaval-de-dunkerque-fr";
const SUNNY = { condition: "sunny", phase: "afternoon" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const INIT = () => {
  // actors of that name that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
};
const opts = (pv, wx, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, ...extra });
const seen = (p, name, n = 1, timeout = 45000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);
const stage = (p, sel, timeout = 45000) => until(p, (sel) => T.decor("carnaval").some((b) => b.querySelector(sel)), sel, timeout);

describe("Carnaval de Dunkerque", () => {
  h.test("the lead day: a trunk, the one dressing and the umbrella going up", async (p) => {
    await stage(p, "img");
    await seen(p, "kd-dresser");
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="kd-dresser"] [data-look="brolly"]'), null, 45000);
  }, opts(`${ID}:lead`, { condition: "sunny", phase: "morning" }, { timeout: 90000 }));

  h.test("the lead day before dawn: the hat waits on its stand, a gull walks by", async (p) => {
    await stage(p, "img");
    await seen(p, "kd-gull");
    assert.equal(await p.evaluate(() => __vis("kd-dresser").length), 0);
  }, opts(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 90000 }));

  h.test("a day's morning: revellers gather, call like gulls and link arms", async (p) => {
    await seen(p, "kd-reveller", 3);
    await seen(p, "kd-gull");
    await seen(p, "kd-row");
  }, opts(`${ID}:day`, { condition: "sunny", phase: "morning" }, { timeout: 90000 }));

  h.test("a day's afternoon: the drum major, the players and the ranks; then the herrings from the balcony", async (p) => {
    await seen(p, "kd-drum-major");
    for (const k of ["kd-drum", "kd-band"]) await seen(p, k);
    // the drum major walks ahead of the band
    const [major, band, dir] = await p.evaluate(() => {
      const x = (n) => { const r = __rect(__vis(n)[0]); return r.left + r.width / 2; };
      return [x("kd-drum-major"), x("kd-band"), __vis("kd-drum-major")[0].querySelector(".fl").style.transform ? -1 : 1];
    });
    assert.ok((major - band) * dir > 0, `${major} ${band} ${dir}`);
    await seen(p, "kd-crowd", 1, 60000);
    await stage(p, ".kd-hands");
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="kd-catcher"] [data-look="herring"]'), null, 60000);
  }, opts(`${ID}:day`, SUNNY, { timeout: 150000 }));

  h.test("in the rain the reveller under the balcony brings an umbrella, and the band has more of them", async (p) => {
    await seen(p, "kd-band");
    const rain = await p.evaluate(() => {
      const S = sfTest.season("carnaval-de-dunkerque-fr").internals.sprites(), src = __vis("kd-band")[0].querySelector("img").getAttribute("src");
      return [S.march6rain.url, S.march4rain.url].includes(src);
    });
    assert.ok(rain, "the band's sheet with more umbrellas");
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="kd-catcher"] [data-look="brolly"]'), null, 60000);
  }, opts(`${ID}:day`, { condition: "rainy", phase: "afternoon" }, { timeout: 150000 }));

  h.test("a day's dusk: the crowd turns round the bandstand, then sings hand in hand in front of it", async (p) => {
    await stage(p, ".kd-kiosk");
    await stage(p, '.kd-d[data-side="front"]');
    await seen(p, "kd-song");
    await until(p, () => T.decor("carnaval").every((b) => !b.querySelector(".kd-d")), null, 10000);
  }, opts(`${ID}:day:1`, { condition: "sunny", phase: "dusk", band: "freezing" }, { timeout: 120000 }));

  h.test("a day's evening: the lit hall and revellers going in", async (p) => {
    await stage(p, ".kd-ball");
    await seen(p, "kd-reveller", 2);
  }, opts(`${ID}:day:2`, { condition: "clear-night", phase: "night", rising: false }, { timeout: 90000 }));

  h.test("a day's dawn: the door with the umbrella, a gull and nobody else", async (p) => {
    await stage(p, "img");
    await seen(p, "kd-gull");
    assert.equal(await p.evaluate(() => __vis("kd-reveller").length + __vis("kd-band").length), 0);
  }, opts(`${ID}:day`, { condition: "sunny", phase: "dawn" }, { timeout: 90000 }));

  h.test("on a phone the band still walks on a card, inside the screen", async (p) => {
    await seen(p, "kd-band");
    const r = await p.evaluate(() => { const b = __rect(__vis("kd-band")[0]); return [b.left, b.right, innerWidth]; });
    assert.ok(r[0] >= 0 && r[1] <= r[2], String(r));
  }, opts(`${ID}:day`, SUNNY, { viewport: PHONE, timeout: 90000 }));
});
