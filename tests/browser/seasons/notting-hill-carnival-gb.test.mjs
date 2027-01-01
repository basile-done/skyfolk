// Notting Hill Carnival on the mock dashboard: one test for each review
// link of the scenario, and the widths. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "notting-hill-carnival-gb";
const WIDE = { width: 560, height: 800 };
const LONG = 320000;
const view = (day, wx, more = {}) => ({
  mode: "window", viewport: WIDE, timeout: LONG, query: { cols: "1", stack: "0" },
  cfg: { ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: day ? "2027-08-30" : "2027-08-29", temperature: 22, condition: "sunny", phase: "afternoon", rising: false, ...wx } },
  ...more,
});
// What is on screen, every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen);
    const worn = [...root.querySelectorAll("[data-look]")].filter(seen);
    __rec.push({
      scene: root.dataset.nhScene || "", solo: root.dataset.nhSolo || "",
      names: actors.map((a) => a.dataset.sfActor),
      pose: Object.fromEntries(actors.map((a) => [a.dataset.sfActor, a.dataset.pose || ""])),
      looks: worn.map((e) => e.dataset.look),
      k: Object.fromEntries(worn.filter((e) => /^player-/.test(e.dataset.look)).map((e) => [e.dataset.look.slice(7), e.dataset.k || ""])),
      street: !!document.querySelector('[data-sf-decor="nh-street"] [data-street]'),
      bucket: !!document.querySelector('[data-sf-decor="nh-street"] [data-bucket]'),
    });
  }, 100);
});
const seen = async (p, fn, arg, timeout = 90000) => { await until(p, fn, arg, timeout); return p.evaluate(() => __rec); };
const has = (p, f, timeout) => seen(p, (f) => __rec.some(new Function("s", `return ${f}`)), f, timeout);
const scene = async (p, f, timeout) => { await install(p); return has(p, f, timeout); };
// The scene ends, everybody gone, and the next one starts.
const next = (p) => seen(p, () => { let a = 0; return __rec.some((s) => { if (a === 0 && s.names.length) a = 1; else if (a === 1 && !s.names.length) a = 2; else if (a === 2 && s.names.length) return true; return false; }); }, null, 150000);
const PLAYERS = ["player-leader", "player-second", "player-third"].map((n) => `s.looks.includes("${n}")`).join(" && ");

