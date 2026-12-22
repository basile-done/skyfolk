// The core's door for the editor's preview frame (docs/DECISIONS.md,
// "Visual editor"; editor/45-frame.js): on a page whose <html> carries
// NAMES.frame no window starts by itself and no show file is loaded ahead;
// SkyfolkCard.framePlay plays the pick with motion forced for its window;
// the module adds no card picker entry and no console line there.
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { T, FILE, card, hass, only } from "./env.mjs";

const html = document.documentElement;
const frame = (on) => { if (on) html.setAttribute(T.names.frame, ""); else delete html.attrs[T.names.frame]; };

describe("the preview frame's page", () => {
  const PLAY = T.SHOW.play, OWNER = T.SHOW.owner, EVERYDAY = T.LOADER.everyday, MINUTE = T.SHOW.MINUTE, MM = window.matchMedia;
  afterEach(() => {
    frame(false);
    Object.assign(T.SHOW, { play: PLAY, owner: OWNER, force: false, MINUTE });
    T.SHOW.stop();
    clearTimeout(T.SHOW.timer); // a look armed here must not keep the file running
    T.SHOW.timer = 0;
    T.LOADER.everyday = EVERYDAY;
    window.matchMedia = MM;
  });

  test("the mark is a name of each build", () => {
    assert.equal(T.names.frame, T.names.channel === "dev" ? "data-skyfolk-dev-frame" : "data-skyfolk-frame");
    assert.equal(T.framedPage(), false);
    frame(true);
    assert.equal(T.framedPage(), true);
  });

  test("no window starts by itself there", () => {
    const el = card({ ...only("snowman") }, hass("snowy", { temperature: -2 }));
    T.SHOW.owner = () => el;
    frame(true);
    T.SHOW.arm();
    T.SHOW.arm(10);
    assert.equal(T.SHOW.timer, 0, "nothing armed in the frame");
    frame(false);
    T.SHOW.arm(60000);
    assert.notEqual(T.SHOW.timer, 0, "armed on a dashboard");
  });

  test("no everyday show file loaded ahead there", async () => {
    const el = card({ ...only("snowman") }, hass("snowy", { temperature: -2 }));
    let asked = 0;
    T.SHOW.MINUTE = 50; // two windows play to their end below: not two real minutes
    T.LOADER.everyday = () => { asked++; return null; };
    frame(true);
    assert.equal(await T.SHOW.play(undefined, el), true, "a window played");
    assert.equal(asked, 0);
    frame(false);
    assert.equal(await T.SHOW.play(undefined, el), true, "a window played");
    assert.equal(asked, 1);
  });

  test("framePlay: only in the frame; motion forced for its window, also with reduced motion, then not", async () => {
    const el = card({ ...only("snowman") }, hass("snowy", { temperature: -2 }));
    window.matchMedia = () => ({ matches: true });
    let during = null;
    T.SHOW.play = async (id, owner) => { during = { id, owner, force: T.SHOW.force, reduced: T.SHOW.reduced(), device: T.SHOW.deviceReduced() }; return true; };
    assert.equal(await el.framePlay("snowman"), false, "not on a dashboard");
    assert.equal(during, null);
    frame(true);
    assert.equal(await el.framePlay("mos-nicolae-ro:day"), true);
    assert.deepEqual(during, { id: "mos-nicolae-ro:day", owner: el, force: true, reduced: false, device: true });
    assert.equal(T.SHOW.force, false, "the force goes with the window");
    T.SHOW.play = async () => { throw new Error("a broken show"); };
    assert.equal(await el.framePlay("snowman"), false);
    assert.equal(T.SHOW.force, false);
  });

  test("loaded in the frame: no card picker entry and no console line", async () => {
    const before = window.customCards.splice(0), info = console.info, lines = [];
    console.info = (...a) => lines.push(a.join(" "));
    frame(true);
    try {
      await import(`${pathToFileURL(FILE).href}?framed=1`);
      assert.equal(window.customCards.length, 0);
      assert.deepEqual(lines, []);
    } finally {
      console.info = info;
      window.customCards.push(...before);
    }
    assert.ok(before.some((c) => c.type === T.names.tag), "the first load listed it");
  });
});
