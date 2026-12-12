// The heading colours the card sets over the sky (SF.headingText, #118) and
// the sky as drawn that they are judged on (SF.drawn). Headings scroll over
// the whole screen, so the colour is light or dark, whichever reads over the
// sky as drawn: one that reaches 3:1 at every point is taken (the one chosen
// before first: hysteresis); where neither does, the one that reads better on
// average, the one chosen before kept within a margin.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, events, fake } from "./env.mjs";

const { SF } = T;
const CONDITIONS = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning-rainy", "snowy", "fog", "exceptional"];
const SCREENS = [[1440, 900], [390, 844], [1920, 1080]];
const W = [255, 255, 255], K = [0, 0, 0];

// Every sky the card can draw: condition × band × phase × theme × screen.
function* skies() {
  for (const dark of [false, true]) for (const band of SF.ORDER) for (const phase of SF.PHASES) for (const condition of CONDITIONS) for (const [vw, vh] of SCREENS) {
    yield { sky: SF.sky(SF.FAMILY[condition], band, phase), view: { condition, dark, vw, vh }, name: `${dark ? "dark" : "light"} ${condition} ${band} ${phase} ${vw}` };
  }
}
// The worst contrast of white and black over the drawn sky, at the points headingText reads.
const worst = (sky, view) => {
  const at = SF.drawn(sky, view), out = { light: Infinity, dark: Infinity };
  for (let y = 60; y < view.vh; y += Math.max(12, view.vh / 64)) for (let i = 0; i < 16; i++) {
    const c = at(((i + 0.5) * view.vw) / 16, y);
    out.light = Math.min(out.light, SF.ratio(W, c));
    out.dark = Math.min(out.dark, SF.ratio(K, c));
  }
  return out;
};
const kind = (c) => (c === SF.HEAD_DARK ? "dark" : c === SF.HEAD_LIGHT ? "light" : null);

