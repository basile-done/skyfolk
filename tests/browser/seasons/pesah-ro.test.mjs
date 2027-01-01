// Pesah on the mock dashboard: one test per line of the review links. The
// rooms and house fronts are stages: each little picture carries data-k.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pesah-ro";
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// The pictures of a stage shown now: key → frame.
const keys = (p, id) => p.evaluate((id) => {
  const box = T.decor(id)[0], out = {};
  for (const e of box ? box.querySelectorAll("[data-k]") : []) {
    if (getComputedStyle(e).opacity < 0.5) continue;
    const img = e.querySelector("img"), win = img.parentElement, m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "");
    out[e.dataset.k] = m ? Math.round(-m[1] / win.clientWidth) || 0 : 0;
  }
  return out;
}, id);
// waits until the stage shows every key of `want` (and none of `not`)
const shows = (p, id, want, not = [], timeout = 40000) => until(p, ([id, want, not]) => {
  const box = T.decor(id)[0];
  if (!box) return false;
  const on = (k) => [...box.querySelectorAll(`[data-k="${k}"]`)].some((e) => getComputedStyle(e).opacity > 0.5);
  return want.every(on) && not.every((k) => !on(k));
}, [id, want, not], timeout);
// a phone: one card over 300 px, so the whole table
const PHONE = { width: 390, height: 844 };
const PEOPLE = ["friendm", "mother", "boy", "girl", "granny", "father", "friendw", "grandpa"];
const NO_LOAF = async (p, id) => assert.ok(!Object.entries(await keys(p, id)).some(([k, f]) => k === "basket" && f === 0), "no loaf");