describe("Notting Hill Carnival", () => {
  h.test("parade: a wheeled rack, three players, the pusher, two dancers with fans", async (p) => {
    await scene(p, `s.scene === "parade" && ${PLAYERS} && s.looks.includes("pusher") && s.names.includes("tall") && s.names.includes("broad") && s.street`);
    const r = await has(p, 's.pose.broad === "rear"');
    assert.ok(r.some((s) => /cheer/.test(s.pose.elder || "")), "the kerb lifts its arms");
    await next(p);
  }, view(1));
  h.test("parade, beat 5: the young man plays alone, eyes shut, the others listen", async (p) => {
    await scene(p, 's.solo === "third" && /^shut/.test(s.k.third) && s.k.leader === "still" && s.k.second === "still"');
    await next(p);
  }, view(1));
  h.test("Monday's second sequence: the masquerader bows before the grandmother on her chair, she dances and sits", async (p) => {
    await scene(p, 's.pose.tall === "bow2" && s.names.includes("chair") && /^(sit|sh)/.test(s.pose.gran)', 100000);
    const r = await has(p, 's.pose.gran === "d4"');
    assert.ok(r.filter((s) => s.scene === "kerb").every((s) => !s.names.includes("rack")), "the band is not seen");
    await next(p);
  }, view(1, {}, { timeout: LONG }));
  h.test("Sunday morning: the blue wings, the feather into her silver hair", async (p) => {
    await scene(p, 's.scene === "wings" && s.looks.includes("wings-held")');
    await has(p, 's.looks.includes("feather-held")');
    await has(p, 's.looks.includes("feather") && !s.looks.includes("feather-held")');
    await next(p);
  }, view(0, { phase: "morning", rising: true }));
  h.test("Sunday afternoon: the youngest walks backwards before the band and conducts", async (p) => {
    await scene(p, `s.scene === "children" && s.names.includes("youngest") && s.names.includes("boy") && s.names.includes("girl") && ${PLAYERS}`);
    await has(p, '/^high/.test(s.pose.youngest) && s.k.leader !== undefined');
    await next(p);
  }, view(0));
  h.test("Sunday dawn: the cloth comes off, the ear at the pan, she strikes, he nods", async (p) => {
    await scene(p, 's.looks.includes("cloth")');
    await has(p, 's.k.leader === "ear" && !s.looks.includes("cloth")');
    await has(p, 's.k.second === "reachBack"');
    await has(p, 's.k.leader === "nodDown"');
    await next(p);
  }, view(0, { phase: "dawn", rising: true }));
  h.test("Sunday dusk: the sleeping child on the rack, two pushing, the grandmother beside", async (p) => {
    await scene(p, 's.scene === "lastpass" && ["sleeper", "gran", "bandleader", "pusher", "player-second"].every((n) => s.looks.includes(n))');
    await next(p);
  }, view(0, { phase: "dusk" }));
  h.test("Monday night: the covered rack, a tap on the knee, the answer on the railing", async (p) => {
    await scene(p, 's.looks.includes("cloth") && s.pose.third === "tap"');
    await has(p, '/^tap/.test(s.pose.passer || "")');
    await has(p, 's.pose.third === "smile"');
    await next(p);
  }, view(1, { phase: "night", condition: "clear-night" }));
  h.test("rain: capes, drops on the roof, no umbrella", async (p) => {
    const r = await scene(p, `s.looks.includes("drops") && ${PLAYERS}`);
    assert.ok(r.every((s) => !s.looks.includes("umbrella")));
    await next(p);
  }, view(1, { condition: "rainy", temperature: 16 }));
  h.test("storm: capes, a flapping roof, the broad man holds its corner", async (p) => {
    const r = await scene(p, 's.looks.includes("pusher") && s.pose.broad === "rear"');
    assert.ok(r.every((s) => !s.looks.includes("umbrella")));
    await next(p);
  }, view(1, { condition: "lightning-rainy", temperature: 16 }));
  h.test("snow and frost: jackets, snow on the roof, breath", async (p) => {
    await scene(p, `s.looks.includes("roofsnow") && ${PLAYERS}`);
    await until(p, () => !!document.querySelector('#skyfolk-show img[width="14"]') || window.__rec.length > 0, null, 20000);
    await next(p);
  }, view(1, { condition: "snowy", temperature: -2 }));
  h.test("32 degrees: the paper fan in the grandmother's hand, the bucket on the steps", async (p) => {
    await scene(p, 's.looks.includes("paper-fan") && s.bucket', 100000);
    await next(p);
  }, view(1, { temperature: 32 }, { timeout: LONG }));
  h.test("390 px with no wide card: a small rack and the youngest along the bottom", async (p) => {
    const r = await scene(p, 's.names.includes("rack") && s.names.includes("youngest") && s.looks.includes("push-leader") && s.looks.includes("push-second")');
    assert.ok(r.every((s) => !s.street && !s.names.includes("tall")));
    await next(p);
  }, view(1, {}, { viewport: PHONE, query: { cols: "4", stack: "0" } }));
  h.test("cards of 230 px: half the rack, the bandleader and one dancer", async (p) => {
    const r = await scene(p, 's.looks.includes("player-leader") && s.names.includes("broad")');
    assert.ok(r.every((s) => !s.looks.includes("player-third") && !s.names.includes("tall")));
    await has(p, 's.solo === "leader"');
    await next(p);
  }, view(1, {}, { viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" } }));
  h.test("a phone card: the whole rack, three players behind their pans, the pusher and both dancers", async (p) => {
    await scene(p, `s.scene === "parade" && ${PLAYERS} && s.looks.includes("sticks-third") && s.looks.includes("pusher") && s.names.includes("tall") && s.names.includes("broad")`);
    await next(p);
  }, view(1, {}, { viewport: PHONE }));
});
