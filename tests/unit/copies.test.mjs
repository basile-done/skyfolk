// The functions the shows had copied, now shared (0.3.0, #99): the core's
// tint and snowdrops (art a show builds at its top level), the props family
// (a decoration still standing, set to another frame, a leg on its card, a
// carried prop put down), the diary family (what the date has seen), the
// trail family's trailPose, the route family's visit (routeToCard, routeStepIn,
// routeStepOut) and the midnight family's confettiBlow; and that no show keeps a
// private copy of one of them. dev/SEASONS.md documents each contract.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { T } from "./env.mjs";
import { helperNames, SRC } from "../../dev/build.mjs";

const K = T.TOOLKIT, { DECOR } = T;
const FAMILIES = helperNames();
const SHOWS = fs.readdirSync(path.join(SRC, "seasons")).filter((f) => f.endsWith(".js"));
const source = (f) => fs.readFileSync(path.join(SRC, "seasons", f), "utf8");

describe("copies: the core's tint", () => {
  test("capitals to the map's letters; one the map does not name is left out", () => {
    assert.deepEqual(K.tint([["HJs", "kJ."]], { H: "a", J: "b" }), [["abs", "kb."]]);
    assert.deepEqual(K.tint([["HQ"]], { H: "a" }), [["a."]]);
  });
  test("keep: small letters recoloured too and kept where the map has none; true keeps every capital it does not name", () => {
    assert.deepEqual(K.tint([["Hs", "sQ"]], { H: "a", s: "t" }, "s"), [["at", "t."]]);
    assert.deepEqual(K.tint([["Hs"]], { H: "a" }, "s"), [["as"]]);
    assert.deepEqual(K.tint([["HQs"]], { H: "a" }, true), [["aQs"]]);
    assert.deepEqual(K.tint([["HJ"]], { H: "J", J: "H" }, true), [["JH"]], "one pass: a letter the map writes is not recoloured again");
  });
});

describe("copies: the core's snowdrops", () => {
  const S = K.snowdrops("i");
  test("cells 6 × 12, the stem in the show's letter, a cluster 11 × 12", () => {
    for (const k of ["SHOOT", "LEAF", "BUD", "DROP"]) {
      assert.equal(S[k].length, 12, k);
      assert.ok(S[k].every((r) => r.length === 6), k);
      assert.doesNotMatch(S[k].join(""), /x/, `${k}: the stem's letter replaced`);
      assert.match(S[k].join(""), /i/, k);
    }
    assert.deepEqual(S.cell(["ab"]), [...Array(11).fill("......"), "ab...."]);
    const c = S.pair(S.DROP, S.BUD);
    assert.equal(c.length, 12);
    assert.ok(c.every((r) => r.length === 11));
  });
  test("an open snowdrop: a white bell three wide and four tall; snowy: a mound on the bottom two rows", () => {
    assert.ok(S.DROP.slice(2, 5).every((r) => r.startsWith("nnn")));
    const c = S.pair(S.LEAF, S.LEAF), s = S.snowy(c);
    assert.deepEqual(s.slice(0, 10), c.slice(0, 10));
    assert.doesNotMatch(s[11], /\./);
    assert.equal(s[10][0], c[10][0]);
    assert.equal(s[10][10], c[10][10]);
  });
});

