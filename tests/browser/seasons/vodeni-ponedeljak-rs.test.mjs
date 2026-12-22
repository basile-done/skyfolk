// Vodeni ponedeljak on the mock dashboard: before light the hostess and the
// jug, at dawn the table laid, in the morning the carriage with its bells
// over the horse, the jug tipped over the girl, her face free (in rain too),
// the flower and the egg; in the afternoon the dance and the bucket at the
// doorstep; from dusk the drive home, away from the girl; the weather, no
// cards, a phone, and the real date; the yard under the actors again after a
// scroll and a resize. Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vodeni-ponedeljak-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__look = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]`));
  window.__frame = (a) => { const img = a.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  window.__box = (el) => { const r = el && el.getBoundingClientRect(); return r && { l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), b: Math.round(r.bottom), x: Math.round(r.left + r.width / 2) }; };
  // every drop of water the show makes, counted as it is made
  window.__drops = 0;
  new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.dataset && n.dataset.vp === "drop") __drops++; }).observe(document.body, { childList: true, subtree: true });
  // a sheet's frame now, in the yard (or, with no card, its actor's)
  window.__prop = (k) => { const a = __seen(k)[0]; if (a) return __frame(a); const b = document.querySelector(`.vp-${k}`), i = b && b.querySelector("img"); return i ? Math.round(-new DOMMatrix(i.style.transform).e / parseFloat(b.style.width)) : null; };
  // the well's frame (wellFrame in the show: 2 ice, 4 cracked)
  window.__well = () => { const b = document.querySelector(".vp-well"), i = b && b.querySelector("img"); return i ? Math.round(-new DOMMatrix(i.style.transform).e / parseFloat(b.style.width)) : null; };
  // An actor's pictures (the body alone, or all it wears) painted as they
  // stand on the screen, onto a canvas over [l, t] of w × h px → its pixels.
  window.__paint = (a, l, t, w, h, body) => {
    const c = document.createElement("canvas"), fr = a.querySelector(".fr"), W = parseFloat(a.style.width), flip = /-1/.test(a.querySelector(".fl").style.transform);
    c.width = w; c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.imageSmoothingEnabled = false;
    for (const img of a.querySelectorAll("img")) {
      if (img.style.visibility === "hidden" || !img.complete || (body && img !== fr.querySelector("img.st"))) continue;
      // (a sheet is painted at one pixel for each of the art's and shown larger)
      const k = img.naturalWidth / img.width, strip = fr.contains(img), r = (strip ? fr : img).getBoundingClientRect(), f = strip ? Math.round(-new DOMMatrix(getComputedStyle(img).transform).e / W) : 0;
      g.save();
      g.translate(Math.round(r.left - l) + (flip ? r.width : 0), Math.round(r.top - t));
      g.scale(flip ? -1 : 1, 1);
      g.drawImage(img, strip ? f * W * k : 0, 0, (strip ? W : img.width) * k, img.height * k, 0, 0, r.width, r.height);
      g.restore();
    }
    return g.getImageData(0, 0, w, h).data;
  };
  // The girl's face now (the skin, mouth and eyes in her own picture, between
  // hair and collar): how many of its pixels there are, and how many another
  // figure, what it carries, an umbrella or a drop lies over.
  window.__face = (girl) => {
    const G = __box(girl), l = G.x - 14, t = G.b - 42, w = 28, h = 20, own = __paint(girl, l, t, w, h, true);
    const over = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => a !== girl && +getComputedStyle(a).opacity > 0.3 && !/^(well|table|door|carriage)$/.test(a.dataset.sfActor)).map((a) => __paint(a, l, t, w, h));
    // (her own umbrella, over her body or not: what is worn, less the body)
    const worn = __paint(girl, l, t, w, h), drops = [...document.querySelectorAll('#skyfolk-show [data-vp="drop"]')].map(__box);
    let face = 0, hidden = 0;
    const wet = (r, g, b) => (r === 124 && g === 200) || (r === 63 && g === 143) || (r === 230 && g === 245);
    for (let i = 0; i < own.length; i += 4) {
      if (!(own[i + 3] > 200 && own[i] === 243 && own[i + 1] === 195 && own[i + 2] === 156)) continue;
      const x = l + (i / 4) % w, y = t + Math.floor(i / 4 / w);
      face++;
      if (over.some((d) => d[i + 3] > 200) || drops.some((d) => x > d.l && x < d.r - 1 && y > d.t && y < d.b - 1) || (worn[i] !== own[i] && !wet(worn[i], worn[i + 1], worn[i + 2]))) hidden++;
    }
    return { face, hidden };
  };
  // the bells to be seen, against the carriage's box
  window.__bells = () => { const c = __seen("carriage")[0]; return c ? [...document.querySelectorAll("#skyfolk-show .vp-bell")].filter((b) => +getComputedStyle(b).opacity > 0.4).map((b) => ({ bell: __box(b), cart: __box(c) })) : []; };
  // The yard against the actors: the well's foot on the carriage's ground,
  // between the carriage and the man at his place.
  window.__yard = () => { const well = __box(document.querySelector("#skyfolk-decor .vp-well") || document.querySelector(".vp-well")), cart = __box(__seen("carriage")[0]), lad = __box(__seen("young-man")[0]); return { well, cart, lad }; };
  // what was seen over ms: the frames of each name, the drops, the looks,
  // the girl's face while the jug is tipped, the bells
  window.__watch = async (ms) => {
    const names = ["young-man", "girl", "older-man", "hostess", "carriage"];
    const out = { frames: Object.fromEntries(names.map((n) => [n, []])), looks: [], most: {}, pours: [], bells: [], carts: [], passed: [], well: [], table: [], from: __drops };
    for (let t = 0; t < ms; t += 100) {
      const lad = __seen("young-man")[0], girl = __seen("girl")[0];
      if (lad && girl && [10, 11].includes(__frame(lad))) out.pours.push({ ...__face(girl), tip: __frame(lad) === 11, near: __box(girl).x - __box(lad).x });
      out.bells.push(...__bells());
      const cart = __seen("carriage")[0];
      if (cart && girl && __box(cart).l < __box(girl).x + 8 && __box(cart).r > __box(girl).x - 8) out.passed.push([__box(cart), __box(girl)]);
      // (the well's own box is a little wider than its picture: 1 px of outline each side)
      const well = __box(__seen("well")[0] || document.querySelector(".vp-well"));
      if (cart && well && __box(cart).r > well.l + 2 && __box(cart).l < well.r - 2) out.well.push([__box(cart), well]);
      const laid = __prop("table");
      if (laid !== null && out.table.at(-1) !== laid) out.table.push(laid);
      out.buckets = out.buckets || __seen("bucket").length;
      for (const n of names) {
        const list = __seen(n);
        out.most[n] = Math.max(out.most[n] || 0, list.length);
        for (const a of list) {
          if (a.dataset.vpCart && !out.carts.includes(a.dataset.vpCart)) out.carts.push(a.dataset.vpCart);
          const f = __frame(a);
          if (!out.frames[n].includes(f)) out.frames[n].push(f);
          for (const l of a.querySelectorAll("[data-look]")) if (l.style.visibility !== "hidden" && !out.looks.includes(`${n}:${l.dataset.look}`)) out.looks.push(`${n}:${l.dataset.look}`);
        }
      }
      await new Promise((r) => setTimeout(r, 100));
    }
    out.drops = __drops - out.from;
    return out;
  };
});
// the girl's face seen in every picture of the pour, and the bells over the horse
// (glasses: the pixels of skin her dark glasses may take in the heat)
function facesFree(w, glasses = 0) {
  const tips = w.pours.filter((f) => f.tip);
  assert.ok(tips.length >= 5, `${tips.length} pictures of the jug tipped`);
  for (const f of w.pours) assert.ok(f.face >= 48 && f.hidden <= glasses, `her face: ${JSON.stringify(f)}`);
}
function bellsOverCarriage(w) {
  assert.ok(w.bells.length >= 3, "bells are seen");
  for (const { bell, cart } of w.bells) assert.ok(bell.b < cart.b - 30 && bell.t > cart.b - 110 && bell.r > cart.l - 24 && bell.l < cart.r + 24, `a bell away from the carriage: ${JSON.stringify({ bell, cart })}`);
}
// the well, once he has come to stand by it, under the actors and at his side
async function wellByHim(p) {
  await until(p, () => __seen("girl").length === 1 && [8, 9, 10, 11].includes(__frame(__seen("young-man")[0])), null, 45000);
  const y = await p.evaluate(() => __yard());
  assert.ok(y.well, "a well on the page");
  assert.ok(Math.abs(y.well.b - y.lad.b) <= 4, `on his ground: ${JSON.stringify(y)}`);
  assert.ok(y.well.x > y.cart.r - 4 && y.lad.x > y.well.x && y.lad.x - y.well.x <= 50, `between the carriage and him: ${JSON.stringify(y)}`);
}
// frames: the young man's and the woman's
const M = { stand: 6, hat: 7, carry: 8, dip: 9, raise: 10, tip: 11, reach: 12, gifts: 13, swing: 16, fling: 17, stoop: 19, flick: 20, dance: 21 };
const G = { laugh: 7, pin: 8, egg: 9, plate: 10, wave: 11, up: 12, jug: 15, sprinkled: 18 };
const MORNING = { condition: "sunny", phase: "morning", rising: true };
// the table's frames of a dawn (tableFrame: 0 bare, 4 the cloth, 8 the gifts)
// and the two women at it: who stands near it when it changes
async function tableLaid(p) {
  await until(p, () => __seen("hostess").length === 1 && __prop("table") === 0, null, 30000);
  const at = [];
  for (const [f, who] of [[4, "hostess"], [8, "girl"]]) {
    await until(p, (f) => __prop("table") === f, f, 20000);
    at.push(await p.evaluate((who) => ({ who: __box(__seen(who)[0]), table: __box(__seen("table")[0] || document.querySelector(".vp-table")), well: __box(__seen("well")[0] || document.querySelector(".vp-well")), h: innerHeight }), who));
  }
  for (const a of at) {
    const gap = Math.abs(a.who.x - a.table.x);
    assert.ok(gap >= 36 && gap <= 56, `she stands at the table: ${JSON.stringify(a)}`);
    assert.ok(Math.abs(a.who.b - a.table.b) <= 4 && (a.table.l >= a.well.r || a.table.r <= a.well.l), JSON.stringify(a));
  }
  return at[1];
}
// A card of 300 px and more has the wide yard (292 px and more), a narrower
// one the narrow yard: one column of tiles, or a small screen.
const WIDE = { query: { cols: "1" } }, NARROW = { viewport: { width: 312, height: 800 } };
const cardWide = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.vp.card; return c && Math.round(c.getBoundingClientRect().width); });
const AFTERNOON = { condition: "partlycloudy", phase: "afternoon", rising: false };

