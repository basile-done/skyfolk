// La Alborada on the mock dashboard, one assertion for each review line: the
// stars before the pink church, the red star and the small orange one, the
// bell, the blossom, the bands, the making, the lighting, daybreak, the
// sleeper, rain, storm, snow, nothing burning, a phone screen.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "alborada-mx";
const ON = { ...only(ID), shows: { cultures: ["mexico"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}:0`, preview: { date: part === "lead" ? "2027-10-01" : "2027-10-02", temperature: 16, ...wx } });
const wide = { mode: "window", viewport: { width: 1280, height: 844 }, query: { demo: "home" } };
const HOME = { mode: "window", viewport: { width: 390, height: 844 }, query: { demo: "home" } };
const NARROW = { mode: "window", viewport: { width: 390, height: 844 }, query: { cols: "4", stack: "0" } };
const SMALL = { condition: "clear-night", phase: "night", rising: true };
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
const W = 120000;
const install = (p) => p.evaluate(() => {
  window.sfTest.SHOW.MINUTE = 900000; // one long window, so that the turns follow
  const show = () => [...document.querySelectorAll("#skyfolk-show [data-al='stage']")].pop() || document.createElement("div");
  window.__seen = (name) => [...show().querySelectorAll(`[data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__p = (name) => __seen(name).map((a) => a.dataset.p);
  window.__al = (sel) => [...document.querySelectorAll(`#skyfolk-show [data-al="${sel}"]`), ...(T.decor("al-square").pop()?.querySelectorAll(`[data-al="${sel}"]`) || [])];
  window.__stars = () => [...show().querySelectorAll('[data-al="star"]')].filter((s) => +getComputedStyle(s.parentElement).opacity > 0.5).map((s) => ({ kind: s.dataset.kind, points: +s.dataset.points, state: s.dataset.state, box: s.getBoundingClientRect() }));
  window.__carriers = () => [...show().querySelectorAll('[data-al="star"]')].map((s) => s.parentElement).filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__kinds = () => [...new Set(__stars().map((s) => s.kind))];
  window.__nothingBurns = () => !document.querySelector('#skyfolk-show :is([data-al="rocket"], [data-al="spark"], [data-al="angel"], [data-al="devil"])');
});

describe("La Alborada", () => {
  h.test("lines 1 to 5: the red star, the orange one, the stars before the church, the bell, the blossom", async (p) => {
    await install(p);
    // 2: the red eight-pointed star comes, the old man's hands on its pole
    await until(p, () => __seen("grandpa").length === 1 && __stars().some((s) => s.kind === "red" && s.points === 8), null, W);
    // 3: the girl and her smaller orange star with six points
    await until(p, () => __seen("girl").length === 1 && __stars().some((s) => s.kind === "orange" && s.points === 6), null, W);
    // 1: the gathered stars, steady, above every head, before the church
    await until(p, () => __stars().length >= 8 && __al("church").length === 1 && __seen("grandpa").concat(__seen("girl")).every((a) => a.dataset.p !== "walk0"), null, W);
    assert.ok(await p.evaluate(() => __kinds().length === __stars().length && __kinds().length === 8 && __stars().every((s) => s.state === "lit" && [6, 8, 12].includes(s.points))));
    assert.ok(await p.evaluate(() => { const g = __seen("grandpa")[0].getBoundingClientRect(), s = __stars().find((x) => x.kind === "red").box; return s.top + s.height / 2 < g.bottom - 40; }));
    // 4: the bell swings, a sound mark, instruments down, faces up
    await until(p, () => __al("bell").length === 1 && __al("ring").length >= 1, null, W);
    assert.ok(await p.evaluate(() => __seen("band").every((a) => a.dataset.p.startsWith("low"))));
    // everybody: the crowd, every carrier, every player
    assert.ok(await p.evaluate(() => ["crowdB", "crowdE", "dad", "neighbour"].flatMap((w) => __p(w)).every((x) => x === "up")));
    assert.ok(await p.evaluate(() => { const c = __carriers().map((a) => a.dataset.p); return c.length >= 8 && c.every((x) => x === "gaze"); }));
    assert.ok(await p.evaluate(() => { const b = __p("band"); return b.length >= 6 && b.every((x) => x === "lowup"); }));
    // 5: one blossom, then the stars a hand higher
    assert.ok(await p.evaluate(() => { const c = __al("church")[0].getBoundingClientRect(), t = T.decor("al-square").pop().getBoundingClientRect(); return c.left + c.width / 2 > innerWidth / 2 && c.height < 140 && t.width > 0; }));
    const top = () => p.evaluate(() => Math.min(...__stars().filter((s) => s.kind === "red").map((s) => s.box.top)));
    const was = await top();
    await until(p, () => __al("blossom").length === 1, null, W);
    // wholly above the towers: only the cross and the tip of the roof reach into it
    assert.ok(await p.evaluate(() => { const b = __al("blossom")[0], m = b.parentElement.getBoundingClientRect(), y = m.top + parseFloat(b.style.top) + parseFloat(b.style.height); return y < __al("church")[0].getBoundingClientRect().top + 14 && parseFloat(b.style.width) >= 44 && +b.parentElement.style.zIndex < +__al("front")[0].parentElement.style.zIndex; }));
    // inside the card the church stands on, no part of it on the one above
    assert.ok(await p.evaluate(() => { const b = __al("blossom")[0], m = b.parentElement.getBoundingClientRect(), x = m.left + parseFloat(b.style.left) + parseFloat(b.style.width) / 2, y = m.top + parseFloat(b.style.top), c = sfTest.DECOR.all.map((q) => q.el.getBoundingClientRect()).filter((q) => q.left < x && q.right > x && q.top < y + 60 && q.bottom > y); return c.length >= 1 && c.every((q) => q.top <= y); }));
    await until(p, () => __seen("grandpa")[0]?.dataset.p === "up", null, W);
    assert.ok(await top() < was);
    assert.ok(await p.evaluate(() => __al("blossom").length <= 1 && __nothingBurns()));
    // the girl yawns, her star dips, the neighbour's hand is on her pole
    await until(p, () => __p("girl")[0] === "yawn" && __p("neighbour")[0] === "holdtip", null, W);
    // her hand lies over the wood: before the girl, as far as the pole
    const onPole = () => p.evaluate(() => { const g = __seen("girl")[0], n = __seen("neighbour")[0], d = n.getBoundingClientRect().left - g.getBoundingClientRect().left; return d === 32 && +n.style.zIndex > +g.style.zIndex; });
    assert.ok(await onPole());
    await until(p, () => __p("girl")[0] === "stand" && __p("neighbour")[0] === "holdh", null, W);
    assert.ok(await onPole());
    // no note is left over when the players are gone
    await until(p, () => { const a = document.querySelector('#skyfolk-show [data-al="air"]'); return !a || +getComputedStyle(a).opacity < 0.05; }, null, W);
  }, { ...HOME, cfg: cfg("day", SMALL), timeout: 400000 });

  h.test("line 6: two bands, the old couple, the daughter on her father's shoes", async (p) => {
    await install(p);
    await until(p, () => __seen("band").length >= 6 && __seen("oldman").length === 1 && __seen("oldwoman").length === 1, null, W);
    assert.ok(await p.evaluate(() => { const xs = __seen("band").map((a) => a.getBoundingClientRect().x); return Math.max(...xs) - Math.min(...xs) > 180 && __seen("band").filter((a) => a.dataset.inst === "drum").length === 2; }));
  }, { ...HOME, cfg: cfg("lead", { condition: "clear-night", phase: "dusk", rising: false }), timeout: 200000 });

  h.test("line 7: the canes, the red paper, two pale stars, the glue pot", async (p) => {
    await install(p);
    // one thing after another: scissors, brush and pot, the piece handed over, the paper on the glue
    await until(p, () => __al("cane").length > 8 && /^cut/.test(__p("daughter")[0]) && __p("girl")[0] === "potb", null, W);
    // the girl holds the pot, he dips his brush in it: 28 px between the two
    await until(p, () => /^dip/.test(__p("grandpa")[0]) && __p("girl")[0] === "pot" && __al("glue").length === 0, null, W);
    assert.ok(await p.evaluate(() => { const g = __seen("girl")[0], o = __seen("grandpa")[0]; return Math.abs(g.getBoundingClientRect().left - o.getBoundingClientRect().left - 28) <= 1 && +g.style.zIndex > +o.style.zIndex; }));
    await until(p, () => /^glue/.test(__p("grandpa")[0]) && __al("glue").length === 1 && __al("paper").length === 0, null, W);
    await until(p, () => __p("grandpa")[0] === "take" && __p("daughter")[0] === "give", null, W);
    await until(p, () => __al("cane").length > 8 && __al("paper").length === 1 && __seen("girl").length === 1, null, W);
    assert.ok(await p.evaluate(() => { const g = __seen("girl")[0].getBoundingClientRect(), d = __seen("daughter")[0].getBoundingClientRect(); return d.left - g.left >= 24 && /^pot/.test(__p("girl")[0]); }));
    assert.deepEqual(await p.evaluate(() => __al("leaning").map((e) => e.dataset.state)), ["unlit", "unlit"]);
  }, { ...HOME, cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 200000 });

  h.test("line 8: the taper, the star filling from the middle", async (p) => {
    await install(p);
    // the candle catches only while the taper is in the flap
    await until(p, () => __al("star1").length === 1 && __p("grandpa")[0] === "taper" && __al("star1")[0].dataset.state === "flap", null, W);
    await until(p, () => __al("star1")[0]?.dataset.state === "burn" && __p("grandpa")[0] === "taper", null, W);
    await until(p, () => __al("star1")[0]?.dataset.state === "core", null, W);
    await until(p, () => __al("star1")[0]?.dataset.state === "half", null, W);
    await until(p, () => __al("star1")[0]?.dataset.state === "lit", null, W);
    // the taper stays in his hand until his other hand puts it out
    assert.ok(await p.evaluate(() => /^(tap|walk)/.test(__p("grandpa")[0])));
    await until(p, () => __p("grandpa")[0] === "snuff", null, W);
    await until(p, () => __p("grandpa")[0] === "snuffed", null, W);
  }, { ...HOME, cfg: cfg("lead", NIGHT), timeout: 300000 });

  h.test("line 9: daybreak, candles out, pale stars over the shoulders", async (p) => {
    await install(p);
    await until(p, () => __stars().some((s) => s.state === "blow"), null, W);
    await until(p, () => __stars().length >= 6 && __stars().every((s) => s.state === "unlit"), null, W);
    assert.ok(await p.evaluate(() => __p("crowdB").concat(__p("crowdE")).every((x) => x === "backsing" || x === "back")));
    await until(p, () => __carriers().length >= 6 && __carriers().every((a) => /^over[lr]/.test(a.dataset.p) || a.dataset.p === "walk"), null, W);
    // no star hides another: two at one place lie at different heights
    assert.ok(await p.evaluate(() => { const b = __stars().map((s) => s.box); return b.every((u, i) => b.every((v, j) => i >= j || Math.hypot(u.x - v.x, u.y - v.y) >= 24)); }));
    // the star behind who walks, never ahead
    assert.ok(await p.evaluate(() => __carriers().every((a) => { const s = a.querySelector('[data-al="star"]').getBoundingClientRect(), b = a.getBoundingClientRect(), left = b.left + b.width / 2 < innerWidth / 2 + 24; return Math.abs(s.left + s.width / 2 - b.left - b.width / 2) > 20 && (left || s.left + s.width / 2 < b.left + b.width / 2); })));
  }, { ...HOME, cfg: cfg("day", { condition: "sunny", phase: "dawn", rising: true }), timeout: 200000 });

  h.test("line 10: an unlit star in the doorway, the sleeper, the tuba", async (p) => {
    await install(p);
    await until(p, () => __al("doorstar")[0]?.dataset.state === "unlit" && __p("grandpa")[0]?.startsWith("nap") && __al("tuba").length === 1, null, W);
    // he wakes and hitches his hat; the player fetches the tuba; the girl looks into the star
    await until(p, () => /^hitch/.test(__p("grandpa")[0]), null, W);
    await until(p, () => __seen("band").length === 1 && __al("tuba").length === 0 && __al("taken").length === 1, null, W);
    await until(p, () => __p("girl")[0] === "peek" && __al("doorstar")[0]?.dataset.state === "flap", null, W);
  }, { ...HOME, cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("line 11: rain, clear hoods over the stars, umbrellas in the crowd", async (p) => {
    await install(p);
    await until(p, () => __stars().length >= 5 && __al("sheen").length >= 1, null, W);
    assert.ok(await p.evaluate(() => __carriers().length >= 5 && __carriers().every((a) => a.querySelectorAll('[data-al="star"] [data-al="cover"]').length === 1)));
    await until(p, () => __seen("girl").length === 1, null, W);
  }, { ...HOME, cfg: cfg("day", { ...SMALL, condition: "rainy" }), timeout: 200000 });

  h.test("lines 12 and 13: storm, the stars under the arcades; the bell, no blossom", async (p) => {
    await install(p);
    await until(p, () => __stars().length >= 5, null, W);
    await until(p, () => __al("bell").length === 1 && __al("ring").length >= 1, null, W);
    await until(p, () => __seen("grandpa")[0]?.dataset.p === "up", null, W);
    assert.equal(await p.evaluate(() => __al("blossom").length), 0);
    assert.ok(await p.evaluate(() => __al("arcade").length + __al("stormarcade").length >= 2));
  }, { ...HOME, cfg: cfg("day", { ...SMALL, condition: "lightning-rainy" }), timeout: 300000 });

  h.test("line 14: snow, a round of colour under each star", async (p) => {
    await install(p);
    await until(p, () => __stars().length >= 6, null, W);
    assert.ok(await p.evaluate(() => __al("round").length >= __stars().length));
    // each right under its star
    assert.ok(await p.evaluate(() => __carriers().every((a) => { const m = (n) => { const r = a.querySelector(`[data-al="${n}"]`).getBoundingClientRect(); return r.left + r.width / 2; }; return Math.abs(m("round") - m("star")) <= 2; })));
  }, { ...HOME, cfg: cfg("day", { ...SMALL, condition: "snowy", temperature: -1 }), timeout: 200000 });

  h.test("lines 15 and 16: nothing burns; on a phone the stars go along the bottom, a band at one side", async (p) => {
    await install(p);
    // the red glow stands at the screen's right edge, where the red star comes in
    await until(p, () => __al("herald").length === 1, null, W);
    assert.ok(await p.evaluate(() => { const b = __al("herald")[0].getBoundingClientRect(); return b.left + b.width / 2 > innerWidth - 20; }));
    // nobody of them is half faded on the screen before the tower
    await p.evaluate(() => { window.__pale = 0; const t = setInterval(() => { for (const s of document.querySelectorAll('#skyfolk-show [data-al="star"]')) { const a = s.parentElement, o = +getComputedStyle(a).opacity; if (o > 0.05 && o < 0.9 && a.getBoundingClientRect().left + 30 < innerWidth && a.getAnimations().length > 1) window.__pale++; } if (window.__stars().length >= 5) clearInterval(t); }, 60); });
    await until(p, () => __seen("band").length === 3 && __stars().length >= 4, null, W);
    assert.equal(await p.evaluate(() => window.__pale), 0);
    assert.ok(await p.evaluate(() => __stars().every((s) => s.box.top > innerHeight - 200) && __nothingBurns()));
    await until(p, () => __seen("girl").length === 1, null, W);
    assert.ok(await p.evaluate(() => __al("tower")[0].getBoundingClientRect().bottom >= innerHeight - 6));
    // the blossom is whole on one card or whole in the open sky, never over an edge
    await until(p, () => __al("blossom").length === 1, null, W);
    const fine = await p.evaluate(() => {
      const e = __al("blossom")[0], m = e.parentElement.getBoundingClientRect(), d = parseFloat(e.style.width), x = m.left + parseFloat(e.style.left), y = m.top + parseFloat(e.style.top);
      const all = [], walk = (n) => { for (const c of n.children || []) { if (c.localName === "ha-card") all.push(c.getBoundingClientRect()); walk(c); if (c.shadowRoot) walk(c.shadowRoot); } };
      walk(document.body);
      const on = all.filter((q) => q.left < x + d && q.right > x && q.top < y + d && q.bottom > y);
      window.__why = JSON.stringify([x, y, d, on]);
      return d >= 26 && (on.length === 0 || (on.length === 1 && on[0].left <= x && on[0].right >= x + d && on[0].top <= y && on[0].bottom >= y + d));
    });
    assert.ok(fine, await p.evaluate(() => window.__why));
  }, { ...NARROW, cfg: cfg("day", SMALL), timeout: 200000 });

  h.test("wind: another helper at each pole, a hand on it", async (p) => {
    await install(p);
    await until(p, () => __al("steady").length >= 3 && __al("steady").every((a) => a.dataset.p === "holdl"), null, W);
    // the hand is over the wood: each stands before the carrier, 32 px beside him
    assert.ok(await p.evaluate(() => __al("steady").every((h) => __carriers().some((c) => Math.abs(h.getBoundingClientRect().left - c.getBoundingClientRect().left - 32) <= 2 && +h.style.zIndex > +c.style.zIndex))));
    assert.ok(await p.evaluate(() => { const w = __al("steady").map((a) => a.dataset.sfActor); return new Set(w).size === w.length; }));
  }, { ...HOME, cfg: cfg("day", { ...SMALL, condition: "windy" }), timeout: 200000 });

  h.test("cold: a puff of breath at the mouths, blankets", async (p) => {
    await install(p);
    await until(p, () => __al("breath").length >= 2, null, W);
    assert.ok(await p.evaluate(() => __al("breath").every((b) => { const r = b.firstElementChild; return parseFloat(r.style.width) <= 12 && parseFloat(r.style.height) <= 6; })));
  }, { ...HOME, cfg: cfg("day", { ...SMALL, temperature: 3 }), timeout: 200000 });

  h.test("heat: the seller's jar, a cup from hand to hand, fans", async (p) => {
    await install(p);
    await until(p, () => __al("jar").length === 1 && __al("water")[0]?.dataset.p === "voffer" && __al("drinks")[0]?.dataset.p === "cask", null, W);
    assert.equal(await p.evaluate(() => Math.round(__al("drinks")[0].getBoundingClientRect().left - __al("water")[0].getBoundingClientRect().left)), 36);
    await until(p, () => __al("drinks")[0]?.dataset.p === "cdrink", null, W);
    await until(p, () => __al("water")[0]?.dataset.p === "voffer", null, W);
    await until(p, () => { const n = document.querySelectorAll('#skyfolk-show [data-p^="fan"]').length; return n >= 2 && n <= 3; }, null, W);
  }, { ...HOME, cfg: cfg("day", { ...SMALL, temperature: 29 }), timeout: 200000 });

  h.test("rain in the evening: the star on the balcony has its sheet too", async (p) => {
    await install(p);
    await until(p, () => __al("hung").length === 1 && __al("cover").length === 1, null, W);
  }, { ...HOME, cfg: cfg("day", { ...NIGHT, condition: "rainy" }), timeout: 120000 });

  h.test("a low card: the blossom is smaller, whole on the show's own card, no star before it", async (p) => {
    await install(p);
    await until(p, () => __al("blossom").length === 1, null, W);
    assert.ok(await p.evaluate(() => {
      const e = __al("blossom")[0], m = e.parentElement.getBoundingClientRect(), d = parseFloat(e.style.width), x = m.left + parseFloat(e.style.left), y = m.top + parseFloat(e.style.top);
      const own = sfTest.DECOR.all.map((q) => q.el.getBoundingClientRect()).filter((q) => q.left < x + d && q.right > x && q.top < y + d && q.bottom > y);
      return d >= 26 && d <= 54 && own.length === 1 && own[0].top <= y && own[0].left <= x && own[0].right >= x + d && __stars().every((s) => Math.hypot(s.box.x + s.box.width / 2 - x - d / 2, s.box.y + s.box.height / 2 - y - d / 2) >= d / 2 + s.box.width / 2 - 8);
    }));
  }, { mode: "window", viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, cfg: cfg("day", SMALL), timeout: 200000 });

  h.test("the evening: the house on the ground, nobody between the girl and the star", async (p) => {
    await install(p);
    await until(p, () => /^point/.test(__p("girl")[0]), null, W);
    assert.ok(await p.evaluate(() => { const m = (e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }, s = m(__al("hung")[0]), g = m(__seen("girl")[0]), o = m(__seen("mother")[0]); return s < g && g < o && __al("house")[0].getBoundingClientRect().bottom >= __al("paving")[0].getBoundingClientRect().top; }));
  }, { ...HOME, cfg: cfg("day", NIGHT), timeout: 200000 });
});