describe("copies: the props family", () => {
  const run = () => {
    const r = { fxs: [], fx: (el, kf, o) => { r.fxs.push({ el, kf, o }); return { finished: Promise.resolve() }; } };
    return r;
  };
  test("propLive: the decoration while it stands; leaving counts as gone only when asked", () => {
    const d = { dead: false, data: {} };
    assert.equal(K.propLive(d), d);
    assert.equal(K.propLive(null), null);
    assert.equal(K.propLive({ dead: true }), null);
    const going = { dead: false, leaving: true };
    assert.equal(K.propLive(going), going);
    assert.equal(K.propLive(going, true), null);
  });
  test("propSet: a frame or data fields, redrawn once with a 300 ms dip; nothing when it shows it already or is gone; dip false: none", () => {
    const redraws = [], was = DECOR.redraw;
    DECOR.redraw = (d) => redraws.push(d);
    try {
      const r = run(), d = { dead: false, data: { f: 0 }, g: {}, boxes: new Map([[1, {}]]) };
      K.propSet(r, d, 0);
      assert.equal(redraws.length, 0, "already shown");
      K.propSet(r, d, 2);
      assert.equal(d.data.f, 2);
      assert.equal(redraws.length, 1);
      assert.equal(r.fxs.length, 1);
      assert.equal(r.fxs[0].o.duration, 300);
      K.propSet(r, d, { open: 1, lit: 2 });
      assert.deepEqual(d.data, { f: 2, open: 1, lit: 2 });
      K.propSet(r, d, { open: 1, lit: 2 });
      assert.equal(redraws.length, 2, "the same fields: nothing");
      K.propSet(r, d, 3, false);
      assert.equal(r.fxs.length, 2, "no dip");
      K.propSet(r, { dead: true, data: {} }, 1);
      assert.equal(redraws.length, 3);
    } finally { DECOR.redraw = was; }
  });
  test("propLeg: the card the decoration stands on, else the widest card with room; propDrop takes the carried picture off", () => {
    const was = DECOR.forPass;
    const card = (el, l, r, room) => ({ el, l, r, top: 300, room, cap: false });
    try {
      DECOR.forPass = () => [card("a", 0, 100, 80), card("b", 0, 400, 80), card("c", 0, 300, 10)];
      assert.deepEqual(K.propLeg({ owner: {} }, null, 40).leg, { c: card("b", 0, 400, 80), x0: 26, x1: 374, y: 300 });
      const d = { dead: false, boxes: new Map([["a", { card: { el: "a" } }]]) };
      const at = K.propLeg({ owner: {} }, d, 40);
      assert.equal(at.leg.c.el, "a");
      assert.equal(at.box.card.el, "a");
      assert.equal(K.propLeg({ owner: {} }, null, 200), null);
    } finally { DECOR.forPass = was; }
    let gone = null;
    const img = { remove: () => { gone = true; } }, asked = [];
    K.propDrop({ el: { querySelector: (s) => { asked.push(s); return img; } } }, "broom");
    K.propDrop({ el: { querySelector: (s) => { asked.push(s); return null; } } });
    assert.deepEqual(asked, ['img[data-look="broom"]', 'img[data-look="prop"]']);
    assert.equal(gone, true);
  });
});

describe("copies: the diary family", () => {
  test("diaryOf: one record a day under the show's key, started afresh on another day; init's fields and first marks", () => {
    const owner = {}, a = K.diaryOf({ owner, day: 5 }, "xDate", { spots: null });
    assert.deepEqual(a, { day: 5, st: {}, spots: null });
    assert.equal(K.diaryOf({ owner, day: 5 }, "xDate", { spots: null }), a);
    assert.equal(owner.xDate, a);
    const b = K.diaryOf({ owner, day: 6 }, "xDate", { st: { made: [false] } });
    assert.notEqual(b, a);
    assert.deepEqual(b.st, { made: [false] });
  });
  test("diaryMark: a new st each time, true by default", () => {
    const D = { st: { a: 1 } }, old = D.st;
    K.diaryMark(D, "seen");
    assert.deepEqual(D.st, { a: 1, seen: true });
    assert.deepEqual(old, { a: 1 }, "the old marks unchanged");
    K.diaryMark(D, "n", 3);
    assert.equal(D.st.n, 3);
  });
});

