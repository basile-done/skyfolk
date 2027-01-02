// Día de las Madres on the mock dashboard: each review link's line, one
// assertion each. Scrolling, dialogs and teardown: the conformance suites too.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-de-las-madres-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-10", temperature: 20, condition: "sunny", phase: "dawn", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 180000, cfg: cfg(wx), ...o });
const MORNING = { phase: "morning" }, NOON = { phase: "afternoon", rising: false };
const BAND = ["guitar1", "guitar2", "trumpet", "violin"];
// A recorder, every 60 ms: who is on screen, in which pose, and what the scenery shows.
const install = (p) => p.evaluate((ID) => {
  const I = window.sfTest.season(ID).internals;
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.4).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      const f = img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0;
      const who = a.dataset.who, set = who && I.PEOPLE[who] && I.PEOPLE[who].set;
      return { n: a.dataset.sfActor, who, sheet: a.dataset.sheet, f, pose: set ? (I.POSES[set][f] || [""])[0] : "", x: r.left + r.width / 2, bottom: r.bottom, fixed: "sfFixed" in a.dataset,
        has: [...a.querySelectorAll("[data-look]:not([data-sf-leaving])")].map((e) => e.dataset.look) };
    });
    const md = {};
    for (const e of document.querySelectorAll("#skyfolk-decor [data-md]")) md[e.dataset.md] = { ...e.dataset };
    window.__rec.push({ actors, md, notes: root.querySelectorAll(".md-note").length, glow: !!document.querySelector('#skyfolk-decor [data-sf-decor="md-wall"] .glow'),
      text: [root, ...document.querySelectorAll("#skyfolk-decor [data-sf-decor^='md-']")].map((e) => { const c = e.cloneNode(true); for (const st of c.querySelectorAll("style")) st.remove(); return c.textContent; }).join("").trim(),
      umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 60);
}, ID);
const rec = (p) => p.evaluate(() => window.__rec);
// wait for a sample that passes `ok` (a function's source), and give it back
const seen = async (p, ok, ms = 60000) => {
  await until(p, (src) => window.__rec.some(new Function(`return (${src})`)()), ok.toString(), ms);
  return p.evaluate((src) => window.__rec.find(new Function(`return (${src})`)()), ok.toString());
};
const names = (s) => s.actors.map((a) => a.n).sort();
const one = (s, n) => s.actors.find((a) => a.n === n);
const plain = async (p) => { for (const s of await rec(p)) { assert.equal(s.text, "", "nothing written"); assert.ok(!s.umbrella, "no umbrella"); } };

