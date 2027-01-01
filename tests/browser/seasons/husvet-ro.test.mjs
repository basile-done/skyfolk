// Húsvét on the mock dashboard: Sunday's scenes, Monday's sprinkling with the
// bucket set down and never lifted at anyone, the count, the scent at night,
// the weather's changes and the walk along the bottom of a narrow screen.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { only, until } from "../lib/helpers.mjs";

const h = harness();
const ID = "husvet-ro";
const cfg = (dayIndex, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day:${dayIndex}`, preview: { date: dayIndex ? "2027-03-29" : "2027-03-28", temperature: 11, condition: "sunny", phase: "morning", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 60 ms: the actors seen, their poses, and what is drawn.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    __rec.push({
      names: seen.map((a) => a.dataset.sfActor), poses: seen.map((a) => `${a.dataset.sfActor}:${a.dataset.pose || frame(a)}`),
      frames: seen.map((a) => `${a.dataset.sfActor}=${frame(a)}`), breath: !!root.querySelector('[data-hv="breath"]'),
      turned: seen.filter((a) => a.dataset.sfActor === "bucket").some((a) => a.querySelector(".sq") && /rotate/.test(a.querySelector(".sq").style.transform)),
      umbrella: !!root.querySelector('[data-look="umbrella"]'), home: !!document.querySelector('[data-sf-decor="hv-home"]'),
    });
  }, 60);
});
const rec = (p) => p.evaluate(() => __rec);
const has = (r, s) => r.some((x) => x.poses.includes(s));
const wait = (p, s, ms = 60000) => until(p, (s) => __rec.some((x) => x.poses.includes(s)), s, ms);

describe("Húsvét", () => {
  h.test("Sunday morning: the dyeing ends with eight eggs", async (p) => {
    await install(p);
    await until(p, () => __rec.some((x) => x.frames.includes("plate=8")), null, 60000);
    const r = await rec(p);
    assert.ok(r.some((x) => x.frames.includes("plate=0")) && has(r, "mother:spoonUp") && has(r, "girl:dryA"));
  }, { ...view, cfg: cfg(0) });
  h.test("Sunday afternoon: the plate to the table, counted, one moved to the front", async (p) => {
    await install(p);
    await until(p, () => __rec.some((x) => x.frames.includes("plate=9")), null, 60000);
    const r = await rec(p);
    assert.ok(has(r, "girl:countA") && r.some((x) => x.names.includes("table")));
  }, { ...view, cfg: cfg(0, { phase: "afternoon" }) });
  h.test("Sunday night: the gate and the sparrow", async (p) => {
    await install(p);
    await until(p, () => __rec.some((x) => x.names.includes("sparrow") && x.home), null, 60000);
  }, { ...view, cfg: cfg(0, { condition: "clear-night", phase: "night" }) });
  h.test("Monday morning: the sprinkling from the gate to the parting", async (p) => {
    await install(p);
    await wait(p, "boy-tall:tip");
    await wait(p, "boy-small:recvBread");
    await until(p, () => __rec.some((x) => x.poses.includes("girl:wave")) && !__rec.at(-1).names.includes("boy-tall"), null, 60000);
    const r = await rec(p);
    const i = (s) => r.findIndex((x) => x.poses.includes(s));
    assert.ok(i("girl:wagA") < i("boy-tall:bend") && i("boy-tall:bend") < i("boy-tall:rhyme") && i("boy-tall:rhyme") < i("boy-tall:tip"));
    assert.ok(r.slice(i("boy-tall:tip")).some((x) => x.names.filter((n) => n === "drop").length >= 1));
    for (const k of ["tall", "mid", "small"]) assert.ok(has(r, `boy-${k}:recvEgg`), k);
    assert.ok(r[i("boy-tall:tip")].names.includes("bucket"), "the bucket stands while the drops fall");
    assert.ok(r.every((x) => !x.turned && !x.umbrella));
  }, { ...view, cfg: cfg(1) });
  h.test("Monday afternoon: the second sequence is the count on the wall", async (p) => {
    await install(p);
    await until(p, () => __rec.some((x) => x.names.filter((n) => n === "egg").length === 6 && x.names.includes("sparrow") && x.names.includes("bucket")), null, 140000);
  }, { ...view, cfg: cfg(1, { phase: "afternoon" }) });
  h.test("Monday night: the end of the plait", async (p) => {
    await install(p);
    await wait(p, "girl:plaitTake");
    await wait(p, "girl:wrinkle");
  }, { ...view, cfg: cfg(1, { condition: "clear-night", phase: "night" }) });
  h.test("Monday dawn: the pump and the bottle", async (p) => {
    await install(p);
    await wait(p, "boy-tall:showOn");
    const r = await rec(p);
    assert.ok(r.some((x) => x.names.includes("pump") && x.names.includes("bucket")));
  }, { ...view, cfg: cfg(1, { phase: "dawn" }) });
  h.test("rain: the hand held out, no umbrella", async (p) => {
    await install(p);
    await wait(p, "girl:rain");
    assert.ok((await rec(p)).every((x) => !x.umbrella));
  }, { ...view, cfg: cfg(1, { condition: "rainy" }) });
  h.test("frost: a knuckle on the ice, breath at the mouths", async (p) => {
    await install(p);
    await wait(p, "boy-tall:knock");
    assert.ok((await rec(p)).some((x) => x.breath));
  }, { ...view, cfg: cfg(1, { temperature: -3 }) });
  h.test("no wide card: three boys and a girl along the bottom edge", async (p) => {
    await install(p);
    await wait(p, "boy-tall:recvEgg");
    const r = await rec(p);
    assert.ok(r.some((x) => ["boy-tall", "boy-mid", "boy-small", "girl"].every((n) => x.names.includes(n))));
  }, { ...view, viewport: { width: 160, height: 800 }, cfg: cfg(1) });
});
