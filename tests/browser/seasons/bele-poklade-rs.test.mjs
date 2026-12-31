// Bele poklade on the mock dashboard: each time of day's scene, the heart
// (the children given eggs at the gate), the jump over the embers, the
// figures apart from each other and from the gate, no mask shown twice, the
// swing apart from the yard, rain, a phone and a dashboard with no cards.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bele-poklade-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (phase, wx = {}, rising = false) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 14, condition: "sunny", phase, rising, ...wx } });
// Page helpers: actors in sight, a decoration's first box, the frame a
// picture shows, and a watch that notes what must never happen.
const install = (p) => p.evaluate(() => {
  const R = (e) => e.getBoundingClientRect();
  window.__a = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].find((a) => +getComputedStyle(a).opacity > 0.8) || null;
  window.__kids = () => ["child-a", "child-b", "child-c"].map(__a).filter(Boolean);
  // the swing may share the yard's box on a narrow card
  window.__box = (id) => T.decor(`bele-poklade-${id}`)[0] || (id === "swing" && T.decor("bele-poklade-yard").find((b) => b.querySelector("[data-posts]"))) || document.querySelector(`#skyfolk-show [data-bp-edge="${id}"]`);
  window.__frame = (img, w) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w);
  window.__heap = () => { const b = __box("heap"), i = b && [...b.querySelectorAll(".ember-f img")].pop(); return i ? __frame(i, parseFloat(i.closest(".ember-f").style.width)) : null; };
  window.__count = (id, sel) => { const b = __box(id); return b ? b.querySelectorAll(sel).length : null; };
  window.__basket = () => { const b = __box("yard"), e = b && b.querySelector("[data-basket] img"); return e ? __frame(e, parseFloat(b.querySelector("[data-basket]").style.width)) : null; };
  window.__heldFrames = () => __kids().map((k) => { const e = k.querySelector('[data-look="baskets"] img'); return e ? __frame(e, e.parentElement.offsetWidth) : null; });
  // the frame a figure's body shows (frames 0 to 5 of a child show its mask)
  window.__body = (a) => __frame(a.querySelector("img.st"), parseFloat(a.style.width));
  const meet = (x, y) => x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom;
  // body boxes (the art without what is carried or held over it)
  window.__bad = { overlap: [], gate: [], flames: 0, low: [], near: [], kids: 0, worn: [], held: [], swingYard: 0, posts: 0, mothers: 0 };
  let mother = false;
  const tick = () => {
    const people = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9);
    const still = people.filter((a) => !a.getAnimations().length && R(a).right > 0 && R(a).left < innerWidth && R(a).top < innerHeight);
    for (let i = 0; i < still.length; i++) for (let j = i + 1; j < still.length; j++) {
      const x = R(still[i]), y = R(still[j]), pair = `${still[i].dataset.sfActor}+${still[j].dataset.sfActor}`;
      // the son-in-law and his father-in-law touch on purpose: the kiss of the hand
      if (/grandfather/.test(pair)) continue;
      if (Math.min(x.right, y.right) - Math.max(x.left, y.left) > 6 && Math.abs(x.bottom - y.bottom) < 8) __bad.overlap.push(pair);
    }
    // children in sight; a mask on a face while three hang on the fence; a
    // mask in the mother's hands that is already on the fence
    const kids = __kids(), masks = __count("yard", "[data-mask]") || 0, m = __a("mother");
    if (kids.length) __bad.kids++;
    if (masks === 3) for (const k of kids) if (__body(k) <= 5) __bad.worn.push(`${k.dataset.sfActor} f${__body(k)}`);
    const held = m && m.querySelector('[data-look="masks"] img');
    if (held && __frame(held, held.parentElement.offsetWidth) < masks) __bad.held.push(masks);
    if (!!m !== mother) { mother = !!m; if (m) __bad.mothers++; }
    // the swing's posts never stand on the yard's fence or gate
    const boxes = [...T.decor("bele-poklade-yard"), ...T.decor("bele-poklade-swing"), ...document.querySelectorAll("#skyfolk-show [data-bp-edge]")];
    const all = (sel) => boxes.flatMap((b) => [...b.querySelectorAll(sel)]);
    for (const p of all("[data-posts]")) {
      __bad.posts++;
      for (const y of all("[data-fence], [data-gate]")) if (meet(R(p), R(y))) __bad.swingYard++;
    }
    const yard = __box("yard"), gate = yard && yard.querySelector("[data-gate]");
    if (gate) for (const a of still) {
      const x = R(a), g = R(gate);
      if (Math.min(x.right, g.right) - Math.max(x.left, g.left) > 6 && Math.abs(x.bottom - g.bottom) < 8) __bad.gate.push(a.dataset.sfActor);
    }
    const jumpers = people.filter((a) => /young/.test(a.dataset.sfActor)), heap = __box("heap"), art = heap && heap.querySelector(".ember-f");
    if (art && jumpers.length && __heap() === 3) __bad.flames++;
    if (art) for (const a of jumpers) {
      const x = R(a), q = R(art), mid = (x.left + x.right) / 2;
      // the embers' visible top is 12 px above the art's foot
      if (mid > q.left && mid < q.right && x.bottom > q.bottom - 32) __bad.low.push(Math.round(q.bottom - x.bottom));
    }
    // nobody but the two jumpers ever comes within 30 px of the lit heap,
    // walking, dropping in or leaving
    const f = __heap();
    if (art && f >= 3 && f <= 5) for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (/young/.test(a.dataset.sfActor) || +getComputedStyle(a).opacity < 0.1) continue;
      const x = R(a), q = R(art);
      const dx = Math.max(0, q.left - x.right, x.left - q.right), dy = Math.max(0, q.top - x.bottom, x.top - q.bottom);
      if (dx < 30 && dy < 30) __bad.near.push(`${a.dataset.sfActor} f${f}`);
    }
    setTimeout(tick, 40);
  };
  tick();
});
const clean = async (p) => assert.deepEqual(await p.evaluate(() => ({ overlap: [...new Set(__bad.overlap)], gate: [...new Set(__bad.gate)] })), { overlap: [], gate: [] });
const opts = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 120000, ...extra });

