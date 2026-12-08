// Home Assistant's dialogs as the core follows them (core/50-decor.js,
// DIALOG): a stack of the open dialogs' tags, so a dialog stacked on top of
// the card dialog closing leaves the card dialog open; back navigation
// (popstate) ends the card dialog once it is seen gone; the older rules
// (entity-less more-info, a popstate, a dialog-closed naming nothing) kept.
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";

const { DIALOG, dialogEvent, dialogReset, editDialogOpen } = T;
const EDIT = DIALOG.EDIT_TAG;
const state = () => [DIALOG.open, DIALOG.edit];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// A page with (or without) Home Assistant's card dialog element in it.
function page(el) {
  const ha = { shadowRoot: { querySelector: (s) => (s === EDIT ? el : null) } };
  document.querySelector = (s) => (s === "home-assistant" ? ha : null);
}

describe("Home Assistant's dialogs", () => {
  afterEach(() => { dialogReset(); delete document.querySelector; DIALOG.EDIT_WAIT = 700; });

  test("a dialog stacked on the card dialog closing leaves the card dialog open", () => {
    dialogEvent("show-dialog", { dialogTag: EDIT });
    assert.deepEqual(state(), [true, true]);
    dialogEvent("show-dialog", { dialogTag: "dialog-box" }); // "unsaved changes"
    dialogEvent("dialog-closed", { dialog: "dialog-box" });
    assert.deepEqual(state(), [true, true], "the card dialog is still open, and so is DIALOG.open");
    dialogEvent("dialog-closed", { dialog: EDIT });
    assert.deepEqual(state(), [false, false]);
  });

  test("a dialog-closed is taken from the element that fired it when it names no dialog", () => {
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("show-dialog", { dialogTag: "dialog-box" });
    dialogEvent("dialog-closed", {}, "dialog-box");
    assert.deepEqual(state(), [true, true]);
    dialogEvent("dialog-closed", {}, EDIT);
    assert.deepEqual(state(), [false, false]);
  });

  test("a dialog-closed naming no open dialog closes the top one, never the card dialog", () => {
    dialogEvent("show-dialog", {});
    dialogEvent("dialog-closed", {});
    assert.deepEqual(state(), [false, false], "as before: an unnamed dialog closes");
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("show-dialog", { dialogTag: "dialog-box" });
    dialogEvent("dialog-closed", { dialog: "something-else" });
    assert.deepEqual(state(), [true, true], "the one on top went");
    assert.deepEqual(DIALOG.tags, [EDIT]);
    dialogEvent("dialog-closed", {});
    assert.deepEqual(state(), [true, true], "the card dialog ends only on its own dialog-closed or Back");
  });

  test("a dialog shown twice is one entry; more-info opens and closes by entity", () => {
    dialogEvent("show-dialog", { dialogTag: "dialog-box" });
    dialogEvent("show-dialog", { dialogTag: "dialog-box" });
    dialogEvent("dialog-closed", { dialog: "dialog-box" });
    assert.deepEqual(state(), [false, false]);
    dialogEvent("hass-more-info", { entityId: "weather.home" });
    assert.deepEqual(state(), [true, false]);
    dialogEvent("hass-more-info", { entityId: null });
    assert.deepEqual(state(), [false, false]);
    dialogEvent("show-dialog", {});
    dialogEvent("hass-more-info", { entityId: null });
    assert.deepEqual(state(), [false, false], "as before: an entity-less more-info closes a dialog");
  });

  test("Back: every dialog but the card dialog closes at once; the card dialog ends once it is seen gone", async () => {
    DIALOG.EDIT_WAIT = 20;
    const el = { isConnected: true, _open: true };
    page(el);
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("show-dialog", { dialogTag: "dialog-box" });
    dialogEvent("popstate");
    assert.deepEqual(DIALOG.tags, [EDIT]);
    await wait(60);
    assert.deepEqual(state(), [true, true], "still open (unsaved changes: Home Assistant keeps it)");
    dialogEvent("popstate");
    el._open = false; // closed by the Back, its dialog-closed never heard
    await wait(60);
    assert.deepEqual(state(), [false, false]);
  });

  test("Back: a card dialog disconnected ends; one not found where it is looked for is kept; a dialog-closed before the look leaves nothing behind", async () => {
    DIALOG.EDIT_WAIT = 20;
    const el = { isConnected: true };
    page(el);
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("popstate");
    assert.deepEqual(state(), [true, true], "Home Assistant handles the Back first");
    el.isConnected = false;
    await wait(60);
    assert.deepEqual(state(), [false, false]);
    page(null);
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("popstate");
    await wait(60);
    assert.deepEqual(state(), [true, true], "not found: kept until its own dialog-closed");
    dialogEvent("dialog-closed", { dialog: EDIT });
    // closed properly: its dialog-closed comes; the later look changes nothing
    page({ isConnected: true, _open: true });
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("popstate");
    dialogEvent("dialog-closed", { dialog: EDIT });
    dialogEvent("show-dialog", { dialogTag: EDIT }); // opened again at once
    await wait(60);
    assert.deepEqual(state(), [true, true], "the new card dialog is open");
  });

  test("Back on unsaved changes, then Stay: the card dialog stays open throughout", async () => {
    DIALOG.EDIT_WAIT = 20;
    const el = { isConnected: true, _open: true };
    page(el);
    dialogEvent("show-dialog", { dialogTag: EDIT });
    dialogEvent("popstate"); // closeDialog() refuses: _open stays true, the confirm opens
    dialogEvent("show-dialog", { dialogTag: "dialog-box" });
    await wait(60);
    assert.deepEqual(state(), [true, true]);
    dialogEvent("dialog-closed", { dialog: "dialog-box" }); // Stay
    await wait(60);
    assert.deepEqual(state(), [true, true]);
    assert.deepEqual(DIALOG.tags, [EDIT]);
  });

  test("editDialogOpen: the element in Home Assistant's shadow root or the page; _open where it has one", () => {
    page(null);
    assert.equal(editDialogOpen(), true, "not found: taken as open");
    page({ isConnected: false, _open: true });
    assert.equal(editDialogOpen(), false);
    page({ isConnected: true });
    assert.equal(editDialogOpen(), true, "no _open: connected counts as open");
    page({ isConnected: true, _open: false });
    assert.equal(editDialogOpen(), false);
    document.querySelector = (s) => (s === EDIT ? { isConnected: true } : null);
    assert.equal(editDialogOpen(), true, "in the page (no home-assistant element)");
  });
});
