// Edinburgh Fringe on the mock dashboard: the two lead-up days, the street
// and the room on the main days, the Tuesday after, rain, a phone, a scroll
// and a window's end in the middle of a scene, and no cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "edinburgh-fringe-gb";
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (part, date, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 18, condition: "sunny", ...wx } });
const win = (part, date, wx, extra = {}) => ({ mode: "window", cfg: cfg(part, date, wx), timeout: 120000, ...extra });
const AM = { phase: "morning", rising: true }, PM = { phase: "afternoon", rising: false };
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
// In the page: who is seen, who sits where, and a watch that looks at every
// painted picture: the frame of an actor, the hats of the juggler, actors
// whose picture is not whole (a sheet squeezed into another's width), the
// places of the statue, and how far actors reach past the sides of the card a
// decoration stands on (over: px) and over that decoration (on: px).
const install = (p, st) => p.evaluate((st) => {
  if (st) wb.fringeDate = { day: sfTest.DAY.of(wb._date()), st };
  const shown = (e) => +getComputedStyle(e).opacity > 0.5;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter(shown);
  const seats = () => T.decor("ef-room").flatMap((b) => [...b.querySelectorAll("[data-seat]")]);
  window.__seats = () => seats().map((e) => e.dataset.who);
  window.__sit = () => seats().map((e) => +e.dataset.f);
  window.__chairs = () => T.decor("ef-room").flatMap((b) => [...b.querySelectorAll("[data-chair]")]).length;
  window.__frame = (a) => { const i = a.querySelector("img.st:not([data-sf-leaving])"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / a.offsetWidth); };
  const W = (window.__w = { cut: [], hats: {}, frames: {}, sit: {}, statue: [], at: [], over: {}, on: {} });
  const cards = {}, worst = (o, n, v) => { if (!(o[n] >= v)) o[n] = v; };
  const look = () => {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const n = a.dataset.sfActor, w = a.offsetWidth;
      for (const i of a.querySelectorAll("img.st")) if (i.complete && i.naturalWidth && (Math.abs((i.width / i.naturalWidth) / (i.height / i.naturalHeight) - 1) > 0.02 || i.width % w)) W.cut.push(n);
      if (shown(a)) { const f = __frame(a); if (f * w >= a.querySelector("img.st").width) W.cut.push(`${n} ${f}`); (W.frames[n] = W.frames[n] || {})[f] = true; }
    }
    if (__seen("juggler").length) { const n = document.querySelectorAll('#skyfolk-show [data-look="hat"], #skyfolk-show [data-hat], #skyfolk-show [data-sf-actor="hat"], #skyfolk-show [data-sf-actor="money"]').length; W.hats[n] = (W.hats[n] || 0) + 1; }
    seats().forEach((e) => { (W.sit[e.dataset.who] = W.sit[e.dataset.who] || {})[e.dataset.f] = true; });
    for (const b of T.decor("ef-statue")) { const f = Math.abs(Math.round(new DOMMatrixReadOnly(b.querySelector("[data-statue] img").style.transform).m41 / b.querySelector("[data-statue]").offsetWidth)); if (W.statue[W.statue.length - 1] !== f) W.statue.push(f); }
    for (const id of ["ef-statue", "ef-board"]) for (const b of T.decor(id)) {
      const d = __rect(b), key = `${d.left} ${d.bottom}`;
      const c = (cards[key] = cards[key] || T.cards().find((c) => d.left >= c.l - 1 && d.right <= c.r + 1 && Math.abs(d.bottom - c.t) < 6));
      if (id === "ef-statue" && !W.at.includes(Math.round(d.left))) W.at.push(Math.round(d.left));
      for (const a of c ? document.querySelectorAll("#skyfolk-show [data-sf-actor]") : []) {
        if (!(+getComputedStyle(a).opacity > 0.05)) continue;
        const r = __rect(a), n = a.dataset.sfActor;
        worst(W.over, n, Math.round(Math.max(c.l - r.left, r.right - c.r)));
        if (shown(a)) worst(W.on, n, Math.round(Math.min(d.right, r.right) - Math.max(d.left, r.left)));
      }
    }
    requestAnimationFrame(look);
  };
  look();
}, st);
const seen = (p, name, n = 1) => until(p, ([name, n]) => __seen(name).length >= n, [name, n], 60000);
const gone = (p, name) => until(p, (name) => !document.querySelector(`#skyfolk-show [data-sf-actor="${name}"]`), name, 60000);
const watched = async (p) => { const w = await p.evaluate(() => __w); assert.deepEqual([...new Set(w.cut)], [], "every figure is whole"); return w; };
const frames = (w, name) => Object.keys(w.frames[name] || {}).map(Number);
// Everybody seen, by name, and nobody past the sides of the card.
const inside = (w, names) => { assert.deepEqual(Object.entries(w.over).filter(([, v]) => v > 0), [], "nobody past the sides of the card"); for (const n of names) assert.ok(n in w.over, `${n} was there`); };
// A decoration held at one end of its card.
const pin = (p, k, zone) => p.evaluate(([k, zone]) => { const S = sfTest.season("edinburgh-fringe-gb").internals.SPECS, was = S[k]; S[k] = (...a) => ({ ...was(...a), zone, at: undefined, slide: false }); }, [k, zone]);
const HOME = { demo: "home" };
const scroll = (p) => p.evaluate(() => T.scrollBy(30));

