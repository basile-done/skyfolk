// Kurhíkuaeri K'uínchekua on the mock dashboard: the review links' moments,
// the New Fire's distance, the weather's choices, narrow cards and the bottom
// of the screen. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kurhikuaeri-kuinchekua-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-02-01", temperature: 10, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = (wx, extra = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx), ...extra });
// what is on screen now: the scene, each figure shown (kind, pose, box), the set's parts
const seen = (p) => p.evaluate(() => {
  const root = document.querySelector("#skyfolk-show");
  const stage = root && [...root.querySelectorAll("[data-scene]")][0] || root;
  const on = (a) => a.style.opacity !== "0" && +getComputedStyle(a).opacity > 0.6;
  const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, c: (r.left + r.right) / 2 }; };
  const all = root ? [...root.querySelectorAll("[data-sf-actor]")].filter(on) : [];
  const people = all.filter((a) => a.dataset.pose && !["stand", "stuck", "stub", "basket", "row", "wall", "table", "far", "block", "set"].includes(a.dataset.sfActor));
  const stand = all.find((a) => a.dataset.sfActor === "stand");
  const part = (n) => (root ? all.flatMap((a) => [...a.querySelectorAll(`[data-part="${n}"]`)]).length : 0);
  return {
    scene: stage && stage.dataset.scene, layout: stage && stage.dataset.layout, beat: stage && stage.dataset.beat,
    people: people.map((a) => ({ who: a.dataset.sfActor, pose: a.dataset.pose, lit: a.dataset.lit, steer: a.dataset.steer, empty: a.dataset.empty, ...box(a) })),
    names: all.map((a) => a.dataset.sfActor),
    stand: stand ? { lit: stand.dataset.lit, ...box(stand) } : null,
    palmroof: part("palmroof"), door: part("door"), glow: part("glow"), posts: part("post"), snow: part("snow"), breath: root ? root.querySelectorAll('[data-part="breath"]').length : 0,
    n: all.filter((a) => a.dataset.sfActor === "basket").map((a) => a.dataset.n),
    umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'),
  };
});
const wait = async (p, ok, timeout = 120000) => {
  const end = Date.now() + timeout;
  for (;;) {
    const s = await seen(p);
    if (ok(s)) return s;
    assert.ok(Date.now() < end, `${ok}\n${JSON.stringify(s)}`);
    await p.waitForTimeout(100);
  }
};
// ("gran": any of the three grandmothers, with her basket or without)
const who = (s, k) => s.people.filter((a) => a.who === k || (k === "gran" && /^gran([23BE])$/.test(a.who)));
// nobody within two body widths (40 px) of the stand: the figure's body is the middle 24 px
const clear = (s) => { for (const a of s.people) assert.ok(Math.max(s.stand.l - (a.c + 12), a.c - 12 - s.stand.r) >= 36, `${a.who} at ${a.c} by the fire ${s.stand.l}–${s.stand.r}`); };
// the scene ends, and the next one starts
const next = async (p, scene) => { await wait(p, (s) => s.people.length === 0); await wait(p, (s) => s.scene === scene && s.people.length > 0); };
const count = (s, k) => who(s, k).length;