// Every frame, on the demo phone: the yard's masks, basket and gate, what
// flies through the air, and what the figures hold. → __f, newest last.
const record = (p) => p.evaluate(() => {
  const all = (sel, root = document) => [...root.querySelectorAll(sel)];
  const op = (e) => +getComputedStyle(e).opacity;
  const frame = (box) => { const i = box.querySelector("img"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / parseFloat(box.style.width)) + 0; };
  window.__f = [];
  const tick = () => {
    const yard = __box("yard");
    if (yard) {
      const basket = yard.querySelector("[data-basket]");
      __f.push({
        masks: all("[data-mask]", yard).map((e) => ({ o: op(e), at: e.getBoundingClientRect().toJSON() })),
        basket: basket ? frame(basket) : -1,
        gate: all("[data-gate]", yard).map((e) => [frame(e), op(e)]),
        fly: all("#skyfolk-show [data-fly]").map((e) => ({ what: e.dataset.fly, at: e.getBoundingClientRect().toJSON() })),
        who: all("#skyfolk-show [data-sf-actor]").map((a) => {
          const held = a.querySelector("[data-look=masks], [data-look=baskets], [data-look=bundle]");
          return { name: a.dataset.sfActor, o: op(a), held: held && held.dataset.look, ho: held ? op(held) : 0 };
        }),
      });
    }
    requestAnimationFrame(tick);
  };
  tick();
});
const phone = { viewport: PHONE, query: { demo: "home" } };
const film = (p) => p.evaluate(() => __f);
const flies = (f, what) => f.fly.find((x) => x.what === what);
const seen = (f, name) => f.who.find((w) => w.name === name && w.o > 0.01);
// Each frame where the number of masks on the fence changes.
const changes = (f) => f.map((x, i) => i).filter((i) => i && f[i].masks.length !== f[i - 1].masks.length);
const near = (a, b) => Math.abs(a.x - b.x) < 6 && Math.abs(a.y - b.y) < 6;