describe("the sky as drawn (SF.drawn)", () => {
  // The median colour of a 30 px row across the screen, measured in Chromium on
  // the demo at 1440 × 900 (cards hidden, animations at rest, 11 December 2026):
  // [condition, band, phase, dark, [[y, r, g, b], …]]. Frost (freezing), the sun
  // and haze (hot), clouds, fog's bands, the storm, the low sun's glow and
  // dark mode's tint are all in it.
  const MEASURED = [
    ["sunny", "freezing", "night", false, [[75, 117, 140, 160], [435, 114, 136, 157], [855, 130, 150, 172]]],
    ["lightning-rainy", "freezing", "afternoon", false, [[75, 119, 130, 163], [435, 133, 140, 173], [855, 176, 183, 203]]],
    ["fog", "freezing", "morning", false, [[75, 191, 206, 217], [435, 206, 217, 225], [855, 234, 238, 242]]],
    ["sunny", "freezing", "afternoon", true, [[75, 121, 143, 157], [435, 134, 151, 161], [855, 155, 159, 161]]],
    ["cloudy", "freezing", "dusk", true, [[75, 111, 120, 133], [435, 127, 130, 139], [855, 148, 138, 136]]],
    ["sunny", "hot", "dusk", false, [[75, 110, 138, 190], [435, 188, 188, 212], [855, 244, 204, 173]]],
    ["partlycloudy", "hot", "morning", false, [[75, 151, 192, 229], [435, 197, 218, 238], [855, 244, 236, 211]]],
    ["rainy", "cool", "night", true, [[75, 29, 39, 54], [435, 33, 46, 65], [855, 52, 68, 88]]],
  ];
  test("follows the colours Chromium draws, within 8 per channel", () => {
    for (const [condition, band, phase, dark, rows] of MEASURED) {
      const at = SF.drawn(SF.sky(SF.FAMILY[condition], band, phase), { condition, dark, vw: 1440, vh: 900 });
      for (const [y, ...want] of rows) {
        const xs = Array.from({ length: 48 }, (_, k) => at((k + 0.5) * 30, y));
        const got = [0, 1, 2].map((j) => xs.map((c) => c[j]).sort((a, b) => a - b)[24]);
        assert.ok(got.every((v, j) => Math.abs(v - want[j]) <= 8), `${condition} ${band} ${phase}${dark ? " dark" : ""} at ${y}: ${got} for ${want}`);
      }
    }
  });
  test("the gradient where nothing is over it, with the theme's tint", () => {
    const sky = SF.sky("rain", "cool", "afternoon"), mid = SF.hex2rgb(sky.stops[1]);
    const veil = (c, to, a) => c.map((v, i) => Math.round(v + (to[i] - v) * a));
    // the middle stop at 60 % of the height, at the left edge: under none of the rain's clouds
    assert.deepEqual(SF.drawn(sky, { condition: "rainy", vw: 1000, vh: 1000 })(5, 600), veil(mid, W, 0.08));
    assert.deepEqual(SF.drawn(sky, { condition: "rainy", dark: true, vw: 1000, vh: 1000 })(5, 600), veil(mid, K, 0.35));
  });
  // The model reads the same clouds, cloud colour and sun as the CSS and the
  // layers, and nothing the lights animate changes their opacity, so it holds
  // with the animations running as well as held still (#118).
  test("the clouds' CSS is SKY_CLOUDS, faded at SKY_CLOUD_FADE", () => {
    const rule = (sel) => new RegExp(`#${T.ids.LAYER_ID} \\.${sel}\\{background-image:([\\s\\S]*?);\\s*animation`).exec(T.CSS)[1];
    const ells = (css) => [...css.matchAll(/ellipse (\d+)vmax (\d+)vmax at (\d+)% (\d+)%,rgba\(var\(--sf-cloud,255,255,255\),([\d.]+)\) 0%,rgba\(var\(--sf-cloud,255,255,255\),0\) (\d+)%\)/g)]
      .map((m) => { assert.equal(Number(m[6]), T.SKY_CLOUD_FADE * 100); return m.slice(1, 6).map(Number); });
    assert.deepEqual(ells(rule("cloud")), T.SKY_CLOUDS.a);
    assert.deepEqual(ells(rule("cloud\\.b")), T.SKY_CLOUDS.b);
  });
  test("the sun, moon and low sun's glow pulse in size only", () => {
    for (const sel of ["sun", "glow", "moon"]) {
      const kf = new RegExp(`#${T.ids.LAYER_ID} \\.${sel}\\{[^}]*animation:([\\w-]+) `).exec(T.CSS)[1];
      const body = new RegExp(`@keyframes ${kf}\\{(.*)\\}\\n`).exec(T.CSS)[1];
      assert.ok(!/opacity/.test(body), `${sel}: ${kf} animates the opacity: ${body}`);
    }
  });
  test("every cloud layer is tinted as the model's clouds, and the sun drawn as bright as the model's", () => {
    let warm = 0;
    for (const condition of Object.keys(SF.FAMILY)) for (const band of SF.ORDER) for (const phase of SF.PHASES) {
      const f = SF.FAMILY[condition], sky = SF.sky(f, band, phase), html = T.layersFor(condition, f, sky, band, 1);
      const want = sky.haze && !sky.night ? "255,246,230" : "255,255,255";
      for (const [div] of html.matchAll(/<div class="l cloud[^"]*"[^>]*>/g)) assert.match(div, new RegExp(`--sf-cloud:${want}"`), `${condition} ${band} ${phase}: ${div}`);
      if (want !== "255,255,255" && /class="l cloud/.test(html)) warm++;
      const sun = /<div class="l sun[^"]*" style="opacity:([\d.]+)"/.exec(html);
      if (sun) assert.equal(Number(sun[1]), f === "clear" ? 1 : 0.6, `${condition} ${band} ${phase}`);
    }
    assert.ok(warm > 0, "some hazy sky has clouds");
    // the warm snow cloud is in the model: a hazy snowy day differs from a white one under the cloud
    const sky = SF.sky("snow", "hot", "afternoon"), cold = { ...sky, haze: 0 };
    const at = (s) => SF.drawn(s, { condition: "snowy", vw: 1000, vh: 1000 });
    const p = [(-0.2 + 0.62 * 1.4) * 1000, (-0.2 + 0.15 * 1.4) * 1000];
    assert.ok(sky.haze > 0);
    assert.notDeepEqual(at(sky)(...p), at(cold)(...p), "under the cloud, at the top: no haze there");
  });
  test("SF.ratio is SF.contrast on [r, g, b]", () => {
    for (const [a, b] of [["#000000", "#ffffff"], ["#5e5e5e", "#d8eefa"], ["#123456", "#abcdef"]]) assert.ok(Math.abs(SF.ratio(SF.hex2rgb(a), SF.hex2rgb(b)) - SF.contrast(a, b)) < 1e-9);
  });
});

describe("heading colours over the sky (SF.headingText)", () => {
  test("always light or dark, never the theme's own while the sky is drawn", () => {
    for (const { sky, view, name } of skies()) assert.ok(kind(SF.headingText(sky, view)), name);
  });
  test("a colour that reads at 3:1 everywhere on the screen is taken whenever there is one", () => {
    let both = 0, none = 0, n = 0;
    for (const { sky, view, name } of skies()) {
      n++;
      const w = worst(sky, view), k = kind(SF.headingText(sky, view)), other = k === "dark" ? "light" : "dark";
      if (w.light >= 3 && w.dark >= 3) both++;
      if (w.light < 3 && w.dark < 3) { none++; continue; }
      assert.ok(w[k] >= 3 || w[other] < 3, `${name}: ${k} at ${w[k].toFixed(2)} where ${other} reads at ${w[other].toFixed(2)}`);
    }
    assert.ok(both > 0, "some mid skies read both ways (where the hysteresis holds)");
    // Light-theme nights only: the moon's glow, fog's bands, the warm haze or the frost against the dark top.
    assert.ok(none / n < 0.06, `${none} of ${n} skies where no colour reads everywhere`);
    for (const { sky, view, name } of skies()) {
      const w = worst(sky, view);
      if (w.light < 3 && w.dark < 3) assert.ok(!view.dark && sky.night, `${name}: neither reads, and it is not a light-theme night`);
    }
  });
  test("the cases measured in #118", () => {
    const at = (condition, band, phase, dark) => kind(SF.headingText(SF.sky(SF.FAMILY[condition], band, phase), { condition, dark, vw: 1440, vh: 900 }));
    assert.equal(at("sunny", "freezing", "afternoon", true), "dark", "the dark theme by day: its tint leaves the sky mid-light");
    assert.equal(at("lightning-rainy", "freezing", "afternoon", false), "dark", "a storm by day in the light theme");
    assert.equal(at("lightning-rainy", "freezing", "afternoon", true), "light", "a storm by day in the dark theme");
    assert.equal(at("rainy", "cool", "night", true), "light", "a dark night");
    assert.equal(at("sunny", "cool", "afternoon", false), "dark", "a light day");
  });
  test("hysteresis: the colour chosen before stays while it reads everywhere, and goes once it does not", () => {
    let held = 0;
    for (const { sky, view, name } of skies()) {
      const w = worst(sky, view);
      for (const prev of [SF.HEAD_LIGHT, SF.HEAD_DARK]) {
        const k = kind(prev), other = k === "dark" ? "light" : "dark", got = kind(SF.headingText(sky, view, prev));
        if (w[k] >= 3) { assert.equal(got, k, `${name}: ${k} reads (${w[k].toFixed(2)}) and stays`); held++; }
        else if (w[other] >= 3) assert.equal(got, other, `${name}: ${k} no longer reads (${w[k].toFixed(2)}), ${other} does`);
        // neither reads everywhere: kept within the margin (the last test)
      }
    }
    assert.ok(held > 0);
  });
  test("no flicker: the colour chosen, given back as the one before, is chosen again", () => {
    for (const { sky, view, name } of skies()) {
      const first = SF.headingText(sky, view);
      assert.equal(SF.headingText(sky, view, first), first, name);
      assert.equal(SF.headingText(sky, view, SF.headingText(sky, view, first)), first, name);
    }
  });
  test("where neither reads everywhere, the one chosen before stays unless the other is clearly better", () => {
    const sky = SF.sky("clear", "hot", "night"), view = { condition: "sunny", dark: false, vw: 1440, vh: 900 };
    const w = worst(sky, view);
    assert.ok(w.light < 3 && w.dark < 3, "a split sky: dark at the top, the haze light at the bottom");
    const fresh = kind(SF.headingText(sky, view));
    assert.equal(kind(SF.headingText(sky, view, fresh === "dark" ? SF.HEAD_DARK : SF.HEAD_LIGHT)), fresh);
  });
});

describe("the headings judged again when the screen changes size (#118)", () => {
  // A clear night over a mild band, light theme: light headings on a phone
  // held upright, dark ones once it is turned (the screen's other shape
  // reads the sky's haze at the bottom more): the pick follows the turn.
  test("a phone turned: the headings judged again on the new size, once the resizing has stopped; nothing once the sky is gone", async () => {
    const C = T.SkyfolkCard, size = [innerWidth, innerHeight], ms = C.RESIZE_MS;
    const title = () => fake.doc.documentElement.style.getPropertyValue("--ha-heading-card-title-color");
    const turn = (w, h) => { globalThis.innerWidth = w; globalThis.innerHeight = h; };
    C.RESIZE_MS = 0;
    try {
      turn(390, 844);
      C.prototype._paint.call({ _connected: true, _config: { entity: "weather.test" } }, "sunny|night|false|mild");
      assert.ok(events.includes("resize"), "listened to while the layer is up");
      assert.equal(C._text[1], SF.HEAD_LIGHT, "upright: light");
      assert.equal(title(), SF.HEAD_LIGHT.title);
      turn(844, 390);
      C._resized();
      assert.equal(C._text[1], SF.HEAD_LIGHT, "not before the resizing has stopped");
      await new Promise((r) => setTimeout(r, 5));
      assert.equal(C._text[1], SF.HEAD_DARK, "turned: dark");
      assert.equal(title(), SF.HEAD_DARK.title, "the variable set");
      turn(844, 400);
      C._resized();
      await new Promise((r) => setTimeout(r, 5));
      assert.equal(C._text[1], SF.HEAD_DARK, "a small resize keeps it");
      C._unsky();
      turn(390, 844);
      C._resized();
      await new Promise((r) => setTimeout(r, 5));
      assert.equal(C._text, null, "the sky gone: nothing judged");
    } finally {
      C.RESIZE_MS = ms;
      turn(...size);
      C._unsky();
    }
  });
});