describe("Vodeni ponedeljak", () => {
  h.test("morning: the carriage with its bells, the jug dipped and tipped, a few drops on the laughing girl, then the flower and the egg", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("vp-yard").filter((b) => b.querySelector(".vp-well")).length), 1, "the well stands on a card");
    const w = await p.evaluate(() => __watch(19000));
    bellsOverCarriage(w);
    facesFree(w);
    for (const f of [M.carry, M.dip, M.raise, M.tip, M.reach, M.gifts]) assert.ok(w.frames["young-man"].includes(f), `frame ${f} in ${w.frames["young-man"]}`);
    for (const f of [G.wave, G.sprinkled, G.laugh, G.pin, G.egg, G.plate]) assert.ok(w.frames.girl.includes(f), `girl ${f} in ${w.frames.girl}`);
    assert.equal(w.drops, 5, "a few drops, all told");
    for (const l of ["young-man:flower", "young-man:egg", "young-man:cake"]) assert.ok(w.looks.includes(l), `${l} in ${w.looks}`);
    assert.ok(w.carts.includes("cart1m"), `the musician plays on from his seat, alone in the carriage: ${w.carts}`);
    assert.ok(!w.most["older-man"], "no bucket in the morning");
  }, { mode: "window", cfg: cfg(MORNING), timeout: 90000 });

  h.test("afternoon: the round with its dance, then the older man's bucket for the hostess, who gives him a flower and an egg", async (p) => {
    await install(p);
    await until(p, () => __seen("young-man").some((a) => __frame(a) === 21), null, 45000);
    await until(p, () => __seen("older-man").length === 1, null, 45000);
    assert.equal(await p.evaluate(() => T.decor("vp-yard").filter((b) => b.querySelector(".vp-door")).length), 1, "the doorstep");
    // she is wetted on her doorstep
    await until(p, () => __seen("older-man").some((a) => [16, 17].includes(__frame(a))), null, 15000);
    const at = await p.evaluate(() => ({ door: __box(document.querySelector(".vp-door")), host: __box(__seen("hostess")[0]) }));
    assert.ok(Math.abs(at.door.x - at.host.x) <= 14, JSON.stringify(at));
    const w = await p.evaluate(() => __watch(12000));
    assert.ok(w.frames["older-man"].includes(M.fling), `${w.frames["older-man"]}`);
    assert.ok(w.buckets, "the bucket set down, not gone");
    assert.ok(w.frames.hostess.includes(G.laugh), "she laughs");
    for (const l of ["older-man:flower", "older-man:egg"]) assert.ok(w.looks.includes(l), `${l} in ${w.looks}`);
    assert.ok(!w.most.girl, "the girl is not at the buckets");
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 120000 });

  for (const [name, phase, condition, opts] of [["dusk", "dusk", "partlycloudy", WIDE], ["evening", "night", "clear-night", WIDE], ["dusk on a narrow card", "dusk", "partlycloudy", NARROW]])
  h.test(`${name}: the carriage drives home, flowers on the young men, a girl waves`, async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1 && __seen("girl").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __seen("carriage")[0].dataset.vpCart), "cart2fm", "flowers on every lapel");
    assert.equal(await p.evaluate(() => T.decor("vp-yard").filter((b) => b.querySelector(".vp-table")).length), 0, "the table carried in");
    const w = await p.evaluate(() => __watch(8000));
    assert.equal(w.drops, 0);
    bellsOverCarriage(w);
    assert.ok(w.frames.girl.includes(G.wave), "she waves");
    assert.deepEqual(w.passed, [], "the carriage never drives over her");
    assert.deepEqual(w.well, [], "nor over the well");
    const well = await p.evaluate(() => __box(document.querySelector(".vp-well")));
    assert.ok(well, "the well stands in the yard");
    assert.equal((await cardWide(p)) < 300, opts === NARROW, "the card is as wide as the test means");
    assert.ok(!w.most["young-man"], "nobody gets down");
  }, { mode: "window", cfg: cfg({ condition, phase, rising: false }), ...opts, timeout: 90000 });

  h.test("small hours: the hostess brings the jug to the well; no carriage", async (p) => {
    await install(p);
    await until(p, () => __seen("hostess").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(8000));
    assert.ok(w.frames.hostess.includes(G.jug), `${w.frames.hostess}`);
    assert.ok(!w.most.carriage && !w.most["young-man"]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  for (const [name, opts] of [["on a card", WIDE], ["on a narrow card", NARROW], ["with no card", { query: { tiles: "0", stack: "0" } }]])
    h.test(`dawn, ${name}: the hostess spreads the cloth on the table and the girl lays the gifts on it`, async (p) => {
      await install(p);
      const at = await tableLaid(p);
      if (opts === WIDE || opts === NARROW) assert.equal((await cardWide(p)) < 300, opts === NARROW, "the card is as wide as the test means");
      else assert.ok(at.table.b >= at.h - 6, `on the bottom edge: ${JSON.stringify(at)}`);
      assert.equal(await p.evaluate(() => __seen("carriage").length), 0);
    }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), ...opts, timeout: 90000 });

  h.test("rain: each under an umbrella clear of her face, the same few drops, no dance", async (p) => {
    await install(p);
    await until(p, () => __look("young-man", "umbrella") && __look("girl", "umbrella"), null, 25000);
    const w = await p.evaluate(() => __watch(17000));
    facesFree(w);
    assert.equal(w.drops, 5);
    assert.ok(w.looks.includes("young-man:egg") && !w.frames["young-man"].includes(M.dance));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("heat: she asks for more, and the two pours together are still a few drops", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1, null, 25000);
    const w = await p.evaluate(() => __watch(15000));
    assert.ok(w.frames.girl.includes(G.up), `${w.frames.girl}`);
    assert.equal(w.drops, 5);
    facesFree(w, 12);
  }, { mode: "window", cfg: cfg({ ...MORNING, temperature: 31 }), timeout: 90000 });

  h.test("frost: collars up, the hat held, the dance", async (p) => {
    await install(p);
    await until(p, () => __look("young-man", "collar"), null, 25000);
    await until(p, () => __seen("young-man").some((a) => __frame(a) === 7), null, 25000);
    // the ice whole while he comes with the jug, broken once he dips it
    await until(p, () => __well() === 2, null, 25000);
    await until(p, () => __well() === 4 && __frame(__seen("young-man")[0]) === 9, null, 5000);
    await until(p, () => __seen("young-man").some((a) => __frame(a) === 21), null, 40000);
  }, { mode: "window", cfg: cfg({ ...MORNING, temperature: -6 }), timeout: 120000 });

  h.test("storm: no music and no dance, the sprinkling and the gifts all the same", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 20000);
    const w = await p.evaluate(() => __watch(17000));
    assert.ok(w.carts.length && w.carts.every((c) => !c.endsWith("m")), `no accordion: ${w.carts}`);
    assert.ok(!w.frames["young-man"].includes(M.dance));
    assert.ok(w.looks.includes("young-man:flower"), `${w.looks}`);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: the yard plays along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("young-man").length === 1 && __seen("girl").length === 1, null, 30000);
    const r = await p.evaluate(() => ({ b: __seen().map((a) => __rect(a).bottom), h: innerHeight }));
    assert.ok(r.b.every((b) => b >= r.h - 40), JSON.stringify(r));
  }, { mode: "window", cfg: cfg(MORNING), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("no cards, afternoon: the hostess is wetted before her door, on the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("older-man").some((a) => [16, 17].includes(__frame(a))), null, 60000);
    const at = await p.evaluate(() => ({ door: __box(__seen("door")[0]), host: __box(__seen("hostess")[0]), h: innerHeight }));
    assert.ok(at.door, "a doorstep");
    assert.ok(Math.abs(at.door.x - at.host.x) <= 14 && at.door.b >= at.h - 6, JSON.stringify(at));
  }, { mode: "window", cfg: cfg(AFTERNOON), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards: the jug leaves the well for his hand and is set back on it", async (p) => {
    await install(p);
    await until(p, () => __prop("well") === 6 && __seen("young-man").length === 1, null, 30000);
    await until(p, () => __prop("well") === 0 && [8, 9].includes(__frame(__seen("young-man")[0])), null, 20000);
    await until(p, () => __prop("well") === 6, null, 20000);
  }, { mode: "window", cfg: cfg(MORNING), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  for (const [name, wx, seen] of [
    ["wind: collars up, the hat held, the cloth flaps", { condition: "windy", temperature: 7 }, () => __look("young-man", "collar") && __prop("table") === 10 && __frame(__seen("young-man")[0]) === 7],
    ["snow: on their heads and on the well", { condition: "snowy", temperature: 0 }, () => __look("young-man", "snow") && __prop("well") % 2 === 1],
    ["fog: a lantern's glow by day", { condition: "fog", temperature: 8 }, () => __seen("young-man").some((a) => a.querySelector(".glow"))],
  ]) h.test(name, async (p) => {
    await install(p);
    await until(p, seen, null, 40000);
  }, { mode: "window", cfg: cfg({ ...MORNING, ...wx }), ...WIDE, timeout: 90000 });

  h.test("phone: the jug and the gifts on a narrow card", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 25000);
    const w = await p.evaluate(() => __watch(19000));
    assert.ok(w.frames["young-man"].includes(M.tip) && w.looks.includes("young-man:egg"), `${w.looks}`);
    facesFree(w);
  }, { mode: "window", cfg: cfg(MORNING), viewport: PHONE, timeout: 90000 });

  h.test("after a scroll the well stands under the actors again, on the card they play on", async (p) => {
    await install(p);
    await wellByHim(p);
    const card = await p.evaluate(() => sfTest.SHOW.run.vp.card.getBoundingClientRect().top);
    await p.evaluate((d) => { scroller().scrollTop += d; }, Math.round(card) + 60);
    await until(p, () => !__seen("young-man").length, null, 5000);
    await wellByHim(p);
  }, { mode: "window", cfg: cfg(MORNING), viewport: PHONE, query: { demo: "home" }, timeout: 120000 });

  h.test("after a resize the well stands under the actors again", async (p) => {
    await install(p);
    await wellByHim(p);
    await p.setViewportSize({ width: 300, height: 800 });
    await until(p, () => !__seen("young-man").length, null, 5000);
    await wellByHim(p);
  }, { mode: "window", cfg: cfg(MORNING), query: { demo: "home" }, timeout: 120000 });

  h.test("on its real date, with the show switched on: Easter Monday 2027", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-29", ...MORNING } }, timeout: 60000 });
});