describe("Bele poklade, nothing in a cut", () => {
  h.test("small hours: the mother comes in with the mask, and it flies to its peg", async (p) => {
    await install(p);
    await record(p);
    await until(p, () => __count("yard", "[data-mask]") === 2, null, 30000);
    const f = await film(p), first = f.find((x) => seen(x, "mother"));
    assert.equal(seen(first, "mother").held, "masks", "in her hands from her first frame");
    const hung = changes(f).find((i) => f[i].masks.length === 2);
    const last = f.slice(0, hung).map((x) => seen(x, "mother")?.held).lastIndexOf("masks");
    const air = f.slice(last + 1, hung).filter((x) => flies(x, "masks"));
    assert.ok(air.length > 5, `${air.length} frames in the air`);
    assert.ok(near(flies(air.at(-1), "masks").at, f[hung].masks[1].at), "it lands on its peg");
  }, opts(cfg("night", { condition: "clear-night" }, true), phone));

  h.test("morning: each mask flies to a child or fades; the baskets fade in", async (p) => {
    await install(p);
    await record(p);
    // (on a slow machine the film can be a frame behind the page)
    await until(p, () => __heldFrames().filter((f) => f === 0).length === 2 && __f.some((x) => x.who.some((w) => w.held === "baskets")), null, 30000);
    const f = await film(p), at = changes(f).filter((i) => f[i].masks.length < f[i - 1].masks.length);
    // the third, for which no child comes, fades on its peg; two fly (the
    // faded one leaves the drawing in the step the next takes off)
    assert.equal(at.length, 2);
    assert.ok(f[at[0] - 1].masks[2].o < 0.3, "the third fades");
    for (const i of at) {
      const gone = f[i - 1].masks[f[i].masks.length];
      assert.ok(flies(f[i], "masks") && near(flies(f[i], "masks").at, gone.at), "from its peg");
    }
    const got = f.find((x) => x.who.some((w) => w.held === "baskets"));
    assert.ok(got.who.find((w) => w.held === "baskets").ho < 0.9, "the basket comes in softly");
  }, opts(cfg("morning", {}, true), phone));

  h.test("evening: each mask flies to the fence, the basket is put down by the gate", async (p) => {
    await install(p);
    await record(p);
    await until(p, () => __count("yard", "[data-mask]") === 3 && __basket() === 2, null, 40000);
    const f = await film(p), at = changes(f).filter((i) => f[i].masks.length > f[i - 1].masks.length);
    assert.equal(at.length, 3);
    for (const i of at.slice(0, 2)) assert.ok(flies(f[i - 1], "masks") && near(flies(f[i - 1], "masks").at, f[i].masks.at(-1).at), "onto its peg");
    assert.ok(f[at[2]].masks[2].o < 0.3, "the third fades in");
    const down = f.findIndex((x) => x.basket === 2);
    assert.ok(flies(f[down - 1], "baskets"), "the basket is seen going down");
  }, opts(cfg("night", { condition: "clear-night" }), phone));

  h.test("dawn: the father brings the first bundle, eggs go into the basket", async (p) => {
    await install(p);
    await record(p);
    await until(p, () => __heap() === 2, null, 40000);
    const f = await film(p), first = f.find((x) => seen(x, "father"));
    assert.equal(seen(first, "father").held, "bundle");
    const held = f.map((x) => x.who.find((w) => w.name === "father" && w.held === "bundle"));
    const second = held.findIndex((w, i) => i && w && !held[i - 1] && i > held.findIndex(Boolean));
    assert.ok(held[second].ho < 0.9, "the second is taken up softly");
    const filled = f.findIndex((x) => x.basket === 1);
    assert.ok(flies(f[filled - 1], "egg"), "the eggs are seen going in");
  }, opts(cfg("dawn", {}, true), phone));

  h.test("dusk: no child is seen without its basket", async (p) => {
    await install(p);
    await record(p);
    await until(p, () => __kids().length === 2, null, 30000);
    const f = await film(p);
    assert.deepEqual(f.flatMap((x) => x.who.filter((w) => /child/.test(w.name) && w.o > 0.2 && (w.held !== "baskets" || w.ho < 1))), []);
  }, opts(cfg("dusk", { condition: "clear-night" }), phone));

  h.test("afternoon: the gate opens and shuts by a blend", async (p) => {
    await install(p);
    await record(p);
    const open = () => __box("yard")?.querySelectorAll("[data-gate]").length === 1 && __box("yard").querySelector("[data-gate] img") && __frame(__box("yard").querySelector("[data-gate] img"), parseFloat(__box("yard").querySelector("[data-gate]").style.width));
    await until(p, `(${open})() === 1`, null, 30000);
    await until(p, `(${open})() === 0`, null, 30000);
    const f = await film(p);
    // the gate as one picture at full strength, else "blend"
    const state = f.map((x) => (x.gate.length === 1 && x.gate[0][1] > 0.99 ? x.gate[0][0] : "blend"));
    const turns = state.filter((s, i) => s !== state[i - 1]);
    assert.deepEqual(turns, [0, "blend", 1, "blend", 0]);
    for (const x of f) assert.ok(x.gate.some(([, o]) => o > 0.99), "the posts stay solid");
  }, opts(cfg("afternoon"), phone));
});