describe(ID, () => {
  h.test("Wednesday morning: the comedian with her suitcase at the board; her poster goes up", async (p) => {
    await install(p);
    await until(p, () => T.decor("ef-board").length === 1 && !T.decor("ef-board")[0].querySelector("[data-her]"), null, 30000);
    await seen(p, "comedian");
    await seen(p, "suitcase");
    await until(p, () => T.decor("ef-board").some((b) => b.querySelector('[data-her="0"]')), null, 40000);
    await seen(p, "dog");
    await until(p, () => T.decor("ef-board").some((b) => b.querySelector('[data-her="1"]')), null, 40000);
    await gone(p, "comedian");
    const f = frames(await watched(p), "comedian");
    for (const k of [5, 6, 7, 8, 10]) assert.ok(f.includes(k), `unrolled, held up, smoothed, looked at (${k}): ${f}`);
  }, win("lead:0", "2027-08-04", AM));

  h.test("Wednesday night: the try-out, two people and a dog in the seats; nobody laughs, the dog's tail wags", async (p) => {
    await install(p);
    await until(p, () => __seats().join() === "ada,tom,dog", null, 30000);
    await seen(p, "comedian");
    assert.ok(await p.evaluate(() => __chairs()) > 3, "empty chairs beside them");
    await until(p, () => __w.sit.dog[5] && __w.sit.dog[4], null, 60000);
    await gone(p, "comedian");
    const w = await watched(p);
    assert.deepEqual([w.sit.ada, w.sit.tom], [{ 0: true }, { 0: true }]);
  }, win("lead:0", "2027-08-04", NIGHT));

  h.test("Thursday night: the two people laugh", async (p) => {
    await install(p);
    await until(p, () => __w.sit.ada && __w.sit.ada[1] && __w.sit.tom[1], null, 60000);
  }, win("lead:1", "2027-08-05", NIGHT));

  h.test("main day afternoon: the statue, the juggler on the unicycle, the crowd, the hat", async (p) => {
    await install(p);
    await until(p, () => T.decor("ef-statue").length === 1, null, 30000);
    await seen(p, "juggler");
    await seen(p, "passer", 2);
    await seen(p, "child");
    await seen(p, "unicycle");
    await seen(p, "money");
    await gone(p, "juggler");
    const w = await watched(p);
    assert.deepEqual(Object.keys(w.hats), ["1"], "one hat all through: on his head, in his hand, in the air or on the ground");
    assert.ok(frames(w, "juggler").includes(11), "he bows from the saddle");
  }, win("day:3", "2027-08-09", PM));

  h.test("afternoon, the second turn: a coin, and the statue bows by steps and freezes in a new pose", async (p) => {
    await install(p, { aft: "circle" });
    await until(p, () => __w.statue[__w.statue.length - 1] === 3, null, 60000);
    assert.deepEqual(await p.evaluate(() => __w.statue), [0, 7, 8, 2, 8, 7, 3]);
    await gone(p, "passer");
    await watched(p);
  }, win("day:3", "2027-08-09", PM));

  h.test("on a phone's dashboard: the statue's onlookers stay on the card", async (p) => {
    await install(p, { aft: "circle" });
    await until(p, () => __w.statue[__w.statue.length - 1] === 3, null, 60000);
    await gone(p, "child");
    inside(await watched(p), ["passer", "child"]);
  }, win("day:3", "2027-08-09", PM, { query: HOME, viewport: PHONE }));

  for (const zone of ["top-left", "top-right"]) h.test(`the statue at the card's ${zone.slice(4)} end: it faces the room there is, and they stand there`, async (p) => {
    await pin(p, "statue", zone);
    await install(p, { aft: "circle" });
    await seen(p, "child");
    const [pot, box] = await p.evaluate(() => { const b = T.decor("ef-statue")[0]; return [T.rect(b.querySelector("[data-pot]")).x, T.rect(b.querySelector("[data-statue]")).x]; });
    assert.equal(pot > box, zone === "top-left", "its hat lies on that side");
    await until(p, () => __w.statue[__w.statue.length - 1] === 3, null, 60000);
    await gone(p, "child");
    inside(await watched(p), ["passer", "child", "dog"]);
  }, win("day:3", "2027-08-09", PM));

  h.test("on a dashboard: the unicycle over the onlookers' heads; then the statue where it stood, its onlookers on the card", async (p) => {
    await install(p);
    await seen(p, "juggler");
    assert.equal(await p.evaluate(() => __seen("juggler")[0].querySelector("img.st").src === sfTest.season("edinburgh-fringe-gb").internals.sprites().uni1.url), true);
    await seen(p, "money");
    await gone(p, "juggler");
    await gone(p, "passer");
    inside(await p.evaluate(() => { const w = { over: __w.over }; __w.over = {}; return w; }), ["juggler", "passer", "child"]);
    await until(p, () => __w.statue[__w.statue.length - 1] === 3, null, 60000);
    await gone(p, "child");
    const w = await watched(p);
    inside(w, ["passer", "child", "dog"]);
    assert.equal(w.at.length, 1, `one place: ${w.at}`);
  }, win("day:3", "2027-08-09", PM, { query: HOME }));

  h.test("main day morning: the draw, with the chicken, the juggler and the statue", async (p) => {
    await install(p);
    await seen(p, "chicken");
    await seen(p, "juggler");
    await seen(p, "statue");
    await gone(p, "juggler");
    const w = await watched(p);
    assert.ok(!frames(w, "statue").some((f) => f < 2), `the statue is awake, its hat in its arm: ${frames(w, "statue")}`);
    assert.ok(!frames(w, "chicken").some((f) => f < 12), `the chicken holds the hat from first to last: ${frames(w, "chicken")}`);
  }, win("day:2", "2027-08-08", AM));

  h.test("the morning's second turn: flyers; the second passer-by takes one", async (p) => {
    await install(p, { drawn: true });
    await until(p, () => __seen("passer").some((a) => a.querySelector('[data-look="flyer"]')), null, 60000);
    await gone(p, "chicken");
    await watched(p);
  }, win("day:2", "2027-08-08", AM));

  for (const [where, zone, query] of [["on a dashboard", null, HOME], ["the board at the left end", "top-left"], ["the board at the right end", "top-right"]]) {
    h.test(`${where}: the flyers are given out beside the poster board, not before it`, async (p) => {
      if (zone) await pin(p, "board", zone);
      await install(p, { drawn: true });
      await until(p, () => __seen("passer").some((a) => a.querySelector('[data-look="flyer"]')), null, 60000);
      await gone(p, "chicken");
      const w = await watched(p);
      inside(w, ["chicken", "passer"]);
      assert.ok(w.on.chicken <= 0 && w.on.passer <= 0, `clear of the board: ${JSON.stringify(w.on)}`);
    }, win("day:2", "2027-08-08", AM, { query }));
    h.test(`${where}: she puts her poster up from the side with room, on the card`, async (p) => {
      if (zone) await pin(p, "board", zone);
      await install(p);
      await until(p, () => T.decor("ef-board").some((b) => b.querySelector('[data-her="1"]')), null, 60000);
      await gone(p, "comedian");
      inside(await watched(p), ["comedian", "passer", "dog"]);
    }, win("lead:0", "2027-08-04", AM, { query }));
  }

  h.test("dawn: the sweeper pushes every scrap ahead of the broom", async (p) => {
    await install(p);
    await seen(p, "flyer");
    await seen(p, "scrap", 4);
    await until(p, () => { const [s] = __seen("sweeper"), r = s && s.getBoundingClientRect(); return s && __seen("scrap").length === 4 && !__seen("flyer").length && __seen("scrap").every((a) => { const q = a.getBoundingClientRect(); return q.left >= r.right - 6 && q.right < r.right + 34; }); }, null, 60000);
    await watched(p);
  }, win("day:5", "2027-08-11", { phase: "dawn", rising: true }));

  h.test("the small hours: the microphone comes off its stand, which stays", async (p) => {
    await install(p);
    await until(p, () => __seats().join() === "stat,raj,ada", null, 30000);
    await until(p, () => T.decor("ef-room").some((b) => b.querySelector('[data-mic="2"]')) && __seen("comedian").some((a) => __frame(a) >= 11), null, 40000);
    await until(p, () => T.decor("ef-room").some((b) => b.querySelector('[data-mic="1"]')), null, 60000);
    await watched(p);
  }, win("day:5", "2027-08-11", { condition: "clear-night", phase: "night", rising: true }));

  h.test("the first night: three people in a row of six chairs", async (p) => {
    await install(p);
    await until(p, () => __seats().length === 3 && __chairs() === 6, null, 30000);
    await seen(p, "comedian");
  }, win("day:0", "2027-08-06", NIGHT));

  for (const [day, date, n] of [[0, "2027-08-06", 3], [12, "2027-08-18", 5], [18, "2027-08-24", 7]]) {
    h.test(`a phone, night ${day}: ${n} people in a row of seven chairs`, async (p) => {
      await install(p);
      await until(p, (n) => __seats().length === n && __chairs() === 7, n, 30000);
    }, win(`day:${day}`, date, NIGHT, { viewport: PHONE }));
  }

  h.test("the closing night: every seat is taken; they all stand and clap, and she bows", async (p) => {
    await install(p);
    await until(p, () => __seats().length === 6 && __chairs() === 6, null, 30000);
    await until(p, () => __sit().every((f) => f === 4 || f === 5) && __seen("comedian").some((a) => __frame(a) === 10), null, 60000);
    await watched(p);
  }, win("day:24", "2027-08-30", NIGHT));

  h.test("Tuesday morning: the stage and the board, the comedian and the juggler, then the curtain is gone", async (p) => {
    await install(p);
    await until(p, () => T.decor("ef-room").some((b) => b.querySelector('[data-stage="0"]') && b.querySelector("[data-her]")), null, 30000);
    await seen(p, "juggler");
    await seen(p, "comedian");
    await until(p, () => T.decor("ef-room").some((b) => b.querySelector('[data-stage="4"]') && !b.querySelector("[data-her]")), null, 60000);
    await until(p, () => T.decor("ef-room").some((b) => !b.querySelector("[data-stool], [data-mic]")), null, 30000);
    await until(p, () => T.decor("ef-room").some((b) => b.querySelector('[data-stage="5"]')), null, 30000); // the lamp out
    await until(p, () => !T.decor("ef-room").length, null, 30000);
    await watched(p);
  }, win("after", "2027-08-31", AM));

  h.test("rain: umbrellas for the onlookers, a cape for the juggler and no umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("passer").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    await seen(p, "juggler");
    assert.equal(await p.evaluate(() => __seen("juggler").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
    const img = (n) => p.evaluate((n) => __seen(n)[0].querySelector("img.st").src, n);
    const S = await p.evaluate(() => { const s = sfTest.season("edinburgh-fringe-gb").internals.sprites(); return { capes: [s.cape0.url, s.cape1.url, s.cape2.url, s.footWet.url], kid: s.kidWet.url }; });
    assert.ok(S.capes.includes(await img("juggler")), "a cape");
    await seen(p, "child");
    assert.equal(await img("child"), S.kid, "one arm free beside the umbrella");
  }, win("day:3", "2027-08-09", { condition: "rainy", ...PM }));

  // Broken off in the middle: nothing is left behind or comes back half done.
  for (const [name, part, date, mid] of [
    ["the circle", "day:3", "2027-08-09", () => __seen("money").length && __seen("juggler").length],
    ["the poster", "lead:0", "2027-08-04", () => T.decor("ef-board").some((b) => b.querySelector('[data-her="0"]'))],
    ["the take-down", "after", "2027-08-31", () => T.decor("ef-room").some((b) => b.querySelector('[data-stage="4"]'))],
  ]) {
    const wx = part === "day:3" ? PM : AM;
    h.test(`${name}, a scroll in the middle: all of it leaves at once, and the next scene starts whole`, async (p) => {
      await install(p);
      await until(p, mid, null, 60000);
      await scroll(p);
      await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor], #skyfolk-show [data-hat]") && !["ef-room", "ef-board", "ef-statue"].some((id) => T.decor(id).length), null, 3000);
      await until(p, () => document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
      assert.equal(await p.evaluate(() => T.decor("ef-room").every((b) => b.querySelector('[data-stage="0"]') && b.querySelector("[data-stool]") && b.querySelector("[data-her]"))), true);
      await watched(p);
    }, win(part, date, wx));
    h.test(`${name}, the window's end in the middle: it is played to its end, then nothing is left`, async (p) => {
      await install(p);
      await until(p, mid, null, 60000);
      assert.equal(await p.evaluate(() => sfTest.SHOW.run.left()), 0, "the window's time is over by then");
      await until(p, () => !document.querySelector("#skyfolk-show") && !["ef-room", "ef-board", "ef-statue"].some((id) => T.decor(id).length), null, 60000);
      await watched(p);
    }, win(part, date, wx, { cfg: { ...cfg(part, date, wx), ...rhythm(1 / 60) } }));
  }

  h.test("no cards in a storm: the juggler goes by on foot", async (p) => {
    await install(p);
    await seen(p, "juggler");
    assert.equal(await p.evaluate(() => __seen("juggler")[0].querySelector("img.st").src === sfTest.season("edinburgh-fringe-gb").internals.sprites().footWet.url), true);
  }, win("day:3", "2027-08-09", { condition: "lightning-rainy", ...PM }, { query: { tiles: "0", stack: "0" } }));

  h.test("no cards: the comedian walks across the bottom after dark; nothing stands on a card", async (p) => {
    await install(p);
    await until(p, () => __seen("comedian").some((a) => a.getBoundingClientRect().bottom > innerHeight - 8), null, 60000);
    assert.equal(await p.evaluate(() => T.decor("ef-room").length + T.decor("ef-board").length + T.decor("ef-statue").length), 0);
  }, win("day:5", "2027-08-11", NIGHT, { query: { tiles: "0", stack: "0" } }));
});
