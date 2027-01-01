// Samernas nationaldag on the mock dashboard: the flag raised, sung to, seen
// over coffee, lowered and caught; the window at night and at dawn; the
// weather's choices; the narrow card and the bottom of the screen. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "samernas-nationaldag-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-02-06", temperature: -8, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, extra = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...extra });
// what is on screen now
const seen = (p) => p.evaluate(() => {
  const root = document.querySelector("#skyfolk-show"), yard = document.querySelector('[data-sf-decor="sn-yard"]'), room = document.querySelector('[data-sf-decor="sn-room"]');
  const q = (s, r = document) => (r ? r.querySelector(s) : null);
  const frame = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / a.offsetWidth); };
  const actors = root ? [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5) : [];
  const flag = q('[data-k="flag"]', yard), pole = q('[data-k="pole"]', yard), bundle = q('[data-k="bundle"]', yard);
  const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const win = flag && flag.querySelector("img");
  return {
    who: actors.map((a) => a.dataset.sfActor).sort(), pose: Object.fromEntries(actors.map((a) => [a.dataset.sfActor, frame(a)])),
    facing: Object.fromEntries(actors.map((a) => [a.dataset.sfActor, a.querySelector(".fl").style.transform ? -1 : 1])),
    feet: Object.fromEntries(actors.map((a) => [a.dataset.sfActor, box(a).b])),
    flag: box(flag), cloth: flag ? +flag.dataset.h : 0, pole: box(pole), bundle: box(bundle), filter: win ? getComputedStyle(win).filter + getComputedStyle(flag).filter : "none",
    worn: root ? [...root.querySelectorAll('[data-look]')].map((e) => e.dataset.look) : [],
    notes: root ? [...root.querySelectorAll("img")].filter((i) => i.closest("[data-sf-actor]") == null).length : 0,
    room: !!room, winflag: !!q('[data-k="winflag"]', room), slab: !!root && !!root.querySelector('[data-look="slab"]'),
    busts: yard ? yard.querySelectorAll("[data-bust]").length : 0, sill: !!q('[data-k="sill"]', yard), face: !!q('[data-k="face"]', yard),
    house: !!q('[data-k="house"]', yard), trodden: !!q('[data-k="trodden"]', yard),
    umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'),
    srcs: actors.map((a) => a.querySelector("img.st").src),
    scene: root ? root.dataset.scene : null,
  };
});
const wait = async (p, ok, timeout = 60000) => {
  const end = Date.now() + timeout;
  for (;;) {
    const s = await seen(p);
    if (ok(s)) return s;
    assert.ok(Date.now() < end, `${ok}\n${JSON.stringify({ ...s, srcs: undefined })}`);
    await p.waitForTimeout(100);
  }
};
const four = ["fair", "girl", "grey", "man"];
const atTop = (s) => s.flag && s.pole && Math.abs(s.flag.t - s.pole.t) < 8;

describe("Samernas nationaldag", () => {
  h.test("raise: the folded flag on his arms with her hand under it, then at the top with every head up", async (p) => {
    const a = await wait(p, (s) => s.worn.includes("flag") && s.pose.girl != null);
    assert.ok([20, 21, 27].includes(a.pose.girl), `${a.pose.girl}`);
    const two = await wait(p, (s) => s.bundle && s.pose.man === 6);
    assert.ok(two.bundle.b < two.feet.man - 10, "the flag does not touch the ground");
    const s = await wait(p, (s) => atTop(s) && s.pose.man === 9);
    assert.deepEqual(s.who, four);
    assert.ok([s.pose.girl, s.pose.fair, s.pose.grey].every((f) => f === 9), "lifted heads");
    assert.equal(s.filter, "nonenone");
    assert.ok(s.flag.t > 0 && s.house && s.trodden);
    // the second sequence: song, mouths and notes, the girl's hand held
    const song = await wait(p, (s) => s.scene === "song" && s.pose.man === 10 && s.pose.girl === 14);
    assert.deepEqual(song.who, four);
    await wait(p, (s) => s.notes > 0);
  }, view());
  h.test("coffee: the girl turns her chair and eats facing the flag in the window", async (p) => {
    const s = await wait(p, (s) => s.room && s.slab && s.facing.girl === -1 && s.pose.girl === 25, 100000);
    assert.ok(s.winflag && !s.pole, "no pole beside the flag in the window");
    assert.ok(!s.worn.includes("snow"));
  }, view({ phase: "afternoon", rising: false }));
  h.test("dusk: she stands with both arms out under the flag, the ground clear; carried in; then the window", async (p) => {
    const s = await wait(p, (s) => s.pose.girl === 16 && s.flag && s.flag.t > s.pole.t + 60);
    // the box keeps empty rows under the cloth for its hanging frames
    assert.ok(s.flag.t + s.cloth + 2 < s.feet.girl - 4, "clear of the ground");
    await wait(p, (s) => s.pose.girl === 5 && s.worn.includes("flag") && !s.flag);
    const w = await wait(p, (s) => s.scene === "window" && s.busts === 4, 90000);
    assert.ok(w.sill && !w.flag && !w.bundle && !w.who.length);
  }, view({ phase: "dusk", rising: false }));
  h.test("dawn: a face in the lit window, the bare pole", async (p) => {
    const s = await wait(p, (s) => s.face);
    assert.ok(s.pole && !s.flag && !s.bundle);
  }, view({ phase: "dawn" }));
  h.test("storm: two at the line, the flag stiff", async (p) => {
    const s = await wait(p, (s) => s.bundle && [7, 8].includes(s.pose.man) && [7, 8].includes(s.pose.girl));
    assert.ok(!s.umbrella);
  }, view({ condition: "lightning-rainy", temperature: 1 }));
  h.test("rain: rain coats, no umbrella", async (p) => {
    const s = await wait(p, (s) => s.who.length === 4);
    assert.ok(!s.umbrella);
  }, view({ condition: "rainy", temperature: 3 }));
  h.test("snow and hard frost: snow on the hats, the roof; no umbrella", async (p) => {
    const s = await wait(p, (s) => s.who.length === 4);
    assert.ok(s.worn.filter((w) => w === "snow").length >= 4 && !s.umbrella && s.trodden);
  }, view({ condition: "snowy", temperature: -22 }));
  h.test("27 degrees: no snow, no trodden snow; fog: the flag without a filter", async (p) => {
    const s = await wait(p, (s) => atTop(s));
    assert.ok(!s.worn.includes("snow") && !s.trodden && s.filter === "nonenone");
  }, view({ temperature: 27 }));
  h.test("fog: the flag as ever", async (p) => {
    const s = await wait(p, (s) => atTop(s));
    assert.equal(s.filter, "nonenone");
  }, view({ condition: "fog", temperature: -3 }));
  h.test("cards of 210 px: the old man and the girl", async (p) => {
    const s = await wait(p, (s) => s.bundle);
    assert.deepEqual(s.who, ["girl", "man"]);
  }, view({}, { viewport: { width: 460, height: 844 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: the folded flag along the bottom", async (p) => {
    const s = await wait(p, (s) => s.worn.includes("flag") && s.who.length === 2);
    assert.ok(!s.pole && !s.flag && s.feet.man > 800);
  }, view({}, { query: { cols: "4", stack: "0" } }));
});
