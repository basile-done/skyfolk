// Ouwe Sunderklaas on the mock dashboard: each review link's picture, as far
// as a program can see it (who is on the street, in which pose, what stands).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ouwe-sunderklaas-nl";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: part === "after" ? "2027-12-13" : "2027-12-12", temperature: 3, condition: "clear-night", phase: "night", rising: false, ...wx } });
// a recorder: every pose each figure has taken, what stood, what was worn
const install = (p) => p.evaluate(() => {
  const R = (window.__r = { seen: {}, names: {}, sheets: {}, looks: {}, cloth: 0, awning: 0, emptybox: 0, street: 0, room: 0, win: {}, umbrella: 0, halo: 0, mist: 0, bottom: 0, apart: {} });
  setInterval(() => {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const n = a.dataset.sfActor;
      R.names[n] = true;
      if (a.dataset.pose) R.seen[`${n}:${a.dataset.pose}`] = true;
      if (a.dataset.sfSheet) R.sheets[a.dataset.sfSheet] = true;
      for (const w of a.querySelectorAll("[data-look]")) R.looks[`${n}:${w.dataset.look}`] = true;
      if (a.dataset.sfTied === undefined && a.getBoundingClientRect().bottom > innerHeight - 8) R.bottom++;
    }
    for (const k of ["cloth", "awning", "emptybox"]) if (document.querySelector(`[data-sf-decor="os-street"] [data-${k}]`)) R[k]++;
    if (document.querySelector('[data-sf-decor="os-street"]')) R.street++;
    if (document.querySelector('[data-sf-decor="os-room"]')) R.room++;
    const win = document.querySelector('[data-sf-decor="os-street"] [data-win] img');
    if (win) R.win[Math.round(-new DOMMatrixReadOnly(getComputedStyle(win).transform).m41 / win.parentElement.offsetWidth) || 0] = true;
    const halo = document.querySelector('[data-sf-decor="os-street"] [data-halo]');
    if (halo) R.halo = Math.max(R.halo, parseFloat(halo.style.width));
    R.mist += document.querySelectorAll(".os-mist").length;
    R.umbrella += document.querySelectorAll('[data-look="umbrella"]').length;
  }, 80);
});
const scene = (name, part, wx, done, check, o = {}) => h.test(name, async (p) => {
  await install(p);
  await until(p, done, null, o.ms || 45000);
  const r = await p.evaluate(() => window.__r);
  assert.equal(r.umbrella, 0, "no umbrella");
  await check(r, p);
  // the scene plays to its end and the next one starts
  if (Object.keys(r.names).length) {
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
    await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
  } else {
    await until(p, () => !__r.win[5] || (__r.win = {}, true), null, 5000);
    await until(p, () => __r.win[5], null, 60000);
  }
}, { mode: "window", cfg: cfg(part, wx), timeout: 180000, ...o });
const has = (r, ...keys) => { for (const k of keys) assert.ok(r.seen[k], `${k}: ${Object.keys(r.seen).join(" ")}`); };

