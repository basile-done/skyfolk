// Urzelnlauf on the mock dashboard: the review links, one test each (the run
// and the parade in the morning, the doughnuts and the visit, the frying at
// dawn, the mask on its nail, the weathers, the narrow cards and the walk).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until } from "../lib/helpers.mjs";

const h = harness();
const ID = "urzelnlauf-ro";
const INIT = () => {
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.4 && r.left < innerWidth && r.right > 0;
  });
  // the frame an actor (or a picture worn on it) shows now
  window.__f = (a, sel = "img.st") => {
    const img = a && a.querySelector(sel);
    if (!img) return -1;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__is = (name, ...f) => __vis(name).some((a) => f.includes(__f(a)));
  window.__lash = (name) => { const a = __vis(name)[0]; return a ? __f(a, '[data-look="lash"] img') : -1; };
  window.__x = (a) => { const r = __rect(a); return (r.left + r.right) / 2; };
  window.__sheet = (name) => { const a = __vis(name)[0], S = sfTest.season("urzelnlauf-ro").internals.sprites(); return a && Object.keys(S).find((k) => a.querySelector("img.st").src === S[k].url); };
};
const at = (tokens, extra = {}) => ({ mode: "window", init: INIT, timeout: 150000, query: { shows: ID, sf_preview: `${ID}:day:0,${tokens},2027-01-31`, demo: "home" }, ...extra });
const MORNING = "sunny,morning,rising:1,1", AFTER = "sunny,afternoon,rising:0,1", DUSK = "partlycloudy,dusk,rising:0,1";
const wait = (p, fn, arg) => until(p, fn, arg, 60000);

describe("Urzelnlauf", () => {
  h.test("1 and 2: tongs with a doughnut held out to a child who takes it with both hands; then open tongs, a tilted mask, the child biting", async (p) => {
    await wait(p, () => __is("urzel", 6) && __is("child", 5));
    assert.match(await p.evaluate(() => __sheet("urzel")), /^tall_/);
    await wait(p, () => __is("urzel", 7) && __is("child", 6));
    await wait(p, () => __is("urzel", 10, 11) && __is("child", 26));
  }, at(AFTER));

  h.test("3 and 4: one crack overhead with nobody within three body widths; the small one flops, then cracks a little", async (p) => {
    await wait(p, () => __lash("urzel") === 3);
    const near = await p.evaluate(() => { const me = __x(__vis("urzel")[0]); return Math.min(...["urzel-two", "urzel-kid"].flatMap((n) => __vis(n)).map((a) => Math.abs(__x(a) - me))); });
    assert.ok(near >= 96, `${near}`);
    await wait(p, () => __lash("urzel-kid") === 0);
    await wait(p, () => __lash("urzel-kid") === 3);
  }, at(MORNING));

  h.test("5: the chest on poles, the bear beside its keeper, the hoop swinger", async (p) => {
    await wait(p, () => ["chest", "bear", "keeper", "hoop"].every((n) => __vis(n).length));
    await wait(p, () => __vis("urzel-two").length > 0 && __vis("hoop").length > 0);
  }, at(MORNING));

  h.test("6: at dusk a gloved hand raised before the door, then the tray", async (p) => {
    await wait(p, () => __is("urzel", 19, 20));
    await wait(p, () => __is("householder", 11, 12, 13, 14, 15));
    assert.equal(await p.evaluate(() => __vis("door").length), 1);
  }, at(DUSK));

  h.test("7: at dusk the small one cracks out on the open side while the big ones clap", async (p) => {
    await wait(p, () => __lash("urzel-kid") === 3);
    await wait(p, () => __is("urzel", 16, 17) && __is("urzel-two", 16, 17));
  }, at(DUSK));

  h.test("8: at dawn doughnuts on a cloth and a small strip suit on the door", async (p) => {
    await wait(p, () => __is("cloth", 3) && __vis("suit").length === 1 && __vis("pot").length === 1);
  }, at("sunny,dawn,rising:1,1"));

  h.test("9: in the small hours the mask on its nail and the cat, no tail", async (p) => {
    await wait(p, () => __vis("mask").length === 1 && __is("cat", 4));
    assert.equal(await p.evaluate(() => __vis("hemp").length), 0);
  }, at("clear-night,night,rising:1,1"));

  h.test("9: at night the tail hangs too and the cat paws it", async (p) => {
    await wait(p, () => __vis("mask").length === 1 && __vis("hemp").length === 1 && __is("cat", 5));
  }, at("clear-night,night,rising:0,1"));

  h.test("10: in snow the run leaves three lines of prints", async (p) => {
    await wait(p, () => T.decor("urzel-prints").length === 1);
    assert.ok((await p.evaluate(() => new Set([...T.decor("urzel-prints")[0].querySelectorAll("img")].map((i) => i.style.top)).size)) === 3);
  }, at("snowy,morning,rising:1,freezing,-3"));

  h.test("11: in rain wet strips, no umbrella", async (p) => {
    await wait(p, () => __is("urzel", 6) && __is("child", 5));
    assert.equal(await p.evaluate(() => __sheet("urzel")), "tall_wet_strap");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, at("rainy,afternoon,rising:0,4"));

  h.test("12: in a storm no crack, and the hoop on the shoulder", async (p) => {
    await wait(p, () => __vis("urzel-two").length > 0);
    let cracked = false;
    const t = Date.now();
    while (Date.now() - t < 60000 && !(await p.evaluate(() => __vis("hoop").length))) {
      cracked ||= await p.evaluate(() => !!document.querySelector('[data-look="lash"]'));
      await p.waitForTimeout(200);
    }
    assert.equal(cracked, false);
    assert.equal(await p.evaluate(() => __sheet("hoop")), "hoopHood");
  }, at("lightning-rainy,morning,rising:1,4"));

  h.test("13: when mild the tall one lifts its mask's lower edge", async (p) => {
    await wait(p, () => __is("urzel", 18));
  }, at("sunny,morning,rising:1,10"));

  h.test("14: on a narrow card one Urzel with tongs and one townsperson", async (p) => {
    await wait(p, () => __is("urzel", 6) && __is("child", 5));
    assert.equal(await p.evaluate(() => __vis("urzel-two").length + __vis("woman").length), 0);
  }, at(AFTER, { viewport: { width: 400, height: 800 }, query: { shows: ID, sf_preview: `${ID}:day:0,${AFTER},2027-01-31`, cols: 2, stack: "0" } }));

  h.test("15: no wide card: along the bottom edge one crack, then a doughnut for a child", async (p) => {
    await wait(p, () => __lash("urzel") === 3);
    await wait(p, () => __is("urzel-two", 7) && __is("child", 6));
    const y = await p.evaluate(() => innerHeight - __rect(__vis("child")[0]).bottom);
    assert.ok(Math.abs(y) < 12, `${y}`);
  }, at(MORNING, { query: { shows: ID, sf_preview: `${ID}:day:0,${MORNING},2027-01-31`, cols: 4, stack: "0" } }));

  h.test("a scene stopped halfway (a scroll) leaves no error", async (p) => {
    await wait(p, () => __is("urzel", 6));
    await p.mouse.wheel(0, 300);
    await p.waitForTimeout(2500);
  }, at(AFTER));

  h.test("a run stopped in the middle of a crack leaves no error", async (p) => {
    await wait(p, () => __lash("urzel") >= 1);
    await p.mouse.wheel(0, 300);
    await p.waitForTimeout(2500);
  }, at(MORNING));
});