describe("pesah-ro", () => {
  h.test("the Seder night: eight at the long table under the lit lamp, the boy asks, a sheet snaps, eggs pass; nothing risen", async (p) => {
    await shows(p, "room", [...PEOPLE, "table", "stack", "plate", "water", "lamp", "window", ...PEOPLE.map((w) => `cup-${w}`)]);
    assert.equal((await keys(p, "room")).lamp, 1, "lit");
    // no card's name or value is under any of the pictures
    assert.deepEqual(await p.evaluate(() => {
      const pics = [...T.decor("room")[0].querySelectorAll("[data-k] img")].map((i) => __rect(i.parentElement));
      const hit = [], walk = (n) => {
        if (n.shadowRoot) walk(n.shadowRoot);
        for (const c of n.childNodes) {
          if (c.nodeType === 1) { if (!/^skyfolk-/.test(c.id) && c.localName !== "style") walk(c); continue; }
          if (c.nodeType !== 3 || !c.textContent.trim()) continue;
          const r = document.createRange(); r.selectNodeContents(c);
          for (const t of r.getClientRects()) if (pics.some((q) => q.left < t.right && q.right > t.left && q.top < t.bottom && q.bottom > t.top)) hit.push(c.textContent.trim());
        }
      };
      walk(document.body);
      return hit;
    }), []);
    await NO_LOAF(p, "room");
    await until(p, () => T.decor("room")[0]?.querySelector('[data-k="talk"]'), null, 20000);
    await shows(p, "room", ["halfL", "halfR"], [], 30000);
    await shows(p, "room", ["bowl", "egg-granny"], [], 30000);
    await NO_LOAF(p, "room");
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead", "clear-night", "night"), timeout: 90000 });

  h.test("rain on the Seder night is on the window", async (p) => {
    await shows(p, "room", ["window", "rain"]);
  }, { mode: "window", cfg: cfg("lead", "rainy", "night"), timeout: 60000 });

  h.test("the Seder morning: a brush in the girl's hand; the loaf leaves in the basket", async (p) => {
    await shows(p, "room", ["brush", "girl", "boy", "mother", "basket"]);
    assert.equal((await keys(p, "room")).basket, 0, "the loaf");
    await shows(p, "room", ["door", "crumbs0"], ["basket", "mother", "crumbs1"], 40000);
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning"), timeout: 70000 });

  h.test("the Seder afternoon: a white cloth, cups set, the stack carried in", async (p) => {
    await shows(p, "room", ["cloth", "granny"]);
    await shows(p, "room", ["cup0", "cup1", "cup2", "girl"], [], 30000);
    await shows(p, "room", ["stack", "father"], [], 40000);
    assert.ok(!("basket" in await keys(p, "room")), "the basket is out of the room");
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 70000 });

  h.test("the Seder dusk: two friends with a covered dish at the door", async (p) => {
    await shows(p, "house", ["friendm", "friendw", "dish", "door"]);
    await shows(p, "house", ["steam", "father"], [], 30000);
    // the dish goes in with her, and the father comes out again for the second guest
    await shows(p, "house", ["friendm", "father"], ["friendw", "dish"], 40000);
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "dusk"), timeout: 60000 });

  h.test("day 1, morning: flat sheets in the basket, one cracks under the knife", async (p) => {
    await shows(p, "room", ["basket", "father"]);
    assert.equal((await keys(p, "room")).basket, 1, "flat sheets");
    await shows(p, "room", ["knife", "sheet"]);
    await shows(p, "room", ["knife", "halfL", "halfR"]);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 60000 });

  h.test("day 1, afternoon: the girl brings the parcel; the grandmother unties it", async (p) => {
    await until(p, (s) => document.querySelector(s + ' img[data-look="parcel"]'), actor("girl"), 40000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="opened"]'), actor("granny"), 40000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 100000 });

  h.test("day 2, afternoon: two children on a bench and two sparrows", async (p) => {
    await shows(p, "bench", ["bench", "girl", "boy"]);
    await shows(p, "bench", ["b1", "b2", "hl", "hr"]);
  }, { mode: "window", cfg: cfg("day:1", "sunny", "afternoon"), timeout: 60000 });

  h.test("day 4, afternoon: the stack on the sill and one sparrow; nobody, no parcel, no bench", async (p) => {
    await shows(p, "house", ["stack", "pane", "bird"]);
    const k = await keys(p, "house");
    assert.equal(k.stack, 6, "six sheets on day 4");
    assert.ok(!PEOPLE.some((w) => w in k));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length + T.decor("bench").length), 0);
  }, { mode: "window", cfg: cfg("day:3", "sunny", "afternoon"), timeout: 60000 });

  h.test("day 2, morning: eight at the table", async (p) => {
    await shows(p, "room", PEOPLE);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day:1", "sunny", "morning"), timeout: 60000 });

  h.test("day 8, dusk: the empty basket set by the door", async (p) => {
    await until(p, () => {
      // the items themselves are points: measure the pictures in them
      const b = T.decor("room")[0], box = (key) => { const i = b?.querySelector(`[data-k="${key}"] img`); return i && __rect(i.parentElement); };
      const k = box("basket"), d = box("door");
      return !!k && !!d && Math.abs(k.bottom - d.bottom) < 10 && Math.abs((k.left + k.right) / 2 - d.left) < 32;
    }, null, 50000);
    assert.equal((await keys(p, "room")).basket, 2, "empty");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day:7", "partlycloudy", "dusk"), timeout: 80000 });

  h.test("any night: the stack on a lit sill and the cat", async (p) => {
    await shows(p, "house", ["pane", "stack", "cat"]);
    assert.equal((await keys(p, "house")).pane, 1, "lit");
  }, { mode: "window", cfg: cfg("day:3", "clear-night", "night"), timeout: 60000 });

  h.test("narrow, the Seder night: the family in file along the bottom, a covered dish, a carried child", async (p) => {
    await until(p, (s) => document.querySelector(s + ' img[data-look="dish"]'), actor("granny"), 30000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="carried"]'), actor("father"), 30000);
    assert.equal(await p.evaluate(() => T.decor("room").length), 0);
  }, { mode: "window", viewport: { width: 390, height: 844 }, query: { cols: 4, stack: "0" }, cfg: cfg("lead", "clear-night", "night"), timeout: 60000 });
});
