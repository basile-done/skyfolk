// La Tigrada on the mock dashboard: one test or more for every review link
// (tools/links/tigrada-mx.txt), the narrow and middle cards, and a scene
// stopped halfway. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "tigrada-mx";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-08-15", temperature: 20, condition: "sunny", phase: "morning", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 300000 };
// A recorder, every 100 ms: the scene and its beat, who is seen (with its frame), and what the street shows.
const install = (p) => p.evaluate(() => {
  const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000; // one window for all the sequences
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return {
        n: a.dataset.sfActor, k: a.dataset.k || "", chain: a.dataset.chain || "", x: (r.left + r.right) / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        in: +getComputedStyle(a).opacity > 0.5 && r.right > 8 && r.left < 378,
        f: img && a.offsetWidth ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        brolly: !!a.querySelector('[data-look="umbrella"]'),
      };
    }).filter((a) => a.right > 0 && a.left < innerWidth);
    const q = (s) => [...document.querySelectorAll(`[data-tg${s}]`)];
    const stage = document.querySelector("[data-tg-scene]");
    __rec.push({
      scene: stage?.dataset.tgScene || "", beat: stage?.dataset.tgBeat || "", who,
      folk: Object.fromEntries(q("-folk").map((e) => [e.dataset.tgFolk, +e.dataset.f])),
      rattles: document.querySelectorAll(".tg-rattle").length, turn: stage ? +stage.dataset.tgTurn : -1, lanes: q('="lane"').length, at: Object.fromEntries(q("-folk").map((e) => { const r = e.getBoundingClientRect(); return [e.dataset.tgFolk, (r.left + r.right) / 2]; })),
      sweat: q('="sweat"').length, dust: document.querySelectorAll(".tg-dust").length, side: q("-side").length,
      masks: q('="mask"').length, arch: q('="arch"').length, cat: q('="cat"').length, chair: q('="chair"').length, street: q('="hills"').length + q('="cobbles"').length,
    });
  }, 100);
});
const seen = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
const rec = (p) => p.evaluate(() => __rec);
// the scene after: turn n (from 0) has begun
const turn = (p, n, ms = 150000) => seen(p, (k) => __rec.some((s) => s.turn >= k), n, ms);
const open = (name, wx, body, query) => h.test(name, async (p) => {
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await install(p);
  await body(p);
  const r = await rec(p);
  // link 14, in every scene: no umbrella on a tiger, nobody catches a child
  assert.ok(r.every((s) => s.who.every((a) => a.n !== "tiger" || !a.brolly)), "no umbrella on a tiger");
  assert.ok(r.filter((s) => s.beat === "chase").every((s) => s.who.filter((a) => a.n.startsWith("kid")).every((k) => s.who.filter((a) => a.n === "tiger").every((t) => Math.abs(t.x - k.x) > 38))), "always more than half a figure between a tiger and a child");
  // in the whole teasing: no tiger over a child, before it or behind it; none within a body's width of an onlooker (whoever
  // stands on the pavement: the maker, the grandmother, the girl, the parents with the baby)
  const tease = r.filter((s) => s.scene === "teasing" && s.beat), tigersOf = (s) => s.who.filter((a) => a.n === "tiger" && a.in);
  assert.ok(tease.every((s) => s.who.filter((a) => a.n.startsWith("kid") && a.in).every((k) => tigersOf(s).every((t) => Math.abs(t.x - k.x) > 38))), "no tiger over a child");
  assert.ok(tease.every((s) => Object.values(s.at).every((x) => tigersOf(s).every((t) => t.x - x >= 54))), "a body's width between a tiger and the first onlooker");
  // the children stop past the onlookers, in front of nobody
  assert.ok(tease.filter((s) => ["tease", "stamp", "panting", "creep"].includes(s.beat)).every((s) => s.who.filter((a) => a.n.startsWith("kid")).every((k) => Object.values(s.at).every((x) => k.x - x > 20))), "no child before an onlooker");
  // in every scene a dog figure keeps a place of its own, never inside a tiger
  const close = r.flatMap((s) => s.who.filter((a) => a.n === "dog" && a.in).flatMap((d) => tigersOf(s).map((t) => [Math.abs(t.x - d.x), s.scene, s.beat]))).sort((a, b) => a[0] - b[0])[0];
  assert.ok(!close || close[0] >= 24, `a dog inside a tiger: ${close}`);
  assert.deepEqual(errors, []);
}, { ...view, cfg: cfg(wx), ...(query ? { query } : {}) });