describe("Día de las Madres", () => {
  h.test("1: dawn: four musicians under the open lit window, notes, her hand on her heart, a child at each side", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.md.mom && s.md.mom.pose === "heart" && s.md.son && s.md.dau && s.notes > 0);
    assert.deepEqual(names(s), [...BAND].sort());
    assert.deepEqual([s.md.window.inside, s.md.window.shut, s.md.mom.sheet], ["lit", "open", "gown"]);
    await plain(p);
  }, view());
  h.test("2: the window dark above the playing musicians, then lit", async (p) => {
    await install(p);
    await seen(p, (s) => s.md.window && s.md.window.inside === "dark" && s.actors.length === 4 && s.actors.every((a) => a.f === 6 || a.f === 7));
    await seen(p, (s) => s.md.window && s.md.window.inside === "lit" && s.md.window.shut === "closed");
    const r = await rec(p), lit = r.findIndex((s) => s.md.window && s.md.window.inside === "lit");
    assert.ok(r.slice(0, lit).some((s) => s.notes > 0));
  }, view());
  h.test("3: the musicians bow for about two seconds; then a kiss blown with one hand", async (p) => {
    await install(p);
    await seen(p, (s) => s.actors.length === 4 && s.actors.every((a) => a.f === 9));
    await seen(p, (s) => s.md.mom && s.md.mom.pose === "kiss");
    await seen(p, (s) => s.md.mom && s.md.mom.pose === "kissout");
    const bowed = (await rec(p)).filter((s) => s.actors.length === 4 && s.actors.every((a) => a.f === 9)).length * 0.06;
    assert.ok(bowed > 0.8 && bowed < 3.5, `${bowed} s`);
  }, view());
  h.test("4: small hours: the son at the door, a finger on his lips, four with cases", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.md.boy && s.md.boy.pose === "lips" && s.actors.filter((a) => a.f === 14).length === 4);
    assert.deepEqual([s.md.door.door, names(s)], ["open", [...BAND].sort()]);
    await plain(p);
  }, view({ phase: "night", condition: "clear-night" }));
  h.test("5 to 8: the morning: the serenade in daylight, the flowers, the dance and the frame", async (p) => {
    await install(p);
    const first = await seen(p, (s) => s.md.mom && s.md.mom.pose === "heart");
    assert.deepEqual([first.md.window.inside, first.glow], ["day", false]);
    await seen(p, (s) => s.actors.some((a) => a.n === "mom" && a.pose === "smell" && a.has.includes("roses")), 90000);
    const gran = await seen(p, (s) => s.actors.some((a) => a.n === "gran" && a.has.includes("posy")), 30000);
    assert.ok(Math.abs(one(gran, "gran").x - one(gran, "son").x) < 45, "the boy beside his grandmother");
    const dance = await seen(p, (s) => s.actors.some((a) => a.n === "son" && a.pose === "wave") && s.actors.filter((a) => a.n === "pupil" && a.pose === "back").length === 3, 90000);
    assert.ok(dance.actors.filter((a) => a.sheet.startsWith("pup") || a.sheet.startsWith("sonD")).length === 4, "four in sashes");
    await seen(p, (s) => s.actors.some((a) => a.n === "mom" && (a.pose === "upA" || a.pose === "upB")), 30000);
    await seen(p, (s) => s.actors.some((a) => a.n === "mom" && a.pose === "holding" && a.has.includes("frame")), 30000);
    await plain(p);
  }, view(MORNING, { timeout: 300000 }));
  h.test("9 and 10: the queue before the awning with roses and badge; one slice cut in five", async (p) => {
    await install(p);
    const q = await seen(p, (s) => s.md.doorway && s.md.awning && s.actors.some((a) => a.n === "dad" && a.pose === "watch"));
    const mom = one(q, "mom");
    assert.ok(["roses", "badge", "frame"].every((x) => mom.has.includes(x)), `${mom.has}`);
    assert.ok(q.actors.filter((a) => a.n === "guest").length >= 1, "another family before them");
    const swing = await seen(p, (s) => s.actors.some((a) => a.n === "son" && a.pose === "swing1") && s.actors.some((a) => a.n === "rope" && a.f > 5));
    assert.ok(one(swing, "son").x > one(swing, "rope").x, "the boy and the rope swing together");
    await seen(p, (s) => s.actors.some((a) => a.n === "cake" && a.f === 0), 60000);
    await seen(p, (s) => s.actors.some((a) => a.n === "cake" && a.f === 4), 30000);
    await seen(p, (s) => s.actors.some((a) => a.n === "mom" && a.pose === "eat") && !s.actors.some((a) => a.n === "fork"), 30000);
    await seen(p, (s) => s.actors.some((a) => a.n === "mom" && a.pose === "chew"), 30000);
    await plain(p);
  }, view(NOON));
  h.test("11: dusk: the boy asleep on a shoulder", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.actors.some((a) => a.n === "carry") && s.actors.some((a) => a.n === "mom" && a.has.includes("roses") && a.has.includes("frame")));
    assert.ok(!one(s, "son"), "he walks nowhere: he is carried");
    await plain(p);
  }, view({ phase: "dusk", rising: false }));
  h.test("12: night: roses and the frame on the dark sill, the cat sits between them", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.md.jar && s.md.sillframe && s.actors.some((a) => a.n === "cat" && a.f === 3));
    assert.equal(s.md.window.inside, "dark");
    await plain(p);
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("13: rain: four raincoats in a row under the eave, no umbrella", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.md.mom && s.md.mom.pose === "heart" && s.actors.length === 4);
    assert.ok(s.actors.every((a) => a.sheet.endsWith("rain")), `${s.actors.map((a) => a.sheet)}`);
    assert.equal(new Set(s.actors.map((a) => Math.round(a.bottom))).size, 1, "in a row");
    assert.ok(s.md.eave);
    await plain(p);
  }, view({ condition: "rainy" }));
  h.test("14: a card of about 200 px: the window, mother and son, a trumpet and a guitar", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.md.mom && s.md.son && s.md.mom.pose === "heart");
    assert.deepEqual([names(s), !!s.md.dau], [["guitar1", "trumpet"], false]);
  }, view({}, { viewport: { width: 440, height: 800 }, query: { cols: 2, stack: "0" } }));
  h.test("15: no wide card: four along the bottom, the mother in her gown with her hand on her heart", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.actors.some((a) => a.n === "mom" && a.pose === "heart"));
    assert.deepEqual(names(s), [...BAND, "dau", "mom", "son"].sort());
    assert.ok(s.actors.every((a) => a.fixed && a.bottom > 780), "on the bottom edge");
    assert.equal(one(s, "mom").sheet, "gown");
  }, view({}, { query: { cols: 4, stack: "0" } }));
  h.test("16: snow and frost: no hat, no writing; snow on the players' shoulders, breath", async (p) => {
    await install(p);
    const s = await seen(p, (s) => s.md.mom && s.md.mom.pose === "heart");
    assert.ok(s.actors.every((a) => a.sheet.endsWith("snow")));
    await plain(p);
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("17: rain: the roses come under the father's coat and go from his hands to hers", async (p) => {
    await install(p);
    await seen(p, (s) => s.actors.some((a) => a.n === "dad" && a.pose.startsWith("tuck") && !a.has.includes("roses")), 90000);
    await seen(p, (s) => s.actors.some((a) => a.n === "dad" && a.pose === "give" && a.has.includes("roses")) && s.actors.some((a) => a.n === "mom" && a.pose === "give"), 30000);
    await seen(p, (s) => s.actors.some((a) => a.n === "mom" && a.pose === "smell" && a.has.includes("roses")), 30000);
    assert.ok((await rec(p)).every((s) => !(one(s, "dau") || { has: [] }).has.includes("roses")), "never in the girl's hands");
  }, view({ ...MORNING, condition: "rainy" }, { timeout: 300000 }));
  h.test("18: wind: her hair streams in the window, and the dancers' sashes fly up over their faces", async (p) => {
    await install(p);
    await seen(p, (s) => s.md.mom && s.md.mom.sheet === "gownW");
    await p.evaluate((ID) => { const I = window.sfTest.season(ID).internals; window.__gust = (a) => a.sheet === `${a.who}W` && a.f === I.frameNo(a.who, "clap") + I.poses(a.who); }, ID);
    await seen(p, (s) => s.actors.filter((a) => (a.n === "pupil" || a.n === "son") && window.__gust(a)).length === 4, 120000);
  }, view({ ...MORNING, condition: "windy" }, { timeout: 300000 }));
  h.test("hidden halfway and scrolled: no error, nothing left behind", async (p) => {
    await install(p);
    await seen(p, (s) => s.actors.length === 4);
    await p.evaluate(() => window.scrollBy(0, 60));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
  }, view());
});
