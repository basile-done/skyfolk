// Ouwe Sunderklaas on the mock dashboard: after dark the disguised players and
// the painted board in the street, neighbours guessing, the masks off; the
// children at dusk; the sewing behind the curtain; the 13th with the masks on
// pegs and the leftovers; wind, rain, a phone and no cards. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ouwe-sunderklaas-nl";
const cfg = (wx, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-10-01", temperature: 6, ...wx } });
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
// Actors of a name shown on the screen; a recorder of what was seen (every 40 ms).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__names = new Set();
  window.__sheets = { "box-player": new Set(), "cap-player": new Set() };
  window.__balloons = new Set();
  window.__x = {}; // name → [least, most] left edge seen
  setInterval(() => {
    for (const el of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (__seen(el.dataset.sfActor).includes(el)) {
      const n = el.dataset.sfActor, l = __rect(el).left, x = __x[n] || (__x[n] = [l, l]);
      window.__names.add(n);
      __x[n] = [Math.min(x[0], l), Math.max(x[1], l)];
    }
    for (const n of Object.keys(__sheets)) for (const a of __seen(n)) __sheets[n].add(a.querySelector("img.st").src);
    for (const k of ["say", "guess"]) if (document.querySelector(`#skyfolk-show .os-${k}`)) __balloons.add(k);
  }, 40);
});
const setUp = async (p) => {
  await install(p);
  await p.evaluate(() => { 
    window.__set = (sel) => T.decor("osk-set").map((b) => b.querySelector(sel)).find(Boolean) || null;
    // the house's frame now, or -1 without a house
    window.__house = () => { const img = __set(".os-house img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) : -1; };
  });
  await until(p, () => T.decor("osk-set").length === 1, null, 20000);
};
// __spr: the show's painted sheets, to tell which one an actor shows.
const sheets = (p) => p.evaluate((id) => { window.__spr = sfTest.season(id).internals.sprites(); }, ID);
const PLAYERS = ["sheet-player", "box-player", "sack-player", "cap-player"];

describe("Ouwe Sunderklaas", () => {
  h.test("after dark: the four disguises and the board stand in the street, two neighbours guess, then the masks come off", async (p) => {
    await setUp(p);
    await until(p, (names) => names.every((n) => __seen(n).length) && __seen("board").length && __seen("neighbour").length === 2, PLAYERS, 30000);
    await until(p, () => __balloons.has("say") && __balloons.has("guess"), null, 30000);
    // then without the mask: the bare sheet itself, on every player
    await sheets(p);
    await until(p, () => [["sheet-player", "sheetBare"], ["box-player", "boxBare"], ["sack-player", "sackBare"], ["cap-player", "oldBare"]]
      .every(([n, s]) => { const a = __seen(n)[0]; return a && a.querySelector("img.st").src === __spr[s].url; }), null, 40000);
    await until(p, () => __seen("box-player").length === 0, null, 40000);
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 150000 });

  h.test("after dark: everybody stands apart, on the card top", async (p) => {
    await setUp(p);
    await until(p, () => __balloons.has("say"), null, 30000);
    const r = await p.evaluate((names) => [...names, "board"].flatMap((n) => __seen(n).map((a) => { const q = __rect(a); return [n, q.left, q.right, q.bottom]; })), PLAYERS);
    const l = r.slice().sort((a, b) => a[1] - b[1]);
    for (let i = 1; i < l.length; i++) assert.ok(l[i][1] >= l[i - 1][2] - 8, `${l[i][0]} on ${l[i - 1][0]}: ${l[i][1]} ${l[i - 1][2]}`);
    assert.ok(Math.max(...r.map((x) => x[3])) - Math.min(...r.map((x) => x[3])) <= 4, "one ground line");
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 90000 });

  h.test("dusk: three masked children with a small board, two grown-ups watching; no grown-up in disguise", async (p) => {
    await setUp(p);
    await until(p, () => ["kid-plate", "kid-carton", "kid-bag"].every((n) => __seen(n).length) && __seen("neighbour").length === 2, null, 30000);
    await until(p, () => __balloons.has("say"), null, 20000);
    assert.deepEqual(await p.evaluate((n) => n.filter((x) => __names.has(x)), PLAYERS), []);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dawn: the curtain half open on somebody sewing", async (p) => {
    await setUp(p);
    await until(p, () => [3, 4].includes(__house()), null, 30000);
    assert.equal(await p.evaluate(() => __seen("sheet-player").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dawn", rising: true }), timeout: 60000 });

  h.test("morning: a neighbour carries the board home under its cloth and leaves it standing by the house", async (p) => {
    await setUp(p);
    await sheets(p);
    await until(p, () => __seen("carrier").some((a) => a.querySelector("img.st").src === __spr.laden.url) && !__set(".os-cloth"), null, 30000);
    await until(p, () => !!__set(".os-cloth"), null, 30000);
    await until(p, () => !__seen("carrier").length, null, 30000);
    assert.ok(await p.evaluate(() => !!__set(".os-cloth")), "the board stays when he has gone");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the small hours: the sewer's shadow on the lit curtain, the board under its cloth", async (p) => {
    await setUp(p);
    await until(p, () => [1, 2].includes(__house()) && !!__set(".os-cloth"), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the afternoon: a masked face at the window by daylight, and a passer-by", async (p) => {
    await setUp(p);
    await until(p, () => __house() === sfTest.season("ouwe-sunderklaas-nl").internals.HOUSE_DAY + 5, null, 30000);
    await until(p, () => __seen("passer-by").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("the small hours of the 13th in rain: two players walk home, the masks off, under umbrellas", async (p) => {
    await setUp(p);
    await until(p, () => ["sack-player", "box-player"].every((n) => __seen(n).length && __seen(n)[0].querySelector('[data-look="umbrella"]')), null, 30000);
    await sheets(p);
    assert.ok(await p.evaluate(() => __seen("sack-player")[0].querySelector("img").src === __spr.sackBare.url));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: true }, "after"), timeout: 60000 });

  h.test("dawn on the 13th: a neighbour before the pegs, with no table lamp lit", async (p) => {
    await setUp(p);
    await until(p, () => __seen("neighbour").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => !__set(".os-tablelamp") && !__set(".os-house")));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dawn", rising: true }, "after"), timeout: 60000 });

  h.test("fog: the bank in the evening, no house, and the players come out of it", async (p) => {
    await setUp(p);
    await until(p, () => !!__set(".os-fog") && !__set(".os-house") && __seen("sheet-player").length && __seen("board").length, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "night", rising: false }), timeout: 60000 });

  h.test("snow at dusk: it lies on the children and on their board", async (p) => {
    await setUp(p);
    await until(p, () => ["board", "kid-plate", "neighbour"].every((n) => __seen(n).length && __seen(n)[0].querySelector('[data-look="snow"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dusk", rising: false }), timeout: 60000 });

  h.test("the 13th: two neighbours at the table under the masks on their pegs", async (p) => {
    await setUp(p);
    await until(p, () => __seen("eater").length === 2 && !!__set(".os-table"), null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }, "after"), timeout: 60000 });

  h.test("wind: one player keeps both hands on the board; the paper cap blows off and its wearer goes after it", async (p) => {
    await setUp(p);
    await until(p, () => __balloons.has("say"), null, 40000);
    // his hands reach the frame of the board
    assert.ok(await p.evaluate(() => { const a = __rect(__seen("box-player")[0]), b = __rect(__seen("board")[0]); return a.left < b.right && a.right > b.right; }));
    await until(p, () => __seen("paper-cap").length === 1, null, 40000);
    const x0 = await p.evaluate(() => __rect(__seen("cap-player")[0]).left);
    await p.evaluate(() => { delete __x["cap-player"]; });
    await until(p, () => !__seen("paper-cap").length, null, 15000);
    const [, most] = await p.evaluate(() => __x["cap-player"]);
    assert.ok(most - x0 >= 40, `he ran ${most - x0} px`);
    assert.equal(await p.evaluate(() => __sheets["cap-player"].size), 2);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "night", rising: false }), timeout: 120000 });

  h.test("rain: the players under an awning, umbrellas over the neighbours alone", async (p) => {
    await setUp(p);
    await until(p, () => !!__set(".os-awning") && __seen("sheet-player").length && __seen("neighbour").length === 2, null, 30000);
    const r = await p.evaluate((names) => [names.some((n) => __seen(n).some((a) => a.querySelector('[data-look="umbrella"]'))), __seen("neighbour").every((a) => a.querySelector('[data-look="umbrella"]'))], PLAYERS);
    assert.deepEqual(r, [false, true]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("a storm: one player holds the board with no umbrella, nobody's head reaches the awning, and the cap is chased", async (p) => {
    await setUp(p);
    await until(p, () => __balloons.has("say") && !!__set(".os-awning"), null, 40000);
    const r = await p.evaluate((names) => {
      const a = __rect(__seen("box-player")[0]), b = __rect(__seen("board")[0]), roof = __rect(__set(".os-awning"));
      return {
        hands: a.left < b.right && a.right > b.right,
        umbrellas: names.filter((n) => __seen(n).some((x) => x.querySelector('[data-look="umbrella"]'))),
        tops: names.flatMap((n) => __seen(n).map((x) => __rect(x).top)), canvas: roof.top + 14,
      };
    }, PLAYERS);
    assert.ok(r.hands, "his hands reach the frame");
    assert.deepEqual(r.umbrellas, []);
    assert.ok(r.tops.length >= 3 && Math.min(...r.tops) >= r.canvas - 2, JSON.stringify(r));
    await until(p, () => __seen("paper-cap").length === 1, null, 40000);
    await until(p, () => __seen("cap-player").length === 1 && !__seen("paper-cap").length, null, 15000);
    // and the masks come off under it as on any night
    await sheets(p);
    await until(p, () => { const a = __seen("cap-player")[0]; return a && a.querySelector("img.st").src === __spr.oldBare.url; }, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "night", rising: false }), timeout: 120000 });

  h.test("the morning in rain: no umbrella while both hands hold the board, one once it stands", async (p) => {
    await setUp(p);
    await sheets(p);
    const laden = () => p.evaluate(() => __seen("carrier").filter((a) => a.querySelector("img.st").src === __spr.laden.url).map((a) => !!a.querySelector('[data-look="umbrella"]')));
    await until(p, () => __seen("carrier").some((a) => a.querySelector("img.st").src === __spr.laden.url), null, 30000);
    assert.deepEqual(await laden(), [false]);
    await until(p, () => !!__set(".os-cloth") && __seen("carrier").some((a) => a.querySelector("img.st").src === __spr.green.url && a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("a phone: the players and the neighbours fit on the screen", async (p) => {
    await setUp(p);
    await until(p, () => __seen("sheet-player").length && __seen("neighbour").length && __balloons.has("say"), null, 40000);
    assert.ok(await p.evaluate(() => __seen("sheet-player")[0].getBoundingClientRect().right <= innerWidth));
  }, { mode: "window", viewport: PHONE, cfg: cfg(NIGHT), timeout: 90000 });

  h.test("no cards: the street stands on the bottom edge and the play goes on", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector("#skyfolk-show .os-edge") && __seen("sheet-player").length && __balloons.has("say"), null, 40000);
    assert.ok(await p.evaluate(() => Math.abs(__rect(__seen("sheet-player")[0]).bottom - innerHeight) <= 8));
    assert.equal(await p.evaluate(() => T.decor("osk-set").length), 0);
  }, { mode: "window", cfg: cfg(NIGHT), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  // Two tile columns on phones of every width: cards from about 175 to 235 px, where a scene is just too wide for
  // the card or just fits it. Each scene plays, on a card or on the bottom edge.
  const M = { condition: "sunny", phase: "morning", rising: true }, SMALL = { condition: "clear-night", phase: "night", rising: true };
  for (const [scene, part, wx, name, widths] of [
    ["carrying", "day", M, "carrier", [390, 410, 430]], ["naklazen", "after", M, "eater", [410, 430]], ["home", "after", SMALL, "sack-player", [360, 410]],
    ["children", "day", { condition: "cloudy", phase: "dusk", rising: false }, "kid-plate", [410, 507]], ["playing", "day", NIGHT, "sheet-player", [410, 470]],
  ]) for (const width of widths) h.test(`narrow cards, ${width} px wide: ${scene} plays`, async (p) => {
    await install(p);
    await until(p, (n) => __seen(n).length && (T.decor("osk-set").length === 1 || !!document.querySelector("#skyfolk-show .os-edge")), name, 25000);
  }, { mode: "window", viewport: { width, height: 800 }, cfg: cfg(wx, part), query: { stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): the evening of 12 December 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "night"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-12-12", ...NIGHT } }, timeout: 60000 });
});