describe("Bele poklade", () => {
  h.test("afternoon: three masked children at the gate, a mother, eggs in every basket, the swing going", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3, null, 30000);
    await until(p, () => __a("mother"), null, 30000);
    await until(p, () => __heldFrames().filter((f) => f === 2).length === 3, null, 30000);
    assert.equal(await p.evaluate(() => !!__box("swing").querySelector('[data-rig="use"]') && __box("swing").querySelector("[data-rig]").getAnimations().length), 1);
    await clean(p);
  }, opts(cfg("afternoon")));

  h.test("dusk: the straw burns down to embers, then both jump well over them", async (p) => {
    await install(p);
    await until(p, () => __heap() === 3, null, 30000);
    await until(p, () => __heap() === 4, null, 30000);
    await until(p, () => __a("youngman"), null, 30000);
    await until(p, () => __a("youngwoman"), null, 30000);
    await until(p, () => !__a("youngwoman"), null, 30000);
    await until(p, () => !__kids().length, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__bad.flames, __bad.low, [...new Set(__bad.near)]]), [0, [], []]);
  }, opts(cfg("dusk", { condition: "clear-night" })));

  h.test("morning: the masks leave the fence and the children turn round masked, with baskets", async (p) => {
    await install(p);
    await until(p, () => __count("yard", "[data-mask]") === 3, null, 30000);
    await until(p, () => __kids().length === 3, null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 0, null, 30000);
    await until(p, () => __heldFrames().filter((f) => f === 0).length === 3, null, 30000);
    await clean(p);
  }, opts(cfg("morning", {}, true)));

  h.test("small hours: a mother alone hangs the second mask, then the third, never one already on the fence", async (p) => {
    await install(p);
    await until(p, () => __count("yard", "[data-mask]") === 1 && __a("mother"), null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 2, null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 3, null, 40000);
    // the sequence after: she only looks them over
    await until(p, () => __bad.mothers >= 3 && !__a("mother"), null, 40000);
    assert.deepEqual(await p.evaluate(() => [__bad.kids, __bad.held, __count("yard", "[data-mask]")]), [0, [], 3]);
  }, opts(cfg("night", { condition: "clear-night" }, true)));

  h.test("dawn: straw is brought to the heap and the basket is set out", async (p) => {
    await install(p);
    await until(p, () => __heap() === 0 && __basket() === 0, null, 30000);
    await until(p, () => __basket() === 1, null, 30000);
    await until(p, () => __a("father"), null, 30000);
    await until(p, () => __heap() === 1, null, 30000);
  }, opts(cfg("dawn", {}, true)));

  h.test("evening: the masks go back on the fence, the full basket is handed over, dim embers; no mask on a face once they hang", async (p) => {
    await install(p);
    await until(p, () => __heap() === 5, null, 30000);
    await until(p, () => __count("yard", "[data-mask]") === 3, null, 30000);
    await until(p, () => __basket() === 2, null, 30000);
    // the second sequence: the children come home hooded, faces turned away
    await until(p, () => __bad.mothers >= 2 && __kids().length === 3, null, 40000);
    await until(p, () => !__a("mother") && !__kids().length, null, 40000);
    assert.deepEqual(await p.evaluate(() => [[...new Set(__bad.worn)], [...new Set(__bad.near)]]), [[], []]);
    await clean(p);
  }, opts(cfg("night", { condition: "clear-night" })));

  h.test("rain: umbrellas over the visitors", async (p) => {
    await install(p);
    await until(p, () => __kids().filter((k) => k.querySelector('[data-look="umbrella"]')).length === 3, null, 30000);
  }, opts(cfg("afternoon", { condition: "rainy" })));

  h.test("a phone in the afternoon: the swing in the yard's box swings on while the gate opens and shuts", async (p) => {
    const r = await p.evaluate(() => new Promise((done) => {
      const t0 = performance.now(), out = { turns: 0, jump: 0, seen: 0 };
      let gate = null, was = null;
      const look = () => {
        const box = T.decor("bele-poklade-yard")[0], rig = box && box.querySelector('[data-rig="use"]'), now = performance.now();
        if (rig) {
          const m = new DOMMatrix(getComputedStyle(rig).transform), deg = Math.atan2(m.b, m.a) * 180 / Math.PI;
          const g = box.querySelector("[data-gate]").innerHTML;
          // at its fastest it turns some 40 degrees a second
          if (was) { out.jump = Math.max(out.jump, Math.abs(deg - was.deg) - (now - was.t) * 0.06); if (was.rig !== rig || g !== gate) out.turns++; }
          out.seen++; was = { deg, t: now, rig }; gate = g;
        }
        if ((out.turns >= 2 && now - t0 > 14000) || now - t0 > 45000) return done(out);
        requestAnimationFrame(look);
      };
      look();
    }));
    assert.ok(r.seen > 100 && r.turns >= 2 && r.jump < 4, JSON.stringify(r));
  }, opts(cfg("afternoon"), { ...phone, init: () => { Math.random = () => 0.5; } })); // the draw that puts both in one box

  h.test("a phone at dusk: the swing stands apart from the yard's fence and gate", async (p) => {
    // the demo's phone layout leaves the swing no card of its own: it shares the yard's
    await install(p);
    await until(p, () => __a("youngwoman"), null, 30000);
    await until(p, () => !__a("youngwoman"), null, 30000);
    assert.deepEqual(await p.evaluate(() => [__bad.posts > 0, __bad.swingYard, [...new Set(__bad.near)]]), [true, 0, []]);
  }, opts(cfg("dusk", { condition: "clear-night" }), { viewport: PHONE, query: { demo: "home" } }));

  h.test("a phone: two visitors and the mother, apart from each other and the gate", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 2 && __a("mother"), null, 30000);
    await until(p, () => __heldFrames().filter((f) => f === 2).length === 2, null, 30000);
    await clean(p);
  }, opts(cfg("afternoon"), { viewport: PHONE }));

  h.test("no cards: the visit along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __kids().length === 3 && __a("mother"), null, 30000);
    const at = await p.evaluate(() => [...__kids(), __a("mother")].map((a) => ["sfFixed" in a.dataset, Math.round(innerHeight - a.getBoundingClientRect().bottom)]));
    for (const [fixed, up] of at) assert.ok(fixed && Math.abs(up) < 24, `${at}`);
    await clean(p);
  }, opts(cfg("afternoon"), { query: { tiles: "0", stack: "0" } }));
});
