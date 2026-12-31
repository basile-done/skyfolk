// Surströmmingspremiär on the mock dashboard: each review line that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "surstromming-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-08-19", temperature: 17, condition: "partlycloudy", phase: "dusk", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 200000 };
// What is on screen, sampled every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const one = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].find((a) => +getComputedStyle(a).opacity > 0.5);
    const names = ["host", "old", "child", "guest", "cat", "canopy", "tin", "cloud", "stack", "flowers", "table", "bag", "wisp"].filter((n) => one(n));
    const d = (n, k) => (one(n) ? one(n).dataset[k] : null);
    const x = (n) => (one(n) ? one(n).getBoundingClientRect().left : null);
    __rec.push({
      names, pose: Object.fromEntries(["host", "old", "child", "guest", "cat"].map((n) => [n, d(n, "pose")])),
      x: Object.fromEntries(names.map((n) => [n, x(n)])), tin: d("tin", "f"), size: d("cloud", "size"), umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const seen = async (p, ok, ms = 90000) => { await until(p, `__rec.some(${ok})`, null, ms); };
const rec = (p) => p.evaluate(() => __rec);

describe("Surströmmingspremiär", () => {
  h.test("dusk: the tin is opened, then the guest is handed one (lines 1 to 4, 16)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.host === 'lifted' && s.cloud !== null && s.names.includes('cloud') && s.pose.old === 'breathe' && s.pose.guest === 'lean'");
    await seen(p, "(s) => s.names.includes('cloud') && s.pose.guest === 'shieldD'");
    await seen(p, "(s) => s.pose.old === 'give' && ['reachFor', 'take'].includes(s.pose.guest)");
    await seen(p, "(s) => s.pose.guest === 'brow1'", 90000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella && s.names.every((n) => !/fly/.test(n))), "no umbrella, no fly");
  }, { ...view, cfg: cfg() });
  h.test("night: the guest folds his own, then the last one (lines 5, 6)", async (p) => {
    await install(p);
    await p.evaluate(() => { (async () => { for (let i = 0; i < 9 && !__rec.some((s) => s.pose.guest === "seen"); i++) { await wb.playSeasonal("surstromming-se:day"); await new Promise((r) => setTimeout(r, 800)); } })(); });
    await seen(p, "(s) => s.pose.guest === 'ownOnion'", 200000);
    await seen(p, "(s) => s.pose.guest === 'seen' && s.tin === '2' && s.names.includes('cat')", 200000);
  }, { ...view, timeout: 380000, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("afternoon: the bread higher than the old woman, a man with flowers (line 7)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.old && s.pose.old.startsWith('stack')");
    await seen(p, "(s) => s.pose.guest === 'smellD' || s.pose.guest === 'smell'");
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false, condition: "sunny" }) });
  h.test("morning: the host takes out the tin, the cat behind her (line 8)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.host && s.pose.host.startsWith('bag') && s.names.includes('cat') && s.x.cat < s.x.host");
    await seen(p, "(s) => s.pose.host === 'gazeF' && s.names.includes('bag')");
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "sunny" }) });
  h.test("the last light in the afternoon: lay, then open (line 9)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.host === 'spread'");
    await seen(p, "(s) => s.pose.host === 'lifted'");
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false, last_phase: "afternoon" }) });
  h.test("rain: a canopy and the cloud under it, no umbrella (line 10)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.names.includes('canopy') && s.names.includes('cloud')");
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("storm: elbows on the cloth, then no cloud (line 11)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.old === 'elbows'");
    await seen(p, "(s) => s.pose.old === 'after' && !s.names.includes('cloud')");
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("wind: the cloud ends before the guest (line 12)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.names.includes('cloud') && s.pose.guest === 'shieldD' && s.x.cloud < s.x.guest");
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("28 degrees: a larger cloud (line 13)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.size === 'cloudBig'");
  }, { ...view, cfg: cfg({ temperature: 28 }) });
  h.test("a 230 px card: three people (line 14)", async (p) => {
    await install(p);
    await seen(p, "(s) => ['host', 'old', 'guest'].every((n) => s.names.includes(n))");
    assert.ok((await rec(p)).every((s) => !s.names.includes("child")));
  }, { ...view, viewport: { width: 500, height: 844 }, query: { cols: "2", stack: "0" }, cfg: cfg() });
  h.test("no wide card: the shut tin carried along the bottom, the guest far behind (line 15)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.host === 'liftHigh' && s.pose.guest === 'back' && s.x.guest - s.x.host > 80 && !s.names.includes('table')");
  }, { ...view, query: { cols: "4", stack: "0" }, cfg: cfg() });
});