describe("Ouwe Sunderklaas", () => {
  scene("night: the play, from the cloth to the handshake", "day", {}, () => __r.seen["box:shake0"] || __r.seen["box:shake1"], (r) => {
    assert.ok(r.cloth && r.names.fish && r.names.woman && r.names.man);
    has(r, "striped:lift", "box:pull", "old:pullL", "striped:sitHold", "box:sitL", "old:sitL", "woman:point", "man:shrug", "box:hide0", "box:hide1", "old:off", "striped:offUp", "box:off", "woman:up", "man:up");
  });
  scene("dusk: three children, the fall, the bow", "day", { phase: "dusk" }, () => __r.seen["kid-pillow:bow"] && __r.seen["man:laugh"], (r) => {
    assert.ok(r.sheets.kid_pillow && r.sheets.kid_pan && r.sheets.kid_beak);
    has(r, "kid-beak:flap0", "kid-pan:sit", "man:clap0", "woman:clap0");
  });
  scene("afternoon: the roll turned away", "day", { phase: "afternoon", condition: "cloudy" }, () => __r.seen["carrier:rollAway"] && __r.seen["woman:laugh"], (r) => {
    has(r, "woman:neck", "carrier:rollNo");
    assert.ok(!r.cloth);
  });
  scene("small hours: the sewing shadow", "day", { rising: true }, () => __r.win[5] && __r.win[4], (r) => {
    assert.ok(r.win[2] && r.win[3]);
    assert.deepEqual(Object.keys(r.names), []);
  });
  scene("13th, small hours: home with the masks", "after", { rising: true }, () => __r.seen["old:hail"], (r) => has(r, "striped:hail", "old:home0"));
  scene("13th, dawn: the cloth folded, the empty box", "after", { phase: "dawn", rising: true, condition: "cloudy" }, () => __r.seen["box-player:laugh"], (r) => {
    assert.ok(r.emptybox && r.names["cloth-held"]);
    has(r, "man:fold0");
  });
  scene("13th, morning: the table, the dish, the paper cap", "after", { phase: "morning", rising: true, condition: "sunny" }, () => __r.seen["old-player:giveUp"] && __r.seen["woman:chairGlad"], (r) => {
    assert.ok(r.room && r.names.dish && r.names.cap);
    has(r, "box-player:eat", "old-player:wave0", "woman:chair");
    assert.ok(!Object.keys(r.names).some((n) => /bottle|glass/.test(n)));
  });
  scene("13th, night: the table again", "after", {}, () => __r.seen["box-player:table"], (r) => assert.ok(r.room));
  scene("rain: hoods, wet box and rags", "day", { condition: "rainy" }, () => __r.seen["box:pull"], (r) => {
    for (const s of ["woman_rain", "man_rain", "box_wet", "old_wet"]) assert.ok(r.sheets[s], s);
    assert.ok(r.cloth);
  });
  scene("rain at dusk: the children under an awning", "day", { condition: "rainy", phase: "dusk" }, () => __r.seen["kid-beak:flap0"], (r) => assert.ok(r.awning));
  scene("storm: no cloth", "day", { condition: "lightning-rainy" }, () => __r.seen["box:pull"], (r) => assert.equal(r.cloth, 0));
  scene("wind: the old one's sheet", "day", { condition: "windy" }, () => __r.seen["box:pull"], (r) => assert.ok(r.sheets.old_wind && r.sheets.striped_wind));
  scene("snow, -3: snow worn, breath", "day", { condition: "snowy", temperature: -3 }, () => __r.seen["box:pull"], (r) => {
    assert.ok(r.looks["box:snow"] && r.looks["old:snow"]);
    assert.ok(r.mist > 0);
  });
  scene("fog at dusk: the wide halo", "day", { condition: "fog", phase: "dusk" }, () => __r.seen["kid-beak:flap0"], (r) => assert.ok(r.halo >= 100, `${r.halo}`));
  scene("30 degrees: the masks as fans", "day", { temperature: 30 }, () => __r.seen["box:fan1"] && __r.seen["box:fan5"], (r) => { assert.ok(r.sheets.woman_hot); has(r, "old:fan3", "striped:fan0"); });
  scene("no wide card: the three with the fish at the bottom", "day", {}, () => __r.seen["striped:sitHold"], (r) => {
    assert.ok(r.bottom > 0 && r.names.fish && !r.street);
    has(r, "striped:lift", "box:sitL", "old:sitL");
  }, { viewport: PHONE, query: { cols: "4", stack: "0" } });
  // stopped halfway: no error on the page (the harness fails on one), nothing left behind
  for (const [how, stop] of [
    ["a scroll", (p) => p.evaluate(() => window.dispatchEvent(new Event("scroll")))],
    ["a hidden tab", (p) => p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); })],
    ["reduced motion", (p) => p.emulateMedia({ reducedMotion: "reduce" })],
  ]) for (const [part, wx, key] of [["day", {}, "box:pull"], ["day", { phase: "dusk" }, "kid-beak:flap0"], ["after", { phase: "morning", rising: true }, "woman:dishStand"]]) {
    h.test(`stopped by ${how} in the middle (${key})`, async (p) => {
      await install(p);
      await until(p, (k) => __r.seen[k], key, 45000);
      await stop(p);
      await p.waitForTimeout(2500);
    }, { mode: "window", cfg: cfg(part, wx), timeout: 90000 });
  }
  // no card: the walk along the bottom of a wide screen takes well under a minute
  scene("a wide screen with no wide card: across in under half a minute", "after", {}, () => __r.names.man && !document.querySelector("#skyfolk-show [data-sf-actor]"), (r) => assert.ok(r.names.dish), { viewport: { width: 1600, height: 800 }, query: { cols: "16", stack: "0" }, ms: 30000 });
});