describe("copies: trailPose (trail), the visit (route), confettiBlow (midnight)", () => {
  test("trailPose: walking loops, a hop shows s.jump (4), a stop s.stand (6), each set once", () => {
    const imgs = [{ style: {} }], loops = [];
    const run = { loop: (img, w, cycle, n) => { const a = { img, w, cycle, n, cancel() { this.off = true; } }; loops.push(a); return a; } };
    const s = { el: { querySelectorAll: () => imgs }, w: 10, cycle: 480, frame: null, loops: null };
    K.trailPose(run, s, { dx: 2, dy: 0 });
    assert.equal(s.frame, -1);
    assert.equal(loops.length, 1);
    assert.deepEqual([loops[0].w, loops[0].cycle, loops[0].n], [10, 480, 4]);
    K.trailPose(run, s, { dx: 2, dy: 0 });
    assert.equal(loops.length, 1, "the same pose: nothing new");
    K.trailPose(run, s, { dx: 0, dy: 3 });
    assert.equal(loops[0].off, true);
    assert.equal(imgs[0].style.transform, "translateX(-40px)");
    K.trailPose(run, s, { dx: 0, dy: 0 });
    assert.equal(imgs[0].style.transform, "translateX(-60px)");
    K.trailPose(run, Object.assign(s, { stand: 5, frame: null }), { dx: 0, dy: 0 });
    assert.equal(imgs[0].style.transform, "translateX(-50px)");
  });
  test("the families hold the names, with their family's rules", () => {
    for (const [f, names] of Object.entries({ props: ["propLive", "propSet", "propLeg", "propDrop"], diary: ["diaryOf", "diaryMark"], trail: ["trailPose"], route: ["routeToCard", "routeStepIn", "routeStepOut"], midnight: ["confettiBlow"] })) {
      for (const n of names) {
        assert.ok(FAMILIES[f].includes(n), `${f}: ${n}`);
        assert.equal(typeof K[n], "function", n);
      }
    }
    for (const n of FAMILIES.props) assert.match(n, /^prop[A-Z]/, `${n}: prefixed`);
    for (const n of FAMILIES.diary) assert.match(n, /^diary[A-Z]/, `${n}: prefixed`);
  });
  test("routeToCard: null without the card; one leg along it when no route reaches it", () => {
    const was = DECOR.forPass;
    try {
      DECOR.forPass = () => [{ el: "a", l: 0, r: 200, top: 300, room: 80 }];
      assert.equal(K.routeToCard({ owner: {} }, "zz", 1), null);
      const r = K.routeToCard({ owner: {} }, "a", 1);
      assert.equal(r.k, 0);
      assert.equal(r.legs.length, 1);
      assert.equal(r.card.el, "a");
      assert.deepEqual([r.legs[0].x0, r.legs[0].x1], [12, 188]);
    } finally { DECOR.forPass = was; }
  });
});

describe("copies: none left in the shows", () => {
  // name → the shows that keep a function of that name doing something else
  const KEPT = {
    tint: [], live: [], dateState: ["easter-us", "ostern-de", "paques-fr", "pasen-nl", "pascoa-pt", "vaskrs-rs"], trailPose: [],
    setProp: ["vaskrs-rs"], see: ["oud-en-nieuw-nl", "pancake-day-gb", "passagem-de-ano-pt"], putDown: [], inCell: [], cluster: [], covers: [], blow: [],
    // the visit's fades and route (routeStepIn, routeStepOut, routeToCard) and a carried prop put down (propDrop)
    appear: ["dierendag-nl", "sambra-oilor-ro"],
    leave: ["easter-us", "jour-de-l-an-fr", "koningsdag-nl", "lei-day-us", "madeiro-pt", "pao-por-deus-pt", "paques-fr", "quatorze-juillet-fr", "santo-antonio-pt", "three-kings-day-us"],
    routeTo: ["a-festa-pt", "bozic-rs"], spotOf: ["driekoningen-nl", "senhora-da-agonia-pt"], drop: ["new-year-us", "santo-antonio-pt", "sao-joao-pt"],
  };
  test("no show declares its own copy (a show that keeps the name binds it to the shared one, or does something else, listed)", () => {
    for (const f of SHOWS) {
      const id = f.replace(/\.js$/, ""), src = source(f);
      for (const [n, kept] of Object.entries(KEPT)) {
        const own = new RegExp(`^(?:async\\s+)?(?:function\\s+${n}\\b|const\\s+${n}\\s*=)`, "m").test(src);
        if (own) assert.ok(kept.includes(id), `${id}: its own ${n} (use the shared one, or list why it differs)`);
      }
      if (/^const dateState\s*=/m.test(src)) assert.match(src, /^const dateState = \(run\) => diaryOf\(run, "/m, `${id}: dateState binds the diary`);
    }
  });
});