describe("Kurhíkuaeri K'uínchekua", () => {
  h.test("night: arrival (heads bowed, flame tip to tip, the stand unlit), then the New Fire", async (p) => {
    const bow = await wait(p, (s) => s.scene === "arrival" && who(s, "cop").some((a) => a.pose === "bow") && who(s, "gran").some((a) => a.pose === "bow"));
    assert.equal(bow.stand.lit, "0");
    assert.equal(count(bow, "gran"), 3);
    // the whole walk stands in the square, every figure on the screen
    const full = await wait(p, (s) => s.scene === "arrival" && ["elder", "carrier", "woman", "girl"].every((k) => count(s, k) === 1));
    await wait(p, (s) => s.scene === "arrival" && count(s, "father") === 1);
    assert.equal(full.stand.lit, "0");
    const pass = await wait(p, (s) => s.scene === "arrival" && who(s, "townW").some((a) => a.pose === "reach" && a.lit === "0") && who(s, "father").some((a) => a.pose === "reach"));
    assert.equal(pass.stand.lit, "0");
    clear({ ...pass, people: pass.people.filter((a) => a.lit === "1" && a.who !== "elder") }); // the flame is passed on well away from the unlit stand
    await wait(p, (s) => s.scene === "arrival" && who(s, "townW").some((a) => a.lit === "1"));
    await wait(p, (s) => s.scene === "arrival" && who(s, "gran").some((a) => a.empty === "1" && a.lit === "1"));
    const ring = await wait(p, (s) => s.scene === "new-fire" && s.beat === "2" && count(s, "gran") === 3 && s.stand);
    assert.equal(ring.stand.lit, "1");
    for (const k of ["elder", "mgirl", "father"]) assert.equal(count(ring, k), 1, k);
    assert.equal(ring.palmroof, 0);
    assert.ok(!ring.umbrella);
    clear(ring);
    await wait(p, (s) => s.beat === "4" && who(s, "elder").some((a) => a.pose === "lift"));
    await wait(p, (s) => s.beat === "4" && who(s, "gran").every((a) => a.pose === "bow"));
    const up = await wait(p, (s) => s.beat === "5" && who(s, "mgirl").some((a) => a.pose === "up"));
    clear(up);
    await wait(p, (s) => s.beat === "6" && who(s, "gran").some((a) => a.pose === "clasp") && who(s, "elder").some((a) => a.pose === "clasp") && who(s, "father").some((a) => a.pose === "clasp") && who(s, "mgirl").some((a) => a.pose === "clasp"));
    const song = await wait(p, (s) => s.scene === "song" && who(s, "woman").some((a) => a.pose === "sing") && who(s, "man").some((a) => a.pose === "sing") && s.names.includes("stuck"));
    assert.equal(song.stand.lit, "1");
    clear(song);
    await wait(p, (s) => s.people.length === 0); // the minute of play is over: the show rests
  }, view());
  h.test("small hours: the file with its smoke, staff, torch and flames; the girl's new stick", async (p) => {
    const s = await wait(p, (s) => s.scene === "road" && s.people.length === 7 && s.people.every((a) => a.pose === "st"));
    assert.deepEqual(s.people.slice().sort((a, b) => b.c - a.c).map((a) => a.who), ["cop", "cop", "elder", "carrier", "woman", "girl", "father"]);
    assert.ok(!s.stand);
    await wait(p, (s) => who(s, "girl").some((a) => a.pose === "reach") && who(s, "woman").some((a) => a.pose === "reach"));
    await wait(p, (s) => s.names.includes("stub") && who(s, "girl").some((a) => a.pose === "tread"));
    await next(p, "road");
  }, view({ rising: true }));
  h.test("dawn: a halt at the wall, the torch held upright", async (p) => {
    const s = await wait(p, (s) => s.scene === "road-dawn" && who(s, "torts").some((a) => a.pose === "s0") && who(s, "girl").some((a) => a.pose === "s0"));
    assert.ok(s.names.includes("wall"));
    assert.equal(who(s, "carrier")[0].pose, "st");
    await next(p, "road-dawn");
  }, view({ phase: "dawn", rising: true, condition: "sunny" }));
  h.test("morning: the stand stacked and unlit, the children steered round it; then sticks split into the basket", async (p) => {
    const s = await wait(p, (s) => s.scene === "waiting" && who(s, "gran").some((a) => a.steer && a.pose === "take") && s.names.includes("girl"));
    assert.equal(s.stand.lit, "0");
    const t = await wait(p, (s) => s.scene === "sticks" && s.n[0] === "3");
    assert.ok(t.names.includes("chopper") && t.names.includes("splitter") && t.names.includes("granT"));
    await next(p, "waiting");
  }, view({ phase: "morning", rising: true, condition: "sunny" }));
  h.test("dusk: three grandmothers at the entrance, small flames far down the road", async (p) => {
    const s = await wait(p, (s) => s.scene === "grandmothers" && count(s, "gran") === 3 && s.names.filter((n) => n === "far").length === 3);
    assert.equal(s.stand.lit, "0");
    assert.ok(s.names.includes("basket"));
    await next(p, "grandmothers");
  }, view({ phase: "dusk", condition: "partlycloudy" }));
  h.test("rain: the walk arrives with the large torch alone, and the others' sticks are lit from it", async (p) => {
    const s = await wait(p, (s) => s.scene === "arrival" && count(s, "carrier") === 1 && count(s, "woman") === 1);
    assert.equal(who(s, "carrier")[0].lit, "1");
    assert.equal(who(s, "woman")[0].lit, "0");
    await wait(p, (s) => ["woman", "girl", "father"].every((k) => who(s, k).some((a) => a.lit === "1")));
    await wait(p, (s) => s.scene === "new-fire");
  }, view({ condition: "rainy" }));
  h.test("rain: the palm roof over the fire, nobody with an umbrella", async (p) => {
    const s = await wait(p, (s) => s.scene === "new-fire" && s.stand && count(s, "gran") === 3);
    assert.equal(s.palmroof, 1);
    assert.ok(s.posts > 2 && !s.umbrella);
    clear(s);
  }, view({ condition: "rainy" }));
  h.test("no wide card: a file along the bottom, three grandmothers at its end, no fire; then a glow from beyond", async (p) => {
    const s = await wait(p, (s) => s.scene === "arrival" && count(s, "gran") === 3 && who(s, "cop").some((a) => a.pose === "bow"));
    assert.equal(s.layout, "edge");
    assert.ok(!s.stand);
    assert.ok(s.people.length >= 8);
    const n = await wait(p, (s) => s.scene === "new-fire" && s.glow === 1);
    assert.ok(!n.stand);
    await next(p, "song");
  }, view({}, { query: { cols: 4, stack: "0" } }));
});
