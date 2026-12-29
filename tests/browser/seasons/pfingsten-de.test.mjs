// Pfingsten on the mock dashboard: the Saturday (the birch carried home,
// ribbons tied on one at a time, swung down beside the door at night), Whit
// Sunday (she finds it once, the garlanded ox, the cloth carried in and out,
// the lantern, the shelter in the rain, the shade in the heat) and Whit Monday
// (the Pfingstl and a child); what a date has seen
// stays for its next windows, a change of light or weather shows inside one,
// and a page of narrow cards has its birch. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pfingsten-de";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 17, condition: "sunny", phase: "morning", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  const frame = (img, w) => Math.round(-parseFloat((/translateX\((-?[\d.]+)px\)/.exec(img.style.transform) || [0, 0])[1]) / w);
  const birchOf = (id) => T.decor(id).map((b) => b.querySelector(".birch")).filter(Boolean);
  window.__birch = (id = "pfingsten-door") => birchOf(id).length;
  // 24 frames of the birch for each ribbon tied on it
  const birchFrameOf = (b) => frame(b.querySelector("img"), parseFloat(b.style.width));
  window.__ribbons = (id) => Math.max(0, ...birchOf(id).map((b) => Math.floor(birchFrameOf(b) / 24)));
  window.__ribboned = (id) => __ribbons(id) === 4;
  window.__wind = (id) => Math.floor((birchFrameOf(birchOf(id)[0]) % 8) / 2);
  window.__leaf = (id) => Math.floor((birchFrameOf(birchOf(id)[0]) % 24) / 8);
  // how many ribbons are still in her hand
  window.__bunch = () => { const b = document.querySelector('#skyfolk-show [data-look="bunch"]'); return b && +getComputedStyle(b).opacity > 0.9 ? frame(b.querySelector("img"), parseFloat(b.style.width)) + 1 : 0; };
  window.__window = () => (__houseFrame() & 8) > 0 || T.decor("pfingsten-door").some((d) => { const w = d.querySelector(".winlit"); return !!w && +getComputedStyle(w).opacity > 0.5; });
  window.__cloth = () => document.querySelectorAll("#skyfolk-show [data-sf-cloth]").length;
  window.__wet = (id) => (birchFrameOf(birchOf(id)[0]) % 8) === 1;
  // the ribbons hang straight (wind 0: frames 0 and 1 of each eight)
  window.__limp = (id) => birchOf(id).length === 1 && birchOf(id).every((b) => frame(b.querySelector("img"), parseFloat(b.style.width)) % 8 < 2);
  window.__houseFrame = () => { const b = T.decor("pfingsten-door")[0].querySelector(".house"); return frame(b.querySelector("img"), parseFloat(b.style.width)); };
  // the frame an actor on view holds (9 sits, 6 stands), -1 not there
  window.__pose = (name) => { const a = __seen(name)[0]; return a ? frame(a.querySelector("img.st"), parseFloat(a.style.width)) : -1; };
  window.__x = (el) => { const r = __rect(el); return (r.left + r.right) / 2; };
  window.__has = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]`));
});
// The next window of the same date, from the moment its decoration is there.
const nextWindow = async (p, part, decor) => {
  await p.evaluate((pv) => { window.__old = sfTest.SHOW.run; wb.playSeasonal(pv); }, `${ID}:${part}`);
  await until(p, (id) => { const r = sfTest.SHOW.run; return !!r && r !== __old && T.decor(id).length === 1; }, decor, 30000);
};

describe("Pfingsten", () => {
  h.test("Saturday morning: the birch is carried home past a house that has none yet", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __has("lad", "carried"), null, 30000);
    assert.equal(await p.evaluate(() => __birch()), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("Saturday afternoon: ribbons are tied on a bare standing birch, which keeps them in the next window", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-stand").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch("pfingsten-stand")), 0, "he has yet to bring it");
    await until(p, () => __birch("pfingsten-stand") === 1 && __has("lad", "carried") === false, null, 30000);
    assert.equal(await p.evaluate(() => __ribboned("pfingsten-stand")), false, "bare at first");
    await until(p, () => __seen("lass").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __ribboned("pfingsten-stand")), false, "bare until they get to it");
    await until(p, () => __ribboned("pfingsten-stand"), null, 40000);
    await nextWindow(p, "lead", "pfingsten-stand");
    assert.equal(await p.evaluate(() => __ribboned("pfingsten-stand")), true);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "afternoon" }), timeout: 150000 });

  h.test("Saturday afternoon on a phone: the ribbons are tied one at a time, the bunch in her hand one shorter each time", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__seq = [];
      const look = () => {
        if (document.querySelector('#skyfolk-show [data-sf-actor="lass"]') && T.decor("pfingsten-stand").length) {
          const n = __ribbons("pfingsten-stand"), b = __bunch(), last = __seq[__seq.length - 1];
          if (!last || last[0] !== n || last[1] !== b) __seq.push([n, b]);
        }
        requestAnimationFrame(look);
      };
      look();
    });
    await until(p, () => __ribbons("pfingsten-stand") === 4 && __pose("lass") === 11 && __pose("lad") === 11 && !__bunch(), null, 90000);
    const seq = await p.evaluate(() => __seq), tied = [...new Set(seq.map(([n]) => n))];
    assert.deepEqual(tied, [0, 1, 2, 3, 4], JSON.stringify(seq));
    for (let n = 1; n < 4; n++) assert.ok(seq.some(([a, b]) => a === n && b === 4 - n), `${n} on the birch, ${4 - n} in her hand: ${JSON.stringify(seq)}`);
    // both stepped back from it
    const gap = await p.evaluate(() => __x(__seen("lass")[0]) - __x(__seen("lad")[0]));
    assert.ok(gap > 50, `${gap} px apart`);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:lead`, { phase: "afternoon", condition: "partlycloudy" }), timeout: 150000 });

  // the walks alternate: one leaves at the right edge, the next at the left
  h.test("Saturday morning on a phone, both ways: she walks behind with the ribbons, and nothing of the birch stays at the edge", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__left = {};
      window.__behind = {};
      let now = null;
      const look = () => {
        const lad = document.querySelector('#skyfolk-show [data-sf-actor="lad"]'), c = lad && lad.querySelector('[data-look="carried"]'), lass = __seen("lass")[0];
        if (c) {
          const r = __rect(c), d = /scaleX\(-1\)/.test(lad.querySelector(".fl").style.transform) ? -1 : 1;
          now = { d, px: Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) };
          if (lass && __seen("lad").length && __bunch() === 4) __behind[d] = Math.max(__behind[d] || 0, d * (__x(lad) - __x(lass)));
        } else if (now) { __left[now.d] = now.px; now = null; }
        requestAnimationFrame(look);
      };
      look();
    });
    await until(p, () => 1 in __left && -1 in __left, null, 150000);
    const left = await p.evaluate(() => __left), behind = await p.evaluate(() => __behind);
    for (const d of ["1", "-1"]) {
      assert.ok(left[d] <= 4, `px of the birch still on the screen as he goes ${d}: ${left[d]}`);
      assert.ok(behind[d] > 40, `she is behind him: ${behind[d]}`);
    }
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:lead`, { phase: "morning" }), timeout: 180000 });

  h.test("Sunday afternoon on a phone: the two on the cloth cover no text of the cards", async (p) => {
    await install(p);
    await until(p, () => __pose("walkerw") === 9 && __pose("walkerm") === 9 && __cloth() === 1, null, 90000);
    const hit = await p.evaluate(() => {
      const texts = [], range = document.createRange();
      const walk = (n) => {
        for (const k of n.childNodes) {
          if (k.nodeType === 3 && k.data.trim()) { range.selectNodeContents(k); for (const r of range.getClientRects()) if (r.width > 1) texts.push([k.data.trim(), r]); }
          else if (k.nodeType === 1 && !/^(style|script)$/i.test(k.tagName) && !/^skyfolk-/.test(k.id)) { if (k.shadowRoot) walk(k.shadowRoot); walk(k); }
        }
      };
      walk(document.body);
      // the figure's own pixels: a sitting one fills the lower 34 px of its box
      return ["walkerw", "walkerm"].flatMap((name) => {
        const a = __rect(__seen(name)[0]), body = { left: a.left + 4, right: a.right - 4, top: a.bottom - 34, bottom: a.bottom };
        return texts.filter(([, r]) => r.left < body.right && r.right > body.left && r.top < body.bottom && r.bottom > body.top).map(([t]) => `${name}: ${t}`);
      });
    });
    assert.deepEqual(hit, []);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:day`, { phase: "afternoon" }), timeout: 150000 });

  h.test("Saturday night: the young man stands the birch beside the door, and there it stays in the next window", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __has("lad", "carried"), null, 30000);
    assert.equal(await p.evaluate(() => __birch()), 0, "still on his shoulder");
    assert.equal(await p.evaluate(() => __window()), false, "the window is dark");
    await until(p, () => __birch() === 1, null, 40000);
    assert.equal(await p.evaluate(() => __has("lad", "carried")), false, "the one he carried");
    await until(p, () => __window(), null, 20000);
    await until(p, () => __pose("lad") === 11 && __window(), null, 20000); // he looks back
    assert.ok(await p.evaluate(() => __x(__seen("lad")[0]) < __rect(T.decor("pfingsten-door")[0].querySelector(".birch")).left), "from further off");
    await until(p, () => !__seen("lad").length && !__window(), null, 20000);
    await nextWindow(p, "lead", "pfingsten-door");
    assert.equal(await p.evaluate(() => __birch()), 1);
    await until(p, () => __seen("lad").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __has("lad", "carried")), false, "he comes by, with no second birch");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 180000 });

  h.test("Saturday night without a card to walk on: the birch stands when he has passed the door, never twice", async (p) => {
    await install(p);
    await p.evaluate(() => {
      sfTest.DECOR.forPass = () => [];
      window.__twice = 0;
      window.__carried = 0;
      const look = () => { const c = document.querySelectorAll('#skyfolk-show [data-look="carried"]').length; __carried += c; if (c && __birch()) __twice++; requestAnimationFrame(look); };
      look();
    });
    await until(p, () => __carried > 0 && __birch() === 1, null, 60000);
    assert.equal(await p.evaluate(() => __twice), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 90000 });

  h.test("Sunday dawn: the birch stands at the door and in the village, and she comes out of the open door to it", async (p) => {
    await install(p);
    await p.evaluate(() => {
      const look = () => {
        const a = __seen("lass")[0], house = T.decor("pfingsten-door")[0] && T.decor("pfingsten-door")[0].querySelector(".house");
        if (!a || !house) return requestAnimationFrame(look);
        const r = __rect(house);
        window.__first = { door: __x(a) - r.left, open: (__houseFrame() & 4) > 0 };
      };
      look();
    });
    await until(p, () => __birch() === 1 && __birch("pfingsten-village") === 1, null, 15000);
    assert.ok(await p.evaluate(() => !(__houseFrame() & 4)), "the door is shut at first");
    await until(p, () => window.__first, null, 30000);
    const first = await p.evaluate(() => __first);
    assert.ok(first.open, "the door is open");
    assert.ok(first.door > 4 && first.door < 34, `first seen in the doorway: ${first.door} px into the house`);
    await until(p, () => __pose("lass") === 13, null, 20000); // both hands at her face
    await until(p, () => __pose("lass") === 16 && T.decor("pfingsten-door")[0].querySelector(".strand"), null, 20000); // the hanging ribbon in her raised hand
    // found once: after that two walk by and one points at the birch, the door shut
    await until(p, () => __seen("walkerw").length === 1 && (__pose("walkerw") === 14 || __pose("walkerm") === 14), null, 60000);
    assert.ok(await p.evaluate(() => !(__houseFrame() & 4)));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "dawn" }), timeout: 150000 });

  h.test("Sunday afternoon turning to night and then to rain in one window: the lamp lights, the cloth goes, the ribbons hang", async (p) => {
    await install(p);
    await until(p, () => __cloth() === 1, null, 90000);
    assert.ok(await p.evaluate(() => !(__houseFrame() & 1)), "by day the lamp is out");
    await p.evaluate(() => { window.__run = sfTest.SHOW.run; wb.setPreview({ date: "2026-12-01", temperature: 17, phase: "night", condition: "clear-night" }); });
    await until(p, () => T.decor("pfingsten-door").length === 1 && (__houseFrame() & 9) === 1 && !__cloth(), null, 60000);
    assert.equal(await p.evaluate(() => __limp("pfingsten-door")), false, "a breeze still");
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 17, phase: "night", condition: "rainy" }));
    await until(p, () => __limp("pfingsten-door") && __limp("pfingsten-village"), null, 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run === __run), true, "the same window");
  }, { mode: "window", cfg: { ...cfg(`${ID}:day`, { phase: "afternoon" }), breaks: true, play_minutes: 5 }, timeout: 240000 });

  h.test("Sunday's dusk in snow, as the live self-test asks: the walkers come back after a scroll", async (p) => {
    await install(p);
    for (let k = 0; k < 2; k++) {
      await until(p, () => __seen("walkerw").length === 1, null, 45000);
      await p.evaluate(() => { window.dispatchEvent(new Event("scroll")); });
      await until(p, () => __seen("walkerw").length === 0, null, 10000);
    }
    await until(p, () => __seen("walkerw").length === 1, null, 45000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "dusk", condition: "snowy" }), timeout: 180000 });

  // every card of the page about 114 px wide, then about 84: nothing wide enough
  for (const cols of ["3", "4"]) h.test(`narrow cards, ${cols} to a row: the birch he stands there at night, no house`, async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("pfingsten-door")[0].querySelector(".house")), false);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __birch() === 1, null, 60000);
    const at = await p.evaluate(() => { const r = __rect(T.decor("pfingsten-door")[0]); return [r.left, r.right]; });
    assert.ok(at[0] >= 0 && at[1] <= 390, at.join(" "));
  }, { mode: "window", viewport: PHONE, query: { cols, stack: "0" }, cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 120000 });

  h.test("cards of 170 to 200 px: the door and the birch, no window", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => __houseFrame() & 16));
  }, { mode: "window", viewport: PHONE, query: { cols: "2", stack: "0" }, cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 60000 });

  h.test("Saturday morning with nothing wide enough: the two go along the bottom edge, the whole birch on the screen", async (p) => {
    await install(p);
    await until(p, () => {
      const lad = __seen("lad")[0], lass = __seen("lass")[0], c = lad && lad.querySelector('[data-look="carried"]');
      if (!c || !lass) return false;
      const r = __rect(c);
      return r.left >= 0 && r.right <= innerWidth && __rect(lad).bottom > innerHeight - 6 && __rect(lass).bottom > innerHeight - 6 && r.bottom <= innerHeight;
    }, null, 60000);
  }, { mode: "window", viewport: PHONE, query: { cols: "4", stack: "0" }, cfg: cfg(`${ID}:lead`, { phase: "morning" }), timeout: 90000 });

  h.test("Saturday morning in rain: no umbrella over him with the birch, one over her", async (p) => {
    await install(p);
    await until(p, () => __has("lad", "carried") && __has("lass", "umbrella"), null, 45000);
    assert.equal(await p.evaluate(() => __has("lad", "umbrella")), false);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "rainy" }), timeout: 90000 });

  h.test("Saturday night: the lit window lies exactly over the pane", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door")[0] && T.decor("pfingsten-door")[0].querySelector(".winlit"), null, 20000);
    const boxes = await p.evaluate(async () => {
      const d = T.decor("pfingsten-door")[0];
      // the bounding box, on the page, of the pixels of one colour right of the door
      const where = async (el, rgb) => {
        const img = el.querySelector("img"), r = el.getBoundingClientRect();
        await img.decode();
        const g = Object.assign(document.createElement("canvas"), { width: el.offsetWidth, height: el.offsetHeight }).getContext("2d");
        g.drawImage(img, parseFloat((/translateX\((-?[\d.]+)px\)/.exec(img.style.transform) || [0, 0])[1]), 0);
        const px = g.getImageData(0, 0, g.canvas.width, g.canvas.height).data, xs = [], ys = [];
        for (let i = 0; i < px.length; i += 4) {
          const x = (i / 4) % g.canvas.width;
          if (px[i + 3] && x > g.canvas.width / 2 && rgb.every((c, k) => px[i + k] === c)) { xs.push(Math.round(r.left) + x); ys.push(Math.round(r.top) + Math.floor(i / 4 / g.canvas.width)); }
        }
        return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      };
      // the dark pane of the night, the yellow of the light
      return [await where(d.querySelector(".house"), [28, 53, 96]), await where(d.querySelector(".winlit"), [255, 216, 103])];
    });
    assert.deepEqual(boxes[1], boxes[0]);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "night" }), timeout: 60000 });

  // [wind level, the second (wet) picture] by the wind speed the card reads (km/h)
  for (const [speed, level, name] of [[0, 0, "calm: the ribbons hang still, dry"], [12, 1, "a breeze lifts the ribbons"], [40, 2, "40 km/h: the ribbons stream"]]) {
    h.test(name, async (p) => {
      await install(p);
      await until(p, () => __birch() === 1 && __ribboned("pfingsten-door"), null, 20000);
      assert.equal(await p.evaluate(() => __wind("pfingsten-door")), level);
      if (level === 0) assert.equal(await p.evaluate(() => __wet("pfingsten-door")), false);
    }, { mode: "window", cfg: cfg(`${ID}:day`, { wind_speed: speed }), timeout: 60000 });
  }

  h.test("far north, no night: the birch goes up at dusk after the tying, the window dark", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__lit = 0;
      const look = () => { if (T.decor("pfingsten-door").length && __window()) window.__lit++; requestAnimationFrame(look); };
      look();
    });
    await until(p, () => __ribboned("pfingsten-stand"), null, 60000);
    await until(p, () => __ribboned("pfingsten-door") && __birch("pfingsten-door") === 1, null, 100000);
    assert.equal(await p.evaluate(() => __lit), 0);
    // the card knows it from the home's location, on that day alone
    const last = await p.evaluate(() => {
      const el = document.querySelector("skyfolk-card"), at = (latitude, date) => { el.setPreview({ date }); el.hass = { ...el._hass, config: { ...el._hass.config, latitude, longitude: 19 } }; return el._sc.lastPhase; };
      return [at(69.6, "2027-05-15"), at(69.6, "2027-12-15"), at(52, "2027-05-15"), at(78.2, "2027-05-15")];
    });
    assert.deepEqual(last, ["dusk", "night", "night", "afternoon"]);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { date: "2027-05-15", phase: "dusk", last_phase: "dusk" }), timeout: 180000 });

  h.test("Sunday morning in a strong wind: the ribbons stream", async (p) => {
    await install(p);
    await until(p, () => __birch() === 1 && __ribboned("pfingsten-door"), null, 20000);
    assert.equal(await p.evaluate(() => __wind("pfingsten-door")), 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy" }), timeout: 60000 });

  h.test("Sunday afternoon at -3 degrees: limp leaves, no cloth", async (p) => {
    await install(p);
    await until(p, () => __seen("walkerw").length === 1, null, 90000);
    assert.equal(await p.evaluate(() => __leaf("pfingsten-door")), 1);
    assert.equal(await p.evaluate(() => __cloth()), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon", temperature: -3 }), timeout: 120000 });

  h.test("Sunday night: a walker holds the lantern up to the birch", async (p) => {
    await install(p);
    await until(p, () => __pose("walkerw") === 16 && __has("walkerw", "lantern"), null, 45000);
    await until(p, () => {
      const a = __seen("walkerw")[0];
      if (!a) return false;
      const l = __rect(a.querySelector('[data-look="lantern"]')), r = __rect(a);
      return l.top - r.top < 16; // raised from her hip
    }, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "night", condition: "clear-night" }), timeout: 90000 });

  h.test("Sunday morning: a scroll before the ox was seen does not use it up; once seen it is not led by again", async (p) => {
    await install(p);
    await p.evaluate(() => new Promise((res) => {
      const look = () => {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="oxled"]');
        if (!a) return requestAnimationFrame(look);
        window.dispatchEvent(new Event("scroll"));
        res();
      };
      look();
    }));
    assert.equal(await p.evaluate(() => !!wb.pfDate.st["ox-morning"]), false, "not seen yet");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="oxled"]'), null, 20000);
    await until(p, () => __seen("oxled").length === 1 && wb.pfDate.st["ox-morning"], null, 40000);
    await nextWindow(p, "day", "pfingsten-door");
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="oxled"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 150000 });

  h.test("Sunday afternoon: the ox is led by, then two sit on the cloth", async (p) => {
    await install(p);
    await until(p, () => __seen("oxled").length === 1, null, 30000);
    await until(p, () => __pose("oxled") === 6, null, 30000); // its head down to the grass
    await until(p, () => {
      const cloth = document.querySelector("#skyfolk-show [data-sf-cloth]");
      if (!cloth || __pose("walkerw") !== 9 || __pose("walkerm") !== 9) return false;
      const r = __rect(cloth);
      return ["walkerw", "walkerm"].every((n) => { const x = __x(__seen(n)[0]); return x > r.left - 20 && x < r.right + 20; });
    }, null, 90000);
    await until(p, () => !__cloth() && !__seen("walkerw").length, null, 40000); // folded and carried out
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon" }), timeout: 180000 });

  h.test("Sunday afternoon in the heat: no cloth, the two rest under the birch in dark glasses", async (p) => {
    await install(p);
    await until(p, () => {
      if (__pose("walkerw") !== 19 || __pose("walkerm") !== 19 || !__has("walkerw", "shades") || !__has("walkerm", "shades")) return false;
      const r = __rect(T.decor("pfingsten-door")[0].querySelector(".birch"));
      return ["walkerw", "walkerm"].every((n) => { const x = __x(__seen(n)[0]); return x > r.left - 40 && x < r.right + 10; });
    }, null, 120000);
    assert.equal(await p.evaluate(() => __cloth()), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon", temperature: 32 }), timeout: 150000 });

  h.test("Sunday afternoon in the rain: no cloth, the two stand on both sides of the door under umbrellas", async (p) => {
    await install(p);
    await until(p, () => {
      if (__pose("walkerw") !== 6 || __pose("walkerm") !== 6 || !__has("walkerw", "umbrella") || !__has("walkerm", "umbrella")) return false;
      const r = __rect(T.decor("pfingsten-door")[0].querySelector(".house")), x = (n) => __x(__seen(n)[0]);
      // the door (its middle 17 px into the house) is free between them
      // (whoever leads takes the farther side)
      const [l, rt] = [x("walkerw"), x("walkerm")].sort((a, b) => a - b);
      return l > r.left - 100 && l < r.left + 2 && rt > r.left + 40 && rt < r.right + 30;
    }, null, 120000);
    assert.equal(await p.evaluate(() => __cloth()), 0);
    assert.equal(await p.evaluate(() => __wind("pfingsten-door")), 0, "straight and dark");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("Monday: the Pfingstl walks through; the birches still stand, with their ribbons", async (p) => {
    await install(p);
    const both = () => __ribboned("pfingsten-door") && __ribboned("pfingsten-village");
    await until(p, both, null, 15000);
    await until(p, () => __seen("pfingstl").length === 1, null, 30000);
    await until(p, () => __pose("pfingstl") === 7 && __seen("child").length === 1, null, 30000); // he shakes, the child behind
    assert.equal(await p.evaluate(both), true);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`), timeout: 90000 });
});