describe("La Tigrada", () => {
  open("links 7, 1, 2, 3, 4, 5, 6: the morning gathers, parades and is teased", {}, async (p) => {
    await seen(p, () => __rec.some((s) => s.beat === "meet" && s.who.filter((a) => a.n === "tiger").length === 6 && s.who.filter((a) => a.n === "dog").length === 2));
    await seen(p, () => __rec.some((s) => s.beat === "line" && s.scene === "parade" && s.who.filter((a) => a.n === "tiger").length === 6 && s.street === 2));
    await seen(p, () => __rec.some((s) => s.beat === "giant" && s.folk.girl === 3 && s.who.some((a) => a.n === "giant")), null, 120000);
    await seen(p, () => __rec.some((s) => s.beat === "tease" && s.who.filter((a) => a.n.startsWith("kid") && a.f === 3).length === 3 && s.who.some((a) => a.n === "tiger" && a.f === 5)), null, 120000);
    await seen(p, () => __rec.some((s) => s.beat === "chase" && s.who.some((a) => a.n === "tiger" && a.f === 9) && s.who.filter((a) => a.n.startsWith("kid")).length === 3), null, 60000);
    // the stamp is seen: the knee up, then the foot down, and the children laugh
    await seen(p, () => { const i = __rec.findIndex((s) => s.beat === "stamp" && s.who.some((a) => a.k === "A" && a.f === 24)); return i >= 0 && __rec.slice(i).some((s) => s.beat === "stamp" && s.who.some((a) => a.k === "A" && a.f === 10) && s.dust > 0 && s.who.filter((a) => a.n.startsWith("kid") && a.f === 7).length === 3); }, null, 60000);
    const r = await rec(p);
    // the sound comes before the first tiger, in the gathering and in the parade
    for (const scene of ["gathering", "parade"]) { const at = r.findIndex((s) => s.scene === scene && s.rattles), first = r.findIndex((s) => s.scene === scene && s.who.some((a) => a.n === "tiger" && a.in)); assert.ok(at >= 0 && at < first, `${scene}: rattle marks first`); }
    // out of a side street at each end of the one card
    assert.ok(r.every((s) => !s.scene || s.lanes === 2));
    // the line, its two dogs beside it, goes past the maker's door and off on that side; he nods at two masks or more
    const line = r.find((s) => s.beat === "line" && s.scene === "parade" && s.who.filter((a) => a.n === "tiger").length === 6);
    const tigers = line.who.filter((a) => a.n === "tiger").sort((a, b) => a.x - b.x);
    assert.deepEqual(tigers.map((a) => a.k), ["A", "B", "C", "D", "E", "F"], "in line, the very small one last");
    assert.ok(tigers.every((a) => a.chain === "hand"));
    const dogs = line.who.filter((a) => a.n === "dog");
    assert.ok(dogs.length === 2 && dogs.every((d) => tigers.every((t) => Math.abs(t.x - d.x) >= 24)) && dogs.every((d) => d.x < tigers[0].x), "the two dogs on the same road, ahead of the line, clear of every tiger");
    assert.ok(r.some((s) => s.beat === "kerb" && s.who.filter((a) => a.n === "dog" && a.f === 3).length === 2), "both sniff at shoes");
    const past = r.filter((s) => s.beat === "past" || s.beat === "giant");
    assert.ok("ABCDEF".split("").every((k) => past.some((s) => s.who.some((a) => a.n === "tiger" && a.k === k && a.chain === "hand" && a.x < 50))), "all six past the door");
    // with nobody before him, from the first moment of each nod to its last
    const before = r.filter((s) => s.folk.maker === 6).flatMap((s) => s.who.filter((a) => a.n !== "giant").map((a) => Math.abs(a.x - s.at.maker)));
    assert.ok(before.every((d) => d >= 26), `somebody before the nodding maker: ${Math.min(...before)}`);
    const nodding = r.filter((s) => ["past", "giant"].includes(s.beat)).map((s) => s.folk.maker === 6);
    assert.ok(nodding.filter((v, i) => v && !nodding[i - 1]).length >= 2, "he nods");
    // the bow: to the baby, from a clear step away
    const bow = r.find((s) => s.beat === "kerb" && s.who.some((a) => a.n === "tiger" && a.f === 13));
    assert.ok(bow && bow.folk.mum === 3, "the baby hides, the tiger bows");
    assert.ok(Object.entries(bow.at).every(([, x]) => bow.who.find((a) => a.f === 13 && a.n === "tiger").x - x >= 44), "nobody within a step");
    assert.ok(tigers[5].bottom - tigers[5].top <= tigers[0].bottom - tigers[0].top);
    assert.ok(r.some((s) => s.folk.gran === 3 && s.who.some((a) => a.k === "F")), "a hand on her heart");
    assert.ok(r.some((s) => s.folk.maker === 6 && s.masks === 3), "the maker nods beside three masks");
    const g = r.find((s) => s.beat === "giant" && s.folk.girl === 3 && s.who.some((a) => a.n === "giant")), mask = g.who.find((a) => a.n === "giant"), two = g.who.filter((a) => a.n === "tiger" && a.chain === "shoulder");
    // (who walks ahead of them is already going by the door)
    assert.ok(g.who.every((a) => a.n !== "tiger" || two.includes(a) || a.x < 112), "the line ahead, clear of the giant mask");
    assert.ok(two.length === 2 && two.every((a) => a.chain === "shoulder") && two[0].x < mask.x !== two[1].x < mask.x, "carried by two, one at each side");
    await turn(p, 3);
    assert.ok(two.every((a) => Math.abs(Math.abs(a.x - mask.x) - 46) < 3), "each with its hands on a pole");
  });
  open("link 8: the afternoon's third sequence, masks off in the shade", { phase: "afternoon", rising: false }, async (p) => {
    await seen(p, () => __rec.some((s) => s.scene === "masks-off" && s.who.filter((a) => a.n === "sitter" && (a.f === 2 || a.f === 3)).length === 3 && s.who.some((a) => a.n === "small" && a.f === 1) && s.arch > 0), null, 200000);
    // the arcade stands all afternoon
    assert.ok((await rec(p)).filter((s) => s.scene).slice(20).every((s) => s.arch > 0));
    await seen(p, () => __rec.some((s) => s.beat === "drink" && s.sweat > 0));
    await turn(p, 3);
    assert.ok((await rec(p)).every((s) => !s.sweat || s.scene === "masks-off"), "sweat only where the masks are off");
  });
  open("link 9: at dawn the mask is lowered onto the small one", { phase: "dawn" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.beat === "mask" && s.who.some((a) => a.n === "father" && a.f === 1) && s.who.some((a) => a.n === "child")));
    await seen(p, () => __rec.some((s) => s.beat === "look" && s.who.some((a) => a.k === "F") && !s.who.some((a) => a.n === "child")));
    // the father comes with the mask in his hands and leaves with them empty
    const r = await rec(p), f = (s) => (s.who.find((a) => a.n === "father") || {}).f;
    assert.ok(r.filter((s) => !["look", "prowl"].includes(s.beat) && f(s) != null).every((s) => f(s) <= 5) && r.filter((s) => ["look", "prowl"].includes(s.beat) && f(s) != null).slice(1).every((s) => f(s) >= 6), "the mask is never there from nowhere");
    await turn(p, 1);
  });
  open("link 10: at dusk they walk home, the small one asleep", { phase: "dusk", rising: false }, async (p) => {
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.n === "father") && s.who.some((a) => a.n === "woman")));
    await seen(p, () => __rec.some((s) => s.masks === 3 && s.who.some((a) => a.n === "asleep")), null, 120000);
    await turn(p, 1);
    assert.ok((await rec(p)).filter((s) => s.scene).every((s) => s.masks >= 1), "one mask always on the wall");
  });
  open("link 11: at night the masks hang by lamplight", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.masks === 3 && s.cat === 1 && s.chair === 1));
    assert.ok((await rec(p)).every((s) => !s.who.some((a) => a.n === "tiger")));
    await turn(p, 1);
  });
  open("link 12: in rain every mask goes up and the onlookers cheer under umbrellas", { condition: "rainy" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.beat === "up" && s.who.filter((a) => a.n === "tiger" && [6, 18, 19].includes(a.f)).length === 6 && ["gran", "girl"].every((w) => s.folk[w] === 5) && Object.entries(s.folk).every(([w, f]) => w === "maker" || f === 5)), null, 120000);
    await seen(p, () => __rec.some((s) => s.beat === "up" && s.who.some((a) => a.n === "tiger" && a.f >= 18)));
    await turn(p, 2);
    // they come with their umbrellas open
    assert.ok((await rec(p)).flatMap((s) => s.who).filter((a) => ["gran", "girl", "dad", "mum"].includes(a.n)).every((a) => [4, 8, 9].includes(a.f)), "nobody opens one from nowhere");
    // the umbrellas stay up through the whole scene, also over the grandmother's hand on her heart
    assert.ok((await rec(p)).filter((s) => s.scene === "parade" && s.beat).every((s) => Object.entries(s.folk).every(([w, f]) => w === "maker" || [4, 5, 7].includes(f))), "no umbrella goes");
  });
  open("link 13: in a storm they go along under the arcade", { condition: "lightning-rainy" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.beat === "line" && s.scene === "parade" && s.arch >= 3 && s.who.filter((a) => a.n === "tiger").length === 6), null, 120000);
    await turn(p, 2);
  });
  open("link 15: no wide card, along the bottom with the children ahead", {}, async (p) => {
    await seen(p, () => __rec.some((s) => s.who.filter((a) => a.n === "tiger" && a.bottom > innerHeight - 20).length === 6 && s.who.some((a) => a.n.startsWith("kid")) && s.who.some((a) => a.n === "bust")));
    await seen(p, () => __rec.some((s) => s.who.some((a) => a.n === "giant")), null, 150000);
    await turn(p, 1);
  }, { cols: "4", stack: "0" });
  open("cards of 230 px: two tigers and two children", {}, async (p) => {
    await p.setViewportSize({ width: 500, height: 800 });
    await seen(p, () => __rec.some((s) => s.scene === "parade" && s.who.filter((a) => a.n === "tiger").length === 2 && s.who.filter((a) => a.n.startsWith("kid")).length === 2), null, 150000);
    assert.ok((await rec(p)).every((s) => s.who.filter((a) => a.n === "tiger").length <= 2 || s.scene === "gathering"));
    // two cards: one group comes down a side street of its own on the other card
    assert.ok((await rec(p)).some((s) => s.scene === "gathering" && s.lanes === 3 && s.who.some((a) => a.n === "tiger" && a.k === "F" && a.x > 250) && s.who.some((a) => a.n === "tiger" && a.k === "A" && a.x < 250)), "from two cards");
    assert.ok((await rec(p)).some((s) => s.side === 2), "two neighbours on the other card");
    await turn(p, 3);
  }, { cols: "2", stack: "0" });
  h.test("stopped halfway: reduced motion leaves no actor and no page error", async (p) => {
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await install(p);
    await seen(p, () => __rec.some((s) => s.who.filter((a) => a.n === "tiger").length >= 3));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await seen(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="tiger"]'), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(errors, []);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -3 }) });
});
